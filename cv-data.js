// cv-data.js — Single source of truth per il CV
// Per aggiungere una sezione: aggiungi un oggetto all'array "sections"
// Tipi supportati: "text", "timeline", "projects", "tags", "repos"

const CV_DATA = {
    meta: {
        name: "Tommaso Patriti",
        title: { it: "Software Engineer Freelance - sistemi distribuiti, cloud e AI", en: "Freelance Software Engineer - distributed systems, cloud and AI" },
        location: "Bologna, Italia",
        phone: "+39 392 075 2599",
        email: "tommasopatriti@gmail.com",
        pec: "tommaso.patriti@ingpec.eu",
        github: "github.com/Ro0t-set",
        linkedin: "linkedin.com/in/tommaso-patriti",
        website: "tommasopatriti.me",
        vat: "P.IVA 04291431205"
    },

    sections: [
        {
            key: "about",
            label: { it: "Chi sono", en: "About me" },
            type: "text",
            content: {
                it: "Sono un ingegnere informatico iscritto all’Albo dell’Ordine degli Ingegneri della Provincia di Bologna. Costruisco prodotti software production-grade tra backend, cloud, mobile e AI. Mi occupo di microservizi, API, data pipeline, autenticazione, osservabilità e automazioni, con un gusto preciso per architetture semplici quando il dominio è complesso.",
                en: "I am a computer engineer registered with the Order of Engineers of the Province of Bologna. I build production-grade software products across backend, cloud, mobile and AI. I work on microservices, APIs, data pipelines, authentication, observability and automation, with a strong preference for simple architectures around complex domains."
            }
        },
        {
            key: "experience",
            label: { it: "Esperienza", en: "Experience" },
            type: "timeline",
            items: [
                {
                    date: { it: "Gen 2025 — Presente", en: "Jan 2025 — Present" },
                    title: { it: "Software Engineer Freelance", en: "Freelance Software Engineer" },
                    company: "Bologna, Italia",
                    description: { it: "Progettazione end-to-end di prodotti software: backend, frontend, mobile, infrastrutture cloud, automazioni AI/ML, sistemi di autenticazione e integrazioni B2B.", en: "End-to-end software product design: backend, frontend, mobile, cloud infrastructure, AI/ML automation, authentication systems and B2B integrations." }
                },
                {
                    date: { it: "Mag 2025 — Apr 2026", en: "May 2025 — Apr 2026" },
                    title: { it: "Collaboratore di ricerca", en: "Research Collaborator" },
                    company: { it: "Università di Bologna — CIRI ICT", en: "University of Bologna — CIRI ICT" },
                    logo: "assets/logos/unibo.png"
                },
                {
                    date: { it: "Lug 2024 — Nov 2024", en: "Jul 2024 — Nov 2024" },
                    title: { it: "Cloud Engineer — Tirocinio", en: "Cloud Engineer — Internship" },
                    company: "Dallara Automobili",
                    logo: "assets/logos/dallara.svg"
                },
                {
                    date: { it: "Nov 2023 — Nov 2024", en: "Nov 2023 — Nov 2024" },
                    title: { it: "Tutor Universitario", en: "University Tutor" },
                    company: { it: "Università di Bologna", en: "University of Bologna" },
                    description: { it: "Supporto alla didattica per studenti con DSA.", en: "Teaching support for students with learning disabilities." },
                    logo: "assets/logos/unibo.png"
                }
            ]
        },
        {
            key: "education",
            label: { it: "Formazione", en: "Education" },
            type: "timeline",
            items: [
                {
                    date: "2022 — 2025",
                    title: { it: "Laurea Magistrale in Ingegneria e Scienze Informatiche", en: "Master's Degree in Computer Science and Engineering" },
                    company: { it: "Università di Bologna — 110L", en: "University of Bologna — 110L" },
                    description: { it: "Focus su sistemi distribuiti, architetture software, machine learning. Tesi su simulazioni cloud distribuite.", en: "Focus on distributed systems, software architecture, machine learning. Thesis on distributed cloud simulations." },
                    links: [
                        { label: { it: "Tesi magistrale", en: "Master's thesis" }, url: "https://amslaurea.unibo.it/id/eprint/34457/" }
                    ]
                },
                {
                    date: "2023",
                    title: { it: "Erasmus+ — Master in Data Science", en: "Erasmus+ — Master's in Data Science" },
                    company: "UPC Barcelona",
                    description: { it: "Business Intelligence, Data Mining, Cybersecurity.", en: "Business Intelligence, Data Mining, Cybersecurity." }
                },
                {
                    date: "2019 — 2022",
                    title: { it: "Laurea Triennale in Ingegneria e Scienze Informatiche", en: "Bachelor's Degree in Computer Science and Engineering" },
                    company: { it: "Università di Bologna — 103", en: "University of Bologna — 103" },
                    description: { it: "Tesi su LoRa Mesh per comunicazione IoT. Pubblicazione IEEE CCNC 2023.", en: "Thesis on LoRa Mesh for IoT communication. IEEE CCNC 2023 publication." },
                    links: [
                        { label: { it: "Tesi triennale", en: "Bachelor's thesis" }, url: "https://amslaurea.unibo.it/id/eprint/26462/" }
                    ]
                }
            ]
        },
        {
            key: "freelance",
            label: { it: "Progetti Freelance", en: "Freelance Projects" },
            type: "projects",
            items: [
                {
                    title: "Dalmonte Immobiliare"
                },
                {
                    date: "2026",
                    title: { it: "SaaS per la gestione delle associazioni", en: "SaaS for association management" },
                    client: "AicsForm",
                    description: { it: "Iscrizioni, soci e pagamenti per le associazioni.", en: "Registrations, members and payments for associations." },
                    logo: "assets/logos/aicsform.svg"
                },
                {
                    title: "IDEM Srl"
                },
                {
                    date: { it: "Fino a mag 2026", en: "Through May 2026" },
                    title: { it: "Sito web, tesseramenti AICS e pagamenti online", en: "Website, AICS memberships and online payments" },
                    client: { it: "Presa B+ — Palestra Boulder", en: "Presa B+ — Bouldering Gym" },
                    description: { it: "Sito, iscrizioni e pagamenti per una palestra di arrampicata.", en: "Website, registrations and payments for a climbing gym." },
                    logo: "assets/logos/presabpiu.svg"
                },
                {
                    date: { it: "Gen 2026 — Presente", en: "Jan 2026 — Present" },
                    title: "AgriMercati",
                    client: { it: "AgriMercati — Fondatore", en: "AgriMercati — Founder" },
                    description: { it: "Prezzi e listini dei mercati agricoli.", en: "Prices and reports from agricultural markets." },
                    logo: "assets/logos/agrimercati.png"
                },
                {
                    title: "Nowhere Solutions & Web"
                },
                {
                    title: "Università di Bologna"
                },
                {
                    date: { it: "Mag 2025 — Presente", en: "May 2025 — Present" },
                    title: "Elaria",
                    client: "Elaria",
                    description: { it: "Infrastruttura e rilasci per un gestionale.", en: "Infrastructure and releases for a business management platform." },
                    logo: "assets/logos/elaria.png"
                },
                {
                    title: "DISCOV.ER"
                }
            ]
        },
        {
            key: "coursework",
            label: { it: "Coursework", en: "Coursework" },
            type: "tags",
            categories: [
                { label: { it: "Magistrale", en: "Graduate" }, tags: ["Software Process Engineering", "Distributed Systems", "Software Architectures", "Concurrent Programming", "Cybersecurity", "Machine Learning", "Web Programming"] },
                { label: { it: "Triennale", en: "Undergraduate" }, tags: ["Algorithms", "Data Structures", "Operating Systems", "Object Oriented Programming", "Software Engineering", "Mobile Programming", "Embedded Systems", "IoT"] }
            ]
        },
        {
            key: "techstack",
            label: { it: "Stack Tecnologico", en: "Tech Stack" },
            type: "tags",
            categories: [
                { label: { it: "Linguaggi", en: "Languages" }, tags: ["Java", "Kotlin", "Go", "Python", "Scala", "TypeScript", "JavaScript", "C++", "Dart"] },
                { label: "Backend", tags: ["Spring Boot", "FastAPI", "Micronaut", "Quarkus", "Node.js", "NestJS", "REST API", "OpenAPI", "JPA/Hibernate", "SQLAlchemy"] },
                { label: { it: "Frontend e Mobile", en: "Frontend & Mobile" }, tags: ["React", "Angular", "Vue.js", "Astro", "Vite", "Tailwind CSS", "PrimeNG", "Flutter", "Android SDK", "Riverpod"] },
                { label: { it: "Cloud e DevOps", en: "Cloud & DevOps" }, tags: ["Docker", "Kubernetes", "Docker Swarm", "DigitalOcean", "Cloudflare", "GitHub Actions", "Terraform", "KEDA", "systemd"] },
                { label: { it: "Dati e AI", en: "Data & AI" }, tags: ["Machine Learning", "PyTorch", "Darts", "LLM", "OCR", "Tesseract", "pdfplumber", "Pandas", "NumPy", "Data Pipeline", "PostgreSQL", "SQLite", "Redis"] },
                { label: { it: "Architetture", en: "Architecture" }, tags: [{ it: "Microservizi", en: "Microservices" }, { it: "Sistemi distribuiti", en: "Distributed Systems" }, "Event-driven", "RabbitMQ", "Kafka", "Keycloak", "Traefik", "Prometheus", "Grafana", "API Gateway"] },
                { label: { it: "Qualità", en: "Quality" }, tags: ["TDD", "BDD", "JUnit 5", "Cucumber", "CI/CD", "Clean Architecture", "Hexagonal Architecture", "Observability"] }
            ]
        },
        {
            key: "languages",
            label: { it: "Lingue", en: "Languages" },
            type: "tags",
            categories: [
                { label: { it: "Lingue", en: "Languages" }, tags: [{ it: "Italiano: madrelingua", en: "Italian: native" }, { it: "Inglese: B2", en: "English: B2" }] }
            ]
        },
        {
            key: "opensource",
            label: { it: "Open Source", en: "Open Source" },
            type: "repos",
            items: [
                { name: "piper-kt", lang: "Kotlin", description: { it: "App chat microservizi", en: "Microservices chat app" }, stars: 13 },
                { name: "piperchat", lang: "TypeScript", description: { it: "Chat con WebRTC", en: "Chat with WebRTC" }, stars: 16 },
                { name: "Jhaturanga", lang: "Java", description: { it: "Gioco di scacchi", en: "Chess game" }, stars: 10 },
                { name: "ScafiWeb3", lang: "Scala", description: { it: "Framework 3D aggregato", en: "3D aggregate framework" }, stars: 8 }
            ]
        }
    ]
};
