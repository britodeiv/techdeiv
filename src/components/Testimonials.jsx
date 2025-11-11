import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Ana Pereira",
    photo:
      "https://randomuser.me/api/portraits/women/68.jpg",
    quote:
      "A TechDeiv revolucionou nossos processos internos. A automação trouxe eficiência e agilidade."
  },
  {
    id: 2,
    name: "Carlos Silva",
    photo:
      "https://randomuser.me/api/portraits/men/75.jpg",
    quote:
      "Equipe extremamente profissional e dedicada. Os resultados superaram as expectativas."
  },
  {
    id: 3,
    name: "Mariana Costa",
    photo:
      "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "A consultoria personalizada da TechFlow foi essencial para nosso crescimento sustentável."
  }
];

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1
  },
  exit: (direction) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0
  })
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

export default function Testimonials() {
  const [[page, direction], setPage] = useState([0, 0]);
  const timeoutRef = useRef(null);

  const testimonialIndex = ((page % testimonials.length) + testimonials.length) % testimonials.length;

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      paginate(1);
    }, 8000);

    return () => clearTimeout(timeoutRef.current);
  }, [page]);

  function paginate(newDirection) {
    setPage([page + newDirection, newDirection]);
  }

  return (
    <section
      id="testimonials"
      aria-label="Depoimentos de clientes"
      className="my-20 max-w-4xl mx-auto px-4 sm:px-0"
    >
      <h2 className="text-3xl font-bold mb-12 text-center text-primary">
        Depoimentos
      </h2>
      <div className="relative overflow-hidden rounded-xl bg-darkBg shadow-lg p-8 select-none">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={testimonials[testimonialIndex].id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 }
            }}
            className="flex flex-col items-center text-center"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -swipeConfidenceThreshold) {
                paginate(1);
              } else if (swipe > swipeConfidenceThreshold) {
                paginate(-1);
              }
            }}
          >
            <img
              src={testimonials[testimonialIndex].photo}
              alt={`Foto de ${testimonials[testimonialIndex].name}`}
              className="w-20 h-20 rounded-full mb-6 object-cover shadow-md"
              loading="lazy"
            />
            <p className="text-textSecondary italic text-lg mb-4 max-w-xl">
              “{testimonials[testimonialIndex].quote}”
            </p>
            <span className="text-primary font-semibold text-base">
              {testimonials[testimonialIndex].name}
            </span>
          </motion.div>
        </AnimatePresence>
        <div className="flex justify-center mt-8 space-x-3">
          {testimonials.map((testi, idx) => (
            <button
              key={testi.id}
              aria-label={`Ir para depoimento de ${testi.name}`}
              className={`w-3 h-3 rounded-full focus:outline-none focus:ring-2 focus:ring-primary ${
                idx === testimonialIndex ? "bg-primary" : "bg-textSecondary"
              }`}
              onClick={() => setPage([idx, idx > testimonialIndex ? 1 : -1])}
              type="button"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
