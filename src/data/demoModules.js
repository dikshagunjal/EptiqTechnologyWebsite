export const demoModules = {
    'mes-system': {
        productName: 'MES - Manufacturing Execution System',
        modules: [
            {
                name: 'Production Tracking',
                children: [
                    { name: 'Real-time Monitoring', description: 'Live production status and OEE metrics' },
                    { name: 'Work Order Management', description: 'Digital work instructions and execution' },
                    { name: 'Resource Allocation', description: 'Labor, machine, and material assignment' }
                ]
            },
            {
                name: 'Analytics Dashboard',
                children: [
                    { name: 'OEE Metrics', description: 'Availability, performance, quality tracking' },
                    { name: 'Production KPIs', description: 'Real-time production performance' },
                    { name: 'Custom Reports', description: 'Configurable reports and dashboards' }
                ]
            }
        ],
        features: [
            'Cloud & On-premise deployment options',
            'Mobile apps for operators and managers',
            'Integration with ERP and other systems',
            'Configurable workflows and business rules',
            'Multi-plant and multi-site support',
            'Role-based access control'
        ]
    },
    'pdi-system': {
        productName: 'PDI - Pre-Delivery Inspection System',
        modules: [
            {
                name: 'Inspection Management',
                children: [
                    { name: 'Digital Checklists', description: 'Interactive, model-specific inspection routines' },
                    { name: 'Photo/Video Capture', description: 'Attach visual evidence to every inspection point' },
                    { name: 'Real-time Reporting', description: 'Instant generation of digital inspection certificates' }
                ]
            },
            {
                name: 'Quality Assurance',
                children: [
                    { name: 'Defect Tracking', description: 'Log and track rectification of identified issues' },
                    { name: 'Compliance Checks', description: 'Automated verification against safety standards' },
                    { name: 'Root Cause Analytics', description: 'Identify recurring production quality trends' }
                ]
            },
            {
                name: 'Handover & Delivery',
                children: [
                    { name: 'Customer Handover', description: 'Digital sign-off and transfer documentation' },
                    { name: 'Last-mile Verification', description: 'Final check before shipping to end customer' },
                    { name: 'Signature Capture', description: 'Integrated digital signatures for compliance' }
                ]
            },
            {
                name: 'Administration',
                children: [
                    { name: 'Inspector Management', description: 'Performance tracking and workload planning' },
                    { name: 'Workflow Configurator', description: 'Easy updates to inspection protocols' },
                    { name: 'Mobile Sync', description: 'Offline capability for yard-based inspections' }
                ]
            }
        ],
        features: [
            'Standardized inspection protocols across all sites',
            'Reduced field service and warranty claims',
            'Immutable digital audit trail for liability protection',
            'Seamless integration with ERP and CRM systems',
            'Real-time visibility into shipping readiness',
            'Automated professional document generation'
        ]
    },
    'erp-manufacturing': {
        productName: 'ERP for Manufacturing',
        modules: [
            {
                name: 'Planning & Scheduling',
                children: [
                    { name: 'Master Production Schedule', description: 'Long-term production planning' },
                    { name: 'Material Requirements Planning', description: 'Automated MRP calculations' },
                    { name: 'Capacity Planning', description: 'Resource capacity analysis' }
                ]
            },
            {
                name: 'Inventory Management',
                children: [
                    { name: 'Stock Control', description: 'Real-time inventory tracking' },
                    { name: 'Warehouse Management', description: 'Location and bin management' },
                    { name: 'Lot Traceability', description: 'Full batch and serial tracking' }
                ]
            },
            {
                name: 'Supply Chain',
                children: [
                    { name: 'Procurement', description: 'Purchase orders and vendor management' },
                    { name: 'Logistics', description: 'Shipping and receiving operations' },
                    { name: 'Demand Planning', description: 'Forecast and demand management' }
                ]
            },
            {
                name: 'Finance & Costing',
                children: [
                    { name: 'General Ledger', description: 'Financial accounting' },
                    { name: 'Cost Analysis', description: 'Product costing and profitability' },
                    { name: 'Budget Management', description: 'Planning and variance analysis' }
                ]
            }
        ],
        features: [
            'Industry-specific templates',
            'Multi-currency and multi-language',
            'Workflow automation',
            'Document management',
            'Audit trail and compliance',
            'Mobile access'
        ]
    },
    'wms-system': {
        productName: 'WMS - Warehouse Management System',
        modules: [
            {
                name: 'Inventory Control',
                children: [
                    { name: 'Real-time Tracking', description: 'Live stock levels and locations' },
                    { name: 'Lot & Serial Management', description: 'Full traceability and expiry tracking' },
                    { name: 'Multi-location Support', description: 'Manage multiple warehouses' }
                ]
            },
            {
                name: 'Warehouse Operations',
                children: [
                    { name: 'Receiving & Put-away', description: 'Automated location assignment' },
                    { name: 'Picking & Packing', description: 'Wave and batch picking optimization' },
                    { name: 'Shipping & Loading', description: 'Carrier integration and dock management' }
                ]
            },
            {
                name: 'Automation Integration',
                children: [
                    { name: 'Barcode & RFID', description: 'Automated data capture' },
                    { name: 'WMS-WCS Interface', description: 'Control automation systems' },
                    { name: 'Voice Picking', description: 'Hands-free operations' }
                ]
            },
            {
                name: 'Analytics & Optimization',
                children: [
                    { name: 'Space Utilization', description: 'Optimize storage capacity' },
                    { name: 'Labor Management', description: 'Track productivity and efficiency' },
                    { name: 'Inventory Forecasting', description: 'Demand-driven replenishment' }
                ]
            }
        ],
        features: [
            'Cloud-native architecture',
            'Mobile warehouse apps',
            'Integration with ERP and TMS',
            'Advanced slotting algorithms',
            'Yard management',
            'Cross-docking capabilities'
        ]
    },
    'qms-system': {
        productName: 'QMS - Quality Management System',
        modules: [
            {
                name: 'Quality Control',
                children: [
                    { name: 'Inspection Planning', description: 'Define inspection criteria and plans' },
                    { name: 'SPC Charting', description: 'Real-time statistical process control' },
                    { name: 'Measurement Systems', description: 'Gauge R&R and calibration' }
                ]
            },
            {
                name: 'Non-Conformance Management',
                children: [
                    { name: 'NCR Tracking', description: 'Capture and track defects' },
                    { name: 'Root Cause Analysis', description: '5-Why and Fishbone analysis' },
                    { name: 'CAPA Workflow', description: 'Corrective and preventive actions' }
                ]
            },
            {
                name: 'Document Control',
                children: [
                    { name: 'Version Management', description: 'Track document revisions' },
                    { name: 'Approval Workflows', description: 'Multi-level approval routing' },
                    { name: 'Training Records', description: 'Link documents to training' }
                ]
            },
            {
                name: 'Compliance & Audits',
                children: [
                    { name: 'Audit Management', description: 'Plan and execute internal audits' },
                    { name: 'Certification Tracking', description: 'ISO/FDA compliance' },
                    { name: 'Supplier Quality', description: 'Vendor quality scorecards' }
                ]
            }
        ],
        features: [
            'FDA 21 CFR Part 11 compliant',
            'ISO 9001 and IATF 16949 templates',
            'Electronic signatures',
            'Integration with laboratory systems',
            'Risk-based quality management',
            'Customer complaint management'
        ]
    },
    'cmms-system': {
        productName: 'CMMS - Asset Maintenance System',
        modules: [
            {
                name: 'Asset Management',
                children: [
                    { name: 'Asset Registry', description: 'Complete asset hierarchy and details' },
                    { name: 'Asset Tracking', description: 'Location and status monitoring' },
                    { name: 'Lifecycle Management', description: 'From acquisition to disposal' }
                ]
            },
            {
                name: 'Maintenance Planning',
                children: [
                    { name: 'PM Scheduling', description: 'Time and meter-based maintenance' },
                    { name: 'Work Order Management', description: 'Create, assign, and track work' },
                    { name: 'Resource Planning', description: 'Labor, parts, and tools allocation' }
                ]
            },
            {
                name: 'Inventory & Parts',
                children: [
                    { name: 'Spare Parts Inventory', description: 'Track parts and stock levels' },
                    { name: 'Procurement', description: 'Purchase requisitions and orders' },
                    { name: 'Parts Catalog', description: 'Equipment parts cross-reference' }
                ]
            },
            {
                name: 'Analytics & Reporting',
                children: [
                    { name: 'Failure Analysis', description: 'MTBF and MTTR tracking' },
                    { name: 'Cost Tracking', description: 'Maintenance cost analysis' },
                    { name: 'Reliability Metrics', description: 'Equipment reliability dashboards' }
                ]
            }
        ],
        features: [
            'Mobile maintenance app',
            'IoT sensor integration',
            'Predictive maintenance alerts',
            'Vendor management',
            'Safety and compliance tracking',
            'Multi-site support'
        ]
    },
    'tool-management': {
        productName: 'Tool Management System',
        modules: [
            {
                name: 'Asset Tracking',
                children: [
                    { name: 'Digital Tool Registry', description: 'Complete database of all industrial assets' },
                    { name: 'Location Monitoring', description: 'Real-time tracking of tool whereabouts' },
                    { name: 'Checkout/Check-in', description: 'Automated logging of tool usage and users' }
                ]
            },
            {
                name: 'Maintenance & Calibration',
                children: [
                    { name: 'Calibration Schedules', description: 'Automated alerts for tool recalibration' },
                    { name: 'Wear Analytics', description: 'Predictive monitoring of tool lifecycle' },
                    { name: 'Machine Integration', description: 'Track tool performance on CNC/Automation lines' }
                ]
            },
            {
                name: 'Inventory Control',
                children: [
                    { name: 'Spare Parts Registry', description: 'Manage consumables and tool components' },
                    { name: 'Automated Reordering', description: 'Stock-level triggers for procurement' },
                    { name: 'Storage Integration', description: 'Connect with smart vending and storage units' }
                ]
            },
            {
                name: 'Performance Analytics',
                children: [
                    { name: 'Utilization Reports', description: 'Detailed insights into tool usage efficiency' },
                    { name: 'Cost Tracking', description: 'Monitor tooling spend and maintenance ROI' },
                    { name: 'Predictive Replacement', description: 'ML-based tool failure forecasting' }
                ]
            }
        ],
        features: [
            'Significant reduction in tooling procurement costs',
            'Eliminate machine downtime from missing tools',
            '100% compliance with calibration standards',
            'Standardization of technical tool data (speeds/feeds)',
            'Multi-plant tool inventory visibility',
            'Direct integration with CAD/CAM and ERP systems'
        ]
    }
}

export const getDemoModules = (productId) => {
    return demoModules[productId] || null
}

export default demoModules
