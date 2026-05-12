import { motion, AnimatePresence } from 'framer-motion';
import TrainCard from './TrainCard';

export default function TrainList({ trains }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* AnimatePresence відповідає за плавну появу та зникнення при фільтрації */}
      <AnimatePresence mode='popLayout'>
        {trains.map((train, index) => (
          <motion.div
            key={train.id}
            layout // Це змушує картки плавно ПЕРЕСУВАТИСЯ при сортуванні
            initial={{ opacity: 0, y: 20 }} // Початковий стан (невидимий, трохи нижче)
            animate={{ opacity: 1, y: 0 }}  // Стан появи
            exit={{ opacity: 0, scale: 0.9 }} // Стан при зникненні (пошук не підходить)
            transition={{ 
              duration: 0.4, 
              delay: index * 0.03, // Каскадна поява (одна за одною)
              ease: "easeOut"
            }}
          >
            <TrainCard train={train} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
