export const caseStudies = [
    {
        id: 'automotive-mes',
        title: 'Automotive Parts Manufacturer Achieves 42% Efficiency Gain',
        industry: 'Automotive',
        product: 'MES - Manufacturing Execution System',
        client: 'Premium Auto Components Ltd.',
        challenge: 'A tier-1 automotive parts manufacturer struggled with production visibility, quality tracking, and compliance reporting across three production lines processing 500+ daily work orders.',
        solution: 'Implemented comprehensive MES solution with real-time production tracking, SPC-based quality control, and automated compliance reporting integrated with their existing ERP system.',
        results: [
            '42% increase in overall production efficiency',
            '60% reduction in quality defects through SPC',
            '99.8% traceability compliance for automotive standards',
            'Real-time OEE visibility across all production lines'
        ],
        metrics: {
            implementation: '6 weeks',
            roi: '8 months',
            usersSaved: '2,400 hours/year',
            costSavings: '$450,000/year'
        },
        quote: 'The MES system transformed our shop floor operations. We now have complete visibility and control over our production processes.',
        quoteAuthor: 'Manufacturing Director',
        tags: ['MES', 'Automotive', 'Quality Control', 'Traceability']
    },
    {
        id: 'pharma-qms',
        title: 'Pharmaceutical Manufacturer Achieves 100% FDA Compliance',
        industry: 'Pharmaceutical',
        product: 'QMS - Quality Management System',
        client: 'BioPharma Solutions Inc.',
        challenge: 'Pharmaceutical manufacturer needed to streamline quality processes, manage CAPA workflows, and ensure FDA 21 CFR Part 11 compliance across multiple facilities.',
        solution: 'Deployed enterprise QMS with electronic batch records, automated CAPA management, document control with electronic signatures, and integrated audit management.',
        results: [
            '100% compliance in FDA audits',
            '65% reduction in quality incidents',
            '50% faster CAPA resolution time',
            '99.5% first-pass yield improvement'
        ],
        metrics: {
            implementation: '10 weeks',
            roi: '12 months',
            usersSaved: '3,600 hours/year',
            costSavings: '$680,000/year'
        },
        quote: 'Our QMS implementation not only ensured regulatory compliance but dramatically improved our quality processes and product consistency.',
        quoteAuthor: 'VP of Quality',
        tags: ['QMS', 'Pharma', 'Compliance', 'FDA']
    },
    {
        id: 'distribution-wms',
        title: 'Distributor Reduces Order Fulfillment Time by 45%',
        industry: 'Distribution',
        product: 'WMS - Warehouse Management System',
        client: 'National Distribution Partners',
        challenge: 'Multi-warehouse distributor faced challenges with inventory accuracy, orch fulfillment speed, and space utilization across 5 warehouse locations processing 10,000+ orders daily.',
        solution: 'Implemented cloud-based WMS with barcode scanning, wave picking optimization, automated replenishment, and real-time inventory synchronization across all locations.',
        results: [
            '45% faster order fulfillment',
            '98% inventory accuracy (up from 82%)',
            '30% better space utilization',
            '40% reduction in stock-outs'
        ],
        metrics: {
            implementation: '8 weeks',
            roi: '6 months',
            usersSaved: '5,200 hours/year',
            costSavings: '$820,000/year'
        },
        quote: 'The WMS solution helped us scale our operations while maintaining accuracy and speed. Customer satisfaction has never been higher.',
        quoteAuthor: 'Operations Manager',
        tags: ['WMS', 'Distribution', 'Logistics', 'Inventory']
    },
    {
        id: 'electronics-plm',
        title: 'Electronics Manufacturer Cuts Time-to-Market by 50%',
        industry: 'Electronics',
        product: 'PLM - Product Lifecycle Management',
        client: 'TechElectron Systems',
        challenge: 'Consumer electronics manufacturer needed better product development coordination, BOM management, and engineering change control for 200+ active product lines.',
        solution: 'Deployed PLM solution with CAD integration, multi-level BOM management, ECO workflow automation, and supplier collaboration portal for co-design initiatives.',
        results: [
            '50% faster time-to-market for new products',
            '35% reduction in engineering changes',
            '40% improvement in cross-functional collaboration',
            '25% lower product development costs'
        ],
        metrics: {
            implementation: '12 weeks',
            roi: '10 months',
            usersSaved: '4,800 hours/year',
            costSavings: '$1,200,000/year'
        },
        quote: 'PLM enabled us to innovate faster and bring products to market ahead of competitors, which is critical in our industry.',
        quoteAuthor: 'VP of Engineering',
        tags: ['PLM', 'Electronics', 'Product Development', 'Innovation']
    },
    {
        id: 'utilities-iot',
        title: 'Utility Company Reduces Equipment Downtime by 60%',
        industry: 'Utilities',
        product: 'Industrial IoT Platform',
        client: 'Regional Power & Utilities',
        challenge: 'Electric utility managing 500+ substations and transmission assets needed predictive maintenance capabilities and real-time asset health monitoring to reduce outages.',
        solution: 'Implemented IoT platform with sensor integration, predictive analytics, remote monitoring dashboards, and automated alert systems for critical equipment.',
        results: [
            '60% reduction in unplanned equipment downtime',
            '35% energy efficiency improvement',
            'Predictive insights 2-4 weeks ahead of failures',
            '99.5% asset uptime achieved'
        ],
        metrics: {
            implementation: '14 weeks',
            roi: '9 months',
            usersSaved: '6,400 hours/year',
            costSavings: '$2,100,000/year'
        },
        quote: 'The IoT platform gave us unprecedented visibility into our asset health. We can now predict and prevent failures before they impact customers.',
        quoteAuthor: 'Asset Management Director',
        tags: ['IoT', 'Utilities', 'Predictive Maintenance', 'Energy']
    },
    {
        id: 'food-erp',
        title: 'Food Manufacturer Improves Planning Accuracy by 45%',
        industry: 'Food & Beverage',
        product: 'ERP for Manufacturing',
        client: 'Fresh Foods Processing',
        challenge: 'Food processing company with complex recipes, short shelf-life products, and seasonal demand patterns needed better planning, inventory control, and cost tracking.',
        solution: 'Deployed manufacturing ERP with recipe management, shelf-life tracking, demand forecasting, lot traceability, and real-time financial costing.',
        results: [
            '45% improvement in production planning accuracy',
            '30% reduction in inventory holding costs',
            '25% reduction in food waste',
            'Complete lot-to-lot traceability'
        ],
        metrics: {
            implementation: '16 weeks',
            roi: '14 months',
            usersSaved: '3,200 hours/year',
            costSavings: '$950,000/year'
        },
        quote: 'The ERP system unified our operations from planning to production to distribution. We have complete control and visibility across the business.',
        quoteAuthor: 'COO',
        tags: ['ERP', 'Food & Beverage', 'Planning', 'Traceability']
    }
]

export const getCaseStudyById = (id) => {
    return caseStudies.find(cs => cs.id === id)
}

export const getCaseStudiesByIndustry = (industry) => {
    return caseStudies.filter(cs => cs.industry.toLowerCase().includes(industry.toLowerCase()))
}

export const getCaseStudiesByProduct = (product) => {
    return caseStudies.filter(cs => cs.product.toLowerCase().includes(product.toLowerCase()))
}

export default caseStudies
