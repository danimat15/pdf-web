import React from 'react';
import { FileHeart, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'PRODUCT',
      links: ['Home', 'Features', 'Pricing', 'Tools', 'FAQ']
    },
    {
      title: 'RESOURCES',
      links: ['Desktop App', 'Mobile App', 'API', 'Documentation', 'Blog']
    },
    {
      title: 'SOLUTIONS',
      links: ['Business', 'Education', 'Developers', 'Enterprise']
    },
    {
      title: 'LEGAL',
      links: ['Security', 'Privacy Policy', 'Terms & Conditions', 'Cookies']
    },
    {
      title: 'COMPANY',
      links: ['About Us', 'Contact Us', 'Careers', 'Press Kit']
    }
  ];

  return (
    <footer className="relative mt-20 border-t border-purple-500/20">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-black pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 py-12">
        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-purple-400 font-bold mb-4 text-sm">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-purple-500/20">
          {/* Logo & Copyright */}
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
              <FileHeart className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-lg font-bold">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Galaxy</span>
                <span className="text-white">PDF</span>
              </div>
              <p className="text-xs text-gray-500">© 2025 • Your PDF Editor</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center items-center gap-8 mt-8 pt-8 border-t border-purple-500/10">
          <div className="text-center">
            <div className="text-purple-400 font-bold text-sm">ISO 27001</div>
            <div className="text-gray-500 text-xs">Certified</div>
          </div>
          <div className="text-center">
            <div className="text-purple-400 font-bold text-sm">256-bit</div>
            <div className="text-gray-500 text-xs">SSL Secure</div>
          </div>
          <div className="text-center">
            <div className="text-purple-400 font-bold text-sm">GDPR</div>
            <div className="text-gray-500 text-xs">Compliant</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
