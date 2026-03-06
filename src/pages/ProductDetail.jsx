import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaCheckCircle, FaIndustry, FaMicrochip, FaRobot, FaChartLine } from 'react-icons/fa'
import { getProductById } from '../data/products'

const iconMap = {
    FaIndustry,
    FaMicrochip,
    FaRobot,
    FaChartLine
}

const ProductDetail = () => {
    const { productId } = useParams()
    const navigate = useNavigate()
    const product = getProductById(productId)

    if (!product) {
        return (
            <div className="pt-24 pb-20 text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-heading font-bold mb-4">Product Not Found</h2>
                    <p className="text-slate-500 mb-8">The product you're looking for doesn't exist.</p>
                    <Link to="/products" className="bg-brand-blue text-white px-8 py-4 rounded-xl font-heading font-bold uppercase tracking-widest text-xs hover:bg-brand-navy transition-all">View All Products</Link>
                </div>
            </div>
        )
    }

    const Icon = iconMap[product.icon] || FaIndustry

    return (
        <div className="pt-10 pb-20 bg-transparent">
            {/* Hero Section */}
            <section className="bg-transparent py-10 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-blue/10 via-transparent to-transparent opacity-50"></div>
                <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
                    <div className="w-full flex justify-start">
                        <button
                            className="group flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em] mb-12 hover:text-brand-cyan hover:bg-white/10 transition-all"
                            onClick={() => navigate(-1)}
                        >
                            <FaArrowLeft className="group-hover:-translate-x-2 transition-transform duration-300" /> Return to Platforms
                        </button>
                    </div>

                    <div
                        className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-5xl mb-10 border border-white/20"
                        style={{ color: product.themeColor || "#00f3ff" }}
                    >
                        <Icon />
                    </div>
                    <h1
                        className="text-3xl md:text-6xl font-heading font-bold mb-6 tracking-tighter leading-tight"
                        style={{ color: product.themeColor || "#ffffff" }}
                    >
                        {product.name}
                    </h1>
                    <span
                        className="inline-block px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.4em] mb-10 border"
                        style={{
                            backgroundColor: `${product.themeColor}15`,
                            color: product.themeColor,
                            borderColor: `${product.themeColor}30`
                        }}
                    >
                        {product.tagline}
                    </span>
                    <p className="text-slate-400 text-sm md:text-base max-w-3xl mb-12 leading-relaxed">{product.description}</p>

                    <div className="flex flex-col sm:flex-row gap-6">
                        <Link
                            to={`/demo/${productId}`}
                            className="text-white px-12 py-5 rounded-2xl font-heading font-bold uppercase tracking-[0.2em] text-xs hover:bg-white transition-all hover:text-brand-navy"
                            style={{
                                backgroundColor: product.themeColor || "#0066FF"
                            }}
                        >
                            Request Technical Demo
                        </Link>
                        <Link to="/contact" className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-12 py-5 rounded-2xl font-heading font-bold uppercase tracking-[0.2em] text-xs hover:bg-white/10 transition-all font-primary">
                            Inquire with Sales
                        </Link>
                    </div>
                </div>
                <div
                    className="absolute bottom-0 left-0 w-full h-[1px]"
                    style={{ background: `linear-gradient(to right, transparent, ${product.themeColor || "#00f3ff"}33, transparent)` }}
                ></div>
            </section>

            {/* Features Section */}
            {/* <section className="py-16 lg:py-4 overflow-hidden bg-transparent">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-1.5 bg-brand-blue/10 text-brand-blue rounded-full text-[9px] font-bold uppercase tracking-[0.3em] mb-8">Platform Capabilities</span>
                        <h2 className="text-3xl md:text-6xl font-heading font-bold mb-4 tracking-tighter text-white">Functional <span className="text-gradient">Scope</span></h2>
                        <p className="text-slate-400 text-base">Comprehensive architectural modules designed for industrial throughput.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {product.features.map((feature, index) => (
                            <div key={index} className="bg-white/5 backdrop-blur-md p-8 rounded-[32px] border border-white/10 flex items-center gap-4 group hover:bg-white/10 hover:border-brand-blue/20 transition-all">
                                <div className="w-10 h-10 rounded-xl bg-white/10 text-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all">
                                    <FaCheckCircle className="text-sm" />
                                </div>
                                <span className="font-bold text-slate-300 tracking-tight">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* Benefits Section */}
            {/* <section className="py-16 bg-transparent relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-24">
                        <span className="inline-block px-5 py-2 bg-white/5 text-brand-cyan rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-10 border border-white/10">Strategic Outcomes</span>
                        <h2 className="text-3xl md:text-6xl font-heading font-bold mb-10 text-white tracking-tighter">Operational <span className="text-brand-cyan">Impact</span></h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {product.benefits.map((benefit, index) => (
                            <div key={index} className="bg-white/5 backdrop-blur-md border border-white/10 p-12 rounded-[50px] group hover:bg-white/10 transition-all duration-500 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full -mr-12 -mt-12 transition-transform duration-700 group-hover:scale-150"></div>
                                <div className="w-14 h-14 bg-brand-blue/20 text-brand-cyan rounded-2xl flex items-center justify-center text-2xl mb-8 border border-brand-cyan/20 group-hover:bg-brand-blue group-hover:text-white transition-all duration-500">
                                    <FaCheckCircle />
                                </div>
                                <p className="text-slate-300 font-bold leading-relaxed text-base group-hover:text-white transition-colors">{benefit}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* Industries Section */}
            {/* <section className="py-16 lg:py-10 bg-transparent">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-heading font-bold mb-4 text-white">Industries <span className="text-gradient">Served</span></h2>
                        <p className="text-slate-400">Tailored solutions for your specific industry</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4">
                        {product.industries.map((industry, index) => (
                            <div key={index} className="px-8 py-4 bg-white/5 backdrop-blur-md text-slate-300 rounded-2xl font-heading font-bold uppercase text-xs tracking-widest border border-white/10">
                                {industry}
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* SEO Content Section - Premium Split Layout */}
            {product.seoContent && (
                <section className="py-24 bg-transparent">
                    <div className="container mx-auto px-6">
                        <div className="space-y-32">
                            {product.seoContent.map((section, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: index * 0.1 }}
                                    className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-24 ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}
                                >
                                    {/* Text Content */}
                                    <div className="lg:w-1/2 text-left">
                                        <div className="flex items-center gap-4 mb-8">
                                            <span className="text-brand-blue font-heading font-black text-2xl opacity-20">0{index + 1}</span>
                                            <div className="h-[1px] w-12 bg-brand-blue/30"></div>
                                        </div>
                                        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-10 text-white tracking-tight leading-tight">
                                            {section.heading}
                                        </h2>
                                        <div className="space-y-6">
                                            {section.text.split('\n\n').map((paragraph, i) => (
                                                <p key={i} className="text-slate-400 text-lg leading-relaxed font-sans">
                                                    {paragraph}
                                                </p>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Visual Accent Card */}
                                    <div className="lg:w-1/2 w-full">
                                        <div className="relative group">
                                            {/* Glow effect */}
                                            <div className="absolute inset-0 bg-brand-blue/10 blur-[80px] rounded-full scale-75 group-hover:scale-100 transition-transform duration-1000"></div>

                                            <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 p-12 md:p-20 rounded-[4rem] overflow-hidden">
                                                <div className="absolute top-0 right-0 p-8">
                                                    <span className="text-9xl font-heading font-black text-white/5 select-none">0{index + 1}</span>
                                                </div>
                                                <div className="relative z-10">
                                                    <div className="w-20 h-2 bg-brand-blue rounded-full mb-8"></div>
                                                    <p className="text-white font-heading font-bold text-xl uppercase tracking-widest opacity-40">System Architecture</p>
                                                    <p className="text-brand-cyan font-bold text-xs uppercase tracking-[0.5em] mt-2">Operational Insight</p>
                                                </div>

                                                {/* Decorative elements */}
                                                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-blue/20 to-transparent"></div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Section */}
            <section className="py-10 lg:py-10 px-6 bg-transparent">
                <div className="container mx-auto max-w-5xl">
                    <div className="bg-white/5 backdrop-blur-xl p-12 md:p-20 rounded-[60px] text-center text-white relative overflow-hidden group border border-white/10">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 rounded-full -mr-32 -mt-32 blur-3xl transition-transform duration-1000 group-hover:scale-150"></div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 tracking-tighter">Ready to See <span className="text-gradient">{product.shortName}</span> in Action?</h2>
                        <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">Request a personalized demo and discover how our solution can transform your operations</p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <Link to={`/demo/${productId}`} className="bg-brand-blue text-white px-10 py-5 rounded-2xl font-heading font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-cyan hover:text-brand-navy transition-all">
                                Get Live Demo
                            </Link>
                            <Link to="/contact" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-2xl font-heading font-bold uppercase tracking-[0.2em] text-xs hover:bg-white/20 transition-all">
                                Talk to Expert
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ProductDetail
