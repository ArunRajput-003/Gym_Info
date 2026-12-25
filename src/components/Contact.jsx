import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { createWhatsAppLink } from '../utils/whatsapp';

const contactMessage =
  'Hello IronVault! I would like to learn more about the gym.';

export default function Contact() {
  return (
    <section className="contact-page" id="contact">
      <div className="contact-page-container">
        <motion.div
          className="contact-page-content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">
            <span /> TALK TO OUR TEAM
          </span>

          <h1>
            YOUR NEXT
            <br />
            <span>CHAPTER STARTS HERE.</span>
          </h1>

          <p>
            Tell us what you want to achieve. We&apos;ll help you find the right
            training and membership for your goals.
          </p>

          <a
            className="contact-whatsapp"
            href={createWhatsAppLink(contactMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={19} />
            CHAT WITH OUR TEAM
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

        <div className="contact-page-mark" aria-hidden="true">
          <span>IRONVAULT</span>
          <strong>BUILT<br />FOR MORE.</strong>
          <span>STRENGTH / COMMUNITY / PROGRESS</span>
        </div>
      </div>
    </section>
  );
}