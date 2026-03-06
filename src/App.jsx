import { Routes, Route, useLocation } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import DemoRequest from './pages/DemoRequest'
import IndustryDetail from './pages/IndustryDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import Careers from './pages/Careers'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import CookiePolicy from './pages/CookiePolicy'
import Sitemap from './pages/Sitemap'

function App() {
    const { scrollYProgress } = useScroll();
    const location = useLocation();

    // Distinct, non-overlapping Opacity Transforms for the background images
    const opacity1 = useTransform(scrollYProgress, [0, 0.3, 0.35], [1, 1, 0]);
    const opacity2 = useTransform(scrollYProgress, [0.3, 0.35, 0.65, 0.7], [0, 1, 1, 0]);
    const opacity3 = useTransform(scrollYProgress, [0.65, 0.7, 1], [0, 1, 1]);

    // Dynamic Text & Accent Colors based on background image
    const dynamicColor = useTransform(
        scrollYProgress,
        [0, 0.35, 0.7],
        ["#FFDEB9", "#ffffff", "#FFDEB9"] // Soft Cream -> White -> Soft Cream
    );

    const dynamicAccent = useTransform(
        scrollYProgress,
        [0, 0.35, 0.7],
        ["#62109F", "#DC0E0E", "#FE6244"] // Royal Purple -> Innovation Red -> Power Orange
    );

    return (
        <motion.div
            style={{
                "--text-dynamic": dynamicColor,
                "--brand-dynamic": dynamicAccent
            }}
            className="App selection:bg-brand-blue selection:text-white text-[var(--text-dynamic)] bg-transparent transition-colors duration-500"
        >
            {/* Premium Immersive Background Layer - Fixed and Non-Scrolling */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#020202]">

                {/* Image 1: Global Internet Concept */}
                <motion.div
                    style={{ opacity: opacity1 }}
                    className="absolute inset-0 z-0"
                >
                    <img
                        src="https://www.elsner.com/wp-content/uploads/2025/12/top-software-development-companies-2.webp"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0"></div>
                </motion.div>

                {/* Image 2: Global Communication Network */}
                <motion.div
                    style={{ opacity: opacity2 }}
                    className="absolute inset-0 z-0"
                >
                    <img
                        src="https://img.freepik.com/premium-vector/abstarct-electronic-background-network-technology_1406-490.jpg?semt=ais_rp_progressive&w=740&q=80"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0"></div>
                </motion.div>

                {/* Image 3: Earth with Glowing Lights */}
                <motion.div
                    style={{ opacity: opacity3 }}
                    className="absolute inset-0 z-0"
                >
                    <img
                        src="https://fastechitsolutions.com.au/wp-content/uploads/elementor/thumbs/Web-Development-qugkcbpq16emn277f940cawb6z5ru9fvbgul53pw5s.png"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0"></div>
                </motion.div>

                {/* High-Contrast Gradient Layer - Pins text to the dark left side while fading to image on the right */}
                <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#020202] via-[#020202]/90 to-transparent pointer-events-none"></div>
            </div>

            <div className="relative z-10 min-h-screen flex flex-col">
                <Header />
                <ScrollToTop />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/services/:serviceId" element={<ServiceDetail />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/products/:productId" element={<ProductDetail />} />
                        <Route path="/demo/:productId" element={<DemoRequest />} />
                        <Route path="/industries/:industryId" element={<IndustryDetail />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/careers" element={<Careers />} />
                        <Route path="/privacy" element={<PrivacyPolicy />} />
                        <Route path="/terms" element={<TermsOfService />} />
                        <Route path="/cookies" element={<CookiePolicy />} />
                        <Route path="/sitemap" element={<Sitemap />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </motion.div>
    )
}

export default App
