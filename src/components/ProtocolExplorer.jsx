import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  ChevronDown, 
  Globe, 
  Activity, 
  Layers, 
  CheckCircle2, 
  Search, 
  Code2,
  ZoomIn,
  Play,
  Pause
} from 'lucide-react';

// ═════════════════════════════════════════════════════════════════════════════
// MATHEMATICAL 30° ISOMETRIC PROJECTION ENGINE
// ═════════════════════════════════════════════════════════════════════════════

const COS30 = Math.cos(Math.PI / 6); // ~0.866025
const SIN30 = 0.5;

function createIsoProjector(originX, originY) {
  return (u, v, z = 0) => [
    originX + (u - v) * COS30,
    originY + (u + v) * SIN30 - z,
  ];
}

const ptsToPoly = (points) => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

// ═════════════════════════════════════════════════════════════════════════════
// 19 PRODUCTION NETWORKING PROTOCOLS DATA CATALOG
// ═════════════════════════════════════════════════════════════════════════════

const PROTOCOLS_DATABASE = [
  {
    id: 'http',
    name: 'HTTP',
    fullName: 'Hypertext Transfer Protocol',
    category: 'application',
    badge: 'LAYER 7 APPLICATION',
    rfc: 'RFC 9110, RFC 9112',
    urlBadge: 'www.example.com',
    layer: 'Application (Layer 7)',
    port: '80',
    transport: 'TCP',
    activeNodes: ['client', 'router', 'dns', 'web'],
    steps: [
      { id: 'req', title: 'CLIENT REQUEST', desc: 'Browser prepares the request', packetIndex: 0 },
      { id: 'dns', title: 'DNS RESOLUTION', desc: "Finds the server's IP address", packetIndex: 1 },
      { id: 'tcp', title: 'TCP CONNECTION', desc: 'Establishes a reliable link', packetIndex: 4 },
      { id: 'ex', title: 'HTTP EXCHANGE', desc: 'Request and response messages', packetIndex: 6 },
      { id: 'ren', title: 'PAGE RENDERING', desc: 'Browser displays the content', packetIndex: 6 },
    ],
    overview: {
      title: 'Hypertext Transfer Protocol',
      description: 'HTTP is the foundational protocol of the World Wide Web. A client initiates a TCP connection and issues a structured plaintext request (GET, POST, HEAD) with header attributes, and the server replies with status codes, MIME headers, and response bodies.',
      facts: [
        { label: 'Layer', val: 'Application (Layer 7)' },
        { label: 'Default Port', val: '80 (HTTPS: 443)' },
        { label: 'Transport', val: 'TCP' },
        { label: 'Data Format', val: 'Plaintext headers + MIME body' },
        { label: 'Common Methods', val: 'GET, POST, PUT, DELETE, HEAD' },
        { label: 'Defined In', val: 'RFC 9110, RFC 9112' },
      ],
    },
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
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '8.8.8.8', proto: 'DNS', type: 'dns', info: 'Standard query A www.example.com', size: '75 B', from: 'client', to: 'dns', hex: '00 00 5e 00 53 10 08 00 45 00 00 3b 1a 2b 01 00' },
      { no: 2, time: '0.012s', src: '8.8.8.8', dst: '192.168.1.10', proto: 'DNS', type: 'dns', info: 'Standard query response A 203.0.113.10', size: '91 B', from: 'dns', to: 'client', hex: '00 00 5e 00 53 01 08 00 45 00 00 4b 1a 2b 81 80' },
      { no: 3, time: '0.024s', src: '192.168.1.10', dst: '203.0.113.10', proto: 'TCP', type: 'tcp', info: '52344 → 80 [SYN] Seq=0', size: '66 B', from: 'client', to: 'web', hex: '45 00 00 3c 4f 12 40 00 40 06 cc 88 00 50 a0 02' },
      { no: 4, time: '0.041s', src: '203.0.113.10', dst: '192.168.1.10', proto: 'TCP', type: 'tcp', info: '80 → 52344 [SYN, ACK] Seq=0 Ack=1', size: '66 B', from: 'web', to: 'client', hex: '45 00 00 3c 10 ae 40 00 38 06 00 50 cc 88 a0 12' },
      { no: 5, time: '0.058s', src: '192.168.1.10', dst: '203.0.113.10', proto: 'TCP', type: 'tcp', info: '52344 → 80 [ACK] Seq=1 Ack=1', size: '60 B', from: 'client', to: 'web', hex: '45 00 00 28 4f 13 40 00 40 06 cc 88 00 50 50 10' },
      { no: 6, time: '0.058s', src: '192.168.1.10', dst: '203.0.113.10', proto: 'HTTP', type: 'req', info: 'GET / HTTP/1.1', size: '484 B', from: 'client', to: 'web', hex: '47 45 54 20 2f 20 48 54 54 50 2f 31 2e 31 0d 0a' },
      { no: 7, time: '0.076s', src: '203.0.113.10', dst: '192.168.1.10', proto: 'HTTP', type: 'res', info: 'HTTP/1.1 200 OK (text/html), 9 segments', size: '12.8 KB', from: 'web', to: 'client', hex: '48 54 54 50 2f 31 2e 31 20 32 30 30 20 4f 4b 0d' },
    ],
  },
  {
    id: 'https',
    name: 'HTTPS',
    fullName: 'HTTP Secure (TLS 1.3)',
    category: 'security',
    badge: 'LAYER 7 ENCRYPTED',
    rfc: 'RFC 2818, RFC 8446',
    urlBadge: 'https://sahil-defense.com',
    layer: 'Application / Security',
    port: '443',
    transport: 'TCP + TLS 1.3',
    activeNodes: ['client', 'router', 'dns', 'web'],
    steps: [
      { id: 'dns', title: 'DNS RESOLUTION', desc: 'Finds the server IP address', packetIndex: 1 },
      { id: 'tcp', title: 'TCP HANDSHAKE', desc: 'Establishes port 443 stream', packetIndex: 4 },
      { id: 'tls', title: 'TLS 1.3 NEGOTIATION', desc: 'Key exchange & cert verify', packetIndex: 6 },
      { id: 'app', title: 'ENCRYPTED DATA', desc: 'AES-256-GCM symmetric payload', packetIndex: 6 },
    ],
    overview: {
      title: 'HTTP over TLS 1.3',
      description: 'HTTPS wraps standard HTTP traffic inside a TLS 1.3 cryptographic tunnel. It guarantees confidentiality, integrity, and server authentication through asymmetric X.509 PKI certificates and ephemeral elliptic curve Diffie-Hellman key exchange.',
      facts: [
        { label: 'Layer', val: 'Security / Transport Layer Security' },
        { label: 'Port', val: '443' },
        { label: 'Cipher Suite', val: 'TLS_AES_256_GCM_SHA384' },
        { label: 'Handshake Time', val: '1-RTT' },
        { label: 'Forward Secrecy', val: 'PFS via ECDHE X25519' },
      ],
    },
    lessonSummary: {
      status: 'LESSON COMPLETE',
      title: 'ZERO-KNOWLEDGE TUNNEL ACTIVE',
      subtitle: 'Authenticated & Encrypted',
      description: 'TLS 1.3 finished in a single round trip (1-RTT). All subsequent GET requests and HTML responses are encrypted with AES-256-GCM, preventing snooping or ISP injection.',
      metrics: [
        { label: 'CIPHER SUITE', val: 'TLS_AES_256_GCM_SHA384' },
        { label: 'KEY EXCHANGE', val: 'X25519 (256-bit ECDH)' },
        { label: 'ROUND TRIPS', val: '3 (DNS, TCP, TLS)' },
        { label: 'SECURITY STATUS', val: 'Zero Vulnerabilities' },
      ],
    },
    packets: [
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '8.8.8.8', proto: 'DNS', type: 'dns', info: 'Standard query A sahil-defense.com', size: '74 B', from: 'client', to: 'dns', hex: '1a 2b 01 00 00 01 00 00 0d 73 61 68 69 6c 03 63' },
      { no: 2, time: '0.012s', src: '8.8.8.8', dst: '192.168.1.10', proto: 'DNS', type: 'dns', info: 'Standard query response A 203.0.113.44', size: '90 B', from: 'dns', to: 'client', hex: '1a 2b 81 80 00 01 00 01 00 00 01 2c cb 00 71 2c' },
      { no: 3, time: '0.024s', src: '192.168.1.10', dst: '203.0.113.44', proto: 'TCP', type: 'tcp', info: '54100 → 443 [SYN] Seq=0', size: '66 B', from: 'client', to: 'web', hex: '45 00 00 3c 32 1a 40 00 40 06 d3 54 01 bb a0 02' },
      { no: 4, time: '0.041s', src: '203.0.113.44', dst: '192.168.1.10', proto: 'TCP', type: 'tcp', info: '443 → 54100 [SYN, ACK] Seq=0 Ack=1', size: '66 B', from: 'web', to: 'client', hex: '45 00 00 3c 88 f1 40 00 38 06 01 bb d3 54 a0 12' },
      { no: 5, time: '0.058s', src: '192.168.1.10', dst: '203.0.113.44', proto: 'TLSv1.3', type: 'req', info: 'Client Hello (SNI=sahil-defense.com, X25519)', size: '512 B', from: 'client', to: 'web', hex: '16 03 01 01 fc 01 00 01 f8 03 03 a1 b2 c3 d4 e5' },
      { no: 6, time: '0.082s', src: '203.0.113.44', dst: '192.168.1.10', proto: 'TLSv1.3', type: 'res', info: 'Server Hello, Certificate, Finished', size: '1.4 KB', from: 'web', to: 'client', hex: '16 03 03 00 7a 02 00 00 76 03 03 d4 e5 f6 a1 b2' },
      { no: 7, time: '0.099s', src: '192.168.1.10', dst: '203.0.113.44', proto: 'TLSv1.3', type: 'req', info: 'Application Data (Encrypted HTTP/2 Session)', size: '128 B', from: 'client', to: 'web', hex: '17 03 03 00 42 71 a2 b3 c4 d5 e6 f7 08 19 2a 3b' },
    ],
  },
  {
    id: 'websocket',
    name: 'WebSocket',
    fullName: 'Two-way web messaging',
    category: 'application',
    badge: 'LAYER 7 DUPLEX',
    rfc: 'RFC 6455',
    urlBadge: 'wss://stream.example.com',
    layer: 'Application (Layer 7)',
    port: '443',
    transport: 'TCP',
    activeNodes: ['client', 'router', 'web'],
    steps: [
      { id: 'tcp', title: 'TCP CONNECTION', desc: 'Port 443 handshake', packetIndex: 1 },
      { id: 'upg', title: 'UPGRADE HANDSHAKE', desc: '101 Switching Protocols', packetIndex: 3 },
      { id: 'msg', title: 'BI-DIRECTIONAL FRAMING', desc: 'Full duplex text/binary', packetIndex: 5 },
    ],
    overview: {
      title: 'WebSocket Protocol',
      description: 'WebSocket provides persistent, bidirectional, full-duplex communication over a single TCP socket. It initiates via an HTTP/1.1 Upgrade request and switches to low-overhead 2-byte framing without repetitive HTTP headers.',
      facts: [
        { label: 'Layer', val: 'Application' },
        { label: 'Framing Overhead', val: '2 to 10 bytes per frame' },
        { label: 'Handshake Status', val: '101 Switching Protocols' },
        { label: 'Channel Type', val: 'Full Duplex' },
      ],
    },
    lessonSummary: {
      status: 'LESSON COMPLETE',
      title: 'PERSISTENT SOCKET STREAM',
      subtitle: 'Low Latency Realtime Push',
      description: 'A single HTTP upgrade transformed the TCP pipe into a live socket stream. Both client and server push asynchronous data frames with sub-millisecond overhead.',
      metrics: [
        { label: 'FRAME OVERHEAD', val: '2 bytes' },
        { label: 'ROUND TRIPS', val: '2 (TCP, Upgrade)' },
        { label: 'PING-PONG', val: 'Heartbeat Supported' },
        { label: 'FRAME TYPE', val: 'Opcode 0x1 (Text UTF-8)' },
      ],
    },
    packets: [
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '203.0.113.88', proto: 'TCP', type: 'tcp', info: '58200 → 443 [SYN] Seq=0', size: '66 B', from: 'client', to: 'web', hex: '45 00 00 3c 11 22 40 00 40 06 e3 58 01 bb a0 02' },
      { no: 2, time: '0.016s', src: '203.0.113.88', dst: '192.168.1.10', proto: 'TCP', type: 'tcp', info: '443 → 58200 [SYN, ACK] Seq=0 Ack=1', size: '66 B', from: 'web', to: 'client', hex: '45 00 00 3c 33 44 40 00 38 06 01 bb e3 58 a0 12' },
      { no: 3, time: '0.032s', src: '192.168.1.10', dst: '203.0.113.88', proto: 'HTTP', type: 'req', info: 'GET /chat HTTP/1.1 (Upgrade: websocket)', size: '342 B', from: 'client', to: 'web', hex: '47 45 54 20 2f 63 68 61 74 20 48 54 54 50 2f 31' },
      { no: 4, time: '0.052s', src: '203.0.113.88', dst: '192.168.1.10', proto: 'HTTP', type: 'res', info: 'HTTP/1.1 101 Switching Protocols', size: '210 B', from: 'web', to: 'client', hex: '48 54 54 50 2f 31 2e 31 20 31 30 31 20 53 77 69' },
      { no: 5, time: '0.068s', src: '192.168.1.10', dst: '203.0.113.88', proto: 'WebSocket', type: 'req', info: 'Text Frame (Masked): {"event":"ping"}', size: '48 B', from: 'client', to: 'web', hex: '81 8f 3a 4b 5c 6d 7e 8f 90 a1 b2 c3 d4 e5 f6 a1' },
      { no: 6, time: '0.084s', src: '203.0.113.88', dst: '192.168.1.10', proto: 'WebSocket', type: 'res', info: 'Text Frame: {"event":"pong","latency":16}', size: '52 B', from: 'web', to: 'client', hex: '81 12 7b 22 65 76 65 6e 74 22 3a 22 70 6f 6e 67' },
    ],
  },
  {
    id: 'tcp',
    name: 'TCP',
    fullName: 'Transmission Control Protocol',
    category: 'core',
    badge: 'LAYER 4 TRANSPORT',
    rfc: 'RFC 793, RFC 7323',
    urlBadge: 'tcp://192.168.1.1:52344',
    layer: 'Transport (Layer 4)',
    port: 'Any Port',
    transport: 'TCP',
    activeNodes: ['client', 'router', 'web'],
    steps: [
      { id: 'syn', title: 'SYN TRANSMISSION', desc: 'Client announces Initial Seq (ISN)', packetIndex: 0 },
      { id: 'synack', title: 'SYN-ACK RESPONSE', desc: 'Server acknowledges and sends SYN', packetIndex: 1 },
      { id: 'ack', title: 'ACK CONFIRMATION', desc: 'Two-way sequence sync established', packetIndex: 2 },
    ],
    overview: {
      title: 'Transmission Control Protocol',
      description: 'TCP is the reliable transport workhorse of IP networks. It provides guaranteed in-order delivery, retransmissions on packet loss, sliding-window flow control, and slow-start congestion management.',
      facts: [
        { label: 'Layer', val: 'Transport (Layer 4)' },
        { label: 'Header Size', val: '20 to 60 bytes' },
        { label: 'Handshake Mechanism', val: '3-Way (SYN, SYN-ACK, ACK)' },
        { label: 'Reliability', val: 'Checksums + Cumulative ACKs' },
      ],
    },
    lessonSummary: {
      status: 'LESSON COMPLETE',
      title: '3-WAY HANDSHAKE SYNCHRONIZED',
      subtitle: 'Connection Established',
      description: 'Sequence and acknowledgement numbers are aligned between host and server. Both sides now have confirmed buffers and window sizes ready for full-duplex byte stream flow.',
      metrics: [
        { label: 'HANDSHAKE RTT', val: '1.5 RTT' },
        { label: 'WINDOW SIZE', val: '64,240 bytes' },
        { label: 'MSS', val: '1,460 bytes' },
        { label: 'STATUS', val: 'ESTABLISHED' },
      ],
    },
    packets: [
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '203.0.113.10', proto: 'TCP', type: 'tcp', info: '52344 → 80 [SYN] Seq=0 Win=64240 MSS=1460', size: '66 B', from: 'client', to: 'web', hex: '45 00 00 3c 4f 12 40 00 40 06 cc 88 00 50 a0 02' },
      { no: 2, time: '0.017s', src: '203.0.113.10', dst: '192.168.1.10', proto: 'TCP', type: 'tcp', info: '80 → 52344 [SYN, ACK] Seq=0 Ack=1 Win=65535', size: '66 B', from: 'web', to: 'client', hex: '45 00 00 3c 10 ae 40 00 38 06 00 50 cc 88 a0 12' },
      { no: 3, time: '0.034s', src: '192.168.1.10', dst: '203.0.113.10', proto: 'TCP', type: 'tcp', info: '52344 → 80 [ACK] Seq=1 Ack=1 Win=64240', size: '60 B', from: 'client', to: 'web', hex: '45 00 00 28 4f 13 40 00 40 06 cc 88 00 50 50 10' },
    ],
  },
  {
    id: 'udp',
    name: 'UDP',
    fullName: 'User Datagram Protocol',
    category: 'core',
    badge: 'LAYER 4 CONNECTIONLESS',
    rfc: 'RFC 768',
    urlBadge: 'udp://8.8.8.8:53',
    layer: 'Transport (Layer 4)',
    port: 'Any Port',
    transport: 'UDP',
    activeNodes: ['client', 'router', 'dns'],
    steps: [
      { id: 'send', title: 'FIRE AND FORGET', desc: 'No handshake or connection state', packetIndex: 0 },
      { id: 'recv', title: 'DIRECT DELIVERY', desc: 'Minimal 8-byte header overhead', packetIndex: 1 },
    ],
    overview: {
      title: 'User Datagram Protocol',
      description: 'UDP is a connectionless, lightweight transport protocol. Without handshakes, acknowledgments, or flow control, it sends packets immediately with an 8-byte header, making it optimal for DNS, audio/video streaming, and gaming.',
      facts: [
        { label: 'Layer', val: 'Transport (Layer 4)' },
        { label: 'Header Size', val: '8 bytes fixed' },
        { label: 'State', val: 'Stateless / Connectionless' },
        { label: 'Protocol ID', val: '17' },
      ],
    },
    lessonSummary: {
      status: 'LESSON COMPLETE',
      title: 'ZERO-OVERHEAD DATAGRAM DISPATCH',
      subtitle: 'Immediate best-effort delivery',
      description: 'Sent in 0-RTT without connection state. Packets travel with maximum throughput and minimum latency.',
      metrics: [
        { label: 'HEADER OVERHEAD', val: '8 bytes' },
        { label: 'HANDSHAKE RTT', val: '0 RTT' },
        { label: 'FLOW CONTROL', val: 'None (Application handled)' },
        { label: 'EFFICIENCY', val: '99.2%' },
      ],
    },
    packets: [
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '8.8.8.8', proto: 'UDP', type: 'dns', info: 'Src Port: 53142  Dst Port: 53  Len: 38', size: '46 B', from: 'client', to: 'dns', hex: 'cf 36 00 35 00 26 a4 19 1a 2b 01 00 00 01 00 00' },
      { no: 2, time: '0.012s', src: '8.8.8.8', dst: '192.168.1.10', proto: 'UDP', type: 'dns', info: 'Src Port: 53  Dst Port: 53142  Len: 54', size: '62 B', from: 'dns', to: 'client', hex: '00 35 cf 36 00 36 82 11 1a 2b 81 80 00 01 00 01' },
    ],
  },
  {
    id: 'dns',
    name: 'DNS',
    fullName: 'Domain Name System',
    category: 'core',
    badge: 'LAYER 7 NAME RESOLUTION',
    rfc: 'RFC 1035',
    urlBadge: 'dns://1.1.1.1:53',
    layer: 'Application',
    port: '53',
    transport: 'UDP / TCP',
    activeNodes: ['client', 'router', 'dns'],
    steps: [
      { id: 'q', title: 'RECURSIVE QUERY', desc: 'Ask resolver for A record', packetIndex: 0 },
      { id: 'a', title: 'TTL CACHE ANSWER', desc: 'Receive IP address mapping', packetIndex: 1 },
    ],
    overview: {
      title: 'Domain Name System',
      description: 'The phonebook of the internet. Translates human-readable domain names into 32-bit IPv4 or 128-bit IPv6 addresses via root, TLD, and authoritative name servers.',
      facts: [
        { label: 'Port', val: '53' },
        { label: 'Transport', val: 'UDP (Fallback TCP > 512B)' },
        { label: 'Query Types', val: 'A, AAAA, CNAME, MX, TXT, NS' },
        { label: 'Caching', val: 'TTL (Time to Live)' },
      ],
    },
    lessonSummary: {
      status: 'LESSON COMPLETE',
      title: 'IP RESOLVED IN 12MS',
      subtitle: 'Cached A-Record lookup',
      description: 'Client sent 75-byte UDP query for sahil-defense.com. Resolver matched Transaction ID 0x1a2b and replied with IP 203.0.113.10.',
      metrics: [
        { label: 'LATENCY', val: '12.4 ms' },
        { label: 'CACHE TTL', val: '300 seconds' },
        { label: 'RECORD TYPE', val: 'A (IPv4 Address)' },
        { label: 'TRANSPORT', val: 'UDP Port 53' },
      ],
    },
    packets: [
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '1.1.1.1', proto: 'DNS', type: 'dns', info: 'Standard query 0x1a2b A sahil-defense.com', size: '75 B', from: 'client', to: 'dns', hex: '1a 2b 01 00 00 01 00 00 00 00 00 00 0d 73 61 68' },
      { no: 2, time: '0.012s', src: '1.1.1.1', dst: '192.168.1.10', proto: 'DNS', type: 'dns', info: 'Standard query response 0x1a2b A 203.0.113.10', size: '91 B', from: 'dns', to: 'client', hex: '1a 2b 81 80 00 01 00 01 00 00 00 00 0d 73 61 68' },
    ],
  },
  {
    id: 'quic',
    name: 'QUIC',
    fullName: 'HTTP/3 over UDP',
    category: 'core',
    badge: 'MODERN TRANSPORT',
    rfc: 'RFC 9000',
    urlBadge: 'quic://cloudflare.com:443',
    layer: 'Transport + Security',
    port: '443',
    transport: 'UDP',
    activeNodes: ['client', 'router', 'web'],
    steps: [
      { id: 'init', title: '1-RTT TLS 1.3 COMBINED', desc: 'Zero HOL blocking transport', packetIndex: 0 },
      { id: 'stream', title: 'MULTIPLEXED STREAMS', desc: 'Independent packet frames', packetIndex: 1 },
    ],
    overview: {
      title: 'QUIC Protocol (HTTP/3)',
      description: 'Engineered by Google and standardized by IETF, QUIC combines transport, congestion control, and encryption directly over UDP. It solves TCP head-of-line blocking and supports seamless connection migration between Wi-Fi and Cellular.',
      facts: [
        { label: 'Base Layer', val: 'UDP 443' },
        { label: 'Security', val: 'Mandatory TLS 1.3' },
        { label: 'Head of Line Blocking', val: 'Completely Eliminated' },
        { label: 'Connection Migration', val: 'Supported via 64-bit CID' },
      ],
    },
    lessonSummary: {
      status: 'LESSON COMPLETE',
      title: 'HTTP/3 STREAM DELIVERED',
      subtitle: 'Zero Head-of-Line Blocking',
      description: 'Stream multiplexing without TCP stalling. Dropped packet on stream 1 does not block audio or image transfers on streams 2 and 3.',
      metrics: [
        { label: 'HANDSHAKE', val: '1-RTT (0-RTT resumed)' },
        { label: 'STREAMS', val: 'Independent Concurrent' },
        { label: 'INTEGRITY', val: 'Hardware Authenticated AEAD' },
        { label: 'LATENCY BENEFIT', val: '30% Faster on Mobile' },
      ],
    },
    packets: [
      { no: 1, time: '0.000s', src: '192.168.1.10', dst: '104.16.12.34', proto: 'QUIC', type: 'req', info: 'Initial, DCID=0x8a9b (Crypto Client Hello)', size: '1200 B', from: 'client', to: 'web', hex: 'c0 00 00 01 08 8a 9b 11 22 33 44 55 66 00 00 00' },
      { no: 2, time: '0.016s', src: '104.16.12.34', dst: '192.168.1.10', proto: 'QUIC', type: 'res', info: 'Initial, Handshake (Crypto Server Hello)', size: '1280 B', from: 'web', to: 'client', hex: 'c0 00 00 01 08 11 22 33 44 55 66 77 88 00 00 00' },
    ],
  },
  { id: 'webrtc', name: 'WebRTC', fullName: 'Browser video calls', category: 'application', badge: 'PEER-TO-PEER', rfc: 'RFC 8825', urlBadge: 'webrtc://peer-mesh', layer: 'Application', port: 'Dynamic', transport: 'UDP / SRTP', activeNodes: ['client', 'router', 'web'], steps: [{ id: 'ice', title: 'ICE STUN BINDING', desc: 'NAT traversal', packetIndex: 0 }, { id: 'media', title: 'SRTP ENCRYPTED STREAM', desc: 'Opus/VP9 audio-video', packetIndex: 1 }], overview: { title: 'Web Real-Time Communication', description: 'Enables direct browser-to-browser audio, video, and arbitrary data transfer without intermediate relays.', facts: [{ label: 'Media Transport', val: 'SRTP over UDP' }, { label: 'NAT Traversal', val: 'ICE / STUN / TURN' }] }, lessonSummary: { status: 'LESSON COMPLETE', title: 'P2P MEDIA STREAM ESTABLISHED', subtitle: 'Direct browser link', description: 'STUN resolved server reflexive candidate. Media packets flow directly between hosts with sub-50ms latency.', metrics: [{ label: 'TRANSPORT', val: 'SRTP over UDP' }, { label: 'CODEC', val: 'Opus 48kHz Audio' }] }, packets: [{ no: 1, time: '0.000s', src: '192.168.1.10', dst: '198.51.100.5', proto: 'STUN', type: 'req', info: 'Binding Request (NAT Hole Punch)', size: '84 B', from: 'client', to: 'web', hex: '00 01 00 34 21 12 a4 42 a1 b2 c3 d4 e5 f6 a1 b2' }, { no: 2, time: '0.014s', src: '198.51.100.5', dst: '192.168.1.10', proto: 'STUN', type: 'res', info: 'Binding Response: XOR-MAPPED-ADDRESS 198.51.100.10:52114', size: '96 B', from: 'web', to: 'client', hex: '01 01 00 48 21 12 a4 42 a1 b2 c3 d4 e5 f6 a1 b2' }] },
  { id: 'sip', name: 'SIP', fullName: 'Internet phone calls', category: 'application', badge: 'TELEPHONY', rfc: 'RFC 3261', urlBadge: 'sip:user@voip.local', layer: 'Application', port: '5060', transport: 'UDP', activeNodes: ['client', 'router', 'web'], steps: [{ id: 'inv', title: 'SIP INVITE', desc: 'Call session initiation', packetIndex: 0 }, { id: 'ok', title: '200 OK ANSWER', desc: 'SDP session negotiation', packetIndex: 1 }], overview: { title: 'Session Initiation Protocol', description: 'Signaling protocol used for initiating, maintaining, and terminating real-time voice, video, and messaging sessions.', facts: [{ label: 'Signaling Port', val: '5060' }, { label: 'Description Language', val: 'SDP' }] }, lessonSummary: { status: 'LESSON COMPLETE', title: 'CALL RINGING & CONNECTED', subtitle: 'VoIP Handshake', description: 'SIP Invite negotiated G.711 codec. Direct voice RTP audio begins.', metrics: [{ label: 'SIGNALING', val: 'SIP / UDP 5060' }, { label: 'AUDIO CODEC', val: 'G.711 u-law' }] }, packets: [{ no: 1, time: '0.000s', src: '192.168.1.10', dst: '192.168.1.1', proto: 'SIP', type: 'req', info: 'INVITE sip:alice@voip.local SIP/2.0', size: '640 B', from: 'client', to: 'router', hex: '49 4e 56 49 54 45 20 73 69 70 3a 61 6c 69 63 65' }, { no: 2, time: '0.018s', src: '192.168.1.1', dst: '192.168.1.10', proto: 'SIP', type: 'res', info: 'SIP/2.0 200 OK (SDP Media Answer)', size: '520 B', from: 'router', to: 'client', hex: '53 49 50 2f 32 2e 30 20 32 30 30 20 4f 4b 0d 0a' }] },
  { id: 'rtsp', name: 'RTSP', fullName: 'IP camera streams', category: 'application', badge: 'STREAMING CTRL', rfc: 'RFC 2326', urlBadge: 'rtsp://cam01.local:554/live', layer: 'Application', port: '554', transport: 'TCP', activeNodes: ['client', 'router', 'web'], steps: [{ id: 'des', title: 'DESCRIBE SESSION', desc: 'Request media track SDP', packetIndex: 0 }, { id: 'play', title: 'PLAY COMMAND', desc: 'Initiate RTP media flow', packetIndex: 1 }], overview: { title: 'Real-Time Streaming Protocol', description: 'Network control protocol designed to control streaming media servers (play, pause, record) with media transmitted via RTP.', facts: [{ label: 'Control Port', val: '554' }, { label: 'Payload Codec', val: 'H.264 / AAC' }] }, lessonSummary: { status: 'LESSON COMPLETE', title: 'RTSP MEDIA STREAMING', subtitle: 'Live Camera Pipe', description: 'Client received SDP capabilities and issued PLAY command.', metrics: [{ label: 'PORT', val: '554' }, { label: 'FRAME RATE', val: '30 FPS' }] }, packets: [{ no: 1, time: '0.000s', src: '192.168.1.10', dst: '192.168.1.200', proto: 'RTSP', type: 'req', info: 'DESCRIBE rtsp://cam01.local/live RTSP/1.0', size: '280 B', from: 'client', to: 'web', hex: '44 45 53 43 52 49 42 45 20 72 74 73 70 3a 2f 2f' }, { no: 2, time: '0.015s', src: '192.168.1.200', dst: '192.168.1.10', proto: 'RTSP', type: 'res', info: 'RTSP/1.0 200 OK (application/sdp)', size: '460 B', from: 'web', to: 'client', hex: '52 54 53 50 2f 31 2e 30 20 32 30 30 20 4f 4b 0d' }] },
  { id: 'rtmp', name: 'RTMP', fullName: 'Live streaming upload', category: 'application', badge: 'BROADCAST INGEST', rfc: 'Adobe RTMP Spec', urlBadge: 'rtmp://live.twitch.tv/app', layer: 'Application', port: '1935', transport: 'TCP', activeNodes: ['client', 'router', 'web'], steps: [{ id: 'c', title: 'RTMP CONNECT', desc: 'Establish chunk stream', packetIndex: 0 }, { id: 's', title: 'PUBLISH STREAM', desc: 'Stream video chunks', packetIndex: 1 }], overview: { title: 'Real-Time Messaging Protocol', description: 'TCP-based protocol developed for high-performance audio/video ingestion and streaming broadcasts.', facts: [{ label: 'Port', val: '1935' }, { label: 'Chunk Size', val: '128 - 4096 bytes' }] }, lessonSummary: { status: 'LESSON COMPLETE', title: 'RTMP BROADCAST ACTIVE', subtitle: 'Low Latency Ingestion', description: 'Handshake completed. Multiplexed audio, video, and AMF metadata chunks are streaming upstream.', metrics: [{ label: 'PORT', val: '1935' }, { label: 'BITRATE', val: '6,000 Kbps' }] }, packets: [{ no: 1, time: '0.000s', src: '192.168.1.10', dst: '198.51.100.99', proto: 'RTMP', type: 'req', info: 'connect("live") + releaseStream()', size: '312 B', from: 'client', to: 'web', hex: '03 00 00 00 00 01 34 14 00 00 00 00 02 00 07 63' }, { no: 2, time: '0.022s', src: '198.51.100.99', dst: '192.168.1.10', proto: 'RTMP', type: 'res', info: '_result("NetConnection.Connect.Success")', size: '298 B', from: 'web', to: 'client', hex: '03 00 00 00 00 01 22 14 00 00 00 00 02 00 07 5f' }] },
];

const NODE_COORDS = {
  client: { x: 220, y: 340 },
  router: { x: 480, y: 250 },
  dns: { x: 740, y: 160 },
  web: { x: 820, y: 320 },
};

export default function ProtocolExplorer({ onSoundClick }) {
  const [selectedProtoId, setSelectedProtoId] = useState('http');
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState('network'); // network | sequence
  const [activePacketIndex, setActivePacketIndex] = useState(0);
  const [speed, setSpeed] = useState('1x');
  const [isPlaying, setIsPlaying] = useState(false);
  const [targetZoom, setTargetZoom] = useState(true); // Dynamic Zoom into receiving device
  const [rightPanelTab, setRightPanelTab] = useState('summary'); // summary | overview | hex
  const [searchQuery, setSearchQuery] = useState('');
  const playTimerRef = useRef(null);

  const activeProto = useMemo(() => {
    return PROTOCOLS_DATABASE.find((p) => p.id === selectedProtoId) || PROTOCOLS_DATABASE[0];
  }, [selectedProtoId]);

  const currentPacket = activeProto.packets[activePacketIndex] || activeProto.packets[0];

  const filteredProtocols = useMemo(() => {
    return PROTOCOLS_DATABASE.filter((p) => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch = searchQuery === '' || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.fullName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const runSound = () => {
    if (onSoundClick) onSoundClick();
  };

  const handleSelectProto = (id) => {
    runSound();
    setSelectedProtoId(id);
    setActivePacketIndex(0);
    setIsPlaying(false);
    setRightPanelTab('summary');
  };

  const handleNextStep = () => {
    runSound();
    setActivePacketIndex((prev) => (prev < activeProto.packets.length - 1 ? prev + 1 : 0));
  };

  const handlePrevStep = () => {
    runSound();
    setActivePacketIndex((prev) => (prev > 0 ? prev - 1 : activeProto.packets.length - 1));
  };

  const handlePlayPause = () => {
    runSound();
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (activePacketIndex >= activeProto.packets.length - 1) {
        setActivePacketIndex(0);
      }
      setIsPlaying(true);
    }
  };

  const handleReset = () => {
    runSound();
    setActivePacketIndex(0);
    setIsPlaying(false);
  };

  // Playback timer (slowed down so the user can easily observe packet traveling and camera zoom)
  useEffect(() => {
    if (isPlaying) {
      const intervalMs = speed === '2x' ? 1600 : speed === '0.5x' ? 4500 : 2800;
      playTimerRef.current = setInterval(() => {
        setActivePacketIndex((prev) => {
          if (prev >= activeProto.packets.length - 1) {
            setIsPlaying(false);
            return prev;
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

  // Determine active step index from active packet
  const activeStepId = useMemo(() => {
    for (let i = activeProto.steps.length - 1; i >= 0; i--) {
      if (activePacketIndex >= activeProto.steps[i].packetIndex) {
        return activeProto.steps[i].id;
      }
    }
    return activeProto.steps[0]?.id;
  }, [activeProto.steps, activePacketIndex]);

  // Current packet multi-hop waypoints for smooth traveling animation
  const waypoints = useMemo(() => {
    const from = currentPacket.from;
    const to = currentPacket.to;

    if (from === 'client' && to === 'web') {
      return [NODE_COORDS.client, NODE_COORDS.router, NODE_COORDS.web];
    } else if (from === 'web' && to === 'client') {
      return [NODE_COORDS.web, NODE_COORDS.router, NODE_COORDS.client];
    } else if (from === 'client' && to === 'dns') {
      return [NODE_COORDS.client, NODE_COORDS.router, NODE_COORDS.dns];
    } else if (from === 'dns' && to === 'client') {
      return [NODE_COORDS.dns, NODE_COORDS.router, NODE_COORDS.client];
    } else if (from === 'client' && to === 'router') {
      return [NODE_COORDS.client, NODE_COORDS.router];
    } else if (from === 'router' && to === 'client') {
      return [NODE_COORDS.router, NODE_COORDS.client];
    } else {
      const s = NODE_COORDS[from] || NODE_COORDS.client;
      const d = NODE_COORDS[to] || NODE_COORDS.router;
      return [s, d];
    }
  }, [currentPacket.from, currentPacket.to]);

  // Destination and Source device info
  const targetDevice = currentPacket.to;
  const sourceDevice = currentPacket.from;
  const targetCoord = NODE_COORDS[targetDevice] || NODE_COORDS.router;
  const sourceCoord = NODE_COORDS[sourceDevice] || NODE_COORDS.client;

  // Active communicating devices state
  const isClientActive = currentPacket.from === 'client' || currentPacket.to === 'client';
  const isRouterActive = true; // Router acts as intermediate bridge
  const isDnsActive = currentPacket.from === 'dns' || currentPacket.to === 'dns';
  const isWebActive = currentPacket.from === 'web' || currentPacket.to === 'web';

  // Target destination flags
  const isClientTarget = targetDevice === 'client';
  const isRouterTarget = targetDevice === 'router';
  const isDnsTarget = targetDevice === 'dns';
  const isWebTarget = targetDevice === 'web';

  const pktColor = currentPacket.type === 'dns' ? '#2563eb' :
                   currentPacket.type === 'tcp' ? '#10b981' :
                   currentPacket.type === 'req' ? '#f59e0b' : '#8b5cf6';

  // Animation duration (slowed down for clear, visible travel)
  const animDuration = speed === '2x' ? 1.1 : speed === '0.5x' ? 3.2 : 2.0;

  // Dynamic Camera Pan and Zoom onto the Destination Device (viewBox is 960 x 480)
  const camScale = targetZoom ? 1.34 : 1.0;
  const camX = targetZoom ? (480 - targetCoord.x) * 0.65 : 0;
  const camY = targetZoom ? (240 - targetCoord.y) * 0.65 : 0;

  // 3D Isometric Projection Helpers
  const clientIso = createIsoProjector(180, 310);
  const routerIso = createIsoProjector(450, 230);
  const webIso = createIsoProjector(790, 280);

  return (
    <div className="w-full rounded-2xl border border-[#cbd5e1] dark:border-[#1e293b] bg-[#f8fafd] dark:bg-[#0b1020] text-[#0f172a] dark:text-[#f8fafc] overflow-hidden shadow-2xl font-mono text-xs transition-colors duration-200">
      
      {/* ─── TOP APP BAR ───────────────────────────────────────────────────────── */}
      <div className="px-4 sm:px-6 py-3 border-b border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-between bg-white dark:bg-[#0f172a]">
        <div className="flex items-center gap-3">
          <span className="font-bold text-sm tracking-widest uppercase flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb] inline-block animate-pulse" />
            INTERNET PROTOCOLS EXPLORER
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-800 text-slate-500 hidden md:inline">
            BYTE-ACCURATE SIMULATION &bull; RFC DECODER
          </span>
        </div>

        {/* Search Input Filter */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter protocol..."
              className="pl-8 pr-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none w-32 sm:w-44"
            />
          </div>
        </div>
      </div>

      {/* ─── 3-COLUMN MAIN WORKSPACE ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
        
        {/* ─── 1. LEFT COLUMN: PROTOCOLS LIST (Col 3) ─────────────────────────── */}
        <div className="lg:col-span-3 border-r border-[#e2e8f0] dark:border-[#1e293b] bg-white dark:bg-[#0f172a] flex flex-col">
          {/* Header & Category Filter Pills */}
          <div className="p-4 border-b border-inherit space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider uppercase text-[#0f172a] dark:text-white">
                INTERNET PROTOCOLS
              </span>
              <span className="text-[10px] text-slate-400 font-bold">
                {filteredProtocols.length} / {PROTOCOLS_DATABASE.length}
              </span>
            </div>

            {/* Category Filter Pills (Exact from Screenshot) */}
            <div className="flex items-center gap-1 flex-wrap">
              {[
                { key: 'all', label: `ALL ${PROTOCOLS_DATABASE.length}` },
                { key: 'core', label: 'CORE 4' },
                { key: 'application', label: 'APPLICATION 6' },
                { key: 'security', label: 'SECURITY 1' },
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
                      : 'bg-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {/* Protocol Items Scrollable List */}
          <div className="flex-1 overflow-y-auto max-h-[440px] divide-y divide-inherit">
            {filteredProtocols.map((proto) => {
              const isSelected = proto.id === selectedProtoId;
              return (
                <div key={proto.id}>
                  {/* Protocol Row Button */}
                  <button
                    onClick={() => handleSelectProto(proto.id)}
                    className={`w-full p-3.5 flex items-center justify-between text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#fef2f2] dark:bg-[#2d1519] border-l-4 border-[#d71921]'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${isSelected ? 'bg-emerald-500' : 'bg-transparent border border-slate-300'}`} />
                      <div className="truncate">
                        <span className="font-bold text-xs block text-[#0f172a] dark:text-white">
                          {proto.name}
                        </span>
                        <span className="text-[10px] truncate block text-slate-500">
                          {proto.fullName}
                        </span>
                      </div>
                    </div>
                    {isSelected ? (
                      <ChevronDown size={14} className="text-[#d71921] shrink-0" />
                    ) : (
                      <ChevronRight size={14} className="text-slate-400 shrink-0" />
                    )}
                  </button>

                  {/* Expanded Sub-steps (Exact from Screenshot) */}
                  {isSelected && (
                    <div className="px-5 py-3 space-y-2.5 bg-white dark:bg-[#0f172a] border-b border-[#e2e8f0] dark:border-[#1e293b]">
                      {proto.steps.map((st) => {
                        const isStepActive = st.id === activeStepId;
                        return (
                          <div 
                            key={st.id} 
                            onClick={() => {
                              runSound();
                              setActivePacketIndex(st.packetIndex);
                            }}
                            className={`flex items-start gap-2.5 text-[11px] cursor-pointer p-1 rounded transition-colors ${
                              isStepActive ? 'bg-red-50 dark:bg-red-950/40' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                            }`}
                          >
                            <CheckCircle2 size={13} className={`shrink-0 mt-0.5 ${isStepActive ? 'text-[#d71921]' : 'text-emerald-500'}`} />
                            <div className="leading-tight">
                              <span className={`font-bold block ${isStepActive ? 'text-[#d71921]' : 'text-[#0f172a] dark:text-white'}`}>
                                {st.title}
                              </span>
                              <span className="text-[10px] text-slate-500">
                                {st.desc}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── 2. CENTER STAGE: TRUE 3D ISOMETRIC NETWORK CANVAS (Col 6) ──────── */}
        <div className="lg:col-span-6 relative flex flex-col justify-between overflow-hidden min-h-[400px] bg-[#fbfcfd] dark:bg-[#0a0f1d]">
          {/* Authentic Isometric Grid Lines */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-15"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(37,99,235,0.25) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Top Stage Header: View Mode Switcher (Network vs Sequence) */}
          <div className="relative z-10 p-4 flex items-center justify-between">
            <div className="inline-flex rounded-lg border border-[#cbd5e1] dark:border-[#1e293b] bg-white dark:bg-[#0f172a] p-1 shadow-sm">
              <button
                onClick={() => {
                  runSound();
                  setViewMode('network');
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-bold uppercase transition-all cursor-pointer ${
                  viewMode === 'network'
                    ? 'bg-[#1e293b] text-white dark:bg-white dark:text-black'
                    : 'text-slate-500 hover:text-black dark:hover:text-white'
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
                    : 'text-slate-500 hover:text-black dark:hover:text-white'
                }`}
              >
                <Activity size={12} />
                <span>SEQUENCE</span>
              </button>
            </div>

            {/* Quick Hex/Overview tab toggles & Destination Zoom Toggle */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  runSound();
                  setTargetZoom(!targetZoom);
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded border text-[10px] font-bold cursor-pointer transition-colors ${
                  targetZoom
                    ? 'border-[#2563eb] bg-blue-50 text-[#2563eb] dark:bg-blue-900/30'
                    : 'border-slate-300 dark:border-slate-700 text-slate-500 hover:text-black dark:hover:text-white'
                }`}
                title="Toggle Auto Zoom into Receiving Device"
              >
                <ZoomIn size={11} className={targetZoom ? 'text-[#2563eb]' : ''} />
                <span>{targetZoom ? 'ZOOM: ON' : 'ZOOM: OFF'}</span>
              </button>

              <button
                onClick={() => {
                  runSound();
                  setRightPanelTab(rightPanelTab === 'hex' ? 'summary' : 'hex');
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded border text-[10px] font-bold cursor-pointer ${
                  rightPanelTab === 'hex'
                    ? 'border-[#2563eb] bg-blue-50 text-[#2563eb] dark:bg-blue-900/30'
                    : 'border-slate-300 dark:border-slate-700 text-slate-500'
                }`}
              >
                <Code2 size={11} />
                <span>HEX DUMP</span>
              </button>
            </div>
          </div>

          {/* Main Visual Stage */}
          {viewMode === 'network' ? (
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-4">
              
              {/* Floating URL Badge on Top + Destination Telemetry HUD */}
              <div className="mb-3 flex items-center justify-between w-full max-w-[880px] flex-wrap gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-[#0f172a] dark:border-white/20 bg-white dark:bg-[#111827] shadow-sm">
                  <Globe size={14} className="text-[#2563eb]" />
                  <span className="font-bold text-xs tracking-wide text-[#0f172a] dark:text-white">
                    {activeProto.urlBadge}
                  </span>
                  <Check size={13} className="text-emerald-500 font-bold" />
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-900 text-white font-mono text-[10px] border border-slate-700 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-slate-400">TARGET:</span>
                  <span className="text-emerald-400 font-bold uppercase">{targetDevice}</span>
                  <span className="text-slate-600">|</span>
                  <span className="text-blue-400">TRANSFER:</span>
                  <span className="text-slate-200">{sourceDevice} ➔ {targetDevice}</span>
                </div>
              </div>

              {/* 3D Isometric SVG Canvas with Dynamic Destination Camera Zoom */}
              <div className="relative w-full h-[310px] overflow-hidden rounded-xl">
                <svg viewBox="0 0 960 480" className="w-full h-full">
                  <defs>
                    <marker id="arrow-iso" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
                    </marker>
                    {/* Isometric Shadows */}
                    <filter id="iso-blur" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
                      <feOffset dx="0" dy="6" result="offsetblur" />
                      <feComponentTransfer><feFuncA type="linear" slope="0.15" /></feComponentTransfer>
                      <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                  </defs>

                  {/* Dynamic Camera Group: Zooms & pans smoothly onto the receiving device */}
                  <motion.g
                    animate={{
                      x: camX,
                      y: camY,
                      scale: camScale,
                    }}
                    style={{ transformOrigin: '480px 240px' }}
                    transition={{
                      duration: animDuration * 0.75,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                  >
                    {/* Isometric Connection Lines with Animated Laser Pulse */}
                    {/* Client to Router Link */}
                    <line 
                      x1="220" y1="340" x2="480" y2="250" 
                      stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 6" 
                    />
                    {isClientActive && (
                      <motion.line 
                        x1="220" y1="340" x2="480" y2="250" 
                        stroke={pktColor} strokeWidth="3" strokeDasharray="8 8" 
                        initial={{ strokeDashoffset: 0 }}
                        animate={{ strokeDashoffset: currentPacket.from === 'client' ? -32 : 32 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        className="filter drop-shadow-[0_0_8px_currentColor]"
                      />
                    )}

                    {/* Router to DNS Link */}
                    <line 
                      x1="480" y1="250" x2="740" y2="160" 
                      stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 6" 
                    />
                    {isDnsActive && (
                      <motion.line 
                        x1="480" y1="250" x2="740" y2="160" 
                        stroke={pktColor} strokeWidth="3" strokeDasharray="8 8" 
                        initial={{ strokeDashoffset: 0 }}
                        animate={{ strokeDashoffset: currentPacket.from === 'dns' ? 32 : -32 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        className="filter drop-shadow-[0_0_8px_currentColor]"
                      />
                    )}

                    {/* Router to Web Server Link */}
                    <line 
                      x1="480" y1="250" x2="820" y2="320" 
                      stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 6" 
                    />
                    {isWebActive && (
                      <motion.line 
                        x1="480" y1="250" x2="820" y2="320" 
                        stroke={pktColor} strokeWidth="3" strokeDasharray="8 8" 
                        initial={{ strokeDashoffset: 0 }}
                        animate={{ strokeDashoffset: currentPacket.from === 'web' ? 32 : -32 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        className="filter drop-shadow-[0_0_8px_currentColor]"
                      />
                    )}

                    {/* Device Pulse Rings (Transmission & Arrival Waves) */}
                    {isClientActive && (
                      <g transform="translate(220, 360)">
                        <circle r="40" fill={pktColor} opacity="0.08" />
                        <circle r="25" fill="none" stroke={pktColor} strokeWidth="1.5" opacity="0.5" className="animate-ping" />
                      </g>
                    )}
                    {isRouterActive && (
                      <g transform="translate(480, 275)">
                        <circle r="36" fill={pktColor} opacity="0.06" />
                      </g>
                    )}
                    {isDnsActive && (
                      <g transform="translate(740, 185)">
                        <circle r="35" fill={pktColor} opacity="0.08" />
                        <circle r="22" fill="none" stroke={pktColor} strokeWidth="1.5" opacity="0.5" className="animate-ping" />
                      </g>
                    )}
                    {isWebActive && (
                      <g transform="translate(820, 345)">
                        <circle r="42" fill={pktColor} opacity="0.08" />
                        <circle r="26" fill="none" stroke={pktColor} strokeWidth="1.5" opacity="0.5" className="animate-ping" />
                      </g>
                    )}

                    {/* Source Device Sender Tag */}
                    {sourceCoord && (
                      <g transform={`translate(${sourceCoord.x}, ${sourceCoord.y - 72})`}>
                        <rect
                          x="-36"
                          y="-10"
                          width="72"
                          height="18"
                          rx="9"
                          fill="#1e293b"
                          stroke="#64748b"
                          strokeWidth="1"
                          opacity="0.95"
                        />
                        <text
                          x="0"
                          y="2"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill="#94a3b8"
                          fontSize="8.5"
                          fontWeight="bold"
                          fontFamily="monospace"
                        >
                          📤 SENDER
                        </text>
                      </g>
                    )}

                    {/* Destination Target Lock Reticle & Spotlight Zoom Ring */}
                    {targetZoom && (
                      <motion.g
                        key={`target-reticle-${targetDevice}`}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        transform={`translate(${targetCoord.x}, ${targetCoord.y})`}
                      >
                        {/* Rotating dashed lock ring */}
                        <motion.circle
                          r="50"
                          fill="none"
                          stroke={pktColor}
                          strokeWidth="2"
                          strokeDasharray="8 6"
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                          className="filter drop-shadow-[0_0_8px_currentColor]"
                        />
                        {/* Inner radar circles */}
                        <circle r="36" fill="none" stroke={pktColor} strokeWidth="1" opacity="0.35" />
                        <circle r="24" fill={pktColor} opacity="0.08" />
                        
                        {/* Reticle Crosshairs */}
                        <line x1="-56" y1="0" x2="-42" y2="0" stroke={pktColor} strokeWidth="2.5" strokeLinecap="round" />
                        <line x1="42" y1="0" x2="56" y2="0" stroke={pktColor} strokeWidth="2.5" strokeLinecap="round" />
                        <line x1="0" y1="-56" x2="0" y2="-42" stroke={pktColor} strokeWidth="2.5" strokeLinecap="round" />
                        <line x1="0" y1="42" x2="0" y2="56" stroke={pktColor} strokeWidth="2.5" strokeLinecap="round" />

                        {/* Floating "RECEIVING..." badge */}
                        <motion.g
                          initial={{ y: -65, opacity: 0 }}
                          animate={{ y: -74, opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <rect
                            x="-62"
                            y="-12"
                            width="124"
                            height="22"
                            rx="11"
                            fill="#0f172a"
                            stroke={pktColor}
                            strokeWidth="1.5"
                            className="filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
                          />
                          <text
                            x="0"
                            y="2"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill="#ffffff"
                            fontSize="9.5"
                            fontWeight="800"
                            fontFamily="monospace"
                            className="tracking-wider"
                          >
                            🎯 RECEIVING...
                          </text>
                        </motion.g>
                      </motion.g>
                    )}

                    {/* Real-time Animated Traveling Packet Token */}
                    <AnimatePresence mode="wait">
                      <motion.g
                        key={`pkt-${selectedProtoId}-${activePacketIndex}`}
                        initial={{ 
                          x: waypoints[0].x, 
                          y: waypoints[0].y, 
                          opacity: 0, 
                          scale: 0.4 
                        }}
                        animate={{
                          x: waypoints.map((w) => w.x),
                          y: waypoints.map((w) => w.y),
                          opacity: [0, 1, 1, 1],
                          scale: [0.6, 1.25, 1.1, 1],
                        }}
                        transition={{
                          duration: animDuration,
                          ease: "easeInOut",
                          times: waypoints.length === 3 ? [0, 0.48, 1] : [0, 1],
                        }}
                      >
                        {/* Outer Glowing Halo */}
                        <circle r="18" fill={pktColor} opacity="0.25" className="animate-pulse" />
                        {/* Main Packet Dot */}
                        <circle 
                          r="9" 
                          fill={pktColor} 
                          className="filter drop-shadow-[0_0_12px_currentColor]" 
                        />
                        {/* Inner Specular Core */}
                        <circle r="3.5" fill="#ffffff" />
                        <text 
                          y="-15" 
                          textAnchor="middle" 
                          className="font-mono text-[11px] font-black fill-[#0f172a] dark:fill-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]"
                        >
                          {currentPacket.proto} #{currentPacket.no}
                        </text>
                      </motion.g>
                    </AnimatePresence>

                    {/* ─── NODE 1: 3D ISOMETRIC LAPTOP (Client) ─── */}
                    <motion.g 
                      filter="url(#iso-blur)"
                      animate={{ 
                        scale: isClientTarget ? 1.14 : isClientActive ? 1.02 : 0.9,
                        opacity: isClientTarget ? 1 : isClientActive ? 0.8 : 0.35 
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      {/* Shadow */}
                      <polygon 
                        points={ptsToPoly([clientIso(-10, -10), clientIso(75, -10), clientIso(75, 75), clientIso(-10, 75)])} 
                        fill="rgba(0,0,0,0.08)" 
                      />
                      {/* Base Keyboard Block Top */}
                      <polygon 
                        points={ptsToPoly([clientIso(0, 0, 8), clientIso(65, 0, 8), clientIso(65, 65, 8), clientIso(0, 65, 8)])} 
                        fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" 
                      />
                      {/* Base Front Face */}
                      <polygon 
                        points={ptsToPoly([clientIso(0, 65, 0), clientIso(65, 65, 0), clientIso(65, 65, 8), clientIso(0, 65, 8)])} 
                        fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" 
                      />
                      {/* Base Side Face */}
                      <polygon 
                        points={ptsToPoly([clientIso(65, 65, 0), clientIso(65, 0, 0), clientIso(65, 0, 8), clientIso(65, 65, 8)])} 
                        fill="#94a3b8" stroke="#0f172a" strokeWidth="2" 
                      />
                      {/* Keyboard Trackpad & Keys */}
                      <polygon 
                        points={ptsToPoly([clientIso(8, 8, 8.5), clientIso(57, 8, 8.5), clientIso(57, 45, 8.5), clientIso(8, 45, 8.5)])} 
                        fill="#cbd5e1" stroke="#0f172a" strokeWidth="1" 
                      />
                      <polygon 
                        points={ptsToPoly([clientIso(22, 50, 8.5), clientIso(43, 50, 8.5), clientIso(43, 62, 8.5), clientIso(22, 62, 8.5)])} 
                        fill="#94a3b8" stroke="#0f172a" strokeWidth="1" 
                      />

                      {/* Upright Tilted Screen */}
                      <polygon 
                        points={ptsToPoly([clientIso(0, 5, 8), clientIso(65, 5, 8), clientIso(65, 5, 68), clientIso(0, 5, 68)])} 
                        fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" 
                      />
                      {/* Screen Inner Display Area */}
                      <polygon 
                        points={ptsToPoly([clientIso(5, 5.5, 13), clientIso(60, 5.5, 13), clientIso(60, 5.5, 63), clientIso(5, 5.5, 63)])} 
                        fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" 
                      />
                      {/* Simulated Code Lines on Screen */}
                      <line x1={clientIso(12, 6, 48)[0]} y1={clientIso(12, 6, 48)[1]} x2={clientIso(36, 6, 48)[0]} y2={clientIso(36, 6, 48)[1]} stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1={clientIso(12, 6, 38)[0]} y1={clientIso(12, 6, 38)[1]} x2={clientIso(48, 6, 38)[0]} y2={clientIso(48, 6, 38)[1]} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                      <line x1={clientIso(12, 6, 28)[0]} y1={clientIso(12, 6, 28)[1]} x2={clientIso(42, 6, 28)[0]} y2={clientIso(42, 6, 28)[1]} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    </motion.g>
                    {/* Client Labels */}
                    <text x="220" y="420" textAnchor="middle" className="font-bold text-sm fill-[#0f172a] dark:fill-white">Client</text>
                    <text x="220" y="438" textAnchor="middle" className="font-mono text-xs fill-[#2563eb] font-semibold">192.168.1.10</text>

                    {/* ─── NODE 2: 3D ISOMETRIC ROUTER ─── */}
                    <motion.g 
                      filter="url(#iso-blur)"
                      animate={{ 
                        scale: isRouterTarget ? 1.14 : isRouterActive ? 1.02 : 0.9,
                        opacity: isRouterTarget ? 1 : isRouterActive ? 0.75 : 0.4 
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      {/* Shadow */}
                      <polygon points={ptsToPoly([routerIso(-10, -10), routerIso(65, -10), routerIso(65, 65), routerIso(-10, 65)])} fill="rgba(0,0,0,0.08)" />
                      {/* Router Top Face */}
                      <polygon points={ptsToPoly([routerIso(0, 0, 32), routerIso(55, 0, 32), routerIso(55, 55, 32), routerIso(0, 55, 32)])} fill="#f1f5f9" stroke="#0f172a" strokeWidth="2" />
                      {/* Router Front Face */}
                      <polygon points={ptsToPoly([routerIso(0, 55, 0), routerIso(55, 55, 0), routerIso(55, 55, 32), routerIso(0, 55, 32)])} fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" />
                      {/* Router Side Face */}
                      <polygon points={ptsToPoly([routerIso(55, 55, 0), routerIso(55, 0, 0), routerIso(55, 0, 32), routerIso(55, 55, 32)])} fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
                      {/* Ethernet Port Circles */}
                      <circle cx={routerIso(20, 55, 16)[0]} cy={routerIso(20, 55, 16)[1]} r="5" stroke="#0f172a" strokeWidth="2" fill="none" />
                      <rect x={routerIso(35, 55, 20)[0]} y={routerIso(35, 55, 20)[1]} width="8" height="10" stroke="#0f172a" strokeWidth="1.8" fill="none" />
                      {/* Antenna */}
                      <line x1={routerIso(15, 15, 32)[0]} y1={routerIso(15, 15, 32)[1]} x2={routerIso(15, 15, 80)[0]} y2={routerIso(15, 15, 80)[1]} stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                      <circle cx={routerIso(15, 15, 80)[0]} cy={routerIso(15, 15, 80)[1]} r="3" fill="#2563eb" />
                    </motion.g>
                    {/* Router Labels */}
                    <text x="480" y="325" textAnchor="middle" className="font-bold text-sm fill-[#0f172a] dark:fill-white">Router</text>
                    <text x="480" y="343" textAnchor="middle" className="font-mono text-xs fill-[#2563eb] font-semibold">192.168.1.1</text>

                    {/* ─── NODE 3: 3D ISOMETRIC DNS RESOLVER ─── */}
                    <motion.g 
                      filter="url(#iso-blur)"
                      animate={{ 
                        scale: isDnsTarget ? 1.16 : isDnsActive ? 1.02 : 0.9,
                        opacity: isDnsTarget ? 1 : isDnsActive ? 0.8 : 0.35 
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      <polygon points={ptsToPoly([createIsoProjector(720, 150)(0, 0, 45), createIsoProjector(720, 150)(40, 0, 45), createIsoProjector(720, 150)(40, 40, 45), createIsoProjector(720, 150)(0, 40, 45)])} fill="#dbeafe" stroke="#0f172a" strokeWidth="2" />
                      <polygon points={ptsToPoly([createIsoProjector(720, 150)(0, 40, 0), createIsoProjector(720, 150)(40, 40, 0), createIsoProjector(720, 150)(40, 40, 45), createIsoProjector(720, 150)(0, 40, 45)])} fill="#93c5fd" stroke="#0f172a" strokeWidth="2" />
                      <polygon points={ptsToPoly([createIsoProjector(720, 150)(40, 40, 0), createIsoProjector(720, 150)(40, 0, 0), createIsoProjector(720, 150)(40, 0, 45), createIsoProjector(720, 150)(40, 40, 45)])} fill="#60a5fa" stroke="#0f172a" strokeWidth="2" />
                    </motion.g>
                    <text x="740" y="215" textAnchor="middle" className="font-bold text-xs fill-[#0f172a] dark:fill-white">DNS Resolver</text>
                    <text x="740" y="230" textAnchor="middle" className="font-mono text-[10px] fill-[#2563eb]">8.8.8.8</text>

                    {/* ─── NODE 4: 3D ISOMETRIC WEB SERVER ─── */}
                    <motion.g 
                      filter="url(#iso-blur)"
                      animate={{ 
                        scale: isWebTarget ? 1.16 : isWebActive ? 1.02 : 0.9,
                        opacity: isWebTarget ? 1 : isWebActive ? 0.8 : 0.35 
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      <polygon points={ptsToPoly([webIso(0, 0, 60), webIso(45, 0, 60), webIso(45, 45, 60), webIso(0, 45, 60)])} fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" />
                      <polygon points={ptsToPoly([webIso(0, 45, 0), webIso(45, 45, 0), webIso(45, 45, 60), webIso(0, 45, 60)])} fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
                      <polygon points={ptsToPoly([webIso(45, 45, 0), webIso(45, 0, 0), webIso(45, 0, 60), webIso(45, 45, 60)])} fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
                      {/* Server rack horizontal drive slits */}
                      <line x1={webIso(8, 45, 45)[0]} y1={webIso(8, 45, 45)[1]} x2={webIso(37, 45, 45)[0]} y2={webIso(37, 45, 45)[1]} stroke="#0f172a" strokeWidth="2" />
                      <line x1={webIso(8, 45, 30)[0]} y1={webIso(8, 45, 30)[1]} x2={webIso(37, 45, 30)[0]} y2={webIso(37, 45, 30)[1]} stroke="#0f172a" strokeWidth="2" />
                      <line x1={webIso(8, 45, 15)[0]} y1={webIso(8, 45, 15)[1]} x2={webIso(37, 45, 15)[0]} y2={webIso(37, 45, 15)[1]} stroke="#0f172a" strokeWidth="2" />
                    </motion.g>
                    <text x="820" y="380" textAnchor="middle" className="font-bold text-xs fill-[#0f172a] dark:fill-white">Web Server</text>
                    <text x="820" y="396" textAnchor="middle" className="font-mono text-[10px] fill-[#2563eb]">203.0.113.10</text>
                  </motion.g>
                </svg>
              </div>
            </div>
          ) : (
            /* Sequence Diagram Mode (Interactive UML Ladder) */
            <div className="relative z-10 flex-1 p-6 space-y-3 font-mono text-xs overflow-y-auto max-h-[340px]">
              <div className="grid grid-cols-3 text-center font-bold text-slate-500 border-b border-slate-200 dark:border-slate-800 pb-2">
                <div>CLIENT (192.168.1.10)</div>
                <div>DNS (8.8.8.8)</div>
                <div>SERVER (203.0.113.10)</div>
              </div>

              {activeProto.packets.map((pkt, idx) => {
                const isSelected = idx === activePacketIndex;
                const isFromClient = pkt.from === 'client';
                return (
                  <motion.div
                    key={pkt.no}
                    layout
                    initial={false}
                    animate={{
                      scale: isSelected ? 1.01 : 1,
                      backgroundColor: isSelected ? 'rgba(37, 99, 235, 0.08)' : 'rgba(0, 0, 0, 0)',
                    }}
                    transition={{ duration: 0.2 }}
                    onClick={() => {
                      runSound();
                      setActivePacketIndex(idx);
                    }}
                    className={`flex items-center justify-between p-2.5 rounded-lg cursor-pointer transition-all border ${
                      isSelected 
                        ? 'border-[#2563eb] shadow-sm font-bold' 
                        : 'border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <span className="w-16 text-slate-400 font-semibold">{pkt.time}</span>
                    <div className="flex-1 px-4 text-center flex items-center justify-center gap-2">
                      <span className={`font-bold transition-transform ${isSelected ? 'scale-105 text-[#2563eb]' : 'text-slate-600 dark:text-slate-300'}`}>
                        {isFromClient ? '────────► ' : '◄──────── '}
                        {pkt.info}
                      </span>
                    </div>
                    <span className="w-16 text-right font-bold text-slate-500">{pkt.size}</span>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Bottom Live Step Notice */}
          <div className="p-3 border-t border-[#e2e8f0] dark:border-[#1e293b] bg-slate-100 dark:bg-[#111827] flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-bold">Active Packet:</span>
              <span className="text-slate-600 dark:text-slate-400 font-semibold">{currentPacket.info}</span>
            </div>
            <span className="font-bold text-[#2563eb]">Step {activePacketIndex + 1} of {activeProto.packets.length}</span>
          </div>
        </div>

        {/* ─── 3. RIGHT COLUMN: DUAL SUMMARY / OVERVIEW / HEX (Col 3) ───────── */}
        <div className="lg:col-span-3 border-l border-[#e2e8f0] dark:border-[#1e293b] bg-white dark:bg-[#0f172a] p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            
            {/* Header with OVERVIEW Toggle Button (Exact from Screenshot) */}
            <div className="flex items-center justify-between border-b border-inherit pb-3">
              <span className="text-xs font-bold tracking-wider uppercase text-[#0f172a] dark:text-white">
                {rightPanelTab === 'overview' ? 'PROTOCOL SPECS' : rightPanelTab === 'hex' ? 'PACKET DUMP' : 'LESSON SUMMARY'}
              </span>
              <button
                onClick={() => {
                  runSound();
                  setRightPanelTab(rightPanelTab === 'summary' ? 'overview' : 'summary');
                }}
                className="px-2 py-0.5 rounded border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white text-[10px] font-bold cursor-pointer"
              >
                {rightPanelTab === 'summary' ? '< OVERVIEW' : '> SUMMARY'}
              </button>
            </div>

            {/* TAB 1: LESSON SUMMARY (Exact from Screenshot) */}
            {rightPanelTab === 'summary' && (
              <>
                <span className="text-[10px] font-bold tracking-wider text-emerald-600 uppercase block">
                  {activeProto.lessonSummary.status}
                </span>

                <div>
                  <h3 className="text-lg font-black uppercase text-[#0f172a] dark:text-white leading-tight">
                    {activeProto.lessonSummary.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">
                    {activeProto.lessonSummary.subtitle}
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {activeProto.lessonSummary.description}
                </p>

                {/* Metrics Table (Exact Match to Screenshot) */}
                <div className="border-t border-[#e2e8f0] dark:border-[#1e293b] pt-3 space-y-2 text-[11px]">
                  {activeProto.lessonSummary.metrics.map((m, idx) => (
                    <div key={idx} className="flex justify-between items-baseline gap-2">
                      <span className="font-bold text-[#0f172a] dark:text-white shrink-0">{m.label}</span>
                      <span className="text-right text-slate-600 dark:text-slate-400 truncate">{m.val}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* TAB 2: PROTOCOL ARCHITECTURAL SPECS */}
            {rightPanelTab === 'overview' && (
              <>
                <div>
                  <span className="text-[10px] font-bold text-[#2563eb] uppercase tracking-wider block">RFC SPECIFICATION</span>
                  <h3 className="text-base font-bold text-[#0f172a] dark:text-white">{activeProto.overview.title}</h3>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {activeProto.overview.description}
                </p>

                <div className="border-t border-inherit pt-3 space-y-2 text-[11px]">
                  {activeProto.overview.facts.map((f, idx) => (
                    <div key={idx} className="flex justify-between items-baseline gap-2">
                      <span className="font-bold text-[#0f172a] dark:text-white shrink-0">{f.label}</span>
                      <span className="text-right text-slate-500 truncate">{f.val}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* TAB 3: PACKET BYTE INSPECTOR & HEX DUMP */}
            {rightPanelTab === 'hex' && (
              <div className="space-y-3 font-mono text-[11px]">
                <div className="flex justify-between border-b pb-2">
                  <span className="font-bold text-[#0f172a] dark:text-white">Frame #{currentPacket.no}</span>
                  <span className="text-slate-500">{currentPacket.size}</span>
                </div>
                <div className="p-2.5 rounded bg-slate-100 dark:bg-black/60 font-mono text-[10px] leading-relaxed break-all select-all">
                  <span className="text-slate-400 block mb-1">RAW HEX BYTES:</span>
                  <span className="text-[#2563eb] font-bold">{currentPacket.hex}</span>
                </div>
                <div className="p-2 rounded bg-slate-50 dark:bg-slate-900 border text-[10px] text-slate-600 dark:text-slate-400">
                  <span>Src: {currentPacket.src} &bull; Dst: {currentPacket.dst}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ─── 4. BOTTOM FULL-WIDTH PANEL: PACKET FLOW (Exact from Screenshot) ─── */}
      <div className="border-t border-[#cbd5e1] dark:border-[#1e293b] bg-white dark:bg-[#0f172a]">
        
        {/* Header Strip with Title, Legend & Controls */}
        <div className="p-4 border-b border-[#e2e8f0] dark:border-[#1e293b] flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50 dark:bg-[#111827]">
          {/* Title & Legend Dots */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-bold text-xs uppercase tracking-wider text-[#0f172a] dark:text-white">
              PACKET FLOW
            </span>

            {/* Legend Chips (Exact from Screenshot) */}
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
              <span className="italic hidden sm:inline text-slate-400">| Data ACKs not shown</span>
            </div>
          </div>

          {/* Controls: Speed, Prev, REPLAY, Step, Reset (Exact from Screenshot) */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Speed dropdown */}
            <select
              value={speed}
              onChange={(e) => setSpeed(e.target.value)}
              className="px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] font-bold cursor-pointer"
            >
              <option value="0.5x">0.5x (Slow)</option>
              <option value="1x">1x (Normal)</option>
              <option value="2x">2x (Fast)</option>
            </select>

            {/* Previous */}
            <button
              onClick={handlePrevStep}
              className="p-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              title="Previous Packet"
            >
              <ChevronLeft size={14} />
            </button>

            {/* PLAY / PAUSE button (Prominent Blue) */}
            <button
              onClick={handlePlayPause}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#1e40af] hover:bg-[#1d4ed8] text-white font-bold text-[11px] transition-colors cursor-pointer shadow-sm"
              title={isPlaying ? "Pause Packet Flow" : "Play Packet Flow"}
            >
              {isPlaying ? (
                <Pause size={12} className="fill-white" />
              ) : (
                <Play size={12} className="fill-white" />
              )}
              <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
            </button>

            {/* STEP button */}
            <button
              onClick={handleNextStep}
              className="px-3.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold text-[11px] cursor-pointer"
            >
              STEP
            </button>

            {/* RESET button */}
            <button
              onClick={handleReset}
              className="flex items-center gap-1 px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold text-[11px] cursor-pointer text-slate-600 dark:text-slate-300"
            >
              <RotateCcw size={11} />
              <span>RESET</span>
            </button>
          </div>
        </div>

        {/* Packet Flow Table (Exact from Screenshot) */}
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b border-[#e2e8f0] dark:border-[#1e293b] bg-slate-50 dark:bg-[#111827] text-[10px] uppercase font-bold text-slate-500">
              <tr>
                <th className="py-2.5 px-4 w-12">NO.</th>
                <th className="py-2.5 px-4 w-20">TIME</th>
                <th className="py-2.5 px-4 w-36">SOURCE</th>
                <th className="py-2.5 px-4 w-36">DESTINATION</th>
                <th className="py-2.5 px-4 w-24">PROTOCOL</th>
                <th className="py-2.5 px-4">INFO</th>
                <th className="py-2.5 px-4 w-24 text-right">SIZE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b]">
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
                        ? 'bg-blue-50/90 dark:bg-blue-950/40 text-[#0f172a] dark:text-white font-semibold'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {/* Number Badge with colored circle (Exact from Screenshot) */}
                    <td className="py-2.5 px-4">
                      <span
                        className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px] font-bold text-white shadow-sm ${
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
                    <td className="py-2.5 px-4 font-medium">{pkt.src}</td>
                    <td className="py-2.5 px-4 font-medium">{pkt.dst}</td>
                    <td className="py-2.5 px-4 font-bold">{pkt.proto}</td>
                    <td className="py-2.5 px-4 truncate max-w-lg">{pkt.info}</td>
                    <td className="py-2.5 px-4 text-right font-medium text-slate-600 dark:text-slate-400">{pkt.size}</td>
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
