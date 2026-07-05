"use client";

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export function ScrollReveal({ children, delay = 0, direction = 'up' }: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const getVariants = () => {
    switch (direction) {
      case 'up': return { hidden: { y: 50, opacity: 0 }, visible: { y: 0, opacity: 1 } };
      case 'down': return { hidden: { y: -50, opacity: 0 }, visible: { y: 0, opacity: 1 } };
      case 'left': return { hidden: { x: 50, opacity: 0 }, visible: { x: 0, opacity: 1 } };
      case 'right': return { hidden: { x: -50, opacity: 0 }, visible: { x: 0, opacity: 1 } };
    }
  };

  return (
    <motion.div
      ref={ref}
      variants={getVariants()}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: '100%' }}
    >
      {children}
    </motion.div>
  );
}
