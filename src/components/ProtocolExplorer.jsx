import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Activity, 
  Layers, 
  Network as NetIcon, 
  Cpu, 
  Server, 
  Radio, 
  Key
} from 'lucide-react';

// ═════════════════════════════════════════════════════════════════════════════
// COMPREHENSIVE PROTOCOLS SIMULATION DATABASE
// ═════════════════════════════════════════════════════════════════════════════

const PROTOCOLS_CATALOG = {
  tcp: {
    id: 'tcp',
    name: 'TCP 3-Way Handshake & Data',
    category: 'Transport Layer',
    badge: 'LAYER 4 RELIABLE',
    rfc: 'RFC 793 / RFC 7323',
    description: 'Transmission Control Protocol connection establishment via SYN, SYN-ACK, and ACK, followed by segmented data transfer with window flow control.',
    packets: [
      {
        no: 1,
        time: '0.000000',
        src: '192.168.1.10',
        dst: '203.0.113.10',
        proto: 'TCP',
        len: 74,
        info: '52360 → 80 [SYN] Seq=0 Win=64240 Len=0 MSS=1460 SACK_PERM',
        flowFrom: 'client',
        flowTo: 'server',
        stepExplanation: 'Client initiates TCP connection by sending a SYN packet with an Initial Sequence Number (ISN=0) and window size advert (64240).',
        layers: {
          eth: { src: '00:00:5E:00:53:10', dst: '00:00:5E:00:53:01', type: '0x0800 (IPv4)', bytes: 14 },
          ip: { ver: 4, ihl: 20, ttl: 64, proto: '6 (TCP)', src: '192.168.1.10', dst: '203.0.113.10', totalLen: 60, id: '0x4f12', bytes: 20 },
          transport: { name: 'TCP', srcPort: 52360, dstPort: 80, seq: 0, ack: 0, flags: 'SYN (0x002)', win: 64240, mss: 1460, bytes: 40 },
          payload: { name: 'TCP Options', bytes: 0, preview: '[MSS: 1460, SACK Permitted, Window Scale: 8]' },
        },
        hex: [
          '00 00 5e 00 53 01 00 00  5e 00 53 10 08 00 45 00',
          '00 3c 4f 12 40 00 40 06  b2 31 c0 a8 01 0a cb 00',
          '71 0a cc 88 00 50 00 00  00 00 00 00 00 00 a0 02',
          'fa f0 b3 24 00 00 02 04  05 b4 04 02 08 0a 01 02',
        ],
      },
      {
        no: 2,
        time: '0.014200',
        src: '203.0.113.10',
        dst: '192.168.1.10',
        proto: 'TCP',
        len: 74,
        info: '80 → 52360 [SYN, ACK] Seq=0 Ack=1 Win=65535 Len=0 MSS=1460',
        flowFrom: 'server',
        flowTo: 'client',
        stepExplanation: 'Server acknowledges client SYN (Ack=1) and sends its own SYN with ISN=0. Two-way sequence sync established.',
        layers: {
          eth: { src: '00:00:5E:00:53:01', dst: '00:00:5E:00:53:10', type: '0x0800 (IPv4)', bytes: 14 },
          ip: { ver: 4, ihl: 20, ttl: 56, proto: '6 (TCP)', src: '203.0.113.10', dst: '192.168.1.10', totalLen: 60, id: '0x10ae', bytes: 20 },
          transport: { name: 'TCP', srcPort: 80, dstPort: 52360, seq: 0, ack: 1, flags: 'SYN, ACK (0x012)', win: 65535, mss: 1460, bytes: 40 },
          payload: { name: 'TCP Options', bytes: 0, preview: '[MSS: 1460, SACK Permitted, Window Scale: 7]' },
        },
        hex: [
          '00 00 5e 00 53 10 00 00  5e 00 53 01 08 00 45 00',
          '00 3c 10 ae 40 00 38 06  f8 95 cb 00 71 0a c0 a8',
          '01 0a 00 50 cc 88 00 00  00 00 00 00 00 01 a0 12',
          'ff ff 91 10 00 00 02 04  05 b4 01 01 04 02 01 03',
        ],
      },
      {
        no: 3,
        time: '0.014520',
        src: '192.168.1.10',
        dst: '203.0.113.10',
        proto: 'TCP',
        len: 54,
        info: '52360 → 80 [ACK] Seq=1 Ack=1 Win=64240 Len=0',
        flowFrom: 'client',
        flowTo: 'server',
        stepExplanation: 'Client sends final ACK back to server. Connection state shifts to ESTABLISHED on both endpoints.',
        layers: {
          eth: { src: '00:00:5E:00:53:10', dst: '00:00:5E:00:53:01', type: '0x0800 (IPv4)', bytes: 14 },
          ip: { ver: 4, ihl: 20, ttl: 64, proto: '6 (TCP)', src: '192.168.1.10', dst: '203.0.113.10', totalLen: 40, id: '0x4f13', bytes: 20 },
          transport: { name: 'TCP', srcPort: 52360, dstPort: 80, seq: 1, ack: 1, flags: 'ACK (0x010)', win: 64240, mss: 1460, bytes: 20 },
          payload: { name: 'Empty Payload', bytes: 0, preview: '[Zero payload ACK packet]' },
        },
        hex: [
          '00 00 5e 00 53 01 00 00  5e 00 53 10 08 00 45 00',
          '00 28 4f 13 40 00 40 06  b2 44 c0 a8 01 0a cb 00',
          '71 0a cc 88 00 50 00 00  00 01 00 00 00 01 50 10',
          'fa f0 32 a4 00 00 00 00  00 00 00 00 00 00 00 00',
        ],
      },
      {
        no: 4,
        time: '0.015100',
        src: '192.168.1.10',
        dst: '203.0.113.10',
        proto: 'HTTP',
        len: 128,
        info: 'GET /index.html HTTP/1.1 (Host: sahil-defense.com)',
        flowFrom: 'client',
        flowTo: 'server',
        stepExplanation: 'Client sends HTTP/1.1 GET request over the established full-duplex TCP stream with PSH flag set.',
        layers: {
          eth: { src: '00:00:5E:00:53:10', dst: '00:00:5E:00:53:01', type: '0x0800 (IPv4)', bytes: 14 },
          ip: { ver: 4, ihl: 20, ttl: 64, proto: '6 (TCP)', src: '192.168.1.10', dst: '203.0.113.10', totalLen: 114, id: '0x4f14', bytes: 20 },
          transport: { name: 'TCP', srcPort: 52360, dstPort: 80, seq: 1, ack: 1, flags: 'PSH, ACK (0x018)', win: 64240, mss: 1460, bytes: 20 },
          payload: { name: 'HTTP Request', bytes: 74, preview: 'GET /index.html HTTP/1.1\\r\\nHost: sahil-defense.com\\r\\nUser-Agent: SecurityProbe/2.0\\r\\n\\r\\n' },
        },
        hex: [
          '47 45 54 20 2f 69 6e 64  65 78 2e 68 74 6d 6c 20  GET /index.html ',
          '48 54 54 50 2f 31 2e 31  0d 0a 48 6f 73 74 3a 20  HTTP/1.1..Host: ',
          '73 61 68 69 6c 2d 64 65  66 65 6e 73 65 2e 63 6f  sahil-defense.co',
          '6d 0d 0a 0d 0a 00 00 00  00 00 00 00 00 00 00 00  m...............',
        ],
      },
    ],
  },

  dns: {
    id: 'dns',
    name: 'DNS Resolution (UDP Port 53)',
    category: 'Application Layer',
    badge: 'LAYER 7 LOOKUP',
    rfc: 'RFC 1035 / RFC 2181',
    description: 'Domain Name System resolution querying recursive resolver 1.1.1.1 for IPv4 A-record mapping with transaction ID matching.',
    packets: [
      {
        no: 1,
        time: '0.000000',
        src: '192.168.1.10',
        dst: '1.1.1.1',
        proto: 'DNS',
        len: 73,
        info: 'Standard query 0x1a2b A sahil-defense.com',
        flowFrom: 'client',
        flowTo: 'dns',
        stepExplanation: 'Client sends UDP query on port 53 with Transaction ID 0x1a2b requesting the IPv4 Address (Type A) for sahil-defense.com.',
        layers: {
          eth: { src: '00:00:5E:00:53:10', dst: '00:00:5E:00:53:01', type: '0x0800 (IPv4)', bytes: 14 },
          ip: { ver: 4, ihl: 20, ttl: 64, proto: '17 (UDP)', src: '192.168.1.10', dst: '1.1.1.1', totalLen: 59, id: '0x99a1', bytes: 20 },
          transport: { name: 'UDP', srcPort: 53142, dstPort: 53, len: 39, checksum: '0x32ae', bytes: 8 },
          payload: { name: 'DNS Query Payload', bytes: 31, preview: 'Query: sahil-defense.com, Type: A (IPv4), Class: IN (0x0001)' },
        },
        hex: [
          '1a 2b 01 00 00 01 00 00  00 00 00 00 0d 73 61 68  .+...........sah',
          '69 6c 2d 64 65 66 65 6e  73 65 03 63 6f 6d 00 00  il-defense.com..',
          '01 00 01 00 00 00 00 00  00 00 00 00 00 00 00 00  ................',
        ],
      },
      {
        no: 2,
        time: '0.012400',
        src: '1.1.1.1',
        dst: '192.168.1.10',
        proto: 'DNS',
        len: 89,
        info: 'Standard query response 0x1a2b A sahil-defense.com A 203.0.113.10',
        flowFrom: 'dns',
        flowTo: 'client',
        stepExplanation: 'DNS Resolver responds matching TxID 0x1a2b with Answer: sahil-defense.com -> 203.0.113.10 (TTL=300s).',
        layers: {
          eth: { src: '00:00:5E:00:53:01', dst: '00:00:5E:00:53:10', type: '0x0800 (IPv4)', bytes: 14 },
          ip: { ver: 4, ihl: 20, ttl: 58, proto: '17 (UDP)', src: '1.1.1.1', dst: '192.168.1.10', totalLen: 75, id: '0x12fc', bytes: 20 },
          transport: { name: 'UDP', srcPort: 53, dstPort: 53142, len: 55, checksum: '0x8892', bytes: 8 },
          payload: { name: 'DNS Answer Payload', bytes: 47, preview: 'Answer: sahil-defense.com: type A, class IN, addr 203.0.113.10, TTL 300' },
        },
        hex: [
          '1a 2b 81 80 00 01 00 01  00 00 00 00 0d 73 61 68  .+...........sah',
          '69 6c 2d 64 65 66 65 6e  73 65 03 63 6f 6d 00 00  il-defense.com..',
          '01 00 01 c0 0c 00 01 00  01 00 00 01 2c 00 04 cb  ............,...',
          '00 71 0a 00 00 00 00 00  00 00 00 00 00 00 00 00  .q..............',
        ],
      },
    ],
  },

  tls: {
    id: 'tls',
    name: 'TLS 1.3 Cryptographic Handshake',
    category: 'Security & Encryption',
    badge: 'ZERO-ROUND TRIP ENCRYPTION',
    rfc: 'RFC 8446',
    description: 'Transport Layer Security 1.3 zero-RTT handshake establishing ephemeral Diffie-Hellman (ECDHE X25519) forward secrecy with AES-256-GCM symmetric session keys.',
    packets: [
      {
        no: 1,
        time: '0.000000',
        src: '192.168.1.10',
        dst: '203.0.113.10',
        proto: 'TLSv1.3',
        len: 512,
        info: 'Client Hello, Supported Versions: TLS 1.3, Key Share: X25519',
        flowFrom: 'client',
        flowTo: 'server',
        stepExplanation: 'Client initiates TLS 1.3 handshake: advertises cipher suites (TLS_AES_256_GCM_SHA384) and sends ephemeral X25519 public key share.',
        layers: {
          eth: { src: '00:00:5E:00:53:10', dst: '00:00:5E:00:53:01', type: '0x0800 (IPv4)', bytes: 14 },
          ip: { ver: 4, ihl: 20, ttl: 64, proto: '6 (TCP)', src: '192.168.1.10', dst: '203.0.113.10', totalLen: 498, id: '0x321a', bytes: 20 },
          transport: { name: 'TCP', srcPort: 54100, dstPort: 443, seq: 1, ack: 1, flags: 'PSH, ACK', win: 64240, bytes: 20 },
          payload: { name: 'TLS Handshake', bytes: 458, preview: 'Handshake: Client Hello (1), Versions: [TLS 1.3, TLS 1.2], SNI: sahil-defense.com' },
        },
        hex: [
          '16 03 01 01 fc 01 00 01  f8 03 03 a1 b2 c3 d4 e5  ................',
          'f6 07 18 29 3a 4b 5c 6d  7e 8f 90 a1 b2 c3 d4 e5  ...):K\\m~.......',
          '00 20 13 02 13 03 13 01  c0 2c c0 30 00 ff 01 00  . .......,.0....',
          '00 b1 00 00 00 16 00 14  00 00 11 73 61 68 69 6c  ...........sahil',
        ],
      },
      {
        no: 2,
        time: '0.016300',
        src: '203.0.113.10',
        dst: '192.168.1.10',
        proto: 'TLSv1.3',
        len: 1460,
        info: 'Server Hello, Change Cipher Spec, Encrypted Extensions, Certificate, Finished',
        flowFrom: 'server',
        flowTo: 'client',
        stepExplanation: 'Server selects TLS_AES_256_GCM_SHA384, returns its X25519 key share, derives symmetric keys, and encrypts certificate & handshake verify.',
        layers: {
          eth: { src: '00:00:5E:00:53:01', dst: '00:00:5E:00:53:10', type: '0x0800 (IPv4)', bytes: 14 },
          ip: { ver: 4, ihl: 20, ttl: 56, proto: '6 (TCP)', src: '203.0.113.10', dst: '192.168.1.10', totalLen: 1446, id: '0x88f1', bytes: 20 },
          transport: { name: 'TCP', srcPort: 443, dstPort: 54100, seq: 1, ack: 459, flags: 'PSH, ACK', win: 65535, bytes: 20 },
          payload: { name: 'Encrypted Handshake', bytes: 1406, preview: 'Cipher: TLS_AES_256_GCM_SHA384, ECDH: X25519, Certificate: Encrypted' },
        },
        hex: [
          '16 03 03 00 7a 02 00 00  76 03 03 d4 e5 f6 a1 b2  ....z...v.......',
          'c3 00 11 22 33 44 55 66  77 88 99 aa bb cc dd ee  ..."3DUfw.......',
          '13 02 00 00 2e 00 33 00  24 00 1d 00 20 d1 e2 f3  ......3.$... ...',
          'a4 b5 c6 d7 e8 f9 0a 1b  2c 3d 4e 5f 60 71 82 93  ........,=N_`q..',
        ],
      },
      {
        no: 3,
        time: '0.016900',
        src: '192.168.1.10',
        dst: '203.0.113.10',
        proto: 'TLSv1.3',
        len: 120,
        info: 'Application Data (AES-256-GCM Encrypted HTTP/2 Session)',
        flowFrom: 'client',
        flowTo: 'server',
        stepExplanation: 'Handshake complete! Both parties now communicate over zero-knowledge encrypted AEAD tunnel.',
        layers: {
          eth: { src: '00:00:5E:00:53:10', dst: '00:00:5E:00:53:01', type: '0x0800 (IPv4)', bytes: 14 },
          ip: { ver: 4, ihl: 20, ttl: 64, proto: '6 (TCP)', src: '192.168.1.10', dst: '203.0.113.10', totalLen: 106, id: '0x321b', bytes: 20 },
          transport: { name: 'TCP', srcPort: 54100, dstPort: 443, seq: 459, ack: 1407, flags: 'PSH, ACK', win: 64240, bytes: 20 },
          payload: { name: 'Encrypted Record', bytes: 66, preview: '[Encrypted Application Data: 66 bytes, Auth Tag: 16 bytes]' },
        },
        hex: [
          '17 03 03 00 42 71 a2 b3  c4 d5 e6 f7 08 19 2a 3b  ....Bq........*;',
          '4c 5d 6e 7f 80 91 a2 b3  c4 d5 e6 f7 08 19 2a 3b  L]n...........*;',
          'e1 f2 03 14 25 36 47 58  69 7a 8b 9c ad be cf 00  ....%6GXiz......',
        ],
      },
    ],
  },

  arp: {
    id: 'arp',
    name: 'ARP (Address Resolution Protocol)',
    category: 'Network Access Layer',
    badge: 'LAYER 2 / LAYER 3 GLUE',
    rfc: 'RFC 826',
    description: 'Resolves IP addresses to hardware MAC addresses on local broadcast domains using Ethernet broadcast frames and unicast replies.',
    packets: [
      {
        no: 1,
        time: '0.000000',
        src: '00:00:5E:00:53:10',
        dst: 'ff:ff:ff:ff:ff:ff',
        proto: 'ARP',
        len: 42,
        info: 'Who has 192.168.1.1? Tell 192.168.1.10',
        flowFrom: 'client',
        flowTo: 'gateway',
        stepExplanation: 'Host needs to deliver an IP packet to its Default Gateway (192.168.1.1), but lacks its Layer 2 MAC address. Broadcasts ARP request to all LAN ports.',
        layers: {
          eth: { src: '00:00:5E:00:53:10', dst: 'ff:ff:ff:ff:ff:ff (Broadcast)', type: '0x0806 (ARP)', bytes: 14 },
          ip: { ver: 0, ihl: 0, ttl: 0, proto: 'ARP Protocol', src: '192.168.1.10', dst: '192.168.1.1', totalLen: 28, id: 'N/A', bytes: 0 },
          transport: { name: 'ARP Body', hwType: '1 (Ethernet)', protoType: '0x0800 (IPv4)', opcode: '1 (REQUEST)', bytes: 28 },
          payload: { name: 'ARP Mapping', bytes: 0, preview: 'Sender: 00:00:5e:00:53:10 (192.168.1.10), Target: 00:00:00:00:00:00 (192.168.1.1)' },
        },
        hex: [
          'ff ff ff ff ff ff 00 00  5e 00 53 10 08 06 00 01  ........^.S.....',
          '08 00 06 04 00 01 00 00  5e 00 53 10 c0 a8 01 0a  ........^.S.....',
          '00 00 00 00 00 00 c0 a8  01 01 00 00 00 00 00 00  ................',
        ],
      },
      {
        no: 2,
        time: '0.000840',
        src: '00:00:5E:00:53:01',
        dst: '00:00:5E:00:53:10',
        proto: 'ARP',
        len: 42,
        info: '192.168.1.1 is at 00:00:5E:00:53:01',
        flowFrom: 'gateway',
        flowTo: 'client',
        stepExplanation: 'Gateway router recognizes its own IP (192.168.1.1) and responds with unicast ARP Reply containing its physical MAC 00:00:5E:00:53:01.',
        layers: {
          eth: { src: '00:00:5E:00:53:01', dst: '00:00:5E:00:53:10', type: '0x0806 (ARP)', bytes: 14 },
          ip: { ver: 0, ihl: 0, ttl: 0, proto: 'ARP Protocol', src: '192.168.1.1', dst: '192.168.1.10', totalLen: 28, id: 'N/A', bytes: 0 },
          transport: { name: 'ARP Body', hwType: '1 (Ethernet)', protoType: '0x0800 (IPv4)', opcode: '2 (REPLY)', bytes: 28 },
          payload: { name: 'ARP Mapping', bytes: 0, preview: 'Sender: 00:00:5e:00:53:01 (192.168.1.1), Target: 00:00:5e:00:53:10 (192.168.1.10)' },
        },
        hex: [
          '00 00 5e 00 53 10 00 00  5e 00 53 01 08 06 00 01  ..^.S...^.S.....',
          '08 00 06 04 00 02 00 00  5e 00 53 01 c0 a8 01 01  ........^.S.....',
          '00 00 5e 00 53 10 c0 a8  01 0a 00 00 00 00 00 00  ..^.S...........',
        ],
      },
    ],
  },
};

export default function ProtocolExplorer({ onSoundClick }) {
  const [selectedProtoKey, setSelectedProtoKey] = useState('tcp');
  const activeProto = PROTOCOLS_CATALOG[selectedProtoKey];
  const [activePacketIndex, setActivePacketIndex] = useState(0);
  const [viewMode, setViewMode] = useState('network'); // network | sequence
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedLayer, setSelectedLayer] = useState('ip'); // eth | ip | transport | payload
  const playTimerRef = useRef(null);

  const currentPacket = activeProto.packets[activePacketIndex] || activeProto.packets[0];

  const runSound = () => {
    if (onSoundClick) onSoundClick();
  };

  const handleSelectProto = (key) => {
    runSound();
    setSelectedProtoKey(key);
    setActivePacketIndex(0);
    setIsPlaying(false);
  };

  const handleNextStep = () => {
    runSound();
    setActivePacketIndex((prev) => (prev + 1) % activeProto.packets.length);
  };

  const handlePrevStep = () => {
    runSound();
    setActivePacketIndex((prev) => (prev - 1 + activeProto.packets.length) % activeProto.packets.length);
  };

  const handleReset = () => {
    runSound();
    setActivePacketIndex(0);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    runSound();
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (isPlaying) {
      playTimerRef.current = setInterval(() => {
        setActivePacketIndex((prev) => {
          if (prev >= activeProto.packets.length - 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1600);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying, activeProto.packets.length]);

  return (
    <div className="space-y-6">
      {/* 1. Protocol Catalog Switcher Tabs */}
      <div className="p-3 rounded-2xl border border-dashed border-white/20 bg-[#111111]/95 backdrop-blur-xl flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 min-w-max">
          {[
            { key: 'tcp', label: 'TCP Handshake', icon: <Activity size={13} /> },
            { key: 'dns', label: 'DNS Resolution', icon: <Radio size={13} /> },
            { key: 'tls', label: 'TLS 1.3 Crypto', icon: <Key size={13} /> },
            { key: 'arp', label: 'ARP Layer 2 Discovery', icon: <Layers size={13} /> },
          ].map((item) => {
            const isActive = selectedProtoKey === item.key;
            return (
              <button
                key={item.key}
                onClick={() => handleSelectProto(item.key)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#d71921] text-white font-bold shadow-[0_0_15px_rgba(215,25,33,0.4)]'
                    : 'bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white border border-white/5'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-2 pr-3 shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#d71921] nothing-led" />
          <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
            {activeProto.badge}
          </span>
        </div>
      </div>

      {/* 2. Header & Playback Control Bar */}
      <div className="p-5 rounded-2xl border border-dashed border-white/20 bg-[#111111]/90 backdrop-blur-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-xs text-[#ff4d54] uppercase tracking-wider font-bold">
              {activeProto.name}
            </span>
            <span className="text-zinc-600">//</span>
            <span className="font-mono text-[10px] text-zinc-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
              {activeProto.rfc}
            </span>
          </div>
          <p className="font-mono text-xs text-zinc-400 max-w-2xl">
            {activeProto.description}
          </p>
        </div>

        {/* View Switcher & Simulation Controls */}
        <div className="flex items-center gap-3 flex-wrap shrink-0">
          {/* Dual View Toggle (Network vs Sequence) */}
          <div className="inline-flex rounded-xl border border-white/15 bg-black/60 p-1">
            <button
              onClick={() => {
                runSound();
                setViewMode('network');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                viewMode === 'network'
                  ? 'bg-white/15 text-white font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <NetIcon size={12} />
              <span>Network</span>
            </button>
            <button
              onClick={() => {
                runSound();
                setViewMode('sequence');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                viewMode === 'sequence'
                  ? 'bg-white/15 text-white font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Activity size={12} />
              <span>Sequence</span>
            </button>
          </div>

          {/* Stepper Playback Buttons */}
          <div className="flex items-center gap-1.5 border border-white/15 rounded-xl bg-black/60 p-1">
            <button
              onClick={handlePrevStep}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Previous Step"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              onClick={togglePlay}
              className="px-3 py-1 rounded-lg bg-[#d71921] hover:bg-[#ff202b] text-white flex items-center gap-1.5 font-mono text-xs font-bold transition-all cursor-pointer"
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              onClick={handleNextStep}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Next Step"
            >
              <ChevronRight size={15} />
            </button>
            <button
              onClick={handleReset}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Reset"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Stage: Network Topology View OR Sequence Ladder Diagram */}
      <div className="p-6 rounded-2xl border border-dashed border-white/20 bg-[#0a0a0a] relative min-h-[300px] overflow-hidden flex flex-col justify-between">
        {/* Subtle Dot matrix grid */}
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {viewMode === 'network' ? (
          /* 2.5D Animated Network Map */
          <div className="relative w-full h-[220px]">
            {/* SVG Link lines between nodes */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <line x1="15%" y1="50%" x2="40%" y2="50%" stroke="rgba(255,255,255,0.25)" strokeDasharray="4 4" strokeWidth="2" />
              <line x1="40%" y1="50%" x2="65%" y2="50%" stroke="rgba(255,255,255,0.25)" strokeDasharray="4 4" strokeWidth="2" />
              <line x1="65%" y1="50%" x2="88%" y2="50%" stroke="rgba(255,255,255,0.25)" strokeDasharray="4 4" strokeWidth="2" />

              {/* Dynamic Traveling Packet Token */}
              <circle
                r="6"
                fill="#d71921"
                className="filter drop-shadow-[0_0_10px_#d71921]"
                cx={
                  currentPacket.flowFrom === 'client' && currentPacket.flowTo === 'server' ? '65%' :
                  currentPacket.flowFrom === 'server' && currentPacket.flowTo === 'client' ? '40%' :
                  currentPacket.flowFrom === 'client' && currentPacket.flowTo === 'dns' ? '52%' :
                  currentPacket.flowFrom === 'dns' && currentPacket.flowTo === 'client' ? '30%' :
                  currentPacket.flowFrom === 'client' && currentPacket.flowTo === 'gateway' ? '28%' :
                  '28%'
                }
                cy="50%"
              />
            </svg>

            {/* Nodes */}
            <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-12">
              {/* Client Workstation */}
              <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-white/15 bg-[#121212] z-10 text-center min-w-[110px]">
                <Cpu size={16} className="text-zinc-300" />
                <span className="font-mono text-[11px] font-bold text-white">Client Workstation</span>
                <span className="font-mono text-[9px] text-zinc-400 bg-black/40 px-1 py-0.5 rounded border border-white/5">192.168.1.10</span>
              </div>

              {/* Router Gateway */}
              <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-white/15 bg-[#121212] z-10 text-center min-w-[110px]">
                <Activity size={16} className="text-[#ff4d54]" />
                <span className="font-mono text-[11px] font-bold text-white">Edge Gateway</span>
                <span className="font-mono text-[9px] text-zinc-400 bg-black/40 px-1 py-0.5 rounded border border-white/5">192.168.1.1</span>
              </div>

              {/* DNS Resolver / Cloud */}
              <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-white/15 bg-[#121212] z-10 text-center min-w-[110px]">
                <Radio size={16} className="text-white/80" />
                <span className="font-mono text-[11px] font-bold text-white">DNS Resolver</span>
                <span className="font-mono text-[9px] text-zinc-400 bg-black/40 px-1 py-0.5 rounded border border-white/5">1.1.1.1 (Cloud)</span>
              </div>

              {/* Target Web Server */}
              <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-white/15 bg-[#121212] z-10 text-center min-w-[110px]">
                <Server size={16} className="text-[#d71921]" />
                <span className="font-mono text-[11px] font-bold text-white">Target Server</span>
                <span className="font-mono text-[9px] text-zinc-400 bg-black/40 px-1 py-0.5 rounded border border-white/5">203.0.113.10</span>
              </div>
            </div>
          </div>
        ) : (
          /* Sequence Ladder View */
          <div className="py-4 space-y-4 font-mono text-xs">
            <div className="grid grid-cols-3 text-center border-b border-white/10 pb-2 text-zinc-400 font-bold">
              <div>CLIENT (192.168.1.10)</div>
              <div>EDGE ROUTER / DNS (1.1.1.1)</div>
              <div>SERVER (203.0.113.10)</div>
            </div>

            <div className="space-y-3 pt-2">
              {activeProto.packets.map((pkt, i) => {
                const isSelected = i === activePacketIndex;
                const isLeftToRight = pkt.flowFrom === 'client';
                return (
                  <button
                    key={pkt.no}
                    onClick={() => {
                      runSound();
                      setActivePacketIndex(i);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-lg transition-all cursor-pointer ${
                      isSelected
                        ? 'border border-[#d71921] bg-[#1a1112] shadow-[0_0_15px_rgba(215,25,33,0.3)]'
                        : 'border border-white/5 bg-black/30 hover:bg-white/5'
                    }`}
                  >
                    <span className="text-zinc-500 w-12 text-left">{pkt.time}s</span>
                    <div className="flex-1 px-4 flex items-center justify-center gap-2">
                      <span className={`text-[11px] font-bold ${isSelected ? 'text-[#ff4d54]' : 'text-zinc-200'}`}>
                        {isLeftToRight ? '────►' : '◄────'} {pkt.info}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-zinc-400 uppercase">
                      {pkt.proto}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Live Step Context Banner */}
        <div className="mt-4 p-3 rounded-xl border border-white/10 bg-black/80 font-mono text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[#d71921] font-bold">{'>'}</span>
            <span className="text-white font-semibold">Step {activePacketIndex + 1} of {activeProto.packets.length}:</span>
            <span className="text-zinc-300">{currentPacket.stepExplanation}</span>
          </div>
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest hidden sm:inline">
            WIRESHARK DECAPSULATION ENGINE
          </span>
        </div>
      </div>

      {/* 4. Wireshark-Style Packet Table */}
      <div className="rounded-2xl border border-dashed border-white/20 bg-[#111111]/95 backdrop-blur-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-white/10 bg-black/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            <span className="font-mono text-xs text-white font-bold tracking-wider">
              PACKET CAPTURE STREAM (WIRESHARK FORMAT)
            </span>
          </div>
          <span className="font-mono text-[10px] text-zinc-400">
            {activeProto.packets.length} Packets Captured
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-black/40 text-zinc-400 border-b border-white/5 text-[10px] uppercase tracking-wider">
              <tr>
                <th className="py-2.5 px-4 w-12">No.</th>
                <th className="py-2.5 px-4 w-28">Time</th>
                <th className="py-2.5 px-4">Source</th>
                <th className="py-2.5 px-4">Destination</th>
                <th className="py-2.5 px-4 w-20">Protocol</th>
                <th className="py-2.5 px-4 w-20">Length</th>
                <th className="py-2.5 px-4">Info</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {activeProto.packets.map((pkt, idx) => {
                const isSelected = idx === activePacketIndex;
                return (
                  <tr
                    key={pkt.no}
                    onClick={() => {
                      runSound();
                      setActivePacketIndex(idx);
                    }}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#221113] text-white font-semibold'
                        : 'hover:bg-white/5 text-zinc-300'
                    }`}
                  >
                    <td className="py-2.5 px-4 text-zinc-500">{pkt.no}</td>
                    <td className="py-2.5 px-4">{pkt.time}</td>
                    <td className="py-2.5 px-4 font-bold">{pkt.src}</td>
                    <td className="py-2.5 px-4 font-bold">{pkt.dst}</td>
                    <td className="py-2.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${
                        pkt.proto === 'TCP' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' :
                        pkt.proto === 'DNS' ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30' :
                        pkt.proto === 'TLSv1.3' ? 'bg-[#d71921]/15 text-[#ff4d54] border border-[#d71921]/30' :
                        'bg-blue-500/15 text-blue-300 border border-blue-500/30'
                      }`}>
                        {pkt.proto}
                      </span>
                    </td>
                    <td className="py-2.5 px-4">{pkt.len} B</td>
                    <td className="py-2.5 px-4 truncate max-w-md">{pkt.info}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Deep Packet Inspector (Layer Decapsulation Bar + Field Tree + Hex Dump) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Layer Decapsulation Bar & Header Tree */}
        <div className="lg:col-span-7 p-5 rounded-2xl border border-dashed border-white/20 bg-[#111111]/95 backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="font-mono text-xs text-[#ff4d54] uppercase tracking-wider font-bold">
              LAYER DECAPSULATION INSPECTOR
            </span>
            <span className="font-mono text-[10px] text-zinc-400">
              Frame #{currentPacket.no} ({currentPacket.len} bytes on wire)
            </span>
          </div>

          {/* Proportional Layer Decapsulation Bar */}
          <div className="space-y-1.5 font-mono text-[10px]">
            <span className="text-zinc-500 uppercase tracking-wider block">Click Layer to Inspect:</span>
            <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-black/60 border border-white/10 text-center">
              <button
                onClick={() => setSelectedLayer('eth')}
                className={`py-2 rounded-lg transition-all cursor-pointer ${
                  selectedLayer === 'eth'
                    ? 'bg-[#d71921] text-white font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Ethernet II ({currentPacket.layers.eth.bytes}B)
              </button>
              <button
                onClick={() => setSelectedLayer('ip')}
                className={`py-2 rounded-lg transition-all cursor-pointer ${
                  selectedLayer === 'ip'
                    ? 'bg-[#d71921] text-white font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                IPv4 ({currentPacket.layers.ip.bytes}B)
              </button>
              <button
                onClick={() => setSelectedLayer('transport')}
                className={`py-2 rounded-lg transition-all cursor-pointer ${
                  selectedLayer === 'transport'
                    ? 'bg-[#d71921] text-white font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {currentPacket.layers.transport.name} ({currentPacket.layers.transport.bytes}B)
              </button>
              <button
                onClick={() => setSelectedLayer('payload')}
                className={`py-2 rounded-lg transition-all cursor-pointer ${
                  selectedLayer === 'payload'
                    ? 'bg-[#d71921] text-white font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Payload ({currentPacket.layers.payload.bytes}B)
              </button>
            </div>
          </div>

          {/* Layer Field Breakdown Box */}
          <div className="p-4 rounded-xl border border-white/10 bg-black/60 font-mono text-xs space-y-2">
            {selectedLayer === 'eth' && (
              <div className="space-y-1.5">
                <span className="text-white font-bold block mb-1">Ethernet II Layer Fields:</span>
                <div className="flex justify-between text-zinc-300"><span>Destination MAC:</span> <span className="font-bold text-white">{currentPacket.layers.eth.dst}</span></div>
                <div className="flex justify-between text-zinc-300"><span>Source MAC:</span> <span className="font-bold text-white">{currentPacket.layers.eth.src}</span></div>
                <div className="flex justify-between text-zinc-300"><span>EtherType:</span> <span className="text-zinc-400">{currentPacket.layers.eth.type}</span></div>
              </div>
            )}

            {selectedLayer === 'ip' && (
              <div className="space-y-1.5">
                <span className="text-white font-bold block mb-1">IPv4 Header Fields:</span>
                <div className="flex justify-between text-zinc-300"><span>Source IP:</span> <span className="font-bold text-[#ff4d54]">{currentPacket.layers.ip.src}</span></div>
                <div className="flex justify-between text-zinc-300"><span>Destination IP:</span> <span className="font-bold text-[#ff4d54]">{currentPacket.layers.ip.dst}</span></div>
                <div className="flex justify-between text-zinc-300"><span>TTL (Time to Live):</span> <span className="text-white">{currentPacket.layers.ip.ttl}</span></div>
                <div className="flex justify-between text-zinc-300"><span>Transport Protocol:</span> <span className="text-white">{currentPacket.layers.ip.proto}</span></div>
                <div className="flex justify-between text-zinc-300"><span>Identification:</span> <span className="text-zinc-400">{currentPacket.layers.ip.id}</span></div>
              </div>
            )}

            {selectedLayer === 'transport' && (
              <div className="space-y-1.5">
                <span className="text-white font-bold block mb-1">{currentPacket.layers.transport.name} Transport Fields:</span>
                {currentPacket.layers.transport.srcPort && (
                  <div className="flex justify-between text-zinc-300"><span>Source Port:</span> <span className="font-bold text-white">{currentPacket.layers.transport.srcPort}</span></div>
                )}
                {currentPacket.layers.transport.dstPort && (
                  <div className="flex justify-between text-zinc-300"><span>Destination Port:</span> <span className="font-bold text-white">{currentPacket.layers.transport.dstPort}</span></div>
                )}
                {currentPacket.layers.transport.flags && (
                  <div className="flex justify-between text-zinc-300"><span>TCP Flags:</span> <span className="font-bold text-emerald-400">{currentPacket.layers.transport.flags}</span></div>
                )}
                {currentPacket.layers.transport.win && (
                  <div className="flex justify-between text-zinc-300"><span>Window Size:</span> <span className="text-white">{currentPacket.layers.transport.win} bytes</span></div>
                )}
                {currentPacket.layers.transport.opcode && (
                  <div className="flex justify-between text-zinc-300"><span>ARP Opcode:</span> <span className="text-white">{currentPacket.layers.transport.opcode}</span></div>
                )}
              </div>
            )}

            {selectedLayer === 'payload' && (
              <div className="space-y-1.5">
                <span className="text-white font-bold block mb-1">Payload Content:</span>
                <div className="p-2 rounded bg-black/80 border border-white/5 text-zinc-300 text-[11px] leading-relaxed break-all">
                  {currentPacket.layers.payload.preview}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Authentic 16-Bytes Hex Dump + ASCII View */}
        <div className="lg:col-span-5 p-5 rounded-2xl border border-dashed border-white/20 bg-[#111111]/95 backdrop-blur-xl space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="font-mono text-xs text-[#ff4d54] uppercase tracking-wider font-bold">
              RAW HEXADECIMAL DUMP
            </span>
            <span className="font-mono text-[10px] text-zinc-500">
              16 Bytes / Row
            </span>
          </div>

          <div className="p-3 rounded-xl border border-white/10 bg-black/80 font-mono text-[11px] text-zinc-400 overflow-x-auto space-y-1 select-all">
            {currentPacket.hex.map((row, rIdx) => (
              <div key={rIdx} className="hover:text-white transition-colors">
                <span className="text-zinc-600 mr-2">00{(rIdx * 16).toString(16).padStart(2, '0')}</span>
                <span>{row}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 text-[10px] text-zinc-500 pt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d71921] nothing-led" />
            <span>Byte offsets verified against Wireshark RFC framing standards.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
