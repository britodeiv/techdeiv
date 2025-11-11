import React from "react";
import { motion } from "framer-motion";

const results = [
  { id: 1, label: "Processos Automatizados", value: "120+" },
  { id: 2, label: "Horas Economizadas", value: "15,000+" },
  { id: 3, label: "Clientes Satisfeitos", value: "45+" },
  { id: 4, label: "Retorno Médio", value: "350%+" }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3, duration: 0.8, ease: "easeOut" }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Results() {
  return (
    <section
      id="results"
      aria-label="Resultados"
      className="my-20 max-w-5xl mx-auto px-4 sm:px-0"
    >
      <h2 className="text-3xl font-bold mb-12 text-center text-primary">
        Resultados que fazem a diferença
      </h2>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-10"
      >
        {results.map(({ id, label, value }) => (
          <motion.div
            key={id}
            variants={itemVariants}
            className="bg-darkBg rounded-lg p-8 flex flex-col items-center shadow-md"
            tabIndex={0}
            aria-label={`${label}: ${value}`}
          >
            <span className="text-4xl font-extrabold text-primary mb-2">{value}</span>
            <span className="text-textSecondary text-center text-sm">{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
