import type { TrackOption } from "@/lib/trackSelection";

export interface CourseModule {
  id: string;
  slug: string;
  n: string;
  title: string;
  meta: string;
  category: "web" | "ai-web3" | "systems";
  categoryLabel: string;
  trackValue: TrackOption;
  scope: string;
  pre: string;
  tools: string[];
  capstone: string;
  terminalPreview: {
    prompt: string;
    command: string;
    output: string[];
  };
  syllabus: {
    week: string;
    topic: string;
    items: string[];
    lab: string;
  }[];
}

export const ROADMAP_PHASES: CourseModule[] = [
  {
    id: "phase-1",
    slug: "web-fundamentals",
    n: "Phase 1",
    title: "Web Fundamentals",
    meta: "1 Month • ₹499",
    category: "web",
    categoryLabel: "Web & Full Stack",
    trackValue: "Web Fundamentals ₹499",
    scope: "HTML5, Modern CSS, JavaScript ES6+, DOM Manipulation.",
    pre: "Zero coding experience needed.",
    tools: ["HTML5", "CSS Grid/Flex", "JS ES6+", "DOM API", "Git"],
    capstone: "Interactive Expense & Habit Tracker built in pure Vanilla JS + LocalStorage",
    terminalPreview: {
      prompt: "senpai@dojo:~/phase-1$",
      command: "git commit -m 'ship: interactive DOM state engine'",
      output: [
        "[main 4a91f0c] ship: interactive DOM state engine",
        " 3 files changed, 184 insertions(+)",
        "✓ Zero frameworks. 100% Lighthouse Performance.",
      ],
    },
    syllabus: [
      {
        week: "Week 1",
        topic: "Semantic HTML5 & Modern CSS Architecture",
        items: [
          "How browsers parse HTML/CSS & the Box Model",
          "Semantic tags, accessible forms, Flexbox & CSS Grid layouts",
          "Responsive breakpoints & mobile-first design",
        ],
        lab: "Build a responsive developer portfolio layout from scratch",
      },
      {
        week: "Week 2",
        topic: "JavaScript Core & Mental Models",
        items: [
          "Variables, closures, scopes, functions & ES6+ syntax",
          "Arrays, objects, map/filter/reduce data transformations",
          "Debugging with Chrome DevTools breakpoints",
        ],
        lab: "Solve real JS logic drills without copying tutorials",
      },
      {
        week: "Week 3",
        topic: "DOM Manipulation & Async Fetch",
        items: [
          "Event delegation, form validation & dynamic UI updates",
          "Promises, async/await & consuming real REST APIs",
          "LocalStorage state persistence",
        ],
        lab: "Live Weather / GitHub Profile Explorer using Fetch API",
      },
      {
        week: "Week 4",
        topic: "Capstone Build, Git & ATS Placement Sprint",
        items: [
          "Git branching, GitHub PR workflow & clean READMEs",
          "Deploy live project to Vercel/GitHub Pages",
          "Final Day: ATS-friendly resume & beginner interview prep",
        ],
        lab: "Ship capstone + live Senpai code review",
      },
    ],
  },
  {
    id: "phase-2",
    slug: "react-firebase",
    n: "Phase 2",
    title: "Modern Frontend & BaaS",
    meta: "1 Month • ₹499",
    category: "web",
    categoryLabel: "Web & Full Stack",
    trackValue: "React + Firebase ₹499",
    scope: "React.js, State Management, Firebase Auth & Firestore.",
    pre: "Must know HTML, CSS, JS & DOM.",
    tools: ["React 19", "Tailwind", "Firebase Auth", "Firestore", "Vite"],
    capstone: "Realtime Clan Task & Collaboration App with Google Auth + Firestore Rules",
    terminalPreview: {
      prompt: "senpai@dojo:~/phase-2$",
      command: "npm run build && npx firebase deploy",
      output: [
        "✓ 142 modules transformed in 412ms",
        "+ hosting[studysenpai-lab]: version finalized",
        "✓ Live URL + Firestore Security Rules active",
      ],
    },
    syllabus: [
      {
        week: "Week 1",
        topic: "React Thinking, Props & Component Architecture",
        items: [
          "Virtual DOM, JSX, unidirectional data flow",
          "Reusable UI patterns, composition & Tailwind styling",
          "useState, useEffect & avoiding unnecessary re-renders",
        ],
        lab: "Build a filterable interactive course dashboard",
      },
      {
        week: "Week 2",
        topic: "State Management, Routing & Forms",
        items: [
          "Custom hooks, Context API & clean client routing",
          "Controlled forms, error handling & optimistic UI",
          "Loading skeletons, toast feedback & edge states",
        ],
        lab: "Multi-page dashboard with persistent filters",
      },
      {
        week: "Week 3",
        topic: "Firebase Auth & Realtime Firestore",
        items: [
          "Email/Password & Google OAuth sign-in flows",
          "Firestore NoSQL data modeling & real-time listeners",
          "Writing safe Firestore Security Rules",
        ],
        lab: "Realtime chat/board with protected user routes",
      },
      {
        week: "Week 4",
        topic: "Production Deploy & Placement Sprint",
        items: [
          "Performance profiling, lazy loading & bundle checks",
          "Deploying & custom domain setup on Vercel/Firebase",
          "Final Day: Frontend interview Q&A + ATS portfolio polish",
        ],
        lab: "Deploy full React + Firebase capstone",
      },
    ],
  },
  {
    id: "phase-3",
    slug: "node-express-mongo",
    n: "Phase 3",
    title: "Backend & Database Mastery",
    meta: "1 Month • ₹499",
    category: "web",
    categoryLabel: "Web & Full Stack",
    trackValue: "Node + Express + Mongo ₹499",
    scope: "Node.js, Express.js, MongoDB, REST APIs, Auth.",
    pre: "HTML, CSS, JS & DOM / React.js.",
    tools: ["Node.js", "Express", "MongoDB", "JWT", "Zod"],
    capstone: "Production Multi-Role REST API with JWT Auth, Rate Limiting & MongoDB Aggregations",
    terminalPreview: {
      prompt: "senpai@dojo:~/phase-3$",
      command: "curl -i -H 'Authorization: Bearer $JWT' /api/v1/clans",
      output: [
        "HTTP/1.1 200 OK",
        "X-RateLimit-Remaining: 98",
        "{\"status\":\"ok\",\"clans\":12,\"latency\":\"9ms\"}",
      ],
    },
    syllabus: [
      {
        week: "Week 1",
        topic: "Node.js Runtime & Express Foundations",
        items: [
          "Event loop, non-blocking I/O, streams & environment config",
          "Express routing, middleware chains & centralized error handling",
          "Input validation with Zod & clean MVC/service structure",
        ],
        lab: "Build a structured REST API with validation & error codes",
      },
      {
        week: "Week 2",
        topic: "MongoDB, Mongoose & Schema Modeling",
        items: [
          "Embedding vs referencing, indexes & query performance",
          "Aggregation pipelines, pagination & search filters",
          "Transactions & preventing common NoSQL pitfalls",
        ],
        lab: "Design & query an e-commerce/booking database schema",
      },
      {
        week: "Week 3",
        topic: "Authentication, Security & File Uploads",
        items: [
          "Password hashing (bcrypt/argon2), JWT access + refresh tokens",
          "Role-based access control (RBAC), CORS & rate limiting",
          "Cloud media uploads & webhook verification",
        ],
        lab: "Lock down API routes with RBAC & refresh-token rotation",
      },
      {
        week: "Week 4",
        topic: "Testing, Hosting & Placement Sprint",
        items: [
          "API documentation, Postman/Insomnia test suites",
          "Deploying Node + Mongo Atlas with environment secrets",
          "Final Day: Backend system questions + ATS resume sprint",
        ],
        lab: "Ship live API + frontend integration test",
      },
    ],
  },
  {
    id: "phase-4",
    slug: "gen-ai-rag",
    n: "Phase 4",
    title: "Gen AI & RAG Mastery",
    meta: "1 Month • ₹499",
    category: "ai-web3",
    categoryLabel: "AI & Web3",
    trackValue: "Gen AI & RAG Track ₹499",
    scope:
      "LLM APIs (OpenAI & Gemini), Vector DBs (Chroma/Pinecone), Custom Knowledge-Base RAG, LangChain & Autonomous AI Agents, Production AI Chatbot Deployment.",
    pre: "Basic JavaScript or Python & Web Fundamentals.",
    tools: ["Gemini/OpenAI", "Embeddings", "Vector DB", "RAG", "Tool Agents"],
    capstone: "Custom PDF/Docs Knowledge-Base RAG Assistant with Streaming & Citations",
    terminalPreview: {
      prompt: "senpai@dojo:~/phase-4$",
      command: "python rag_query.py --query 'Explain ownership in Rust'",
      output: [
        "→ Embedded query (768d) in 42ms",
        "→ Retrieved top-4 chunks from ChromaDB (cosine > 0.84)",
        "✓ Streaming grounded answer with [source: ch04.pdf#p12]",
      ],
    },
    syllabus: [
      {
        week: "Week 1",
        topic: "LLM Internals, Prompting & Structured Outputs",
        items: [
          "Tokens, context windows, temperature & streaming responses",
          "Calling OpenAI & Gemini APIs cleanly in production",
          "JSON Schema / structured output & function calling",
        ],
        lab: "Build a streaming AI code-reviewer with structured JSON output",
      },
      {
        week: "Week 2",
        topic: "Embeddings & Vector Databases",
        items: [
          "Text chunking strategies, overlap & metadata filtering",
          "Vector similarity search with ChromaDB / Pinecone",
          "Evaluating retrieval quality (precision & chunk relevance)",
        ],
        lab: "Index 100+ PDF pages into a searchable vector store",
      },
      {
        week: "Week 3",
        topic: "Production RAG & Autonomous Tool Agents",
        items: [
          "Hybrid search, re-ranking & hallucination guardrails",
          "LangChain / agentic loops with custom tool execution",
          "Memory & multi-turn conversation management",
        ],
        lab: "Build an agent that searches docs + calls live APIs",
      },
      {
        week: "Week 4",
        topic: "AI App Deployment & Placement Sprint",
        items: [
          "Token cost control, caching & latency optimization",
          "Deploy full-stack AI chatbot UI to production",
          "Final Day: AI Engineer portfolio & ATS resume sprint",
        ],
        lab: "Launch live RAG assistant with source citations",
      },
    ],
  },
  {
    id: "phase-5",
    slug: "blockchain-solidity",
    n: "Phase 5",
    title: "Blockchain & Solidity Mastery",
    meta: "1 Month • ₹499",
    category: "ai-web3",
    categoryLabel: "AI & Web3",
    trackValue: "Advanced Blockchain Track ₹499",
    scope:
      "Solidity, EVM Architecture, ERC-20 & ERC-721 (NFT) Contracts, OpenZeppelin, Hardhat Testing & Testnet Deployment, Ethers.js / Web3 dApp Integration.",
    pre: "JavaScript ES6+ & Basic Web Development.",
    tools: ["Solidity", "Hardhat", "EVM", "OpenZeppelin", "Ethers.js"],
    capstone: "Audited ERC-20/ERC-721 Smart Contract + Live Testnet dApp Frontend",
    terminalPreview: {
      prompt: "senpai@dojo:~/phase-5$",
      command: "npx hardhat test && npx hardhat run scripts/deploy.ts",
      output: [
        "  StudySenpaiCredential (ERC-721)",
        "    ✓ mints tamper-proof cert & verifies hash (48ms)",
        "✓ Deployed to Sepolia at 0x71C...9A4F (verified)",
      ],
    },
    syllabus: [
      {
        week: "Week 1",
        topic: "EVM Architecture & Solidity Fundamentals",
        items: [
          "Accounts, gas, storage vs memory vs calldata",
          "Mappings, structs, events, modifiers & access control",
          "Writing & compiling contracts with Hardhat",
        ],
        lab: "Write & unit-test a decentralized voting/escrow contract",
      },
      {
        week: "Week 2",
        topic: "Token Standards & OpenZeppelin",
        items: [
          "ERC-20 fungible tokens & ERC-721 NFT metadata",
          "OpenZeppelin battle-tested contracts & Ownable/Roles",
          "Common smart contract vulnerabilities (reentrancy, overflow)",
        ],
        lab: "Deploy custom ERC-20 + NFT badge contract on testnet",
      },
      {
        week: "Week 3",
        topic: "Full-Stack dApp Integration with Ethers.js",
        items: [
          "Connecting MetaMask/wallets, signing & reading on-chain state",
          "Listening to contract events in React UI",
          "Handling gas estimation, pending tx & reverts cleanly",
        ],
        lab: "Connect React UI to your live Sepolia smart contract",
      },
      {
        week: "Week 4",
        topic: "Contract Verification & Placement Sprint",
        items: [
          "Etherscan source verification & gas optimization tips",
          "IPFS/Pinata decentralized metadata storage",
          "Final Day: Web3 Engineer portfolio & ATS resume sprint",
        ],
        lab: "Ship verified dApp + Web3 code review",
      },
    ],
  },
  {
    id: "phase-6",
    slug: "rust-language-mastery",
    n: "Phase 6",
    title: "Rust Language Mastery",
    meta: "1 Month • ₹499",
    category: "systems",
    categoryLabel: "Systems & Security",
    trackValue: "Rust Language Mastery ₹499",
    scope:
      "Ownership & Borrowing, Lifetimes, Traits & Generics, Fearless Concurrency, Tokio Async, Axum REST APIs & High-Speed CLI Tooling.",
    pre: "Basic programming in JS, Python, C/C++, or Java.",
    tools: ["Rust", "Cargo", "Tokio", "Axum", "Serde"],
    capstone: "Blazing-Fast Concurrent Axum HTTP Service + Native Rust CLI Tool",
    terminalPreview: {
      prompt: "senpai@dojo:~/phase-6$",
      command: "cargo test --release && cargo run -- --threads 8",
      output: [
        "   Compiling dojo-engine v0.1.0",
        "test result: ok. 18 passed; 0 failed",
        "⚡ Listening on 0.0.0.0:8080 (2.4 MB RAM • zero GC)",
      ],
    },
    syllabus: [
      {
        week: "Week 1",
        topic: "Rust Foundations & The Ownership Model",
        items: [
          "Cargo, rustc, crates, mutability & strict type inference",
          "Stack vs Heap, Ownership, Move semantics, Borrowing (&T / &mut T)",
          "String vs &str slices without compiler fights",
        ],
        lab: "Build a fast native CLI file/log search tool (mini grep)",
      },
      {
        week: "Week 2",
        topic: "Structs, Enums, Pattern Matching & Error Handling",
        items: [
          "Structs, impl blocks, Enums & exhaustive match expressions",
          "Zero-null safety: Option<T>, Result<T, E>, ? operator",
          "Vec, HashMap, Iterators & zero-cost closures",
        ],
        lab: "CLI JSON/CSV analyzer with clean error propagation",
      },
      {
        week: "Week 3",
        topic: "Traits, Generics, Lifetimes & Fearless Concurrency",
        items: [
          "Traits & Generics (polymorphism without class bloat)",
          "Lifetimes ('a) demystified + Box, Rc, Arc & Mutex",
          "OS threads & mpsc channels with compile-time race safety",
        ],
        lab: "Multi-threaded link checker / worker pool in Rust",
      },
      {
        week: "Week 4",
        topic: "Async Tokio, Axum Web API & Placement Sprint",
        items: [
          "Async/Await with Tokio runtime & Serde serialization",
          "Building REST endpoints & middleware with Axum",
          "Final Day: Systems/Rust portfolio & ATS resume sprint",
        ],
        lab: "Ship concurrent Axum microservice + benchmark it",
      },
    ],
  },
  {
    id: "phase-7",
    slug: "networking-kali-linux",
    n: "Phase 7",
    title: "Networking & Kali Linux Mastery",
    meta: "1 Month • ₹499",
    category: "systems",
    categoryLabel: "Systems & Security",
    trackValue: "Networking & Kali Linux Mastery ₹499",
    scope:
      "TCP/IP & Subnetting, Kali Linux Workbench, Nmap & Wireshark Packet Analysis, Netcat Sockets, DNS & TLS 1.3, Nginx Reverse Proxies, Firewalls & Network Hardening.",
    pre: "Basic computer & terminal comfort (VM/WSL setup covered Day 1).",
    tools: ["Kali Linux", "Nmap", "Wireshark", "Netcat", "Nginx & UFW"],
    capstone: "Local Lab Audit + Hardened Multi-Service Nginx Server with TLS & Firewall Rules",
    terminalPreview: {
      prompt: "kali@dojo:~$",
      command: "sudo nmap -sS -sV -Pn 192.168.56.10 && dig +short sigmaix.io",
      output: [
        "PORT    STATE SERVICE  VERSION",
        "22/tcp  open  ssh      OpenSSH 9.6p1",
        "443/tcp open  ssl/http nginx 1.26 (TLS 1.3)",
        "✓ Only hardened ports exposed. All probes logged.",
      ],
    },
    syllabus: [
      {
        week: "Week 1",
        topic: "Kali Linux Setup, TCP/IP, Subnetting & Sniffing",
        items: [
          "Setting up Kali Linux safely (VM/WSL) as a network workbench",
          "OSI & TCP/IP in action: MAC, ARP, NAT, CIDR & Subnetting",
          "Kali Lab: LAN discovery & packet capture with arp-scan, tcpdump & Wireshark",
        ],
        lab: "Capture & decode live ARP, ICMP & DNS packets in Wireshark",
      },
      {
        week: "Week 2",
        topic: "Nmap Port Scanning, Sockets, DNS & TLS 1.3",
        items: [
          "TCP 3-way handshake vs UDP, ports & raw socket communication",
          "Kali Lab: Nmap SYN/UDP/service scans + Netcat (nc) raw TCP server",
          "DNS records (A, CNAME, TXT, MX, dig) & TLS 1.3 cert inspection",
        ],
        lab: "Scan a local lab VM with Nmap & inspect TLS handshakes",
      },
      {
        week: "Week 3",
        topic: "HTTP/2/3, Proxies, MITM Defense & Firewalls",
        items: [
          "HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC), WebSockets & CORS",
          "Kali Lab: Local HTTP interception (mitmproxy/Burp) to see why HTTPS matters",
          "Nginx reverse proxies, ufw/iptables firewalls & SSH tunneling",
        ],
        lab: "Configure Nginx reverse proxy + SSH tunnel + UFW firewall",
      },
      {
        week: "Week 4",
        topic: "Debugging, Hardening & Placement Sprint",
        items: [
          "Linux toolkit: ping, traceroute, mtr, ss, curl -v & hping3",
          "Cloud networking: VPCs, Subnets, Security Groups & Cloudflare CDN",
          "Final Day: Infra/Cybersecurity ATS resume & interview sprint",
        ],
        lab: "Scan own test server from Kali, harden ports & verify lock-down",
      },
    ],
  },
];

export const SPECIALIZED_TRACKS: CourseModule[] = [
  {
    id: "track-a",
    slug: "web3-blockchain-engineering",
    n: "Track A",
    title: "Web3 & Blockchain Engineering",
    meta: "₹0 Upfront • Pay after 2 Demos",
    category: "ai-web3",
    categoryLabel: "Specialized Track",
    trackValue: "Advanced Blockchain Track ₹499",
    scope:
      "Solidity, Smart Contracts, Hardhat, Contract Deployment, Testnets, ERC Token Creation, OpenZeppelin.",
    pre: "Solid JavaScript fundamentals + basic backend awareness.",
    tools: ["Solidity", "Hardhat", "OpenZeppelin", "Testnets", "Ethers.js"],
    capstone: "Tamper-proof smart contract system deployed & verified on public testnet",
    terminalPreview: {
      prompt: "senpai@dojo:~/track-a$",
      command: "npx hardhat verify --network sepolia 0x71C...9A4F",
      output: [
        "Successfully submitted source code for verification",
        "✓ Tamper-proof contract live on explorer",
      ],
    },
    syllabus: ROADMAP_PHASES[4]?.syllabus ?? [],
  },
  {
    id: "track-b",
    slug: "generative-ai-autonomous-systems",
    n: "Track B",
    title: "Generative AI & Autonomous Systems",
    meta: "₹0 Upfront • Pay after 2 Demos",
    category: "ai-web3",
    categoryLabel: "Specialized Track",
    trackValue: "Gen AI & RAG Track ₹499",
    scope:
      "RAG Frameworks, LLM Application Building, Local LLMs, Cloud LLM Integration, Agentic tools (OpenClaw).",
    pre: "Comfort with JS/Python basics and REST APIs.",
    tools: ["RAG", "Local LLMs", "Cloud LLMs", "Vector DBs", "Agentic Tools"],
    capstone: "From raw prompts to autonomous AI agents solving multi-step workflows",
    terminalPreview: {
      prompt: "senpai@dojo:~/track-b$",
      command: "openclaw agent run --task 'audit-repo-and-open-pr'",
      output: [
        "→ Planning 3 tool calls across local workspace",
        "✓ Executed safely with structured citations",
      ],
    },
    syllabus: ROADMAP_PHASES[3]?.syllabus ?? [],
  },
];

export const ALL_COURSE_MODULES: CourseModule[] = [...ROADMAP_PHASES, ...SPECIALIZED_TRACKS];

export function findCourseBySlug(slug: string): CourseModule | undefined {
  return ALL_COURSE_MODULES.find((c) => c.slug === slug || c.id === slug);
}

export const HERO_LABS = [
  {
    id: "rust",
    label: "Rust",
    badge: "Phase 6 • ₹499",
    title: "Ownership + Tokio Async API",
    prompt: "senpai@dojo:~/rust-api$",
    command: "cargo run --release",
    lines: [
      { kind: "dim", text: "   Compiling axum-clan-api v0.4.0" },
      { kind: "ok", text: "   Finished `release` target(s) in 1.18s" },
      { kind: "accent", text: "⚡ Axum server ready on :8080 (2.1 MB RSS, 0 GC pauses)" },
      { kind: "dim", text: "→ POST /v1/enroll  200 OK  0.4ms" },
    ],
    stack: ["Rust", "Cargo", "Tokio", "Axum"],
    moduleId: "phase-6",
    trackValue: "Rust Language Mastery ₹499" as TrackOption,
  },
  {
    id: "kali",
    label: "Kali & Net",
    badge: "Phase 7 • ₹499",
    title: "Kali Recon + Firewall Hardening",
    prompt: "kali@dojo:~$",
    command: "sudo nmap -sS -sV -Pn 192.168.56.10",
    lines: [
      { kind: "dim", text: "Starting Nmap 7.95 ( https://nmap.org )" },
      { kind: "ok", text: "22/tcp   open  ssh      OpenSSH 9.6p1" },
      { kind: "ok", text: "443/tcp  open  ssl/http nginx 1.26 (TLS 1.3)" },
      { kind: "accent", text: "✓ UFW active: 65,533 unused ports dropped" },
    ],
    stack: ["Kali Linux", "Nmap", "Wireshark", "Nginx"],
    moduleId: "phase-7",
    trackValue: "Networking & Kali Linux Mastery ₹499" as TrackOption,
  },
  {
    id: "genai",
    label: "Gen AI",
    badge: "Phase 4 • ₹499",
    title: "Hybrid RAG + Tool-Calling Agent",
    prompt: "senpai@dojo:~/rag-agent$",
    command: "python agent.py --ask 'Debug memory leak'",
    lines: [
      { kind: "dim", text: "→ Query embedded in 38ms • ChromaDB top_k=4" },
      { kind: "ok", text: "→ Invoked tool: trace_heap_snapshot()" },
      { kind: "accent", text: "✓ Grounded fix streamed with source citations" },
    ],
    stack: ["Gemini/OpenAI", "Vector DB", "RAG", "Agents"],
    moduleId: "phase-4",
    trackValue: "Gen AI & RAG Track ₹499" as TrackOption,
  },
  {
    id: "web3",
    label: "Web3",
    badge: "Phase 5 • ₹499",
    title: "Solidity Contracts & Hardhat Tests",
    prompt: "senpai@dojo:~/web3-clan$",
    command: "npx hardhat test --network hardhat",
    lines: [
      { kind: "dim", text: "  ClanCredential (ERC-721)" },
      { kind: "ok", text: "    ✔ Mints verifiable QR cert on-chain (44ms)" },
      { kind: "ok", text: "    ✔ Blocks unauthorized reentrancy calls" },
      { kind: "accent", text: "✓ 12 passing (612ms)" },
    ],
    stack: ["Solidity", "Hardhat", "OpenZeppelin", "Ethers"],
    moduleId: "phase-5",
    trackValue: "Advanced Blockchain Track ₹499" as TrackOption,
  },
  {
    id: "fullstack",
    label: "Full Stack",
    badge: "Phase 1–3 • ₹499",
    title: "React + Node + MongoDB Production",
    prompt: "senpai@dojo:~/mern-app$",
    command: "npm run build && curl -s /api/health",
    lines: [
      { kind: "dim", text: "✓ Vite client bundle built in 390ms" },
      { kind: "ok", text: "{\"db\":\"mongodb-atlas\",\"jwt\":\"active\",\"ms\":11}" },
      { kind: "accent", text: "✓ Ready for live code review in Clan" },
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    moduleId: "phase-3",
    trackValue: "Node + Express + Mongo ₹499" as TrackOption,
  },
] as const;
