"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../app/page.module.css';

interface FaqItemProps {
  number: string;
  question: string;
  answer: React.ReactNode;
  isOpen: boolean;
  onClick: () => void;
}

function FaqItem({ number, question, answer, isOpen, onClick }: FaqItemProps) {
  return (
    <div className={styles.kineticFaqItem} data-open={isOpen ? "true" : "false"}>
      <button 
        className={styles.kineticFaqQuestion} 
        onClick={onClick}
        style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: 0 }}
        aria-expanded={isOpen}
      >
        <span style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
          <span className={styles.faqNumber}>{number}</span>
          <span>{question}</span>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div className={styles.kineticFaqAnswer}>
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(5);

  const faqs = [
    {
      question: "HOW DOES RIDESHARE VERIFY Drivers?",
      answer: "Safety is our core foundation. Every driver undergoes mandatory NIN, driver's license, and vehicle registration verification before their first trip."
    },
    {
      question: "IS RIDESHARE AVAILABLE ACROSS NIGERIA?",
      answer: "Yes. We support major intra-city and inter-city routes across the country."
    },
    {
      question: "HOW DO PAYMENTS WORK?",
      answer: "Payments are securely processed in-app. Drivers receive direct daily payouts."
    },
    {
      question: "WHAT HAPPENS IF I HAVE AN EMERGENCY?",
      answer: "Our app features a one-tap SOS button connected directly to our 24/7 command center for rapid intervention."
    },
    {
      question: "CAN I CANCEL A BOOKING?",
      answer: "Yes. If you cancel within the required timeframe, you will be refunded. If a driver cancels, you are refunded immediately."
    },
    {
      question: "HOW DO I BECOME A DRIVER?",
      answer: "Tap Register as Driver, upload your NIN, drivers license, and vehicle registration. Approval typically takes 24-48 hours."
    }
  ];

  return (
    <div className={styles.faqAccordion}>
      {faqs.map((faq, index) => (
        <FaqItem
          key={index}
          number={`0${index + 1}/`}
          question={faq.question}
          answer={faq.answer}
          isOpen={openIndex === index}
          onClick={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </div>
  );
}
