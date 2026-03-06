export const industriesData = [
    {
        id: 'distribution-wholesale',
        name: 'Distribution & Wholesale',
        description: 'Streamline supply chain and inventory control',
        icon: 'FaTruck',
        tagline: 'Optimize Your Supply Chain & Distribution Operations',
        fullDescription: 'Comprehensive Industry 4.0 solutions designed specifically for distributors and wholesalers to streamline inventory management, optimize order fulfillment, and improve supply chain visibility.',
        challenges: [
            'Managing inventory across multiple warehouses',
            'Real-time order tracking and fulfillment',
            'Supply chain visibility and coordination',
            'Demand forecasting and inventory optimization'
        ],

        solutions: [
            {
                name: 'WMS - Warehouse Management',
                benefits: ['55% better picking accuracy', '40% reduction in stock-outs', 'Real-time inventory visibility']
            },
            {
                name: 'ERP for Manufacturing',
                benefits: ['Unified business management', '30% reduction in inventory costs', 'Complete traceability']
            }
        ],
        keyFeatures: [
            'Multi-warehouse inventory management',
            'Real-time stock level tracking',
            'Automated replenishment',
            'Order management and fulfillment',
            'Supplier collaboration',
            'Transportation management'
        ],
        stats: [
            { label: 'Inventory Accuracy', value: '98%' },
            { label: 'Order Fulfillment', value: '45% Faster' },
            { label: 'Supply Chain Costs', value: '38% Reduction' },
            { label: 'Customer Satisfaction', value: '92%' }
        ]
    },
    {
        id: 'logistics-transport',
        name: 'Logistics & Transport',
        description: 'Optimize fleet, routes, and delivery operations',
        icon: 'FaShippingFast',
        tagline: 'Smart Logistics & Transportation Management',
        fullDescription: 'Advanced technology solutions for logistics and transportation companies to optimize routes, manage fleets, reduce costs, and improve delivery performance.',
        challenges: [
            'Route optimization and fuel efficiency',
            'Fleet maintenance and vehicle tracking',
            'Real-time delivery tracking',
            'Cost control and profitability'
        ],
        solutions: [
            {
                name: 'CMMS - Maintenance',
                benefits: ['55% reduction in downtime', 'Preventive maintenance', 'Fleet management']
            }
        ],
        keyFeatures: [
            'Route planning and optimization',
            'Fleet management and tracking',
            'Driver management',
            'Freight audit and payment',
            'Dock scheduling',
            'Carrier management'
        ],
        stats: [
            { label: 'Route Efficiency', value: '35% Improvement' },
            { label: 'On-time Delivery', value: '95%' },
            { label: 'Operating Costs', value: '28% Reduction' },
            { label: 'Fleet Uptime', value: '99.2%' }
        ]
    },
    {
        id: 'process-manufacturing',
        name: 'Process Manufacturing',
        description: 'Manage formulas, quality, and batch production',
        icon: 'FaFlask',
        tagline: 'Advanced Solutions for Process Industries',
        fullDescription: 'Specialized manufacturing solutions for process industries including chemicals, food & beverage, pharmaceuticals, and cosmetics with batch tracking, recipe management, and quality control.',
        challenges: [
            'Recipe and formula management',
            'Batch traceability and compliance',
            'Quality control and testing',
            'Process optimization'
        ],
        solutions: [
            {
                name: 'MES - Manufacturing Execution',
                benefits: ['Real-time production tracking', '60% reduction in defects', '99.8% traceability']
            },
            {
                name: 'QMS - Quality Management',
                benefits: ['100% compliance', 'SPC and CAPA management', '65% fewer incidents']
            }
        ],
        keyFeatures: [
            'Recipe and formula management',
            'Batch tracking and genealogy',
            'Process control and automation',
            'Quality management and SPC',
            'Regulatory compliance (FDA, ISO)',
            'Laboratory integration'
        ],
        stats: [
            { label: 'Batch Accuracy', value: '99.8%' },
            { label: 'Quality Compliance', value: '100%' },
            { label: 'Production Efficiency', value: '42% Increase' },
            { label: 'Waste Reduction', value: '35%' }
        ]
    },
    {
        id: 'discrete-manufacturing',
        name: 'Discrete Manufacturing',
        description: 'Control parts, BOMs, and product assembly',
        icon: 'FaCogs',
        tagline: 'Complete Solutions for Discrete Manufacturing',
        fullDescription: 'Comprehensive manufacturing solutions for discrete industries like automotive, electronics, machinery, and appliances with BOM management, assembly tracking, and production control.',
        challenges: [
            'Complex BOM and routing management',
            'Assembly line efficiency',
            'Parts traceability',
            'Engineering change management'
        ],
        solutions: [
            {
                name: 'ERP for Manufacturing',
                benefits: ['MRP and capacity planning', '45% better planning accuracy', 'Unified operations']
            },
            {
                name: 'MES - Manufacturing Execution',
                benefits: ['Work order management', '42% efficiency improvement', 'Real-time tracking']
            }
        ],
        keyFeatures: [
            'BOM and routing management',
            'Production planning and scheduling',
            'Shop floor control',
            'Quality inspection',
            'CAD/PLM integration',
            'Serial number tracking'
        ],
        stats: [
            { label: 'Planning Accuracy', value: '45% Better' },
            { label: 'Time to Market', value: '50% Faster' },
            { label: 'Production Efficiency', value: '42%' },
            { label: 'First Pass Yield', value: '99.5%' }
        ]
    },
    {
        id: 'engineering-services',
        name: 'Engineering & Technical Services',
        description: 'Simplify job costing and project workflows',
        icon: 'FaDraftingCompass',
        tagline: 'Solutions for Engineering and Technical Services',
        fullDescription: 'Project-based manufacturing and engineering solutions with job costing, project management, resource planning, and technical documentation control.',
        challenges: [
            'Project and job tracking',
            'Resource allocation and costing',
            'Document and design management',
            'Customer collaboration'
        ],
        solutions: [
            {
                name: 'ERP for Manufacturing',
                benefits: ['Job costing', 'Resource planning', 'Financial management']
            }
        ],
        keyFeatures: [
            'Project and job management',
            'Job costing and profitability',
            'Resource scheduling',
            'Document control',
            'Customer collaboration portal',
            'Time and expense tracking'
        ],
        stats: [
            { label: 'Project Profitability', value: '32% Improvement' },
            { label: 'Resource Utilization', value: '85%' },
            { label: 'On-time Delivery', value: '94%' },
            { label: 'Customer Satisfaction', value: '91%' }
        ]
    },
    {
        id: 'utilities-resources',
        name: 'Utilities & Resources',
        description: 'Monitor assets, usage, and service delivery',
        icon: 'FaBolt',
        tagline: 'Smart Asset Management for Utilities',
        fullDescription: 'Comprehensive asset management and IoT solutions for utilities and resource management with predictive maintenance, outage management, and energy optimization.',
        challenges: [
            'Asset lifecycle management',
            'Predictive maintenance',
            'Outage and incident management',
            'Energy efficiency'
        ],
        solutions: [
            {
                name: 'Industrial IoT Platform',
                benefits: ['60% less downtime', 'Predictive maintenance', '35% energy savings']
            },
            {
                name: 'CMMS - Maintenance',
                benefits: ['Asset tracking', '55% downtime reduction', 'Work order management']
            }
        ],
        keyFeatures: [
            'Asset registry and tracking',
            'Predictive maintenance',
            'Work order management',
            'Outage management',
            'Energy monitoring',
            'Meter data management'
        ],
        stats: [
            { label: 'Asset Uptime', value: '99.5%' },
            { label: 'Energy Savings', value: '35%' },
            { label: 'Maintenance Costs', value: '40% Reduction' },
            { label: 'Response Time', value: '60% Faster' }
        ]
    },
    {
        id: 'facility-services',
        name: 'Support & Facility Services',
        description: 'Automate tasks, schedules, and compliance checks',
        icon: 'FaTools',
        tagline: 'Efficient Facility and Service Management',
        fullDescription: 'Comprehensive facilities management solutions for corporate campuses, hospitals, hotels, and commercial buildings with maintenance scheduling, space management, and compliance tracking.',
        challenges: [
            'Preventive maintenance scheduling',
            'Work order management',
            'Compliance and safety tracking',
            'Space and asset utilization'
        ],
        solutions: [
            {
                name: 'CMMS - Maintenance',
                benefits: ['PM scheduling', 'Mobile work orders', '99.2% compliance']
            },
            {
                name: 'Industrial IoT Platform',
                benefits: ['Building automation', 'Energy monitoring', 'Sensor integration']
            }
        ],
        keyFeatures: [
            'Work order management',
            'Preventive maintenance',
            'Space management',
            'Vendor management',
            'Compliance tracking',
            'Mobile facility apps'
        ],
        stats: [
            { label: 'Work Order Resolution', value: '85% On-time' },
            { label: 'Maintenance Costs', value: '30% Reduction' },
            { label: 'Space Utilization', value: '92%' },
            { label: 'Compliance Rate', value: '99.2%' }
        ]
    },
    {
        id: 'social-nonprofit',
        name: 'Social & Nonprofit',
        description: 'Track donations, budgets, and outreach impact',
        icon: 'FaHandsHelping',
        tagline: 'Technology Solutions for Non-Profit Organizations',
        fullDescription: 'Specialized management solutions for non-profit organizations with donor management, program tracking, volunteer coordination, and impact measurement.',
        challenges: [
            'Donor and grant management',
            'Program effectiveness tracking',
            'Volunteer coordination',
            'Impact measurement and reporting'
        ],
        solutions: [
            {
                name: 'ERP for Manufacturing',
                benefits: ['Fund accounting', 'Grant management', 'Budget tracking']
            }
        ],
        keyFeatures: [
            'Donor and grant management',
            'Program and project tracking',
            'Volunteer management',
            'Fund accounting',
            'Impact measurement',
            'Donation tracking'
        ],
        stats: [
            { label: 'Donor Retention', value: '78%' },
            { label: 'Program Efficiency', value: '45% Improvement' },
            { label: 'Admin Overhead', value: '25% Reduction' },
            { label: 'Volunteer Engagement', value: '88%' }
        ]
    },
    {
        id: 'food-accommodation',
        name: 'Accommodation & Food Services',
        description: 'Enhance bookings, menus, and guest service',
        icon: 'FaConciergeBell',
        tagline: 'Hospitality Management Solutions',
        fullDescription: 'Comprehensive solutions for hotels, restaurants, and hospitality businesses with reservation management, inventory control, guest services, and compliance tracking.',
        challenges: [
            'Reservations and capacity management',
            'Food safety and compliance',
            'Inventory and recipe management',
            'Guest experience and service quality'
        ],
        solutions: [
            {
                name: 'WMS - Warehouse Management',
                benefits: ['Inventory tracking', '40% stock reduction', 'Real-time visibility']
            },
            {
                name: 'QMS - Quality Management',
                benefits: ['Food safety compliance', 'HACCP tracking', 'Audit management']
            }
        ],
        keyFeatures: [
            'Reservation management',
            'Recipe and menu management',
            'Inventory and purchasing',
            'Food safety compliance',
            'Guest feedback tracking',
            'Revenue management'
        ],
        stats: [
            { label: 'Guest Satisfaction', value: '92%' },
            { label: 'Food Cost', value: '18% Reduction' },
            { label: 'Compliance Rate', value: '100%' },
            { label: 'Revenue Per Guest', value: '22% Increase' }
        ]
    },
    {
        id: 'recreation-entertainment',
        name: 'Recreation & Entertainment',
        description: 'Manage events, tickets, and venue operations',
        icon: 'FaTheaterMasks',
        tagline: 'Smart Solutions for Entertainment Venues',
        fullDescription: 'Complete venue and event management solutions for entertainment facilities, theaters, sports venues, and recreation centers with ticketing, scheduling, and operations management.',
        challenges: [
            'Event and scheduling management',
            'Ticketing and capacity control',
            'Venue and equipment maintenance',
            'Guest experience and safety'
        ],
        solutions: [
            {
                name: 'CMMS - Maintenance',
                benefits: ['Venue maintenance', 'Equipment tracking', '55% downtime reduction']
            },
            {
                name: 'Industrial IoT Platform',
                benefits: ['Facility monitoring', 'Energy management', 'Crowd monitoring']
            }
        ],
        keyFeatures: [
            'Event and schedule management',
            'Ticketing integration',
            'Venue and equipment maintenance',
            'Capacity management',
            'Guest services',
            'Safety and compliance'
        ],
        stats: [
            { label: 'Venue Utilization', value: '88%' },
            { label: 'Guest Satisfaction', value: '90%' },
            { label: 'Operating Costs', value: '25% Reduction' },
            { label: 'Event Revenue', value: '35% Increase' }
        ]
    }
]

export const getIndustryById = (id) => {
    return industriesData.find(i => i.id === id)
}

// Keep original for mega menu
export const modulesData = [
    {
        name: 'MES System',
        description: 'Advanced shop floor control and production tracking',
        icon: 'FaIndustry'
    },
    {
        name: 'PDI System',
        description: 'Digital Pre-Delivery Inspection and quality gate',
        icon: 'FaShieldAlt'
    },
    {
        name: 'ERP System',
        description: 'Enterprise Resource Planning for manufacturers',
        icon: 'FaChartLine'
    },
    {
        name: 'Inventory (WMS)',
        description: 'Warehouse management and stock optimization',
        icon: 'FaBoxes'
    },
    {
        name: 'Quality (QMS)',
        description: 'Comprehensive digital inspection and compliance',
        icon: 'FaCheckCircle'
    },
    {
        name: 'Maintenance (CMMS)',
        description: 'Preventive maintenance and asset tracking',
        icon: 'FaWrench'
    },
    {
        name: 'Tool Management',
        description: 'Precision lifecycle control for industrial tooling',
        icon: 'FaTools'
    }
]

export default { industriesData, modulesData, getIndustryById }
