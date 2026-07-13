'use client';

import type React from 'react';
import { motion } from 'framer-motion';
import { FaMedal, FaShieldAlt, FaUserTie, FaHospital } from 'react-icons/fa';

interface SpecialDiscountsSectionProps {
  theme?: {
    primaryColor: string;
    secondaryColor: string;
    backgroundColor?: string;
  };
}

export default function SpecialDiscountsSection({ 
  theme = { 
    primaryColor: 'var(--color-primary, 212 165 116)', 
    secondaryColor: 'var(--color-secondary, 232 180 184)' 
  } 
}: SpecialDiscountsSectionProps) {
  const primaryColor = theme?.primaryColor ?? '#A34337';
  const secondaryColor = theme?.secondaryColor ?? '#EFDB9A';
  const backgroundColor = theme?.backgroundColor ?? secondaryColor;
  const textColor = primaryColor;
  const mutedTextColor = `${primaryColor}CC`;

  const discountItems = [
    {
      icon: <FaMedal className="w-8 h-8" />,
      title: 'Senior Citizens',
      description: '15% labor discount for our valued senior customers',
    },
    {
      icon: <FaShieldAlt className="w-8 h-8" />,
      title: 'Military Personnel',
      description: '15% labor discount for active and retired military members',
    },
    {
      icon: <FaUserTie className="w-8 h-8" />,
      title: 'Government Employees',
      description: '15% labor discount for all government employees',
    },
    {
      icon: <FaHospital className="w-8 h-8" />,
      title: 'Nursing Homes',
      description: '15% labor discount for eligible government nursing home work',
    },
  ];

  // Marquee settings
  const marqueeText = "Special Offer • Special Discounts • ";

  return (
    <motion.section 
      className="py-16 md:py-20 border-t-2 overflow-hidden"
      style={{
        backgroundColor,
        color: textColor,
        borderTopColor: `${primaryColor}66`,
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-full mx-auto">
        
        {/* Infinite Marquee Heading Container */}
        <div className="relative mb-8 md:mb-12 flex overflow-hidden whitespace-nowrap border-y border-black/5 py-4">
          <motion.div 
            className="flex"
            animate={{ x: ["-50%", "0%"] }} // Moves left to right
            transition={{ 
              ease: "linear", 
              duration: 20, 
              repeat: Infinity 
            }}
          >
            {[...Array(4)].map((_, i) => (
              <h2 
                key={i}
                className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tight px-4"
                style={{ '--stroke': primaryColor } as React.CSSProperties}
              >
                {marqueeText}
              </h2>
            ))}
          </motion.div>
        </div>

        <div className="max-w-[92vw] md:max-w-[88vw] mx-auto">
          <motion.p 
            className="text-sm md:text-base font-extralight uppercase leading-relaxed tracking-[0.15em] max-w-3xl mx-auto text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ color: mutedTextColor }}
          >
            D and K Tile Installation offers a 15% labor discount to senior citizens, active and retired military, and government employees.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {discountItems.map((item, index) => (
              <motion.div
                key={item.title}
                className="group bg-white/5 border border-white/10 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 backdrop-blur-sm"
                initial={{ opacity: 0, y: 26, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.35,
                  delay: 0.06 + index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -4,
                  scale: 1.02,
                  boxShadow: '0 14px 32px rgba(0,0,0,0.1)',
                  borderColor: `${primaryColor}66`,
                  backgroundColor: `${primaryColor}0d`,
                }}
              >
                <div 
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto transition-transform duration-200 group-hover:scale-105"
                  style={{ 
                    backgroundColor: `${primaryColor}1a`,
                    color: primaryColor,
                  }}
                >
                  {item.icon}
                </div>
                <h3 className="text-base font-medium text-center mb-1 tracking-wide uppercase">
                  {item.title}
                </h3>
                <p 
                  className="text-sm text-center"
                  style={{ color: mutedTextColor }}
                >
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="mt-10 border-t pt-6 max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="text-xs md:text-sm tracking-[0.18em] uppercase" style={{ color: mutedTextColor }}>
              <span className="font-semibold" style={{ color: primaryColor }}>Note:</span>{' '}
              Please present valid ID. Discount applies to labor costs only.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}