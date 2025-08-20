import  { type Transition, motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const pageVariants = {
    initial: {
      opacity: 0,
      x: 100, // Slide in from right
    },
    in: {
      opacity: 1,
      x: 0,
    },
    out: {
      opacity: 0,
      x: -100, // Slide out to left
    },
  };

  const TabVariants = {
    initial: {
      opacity: 0,
      y: 100, // Slide in from right
    },
    in: {
      opacity: 1,
      y: 0,
    },
    out: {
      opacity: 0,
      y: -100, // Slide out to left
    },
  };
  
  // Transition settings
  const pageTransition: Transition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.4,
  };
  
  // Component to wrap routes with motion.div
 export const AnimatedRoute = ({ children }: { children: React.ReactNode }) => {
    const location = useLocation();
    return (
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
      >
        {children}
      </motion.div>
    );
  };
 export const AnimatedTab = ({ children }: { children: React.ReactNode }) => {
    const location = Math.floor(Math.random()*10000);
    return (
      <motion.div
        key={location.toString()}
        initial="initial"
        animate="in"
        exit="out"
        variants={TabVariants}
        transition={pageTransition}
      >
        {children}
      </motion.div>
    );
  };