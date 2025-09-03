import type { JSX } from 'react';
import starGazing from '../Assets/star-gazing.png';
import nunSignals from '../Assets/nun-signals.png';
import ledDisplay from '../Assets/led-display.png';

export interface EntryConfig {
  id: string;
  title: string;
  subtitle?: string;
  description: JSX.Element;
  image?: string;
  url?: string;
}

const projectEntries: EntryConfig[] = [
    {
        id: "portfolio",
        title: "Portfolio - React | Typescript | Bootstrap",
        description: <p className="text-white-50">You're looking at it! This project is a showcase of my work while combining one of my favorite activities <em>star-gazing</em>!</p>,
        image: starGazing,
        url: "https://github.com/EmersonFras/Portfolio",
    },
    {
        id: "signals",
        title: "Nun-Signals - React | Typescript",
        description: <p className="text-white-50">A simple signals library intergrated with react. Made to improve my own developer experience and learn more about signals. The library supports both state and bindings with react and, while won't notice, I am actually using this library on this page!</p>,
        image: nunSignals,
        url: "https://github.com/EmersonFras/Nun-Signals",
    },
    {
        id: "rpi",
        title: "RPI Display - React | C# | RabbitMQ",
        description: <p className="text-white-50">An LED display connected with a raspberry-pi that allows the user to interact with a front-end controller to swap displays. The backend consists of mutliple different display options all written in C# in a micro-service architecture.</p>,
        image: ledDisplay,
        url: "https://github.com/EmersonFras/Raspberry-Pi-App/",
    },
];

const experienceEntries: EntryConfig[] = [
    {
        id: "Roblox",
        title: "Roblox",
        subtitle: "Software Engineer Intern",
        description: 
        <div>
            <ul>
                <li className="text-white-50"><strong>Refactored a high-traffic UI:</strong> Migrated the in-game People Page menu <strong className="text-success">(90M+ DAUs)</strong> from pure Lua to Roblox’s Lua React framework, improving developer experience, maintainability, and consistency with platform design standards.</li>
                <li className="text-white-50"><strong>Engineered cross-platform compatibility:</strong> Developed the UI to support seamless interaction across desktop, mobile, console, and gamepad, ensuring consistent behavior and responsiveness.</li>
                <li className="text-white-50"><strong>Improved performance via signal-based architecture:</strong> Used fine-grained reactive bindings to reduce unnecessary re-renders, boosting UI responsiveness and clarity.</li>
                <li className="text-white-50"><strong>Simplified development with modular design:</strong> Separated business and UI logic into reusable components and data stores, and created a config-driven architecture to streamline adding new features<strong className="text-success"> reducing future code additions by 5x</strong>.</li>
                <li className="text-white-50"><strong>Delivered high-impact stretch goals:</strong> Implemented a new Switch Server button by modifying a backend C++ service and calling an API; authored IXP spec and QA/testing docs for A/B testing release.</li>
                <li className="text-white-50"><strong>Resolved production bugs:</strong> Fixed multiple long-standing UI issues, enhancing platform stability and user experience.</li>
            </ul>
        </div>,
    },
    {
        id: "Grange",
        title: "Grange Insurance",
        subtitle: "Software Engineer Intern",
        description: 
        <div>
            <ul>
                <li className="text-white-50"><strong>Developed infrastructure solutions:</strong> Built and managed a cluster of 5 servers, enhancing infrastructure reliability and performance, while rapidly learning server architecture and cluster management.</li>
                <li className="text-white-50"><strong>Implemented ELK stack:</strong> Configured the ELK stack using YAML scripts, significantly improving logging and monitoring capabilities for the infrastructure.</li>
                <li className="text-white-50"><strong>Automated server configurations:</strong> Created Ansible packages to streamline server setup and configuration, resulting in efficient resource utilization.</li>
            </ul>
        </div>,
    }
];

const courseEntries: EntryConfig[] = [
    {
        id: "3232",
        title: "CSE 3232 - Software Requirement Analysis",
        description: <p className="text-white-50">Information systems analysis; object-oriented analysis models and tools; use cases, system modeling using UML; requirements specification development; term project.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_3232",
    },
    {
        id: "3521",
        title: "CSE 3521 - Introduction to Artificial Intelligence",
        description: <p className="text-white-50">Survey of basic concepts and techniques in artificial intelligence, including problem solving, knowledge representation, and machine learning.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_3521",
    },
    {
        id: "5234",
        title: "CSE 5234 - Distrubuted Enterprise Computing",
        description: <p className="text-white-50">Current application and middleware frameworks for distributed enterprise computing; XML; Enterprise Java; SOAP and REST web services; AJAX and JSON; enterprise service bus; Hadoop; mobile computing.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_5234",
    },
    {
        id: "5236",
        title: "CSE 5236 - Mobile Application Development",
        description: <p className="text-white-50">Mobile application development frameworks; Architecture, design and engineering issues, techniques, methodologies for mobile application development.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_5236",
    },
    {
        id: "3231",
        title: "CSE 3231 - Software Engineering",
        description: <p className="text-white-50">Software engineering issues, techniques, methodologies and technologies; software lifecycle activities: requirements analysis, architecture, design, testing, deployment, maintenance; project management; enterprise software systems; frameworks.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_3231",
    },
    {
        id: "3341",
        title: "CSE 3341 - Principles of Programming Languages",
        description: <p className="text-white-50">Formal languages and grammars; recursive descent parsing; data types, expressions, control structures, parameter passing; compilers and interpreters; memory management; functional programming principles.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_3341",
    },
    {
        id: "2331",
        title: "CSE 2331 - Foundations 2: Data Structures & Algorithims",
        description: <p className="text-white-50">Design/analysis of algorithms and data structures; divide-and-conquer; sorting and selection, search trees, hashing, graph algorithms, string matching; probabilistic analysis; randomized algorithms; NP-completeness.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_2331",
    },
    {
        id: "2431",
        title: "CSE 2431 - Systems 2: Operating Systems",
        description: <p className="text-white-50">Introduction to operating system concepts: process, CPU scheduling, memory management, file system and storage, and multi-threaded programming.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_2431",
    },
    {
        id: "3461",
        title: "CSE 3461 - Computer Networking",
        description: <p className="text-white-50">Computer networks, communication protocols, Internet TCP/IP and applications, wireless communications and network security.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_3461",
    },
    {
        id: "3901",
        title: "CSE 3901 - Web Applications",
        description: <p className="text-white-50">Intensive group project involving design, development, and documentation of a web application; client-side and server-side scripting; communication skills emphasized; builds programming maturity.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_3901",
    },
    {
        id: "2421",
        title: "CSE 2421 - Introduction to Low Level Programming and Computer Organization",
        description: <p className="text-white-50">Introduction to computer architecture at machine and assembly language level; pointers and addressing; C programming at machine level; computer organization.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_2421",
    },
    {
        id: "2231",
        title: "CSE 2231 - Software 2: Development & Design",
        description: <p className="text-white-50">Data representation using hashing, search trees, and linked data structures; algorithms for sorting; using trees for language processing; component interface design; best practices in Java</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_2231",
    },
    {
        id: "2321",
        title: "CSE 2321 - Foundations 1: Discrete Structures",
        description: <p className="text-white-50">Propositional and first-order logic; basic proof techniques; graphs, trees; analysis of algorithms; asymptotic analysis; recurrence relations.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_2321",
    },
    {
        id: "2221",
        title: "CSE 2221 - Software 1: Components",
        description: <p className="text-white-50">Intellectual foundations of software engineering; design-by-contract principles; mathematical modeling of software functionality; component-based software from client perspective; layered data representation.</p>,
        url: "https://syllabi.engineering.osu.edu/syllabi/cse_2221",
    },
];

export {
    projectEntries,
    experienceEntries,
    courseEntries,
}