import React from 'react';
import { motion } from 'framer-motion';
import { FaCogs, FaProjectDiagram, FaCloud, FaShieldAlt, FaChartBar, FaArrowRight, FaMobile, FaChromecast, FaDatabase, FaIndustry, FaUsers } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import FlipCard from '../components/FlipCard';

const Services = () => {
  const serviceList = [
    {
      icon: <FaChromecast />,
      title: "Web Development",
      description: "Scale-ready web architectures designed for enterprise-grade performance, high availability, and seamless cross-platform synchronization.",
      image: "/images/webdev.png",
      link: "/services/web-development",
      themeColor: "#62109F"
    },
    {
      icon: <FaMobile />,
      title: "Mobile App Development",
      description: "Cloud-native mobile ecosystems engineered for high throughput, featuring bi-directional data sync and military-grade security protocols.",
      image: "/images/mobiledev.png",
      link: "/services/mobile-development",
      themeColor: "#DC0E0E"
    },
    {
      icon: <FaProjectDiagram />,
      title: "Development and Integration",
      description: "Modular enterprise architectures that unify legacy systems with modern cloud frameworks, ensuring seamless data flow across the organization.",
      image: "/images/devint.png",
      link: "/services/dev-integration",
      themeColor: "#FE6244"
    },
    {
      icon: <FaCogs />,
      title: "Industrial Automation",
      description: "End-to-end automation of production lines using PLC, SCADA, and robotics architectures to maximize floor throughput and operational resilience.",
      image: "/images/industrialauto.png",
      link: "/services/industrial-automation",
      themeColor: "#62109F"
    },
    {
      icon: <FaDatabase />,
      title: "IOT Industrial",
      description: "Unified machine-to-cloud architectures providing real-time telemetry, predictive maintenance, and enterprise-wide asset intelligence.",
      image: "/images/iot-industrial.png",
      link: "/services/industrial-iot",
      themeColor: "#DC0E0E"
    },
    {
      icon: <FaIndustry />,
      title: "IT Consultancy",
      description: "Strategic technology roadmaps designed for industrial scale, ensuring long-term resilience and architectural alignment with Industry 4.0 standards.",
      image: "/images/itconsult.png",
      link: "/services/it-consultancy",
      themeColor: "#FE6244"
    },
    {
      icon: <FaUsers />,
      title: "Hire Developers",
      description: "Access elite engineering talent on-demand. Scale your team with senior developers specialized in enterprise-grade web, mobile, and industrial software stacks.",
      image: "/images/hiredev.png",
      link: "/services/hire-developers",
      themeColor: "#62109F"
    },
    {
      icon: <FaChartBar />,
      title: "Digital Marketing",
      description: "Data-driven growth strategies for the industrial sector, leveraging precise market intelligence and high-impact digital presence optimization.",
      image: "/images/digitalmarketing.png",
      link: "/services/digital-marketing",
      themeColor: "#DC0E0E"
    }
  ];

  return (
    <div className="bg-transparent">
      {/* Hero Section */}
      <section className="relative pt-32 pb-5 overflow-hidden bg-transparent">
        <div className="container relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block px-4 py-1.5 bg-brand-blue/10 text-brand-cyan border border-brand-blue/20 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
              Our Capabilities
            </span>
            <h1 className="text-4xl md:text-7xl font-heading font-bold text-white mb-8 leading-tight">
              Future-Ready <span className="text-gradient">Architectures</span>
            </h1>
            <p className="text-slate-400 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
              We engineer high-impact technology frameworks that transform industrial operations through data-driven intelligence and modular automation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 auto-rows-fr">
            {serviceList.map((service, index) => {
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="lg:col-span-3 h-full"
                >
                  <FlipCard {...service} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Detail Section */}
      <section className="section-padding bg-brand-navy/30 backdrop-blur-md border-y border-white/5">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white leading-tight">
                Modular Approach to <br /><span className="text-brand-cyan border-b-4 border-brand-cyan/20 pb-2">Industrial Digitization</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Rather than complex monolithic replacements, we deploy modular platforms that integrate with your existing infrastructure, allowing for ROI-positive incremental transformation.
              </p>

              <div className="space-y-6">
                {[
                  { title: "Rapid Deployment", desc: "Proprietary frameworks that cut implementation time by 40% compared to traditional vendors." },
                  { title: "Open Interoperability", desc: "Native API support for SAP, Oracle, and other major enterprise ecosystems." },
                  { title: "Edge-First Design", desc: "Logic executes at the source to ensure 0ms latency for critical floor operations." }
                ].map((feat, i) => (
                  <div key={i} className="flex gap-5 group">
                    <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0 group-hover:bg-brand-blue group-hover:text-white transition-all">
                      <FaArrowRight className="text-xs" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">{feat.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80"
                alt="Digital Dashboard"
                className="rounded-[3rem] border border-white/10"
              />
              <div className="absolute -bottom-8 -right-8 bg-brand-navy/80 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 hidden md:block">
                <div className="text-3xl font-heading font-bold text-brand-cyan">99.9%</div>
                <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-1">Operational Uptime</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-transparent">
        <div className="container">
          <div className="bg-brand-blue rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="absolute top-0 left-0 bg-brand-cyan w-[400px] h-[400px] rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
            </div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-2xl text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                  Ready to <span className="text-brand-cyan">Digitize</span> Your Operations?
                </h2>
                <p className="text-white/80 text-lg leading-relaxed mb-4">
                  Connect with our team to explore how our modular services can be tailored to solve your unique operational bottlenecks.
                </p>
              </div>
              <Link
                to="/contact"
                className="bg-white text-brand-blue px-10 py-5 rounded-2xl font-heading font-bold uppercase tracking-widest text-sm hover:translate-y-[-5px] transition-all whitespace-nowrap"
              >
                Consult an Engineer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
