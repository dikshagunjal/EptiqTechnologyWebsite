import { FaCogs, FaProjectDiagram, FaCloud, FaShieldAlt, FaChartBar, FaHeadset, FaTools, FaLightbulb, FaRocket, FaChromecast, FaMobile, FaDatabase, FaIndustry } from 'react-icons/fa';

export const services = [
    {
        id: 'web-development',
        title: 'Web Development',
        tagline: 'Enterprise-Grade Web Architectures',
        themeColor: '#62109F',
        description: 'We engineer high-performance, scale-ready web platforms designed for industrial throughput. Our architectures leverage modern frameworks to deliver seamless, secure, and lightning-fast user experiences.',
        icon: 'FaChromecast',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        process: [
            { title: 'Requirement Analysis', detail: 'In-depth mapping of business workflows and architectural constraints.' },
            { title: 'Tech Stack Design', detail: 'Selection of optimal frameworks for scale, security, and performance.' },
            { title: 'Iterative Development', detail: 'Agile sprints with continuous integration and deployment pipelines.' },
            { title: 'Global Deployment', detail: 'Optimized delivery via CDN and distributed cloud infrastructure.' }
        ],
        outcomes: [
            '99.9% Application Availability',
            'Sub-second Page Load Times',
            'SOC2 Compliant Security Framework'
        ]
    },
    {
        id: 'mobile-development',
        title: 'Mobile App Development',
        tagline: 'High-Performance Mobile Ecosystems',
        themeColor: '#DC0E0E',
        description: 'Native and cross-platform mobile solutions engineered for the industrial field. We build robust applications that provide critical data access and operational control anywhere, anytime.',
        icon: 'FaMobile',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1920&q=80',
        process: [
            { title: 'User Journey Mapping', detail: 'Optimizing mobile workflows for high-stress industrial environments.' },
            { title: 'Prototype & Testing', detail: 'Rapid prototyping followed by rigorous field usability testing.' },
            { title: 'Offline-First Sync', detail: 'Ensuring data integrity in low-connectivity production zones.' },
            { title: 'App Lifecycle Mgmt', detail: 'Continuous updates and performance monitoring across devices.' }
        ],
        outcomes: [
            'Seamless Field Connectivity',
            'Bi-directional Real-time Sync',
            'Industry-specific UI/UX Patterns'
        ]
    },
    {
        id: 'dev-integration',
        title: 'Development and Integration',
        tagline: 'Unified Enterprise Data Connectivity',
        themeColor: '#FE6244',
        description: 'Bridge the gap between siloed legacy systems and modern cloud architectures. We specialize in complex middleware and API integrations that unify your entire value chain.',
        icon: 'FaProjectDiagram',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        process: [
            { title: 'System Auditing', detail: 'Full mapping of data flow across existing software architecture.' },
            { title: 'API Strategy Design', detail: 'Developing high-throughput REST/GraphQL/gRPC interfaces.' },
            { title: 'Middleware Deployment', detail: 'Safe orchestration of data across heterogeneous systems.' },
            { title: 'End-to-End Validation', detail: 'Transactional integrity testing across all integrated nodes.' }
        ],
        outcomes: [
            '100% Data Synchronization',
            'Reduced Operational Friction',
            'Enhanced Cross-Dept Visibility'
        ]
    },
    {
        id: 'industrial-automation',
        title: 'Industrial Automation',
        tagline: 'Precision Engineering for the Autonomous Factory',
        themeColor: '#62109F',
        description: 'End-to-end automation architectures that bridge the gap between physical machinery and digital intelligence. We optimize every cycle for maximum floor throughput.',
        icon: 'FaCogs',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
        process: [
            { title: 'Site Assessment', detail: 'Deep audit of legacy machinery and operational bottlenecks.' },
            { title: 'Architectural Design', detail: 'Mapping PLC, SCADA, and HMI for unified control.' },
            { title: 'Simulation & Testing', detail: 'Virtual commissioning using digital twin models.' },
            { title: 'On-site Integration', detail: 'Final deployment with zero-downtime cutover protocols.' }
        ],
        outcomes: [
            '45% Cycle Time Reduction',
            'Automated Quality Gates',
            'Human-Machine Collaborative Flow'
        ]
    },
    {
        id: 'industrial-iot',
        title: 'IOT Industrial',
        tagline: 'Intelligent Edge Intelligence',
        themeColor: '#DC0E0E',
        description: 'Deploy machine-to-cloud architectures that transform raw telemetry into strategic intelligence. We enable predictive maintenance and real-time asset health monitoring.',
        icon: 'FaDatabase',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
        process: [
            { title: 'Sensor Deployment', detail: 'Installing industrial-grade IoT nodes for multi-protocol data.' },
            { title: 'Edge Analytics', detail: 'Preprocessing data at the source for sub-second response times.' },
            { title: 'Cloud Aggregation', detail: 'Scalable data lakes for enterprise-wide trend analysis.' },
            { title: 'Predictive Modeling', detail: 'ML-driven forecasting of equipment failure and maintenance.' }
        ],
        outcomes: [
            'Zero Unplanned Downtime',
            '35% Energy Efficiency Gain',
            'Live Asset Health Dashboards'
        ]
    },
    {
        id: 'it-consultancy',
        title: 'IT Consultancy',
        tagline: 'Strategic Architectural Engineering',
        themeColor: '#FE6244',
        description: 'Future-proof your business with expert technology roadmaps. We provide the architectural guidance needed to navigate Industry 4.0 and beyond.',
        icon: 'FaIndustry',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
        process: [
            { title: 'Maturity Audit', detail: 'Assessing current tech landscape against global benchmarks.' },
            { title: 'Roadmap Design', detail: 'Defining multi-year transformation phases with clear ROI.' },
            { title: 'Vendor Management', detail: 'Selecting and orchestrating global technology partners.' },
            { title: 'Governance Setup', detail: 'Establishing architecture boards and security standards.' }
        ],
        outcomes: [
            'Reduced Technical Debt',
            'Accelerated Innovation Cycle',
            'Clear Digital ROI Projections'
        ]
    },
    {
        id: 'hire-developers',
        title: 'Hire Developers',
        tagline: 'On-Demand Technical Excellence',
        themeColor: '#62109F',
        description: 'Scale your engineering team with our elite pool of developer talent. We provide highly skilled professionals specialized in modern stacks, industrial-scale architectures, and agile delivery to accelerate your digital roadmap.',
        icon: 'FaUsers',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
        process: [
            { title: 'Talent Mapping', detail: 'Analysis of your technical stack and project requirements to find the perfect match.' },
            { title: 'Elite Selection', detail: 'Vetted developers with proven expertise in enterprise-grade software development.' },
            { title: 'Seamless Onboarding', detail: 'Integrated workflow alignment and documentation handover for immediate impact.' },
            { title: 'Managed Success', detail: 'Continuous performance oversight and agile reporting to ensure delivery excellence.' }
        ],
        outcomes: [
            'Rapid Team Augmentation',
            'Full-Stack Expertise Access',
            'Reduced Time-to-Scale'
        ]
    },
    {
        id: 'digital-marketing',
        title: 'Digital Marketing',
        tagline: 'Data-Driven Growth Intelligence',
        themeColor: '#DC0E0E',
        description: 'Strategic digital expansion for the modern industrial enterprise. We leverage data and high-impact presence to connect your solutions with the global market.',
        icon: 'FaChartBar',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        process: [
            { title: 'Market Intelligence', detail: 'Deep analysis of global industrial trends and competition.' },
            { title: 'Presence Launch', detail: 'Architecting high-conversion digital touchpoints for leads.' },
            { title: 'Growth Campaigns', detail: 'Precision-targeted reach across major industry networks.' },
            { title: 'Conversion Analytics', detail: 'ML-based lead scoring and funnel optimization.' }
        ],
        outcomes: [
            '300% Higher Qualified Leads',
            'Global Brand Authority',
            'Lower Cost of Acquisition'
        ]
    }
];

export const getServiceById = (id) => services.find(s => s.id === id);
