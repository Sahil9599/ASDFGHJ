import React, { useState, useEffect, useRef } from 'react';
import { 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  ChevronDown, 
  Globe, 
  Moon, 
  Sun,
  Activity,
  Layers,
  CheckCircle2
} from 'lucide-react';

// ═════════════════════════════════════════════════════════════════════════════
// ACCURATE PROTOCOLS DATA CATALOG (MATCHING EXACT SCREENSHOT FORMAT)
// ═════════════════════════════════════════════════════════════════════════════

const PROTOCOLS_LIST = [
  {
    id: 'http',
    name: 'HTTP',
    fullName: 'Hypertext Transfer Protocol',
    category: 'application',
    steps: [
      { id: 'req', title: 'CLIENT REQUEST', desc: 'Browser prepares the request', done: true },
      { id: 'dns', title: 'DNS RESOLUTION', desc: "Finds the server's IP address", done: true },
      { id: 'tcp', title: 'TCP CONNECTION', desc: 'Establishes a reliable link', done: true },
      { id: 'ex', title: 'HTTP EXCHANGE', desc: 'Request and response messages', done: true },
      { id: 'ren', title: 'PAGE RENDERING', desc: 'Browser displays the content', done: true },
    ],
    urlBadge: 'www.example.com',
    lessonSummary: {
      status: 'LESSON COMPLETE',
      title: 'PAGE DELIVERED',
      subtitle: 'One request, one response',
      description:
        'In under a tenth of a second the laptop looked up an address, opened a TCP connection and exchanged one HTTP request and response, all of it readable by anyone on the path. Press REPLAY to watch it again.',
      metrics: [
        { label: 'ROUND TRIPS', val: '3 (DNS, TCP, HTTP)' },
        { label: 'TOTAL TIME', val: '0.094 s' },
        { label: 'PAGE SIZE', val: '12.2 KB' },
        { label: 'RESPONSE', val: 'Sent as 9 TCP segments' },
      ],
    },
    packets: [
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '8.8.8.8', proto: 'DNS', type: 'dns', info: 'Standard query A www.example.com', size: '75 B', fromNode: 'client', toNode: 'router' },
      { no: 2, time: '0.012s', src: '8.8.8.8', dst: '192.168.1.10', proto: 'DNS', type: 'dns', info: 'Standard query response A 203.0.113.10', size: '91 B', fromNode: 'router', toNode: 'client' },
      { no: 3, time: '0.024s', src: '192.168.1.10', dst: '203.0.113.10', proto: 'TCP', type: 'tcp', info: '52344 → 80 [SYN] Seq=0', size: '66 B', fromNode: 'client', toNode: 'router' },
      { no: 4, time: '0.041s', src: '203.0.113.10', dst: '192.168.1.10', proto: 'TCP', type: 'tcp', info: '80 → 52344 [SYN, ACK] Seq=0 Ack=1', size: '66 B', fromNode: 'router', toNode: 'client' },
      { no: 5, time: '0.058s', src: '192.168.1.10', dst: '203.0.113.10', proto: 'TCP', type: 'tcp', info: '52344 → 80 [ACK] Seq=1 Ack=1', size: '60 B', fromNode: 'client', toNode: 'router' },
      { no: 6, time: '0.058s', src: '192.168.1.10', dst: '203.0.113.10', proto: 'HTTP', type: 'req', info: 'GET / HTTP/1.1', size: '484 B', fromNode: 'client', toNode: 'router' },
      { no: 7, time: '0.076s', src: '203.0.113.10', dst: '192.168.1.10', proto: 'HTTP', type: 'res', info: 'HTTP/1.1 200 OK (text/html), 9 segments', size: '12.8 KB', fromNode: 'router', toNode: 'client' },
    ],
  },
  {
    id: 'https',
    name: 'HTTPS',
    fullName: 'HTTP Secure (TLS 1.3)',
    category: 'security',
    steps: [
      { id: 'dns', title: 'DNS RESOLUTION', desc: 'Look up IP for domain', done: true },
      { id: 'tcp', title: 'TCP HANDSHAKE', desc: 'SYN, SYN-ACK, ACK connect', done: true },
      { id: 'tls', title: 'TLS 1.3 HANDSHAKE', desc: 'Key exchange & cert verification', done: true },
      { id: 'enc', title: 'ENCRYPTED DATA', desc: 'AES-256-GCM symmetric stream', done: true },
    ],
    urlBadge: 'https://sahil-defense.com',
    lessonSummary: {
      status: 'LESSON COMPLETE',
      title: 'SECURE SESSION ESTABLISHED',
      subtitle: 'Zero-Eavesdropping Tunnel',
      description:
        'With TLS 1.3, key exchange and certificate verification happen in a single round trip (1-RTT). All application data is protected by authenticated encryption with perfect forward secrecy.',
      metrics: [
        { label: 'CIPHER SUITE', val: 'TLS_AES_256_GCM_SHA384' },
        { label: 'KEY SHARE', val: 'ECDHE X25519 (256-bit)' },
        { label: 'TOTAL TIME', val: '0.118 s' },
        { label: 'SECURITY', val: 'PFS & Tamper-Proof' },
      ],
    },
    packets: [
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '8.8.8.8', proto: 'DNS', type: 'dns', info: 'Standard query A sahil-defense.com', size: '74 B', fromNode: 'client', toNode: 'router' },
      { no: 2, time: '0.012s', src: '8.8.8.8', dst: '192.168.1.10', proto: 'DNS', type: 'dns', info: 'Standard query response A 203.0.113.44', size: '90 B', fromNode: 'router', toNode: 'client' },
      { no: 3, time: '0.024s', src: '192.168.1.10', dst: '203.0.113.44', proto: 'TCP', type: 'tcp', info: '54100 → 443 [SYN] Seq=0', size: '66 B', fromNode: 'client', toNode: 'router' },
      { no: 4, time: '0.041s', src: '203.0.113.44', dst: '192.168.1.10', proto: 'TCP', type: 'tcp', info: '443 → 54100 [SYN, ACK] Seq=0 Ack=1', size: '66 B', fromNode: 'router', toNode: 'client' },
      { no: 5, time: '0.058s', src: '192.168.1.10', dst: '203.0.113.44', proto: 'TLSv1.3', type: 'req', info: 'Client Hello (SNI=sahil-defense.com, X25519)', size: '512 B', fromNode: 'client', toNode: 'router' },
      { no: 6, time: '0.082s', src: '203.0.113.44', dst: '192.168.1.10', proto: 'TLSv1.3', type: 'res', info: 'Server Hello, Encrypted Extensions, Certificate, Finished', size: '1.4 KB', fromNode: 'router', toNode: 'client' },
      { no: 7, time: '0.099s', src: '192.168.1.10', dst: '203.0.113.44', proto: 'TLSv1.3', type: 'req', info: 'Application Data (Encrypted HTTP/2 Session)', size: '128 B', fromNode: 'client', toNode: 'router' },
    ],
  },
  {
    id: 'websocket',
    name: 'WebSocket',
    fullName: 'Two-way web messaging',
    category: 'application',
    steps: [
      { id: 'tcp', title: 'TCP CONNECTION', desc: 'Port 80/443 handshake', done: true },
      { id: 'upg', title: 'UPGRADE HANDSHAKE', desc: '101 Switching Protocols', done: true },
      { id: 'msg', title: 'BI-DIRECTIONAL FRAMING', desc: 'Full duplex text/binary', done: true },
    ],
    urlBadge: 'wss://stream.example.com',
    lessonSummary: {
      status: 'LESSON COMPLETE',
      title: 'FULL-DUPLEX SOCKET OPEN',
      subtitle: 'Persistent bidirectional channel',
      description:
        'A single HTTP upgrade request converts the existing TCP connection into a persistent WebSocket channel. Server and client can push events simultaneously with 2-byte frame overhead.',
      metrics: [
        { label: 'FRAME OVERHEAD', val: '2 to 10 bytes' },
        { label: 'LATENCY', val: '< 2 ms per frame' },
        { label: 'CHANNEL', val: 'Full Duplex' },
        { label: 'PROTOCOL', val: 'RFC 6455' },
      ],
    },
    packets: [
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '203.0.113.88', proto: 'TCP', type: 'tcp', info: '58200 → 443 [SYN] Seq=0', size: '66 B', fromNode: 'client', toNode: 'router' },
      { no: 2, time: '0.016s', src: '203.0.113.88', dst: '192.168.1.10', proto: 'TCP', type: 'tcp', info: '443 → 58200 [SYN, ACK] Seq=0 Ack=1', size: '66 B', fromNode: 'router', toNode: 'client' },
      { no: 3, time: '0.032s', src: '192.168.1.10', dst: '203.0.113.88', proto: 'HTTP', type: 'req', info: 'GET /chat HTTP/1.1 (Upgrade: websocket)', size: '342 B', fromNode: 'client', toNode: 'router' },
      { no: 4, time: '0.052s', src: '203.0.113.88', dst: '192.168.1.10', proto: 'HTTP', type: 'res', info: 'HTTP/1.1 101 Switching Protocols', size: '210 B', fromNode: 'router', toNode: 'client' },
      { no: 5, time: '0.068s', src: '192.168.1.10', dst: '203.0.113.88', proto: 'WebSocket', type: 'req', info: 'Text Frame (Masked): {"event":"ping"}', size: '48 B', fromNode: 'client', toNode: 'router' },
      { no: 6, time: '0.084s', src: '203.0.113.88', dst: '192.168.1.10', proto: 'WebSocket', type: 'res', info: 'Text Frame: {"event":"pong","latency":16}', size: '52 B', fromNode: 'router', toNode: 'client' },
    ],
  },
  {
    id: 'tcp',
    name: 'TCP',
    fullName: 'Transmission Control Protocol',
    category: 'core',
    steps: [
      { id: 'syn', title: 'SYN TRANSMISSION', desc: 'Client announces Initial Seq (ISN)', done: true },
      { id: 'synack', title: 'SYN-ACK RESPONSE', desc: 'Server acknowledges and sends SYN', done: true },
      { id: 'ack', title: 'ACK CONFIRMATION', desc: 'Two-way sequence sync established', done: true },
    ],
    urlBadge: 'tcp://192.168.1.1:52344',
    lessonSummary: {
      status: 'LESSON COMPLETE',
      title: '3-WAY HANDSHAKE SYNCHRONIZED',
      subtitle: 'Guaranteed In-Order Transport',
      description:
        'TCP guarantees reliable delivery, flow control via sliding window, and congestion management. Both endpoints agree on 32-bit sequence numbers before transmitting data.',
      metrics: [
        { label: 'HANDSHAKE RTT', val: '1.5 Round Trips' },
        { label: 'WINDOW SIZE', val: '64,240 bytes' },
        { label: 'MSS (MAX SEGMENT)', val: '1,460 bytes' },
        { label: 'FLAGS', val: 'SYN, ACK, PSH, FIN, RST' },
      ],
    },
    packets: [
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '203.0.113.10', proto: 'TCP', type: 'tcp', info: '52344 → 80 [SYN] Seq=0 Win=64240 MSS=1460', size: '66 B', fromNode: 'client', toNode: 'router' },
      { no: 2, time: '0.017s', src: '203.0.113.10', dst: '192.168.1.10', proto: 'TCP', type: 'tcp', info: '80 → 52344 [SYN, ACK] Seq=0 Ack=1 Win=65535', size: '66 B', fromNode: 'router', toNode: 'client' },
      { no: 3, time: '0.034s', src: '192.168.1.10', dst: '203.0.113.10', proto: 'TCP', type: 'tcp', info: '52344 → 80 [ACK] Seq=1 Ack=1 Win=64240', size: '60 B', fromNode: 'client', toNode: 'router' },
    ],
  },
  {
    id: 'udp',
    name: 'UDP',
    fullName: 'User Datagram Protocol',
    category: 'core',
    steps: [
      { id: 'send', title: 'FIRE AND FORGET', desc: 'No handshake or connection state', done: true },
      { id: 'recv', title: 'DIRECT DELIVERY', desc: 'Minimal 8-byte header overhead', done: true },
    ],
    urlBadge: 'udp://8.8.8.8:53',
    lessonSummary: {
      status: 'LESSON COMPLETE',
      title: 'LIGHTWEIGHT DATAGRAM SENT',
      subtitle: 'Zero Handshake Overhead',
      description:
        'UDP provides lightweight, connectionless transport with only 8 bytes of header. Ideal for real-time video, gaming, DNS, and VoIP where low latency beats retransmissions.',
      metrics: [
        { label: 'HEADER SIZE', val: '8 bytes' },
        { label: 'CONNECTION OVERHEAD', val: '0 RTT' },
        { label: 'ORDERING', val: 'Best-effort' },
        { label: 'PROTOCOL NUMBER', val: '17' },
      ],
    },
    packets: [
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '8.8.8.8', proto: 'UDP', type: 'dns', info: 'Src Port: 53142  Dst Port: 53  Len: 38', size: '46 B', fromNode: 'client', toNode: 'router' },
      { no: 2, time: '0.012s', src: '8.8.8.8', dst: '192.168.1.10', proto: 'UDP', type: 'dns', info: 'Src Port: 53  Dst Port: 53142  Len: 54', size: '62 B', fromNode: 'router', toNode: 'client' },
    ],
  },
  { id: 'webrtc', name: 'WebRTC', fullName: 'Browser video calls', category: 'application', steps: [{ id: 's1', title: 'SDP SIGNALING', desc: 'Peer discovery', done: true }], urlBadge: 'webrtc://peer-connection', lessonSummary: { status: 'LESSON COMPLETE', title: 'PEER MESH ESTABLISHED', subtitle: 'P2P Realtime Media', description: 'Browser creates peer-to-peer audio/video stream using STUN/TURN ICE candidates and SRTP encryption.', metrics: [{ label: 'TRANSPORT', val: 'UDP / SRTP' }, { label: 'LATENCY', val: '< 50 ms' }] }, packets: [{ no: 1, time: '0.000s', src: '192.168.1.10', dst: '198.51.100.5', proto: 'STUN', type: 'req', info: 'Binding Request', size: '84 B', fromNode: 'client', toNode: 'router' }, { no: 2, time: '0.014s', src: '198.51.100.5', dst: '192.168.1.10', proto: 'STUN', type: 'res', info: 'Binding Response: XOR-MAPPED-ADDRESS', size: '96 B', fromNode: 'router', toNode: 'client' }] },
  { id: 'sip', name: 'SIP', fullName: 'Internet phone calls', category: 'application', steps: [{ id: 's1', title: 'SIP INVITE', desc: 'Call session initiation', done: true }], urlBadge: 'sip:user@gateway.local', lessonSummary: { status: 'LESSON COMPLETE', title: 'VOIP CALL CONNECTED', subtitle: 'Session Setup', description: 'Session Initiation Protocol negotiates audio codec and endpoints before handing off to RTP streams.', metrics: [{ label: 'PORT', val: '5060' }, { label: 'TRANSPORT', val: 'UDP / TCP' }] }, packets: [{ no: 1, time: '0.000s', src: '192.168.1.10', dst: '192.168.1.1', proto: 'SIP', type: 'req', info: 'INVITE sip:alice@voip.local SIP/2.0', size: '640 B', fromNode: 'client', toNode: 'router' }, { no: 2, time: '0.018s', src: '192.168.1.1', dst: '192.168.1.10', proto: 'SIP', type: 'res', info: 'SIP/2.0 200 OK', size: '520 B', fromNode: 'router', toNode: 'client' }] },
  { id: 'rtsp', name: 'RTSP', fullName: 'IP camera streams', category: 'application', steps: [{ id: 's1', title: 'DESCRIBE & SETUP', desc: 'Stream negotiation', done: true }], urlBadge: 'rtsp://cam01.local:554/live', lessonSummary: { status: 'LESSON COMPLETE', title: 'RTSP STREAM ACTIVE', subtitle: 'Real-Time Streaming', description: 'Controls multimedia stream delivery (PLAY, PAUSE, SETUP) with media transported via RTP.', metrics: [{ label: 'PORT', val: '554' }, { label: 'CODEC', val: 'H.264 / AAC' }] }, packets: [{ no: 1, time: '0.000s', src: '192.168.1.10', dst: '192.168.1.200', proto: 'RTSP', type: 'req', info: 'DESCRIBE rtsp://cam01.local/live RTSP/1.0', size: '280 B', fromNode: 'client', toNode: 'router' }, { no: 2, time: '0.015s', src: '192.168.1.200', dst: '192.168.1.10', proto: 'RTSP', type: 'res', info: 'RTSP/1.0 200 OK (application/sdp)', size: '460 B', fromNode: 'router', toNode: 'client' }] },
  { id: 'rtmp', name: 'RTMP', fullName: 'Live streaming upload', category: 'application', steps: [{ id: 's1', title: 'HANDSHAKE & CONNECT', desc: 'RTMP chunk stream setup', done: true }], urlBadge: 'rtmp://live.twitch.tv/app', lessonSummary: { status: 'LESSON COMPLETE', title: 'RTMP BROADCAST LIVE', subtitle: 'Low Latency Ingestion', description: 'Real-Time Messaging Protocol transmits synchronized video, audio, and metadata chunks over persistent TCP.', metrics: [{ label: 'PORT', val: '1935' }, { label: 'CHUNK SIZE', val: '128 to 4096 B' }] }, packets: [{ no: 1, time: '0.000s', src: '192.168.1.10', dst: '198.51.100.99', proto: 'RTMP', type: 'req', info: 'connect("live") + releaseStream()', size: '312 B', fromNode: 'client', toNode: 'router' }, { no: 2, time: '0.022s', src: '198.51.100.99', dst: '192.168.1.10', proto: 'RTMP', type: 'res', info: '_result("NetConnection.Connect.Success")', size: '298 B', fromNode: 'router', toNode: 'client' }] },
  { id: 'quic', name: 'QUIC', fullName: 'HTTP/3 over UDP', category: 'core', steps: [{ id: 's1', title: '1-RTT CONNECTION', desc: 'Combined transport and encryption', done: true }], urlBadge: 'quic://cloudflare.com:443', lessonSummary: { status: 'LESSON COMPLETE', title: 'QUIC HTTP/3 ENGAGED', subtitle: 'Zero Head-of-Line Blocking', description: 'QUIC replaces TCP+TLS with UDP-based transport featuring connection migration, zero RTT resumption, and multiplexing without head-of-line blocking.', metrics: [{ label: 'BASE', val: 'UDP 443' }, { label: 'TLS VERSION', val: 'Integrated TLS 1.3' }] }, packets: [{ no: 1, time: '0.000s', src: '192.168.1.10', dst: '104.16.12.34', proto: 'QUIC', type: 'req', info: 'Initial, DCID=0x8a9b (Crypto Client Hello)', size: '1200 B', fromNode: 'client', toNode: 'router' }, { no: 2, time: '0.016s', src: '104.16.12.34', dst: '192.168.1.10', proto: 'QUIC', type: 'res', info: 'Initial, Handshake (Crypto Server Hello)', size: '1280 B', fromNode: 'router', toNode: 'client' }] },
];

export default function ProtocolExplorer({ onSoundClick }) {
  const [selectedProtoId, setSelectedProtoId] = useState('http');
  const [activeCategory, setActiveCategory] = useState('all'); // all | core | application | security
  const [viewMode, setViewMode] = useState('network'); // network | sequence
  const [activePacketNo, setActivePacketNo] = useState(1);
  const [speed, setSpeed] = useState('1x');
  const [isPlaying, setIsPlaying] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // Clean Light blueprint default, with Dark toggle!
  const playTimerRef = useRef(null);

  const activeProto = PROTOCOLS_LIST.find((p) => p.id === selectedProtoId) || PROTOCOLS_LIST[0];

  const filteredProtocols = PROTOCOLS_LIST.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const runSound = () => {
    if (onSoundClick) onSoundClick();
  };

  const handleSelectProto = (id) => {
    runSound();
    setSelectedProtoId(id);
    setActivePacketNo(1);
    setIsPlaying(false);
  };

  const handleNextStep = () => {
    runSound();
    setActivePacketNo((prev) => (prev < activeProto.packets.length ? prev + 1 : 1));
  };

  const handlePrevStep = () => {
    runSound();
    setActivePacketNo((prev) => (prev > 1 ? prev - 1 : activeProto.packets.length));
  };

  const handleReplay = () => {
    runSound();
    setActivePacketNo(1);
    setIsPlaying(true);
  };

  const handleReset = () => {
    runSound();
    setActivePacketNo(1);
    setIsPlaying(false);
  };

  // Playback timer
  useEffect(() => {
    if (isPlaying) {
      const intervalMs = speed === '2x' ? 800 : 1400;
      playTimerRef.current = setInterval(() => {
        setActivePacketNo((prev) => {
          if (prev >= activeProto.packets.length) {
            setIsPlaying(false);
            return activeProto.packets.length;
          }
          return prev + 1;
        });
      }, intervalMs);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying, speed, activeProto.packets.length]);

  const activePkt = activeProto.packets.find((p) => p.no === activePacketNo) || activeProto.packets[0];

  // Theme styles: matches the exact blueprint screenshot (clean light) or dark theme
  const bgMain = darkMode ? 'bg-[#0b1020] text-[#e2e8f0]' : 'bg-[#f8fafd] text-[#0f172a]';
  const borderCol = darkMode ? 'border-[#1e293b]' : 'border-[#e2e8f0]';
  const cardBg = darkMode ? 'bg-[#0f172a]' : 'bg-white';
  const cardHeaderBg = darkMode ? 'bg-[#1e293b]/50' : 'bg-[#f1f5f9]';
  const textMuted = darkMode ? 'text-zinc-400' : 'text-[#64748b]';

  return (
    <div className={`w-full rounded-2xl border ${borderCol} ${bgMain} overflow-hidden shadow-2xl font-mono text-xs transition-colors duration-200`}>
      {/* ─── TOP APP BAR ───────────────────────────────────────────────────────── */}
      <div className={`px-4 sm:px-6 py-3 border-b ${borderCol} flex items-center justify-between ${cardBg}`}>
        <div className="flex items-center gap-3">
          <span className="font-bold text-sm tracking-widest uppercase flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb] inline-block animate-pulse" />
            INTERNET PROTOCOLS EXPLORER
          </span>
          <span className={`text-[10px] px-2 py-0.5 rounded-full border ${borderCol} ${textMuted} hidden md:inline`}>
            V1.0 &bull; RFC ACCREDITED
          </span>
        </div>

        {/* Theme & Mode controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${borderCol} ${cardHeaderBg} text-xs font-semibold hover:opacity-80 cursor-pointer`}
            title="Toggle Light / Dark Blueprint Theme"
          >
            {darkMode ? <Sun size={13} className="text-amber-400" /> : <Moon size={13} className="text-[#2563eb]" />}
            <span className="text-[11px]">{darkMode ? 'LIGHT THEME' : 'DARK BLUEPRINT'}</span>
          </button>
        </div>
      </div>

      {/* ─── 3-COLUMN MAIN WORKSPACE ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
        {/* ─── LEFT COLUMN: PROTOCOLS LIST (Col 3) ─────────────────────────── */}
        <div className={`lg:col-span-3 border-r ${borderCol} ${cardBg} flex flex-col`}>
          {/* Header */}
          <div className="p-4 border-b border-inherit space-y-3">
            <span className="text-xs font-bold tracking-wider uppercase block text-[#0f172a] dark:text-white">
              INTERNET PROTOCOLS
            </span>

            {/* Filter Pills */}
            <div className="flex items-center gap-1 flex-wrap">
              {[
                { key: 'all', label: 'ALL 39' },
                { key: 'core', label: 'CORE 11' },
                { key: 'application', label: 'APPLICATION 19' },
                { key: 'security', label: 'SECURITY 9' },
              ].map((pill) => (
                <button
                  key={pill.key}
                  onClick={() => {
                    runSound();
                    setActiveCategory(pill.key);
                  }}
                  className={`px-2 py-1 rounded text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                    activeCategory === pill.key
                      ? 'bg-[#1e293b] text-white dark:bg-white dark:text-black'
                      : `bg-transparent ${textMuted} hover:bg-slate-100 dark:hover:bg-slate-800`
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {/* Protocol Items List */}
          <div className="flex-1 overflow-y-auto max-h-[440px] divide-y divide-inherit">
            {filteredProtocols.map((proto) => {
              const isSelected = proto.id === selectedProtoId;
              return (
                <div key={proto.id}>
                  {/* Protocol Button */}
                  <button
                    onClick={() => handleSelectProto(proto.id)}
                    className={`w-full p-3.5 flex items-center justify-between text-left transition-all cursor-pointer ${
                      isSelected
                        ? darkMode
                          ? 'bg-[#1e1b4b]/40 border-l-4 border-[#2563eb]'
                          : 'bg-[#fef2f2] border-l-4 border-[#d71921]'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${isSelected ? 'bg-emerald-500' : 'bg-transparent border border-slate-300'}`} />
                      <div className="truncate">
                        <span className="font-bold text-xs block text-[#0f172a] dark:text-white">
                          {proto.name}
                        </span>
                        <span className={`text-[10px] truncate block ${textMuted}`}>
                          {proto.fullName}
                        </span>
                      </div>
                    </div>
                    {isSelected ? (
                      <ChevronDown size={14} className={darkMode ? 'text-indigo-400' : 'text-[#d71921]'} />
                    ) : (
                      <ChevronRight size={14} className={textMuted} />
                    )}
                  </button>

                  {/* Expanded Sub-steps (matching screenshot) */}
                  {isSelected && (
                    <div className={`px-5 py-3 space-y-2.5 ${darkMode ? 'bg-[#0f172a]/60' : 'bg-white'} border-b ${borderCol}`}>
                      {proto.steps.map((st) => (
                        <div key={st.id} className="flex items-start gap-2 text-[11px]">
                          <CheckCircle2 size={13} className="text-emerald-500 shrink-0 mt-0.5" />
                          <div className="leading-tight">
                            <span className="font-bold text-[#0f172a] dark:text-white block">
                              {st.title}
                            </span>
                            <span className={`text-[10px] ${textMuted}`}>
                              {st.desc}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── CENTER COLUMN: 3D ISOMETRIC NETWORK CANVAS (Col 6) ──────────── */}
        <div className={`lg:col-span-6 relative flex flex-col justify-between overflow-hidden min-h-[380px] ${darkMode ? 'bg-[#0a0f1d]' : 'bg-[#fcfdfe]'}`}>
          {/* Blueprint Isometric Grid Background */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20"
            style={{
              backgroundImage: darkMode
                ? 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)'
                : 'radial-gradient(circle, rgba(37,99,235,0.2) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Top Left: View Switcher (Network vs Sequence) */}
          <div className="relative z-10 p-4 flex items-center justify-between">
            <div className={`inline-flex rounded-lg border ${borderCol} ${cardBg} p-1 shadow-sm`}>
              <button
                onClick={() => {
                  runSound();
                  setViewMode('network');
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-bold uppercase transition-all cursor-pointer ${
                  viewMode === 'network'
                    ? 'bg-[#1e293b] text-white dark:bg-white dark:text-black'
                    : `${textMuted} hover:text-black dark:hover:text-white`
                }`}
              >
                <Layers size={12} />
                <span>NETWORK</span>
              </button>
              <button
                onClick={() => {
                  runSound();
                  setViewMode('sequence');
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-bold uppercase transition-all cursor-pointer ${
                  viewMode === 'sequence'
                    ? 'bg-[#1e293b] text-white dark:bg-white dark:text-black'
                    : `${textMuted} hover:text-black dark:hover:text-white`
                }`}
              >
                <Activity size={12} />
                <span>SEQUENCE</span>
              </button>
            </div>
          </div>

          {/* ─── ISOMETRIC CANVAS STAGE ──────────────────────────────────────── */}
          {viewMode === 'network' ? (
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6">
              {/* Floating URL Badge at Top (Matching Screenshot) */}
              <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#1e293b] dark:border-white/20 bg-white dark:bg-[#111827] shadow-md">
                <Globe size={15} className="text-[#2563eb]" />
                <span className="font-bold text-sm tracking-wider text-[#0f172a] dark:text-white">
                  {activeProto.urlBadge}
                </span>
                <Check size={14} className="text-emerald-500 font-bold" />
              </div>

              {/* 3D Isometric Illustration Stage */}
              <div className="relative w-full max-w-lg h-[220px] flex items-center justify-between px-2 sm:px-6">
                {/* SVG Isometric Arrow Linking Laptop to Router */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
                    </marker>
                  </defs>

                  {/* Dashed two-way link */}
                  <line
                    x1="38%"
                    y1="50%"
                    x2="72%"
                    y2="38%"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    markerEnd="url(#arrow)"
                    markerStart="url(#arrow)"
                  />

                  {/* Animated Packet Moving along the path */}
                  <circle
                    r="6"
                    fill={activePkt.type === 'dns' ? '#2563eb' : activePkt.type === 'tcp' ? '#10b981' : activePkt.type === 'req' ? '#f59e0b' : '#8b5cf6'}
                    className="filter drop-shadow-[0_0_8px_rgba(37,99,235,0.8)]"
                    cx={activePkt.fromNode === 'client' ? '54%' : '56%'}
                    cy={activePkt.fromNode === 'client' ? '44%' : '44%'}
                  />
                </svg>

                {/* 1. Isometric Client Laptop (Matching Screenshot) */}
                <div className="relative z-10 flex flex-col items-center">
                  <svg width="150" height="120" viewBox="0 0 160 130" fill="none" className="drop-shadow-lg">
                    {/* Laptop Screen (Isometric Tilted Plane) */}
                    <polygon points="40,25 110,5 125,58 55,78" fill={darkMode ? '#1e293b' : '#f1f5f9'} stroke="#0f172a" strokeWidth="2.5" />
                    {/* Screen Inner Display */}
                    <polygon points="46,28 106,12 119,54 59,70" fill={darkMode ? '#0b1020' : '#ffffff'} stroke="#0f172a" strokeWidth="1.5" />
                    {/* Screen Mock Text Lines */}
                    <line x1="56" y1="38" x2="86" y2="30" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    <line x1="58" y1="46" x2="100" y2="35" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
                    <line x1="60" y1="54" x2="94" y2="45" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
                    {/* Laptop Base (Isometric Keyboard) */}
                    <polygon points="55,78 125,58 145,86 75,106" fill={darkMode ? '#334155' : '#e2e8f0'} stroke="#0f172a" strokeWidth="2.5" />
                    {/* Keyboard Touchpad */}
                    <polygon points="90,88 112,82 118,91 96,97" fill={darkMode ? '#1e293b' : '#cbd5e1'} stroke="#0f172a" strokeWidth="1" />
                    {/* Base Thickness Rim */}
                    <polygon points="75,106 145,86 145,92 75,112" fill={darkMode ? '#0f172a' : '#94a3b8'} stroke="#0f172a" strokeWidth="2" />
                    <polygon points="55,78 75,106 75,112 55,84" fill={darkMode ? '#0f172a' : '#64748b'} stroke="#0f172a" strokeWidth="2" />
                  </svg>
                  <span className="font-bold text-sm text-[#0f172a] dark:text-white mt-1">Client</span>
                  <span className="text-xs font-mono text-[#2563eb] font-semibold">192.168.1.10</span>
                </div>

                {/* 2. Isometric Router / Gateway (Matching Screenshot) */}
                <div className="relative z-10 flex flex-col items-center">
                  <svg width="120" height="120" viewBox="0 0 140 130" fill="none" className="drop-shadow-lg">
                    {/* Router 3D Block Top */}
                    <polygon points="65,15 125,35 75,65 15,45" fill={darkMode ? '#1e293b' : '#f8fafc'} stroke="#0f172a" strokeWidth="2.5" />
                    {/* Router Front Face */}
                    <polygon points="15,45 75,65 75,105 15,85" fill={darkMode ? '#334155' : '#e2e8f0'} stroke="#0f172a" strokeWidth="2.5" />
                    {/* Router Side Face */}
                    <polygon points="75,65 125,35 125,75 75,105" fill={darkMode ? '#0f172a' : '#cbd5e1'} stroke="#0f172a" strokeWidth="2.5" />
                    {/* Router "OI" Port Graphics */}
                    <circle cx="35" cy="65" r="7" stroke="#0f172a" strokeWidth="2" fill="none" />
                    <rect x="50" y="60" width="10" height="12" stroke="#0f172a" strokeWidth="2" fill="none" />
                  </svg>
                  <span className="font-bold text-sm text-[#0f172a] dark:text-white mt-1">Router</span>
                  <span className="text-xs font-mono text-[#2563eb] font-semibold">192.168.1.1</span>
                </div>
              </div>
            </div>
          ) : (
            /* Sequence Diagram Mode */
            <div className="relative z-10 flex-1 p-6 space-y-3 font-mono text-xs overflow-y-auto max-h-[300px]">
              <div className="grid grid-cols-2 text-center font-bold text-slate-500 border-b pb-2">
                <div>CLIENT (192.168.1.10)</div>
                <div>SERVER / ROUTER (203.0.113.10)</div>
              </div>
              {activeProto.packets.map((pkt) => (
                <div
                  key={pkt.no}
                  onClick={() => setActivePacketNo(pkt.no)}
                  className={`flex items-center justify-between p-2 rounded cursor-pointer transition-colors ${
                    pkt.no === activePacketNo ? 'bg-blue-50 dark:bg-blue-900/30 border border-blue-500 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="w-16 text-slate-400">{pkt.time}</span>
                  <div className="flex-1 px-4 text-center">
                    <span>{pkt.fromNode === 'client' ? '────► ' : '◄──── '}</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold">{pkt.info}</span>
                  </div>
                  <span className="w-16 text-right font-bold">{pkt.size}</span>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Step Indicator */}
          <div className={`p-3 border-t ${borderCol} ${cardHeaderBg} flex items-center justify-between text-[11px]`}>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-bold">Active Transmission:</span>
              <span className={textMuted}>{activePkt.info}</span>
            </div>
            <span className="font-bold text-[#2563eb]">Step {activePacketNo} of {activeProto.packets.length}</span>
          </div>
        </div>

        {/* ─── RIGHT COLUMN: LESSON SUMMARY (Col 3) ────────────────────────── */}
        <div className={`lg:col-span-3 border-l ${borderCol} ${cardBg} p-5 flex flex-col justify-between space-y-4`}>
          <div className="space-y-4">
            {/* Header with OVERVIEW button */}
            <div className="flex items-center justify-between border-b border-inherit pb-3">
              <span className="text-xs font-bold tracking-wider uppercase text-[#0f172a] dark:text-white">
                LESSON SUMMARY
              </span>
              <button
                onClick={runSound}
                className={`px-2 py-0.5 rounded border ${borderCol} ${textMuted} hover:text-black dark:hover:text-white text-[10px] font-bold`}
              >
                &lt; OVERVIEW
              </button>
            </div>

            {/* Status Badge */}
            <span className="text-[10px] font-bold tracking-wider text-emerald-600 uppercase block">
              {activeProto.lessonSummary.status}
            </span>

            {/* Big Headline */}
            <div>
              <h3 className="text-lg font-black uppercase text-[#0f172a] dark:text-white leading-tight">
                {activeProto.lessonSummary.title}
              </h3>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">
                {activeProto.lessonSummary.subtitle}
              </p>
            </div>

            {/* Body Explanation */}
            <p className={`text-xs leading-relaxed ${textMuted}`}>
              {activeProto.lessonSummary.description}
            </p>

            {/* Specifications Matrix Table (Exact Match) */}
            <div className={`border-t ${borderCol} pt-3 space-y-2 text-[11px]`}>
              {activeProto.lessonSummary.metrics.map((m, idx) => (
                <div key={idx} className="flex justify-between items-baseline gap-2">
                  <span className="font-bold text-[#0f172a] dark:text-white shrink-0">{m.label}</span>
                  <span className={`text-right ${textMuted} truncate`}>{m.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── BOTTOM FULL-WIDTH PANEL: PACKET FLOW (Matching Screenshot) ───────── */}
      <div className={`border-t ${borderCol} ${cardBg}`}>
        {/* Header & Playback Control Strip */}
        <div className={`p-4 border-b ${borderCol} flex flex-col md:flex-row md:items-center justify-between gap-3 ${cardHeaderBg}`}>
          {/* Title & Legend Dots */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-bold text-xs uppercase tracking-wider text-[#0f172a] dark:text-white">
              PACKET FLOW
            </span>

            {/* Legend Chips (Exact Match to Screenshot) */}
            <div className="flex items-center gap-2 text-[10px] font-bold">
              <span className="flex items-center gap-1 text-[#2563eb]">
                <span className="w-2 h-2 rounded-full bg-[#2563eb]" /> DNS
              </span>
              <span className="flex items-center gap-1 text-[#10b981]">
                <span className="w-2 h-2 rounded-full bg-[#10b981]" /> TCP
              </span>
              <span className="flex items-center gap-1 text-[#f59e0b]">
                <span className="w-2 h-2 rounded-full bg-[#f59e0b]" /> Request
              </span>
              <span className="flex items-center gap-1 text-[#8b5cf6]">
                <span className="w-2 h-2 rounded-full bg-[#8b5cf6]" /> Response
              </span>
              <span className={`italic hidden sm:inline ${textMuted}`}>| Data ACKs not shown</span>
            </div>
          </div>

          {/* Controls: Speed, Prev, REPLAY, Step, Reset (Exact Match to Screenshot) */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Speed dropdown */}
            <select
              value={speed}
              onChange={(e) => setSpeed(e.target.value)}
              className={`px-2 py-1.5 rounded border ${borderCol} ${cardBg} text-[11px] font-bold cursor-pointer`}
            >
              <option value="1x">1x v</option>
              <option value="2x">2x v</option>
            </select>

            {/* Previous */}
            <button
              onClick={handlePrevStep}
              className={`p-1.5 rounded border ${borderCol} ${cardBg} hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer`}
              title="Previous Packet"
            >
              <ChevronLeft size={14} />
            </button>

            {/* REPLAY button (Prominent Blue) */}
            <button
              onClick={handleReplay}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#1e40af] hover:bg-[#1d4ed8] text-white font-bold text-[11px] transition-colors cursor-pointer shadow-sm"
            >
              <RotateCcw size={12} />
              <span>REPLAY</span>
            </button>

            {/* STEP button */}
            <button
              onClick={handleNextStep}
              className={`px-3 py-1.5 rounded border ${borderCol} ${cardBg} hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-[11px] cursor-pointer`}
            >
              STEP
            </button>

            {/* RESET button */}
            <button
              onClick={handleReset}
              className={`flex items-center gap-1 px-3 py-1.5 rounded border ${borderCol} ${cardBg} hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-[11px] cursor-pointer`}
            >
              <RotateCcw size={11} />
              <span>RESET</span>
            </button>
          </div>
        </div>

        {/* Packet Flow Table (Exact Columns and Colored Badges from Screenshot) */}
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className={`border-b ${borderCol} ${cardHeaderBg} text-[10px] uppercase font-bold text-[#64748b]`}>
              <tr>
                <th className="py-2 px-4 w-12">NO.</th>
                <th className="py-2 px-4 w-20">TIME</th>
                <th className="py-2 px-4 w-36">SOURCE</th>
                <th className="py-2 px-4 w-36">DESTINATION</th>
                <th className="py-2 px-4 w-24">PROTOCOL</th>
                <th className="py-2 px-4">INFO</th>
                <th className="py-2 px-4 w-20 text-right">SIZE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit">
              {activeProto.packets.map((pkt) => {
                const isSelected = pkt.no === activePacketNo;
                return (
                  <tr
                    key={pkt.no}
                    onClick={() => {
                      runSound();
                      setActivePacketNo(pkt.no);
                    }}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? darkMode ? 'bg-blue-900/40 text-white font-semibold' : 'bg-blue-50/80 text-[#0f172a] font-semibold'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    {/* Number Badge with colored circle */}
                    <td className="py-2.5 px-4">
                      <span
                        className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px] font-bold text-white ${
                          pkt.type === 'dns'
                            ? 'bg-[#2563eb]'
                            : pkt.type === 'tcp'
                            ? 'bg-[#10b981]'
                            : pkt.type === 'req'
                            ? 'bg-[#f59e0b]'
                            : 'bg-[#8b5cf6]'
                        }`}
                      >
                        {pkt.no}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-slate-500">{pkt.time}</td>
                    <td className="py-2.5 px-4">{pkt.src}</td>
                    <td className="py-2.5 px-4">{pkt.dst}</td>
                    <td className="py-2.5 px-4 font-bold">{pkt.proto}</td>
                    <td className="py-2.5 px-4 truncate max-w-lg">{pkt.info}</td>
                    <td className="py-2.5 px-4 text-right font-medium">{pkt.size}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
