/**
 * aiContentPool.js
 * A robust collection of high-quality exam questions for various CS subjects.
 * Used to simulate realistic AI generation based on extracted syllabus topics.
 */

export const aiContentPool = {
    // THEORY OF COMPUTATION (TOC)
    TOC: {
        units: [
            {
                id: "toc_u1",
                name: "Finite Automata",
                keywords: ["dfa", "nfa", "equivalence", "finite automata", "transitions"],
                questions: [
                    { text: "Design a DFA that accepts strings over {0,1} that end with '011'.", marks: 8, type: "long" },
                    { text: "Explain the process of converting an NFA with ε-moves to an equivalent DFA with a detailed example.", marks: 10, type: "long" },
                    { text: "Differentiate between Deterministic and Non-deterministic Finite Automata. Is every NFA a DFA?", marks: 5, type: "short" },
                    { text: "Minimize the following DFA using the table-filling algorithm (Myhill-Nerode theorem).", marks: 12, type: "long" },
                    { text: "Describe the formal definition of a Finite Automaton. What is a configuration?", marks: 4, type: "short" }
                ]
            },
            {
                id: "toc_u2",
                name: "Regular Languages & Grammars",
                keywords: ["regular expression", "pumping lemma", "closure properties", "grammars", "regular set"],
                questions: [
                    { text: "State and prove the Pumping Lemma for Regular Languages. Use it to show that L = {0^n 1^n | n >= 0} is not regular.", marks: 10, type: "long" },
                    { text: "Construct a Regular Expression for the language accepting all strings over {a, b} that do not contain the substring 'aa'.", marks: 8, type: "long" },
                    { text: "Explain the closure properties of regular languages under Union, Intersection, and Kleene Star.", marks: 5, type: "short" },
                    { text: "Convert the following Regular Expression to an NFA using Thompson's construction: (a+b)*ab.", marks: 7, type: "long" },
                    { text: "Define Arden's Theorem and explain its application in finding regular expressions from transition diagrams.", marks: 6, type: "short" }
                ]
            },
            {
                id: "toc_u3",
                name: "Context-Free Languages",
                keywords: ["cfg", "pda", "ambiguity", "normal forms", "pushdown automata"],
                questions: [
                    { text: "Design a Pushdown Automata (PDA) for the language L = {a^n b^2n | n >= 1}. Demonstrate with an example string.", marks: 12, type: "long" },
                    { text: "Convert the following CFG to Chomsky Normal Form (CNF): S -> aSb | ab.", marks: 10, type: "long" },
                    { text: "What is an ambiguous grammar? Show that the grammar S -> S+S | S*S | a is ambiguous.", marks: 8, type: "long" },
                    { text: "Explain the equivalence between PDA and Context-Free Grammars.", marks: 5, type: "short" },
                    { text: "Define Griebach Normal Form (GNF). What are the advantages of GNF over CNF?", marks: 6, type: "short" }
                ]
            },
            {
                id: "toc_u4",
                name: "Turing Machines",
                keywords: ["turing machine", "halting problem", "computability", "church-turing thesis"],
                questions: [
                    { text: "Design a Turing Machine that accepts the language L = {a^n b^n c^n | n >= 1}.", marks: 15, type: "long" },
                    { text: "Explain the different types of Turing Machines: Multi-tape, Non-deterministic, and Universal Turing Machines.", marks: 8, type: "long" },
                    { text: "State and explain the Church-Turing Thesis. Why is it called a 'thesis' and not a 'theorem'?", marks: 6, type: "short" },
                    { text: "Design a Turing Machine to compute the successor of a binary number.", marks: 10, type: "long" },
                    { text: "What is the Halting Problem? Prove that the Halting Problem is undecidable.", marks: 12, type: "long" }
                ]
            },
            {
                id: "toc_u5",
                name: "Undecidability & Complexity",
                keywords: ["undecidability", "p vs np", "recursively enumerable", "post correspondence", "complexity"],
                questions: [
                    { text: "Explain Recursively Enumerable (RE) and Recursive languages. Show the relationship using a Venn diagram.", marks: 8, type: "long" },
                    { text: "What is Post's Correspondence Problem (PCP)? Explain the undecidability of PCP.", marks: 10, type: "long" },
                    { text: "Discuss the classes P, NP, NP-Complete, and NP-Hard with suitable examples for each.", marks: 10, type: "long" },
                    { text: "Prove that the language L = {<M, w> | M is a TM and M accepts w} is undecidable.", marks: 12, type: "long" },
                    { text: "What is a reduction? Explain how mapping reduction is used to prove undecidability.", marks: 6, type: "short" }
                ]
            }
        ]
    },

    // DATABASE MANAGEMENT SYSTEMS (DBMS)
    DBMS: {
        units: [
            {
                id: "dbms_u1",
                name: "Introduction & ER Model",
                keywords: ["er diagram", "entities", "attributes", "dbms architecture", "instances"],
                questions: [
                    { text: "Explain the three-level architecture of DBMS and discuss the concept of data independence.", marks: 10, type: "long" },
                    { text: "Draw an ER diagram for a Hospital Management System, clearly showing all entities, relationships, and constraints.", marks: 15, type: "long" },
                    { text: "Differentiate between a strong entity set and a weak entity set with an example.", marks: 5, type: "short" },
                    { text: "Describe various types of attributes in an ER model with examples.", marks: 6, type: "short" },
                    { text: "What are the roles and responsibilities of a Database Administrator (DBA)?", marks: 5, type: "short" }
                ]
            },
            {
                id: "dbms_u2",
                name: "Relational Model & SQL",
                keywords: ["sql", "joins", "relational algebra", "ddl", "dml", "constraints"],
                questions: [
                    { text: "Explain the following relational algebra operations with examples: Select, Project, Join, and Division.", marks: 12, type: "long" },
                    { text: "Given the schema Employees(id, name, dept, salary), write SQL queries to find the employee with second highest salary in each department.", marks: 10, type: "long" },
                    { text: "Explain the different types of Joins in SQL (Inner, Left, Right, Full) with examples.", marks: 8, type: "long" },
                    { text: "What are integrity constraints? Explain Primary Key, Foreign Key, and Unique constraints.", marks: 7, type: "short" },
                    { text: "Discuss the difference between WHERE and HAVING clauses in SQL with examples.", marks: 5, type: "short" }
                ]
            },
            {
                id: "dbms_u3",
                name: "Normalization",
                keywords: ["normalization", "functional dependency", "1nf", "2nf", "3nf", "bcnf", "anomalies"],
                questions: [
                    { text: "Define Functional Dependency. Explain 1NF, 2NF, and 3NF with suitable examples.", marks: 15, type: "long" },
                    { text: "What is BCNF? How does it differ from 3NF? Provide a scenario where 3NF is satisfied but BCNF is not.", marks: 10, type: "long" },
                    { text: "Discuss the update, insertion, and deletion anomalies that occur if a database is not normalized.", marks: 8, type: "long" },
                    { text: "Define Lossless-Join decomposition and Dependency Preservation. Why are they important?", marks: 7, type: "short" },
                    { text: "What is multi-valued dependency and 4NF? Explain with an example.", marks: 6, type: "short" }
                ]
            },
            {
                id: "dbms_u4",
                name: "Transactions & Concurrency",
                keywords: ["transaction", "acid properties", "concurrency control", "deadlock", "serializability"],
                questions: [
                    { text: "Explain the ACID properties of a transaction with examples for each.", marks: 10, type: "long" },
                    { text: "Discuss the Two-Phase Locking (2PL) protocol and explain how it ensures serializability.", marks: 12, type: "long" },
                    { text: "What is a deadlock? Explain deadlock prevention and detection techniques in DBMS.", marks: 10, type: "long" },
                    { text: "Describe the different states of a transaction with a state transition diagram.", marks: 6, type: "short" },
                    { text: "What is a schedule? Differentiate between conflict serializability and view serializability.", marks: 8, type: "long" }
                ]
            },
            {
                id: "dbms_u5",
                name: "Recovery & Indexing",
                keywords: ["recovery", "indexing", "b+ trees", "hashing", "log based recovery"],
                questions: [
                    { text: "Explain the B+ Tree index structure. Why is it preferred over B-Trees for database indexing?", marks: 12, type: "long" },
                    { text: "Discuss Log-Based Recovery techniques (Deferred Update vs Immediate Update).", marks: 10, type: "long" },
                    { text: "What is hashing? Compare static hashing with dynamic hashing.", marks: 8, type: "long" },
                    { text: "Explain the concept of Checkpoints in database recovery.", marks: 5, type: "short" },
                    { text: "Differentiate between clustered and non-clustered indexing.", marks: 6, type: "short" }
                ]
            }
        ]
    },

    // DESIGN AND ANALYSIS OF ALGORITHMS (DAA)
    DAA: {
        units: [
            {
                id: "daa_u1",
                name: "Complexity Analysis",
                keywords: ["asymptotic notation", "time complexity", "recurrence", "master theorem"],
                questions: [
                    { text: "Explain Big-O, Omega, and Theta notations with their mathematical definitions.", marks: 8, type: "long" },
                    { text: "State and solve the recurrence T(n) = 2T(n/2) + n using the Master Theorem.", marks: 7, type: "short" },
                    { text: "What is space-time tradeoff? Explain with an example.", marks: 5, type: "short" },
                    { text: "Analyze the time complexity of Quick Sort in the best, average, and worst cases.", marks: 10, type: "long" },
                    { text: "Compare the iterative and recursive approaches for computing Fibonacci numbers.", marks: 6, type: "short" }
                ]
            },
            {
                id: "daa_u2",
                name: "Divide & Conquer",
                keywords: ["divide and conquer", "merge sort", "quick sort", "binary search"],
                questions: [
                    { text: "Explain the Divide and Conquer strategy. Write an algorithm for Merge Sort and analyze its complexity.", marks: 12, type: "long" },
                    { text: "How does Quick Sort work? Explain the role of the partitioning algorithm.", marks: 10, type: "long" },
                    { text: "Apply Binary Search to find an element in a sorted array and discuss its worst-case complexity.", marks: 6, type: "short" },
                    { text: "Explain Strassen's matrix multiplication and how it achieves better complexity than the naive approach.", marks: 10, type: "long" },
                    { text: "Design a divide and conquer algorithm to find the maximum and minimum elements in an array.", marks: 8, type: "long" }
                ]
            },
            {
                id: "daa_u3",
                name: "Greedy Algorithms",
                keywords: ["greedy", "huffman coding", "mst", "kruskal", "prim", "dijkstra"],
                questions: [
                    { text: "Apply Kruskal's algorithm to find the Minimum Spanning Tree (MST) of a given weighted graph.", marks: 12, type: "long" },
                    { text: "Explain Huffman Coding for data compression. Build a Huffman tree for a given set of character frequencies.", marks: 10, type: "long" },
                    { text: "What is the Fractional Knapsack problem? Solve it using the greedy approach.", marks: 8, type: "long" },
                    { text: "State the applications of Dijkstra's algorithm. Does it work with negative edge weights? Justify.", marks: 7, type: "short" },
                    { text: "Describe Prim's algorithm for MST and compare its efficiency with Kruskal's algorithm.", marks: 8, type: "long" }
                ]
            },
            {
                id: "daa_u4",
                name: "Dynamic Programming",
                keywords: ["dynamic programming", "0/1 knapsack", "lcs", "matrix chain", "floyd warshall"],
                questions: [
                    { text: "Explain the 0/1 Knapsack problem and solve it using Dynamic Programming.", marks: 15, type: "long" },
                    { text: "Find the Longest Common Subsequence (LCS) for strings X = 'ABCBDAB' and Y = 'BDCABA'.", marks: 12, type: "long" },
                    { text: "Discuss the Matrix Chain Multiplication problem and find the optimal parenthesization.", marks: 10, type: "long" },
                    { text: "Explain the Floyd-Warshall algorithm for All-Pairs Shortest Path.", marks: 10, type: "long" },
                    { text: "Differentiate between Greedy and Dynamic Programming approaches with examples.", marks: 6, type: "short" }
                ]
            },
            {
                id: "daa_u5",
                name: "Backtracking & Branch and Bound",
                keywords: ["backtracking", "8 queens", "graph coloring", "hamiltonian cycle", "branch and bound"],
                questions: [
                    { text: "Explain the N-Queens problem and solve it using backtracking for n=4.", marks: 12, type: "long" },
                    { text: "Discuss the Graph Coloring problem. How can it be solved using backtracking?", marks: 10, type: "long" },
                    { text: "What is the Hamiltonian Cycle problem? Provide a backtracking solution.", marks: 10, type: "long" },
                    { text: "Explain the Branch and Bound technique with an example of the Traveling Salesperson Problem (TSP).", marks: 12, type: "long" },
                    { text: "Compare Backtracking and Branch and Bound strategies.", marks: 6, type: "short" }
                ]
            }
        ]
    },

    // SOFTWARE ENGINEERING (SE)
    SE: {
        units: [
            {
                id: "se_u1",
                name: "Software Process Models",
                keywords: ["waterfall", "spiral", "agile", "sdlc", "v-model"],
                questions: [
                    { text: "Compare the Waterfall and Spiral models of software development. In which situation is each model preferred?", marks: 10, type: "long" },
                    { text: "Explain the core values and principles of Agile software development.", marks: 8, type: "long" },
                    { text: "What is a prototype? Differentiate between evolutionary and throw-away prototyping.", marks: 6, type: "short" },
                    { text: "Describe the various phases of the Software Development Life Cycle (SDLC).", marks: 10, type: "long" },
                    { text: "What is the V-model? How does it differ from the traditional waterfall model?", marks: 7, type: "short" }
                ]
            },
            {
                id: "se_u2",
                name: "Requirement Engineering",
                keywords: ["srs", "functional requirements", "feasibility", "elicitation"],
                questions: [
                    { text: "What are the characteristics of a good Software Requirement Specification (SRS) document?", marks: 8, type: "long" },
                    { text: "Differentiate between functional and non-functional requirements with three examples each.", marks: 6, type: "short" },
                    { text: "Explain the different activities involved in the Requirement Engineering process.", marks: 10, type: "long" },
                    { text: "What is a feasibility study? Explain its importance in the software procurement process.", marks: 5, type: "short" },
                    { text: "Describe various requirement elicitation techniques used in software projects.", marks: 8, type: "long" }
                ]
            },
            {
                id: "se_u3",
                name: "Software Design & Architecture",
                keywords: ["coupling", "cohesion", "dfd", "uml", "architectural design"],
                questions: [
                    { text: "Define Cohesion and Coupling. Why should a system have high cohesion and low coupling?", marks: 10, type: "long" },
                    { text: "Draw a Level-1 Data Flow Diagram (DFD) for an Online Library Management System.", marks: 12, type: "long" },
                    { text: "Explain various architectural styles in software design: Layered, Data-flow, and Call-and-return.", marks: 10, type: "long" },
                    { text: "What is UML? Explain the purpose of Use Case and Class diagrams.", marks: 7, type: "short" },
                    { text: "Describe the principles of good User Interface (UI) design.", marks: 6, type: "short" }
                ]
            },
            {
                id: "se_u4",
                name: "Software Testing",
                keywords: ["white box", "black box", "unit testing", "verification", "validation"],
                questions: [
                    { text: "Differentiate between Black-box testing and White-box testing techniques.", marks: 10, type: "long" },
                    { text: "Explain the various levels of testing: Unit, Integration, System, and Acceptance testing.", marks: 12, type: "long" },
                    { text: "What is the difference between Verification and Validation? Explain with an example.", marks: 6, type: "short" },
                    { text: "Describe Alpha testing and Beta testing. Who performs these tests?", marks: 5, type: "short" },
                    { text: "What is regression testing? Why is it crucial during the maintenance phase?", marks: 7, type: "short" }
                ]
            },
            {
                id: "se_u5",
                name: "Quality & Management",
                keywords: ["iso 9000", "cmm", "risk management", "cocomo", "maintenance"],
                questions: [
                    { text: "Explain the SEI Capability Maturity Model (CMM) and its five levels.", marks: 12, type: "long" },
                    { text: "Describe the COCOMO model for software cost estimation.", marks: 10, type: "long" },
                    { text: "What is software maintenance? Explain different types of maintenance: Corrective, Adaptive, and Perfective.", marks: 8, type: "long" },
                    { text: "Discuss the risk management process in software projects.", marks: 7, type: "short" },
                    { text: "Define Software Quality Assurance (SQA). What are its primary goals?", marks: 5, type: "short" }
                ]
            }
        ]
    },

    // COMPUTER ORGANIZATION & ARCHITECTURE (COA)
    COA: {
        units: [
            {
                id: "coa_u1",
                name: "Instruction Set & Operations",
                keywords: ["addressing modes", "instruction sets", "alu", "risc", "cisc"],
                questions: [
                    { text: "Explain various addressing modes with suitable examples for each.", marks: 10, type: "long" },
                    { text: "Compare RISC and CISC architectures in detail.", marks: 8, type: "long" },
                    { text: "Describe the instruction cycle with a neat flowchart.", marks: 7, type: "short" },
                    { text: "Draw and explain the block diagram of a basic computer system.", marks: 10, type: "long" },
                    { text: "What is register transfer language? Explain with an example of a micro-operation.", marks: 5, type: "short" }
                ]
            },
            {
                id: "coa_u2",
                name: "Central Processing Unit",
                keywords: ["control unit", "hardwired", "microprogrammed", "stack organization"],
                questions: [
                    { text: "Differentiate between hardwired and microprogrammed control units.", marks: 10, type: "long" },
                    { text: "Explain the organization of a stack-based CPU. What are its advantages?", marks: 8, type: "long" },
                    { text: "Describe the general register organization of a CPU.", marks: 7, type: "short" },
                    { text: "What is a program interrupt? Explain the sequence of operations during an interrupt.", marks: 10, type: "long" },
                    { text: "Explain the concept of pipelining and its performance benefits.", marks: 12, type: "long" }
                ]
            },
            {
                id: "coa_u3",
                name: "Computer Arithmetic",
                keywords: ["booth algorithm", "floating point", "arithmetic", "binary multiplier"],
                questions: [
                    { text: "Explain Booth's multiplication algorithm with a numerical example.", marks: 12, type: "long" },
                    { text: "Describe the representation of floating-point numbers according to IEEE 754 standard.", marks: 10, type: "long" },
                    { text: "Explain the hardware implementation of binary addition and subtraction.", marks: 8, type: "long" },
                    { text: "Describe how division is performed using the non-restoring algorithm.", marks: 10, type: "long" },
                    { text: "What is an overflow condition in binary arithmetic? How is it detected?", marks: 5, type: "short" }
                ]
            },
            {
                id: "coa_u4",
                name: "Memory Organization",
                keywords: ["cache memory", "virtual memory", "mapping", "ram", "rom"],
                questions: [
                    { text: "Explain different cache mapping techniques: Direct, Associative, and Set-Associative mapping.", marks: 12, type: "long" },
                    { text: "Describe the memory hierarchy and its significance in computer performance.", marks: 8, type: "long" },
                    { text: "What is virtual memory? Explain the mapping from logical address to physical address.", marks: 10, type: "long" },
                    { text: "Explain the difference between Static RAM (SRAM) and Dynamic RAM (DRAM).", marks: 6, type: "short" },
                    { text: "What is associative memory? Explain its structure and utility.", marks: 7, type: "short" }
                ]
            },
            {
                id: "coa_u5",
                name: "I/O Organization",
                keywords: ["dma", "interrupt driven", "programmed io", "iop", "bus"],
                questions: [
                    { text: "Explain the DMA (Direct Memory Access) data transfer technique in detail.", marks: 10, type: "long" },
                    { text: "Differentiate between programmed I/O and interrupt-driven I/O.", marks: 8, type: "long" },
                    { text: "What is an Input-Output Processor (IOP)? Explain its role in a computer system.", marks: 10, type: "long" },
                    { text: "Explain the concept of priority interrupts and their servicing methods.", marks: 7, type: "short" },
                    { text: "Describe the standard bus architecture for I/O interfacing.", marks: 6, type: "short" }
                ]
            }
        ]
    },

    // COMPILER DESIGN (CD)
    CD: {
        units: [
            {
                id: "cd_u1",
                name: "Lexical Analysis",
                keywords: ["phases", "lexemes", "tokens", "dfa", "lex", "front end"],
                questions: [
                    { text: "Explain the various phases of a compiler with a neat block diagram.", marks: 12, type: "long" },
                    { text: "Describe the role of the Lexical Analyzer. What is a token, lexeme, and pattern?", marks: 8, type: "long" },
                    { text: "Convert the following Regular Expression for identifier tokens into a DFA.", marks: 10, type: "long" },
                    { text: "Explain the concept of input buffering in lexical analysis.", marks: 6, type: "short" },
                    { text: "Differentiate between a Compiler and an Interpreter.", marks: 5, type: "short" }
                ]
            },
            {
                id: "cd_u2",
                name: "Syntax Analysis (Parsing)",
                keywords: ["parsing", "ll(1)", "lr", "cfg", "ambiguity", "recursion"],
                questions: [
                    { text: "What is an ambiguous grammar? Show that S -> S+S | S*S | id is ambiguous.", marks: 10, type: "long" },
                    { text: "Construct an LL(1) parsing table for a given grammar. State the conditions for LL(1).", marks: 15, type: "long" },
                    { text: "Explain the different types of LR parsers: SLR, CLR, and LALR.", marks: 12, type: "long" },
                    { text: "What is left recursion? Explain the procedure to eliminate it.", marks: 7, type: "short" },
                    { text: "Describe the shift-reduce parsing mechanism with an example.", marks: 8, type: "long" }
                ]
            },
            {
                id: "cd_u3",
                name: "Semantic Analysis & SDT",
                keywords: ["sdt", "parse tree", "type checking", "inheritance", "attributes"],
                questions: [
                    { text: "What is Syntax Directed Translation (SDT)? Explain S-attributed and L-attributed definitions.", marks: 10, type: "long" },
                    { text: "Explain the construction of an annotated parse tree for a simple arithmetic expression.", marks: 8, type: "long" },
                    { text: "Describe the process of type checking in a compiler.", marks: 7, type: "short" },
                    { text: "What is a symbol table? Explain its organization and common data structures used.", marks: 10, type: "long" },
                    { text: "Explain how inherited and synthesized attributes are computed.", marks: 6, type: "short" }
                ]
            },
            {
                id: "cd_u4",
                name: "Optimization & Code Generation",
                keywords: ["intermediate code", "optimization", "code generation", "three address code"],
                questions: [
                    { text: "Explain various code optimization techniques like common sub-expression elimination and loop optimization.", marks: 12, type: "long" },
                    { text: "Write the three-address code, quadruples, and triples for a given expression: (a+b)*(c-d).", marks: 10, type: "long" },
                    { text: "Discuss the issues involved in the design of a code generator.", marks: 8, type: "long" },
                    { text: "What is peephole optimization? List its common types.", marks: 5, type: "short" },
                    { text: "Describe the DAG representation of basic blocks.", marks: 7, type: "short" }
                ]
            },
            {
                id: "cd_u5",
                name: "Runtime Environments",
                keywords: ["stack", "heap", "activation record", "garbage collection"],
                questions: [
                    { text: "Explain the structure of an activation record. Why is it used?", marks: 8, type: "long" },
                    { text: "Compare stack allocation and heap allocation in runtime environments.", marks: 10, type: "long" },
                    { text: "Describe the various storage allocation strategies during program execution.", marks: 8, type: "long" },
                    { text: "What is garbage collection? Discuss its importance in managed languages.", marks: 6, type: "short" },
                    { text: "Explain the scope rules and binding of names in block-structured languages.", marks: 7, type: "short" }
                ]
            }
        ]
    },

    // INTERNET OF THINGS (IOT)
    IOT: {
        units: [
            {
                id: "iot_u1",
                name: "IoT Introduction & Components",
                keywords: ["iot architecture", "challenges", "identification", "control units", "sensors", "communication modules", "power sources", "rfid", "bluetooth", "zigbee", "wifi", "arduino", "raspberry pi"],
                questions: [
                    { text: "Define IoT and explain its foundational challenges and issues in terms of security and identification.", marks: 10, type: "long" },
                    { text: "Describe the various components of an IoT system including Control Units, Sensors, and Communication Modules.", marks: 8, type: "long" },
                    { text: "Explain the role of power sources and communication technologies like Zigbee, Bluetooth, and RFID in IoT.", marks: 10, type: "long" },
                    { text: "Compare Arduino and Raspberry Pi boards for building IoT applications.", marks: 7, type: "short" }
                ]
            },
            {
                id: "iot_u2",
                name: "IoT Protocols & Standardization",
                keywords: ["m2m", "wsn protocols", "scada", "ieee 802.15.4", "bacnet", "zigbee architecture", "aps layer"],
                questions: [
                    { text: "Explain the protocol standardization requirements for IoT-M2M and WSN protocols.", marks: 10, type: "long" },
                    { text: "Discuss the security features and architecture of the Zigbee protocol, including the Network and APS layers.", marks: 12, type: "long" },
                    { text: "What is the IEEE 802.15.4 standard? How does it relate to IoT device communication?", marks: 8, type: "long" },
                    { text: "Describe the BACNet protocol and its significance in building automation and IoT.", marks: 7, type: "short" }
                ]
            },
            {
                id: "iot_u3",
                name: "Resource Management & Synchronisation",
                keywords: ["clustering", "software agents", "data synchronization", "clustering principles", "agility", "autonomy", "rfid-based epc"],
                questions: [
                    { text: "Explain the principles of clustering in an Internet of Things architecture for efficient resource management.", marks: 10, type: "long" },
                    { text: "Discuss the use of Software Agents for managing the behavior of objects in an IoT environment.", marks: 12, type: "long" },
                    { text: "What is the importance of data synchronization in IoT? Discuss different synchronization principles.", marks: 8, type: "long" },
                    { text: "Explain the evolution from RFID-based EPC networks to agent-based Internet of Things.", marks: 10, type: "long" }
                ]
            },
            {
                id: "iot_u4",
                name: "Industry 4.0 & Case Studies",
                keywords: ["case study", "home infrastructure", "industry 4.0", "big data visualization", "sensor node interfacing", "web enabled constrained devices"],
                questions: [
                    { text: "Discuss the application of IoT in Home and Industrial infrastructures with suitable case studies.", marks: 12, type: "long" },
                    { text: "Explain the concept of Industry 4.0 and the role of Big Data and Visualization in IoT industrial systems.", marks: 15, type: "long" },
                    { text: "How do you interface various sensors and nodes using Raspberry Pi or Arduino? Provide a typical configuration.", marks: 10, type: "long" },
                    { text: "What are Web-Enabled Constrained Devices? Discuss their role in modern IoT applications.", marks: 8, type: "long" }
                ]
            },
            {
                id: "iot_u5",
                name: "Web of Things (WoT)",
                keywords: ["web of things", "wot vs iot", "platform middleware", "wot portals", "business intelligence", "cloud of things"],
                questions: [
                    { text: "Compare and contrast Internet of Things (IoT) and Web of Things (WoT). Explain the WoT architecture.", marks: 10, type: "long" },
                    { text: "Discuss the role of platform middleware and portals in the Web of Things ecosystem.", marks: 12, type: "long" },
                    { text: "What is Business Intelligence in the context of Web of Things? How is data leveraged?", marks: 8, type: "long" },
                    { text: "Explain the concept of 'Cloud of Things' and its advantages for large scale deployments.", marks: 7, type: "short" }
                ]
            }
        ]
    },
    // JAVA PROGRAMMING (JAVA)
    JAVA: {
        units: [
            {
                id: "java_u1",
                name: "Java Fundamentals",
                keywords: ["jvm", "jre", "jdk", "data types", "variables", "operators", "control statements"],
                questions: [
                    { text: "Explain the features of Java that make it a platform-independent language. Differentiate between JVM, JRE, and JDK.", marks: 10, type: "long" },
                    { text: "Describe various access modifiers in Java with suitable examples.", marks: 8, type: "long" },
                    { text: "What are wrapper classes in Java? Explain the concept of Autoboxing and Unboxing.", marks: 5, type: "short" },
                    { text: "Discuss the naming conventions followed in Java programming.", marks: 4, type: "short" },
                    { text: "Explain the use of 'this' and 'super' keywords in Java with examples.", marks: 6, type: "short" }
                ]
            },
            {
                id: "java_u2",
                name: "Object Oriented Programming (OOPs)",
                keywords: ["inheritance", "polymorphism", "encapsulation", "abstraction", "interfaces", "abstract classes"],
                questions: [
                    { text: "Explain the four pillars of Object-Oriented Programming (OOPs) with code snippets for each.", marks: 12, type: "long" },
                    { text: "Differentiate between Abstract Classes and Interfaces. When should you use each?", marks: 10, type: "long" },
                    { text: "Explain Method Overloading and Method Overriding with examples. How do they relate to polymorphism?", marks: 8, type: "long" },
                    { text: "What is dynamic method dispatch? Explain with an example.", marks: 7, type: "short" },
                    { text: "Describe the concept of multiple inheritance in Java. Is it directly supported? Justify.", marks: 6, type: "short" }
                ]
            },
            {
                id: "java_u3",
                name: "Exception Handling & Multithreading",
                keywords: ["exception", "try-catch", "throw", "throws", "finally", "multithreading", "thread lifecycle", "synchronization"],
                questions: [
                    { text: "Explain the exception hierarchy in Java. Describe how try-catch-finally blocks work with a detailed example.", marks: 10, type: "long" },
                    { text: "What is the difference between checked and unchecked exceptions? Provide examples for both.", marks: 6, type: "short" },
                    { text: "Discuss the lifecycle of a thread in Java. Explain various ways to create a thread.", marks: 10, type: "long" },
                    { text: "What is thread synchronization? Explain the use of synchronized blocks and methods.", marks: 8, type: "long" },
                    { text: "Explain the 'deadlock' situation in multithreading and how it can be avoided.", marks: 7, type: "short" }
                ]
            },
            {
                id: "java_u4",
                name: "Collections Framework",
                keywords: ["list", "set", "map", "arraylist", "hashset", "hashmap", "iterator", "collections"],
                questions: [
                    { text: "Describe the Java Collections Framework architecture. Explain the differences between List, Set, and Map interfaces.", marks: 12, type: "long" },
                    { text: "Compare ArrayList and LinkedList based on internal implementation and performance.", marks: 10, type: "long" },
                    { text: "What is a HashMap? Explain how it works internally (hashing and collision handling).", marks: 10, type: "long" },
                    { text: "Explain the purpose of the Collections utility class. List some common methods.", marks: 5, type: "short" },
                    { text: "How do you sort items in a Collection? Differentiate between Comparable and Comparator interfaces.", marks: 8, type: "long" }
                ]
            },
            {
                id: "java_u5",
                name: "Input/Output & Database Connectivity",
                keywords: ["file io", "serialization", "jdbc", "drivers", "statement", "resultset"],
                questions: [
                    { text: "Explain the concept of Streams in Java I/O. Differentiate between Byte Streams and Character Streams.", marks: 10, type: "long" },
                    { text: "What is Serialization and Deserialization? Explain the importance of the 'transient' keyword.", marks: 8, type: "long" },
                    { text: "Describe the steps required to connect a Java application to a database using JDBC.", marks: 10, type: "long" },
                    { text: "Explain the different types of JDBC drivers and their advantages/disadvantages.", marks: 12, type: "long" },
                    { text: "What is PreparedStatement in JDBC? Why is it preferred over a regular Statement?", marks: 7, type: "short" }
                ]
            }
        ]
    },
    // ADVANCED JAVA (ADVANCED_JAVA)
    ADVANCED_JAVA: {
        units: [
            {
                id: "ajava_u1",
                name: "Servlets & Web Containers",
                keywords: ["servlet", "servlet lifecycle", "doGet", "doPost", "web.xml", "servletconfig", "servletcontext", "requestdispatcher", "session management", "cookies"],
                questions: [
                    { text: "Explain the lifecycle of a Servlet. How does a web container handle concurrent requests to the same servlet?", marks: 10, type: "long" },
                    { text: "Differentiate between ServletConfig and ServletContext with suitable examples.", marks: 8, type: "long" },
                    { text: "What is session tracking? Explain different techniques like Cookies, Hidden Form Fields, and URL Rewriting.", marks: 12, type: "long" },
                    { text: "Explain the role of the Deployment Descriptor (web.xml) in a Java web application.", marks: 6, type: "short" },
                    { text: "What is a RequestDispatcher? Differentiate between forward() and include() methods.", marks: 7, type: "short" }
                ]
            },
            {
                id: "ajava_u2",
                name: "JSP & JSTL",
                keywords: ["jsp", "directives", "scriptlets", "expressions", "declarations", "implicit objects", "jstl", "custom tags", "el expressions"],
                questions: [
                    { text: "Explain the life cycle of a JSP page. How is it internally converted into a servlet?", marks: 10, type: "long" },
                    { text: "Describe various JSP implicit objects like request, response, out, session, and application.", marks: 8, type: "long" },
                    { text: "What are JSTL tags? Discuss the advantages of using JSTL over scriptlets in JSP.", marks: 10, type: "long" },
                    { text: "Explain the difference between JSP directives and JSP actions with examples.", marks: 7, type: "short" },
                    { text: "How do you handle exceptions in JSP? Explain the errorPage and isErrorPage attributes.", marks: 6, type: "short" }
                ]
            },
            {
                id: "ajava_u3",
                name: "JDBC & Advanced Persistence",
                keywords: ["jdbc", "connection pooling", "transaction management", "batch processing", "callable statement", "rowset"],
                questions: [
                    { text: "What is Connection Pooling? Why is it essential for high-performance enterprise applications?", marks: 8, type: "long" },
                    { text: "Explain how Transaction Management is handled in JDBC using setAutoCommit, commit, and rollback.", marks: 10, type: "long" },
                    { text: "Differentiate between Statement, PreparedStatement, and CallableStatement in JDBC.", marks: 8, type: "long" },
                    { text: "How does batch processing work in JDBC? Provide a code snippet for adding multiple records.", marks: 10, type: "long" },
                    { text: "Describe the different types of ResultSet in JDBC (Scrollable and Updatable).", marks: 7, type: "short" }
                ]
            },
            {
                id: "ajava_u4",
                name: "Spring Framework Basics",
                keywords: ["spring", "dependency injection", "ioc container", "beans", "autowiring", "spring mvc", "annotations"],
                questions: [
                    { text: "What is Inversion of Control (IoC) and Dependency Injection (DI)? How does Spring achieve this?", marks: 12, type: "long" },
                    { text: "Explain the Spring Bean Lifecycle with its initialization and destruction phases.", marks: 8, type: "long" },
                    { text: "Describe the architecture of Spring MVC and the role of the DispatcherServlet.", marks: 10, type: "long" },
                    { text: "What are Spring annotations? Explain @Component, @Service, @Repository, and @Controller.", marks: 7, type: "short" },
                    { text: "What is Autowiring in Spring? Discuss various autowiring modes.", marks: 6, type: "short" }
                ]
            },
            {
                id: "ajava_u5",
                name: "Hibernate & JPA",
                keywords: ["hibernate", "jpa", "orm", "sessionfactory", "session", "mapping", "hql", "caching"],
                questions: [
                    { text: "What is Object-Relational Mapping (ORM)? Discuss the advantages of using Hibernate over JDBC.", marks: 10, type: "long" },
                    { text: "Explain the lifecycle of a Hibernate Persistent Object (Transient, Persistent, Detached).", marks: 12, type: "long" },
                    { text: "What is HQL (Hibernate Query Language)? How does it differ from SQL?", marks: 8, type: "long" },
                    { text: "Explain First-level and Second-level caching in Hibernate.", marks: 10, type: "long" },
                    { text: "How do you define relationships in Hibernate? Explain One-to-One, One-to-Many, and Many-to-Many.", marks: 10, type: "long" }
                ]
            }
        ]
    },
    // COMPUTER NETWORKS (CN)
    CN: {
        units: [
            {
                id: "cn_u1",
                name: "OSI & TCP/IP Models",
                keywords: ["osi model", "tcp/ip stack", "physical layer", "data link", "network layer", "transport layer", "application layer", "encapsulation"],
                questions: [
                    { text: "Explain the seven layers of the OSI model with their respective functions and protocols.", marks: 10, type: "long" },
                    { text: "Compare the OSI model with the TCP/IP reference model. Which one is used in the practical internet?", marks: 8, type: "long" },
                    { text: "What is data encapsulation and decapsulation? Explain with a diagram.", marks: 6, type: "short" },
                    { text: "Describe the functions of the Data Link layer in detail.", marks: 7, type: "short" }
                ]
            },
            {
                id: "cn_u2",
                name: "Routing & IP Addressing",
                keywords: ["ipv4", "ipv6", "subnetting", "routing algorithms", "dijkstra", "distance vector", "link state", "nat", "dhcp"],
                questions: [
                    { text: "Explain IPv4 addressing and the concept of classful vs classless (CIDR) addressing.", marks: 10, type: "long" },
                    { text: "Discuss Dijkstra's shortest path algorithm for link-state routing with a numerical example.", marks: 12, type: "long" },
                    { text: "What is subnetting? Divide the network 192.168.1.0/24 into 4 subnets.", marks: 8, type: "long" },
                    { text: "Explain the working of DHCP and NAT in modern networking.", marks: 7, type: "short" }
                ]
            }
        ]
    },
    // OPERATING SYSTEMS (OS)
    OS: {
        units: [
            {
                id: "os_u1",
                name: "Process Management & Scheduling",
                keywords: ["process", "thread", "pcb", "scheduling algorithms", "fcfs", "round robin", "sjf", "context switching"],
                questions: [
                    { text: "Explain various process states with a state transition diagram.", marks: 6, type: "short" },
                    { text: "Discuss different CPU scheduling algorithms (FCFS, SJF, Round Robin) and compare their performance.", marks: 12, type: "long" },
                    { text: "What is a Process Control Block (PCB)? What information does it store?", marks: 5, type: "short" },
                    { text: "Explain the difference between a process and a thread. What are the benefits of multithreading?", marks: 8, type: "long" }
                ]
            },
            {
                id: "os_u2",
                name: "Deadlocks & Memory Management",
                keywords: ["deadlock", "banker's algorithm", "paging", "segmentation", "virtual memory", "thrashing", "fragmentation"],
                questions: [
                    { text: "Define Deadlock. State and explain the four necessary conditions for a deadlock to occur.", marks: 8, type: "long" },
                    { text: "Explain the Banker's algorithm for deadlock avoidance with a suitable example.", marks: 12, type: "long" },
                    { text: "What is Paging? Discuss the translation of logical addresses to physical addresses using a page table.", marks: 10, type: "long" },
                    { text: "Explain the concept of Virtual Memory and the Demand Paging mechanism.", marks: 7, type: "short" }
                ]
            }
        ]
    },
    // PYTHON PROGRAMMING (PYTHON)
    PYTHON: {
        units: [
            {
                id: "py_u1",
                name: "Basics & Data Structures",
                keywords: ["python basics", "lists", "tuples", "dictionaries", "list comprehension", "generators", "decorators"],
                questions: [
                    { text: "Differentiate between Lists and Tuples in Python. When should each be used?", marks: 6, type: "short" },
                    { text: "Explain List Comprehension with examples. How does it improve code readability?", marks: 8, type: "long" },
                    { text: "What are Python Decorators? Write a decorator to measure the execution time of a function.", marks: 10, type: "long" },
                    { text: "Describe the working of generators and the 'yield' keyword in Python.", marks: 7, type: "short" }
                ]
            }
        ]
    },
    // MACHINE LEARNING (ML)
    ML: {
        units: [
            {
                id: "ml_u1",
                name: "Supervised Learning",
                keywords: ["linear regression", "logistic regression", "overfitting", "underfitting", "bias-variance tradeoff", "svm", "decision trees"],
                questions: [
                    { text: "Explain Linear Regression and the concept of Gradient Descent for cost optimization.", marks: 10, type: "long" },
                    { text: "What is Overfitting? Discuss various regularization techniques like L1 and L2 to prevent it.", marks: 12, type: "long" },
                    { text: "Explain the Bias-Variance tradeoff in Machine Learning with a diagram.", marks: 8, type: "long" },
                    { text: "Describe the working of Support Vector Machines (SVM) and the kernel trick.", marks: 10, type: "long" }
                ]
            }
        ]
    },
    // MANAGEMENT INFORMATION SYSTEMS (MIS)
    MIS: {
        units: [
            {
                id: "mis_u1",
                name: "Fundamentals of Information Systems",
                keywords: ["information systems", "mis concepts", "business as a system", "strategic advantage", "information processing"],
                questions: [
                    { text: "What is a Management Information System (MIS)? Explain its core components and its importance in modern business decision-making.", marks: 10, type: "long" },
                    { text: "Discuss the concept of 'Business as a System'. How does information flow across different functional areas?", marks: 8, type: "long" },
                    { text: "Explain how information systems provide a strategic advantage to an organization.", marks: 7, type: "short" },
                    { text: "Differentiate between Data, Information, and Knowledge in the context of MIS.", marks: 5, type: "short" }
                ]
            },
            {
                id: "mis_u2",
                name: "Systems Development & Analysis",
                keywords: ["sdlc", "system approach", "prototyping", "systems analysis", "design and implementation"],
                questions: [
                    { text: "Describe the various phases of the Systems Development Life Cycle (SDLC) in the context of MIS.", marks: 12, type: "long" },
                    { text: "What is the prototyping approach in systems development? Discuss its advantages and limitations.", marks: 8, type: "long" },
                    { text: "Explain the 'Scientific Method' as applied to the systems approach for problem-solving.", marks: 7, type: "short" },
                    { text: "Discuss the challenges involved in developing global information systems.", marks: 10, type: "long" }
                ]
            },
            {
                id: "mis_u3",
                name: "Transaction Processing & DSS",
                keywords: ["transaction processing", "dss", "decision support system", "mis reporting", "batch processing", "real-time processing"],
                questions: [
                    { text: "What is a Transaction Processing System (TPS)? Compare batch processing with real-time processing with examples.", marks: 10, type: "long" },
                    { text: "Explain the architecture and components of a Decision Support System (DSS). How does it differ from a regular MIS?", marks: 12, type: "long" },
                    { text: "What are Executive Information Systems (EIS)? Describe their role in strategic management.", marks: 8, type: "long" },
                    { text: "Discuss the attributes of high-quality information presentation in reporting systems.", marks: 6, type: "short" }
                ]
            },
            {
                id: "mis_u4",
                name: "Business Information Systems",
                keywords: ["marketing information system", "manufacturing information system", "human resource information system", "accounting information system", "financial information system"],
                questions: [
                    { text: "Describe the role and structure of a Marketing Information System in a large enterprise.", marks: 10, type: "long" },
                    { text: "How does a Human Resource Information System (HRIS) assist in workforce management and planning?", marks: 8, type: "long" },
                    { text: "Explain the key features and data flow in an Accounting and Financial Information System.", marks: 10, type: "long" },
                    { text: "What is a Manufacturing Information System? Discuss its impact on production efficiency.", marks: 7, type: "short" }
                ]
            },
            {
                id: "mis_u5",
                name: "E-Commerce & Mobile Commerce",
                keywords: ["e-commerce", "m-commerce", "mobile commerce", "value chains", "payment systems", "security threats", "m-commerce services"],
                questions: [
                    { text: "What is E-Commerce? Discuss various E-Commerce business models (B2B, B2C, C2C) with examples.", marks: 10, type: "long" },
                    { text: "Explain the security threats associated with E-Commerce systems and how they can be mitigated.", marks: 12, type: "long" },
                    { text: "What is Mobile Commerce (M-Commerce)? Describe the infrastructure and various services offered through M-Commerce.", marks: 10, type: "long" },
                    { text: "Discuss the concept of 'Value Chains' in the context of electronic commerce.", marks: 8, type: "long" },
                    { text: "Explain various electronic payment systems used in E-Commerce and their key features.", marks: 7, type: "short" }
                ]
            }
        ]
    }
};
