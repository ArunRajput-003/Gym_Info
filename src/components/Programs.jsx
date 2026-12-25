
import { motion } from 'framer-motion';
import { ArrowUpRight, Dumbbell, Zap, Flame, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

import strengthImage from '../assets/images/StrengthImagesGym.jpg';
import muscleImage from '../assets/images/program-muscle.jpg';
import weightLossImage from '../assets/images/program-weightloss.jpg';
import personalImage from '../assets/images/program-personal.jpg';

const programs = [
  {
    number: '01',
    category: 'BUILD POWER',
    title: 'STRENGTH',
    subtitle: 'TRAINING',
    description:
      'Develop raw strength, improve performance and build a stronger foundation.',
    image: strengthImage,
    icon: Dumbbell,
    duration: 'ALL LEVELS',
  },
  {
    number: '02',
    category: 'BUILD MUSCLE',
    title: 'MUSCLE',
    subtitle: 'BUILDING',
    description:
      'Build lean muscle through structured resistance training and progressive overload.',
    image: muscleImage,
    icon: Zap,
    duration: 'ALL LEVELS',
  },
  {
    number: '03',
    category: 'TRANSFORM YOURSELF',
    title: 'WEIGHT',
    subtitle: 'LOSS',
    description:
      'Improve cardiovascular fitness, develop endurance and work towards a healthier body.',
    image: weightLossImage,
    icon: Flame,
    duration: 'ALL LEVELS',
  },
  {
    number: '04',
    category: 'TRAIN SMARTER',
    title: 'PERSONAL',
    subtitle: 'TRAINING',
    description:
      'Get individual coaching, goal-based workouts and guidance from a dedicated trainer.',
    image: personalImage,
    icon: UserCheck,
    duration: 'ONE-TO-ONE',
  },
];

export default function Programs() {
  return (
    <section className="programs-section" id="programs">

      <div className="programs-container">

        {/* Section heading */}
        <motion.div
          className="programs-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="section-label">
              <span /> TRAIN WITH PURPOSE
            </span>

            <h2>
              FIND YOUR
              <br />
              <span>STRENGTH.</span>
            </h2>
          </div>

          <div className="programs-heading-right">
            <p>
              Every fitness journey is different.
              Discover a training program designed
              to help you reach your next level.
            </p>

            <span className="programs-count">
              04 <span>TRAINING PROGRAMS</span>
            </span>
          </div>
        </motion.div>

        {/* Programs grid */}
        <div className="programs-grid">

          {programs.map((program, index) => {
            const Icon = program.icon;

            return (
              <motion.article
                className="program-card"
                key={program.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
              >
                <div className="program-image">
                  <img
                    src={program.image}
                    alt={`${program.title} ${program.subtitle} program`}
                    loading="lazy"
                  />

                  <div className="program-image-overlay" />
                </div>

                <div className="program-card-content">

                  <div className="program-card-top">
                    <span>/ {program.number}</span>
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <span className="program-category">
                    {program.category}
                  </span>

                  <h3>
                    {program.title}
                    <br />
                    <span>{program.subtitle}</span>
                  </h3>

                  <p>{program.description}</p>

                  <div className="program-card-bottom">
                    <span>{program.duration}</span>

                    <Link to="/membership" aria-label={`Explore ${program.title} program`}>
                      <ArrowUpRight size={20} />
                    </Link>
                  </div>

                </div>
              </motion.article>
            );
          })}

        </div>

        {/* Bottom banner */}
        <motion.div
          className="programs-banner"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span>NOT SURE WHERE TO START?</span>
            <h3>LET'S FIND YOUR PERFECT PROGRAM.</h3>
          </div>

          <Link to="/membership">
            GET STARTED
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
