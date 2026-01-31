import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  company: [
    { name: 'About Us', path: '/about' },
    { name: 'Our Team', path: '/about#team' },
    { name: 'News & Media', path: '/news' },
  ],
  products: [
    { name: 'Chipboard Panels', path: '/products' },
    { name: 'Technology', path: '/technology' },
    { name: 'Use Cases', path: '/products#use-cases' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img
                src="/assets/AgronaLogo.png"
                alt="Agrona Logo"
                className="h-12 w-auto"
              />
              <span className="text-2xl font-bold">Agrona</span>
            </Link>
            <p className="text-forest-200 text-sm leading-relaxed mb-6">
              Sustainable Materials. Sustainable Future.
              <br />
              Wood panels from agri-waste and bio-based resins.
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-forest-800 flex items-center justify-center hover:bg-forest-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-forest-800 flex items-center justify-center hover:bg-forest-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-forest-200 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-forest-200 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-forest-400 mt-0.5 flex-shrink-0" />
                <span className="text-forest-200 text-sm">
                  124 Othman Ibn Affan St.,<br />
                  Heliopolis, Cairo, Egypt
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-forest-400 mt-0.5 flex-shrink-0" />
                <span className="text-forest-200 text-sm">
                  Agrona Tech UG,<br />
                  Im Media Park 5, 50670 Köln
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-forest-400 flex-shrink-0" />
                <a
                  href="mailto:mohamad.kafafy@agrona.net"
                  className="text-forest-200 hover:text-white transition-colors text-sm"
                >
                  mohamad.kafafy@agrona.net
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-forest-400 flex-shrink-0" />
                <a
                  href="tel:+201022556562"
                  className="text-forest-200 hover:text-white transition-colors text-sm"
                >
                  +20 102 255 6562
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-forest-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-forest-300 text-sm">
              © {new Date().getFullYear()} Agrona. All rights reserved.
            </p>
            <p className="text-forest-400 text-xs">
              Green Based Composites - Transforming Agricultural Waste into Value
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
