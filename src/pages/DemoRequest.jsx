import { useParams, Link, useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaDownload, FaFileAlt, FaEnvelope, FaCheckCircle } from 'react-icons/fa'
import { getDemoModules } from '../data/demoModules'
import { getProductById } from '../data/products'

const DemoRequest = () => {
    const { productId } = useParams()
    const navigate = useNavigate()
    const demoData = getDemoModules(productId)
    const product = getProductById(productId)

    if (!demoData || !product) {
        return (
            <div className="pt-24 pb-20 text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-heading font-bold mb-4">Demo Not Available</h2>
                    <p className="text-slate-500 mb-8">The demo you're looking for doesn't exist.</p>
                    <Link to="/products" className="bg-emerald-500 text-white px-8 py-4 rounded-xl font-heading font-bold">View All Products</Link>
                </div>
            </div>
        )
    }

    const handleDownloadDemo = () => {
        alert(`Downloading ${product.shortName} Demo Brochure...`)
    }

    const handleRequestDemo = (e) => {
        e.preventDefault()
        alert('Demo request submitted! Our team will contact you shortly.')
    }

    return (
        <div className="pt-10 pb-20 bg-transparent">
            {/* Header */}
            <section className="bg-transparent py-12 text-white relative overflow-hidden rounded-b-[60px]">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 to-brand-cyan/10 pointer-events-none"></div>
                <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
                    <div className="w-full flex justify-start">
                        <Link
                            to={`/products/${productId}`}
                            className="group flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em] mb-12 hover:text-brand-cyan hover:bg-white/10 transition-all"
                        >
                            <FaArrowLeft className="group-hover:-translate-x-2 transition-transform duration-300" /> Back to Product
                        </Link>
                    </div>

                    <h1 className="text-3xl sm:text-5xl md:text-7xl font-heading font-bold mb-6 tracking-tighter leading-tight" style={{ color: product.themeColor || "#ffffff" }}>
                        {demoData.productName}
                    </h1>
                    <p className="text-brand-cyan font-heading font-bold uppercase tracking-[0.4em] text-xs">Explore detailed module structure and capabilities</p>
                </div>
            </section>

            {/* Module Structure */}
            <section className="py-20 lg:py-10 bg-transparent">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-20">
                        <span className="inline-block px-4 py-1.5 bg-brand-blue/10 text-brand-cyan rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-6 border border-white/10">Architecture</span>
                        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4 tracking-tighter text-white">Module <span className="text-gradient">Structure</span></h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">Comprehensive breakdown of features and capabilities designed for industrial scale.</p>
                    </div>

                    <div className="max-w-5xl mx-auto space-y-12">
                        {demoData.modules.map((module, index) => (
                            <div key={index} className="bg-white/5 backdrop-blur-md rounded-[40px] border border-white/10 overflow-hidden group hover:bg-white/10 transition-colors duration-500">
                                <div className="bg-white/5 p-8 border-b border-white/10 flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-brand-cyan border border-white/10">
                                        <FaFileAlt />
                                    </div>
                                    <h3 className="text-2xl font-heading font-bold text-white">{module.name}</h3>
                                </div>

                                <div className="p-8 md:p-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {module.children.map((child, childIndex) => (
                                        <div key={childIndex} className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <FaCheckCircle className="text-brand-cyan text-lg shrink-0" />
                                                <h4 className="font-heading font-bold text-slate-200">{child.name}</h4>
                                            </div>
                                            <p className="text-slate-400 text-sm leading-relaxed">{child.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Highlight */}
            <section className="py-20 bg-transparent">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl font-heading font-bold mb-12 text-white">Additional <span className="text-gradient">Highlights</span></h2>
                    <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                        {demoData.features.map((feature, index) => (
                            <div key={index} className="px-6 py-3 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-3 text-slate-300 font-bold text-sm hover:bg-white/10 transition-all">
                                <FaCheckCircle className="text-brand-cyan" />
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Action Section */}
            <section className="py-10 bg-transparent">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto items-center">
                        {/* Download Demo */}
                        <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[40px] border border-white/10 flex flex-col items-center text-center group hover:bg-white/10 transition-all duration-500">
                            <div className="w-28 h-28 bg-brand-blue/20 text-brand-cyan rounded-2xl flex items-center justify-center text-2xl mb-6 border border-brand-cyan/20">
                                <FaDownload />
                            </div>
                            <h3 className="text-3xl font-heading font-bold mb-4 text-white">Download Demo Package</h3>
                            <p className="text-slate-400 mb-8 text-sm leading-relaxed italic border-l-4 border-brand-cyan pl-6 text-left">Get detailed PDF brochure with module information, screenshots, and pricing details.</p>
                            <button className="bg-brand-blue text-white w-full py-4 rounded-xl font-heading font-bold uppercase tracking-widest text-[10px] hover:bg-brand-cyan hover:text-brand-navy transition-all flex items-center justify-center gap-3" onClick={handleDownloadDemo}>
                                <FaDownload /> Download Demo PDF
                            </button>
                        </div>

                        {/* Request Demo */}
                        <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[40px] text-white flex flex-col items-center border border-white/10 group hover:bg-white/10 transition-all duration-500">
                            <div className="w-16 h-16 bg-white/10 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 border border-white/10">
                                <FaEnvelope />
                            </div>
                            <h3 className="text-2xl font-heading font-bold mb-3 text-white">Request Live Demo</h3>
                            <p className="text-slate-400 mb-8 text-sm text-center">Schedule a personalized demonstration with our product experts</p>

                            <form className="w-full space-y-10" onSubmit={handleRequestDemo}>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <input type="text" placeholder="Full Name *" required className="w-full bg-white/5 border border-white/10 p-3.5 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan placeholder:text-slate-500 text-sm" />
                                    <input type="email" placeholder="Email *" required className="w-full bg-white/5 border border-white/10 p-3.5 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan placeholder:text-slate-500 text-sm" />
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <input type="text" placeholder="Company *" required className="w-full bg-white/5 border border-white/10 p-3.5 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan placeholder:text-slate-500 text-sm" />
                                    <input type="tel" placeholder="Phone" className="w-full bg-white/5 border border-white/10 p-3.5 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan placeholder:text-slate-500 text-sm" />
                                </div>
                                <select required className="w-full bg-white/5 border border-white/10 p-3.5 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan appearance-none cursor-pointer text-sm">
                                    <option value="" className="bg-brand-navy text-slate-300">Select Industry *</option>
                                    <option value="automotive" className="bg-brand-navy text-slate-300">Automotive</option>
                                    <option value="electronics" className="bg-brand-navy text-slate-300">Electronics</option>
                                    <option value="pharma" className="bg-brand-navy text-slate-300">Pharmaceutical</option>
                                    <option value="food" className="bg-brand-navy text-slate-300">Food & Beverage</option>
                                    <option value="other" className="bg-brand-navy text-slate-300">Other</option>
                                </select>
                                <textarea placeholder="Message / Requirements" rows="2" className="w-full bg-white/5 border border-white/10 p-3.5 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan placeholder:text-slate-500 text-sm"></textarea>
                                <button type="submit" className="w-full bg-white/10 border border-white/20 text-white py-4 rounded-xl font-heading font-bold uppercase tracking-widest text-[10px] hover:bg-white hover:text-brand-navy transition-all flex items-center justify-center gap-3">
                                    <FaEnvelope /> Request Demo
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default DemoRequest
