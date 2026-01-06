import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useEffect, useState } from 'react';

import IMG1 from '../assest/img1.png';
import IMG2 from '../assest/img2.png';
import IMG3 from '../assest/img3.png';

const HeroSection = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.8,
        duration: 0.5,
        type: "spring" as const,
        stiffness: 300,
        damping: 20
      }
    },
    hover: { scale: 1.05, transition: { duration: 0.2 } }
  };

  const floatingElements = [
    { emoji: "🎈", delay: 0, x: 20, y: 20 },
    { emoji: "⭐", delay: 1, x: -30, y: 40 },
    { emoji: "🌈", delay: 2, x: 40, y: -20 },
    { emoji: "🎨", delay: 1.5, x: -20, y: -30 },
  ];

  // ⭐ Your Images added here  
  const imageList = [IMG1, IMG2, IMG3];

  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % imageList.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-primary/5 to-secondary/10 overflow-hidden">
      
      {/* Floating Emojis */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute text-4xl opacity-20"
          style={{ left: `${20 + element.x}%`, top: `${30 + element.y}%` }}
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 4, delay: element.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          {element.emoji}
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT TEXT SECTION */}
          <div className="text-center lg:text-left">

            {/* Small heading */}
            <motion.div
              className="flex items-center justify-center lg:justify-start space-x-2 mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Star className="text-pink-400 fill-current" size={24} />
              <span className="text-pink-400 font-semibold">Premium Kids Products</span>
              <Star className="text-pink-400 fill-current" size={24} />
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              className="text-3xl md:text-6xl font-bold font-kids mb-6 leading-tight"
              initial="hidden"
              animate="visible"
            >
              <motion.span
                className="block md:text-5xl font-bold font-kids gradient-text bg-clip-text text-transparent"
                variants={textVariants}
              >
                Welcome to Kawai World-
              </motion.span>
              <motion.span
                className="block text-3xl md:text-4xl bg-gradient-to-r from-[#7A6A9C] to-[#BBA0D4] bg-clip-text text-transparent"
                variants={textVariants}
              >
                Your One-Stop Gift Gallery!
              </motion.span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-xl text-pink-400 mb-8 max-w-lg mx-auto lg:mx-0"
              variants={textVariants}
              transition={{ delay: 0.3 }}
            >
              🧸 From cute toys and stationery to stylish accessories and décor — discover delightful surprises for every age!
            </motion.p>

            <motion.p
              className="text-xl text-pink-400 mb-8 max-w-lg mx-auto lg:mx-0"
              variants={textVariants}
              transition={{ delay: 0.3 }}
            >
              Find the perfect gift that brings smiles and sparks imagination.
            </motion.p>

            {/* Trust Indicators */}
            <motion.div
              className="mt-12 flex items-center justify-center lg:justify-start space-x-8 text-sm text-muted-foreground"
              variants={textVariants}
              transition={{ delay: 1.2 }}
            >
              <div className="flex items-center space-x-1">
                <span className="text-accent">★★★★★</span>
                <span>1000+ Happy Kids</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-success">✓</span>
                <span>Safe & Tested</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT IMAGE SECTION */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8, x: 100 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100, damping: 20 }}
          >
            <motion.div
              className="relative w-full max-w-lg mx-auto"
              animate={{ y: [0, -20, 0], rotate: [0, 2, -2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-full h-96 bg-gradient-to-br from-primary/20 via-secondary/20 to-fun/20 rounded-3xl flex items-center justify-center relative overflow-hidden shadow-playful">

                {/* ⭐ Auto Changing Image */}
                <motion.img
                  key={imgIndex}
                  src={imageList[imgIndex]}
                  className="w-72 h-72 object-contain"
                  animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1], opacity: [0, 1] }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />

                {/* Floating Stars & Balloon */}
                <motion.div
                  className="absolute top-4 right-4 text-3xl"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  ⭐
                </motion.div>

                <motion.div
                  className="absolute bottom-4 left-4 text-3xl"
                  animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  🎈
                </motion.div>
              </div>

              {/* Floating bubbles */}
              <motion.div
                className="absolute -top-6 -left-6 w-20 h-20 bg-gradient-to-r from-accent to-success rounded-full flex items-center justify-center shadow-glow"
                animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-2xl">🎨</span>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -right-6 w-16 h-16 bg-gradient-to-r from-secondary to-primary rounded-full flex items-center justify-center shadow-glow"
                animate={{ y: [0, -15, 0], rotate: [0, -180, -360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-xl">🌈</span>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
