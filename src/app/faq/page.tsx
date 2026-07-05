'use client';

import React, { useState } from 'react';
import styles from './page.module.css';
import { Button } from '../../components/Button';

// Mock Data for 35 FAQs
const faqs = [
  {
    category: 'The Platform',
    id: 'platform',
    items: [
      { q: "What is KonnectDrive?", a: "KonnectDrive is Nigeria's premier carpooling network, connecting verified drivers with empty seats to riders traveling the same route." },
      { q: "How is it different from ride-hailing?", a: "Unlike ride-hailing apps where you hire a dedicated driver, carpooling involves a driver already making a trip and offering their spare seats to riders to split the travel costs." },
      { q: "Is KonnectDrive safe?", a: "Yes. Safety is our top priority. We verify government IDs (NIN), driver's licenses, and vehicle registrations before anyone can drive on the platform." },
      { q: "Where does KonnectDrive operate?", a: "We currently support major intra-city commutes within Lagos and Abuja, as well as major inter-city routes across Nigeria." },
      { q: "What if I lose an item in the car?", a: "You can report lost items through the 'Help' section in the app. We will contact the driver immediately to help retrieve your belongings." },
      { q: "Can I use KonnectDrive without the mobile app?", a: "No. For security and real-time tracking, all bookings and communications must be done through our mobile application." },
      { q: "How do I report inappropriate behavior?", a: "We have a zero-tolerance policy for misconduct. You can report users directly through their profile or via the SOS/Help button during an active ride." },
      { q: "Who sets the prices?", a: "Our algorithm suggests a fair price based on distance, fuel costs, and tolls to ensure the driver is compensated for their expenses, without turning it into a profit-making enterprise." },
      { q: "How are ratings calculated?", a: "After every trip, both the driver and riders rate each other out of 5 stars. The displayed rating is an average of the last 100 trips." },
      { q: "Can I delete my account?", a: "Yes, you can permanently delete your account and all associated data from the settings menu inside the app." },
      { q: "Does KonnectDrive share my data?", a: "We only share necessary trip details (like first name and pickup location) with your matched driver or riders. We never sell your data to third parties." },
      { q: "How does the SOS button work?", a: "Pressing the SOS button alerts our 24/7 emergency response team and shares your live location with your designated emergency contacts." }
    ]
  },
  {
    category: 'For Riders',
    id: 'riders',
    items: [
      { q: "How do I book a seat?", a: "Enter your departure and arrival locations, choose a date, and browse available rides. Once you find a suitable match, request to book the seat." },
      { q: "Can I book multiple seats?", a: "Yes. When requesting a ride, you can specify if you are booking for yourself and a companion, provided the driver has enough available seats." },
      { q: "How do I pay for my ride?", a: "Payments are handled securely in-app using your credit/debit card or via bank transfer to your KonnectDrive wallet." },
      { q: "When am I charged?", a: "Your payment method is authorized when you request a seat, but you are only officially charged once the driver accepts your booking." },
      { q: "What is the cancellation policy?", a: "If you cancel more than 24 hours before the trip, you get a full refund. Cancellations within 24 hours may incur a penalty fee to compensate the driver." },
      { q: "What happens if the driver cancels?", a: "If the driver cancels the trip, you will receive an immediate full refund to your wallet or original payment method." },
      { q: "How much luggage can I bring?", a: "Drivers specify luggage limits (e.g., small, medium, large) on their ride details page. Make sure you respect these limits as trunk space is shared." },
      { q: "Can I bring a pet?", a: "This depends entirely on the driver. Look for the 'Pets Allowed' icon on the ride details page, or message the driver beforehand." },
      { q: "Do I need to tip the driver?", a: "No. Carpooling is about sharing costs, not making a profit. Tipping is completely unnecessary." },
      { q: "How do I communicate with the driver?", a: "Once your booking is accepted, a secure in-app chat opens up so you can coordinate pickup details." },
      { q: "What if the driver doesn't show up?", a: "Report a 'no-show' in the app. After a brief investigation, you will receive a full refund, and the driver will be penalized." },
      { q: "Can women request women-only rides?", a: "Yes. We offer a 'Women Only' filter that allows female riders to exclusively match with female drivers for added comfort." }
    ]
  },
  {
    category: 'For Drivers',
    id: 'drivers',
    items: [
      { q: "Who can drive on KonnectDrive?", a: "Anyone with a valid driver's license, a registered vehicle in good condition, and a clean verification record can offer rides." },
      { q: "What documents are required?", a: "You must provide your National Identification Number (NIN), a valid Driver's License, Vehicle Registration, and Proof of Insurance." },
      { q: "How long does verification take?", a: "Most verifications are completed within 24 to 48 hours." },
      { q: "When do I get paid?", a: "Earnings are credited to your KonnectDrive wallet immediately after the trip concludes successfully. You can withdraw to your bank account daily." },
      { q: "Can I set my own price?", a: "KonnectDrive suggests a fair price based on government fuel rates and distance. You can adjust this slightly within a capped margin." },
      { q: "How many riders can I take?", a: "You can offer as many seats as you have seatbelts in the back seat, plus the front passenger seat. Maximum is usually 4 riders for a sedan." },
      { q: "What if a rider cancels?", a: "If a rider cancels shortly before the trip, you will receive a portion of their booking fee as compensation for the inconvenience." },
      { q: "What if a rider is late?", a: "We advise waiting up to 10 minutes at the pickup spot. If they do not show up, you can cancel the ride as a 'rider no-show' and keep your compensation." },
      { q: "Do I have to go out of my way?", a: "No. You set your exact origin and destination. The app only matches you with riders along your planned route." },
      { q: "Who pays for tolls?", a: "Tolls are automatically calculated by the app's routing system and are divided equally among the riders in the fare." },
      { q: "Can I decline a booking request?", a: "Yes. You have full control over who enters your vehicle. You can review rider ratings before accepting their request." }
    ]
  }
];

function AccordionItem({ q, a }: { q: string, a: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.accordionItem}>
      <button 
        className={styles.accordionHeader} 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{q}</span>
        <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}>+</span>
      </button>
      <div className={`${styles.accordionContentWrapper} ${isOpen ? styles.contentOpen : ''}`}>
        <div className={styles.accordionContent}>
          <div className={styles.accordionContentInner}>
            {a}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState(faqs[0].id);

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky header
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className={`${styles.page} dark-theme`}>
      <header className={styles.header}>
        <h1 className={styles.title}>Frequently Asked.</h1>
        <p className={styles.subtitle}>
          Everything you need to know about riding, driving, and staying safe on the KonnectDrive network.
        </p>
      </header>

      <div className={styles.layout}>
        {/* Sidebar Navigation */}
        <aside className={styles.sidebar}>
          <div className={styles.stickySidebar}>
            <ul className={styles.categoryList}>
              {faqs.map(cat => (
                <li key={cat.id} className={styles.categoryItem}>
                  <button 
                    className={`${styles.categoryBtn} ${activeCategory === cat.id ? styles.categoryBtnActive : ''}`}
                    onClick={() => scrollToCategory(cat.id)}
                  >
                    {cat.category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* FAQ Content */}
        <div className={styles.content}>
          {faqs.map(cat => (
            <section key={cat.id} id={cat.id} className={styles.categorySection}>
              <h2 className={styles.sectionTitle}>{cat.category}</h2>
              <div className={styles.accordion}>
                {cat.items.map((item, idx) => (
                  <AccordionItem key={idx} q={item.q} a={item.a} />
                ))}
              </div>
            </section>
          ))}

          <div className={styles.contactBanner}>
            <h3>Still need help?</h3>
            <p>Our support team is available 24/7 to assist you.</p>
            <Button href="/contact" variant="primary">
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
