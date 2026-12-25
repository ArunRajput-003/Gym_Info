
import athleteImage from '../assets/images/gymLowerChest.jpg';
import { motion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import {
  ArrowUpRight,
  Play,
  MoveDown,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const GymScene = lazy(() => import('../three/GymScene'));



const stats = [
  { number: '10+', label: 'YEARS EXPERIENCE' },
  { number: '25+', label: 'EXPERT TRAINERS' },
  { number: '2K+', label: 'HAPPY MEMBERS' },
];

export default function Hero() {
  return (
    <section className="hero" id="home">

      
      <div className="hero-glow" />

      {/* LEFT CONTENT */}
      <div className="hero-content">

        <motion.div
          className="hero-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="live-dot" />
          PREMIUM FITNESS EXPERIENCE
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          BUILD YOUR
          <br />
          <span>LEGACY.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Don't just train. Transform.
          Push beyond your limits with world-class
          equipment, expert coaching and a community
          built for greatness.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Link to="/membership" className="hero-primary">
            START YOUR JOURNEY
            <ArrowUpRight size={18} />
          </Link>

          <Link to="/about" className="hero-secondary">
            <span>
              <Play size={15} fill="currentColor" />
            </span>
            DISCOVER MORE
          </Link>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </motion.div>

      </div>

      {/* RIGHT ATHLETE VISUAL */}
      <motion.div
        className="hero-athlete"
        initial={{ opacity: 0, x: 80, scale: 0.95 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 1.2 }}
      >
        <img
          src={athleteImage}
          alt="Athlete training at IronVault gym"
        />

        <div className="athlete-image-shade" />

        <div className="athlete-caption">
          <span>IRONVAULT / 001</span>
          <p>STRENGTH IS A LIFESTYLE.</p>
        </div>
      </motion.div>

      <div className="hero-3d-overlay" aria-hidden="true">
        <Suspense fallback={null}>
          <GymScene />
        </Suspense>
      </div>

      <div className="hero-side-text">
        TRAIN HARDER. LIVE STRONGER.
      </div>

      <Link to="/about" className="scroll-indicator">
        <MoveDown size={16} />
        SCROLL TO EXPLORE
      </Link>

    </section>
  );
}
