
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Crown,
  Dumbbell,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { createWhatsAppLink } from '../utils/whatsapp';

const plans = [
  {
    id: '01',
    name: 'MONTHLY',
    duration: '01 MONTH',
    price: '1,499',
    period: '/ month',
    description: 'Perfect for starting your fitness journey.',
    icon: Dumbbell,
    popular: false,
    features: [
      'Full gym access',
      'Standard equipment access',
      'Locker facility',
      'Basic fitness assessment',
      'General trainer assistance',
    ],
    button: 'START MONTHLY',
  },
  {
    id: '02',
    name: 'QUARTERLY',
    duration: '03 MONTHS',
    price: '3,999',
    period: '/ 3 months',
    description: 'Stay consistent and make real progress.',
    icon: Zap,
    popular: false,
    features: [
      'Everything in Monthly',
      'Quarterly fitness assessment',
      'Personalized workout guidance',
      'Progress tracking',
      'Priority workout consultation',
    ],
    button: 'CHOOSE QUARTERLY',
  },
  {
    id: '03',
    name: 'ANNUAL',
    duration: '12 MONTHS',
    price: '11,999',
    period: '/ year',
    description: 'The ultimate commitment to a stronger you.',
    icon: Crown,
    popular: true,
    features: [
      'Everything in Quarterly',
      'Annual fitness assessment',
      'Personalized workout plan',
      'Priority trainer consultation',
      'Exclusive member benefits',
    ],
    button: 'GET ANNUAL PLAN',
  },
];

function getWhatsAppLink(plan) {
  const message = `Hello IronVault! I am interested in the ${plan.name} membership plan (${plan.duration}). Please share more details.`;

  return createWhatsAppLink(message);
}

export default function Membership() {
  return (
    <section className="membership-section" id="membership">

      <div className="membership-container">

        {/* Heading */}
        <motion.div
          className="membership-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">
            <span /> INVEST IN YOURSELF
          </span>

          <h2>
            MEMBERSHIP
            <br />
            <span>PLANS.</span>
          </h2>

          <p>
            Your transformation starts with a decision.
            Choose a membership that matches your goals
            and take the first step towards a stronger you.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="membership-grid">

          {plans.map((plan, index) => {
            const Icon = plan.icon;

            return (
              <motion.article
                className={`membership-card ${
                  plan.popular ? 'membership-popular' : ''
                }`}
                key={plan.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.15,
                }}
              >

                {plan.popular && (
                  <div className="popular-label">
                    <Crown size={14} />
                    MOST POPULAR
                  </div>
                )}

                <div className="membership-card-top">
                  <span>/ {plan.id}</span>
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <div className="membership-plan-name">
                  <span>{plan.duration}</span>
                  <h3>{plan.name}</h3>
                  <p>{plan.description}</p>
                </div>

                <div className="membership-price">
                  <span className="currency">₹</span>
                  <strong>{plan.price}</strong>
                </div>

                <span className="membership-period">
                  {plan.period}
                </span>

                <div className="membership-divider" />

                <span className="membership-includes">
                  PLAN INCLUDES
                </span>

                <ul className="membership-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={getWhatsAppLink(plan)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`membership-button ${
                    plan.popular ? 'membership-button-gold' : ''
                  }`}
                >
                  {plan.button}
                  <ArrowUpRight size={18} />
                </a>

              </motion.article>
            );
          })}

        </div>

        {/* Trust note */}
        <motion.div
          className="membership-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <ShieldCheck size={19} />
          <p>
            Flexible membership options. Contact our team
            for available facilities, terms and membership details.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
