import React from "react";
import { motion, useAnimation } from "framer-motion";
import { Cpu, Settings, Activity } from "../assets/icons";
import { useInView } from "react-intersection-observer";

const steps = [
  {
    id: 1,
    title: "Análise Personalizada",
    description: "Entendemos suas necessidades e objetivos específicos.",
    Icon: Cpu
  },
  {
    id: 2,
    title: "Planejamento Estratégico",
    description: "Desenvolvemos um plano de automação alinhado ao seu negócio.",
    Icon: Settings
  },
  {
    id: 3,
    title: "Implementação Ágil",
    description: "Aplicamos soluções com tecnologia de ponta rapidamente.",
    Icon: Activity
  },
  {
    id: 4,
    title: "Acompanhamento Contínuo",
    description: "Monitoramos e ajustamos para garantir o máximo desempenho.",
    Icon: Settings
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3
    }
  }
};

const stepVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function AutomationProcess() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  React.useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  return (
    <section
      id="automation-process"
      aria-label="Processo de Automação"
      className="my-20 max-w-6xl mx-auto px-4 sm:px-0"
    >
      <h2 className="text-3xl font-bold mb-12 text-center text-primary">
        Processo de Automação
      </h2>
      <motion.ol
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        className="flex flex-col md:flex-row md:justify-between gap-10"
      >
        {steps.map(({ id, title, description, Icon }) => (
          <motion.li
            key={id}
            variants={stepVariants}
            className="bg-darkBg rounded-xl p-6 flex flex-col items-center text-center flex-1 shadow-lg"
            tabIndex={0}
            aria-label={`Passo ${id}: ${title}`}
          >
            <Icon className="w-12 h-12 text-primary mb-4" aria-hidden="true" />
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-textSecondary text-sm">{description}</p>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}
