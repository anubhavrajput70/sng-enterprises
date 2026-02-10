import React from 'react';
import { Link } from 'react-router-dom';
import { HiPhone, HiMail, HiLocationMarker, HiGlobe } from 'react-icons/hi';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-darkgray text-neutral-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
<div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-neutral-white border-2 border-primary-gold transition-transform duration-300 group-hover:scale-105">
  <img
    src="/sng_logo.png"
    alt="SNG Enterprises Logo"
    className="w-full h-full object-cover"
  />
</div>
              </div>
              <div>
                <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-primary-gold">SNG ENTERPRISES</h3>
                <p className="text-xs text-primary-lightgold uppercase tracking-wider">
                  Industrial Solutions
                </p>
              </div>
            </div>
            <p className="text-neutral-lightgray text-sm leading-relaxed mb-6">
              Your trusted partner for premium plumbing, piping, and industrial system solutions. 
              Quality products, reliable service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-neutral-lightgray hover:text-primary-gold transition-colors" aria-label="Facebook">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-neutral-lightgray hover:text-primary-gold transition-colors" aria-label="Twitter">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-neutral-lightgray hover:text-primary-gold transition-colors" aria-label="LinkedIn">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-neutral-lightgray hover:text-primary-gold transition-colors" aria-label="Instagram">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-primary-gold">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-neutral-lightgray hover:text-primary-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-neutral-lightgray hover:text-primary-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-neutral-lightgray hover:text-primary-gold transition-colors">
                  Products & Brands
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-neutral-lightgray hover:text-primary-gold transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Brands */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-primary-gold">Our Brands</h4>
            <ul className="space-y-2 text-sm text-neutral-lightgray">
              <li>Astral Pipes</li>
              <li>Supreme</li>
              <li>Jindal Stainless (JSL)</li>
              <li>American Standard</li>
              <li>Grundfos</li>
              <li>Zero B</li>
              <li>Grohe</li>
              <li>ACO Systems</li>
              <li>KITEc</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-primary-gold">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <HiLocationMarker className="text-primary-gold text-xl mt-1 flex-shrink-0" />
                <span className="text-neutral-lightgray">
                  Verma Arcade, Near Hotel Sun Park Inn,<br />
                  GMS Road, Dehradun
                </span>
              </li>
              <li className="flex items-center gap-3">
                <HiPhone className="text-primary-gold text-xl flex-shrink-0" />
                <div className="text-neutral-lightgray">
                  <a href="tel:+918126931495" className="hover:text-primary-gold transition-colors block">
                    +91 8126931495
                  </a>
                  <a href="tel:+919718263460" className="hover:text-primary-gold transition-colors block">
                    +91 9718263460
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <HiMail className="text-primary-gold text-xl flex-shrink-0" />
                <a href="mailto:info@sngenterprise.com" className="text-neutral-lightgray hover:text-primary-gold transition-colors">
                  info@sngenterprise.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <HiGlobe className="text-primary-gold text-xl flex-shrink-0" />
                <a href="https://www.sngenterprise.com" className="text-neutral-lightgray hover:text-primary-gold transition-colors">
                  www.sngenterprise.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-gray">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-lightgray">
            <p>
              &copy; {currentYear} SNG ENTERPRISES. All rights reserved.
            </p>
            <p className="text-center">
              Contact: <span className="text-primary-gold">Deepak Rajput</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
