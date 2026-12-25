
import { motion } from 'framer-motion';
import {
  Dumbbell,
  UserRoundCheck,
  ClipboardCheck,
  HeartPulse,
  Apple,
  Clock3,
  ArrowUpRight,
  MoveUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import gymHeroImage from '../assets/images/gymHero1.jpg';

const features = [
  {
    number: '01',
    title: 'ELITE EQUIPMENT',
    description:
      'Train with premium strength and cardio equipment designed to help you perform at your best.',
    icon: Dumbbell,
  },
  {
    number: '02',
    title: 'EXPERT TRAINERS',
    description:
      'Get professional guidance, proper technique correction and motivation from experienced coaches.',
    icon: UserRoundCheck,
  },
  {
    number: '03',
    title: 'PERSONALIZED PLANS',
    description:
      'Follow structured workout programs tailored to your fitness level and individual goals.',
    icon: ClipboardCheck,
  },
  {
    number: '04',
    title: 'STRENGTH & CONDITIONING',
    description:
      'Build strength, improve endurance and develop an athletic body through focused training.',
    icon: HeartPulse,
  },
  {
    number: '05',
    title: 'NUTRITION GUIDANCE',
    description:
      'Support your training with practical nutrition guidance and healthier lifestyle habits.',
    icon: Apple,
  },
  {
    number: '06',
    title: 'FLEXIBLE TRAINING',
    description:
      'Choose a training schedule that fits your routine and helps you stay consistent.',
    icon: Clock3,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
};

export default function Features() {
  return (
    <section className="features-section" id="features">

      <div className="features-container">

        {/* Heading */}
        <motion.div
          className="features-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="features-heading-left">
            <span className="section-label">
              <span /> THE IRONVAULT ADVANTAGE
            </span>

            <h2>
              WHY TRAIN
              <br />
              <span>WITH US?</span>
            </h2>
          </div>

          <p>
            Everything you need to become stronger,
            perform better and build a healthier lifestyle.
            One destination. Endless possibilities.
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          className="features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.article
                className="feature-card"
                key={feature.number}
                variants={cardVariants}
                whileHover={{ y: -8 }}
              >
                <div className="feature-card-top">
                  <span className="feature-number">
                    / {feature.number}
                  </span>

                  <ArrowUpRight
                    className="feature-arrow"
                    size={20}
                  />
                </div>

                <div className="feature-icon">
                  <Icon size={30} strokeWidth={1.5} />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="feature-card-line" />
              </motion.article>
            );
          })}
        </motion.div>

        <motion.div
          className="features-showcase"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <img
            src={gymHeroImage}
            alt="IronVault gym floor with strength training equipment"
            loading="lazy"
          />
          <div className="features-showcase-shade" />

          <div className="features-showcase-copy">
            <span className="features-showcase-kicker">
              YOUR SPACE. YOUR NEXT LEVEL.
            </span>
            <h3>
              MADE FOR
              <br />
              <span>THE WORK.</span>
            </h3>
            <p>
              Step inside IronVault and find the space to focus on what
              you came here to achieve.
            </p>
            <Link to="/programs">
              EXPLORE OUR PROGRAMS
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <span className="features-showcase-index">
            IRONVAULT / TRAINING FLOOR
          </span>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="features-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>
            YOUR GOALS. OUR EXPERTISE. ONE STRONGER YOU.
          </p>

          <Link to="/membership">
            EXPLORE MEMBERSHIP
            <MoveUpRight size={17} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
