import { motion } from 'framer-motion';
import {
  Camera,
  Users,
  Play,
  ArrowUp,
  ArrowUpRight,
  Dumbbell,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const currentYear = new Date().getFullYear();

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Facilities', to: '/features' },
  { label: 'Programs', to: '/programs' },
  { label: 'Our Trainers', to: '/trainers' },
  { label: 'Membership', to: '/membership' },
  { label: 'Contact', to: '/contact' },
];

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/',
    icon: Camera,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/',
    icon: Users,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/',
    icon: Play,
  },
];

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-main">

          {/* BRAND */}
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/" className="footer-logo">
              <Dumbbell size={30} strokeWidth={2.3} />
              <span>
                IRON<span>VAULT</span>
              </span>
            </Link>

            <p>
              More than a gym. A place where discipline becomes strength
              and commitment becomes results.
            </p>

            <div className="footer-socials">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    href={social.href}
                    key={social.label}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* QUICK LINKS */}
          <div className="footer-links-column">
            <h3>QUICK LINKS</h3>

            {footerLinks.map((link) => (
              <Link to={link.to} key={link.label}>
                {link.label}
                <ArrowUpRight size={13} />
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="footer-cta">
            <span className="section-label">YOUR NEXT CHAPTER</span>

            <h3>
              STRONGER
              <br />
              STARTS HERE.
            </h3>

            <p>
              Take the first step towards a stronger, healthier version
              of yourself.
            </p>

            <Link to="/membership" className="footer-cta-btn">
              EXPLORE MEMBERSHIP
              <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <p>
            © {currentYear} IRONVAULT FITNESS. All rights reserved.
          </p>

          <p className="footer-credit">
            BUILT FOR STRENGTH. DESIGNED FOR EXCELLENCE.
          </p>

          <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            BACK TO TOP
            <ArrowUp size={17} />
          </button>
        </div>

      </div>
    </footer>
  );
}

export default Footer;