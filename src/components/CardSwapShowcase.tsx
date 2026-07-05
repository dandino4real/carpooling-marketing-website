"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../app/page.module.css';

const mockups = [
  {
    id: 'search-rides',
    label: 'SEARCH RIDES',
    content: (
      <div className={styles.phoneScreen} style={{ padding: 0 }}>
        <div className={styles.mockupMap}>
          <div className={styles.mockupMapMarker}></div>
        </div>
        <div className={styles.mockupSheet}>
          <div className={styles.mockupInput}>From: Lagos</div>
          <div className={styles.mockupInput}>To: Abuja</div>
          <div className={styles.mockupFlex} style={{ gap: '8px' }}>
            <div className={styles.mockupInput} style={{ flex: 1 }}>Today</div>
            <div className={styles.mockupInput} style={{ flex: 1 }}>1 Seat</div>
          </div>
          <div className={styles.mockupBtn}>Find rides</div>
        </div>
      </div>
    )
  },
  {
    id: 'trip-details',
    label: 'TRIP DETAILS',
    content: (
      <div className={styles.phoneScreen}>
        <div className={styles.mockupHeader}>Trip Details</div>
        <div className={styles.mockupCard}>
          <div className={styles.mockupFlex}>
            <div className={styles.mockupAvatar}></div>
            <div style={{ textAlign: 'right' }}>
              <div className={styles.mockupTextMd}>Tunde A.</div>
              <div className={styles.mockupTextSm}>⭐️ 4.8 (120)</div>
            </div>
          </div>
        </div>
        <div className={styles.mockupCard}>
          <div className={styles.mockupTextSm}>Lagos → Abuja</div>
          <div className={styles.mockupTextMd}>Tomorrow, 06:00 AM</div>
        </div>
        <div className={styles.mockupFlex} style={{ paddingInline: '8px', marginTop: '16px' }}>
          <div>
            <div className={styles.mockupTextSm}>Price</div>
            <div className={styles.mockupTextLg} style={{ color: '#10B981' }}>₦15,000</div>
          </div>
        </div>
        <div className={styles.mockupBtn}>Book Seat</div>
      </div>
    )
  },
  {
    id: 'messaging',
    label: 'MESSAGING',
    content: (
      <div className={styles.phoneScreen} style={{ padding: 0, display: 'flex', flexDirection: 'column' }}>
        <div className={styles.mockupHeader} style={{ paddingTop: '48px' }}>Tunde A.</div>
        <div className={styles.mockupChatArea} style={{ paddingInline: '16px' }}>
          <div className={styles.mockupChatLeft}>Hello! Are you at the pickup point?</div>
          <div className={styles.mockupChatRight}>Yes, I'm wearing a blue jacket.</div>
          <div className={styles.mockupChatLeft}>Great, I see you. Pulling up now!</div>
        </div>
        <div className={styles.mockupChatInput} style={{ margin: '16px' }}>
          <span className={styles.mockupTextSm}>Type a message...</span>
          <span style={{ fontSize: '10px' }}>↗</span>
        </div>
      </div>
    )
  },
  {
    id: 'wallet',
    label: 'WALLET',
    content: (
      <div className={styles.phoneScreen}>
        <div className={styles.mockupHeader}>Trip Balance</div>
        <div className={styles.mockupBalanceBox}>
          <div className={styles.mockupTextSm}>Available Balance</div>
          <div className={styles.mockupTextLg} style={{ fontSize: '1.5rem', marginBlock: '8px' }}>₦15,500.00</div>
          <div className={styles.mockupBtn} style={{ height: '28px', width: '100px', margin: '0 auto', padding: '6px' }}>+ Add</div>
        </div>
        <div className={styles.mockupTextMd} style={{ marginInline: '12px', marginBlock: '12px' }}>Recent</div>
        <div className={styles.mockupTxList}>
          <div className={styles.mockupTxItem}>
            <div>
              <div className={styles.mockupTextMd}>Wallet Top-up</div>
              <div className={styles.mockupTextSm}>Today</div>
            </div>
            <div className={styles.mockupTextMd} style={{ color: '#10B981' }}>+₦10,000</div>
          </div>
          <div className={styles.mockupTxItem}>
            <div>
              <div className={styles.mockupTextMd}>Trip Booking</div>
              <div className={styles.mockupTextSm}>Yesterday</div>
            </div>
            <div className={styles.mockupTextMd}>-₦5,000</div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'driver-dashboard',
    label: 'DRIVER DASHBOARD',
    content: (
      <div className={styles.phoneScreen}>
        <div className={styles.mockupHeader}>Driver Mode</div>
        <div className={styles.mockupStatsGrid}>
          <div className={styles.mockupStatBox}>
            <div className={styles.mockupTextSm}>Earnings</div>
            <div className={styles.mockupTextMd} style={{ color: '#10B981' }}>₦45,000</div>
          </div>
          <div className={styles.mockupStatBox}>
            <div className={styles.mockupTextSm}>Trips</div>
            <div className={styles.mockupTextMd}>12</div>
          </div>
        </div>
        <div className={styles.mockupTextMd} style={{ marginBlock: '12px' }}>Upcoming Trip</div>
        <div className={styles.mockupCard}>
          <div className={styles.mockupTextSm}>Lagos → Ibadan</div>
          <div className={styles.mockupTextMd} style={{ marginBlock: '4px' }}>Today, 2:00 PM</div>
          <div className={styles.mockupFlex}>
            <div className={styles.mockupTextSm}>3 Seats Booked</div>
            <div className={styles.mockupTextMd} style={{ color: 'var(--color-accent)' }}>View</div>
          </div>
        </div>
      </div>
    )
  }
];

export default function CardSwapShowcase() {
  const [cards, setCards] = useState(mockups);

  const handleCardClick = (clickedId: string) => {
    // Only swap if the clicked card is the front-most card (index 0)
    if (cards[0].id === clickedId) {
      setCards((prev) => {
        const newArray = [...prev];
        const topCard = newArray.shift();
        if (topCard) newArray.push(topCard);
        return newArray;
      });
    } else {
      // If a background card is clicked, bring it to the front
      setCards((prev) => {
        const clickedIndex = prev.findIndex(c => c.id === clickedId);
        if (clickedIndex === -1) return prev;
        const newArray = [...prev];
        const clickedCard = newArray.splice(clickedIndex, 1)[0];
        newArray.unshift(clickedCard);
        return newArray;
      });
    }
  };

  return (
    <div style={{ position: 'relative', height: '700px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <AnimatePresence>
        {cards.map((card, index) => {
          const isTop = index === 0;
          const yOffset = index * 30;
          const scale = 1 - index * 0.05;
          const opacity = 1 - index * 0.15;
          const zIndex = cards.length - index;

          return (
            <motion.div
              key={card.id}
              layout
              initial={{ opacity: 0, y: -50, scale: 0.9 }}
              animate={{ 
                opacity, 
                y: yOffset, 
                scale,
                zIndex
              }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
                mass: 1,
              }}
              onClick={() => handleCardClick(card.id)}
              style={{
                position: 'absolute',
                top: 0,
                cursor: isTop ? 'pointer' : 'pointer',
                transformOrigin: 'top center',
              }}
            >
              <div className={styles.phoneMockup} style={{ boxShadow: isTop ? '0 30px 60px rgba(0,0,0,0.4)' : 'none' }}>
                <div className={styles.phoneNotch}></div>
                {card.content}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
      
      {/* Front Card Label placed underneath the stack securely */}
      <div style={{ position: 'absolute', bottom: '0px', width: '100%', display: 'flex', justifyContent: 'center' }}>
        <motion.div 
          key={cards[0].id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={styles.fanCenterLabel}
          style={{ marginTop: 0 }}
        >
          {cards[0].label}
        </motion.div>
      </div>
    </div>
  );
}
