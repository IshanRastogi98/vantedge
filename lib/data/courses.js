/**
 * @fileoverview Server-only course data.
 * DO NOT import this file directly in any Client Component.
 * All access must go through Server Actions in actions/courses/courseActions.js
 */

export const COURSES = [
  // ─────────────────────────────────────────
  // 1. Operating Systems
  // ─────────────────────────────────────────
  {
    id: "os",
    title: "Operating Systems",
    subtitle: "Master the core of every computing platform",
    description:
      "From process scheduling to virtual memory, this course walks you through the internals of a modern OS with visual simulations, hands-on exercises, and interview-ready theory.",
    category: "Core CS",
    level: "Intermediate",
    duration: "28 Hours",
    thumbnail: "from-[#4facfe] to-[#00f2fe]",
    instructor: {
      name: "Prof. Arjun Mehta",
      experience: "12 years in Systems & OS design",
    },
    highlights: [
      "Deep-dive into process management and CPU scheduling algorithms",
      "Visual simulations of page replacement and memory allocation",
      "Deadlock detection, prevention, and recovery strategies",
      "File system internals: FAT, inode, journaling",
      "Concurrency with semaphores, monitors, and condition variables",
      "Real-world case studies from Linux and Windows internals",
    ],
    features: [
      "60+ concept videos with animated diagrams",
      "Interactive simulator for scheduling algorithms",
      "30 practice problems with detailed solutions",
      "Weekly live doubt sessions",
      "Certificate of completion",
    ],
    curriculum: [
      {
        moduleTitle: "Introduction & Process Management",
        lessons: [
          { title: "What is an OS? Goals & Types", type: "video", duration: "18 min" },
          { title: "Process vs Thread vs Task", type: "video", duration: "22 min" },
          { title: "Process Control Block (PCB)", type: "video", duration: "15 min" },
          { title: "Process States & Transitions", type: "video", duration: "20 min" },
          { title: "System Calls & Context Switching", type: "video", duration: "25 min" },
          { title: "Process Management Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "CPU Scheduling",
        lessons: [
          { title: "Scheduling Goals & Criteria", type: "video", duration: "16 min" },
          { title: "FCFS, SJF, SRTF", type: "video", duration: "30 min" },
          { title: "Round Robin & Priority Scheduling", type: "video", duration: "28 min" },
          { title: "Multilevel Queue & Feedback Queue", type: "video", duration: "22 min" },
          { title: "Scheduling Algorithm Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Memory Management",
        lessons: [
          { title: "Logical vs Physical Address Space", type: "video", duration: "18 min" },
          { title: "Paging & Segmentation", type: "video", duration: "35 min" },
          { title: "Virtual Memory & Demand Paging", type: "video", duration: "30 min" },
          { title: "Page Replacement Algorithms (FIFO, LRU, Optimal)", type: "video", duration: "40 min" },
          { title: "Thrashing & Working Set Model", type: "video", duration: "20 min" },
          { title: "Memory Management Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Synchronization & Deadlocks",
        lessons: [
          { title: "Critical Section Problem", type: "video", duration: "20 min" },
          { title: "Semaphores & Mutex", type: "video", duration: "28 min" },
          { title: "Classic Problems: Producer-Consumer, Readers-Writers", type: "video", duration: "35 min" },
          { title: "Deadlock: Conditions & Detection", type: "video", duration: "25 min" },
          { title: "Deadlock Avoidance & Banker's Algorithm", type: "video", duration: "30 min" },
          { title: "Synchronization Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "I/O & File Systems",
        lessons: [
          { title: "I/O Hardware & Polling vs Interrupts", type: "video", duration: "18 min" },
          { title: "Disk Scheduling Algorithms", type: "video", duration: "25 min" },
          { title: "File System Concepts & Directory Structure", type: "video", duration: "20 min" },
          { title: "Inodes, FAT, and Journaling File Systems", type: "video", duration: "28 min" },
          { title: "OS Final Assessment", type: "quiz" },
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need prior programming experience for this course?",
        answer:
          "Basic C/C++ knowledge is helpful but not mandatory. All code examples are explained from scratch.",
      },
      {
        question: "Is this course aligned with GATE syllabus?",
        answer:
          "Yes, the curriculum is fully aligned with GATE CS syllabus and also covers important interview topics.",
      },
      {
        question: "Will I get a certificate?",
        answer:
          "Yes, a verifiable certificate is issued upon completing all modules and the final assessment.",
      },
    ],
    isComingSoon: false,
  },

  // ─────────────────────────────────────────
  // 2. Computer Organization & Architecture
  // ─────────────────────────────────────────
  {
    id: "coa",
    title: "Computer Organization & Architecture",
    subtitle: "Understand the machine beneath the code",
    description:
      "Explore how computers execute instructions — from logic gates to pipelining, cache design, and instruction set architectures. Build a mental model of hardware that powers your software.",
    category: "Core CS",
    level: "Intermediate",
    duration: "24 Hours",
    thumbnail: "from-[#f093fb] to-[#f5576c]",
    instructor: {
      name: "Dr. Priya Sharma",
      experience: "10 years in Computer Architecture research",
    },
    highlights: [
      "Binary arithmetic, number systems, and logic circuits",
      "Detailed coverage of instruction set architectures (RISC vs CISC)",
      "CPU datapath and control unit design",
      "Pipelining with hazard detection and resolution",
      "Cache memory hierarchy and replacement policies",
      "I/O interfacing and memory organization",
    ],
    features: [
      "55+ concept videos with circuit animations",
      "Datapath simulation exercises",
      "25 GATE-level practice problems",
      "Weekly live QnA",
      "Certificate of completion",
    ],
    curriculum: [
      {
        moduleTitle: "Number Systems & Boolean Algebra",
        lessons: [
          { title: "Binary, Octal, Hex Conversions", type: "video", duration: "20 min" },
          { title: "Signed Representation: 1's & 2's Complement", type: "video", duration: "22 min" },
          { title: "Boolean Algebra & De Morgan's Laws", type: "video", duration: "18 min" },
          { title: "Logic Gates & Combinational Circuits", type: "video", duration: "25 min" },
          { title: "Number Systems Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Instruction Set Architecture",
        lessons: [
          { title: "ISA Design Principles", type: "video", duration: "20 min" },
          { title: "RISC vs CISC", type: "video", duration: "18 min" },
          { title: "Addressing Modes", type: "video", duration: "22 min" },
          { title: "Assembly Language Basics", type: "video", duration: "28 min" },
          { title: "ISA Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "CPU Datapath & Control",
        lessons: [
          { title: "ALU Design & Operation", type: "video", duration: "25 min" },
          { title: "Registers & Register File", type: "video", duration: "18 min" },
          { title: "Single-Cycle CPU Datapath", type: "video", duration: "35 min" },
          { title: "Hardwired vs Microprogrammed Control", type: "video", duration: "22 min" },
          { title: "CPU Design Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Pipelining",
        lessons: [
          { title: "Pipelining Concepts & MIPS Pipeline", type: "video", duration: "30 min" },
          { title: "Data Hazards & Forwarding", type: "video", duration: "28 min" },
          { title: "Control Hazards & Branch Prediction", type: "video", duration: "25 min" },
          { title: "Structural Hazards", type: "video", duration: "18 min" },
          { title: "Pipelining Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Memory Hierarchy & Cache",
        lessons: [
          { title: "Memory Hierarchy Overview", type: "video", duration: "18 min" },
          { title: "Cache Mapping: Direct, Associative, Set-Associative", type: "video", duration: "35 min" },
          { title: "Cache Replacement Policies", type: "video", duration: "22 min" },
          { title: "Virtual Memory & TLB", type: "video", duration: "28 min" },
          { title: "COA Final Assessment", type: "quiz" },
        ],
      },
    ],
    faqs: [
      {
        question: "Is circuit design knowledge required?",
        answer:
          "No prior circuit knowledge is needed. We start from logic gates and build up from first principles.",
      },
      {
        question: "Is this useful for VLSI or embedded systems?",
        answer:
          "The fundamentals covered here directly apply to VLSI design, embedded programming, and system architecture roles.",
      },
    ],
    isComingSoon: false,
  },

  // ─────────────────────────────────────────
  // 3. Database Management Systems
  // ─────────────────────────────────────────
  {
    id: "dbms",
    title: "Database Management Systems",
    subtitle: "Design, query, and optimize relational databases",
    description:
      "From ER modeling to SQL mastery, normalization, transactions, and query optimization — build the database skills that every backend engineer needs.",
    category: "Core CS",
    level: "Beginner",
    duration: "22 Hours",
    thumbnail: "from-[#43e97b] to-[#38f9d7]",
    instructor: {
      name: "Prof. Kavitha Rao",
      experience: "8 years teaching DBMS and data engineering",
    },
    highlights: [
      "Entity-Relationship modeling and schema design",
      "Complete SQL from basics to window functions",
      "Normalization up to BCNF with practical examples",
      "ACID properties and transaction management",
      "Concurrency control: 2PL, MVCC",
      "Query optimization and indexing strategies",
    ],
    features: [
      "50+ concept videos",
      "Interactive SQL sandbox",
      "35 practice queries and schema design problems",
      "Industry-focused project: Build a university database",
      "Certificate of completion",
    ],
    curriculum: [
      {
        moduleTitle: "Introduction & ER Modeling",
        lessons: [
          { title: "What is a DBMS? DBMS vs File System", type: "video", duration: "15 min" },
          { title: "3-Level Architecture (ANSI/SPARC)", type: "video", duration: "18 min" },
          { title: "Entity, Attributes & Relationships", type: "video", duration: "22 min" },
          { title: "ER Diagram Notation & Cardinality", type: "video", duration: "25 min" },
          { title: "Converting ER to Relational Schema", type: "video", duration: "20 min" },
          { title: "ER Modeling Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Relational Model & SQL",
        lessons: [
          { title: "Relational Algebra Fundamentals", type: "video", duration: "28 min" },
          { title: "SQL Basics: SELECT, WHERE, GROUP BY", type: "video", duration: "30 min" },
          { title: "Joins: INNER, OUTER, SELF, CROSS", type: "video", duration: "35 min" },
          { title: "Subqueries & CTEs", type: "video", duration: "28 min" },
          { title: "Window Functions & Aggregates", type: "video", duration: "25 min" },
          { title: "SQL Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Normalization",
        lessons: [
          { title: "Functional Dependencies", type: "video", duration: "22 min" },
          { title: "1NF, 2NF, 3NF with Examples", type: "video", duration: "35 min" },
          { title: "Boyce-Codd Normal Form (BCNF)", type: "video", duration: "25 min" },
          { title: "Lossless Decomposition & Dependency Preservation", type: "video", duration: "20 min" },
          { title: "Normalization Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Transactions & Concurrency",
        lessons: [
          { title: "ACID Properties Deep Dive", type: "video", duration: "20 min" },
          { title: "Transaction States & Schedules", type: "video", duration: "18 min" },
          { title: "Serializability: Conflict & View", type: "video", duration: "28 min" },
          { title: "Locking: 2PL & Deadlocks", type: "video", duration: "25 min" },
          { title: "MVCC & Isolation Levels", type: "video", duration: "22 min" },
          { title: "Transactions Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Indexing & Query Optimization",
        lessons: [
          { title: "B-Tree and B+ Tree Indexing", type: "video", duration: "30 min" },
          { title: "Hashing Techniques", type: "video", duration: "20 min" },
          { title: "Query Execution Plans", type: "video", duration: "22 min" },
          { title: "Cost-Based Query Optimization", type: "video", duration: "25 min" },
          { title: "DBMS Final Assessment", type: "quiz" },
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to know SQL beforehand?",
        answer:
          "No prior SQL knowledge is required. We teach SQL from complete basics to advanced concepts.",
      },
      {
        question: "Which database system is used in the course?",
        answer:
          "Concepts are database-agnostic. Examples use PostgreSQL and MySQL, both industry standards.",
      },
    ],
    isComingSoon: false,
  },

  // ─────────────────────────────────────────
  // 4. Computer Networks
  // ─────────────────────────────────────────
  {
    id: "cn",
    title: "Computer Networks",
    subtitle: "How the internet really works, layer by layer",
    description:
      "Navigate the OSI model, TCP/IP stack, routing protocols, and network security from first principles. Build the knowledge needed for SDE interviews and system design.",
    category: "Core CS",
    level: "Intermediate",
    duration: "26 Hours",
    thumbnail: "from-[#fa709a] to-[#fee140]",
    instructor: {
      name: "Dr. Nikhil Verma",
      experience: "14 years in networking and protocol design",
    },
    highlights: [
      "Complete OSI and TCP/IP stack coverage",
      "Error detection/correction: Hamming, CRC, checksums",
      "IP addressing, subnetting, and CIDR",
      "Routing algorithms: RIP, OSPF, BGP",
      "TCP: 3-way handshake, congestion control, sliding window",
      "Network security fundamentals: TLS, firewalls, VPN",
    ],
    features: [
      "65+ concept videos with packet-level animations",
      "Wireshark lab exercises",
      "30 GATE-focused practice problems",
      "Live project: Build a simple chat server",
      "Certificate of completion",
    ],
    curriculum: [
      {
        moduleTitle: "Introduction & Physical Layer",
        lessons: [
          { title: "Network Topologies & Types", type: "video", duration: "15 min" },
          { title: "OSI vs TCP/IP Model", type: "video", duration: "22 min" },
          { title: "Transmission Media: Guided & Unguided", type: "video", duration: "20 min" },
          { title: "Multiplexing: TDM, FDM, WDM", type: "video", duration: "18 min" },
          { title: "Physical Layer Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Data Link Layer",
        lessons: [
          { title: "Framing & Error Detection (CRC, Hamming)", type: "video", duration: "30 min" },
          { title: "Flow Control: Stop & Wait, Sliding Window", type: "video", duration: "28 min" },
          { title: "ARQ Protocols: Go-Back-N, Selective Repeat", type: "video", duration: "25 min" },
          { title: "MAC Protocols: CSMA/CD, CSMA/CA", type: "video", duration: "22 min" },
          { title: "Ethernet & IEEE 802.11", type: "video", duration: "20 min" },
          { title: "Data Link Layer Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Network Layer",
        lessons: [
          { title: "IPv4 Addressing & Subnetting", type: "video", duration: "35 min" },
          { title: "CIDR & VLSM", type: "video", duration: "25 min" },
          { title: "Routing Algorithms: Distance Vector, Link State", type: "video", duration: "30 min" },
          { title: "RIP, OSPF, BGP Overview", type: "video", duration: "28 min" },
          { title: "IPv6 & NAT", type: "video", duration: "20 min" },
          { title: "Network Layer Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Transport Layer",
        lessons: [
          { title: "UDP vs TCP", type: "video", duration: "18 min" },
          { title: "TCP: 3-Way Handshake & Connection Teardown", type: "video", duration: "22 min" },
          { title: "TCP Congestion Control (Tahoe, Reno, CUBIC)", type: "video", duration: "30 min" },
          { title: "Transport Layer Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Application Layer & Security",
        lessons: [
          { title: "DNS, HTTP/HTTPS, SMTP, FTP", type: "video", duration: "28 min" },
          { title: "TLS/SSL Handshake", type: "video", duration: "22 min" },
          { title: "Firewalls, IDS & VPN", type: "video", duration: "20 min" },
          { title: "CN Final Assessment", type: "quiz" },
        ],
      },
    ],
    faqs: [
      {
        question: "Is networking relevant for software engineers?",
        answer:
          "Absolutely. REST APIs, WebSockets, microservices, and system design all require solid networking fundamentals.",
      },
      {
        question: "Will this prepare me for GATE networking questions?",
        answer:
          "Yes — the course covers all GATE CN topics with PYQ analysis and practice sets.",
      },
    ],
    isComingSoon: false,
  },

  // ─────────────────────────────────────────
  // 5. Compiler Design
  // ─────────────────────────────────────────
  {
    id: "compiler",
    title: "Compiler Design",
    subtitle: "Build the tools that build programs",
    description:
      "Lexical analysis, parsing, semantic analysis, intermediate code generation, and optimization. Understand how compilers transform source code into executable machine code.",
    category: "Core CS",
    level: "Advanced",
    duration: "20 Hours",
    thumbnail: "from-[#a18cd1] to-[#fbc2eb]",
    instructor: {
      name: "Prof. Suresh Kumar",
      experience: "15 years in programming language theory",
    },
    highlights: [
      "Automata theory applied to lexical analysis",
      "Top-down and bottom-up parsing (LL, LR, LALR)",
      "Syntax-directed translation and semantic analysis",
      "Three-address code and IR generation",
      "Basic and advanced code optimizations",
      "Register allocation and target code generation",
    ],
    features: [
      "45+ concept videos",
      "Build mini-compiler assignments (lexer, parser)",
      "20 GATE-level practice problems",
      "Annotated grammar examples",
      "Certificate of completion",
    ],
    curriculum: [
      {
        moduleTitle: "Lexical Analysis",
        lessons: [
          { title: "Role of Lexical Analyser", type: "video", duration: "15 min" },
          { title: "Regular Expressions & Finite Automata", type: "video", duration: "30 min" },
          { title: "NFA to DFA Conversion", type: "video", duration: "28 min" },
          { title: "DFA Minimization", type: "video", duration: "22 min" },
          { title: "Lexical Analysis Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Syntax Analysis (Parsing)",
        lessons: [
          { title: "Context-Free Grammars & Derivations", type: "video", duration: "25 min" },
          { title: "FIRST & FOLLOW Sets", type: "video", duration: "28 min" },
          { title: "LL(1) Parsing & Predictive Parser", type: "video", duration: "35 min" },
          { title: "LR(0), SLR(1), CLR(1), LALR(1) Parsing", type: "video", duration: "50 min" },
          { title: "Parsing Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Semantic Analysis & IR Generation",
        lessons: [
          { title: "Syntax-Directed Translation (SDT)", type: "video", duration: "25 min" },
          { title: "Type Checking & Symbol Table", type: "video", duration: "22 min" },
          { title: "Three-Address Code Generation", type: "video", duration: "28 min" },
          { title: "IR for Expressions and Control Flow", type: "video", duration: "22 min" },
          { title: "Semantic Analysis Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Code Optimization & Generation",
        lessons: [
          { title: "Basic Blocks & Flow Graphs", type: "video", duration: "20 min" },
          { title: "Local & Global Optimizations", type: "video", duration: "28 min" },
          { title: "Data Flow Analysis", type: "video", duration: "25 min" },
          { title: "Register Allocation & Target Code", type: "video", duration: "22 min" },
          { title: "Compiler Design Final Assessment", type: "quiz" },
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to know automata theory?",
        answer:
          "The course starts with a quick review of automata, so prior TOC knowledge is helpful but not required.",
      },
      {
        question: "Will we actually build a compiler?",
        answer:
          "Yes — you'll build a working lexer, recursive-descent parser, and a basic code generator through incremental assignments.",
      },
    ],
    isComingSoon: false,
  },

  // ─────────────────────────────────────────
  // 6. Theory of Computation
  // ─────────────────────────────────────────
  {
    id: "toc",
    title: "Theory of Computation",
    subtitle: "The mathematical foundations of computer science",
    description:
      "Automata, formal languages, Turing machines, decidability, and computational complexity. The course that separates strong CS fundamentals from surface-level understanding.",
    category: "Core CS",
    level: "Advanced",
    duration: "18 Hours",
    thumbnail: "from-[#30cfd0] to-[#330867]",
    instructor: {
      name: "Dr. Anitha Bose",
      experience: "11 years in theoretical CS research",
    },
    highlights: [
      "Finite automata (DFA/NFA) and regular languages",
      "Context-free grammars and pushdown automata",
      "Turing machines and the Church-Turing thesis",
      "Decidability vs undecidability and the Halting Problem",
      "Chomsky hierarchy with proofs",
      "Complexity classes P, NP, NP-Complete, NP-Hard",
    ],
    features: [
      "40+ concept videos with formal proofs",
      "Interactive automata simulator",
      "25 GATE-level problems with detailed proofs",
      "Pumping Lemma cheat sheets",
      "Certificate of completion",
    ],
    curriculum: [
      {
        moduleTitle: "Regular Languages & Automata",
        lessons: [
          { title: "Introduction to Formal Languages", type: "video", duration: "15 min" },
          { title: "DFA: Definition, Design & Examples", type: "video", duration: "28 min" },
          { title: "NFA & ε-NFA", type: "video", duration: "22 min" },
          { title: "NFA to DFA Subset Construction", type: "video", duration: "25 min" },
          { title: "Regular Expressions & Kleene's Theorem", type: "video", duration: "28 min" },
          { title: "Pumping Lemma for Regular Languages", type: "video", duration: "30 min" },
          { title: "Regular Languages Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Context-Free Languages",
        lessons: [
          { title: "Context-Free Grammars (CFGs)", type: "video", duration: "20 min" },
          { title: "Pushdown Automata (PDA)", type: "video", duration: "28 min" },
          { title: "CFG to PDA Conversion", type: "video", duration: "22 min" },
          { title: "Pumping Lemma for CFLs", type: "video", duration: "25 min" },
          { title: "Chomsky Normal Form (CNF) & CFL Closure", type: "video", duration: "22 min" },
          { title: "CFL Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Turing Machines & Decidability",
        lessons: [
          { title: "Turing Machine Model", type: "video", duration: "22 min" },
          { title: "Variants: Multi-tape, Non-deterministic TM", type: "video", duration: "18 min" },
          { title: "Church-Turing Thesis", type: "video", duration: "15 min" },
          { title: "Decidable vs Recognizable Languages", type: "video", duration: "22 min" },
          { title: "The Halting Problem & Reductions", type: "video", duration: "30 min" },
          { title: "Decidability Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Complexity Theory",
        lessons: [
          { title: "Time & Space Complexity Classes", type: "video", duration: "20 min" },
          { title: "P vs NP Problem", type: "video", duration: "22 min" },
          { title: "NP-Completeness & Reductions", type: "video", duration: "28 min" },
          { title: "Classic NP-Complete Problems (SAT, Clique, Vertex Cover)", type: "video", duration: "25 min" },
          { title: "TOC Final Assessment", type: "quiz" },
        ],
      },
    ],
    faqs: [
      {
        question: "Is this course very math-heavy?",
        answer:
          "It is proof-based, but we break every proof into intuitive steps before formalization. Anyone with basic discrete math background can follow.",
      },
      {
        question: "Is TOC important for placements?",
        answer:
          "TOC is a core GATE topic. For placements, it sharpens your problem-solving rigor and is occasionally tested in top-tier product companies.",
      },
    ],
    isComingSoon: false,
  },

  // ─────────────────────────────────────────
  // 7. Distributed Systems
  // ─────────────────────────────────────────
  {
    id: "distributed",
    title: "Distributed Systems",
    subtitle: "Build systems that scale across machines and datacenters",
    description:
      "CAP theorem, consensus algorithms, replication, fault tolerance, and distributed transactions. Learn how Kafka, Cassandra, Zookeeper, and MapReduce solve real scalability problems.",
    category: "Systems",
    level: "Advanced",
    duration: "24 Hours",
    thumbnail: "from-[#0fd850] to-[#f9f047]",
    instructor: {
      name: "Dr. Rohan Das",
      experience: "9 years in distributed systems at FAANG-scale",
    },
    highlights: [
      "CAP theorem and its practical trade-offs",
      "Replication: primary-backup, multi-master, quorum",
      "Consensus: Paxos and Raft explained intuitively",
      "Distributed transactions and two-phase commit",
      "Consistent hashing and partitioning strategies",
      "Case studies: Kafka, Cassandra, Google Spanner",
    ],
    features: [
      "50+ videos with system diagrams",
      "Paper walkthrough sessions (Raft, MapReduce, GFS)",
      "Design exercises with failure injection scenarios",
      "System design integration module",
      "Certificate of completion",
    ],
    curriculum: [
      {
        moduleTitle: "Foundations",
        lessons: [
          { title: "Why Distributed Systems?", type: "video", duration: "15 min" },
          { title: "Clocks: Lamport & Vector Clocks", type: "video", duration: "28 min" },
          { title: "Consistency Models", type: "video", duration: "25 min" },
          { title: "CAP Theorem Deep Dive", type: "video", duration: "30 min" },
          { title: "Foundations Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Replication & Consistency",
        lessons: [
          { title: "Primary-Backup Replication", type: "video", duration: "22 min" },
          { title: "Multi-Master Replication & Conflict Resolution", type: "video", duration: "25 min" },
          { title: "Quorum-Based Reads & Writes", type: "video", duration: "20 min" },
          { title: "Eventual Consistency & CRDT", type: "video", duration: "22 min" },
          { title: "Replication Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Consensus & Fault Tolerance",
        lessons: [
          { title: "The Byzantine Generals Problem", type: "video", duration: "18 min" },
          { title: "Paxos: Intuition & Formal Steps", type: "video", duration: "35 min" },
          { title: "Raft Consensus Algorithm", type: "video", duration: "40 min" },
          { title: "Leader Election Patterns", type: "video", duration: "20 min" },
          { title: "Consensus Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Partitioning, Transactions & Real Systems",
        lessons: [
          { title: "Consistent Hashing", type: "video", duration: "25 min" },
          { title: "Distributed Transactions & 2PC", type: "video", duration: "28 min" },
          { title: "Saga Pattern", type: "video", duration: "18 min" },
          { title: "Kafka, Cassandra & Zookeeper Internals", type: "video", duration: "45 min" },
          { title: "MapReduce & Google File System", type: "text" },
          { title: "Distributed Systems Final Assessment", type: "quiz" },
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to know system design before this course?",
        answer:
          "Basic distributed concepts help, but we cover everything from the ground up. The System Design course pairs well with this one.",
      },
      {
        question: "Is this useful for cloud engineering roles?",
        answer:
          "Yes — cloud platforms like AWS, GCP, and Azure are built on the exact concepts covered here.",
      },
    ],
    isComingSoon: false,
  },

  // ─────────────────────────────────────────
  // 8. Software Engineering
  // ─────────────────────────────────────────
  {
    id: "se",
    title: "Software Engineering",
    subtitle: "Build reliable software at team and enterprise scale",
    description:
      "Software lifecycle models, requirements engineering, design patterns, testing strategies, and project management. The engineering rigor behind professional software development.",
    category: "Engineering",
    level: "Beginner",
    duration: "16 Hours",
    thumbnail: "from-[#f6d365] to-[#fda085]",
    instructor: {
      name: "Prof. Deepa Nair",
      experience: "13 years in software engineering and agile coaching",
    },
    highlights: [
      "SDLC models: Waterfall, Spiral, Agile, DevOps",
      "Requirements engineering and use case modeling",
      "UML diagrams: class, sequence, activity, use-case",
      "Design patterns: Creational, Structural, Behavioral",
      "Software testing: unit, integration, system, regression",
      "Software metrics: McCabe complexity, Halstead, COCOMO",
    ],
    features: [
      "35+ concept videos",
      "Real-world case studies from product failures",
      "Design pattern coding exercises",
      "Agile simulation project",
      "Certificate of completion",
    ],
    curriculum: [
      {
        moduleTitle: "SDLC & Process Models",
        lessons: [
          { title: "Software Engineering Overview", type: "video", duration: "15 min" },
          { title: "Waterfall, V-Model, Spiral", type: "video", duration: "22 min" },
          { title: "Agile Manifesto & Scrum Framework", type: "video", duration: "20 min" },
          { title: "Kanban & Extreme Programming (XP)", type: "video", duration: "18 min" },
          { title: "SDLC Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Requirements & Design",
        lessons: [
          { title: "Functional vs Non-Functional Requirements", type: "video", duration: "18 min" },
          { title: "Use Case Diagrams & User Stories", type: "video", duration: "22 min" },
          { title: "UML: Class, Sequence & Activity Diagrams", type: "video", duration: "30 min" },
          { title: "Object-Oriented Design Principles (SOLID)", type: "video", duration: "25 min" },
          { title: "Requirements Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Design Patterns",
        lessons: [
          { title: "Creational Patterns: Singleton, Factory, Builder", type: "video", duration: "30 min" },
          { title: "Structural Patterns: Adapter, Decorator, Proxy", type: "video", duration: "28 min" },
          { title: "Behavioral Patterns: Observer, Strategy, Command", type: "video", duration: "28 min" },
          { title: "Design Patterns Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Testing & Metrics",
        lessons: [
          { title: "Testing Levels and Strategies", type: "video", duration: "22 min" },
          { title: "Black Box vs White Box Testing", type: "video", duration: "18 min" },
          { title: "Software Metrics & COCOMO Model", type: "video", duration: "22 min" },
          { title: "SE Final Assessment", type: "quiz" },
        ],
      },
    ],
    faqs: [
      {
        question: "Is this course theoretical or practical?",
        answer:
          "Both — we cover GATE-aligned theory and practical exercises including design patterns in code and an agile simulation project.",
      },
      {
        question: "Is this relevant for non-GATE students?",
        answer:
          "Absolutely. Software engineering principles are essential for any professional developer working in a team environment.",
      },
    ],
    isComingSoon: false,
  },

  // ─────────────────────────────────────────
  // 9. Machine Learning Basics
  // ─────────────────────────────────────────
  {
    id: "ml",
    title: "Machine Learning Basics",
    subtitle: "From math foundations to building real models",
    description:
      "Supervised, unsupervised, and reinforcement learning explained with mathematical rigor and hands-on Python. Build regression, classification, clustering, and neural network models from scratch.",
    category: "AI & ML",
    level: "Intermediate",
    duration: "30 Hours",
    thumbnail: "from-[#667eea] to-[#764ba2]",
    instructor: {
      name: "Dr. Aisha Kapoor",
      experience: "7 years in ML research and applied AI",
    },
    highlights: [
      "Linear and logistic regression with gradient descent",
      "Decision trees, random forests, and boosting methods",
      "SVM with kernel trick explained geometrically",
      "Unsupervised: k-means, hierarchical clustering, PCA",
      "Neural network fundamentals and backpropagation",
      "Model evaluation: bias-variance trade-off, cross-validation",
    ],
    features: [
      "70+ concept videos",
      "Python notebooks for every algorithm",
      "Kaggle-style mini-projects",
      "Math prerequisite refresher included",
      "Certificate of completion",
    ],
    curriculum: [
      {
        moduleTitle: "Math Foundations",
        lessons: [
          { title: "Linear Algebra for ML (Vectors, Matrices)", type: "video", duration: "35 min" },
          { title: "Probability & Statistics Refresher", type: "video", duration: "30 min" },
          { title: "Calculus: Gradients & Chain Rule", type: "video", duration: "28 min" },
          { title: "Math Foundations Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Supervised Learning",
        lessons: [
          { title: "Linear Regression & Cost Function", type: "video", duration: "28 min" },
          { title: "Gradient Descent Variants", type: "video", duration: "22 min" },
          { title: "Logistic Regression & Decision Boundary", type: "video", duration: "25 min" },
          { title: "Decision Trees & Information Gain", type: "video", duration: "28 min" },
          { title: "Random Forest & Gradient Boosting (XGBoost)", type: "video", duration: "35 min" },
          { title: "Support Vector Machines", type: "video", duration: "30 min" },
          { title: "Supervised Learning Practice", type: "problem" },
        ],
      },
      {
        moduleTitle: "Model Evaluation & Regularization",
        lessons: [
          { title: "Train/Val/Test Split & Cross-Validation", type: "video", duration: "20 min" },
          { title: "Bias-Variance Trade-off", type: "video", duration: "18 min" },
          { title: "Regularization: Ridge & Lasso", type: "video", duration: "22 min" },
          { title: "Evaluation Metrics: Accuracy, F1, AUC-ROC", type: "video", duration: "25 min" },
          { title: "Evaluation Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Unsupervised Learning",
        lessons: [
          { title: "k-Means Clustering", type: "video", duration: "22 min" },
          { title: "Hierarchical Clustering & Dendrograms", type: "video", duration: "18 min" },
          { title: "Principal Component Analysis (PCA)", type: "video", duration: "28 min" },
          { title: "Unsupervised Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Neural Networks",
        lessons: [
          { title: "Perceptron & Activation Functions", type: "video", duration: "20 min" },
          { title: "Feedforward Neural Networks", type: "video", duration: "28 min" },
          { title: "Backpropagation Derivation", type: "video", duration: "35 min" },
          { title: "Intro to CNNs and RNNs", type: "video", duration: "30 min" },
          { title: "ML Final Assessment", type: "quiz" },
        ],
      },
    ],
    faqs: [
      {
        question: "What programming language is used?",
        answer:
          "Python with NumPy, Pandas, Scikit-learn, and PyTorch. A Python basics refresher is included.",
      },
      {
        question: "Do I need advanced math?",
        answer:
          "High-school level calculus and probability is sufficient. We include a math foundations module at the beginning.",
      },
    ],
    isComingSoon: false,
  },

  // ─────────────────────────────────────────
  // 10. System Design
  // ─────────────────────────────────────────
  {
    id: "system-design",
    title: "System Design",
    subtitle: "Design scalable systems like a senior engineer",
    description:
      "Learn to architect large-scale systems from scratch. URL shorteners to real-time chat, ride-sharing to streaming platforms — the patterns, trade-offs, and decisions that senior engineers face.",
    category: "Systems",
    level: "Advanced",
    duration: "32 Hours",
    thumbnail: "from-[#FF6B6B] to-[#FFE66D]",
    instructor: {
      name: "Karthik Iyer",
      experience: "Senior Staff Engineer, 16 years at scale",
    },
    highlights: [
      "Horizontal vs vertical scaling trade-offs",
      "Load balancing: strategies and algorithms",
      "Caching layers: Redis, CDN, write-through vs write-back",
      "Database choices: SQL vs NoSQL, sharding, replication",
      "Message queues: Kafka, RabbitMQ use cases",
      "15 real system design case studies with full breakdowns",
    ],
    features: [
      "80+ concept videos",
      "Live mock design interviews (recorded)",
      "15 full system design case studies",
      "Architecture review of real open-source systems",
      "Certificate of completion",
    ],
    curriculum: [
      {
        moduleTitle: "Foundations of Scale",
        lessons: [
          { title: "What Happens When 1M Users Hit Your Server?", type: "video", duration: "20 min" },
          { title: "Horizontal vs Vertical Scaling", type: "video", duration: "18 min" },
          { title: "Load Balancers: Round Robin, Least Connections, IP Hash", type: "video", duration: "25 min" },
          { title: "Stateless vs Stateful Architecture", type: "video", duration: "20 min" },
          { title: "Scaling Foundations Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Storage & Databases",
        lessons: [
          { title: "SQL vs NoSQL — When to Use Which?", type: "video", duration: "22 min" },
          { title: "Database Replication & Sharding", type: "video", duration: "28 min" },
          { title: "Consistent Hashing for DB Partitioning", type: "video", duration: "22 min" },
          { title: "Indexing Strategies at Scale", type: "video", duration: "20 min" },
          { title: "Object Storage: S3 & Blob Stores", type: "video", duration: "15 min" },
          { title: "Storage Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Caching & CDNs",
        lessons: [
          { title: "Caching Strategies: Read-Through, Write-Through, Write-Back", type: "video", duration: "25 min" },
          { title: "Redis Deep-Dive", type: "video", duration: "28 min" },
          { title: "CDN Architecture & Cache Invalidation", type: "video", duration: "22 min" },
          { title: "Caching Quiz", type: "quiz" },
        ],
      },
      {
        moduleTitle: "Async Processing & Real-Time",
        lessons: [
          { title: "Message Queues: Kafka vs RabbitMQ", type: "video", duration: "28 min" },
          { title: "Event-Driven Architecture", type: "video", duration: "20 min" },
          { title: "WebSockets & Server-Sent Events", type: "video", duration: "18 min" },
          { title: "Async Processing Practice Problems", type: "problem" },
        ],
      },
      {
        moduleTitle: "Case Studies",
        lessons: [
          { title: "Design URL Shortener (TinyURL)", type: "video", duration: "35 min" },
          { title: "Design Twitter/X Feed", type: "video", duration: "45 min" },
          { title: "Design Uber Ride Matching", type: "video", duration: "40 min" },
          { title: "Design Netflix Streaming", type: "video", duration: "45 min" },
          { title: "Design WhatsApp Messaging", type: "video", duration: "40 min" },
          { title: "System Design Final Assessment", type: "quiz" },
        ],
      },
    ],
    faqs: [
      {
        question: "Is system design only for senior engineers?",
        answer:
          "While it's commonly asked for SDE-2 and above, even SDE-1 candidates benefit greatly from understanding scalability concepts.",
      },
      {
        question: "How does this differ from the Distributed Systems course?",
        answer:
          "System Design focuses on architectural decisions and trade-offs. Distributed Systems goes deeper into the theoretical underpinnings (consensus, CAP, etc.). They complement each other perfectly.",
      },
    ],
    isComingSoon: false,
  },

  // ─────────────────────────────────────────
  // 11. Coming Soon placeholder
  // ─────────────────────────────────────────
  {
    id: "coming-soon",
    title: "More Courses Coming Soon",
    subtitle: "Data Structures, Algorithms, Competitive Programming & more",
    description:
      "We're working hard on new tracks. Stay tuned for deep dives into advanced data structures, competitive programming, interview prep, and specialized electives.",
    category: "Coming Soon",
    level: "All Levels",
    duration: "—",
    thumbnail: "from-[#bdc3c7] to-[#2c3e50]",
    instructor: { name: "VantEdge Team", experience: "" },
    highlights: [],
    features: [],
    curriculum: [],
    faqs: [],
    isComingSoon: true,
  },
];
