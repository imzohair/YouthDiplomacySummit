import { motion } from 'framer-motion';

export default function Scene2_Manifesto() {
  const quote = "Where student voices shape the world's agenda.";
  const words = quote.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 20, stiffness: 100 } }
  };

  const ruleVariants = {
    hidden: { width: "0%" },
    visible: { width: "100%", transition: { duration: 1.2, ease: "easeInOut" } }
  };

  return (
    <div className="w-full py-[120px] relative z-10 stripe-bg" id="about">
      <div className="container mx-auto px-8 max-w-[1200px]">
        
        <motion.div 
          variants={ruleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="h-[1px] bg-[#3b6fff]/10 mx-auto"
        />

        <div className="py-16 flex flex-col items-center">
          <motion.h2 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="font-syne font-extrabold text-[#0d1526] text-[clamp(32px,5vw,64px)] text-center max-w-[900px] leading-[1.1] mb-12"
          >
            {words.map((word, i) => (
              <motion.span key={i} variants={wordVariants} className="inline-block mr-3">
                {word}
              </motion.span>
            ))}
          </motion.h2>

          <div className="flex flex-col md:flex-row gap-8 max-w-[800px] mx-auto overflow-hidden">
            <motion.div 
              initial={{ x: -40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex-1 font-inter font-light text-[17px] leading-[1.8] text-muted text-justify"
            >
              The Youth Diplomacy Summit goes beyond traditional conferences. It is an immersive simulation designed to forge the next generation of global policymakers through rigorous debate and extreme geopolitical realism.
            </motion.div>
            
            <motion.div 
              initial={{ x: 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="flex-1 font-inter font-light text-[17px] leading-[1.8] text-muted text-justify"
            >
              Orchestrated by the NSS Unit at MJCET, we hold ourselves to the highest standards of diplomatic procedure. Delegates will confront systemic fractures, negotiate historic treaties, and redefine the international paradigm.
            </motion.div>
          </div>
        </div>

        <motion.div 
          variants={ruleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="h-[1px] bg-[#3b6fff]/10 mx-auto"
        />

      </div>
    </div>
  );
}
