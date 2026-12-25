import gymArea from "../assets/images/gymLargeArea.jpg";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";

const achievements = [
  { number: "10+", label: "YEARS OF EXCELLENCE", icon: Award },
  { number: "2K+", label: "ACTIVE MEMBERS", icon: Users },
  { number: "25+", label: "FITNESS EXPERTS", icon: Target },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="about-container">
        {/* Section heading */}
        <motion.div
          className="about-heading"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="section-label">
            <span /> WHO WE ARE
          </span>

          <h2>
            MORE THAN A GYM.
            <br />
            <span>A WAY OF LIFE.</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          {/* Image section */}
          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="about-image-main">
              <img src={gymArea} alt="IronVault premium gym interior" />
            </div>

            <div className="about-image-overlay">
              <span>EST. 2016</span>
              <p>DISCIPLINE BUILDS GREATNESS.</p>
            </div>

            <div className="about-experience">
              <h3>
                10<span>+</span>
              </h3>
              <p>
                YEARS OF
                <br />
                EXCELLENCE
              </p>
            </div>
          </motion.div>

          {/* Text section */}
          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <span className="about-subtitle">
              BUILT ON STRENGTH. DRIVEN BY PURPOSE.
            </span>

            <h3>
              YOUR FITNESS.
              <br />
              YOUR <span>POWER.</span>
              <br />
              YOUR LEGACY.
            </h3>

            <p>
              At IronVault, we believe fitness is more than lifting weights.
              It's about building discipline, developing confidence and becoming
              stronger every single day.
            </p>

            <p>
              Our premium training environment combines world-class equipment,
              experienced coaches and a community that motivates you to push
              beyond your limits.
            </p>

            <Link to="/programs" className="about-link">
              DISCOVER OUR APPROACH
              <ArrowUpRight size={18} />
            </Link>

            <div className="about-achievements">
              {achievements.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="achievement" key={item.label}>
                    <Icon size={20} className="achievement-icon" />
                    <h4>{item.number}</h4>
                    <p>{item.label}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
