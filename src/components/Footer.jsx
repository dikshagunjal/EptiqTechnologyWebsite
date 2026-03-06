import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FaLinkedin,
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowRight
} from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
      { name: 'Our Services', path: '/services' },
      { name: 'Solutions', path: '/products' },
      { name: 'Careers', path: '/careers' },
      { name: 'Contact', path: '/contact' },
    ],
    solutions: [
      { name: 'MES Execution', path: '/products/mes-system' },
      { name: 'Industrial IoT', path: '/products/industrial-iot' },
      { name: 'Digital Twin', path: '/products/digital-twin' },
      { name: 'AI Analytics', path: '/products/ai-analytics' },
    ],
    support: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Cookie Policy', path: '/cookies' },
      { name: 'Sitemap', path: '/sitemap' },
    ]
  }

  return (
    <footer className="bg-transparent pt-10 pb-10 relative overflow-hidden border-t border-white/10">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-8">

          {/* Brand Column */}
          <div className="lg:col-span-2 text-center lg:text-left">
            <Link to="/" className="inline-block lg:-mt-16 mb-4 lg:mb-0">
              <img src="/images/eptiq2.png" alt="Eptiq Logo" className="h-24 sm:h-32 lg:h-40 w-auto" />
            </Link>
            <p className="text-white/50 lg:-mt-8 mb-8 leading-relaxed max-w-sm mx-auto lg:mx-0">
              Eptiq Technologies is at the forefront of the Industrial 4.0 revolution, providing cutting-edge MES, IoT, and AI solutions to modernize manufacturing globally.
            </p>
            <div className="flex justify-center lg:justify-start gap-4">
              {[
                { Icon: FaLinkedin, href: '#' },
                { Icon: FaTwitter, href: '#' },
                { Icon: FaFacebook, href: '#' },
                { Icon: FaInstagram, href: '#' }
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white hover:bg-brand-blue hover:text-white hover:-translate-y-1 transition-all border border-white/10 shadow-sm"
                >
                  <Icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h1 className="font-heading font-bold text-white text-lg uppercase tracking-wider mb-6">Company</h1>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-white/50 hover:text-brand-blue transition-colors flex items-center gap-2 group text-sm font-medium">
                    <FaArrowRight className="text-[10px] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all font-bold" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* <div>
            <h1 className="font-heading font-bold text-white text-lg uppercase tracking-wider mb-6">Solutions</h1>
            <ul className="space-y-4">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-white/50 hover:text-brand-blue transition-colors flex items-center gap-2 group text-sm font-medium">
                    <FaArrowRight className="text-[10px] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all font-bold" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          {/* Contact Column */}
          <div>
            <h1 className="font-heading font-bold text-white text-lg uppercase tracking-wider mb-6">Global HQ</h1>
            <ul className="space-y-4 text-white/50">
              <li className="flex gap-4">
                <FaMapMarkerAlt className="text-brand-blue mt-1 shrink-0" />
                <span className="text-sm">137, Gera's Imperium Rise Hinjawadi Phase II, Hinjawadi, Pune, Maharashtra 411057.</span>
              </li>
              <li className="flex gap-4">
                <FaPhone className="text-brand-blue mt-1 shrink-0" />
                <span className="text-sm">+91 95458 87885</span>
              </li>
              <li className="flex gap-4">
                <FaEnvelope className="text-brand-blue mt-1 shrink-0" />
                <span className="text-sm">info@eptiq.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-2 text-white/50">
          <p className="text-xs uppercase tracking-[0.2em] pt-5">
            &copy; {currentYear} Eptiq Technologies. All Rights Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 pt-5">
            {footerLinks.support.map((link) => (
              <Link key={link.name} to={link.path} className="text-[10px] md:text-xs uppercase tracking-widest hover:text-brand-blue transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
    </footer>
  )
}

export default Footer