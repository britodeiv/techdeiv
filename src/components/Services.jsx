import React from "react";
import { motion } from "framer-motion";
import { Cpu, Settings, Activity } from "../assets/icons";
import useHover3DEffect from "../animations/hover3DEffect";

const servicesData = [
  {
    id: 1,
    title: "Automação Inteligente",
    description:
      "Implementamos fluxos automáticos que otimizam processos complexos e repetitivos.",
    Icon: Cpu
  },
  {
    id: 2,
    title: "Consultoria Personalizada",
    description:
      "Analisamos seu negócio e indicamos soluções de IA e automação sob medida.",
    Icon: Settings
  },
  {
    id: 3,
    title: "Monitoramento e Suporte",
    description:
      "Garantimos que seus sistemas automatizados funcionem 24/7 com máxima performance.",
    Icon: Activity
  }
];

const cardVariants = {
  rest: {
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px",
    transition: { type: "spring", stiffness: 300, damping: 20 }
  },
  hover: {
    scale: 1.05,
    boxShadow: "rgba(0, 0, 0, 0.3) 0px 10px 15px -3px",
    transition: { type: "spring", stiffness: 300, damping: 20 }
  }
};

export default function Services() {
  return (
    <section
      id="services"
      aria-label="Seção de Serviços"
      className="my-20 max-w-5xl mx-auto"
    >
      <h2 className="text-3xl font-bold mb-12 text-center text-primary">
        Nossos Serviços
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-4 sm:px-0">
        {servicesData.map(({ id, title, description, Icon }) => (
          <ServiceCard
            key={id}
            title={title}
            description={description}
            Icon={Icon}
          />
        ))}
      </div>
    </section>
  );
}

function ServiceCard({ title, description, Icon }) {
  const { rotationX, rotationY, handleMouseMove, handleMouseLeave } =
    useHover3DEffect();

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: rotationX, rotateY: rotationY }}
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={cardVariants}
      className="bg-darkBg rounded-xl p-8 cursor-pointer select-none will-change-transform transform-gpu"
      tabIndex={0}
      aria-label={`Serviço: ${title}`}
    >
      <Icon className="text-primary w-14 h-14 mb-6 mx-auto" aria-hidden="true" />
      <h3 className="text-xl font-semibold mb-3 text-center">{title}</h3>
      <p className="text-textSecondary text-center text-sm leading-relaxed">{description}</p>
    </motion.article>
  );
}
