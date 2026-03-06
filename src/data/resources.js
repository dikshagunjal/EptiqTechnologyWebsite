export const resources = {
    whitepapers: [
        {
            id: 'wp-industry40',
            title: 'The Ultimate Guide to Industry 4.0 Transformation',
            description: 'Comprehensive 45-page guide covering digital transformation strategies, technologies, and implementation roadmaps for manufacturing excellence.',
            category: 'Digital Transformation',
            pages: 45,
            fileSize: '4.2 MB',
            topics: ['Industry 4.0', 'Digital Transformation', 'Smart Manufacturing', 'IoT'],
            downloadUrl: '#'
        },
        {
            id: 'wp-mes-roi',
            title: 'Maximizing MES ROI: Best Practices & Benchmarks',
            description: 'Data-driven insights into MES implementation success factors, ROI calculations, and performance benchmarks from 100+ manufacturers.',
            category: 'MES',
            pages: 32,
            fileSize: '3.1 MB',
            topics: ['MES', 'ROI', 'Best Practices', 'KPIs'],
            downloadUrl: '#'
        },
        {
            id: 'wp-predictive-maintenance',
            title: 'Predictive Maintenance with Industrial IoT',
            description: 'Technical guide to implementing predictive maintenance using IoT sensors, machine learning, and analytics to reduce unplanned downtime.',
            category: 'IoT & Maintenance',
            pages: 28,
            fileSize: '2.8 MB',
            topics: ['Predictive Maintenance', 'IoT', 'Machine Learning', 'CMMS'],
            downloadUrl: '#'
        },

        {
            id: 'wp-quality-compliance',
            title: 'Quality Management & Regulatory Compliance',
            description: 'Complete guide to implementing quality systems that ensure compliance with ISO 9001, FDA 21 CFR Part 11, and IATF 16949 standards.',
            category: 'Quality & Compliance',
            pages: 42,
            fileSize: '3.9 MB',
            topics: ['QMS', 'Compliance', 'ISO 9001', 'FDA', 'IATF 16949'],
            downloadUrl: '#'
        }
    ],
    videos: [
        {
            id: 'vid-mes-demo',
            title: 'MES System Complete Product Demo',
            description: 'Full walkthrough of our MES solution showcasing shop floor tracking, quality management, and real-time analytics.',
            duration: '15:32',
            category: 'Product Demo',
            topics: ['MES', 'Product Demo'],
            thumbnailUrl: '#',
            videoUrl: '#'
        },
        {
            id: 'vid-customer-story',
            title: 'Customer Success Story: Automotive Manufacturing',
            description: 'Hear how Premium Auto Components achieved 42% efficiency improvement with our MES implementation.',
            duration: '8:45',
            category: 'Customer Story',
            topics: ['Case Study', 'Automotive', 'MES'],
            thumbnailUrl: '#',
            videoUrl: '#'
        },
        {
            id: 'vid-iot-platform',
            title: 'Industrial IoT Platform Overview',
            description: 'Introduction to our IoT platform capabilities including device connectivity, predictive analytics, and asset management.',
            duration: '12:18',
            category: 'Product Overview',
            topics: ['IoT', 'Predictive Maintenance', 'Analytics'],
            thumbnailUrl: '#',
            videoUrl: '#'
        },
        {
            id: 'vid-getting-started',
            title: 'Getting Started with Digital Transformation',
            description: 'Expert webinar on planning and executing a successful digital transformation journey in manufacturing.',
            duration: '45:00',
            category: 'Webinar',
            topics: ['Digital Transformation', 'Strategy', 'Best Practices'],
            thumbnailUrl: '#',
            videoUrl: '#'
        }
    ],
    datasheets: [
        {
            id: 'ds-mes',
            title: 'MES - Manufacturing Execution System Datasheet',
            description: 'Technical specifications, features, and system requirements for our MES solution.',
            product: 'MES',
            pages: 4,
            fileSize: '1.2 MB',
            downloadUrl: '#'
        },
        {
            id: 'ds-iot',
            title: 'Industrial IoT Platform Datasheet',
            description: 'Complete technical overview of IoT platform capabilities, supported protocols, and deployment options.',
            product: 'IoT',
            pages: 6,
            fileSize: '1.8 MB',
            downloadUrl: '#'
        },
        {
            id: 'ds-erp',
            title: 'ERP for Manufacturing Datasheet',
            description: 'Comprehensive feature list and technical specifications for our manufacturing ERP solution.',
            product: 'ERP',
            pages: 8,
            fileSize: '2.1 MB',
            downloadUrl: '#'
        },
        {
            id: 'ds-wms',
            title: 'WMS - Warehouse Management Datasheet',
            description: 'Technical details on warehouse management capabilities, integrations, and deployment models.',
            product: 'WMS',
            pages: 5,
            fileSize: '1.5 MB',
            downloadUrl: '#'
        },
        {
            id: 'ds-qms',
            title: 'QMS - Quality Management Datasheet',
            description: 'Feature overview and compliance capabilities of our quality management system.',
            product: 'QMS',
            pages: 6,
            fileSize: '1.7 MB',
            downloadUrl: '#'
        }
    ],
    guides: [
        {
            id: 'guide-implementation',
            title: 'MES Implementation Quick Start Guide',
            description: 'Step-by-step guide to planning and executing a successful MES implementation project.',
            category: 'Implementation',
            pages: 24,
            fileSize: '2.4 MB',
            downloadUrl: '#'
        },
        {
            id: 'guide-integration',
            title: 'System Integration Best Practices',
            description: 'Technical guide for integrating MES, ERP, IoT, and other systems in your technology stack.',
            category: 'Integration',
            pages: 18,
            fileSize: '1.9 MB',
            downloadUrl: '#'
        },
        {
            id: 'guide-user',
            title: 'User Training & Adoption Guide',
            description: 'Comprehensive training materials and change management strategies for successful user adoption.',
            category: 'Training',
            pages: 32,
            fileSize: '3.2 MB',
            downloadUrl: '#'
        }
    ]
}

export const getAllResources = () => {
    return [
        ...resources.whitepapers.map(r => ({ ...r, type: 'whitepaper' })),
        ...resources.videos.map(r => ({ ...r, type: 'video' })),
        ...resources.datasheets.map(r => ({ ...r, type: 'datasheet' })),
        ...resources.guides.map(r => ({ ...r, type: 'guide' }))
    ]
}

export const getResourcesByCategory = (category) => {
    const all = getAllResources()
    return all.filter(r => r.category?.toLowerCase() === category.toLowerCase())
}

export const getResourcesByTopic = (topic) => {
    const all = getAllResources()
    return all.filter(r => r.topics?.some(t => t.toLowerCase().includes(topic.toLowerCase())))
}

export default resources
