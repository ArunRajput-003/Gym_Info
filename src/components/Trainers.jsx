
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Camera,
  MoveUpRight,
  Trophy,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import trainerOne from '../assets/images/trainer-01.jpg';
import trainerTwo from '../assets/images/trainer-02.jpg';
import trainerThree from '../assets/images/trainer-03.jpg';

const trainers = [
  {
    id: '01',
    name: 'ALEX MORGAN',
    role: 'HEAD STRENGTH COACH',
    experience: '10+ YEARS EXPERIENCE',
    specialty: 'Strength & Powerlifting',
    image: trainerOne,
    instagram: '#',
  },
  {
    id: '02',
    name: 'SOPHIA CARTER',
    role: 'PERSONAL FITNESS COACH',
    experience: '7+ YEARS EXPERIENCE',
    specialty: 'Muscle Building & Fitness',
    image: trainerTwo,
    instagram: '#',
  },
  {
    id: '03',
    name: 'DANIEL REED',
    role: 'CONDITIONING SPECIALIST',
    experience: '8+ YEARS EXPERIENCE',
    specialty: 'Athletic Performance',
    image: trainerThree,
    instagram: '#',
  },
];

export default function Trainers() {
  return (
    <section className="trainers-section" id="trainers">

      <div className="trainers-container">

        {/* Heading */}
        <motion.div
          className="trainers-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="section-label">
              <span /> THE PEOPLE BEHIND YOUR PROGRESS
            </span>

            <h2>
              MEET YOUR
              <br />
              <span>COACHES.</span>
            </h2>
          </div>

          <div className="trainers-intro">
            <p>
              Great results begin with great guidance.
              Train alongside passionate fitness
              professionals who understand your goals
              and push you beyond your limits.
            </p>

            <div className="trainer-total">
              <Trophy size={20} />
              <span>EXPERTISE MEETS DEDICATION</span>
            </div>
          </div>
        </motion.div>

        {/* Trainer cards */}
        <div className="trainers-grid">

          {trainers.map((trainer, index) => (
            <motion.article
              className="trainer-card"
              key={trainer.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
            >
              <div className="trainer-image">
                <img
                  src={trainer.image}
                  alt={`${trainer.name}, ${trainer.role}`}
                  loading="lazy"
                />

                <div className="trainer-image-overlay" />

                <span className="trainer-index">
                  / {trainer.id}
                </span>

                <a
                  href={trainer.instagram}
                  className="trainer-social"
                  aria-label={`Instagram profile of ${trainer.name}`}
                  onClick={(event) => {
                    if (trainer.instagram === '#') {
                      event.preventDefault();
                    }
                  }}
                >
                  <Camera size={19} />
                </a>

                <div className="trainer-image-caption">
                  <span>IRONVAULT COACHING TEAM</span>
                  <p>{trainer.experience}</p>
                </div>
              </div>

              <div className="trainer-details">

                <div>
                  <span className="trainer-role">
                    {trainer.role}
                  </span>

                  <h3>{trainer.name}</h3>

                  <p>{trainer.specialty}</p>
                </div>

                <span className="trainer-arrow">
                  <ArrowUpRight size={21} />
                </span>

              </div>
            </motion.article>
          ))}

        </div>

        {/* Trainer CTA */}
        <motion.div
          className="trainers-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span>YOUR JOURNEY. YOUR COACH. YOUR RESULTS.</span>
            <h3>READY TO TRAIN WITH THE BEST?</h3>
          </div>

          <Link to="/membership">
            MEET YOUR COACH
            <MoveUpRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
