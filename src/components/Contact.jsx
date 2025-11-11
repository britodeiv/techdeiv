import React, { useState } from "react";
import { motion } from "framer-motion";

const buttonVariants = {
  animate: {
    scale: [1, 1.1, 1],
    opacity: [1, 0.7, 1],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  },
  tap: {
    scale: 0.95
  }
};

function isValidEmail(email) {
  
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = e => {
    e.preventDefault();

    let valid = true;
    let newErrors = { name: "", email: "", message: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Por favor, insira seu nome.";
      valid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = "Por favor, insira seu email.";
      valid = false;
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Formato de email inválido.";
      valid = false;
    }
    if (!formData.message.trim()) {
      newErrors.message = "Por favor, insira sua mensagem.";
      valid = false;
    }

    setErrors(newErrors);
    if (!valid) return;

    alert(
      `Obrigado, ${formData.name}! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve.`
    );

    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      aria-label="Formulário de Contato"
      className="my-20 max-w-3xl mx-auto px-4 sm:px-0"
    >
      <h2 className="text-3xl font-bold mb-8 text-center text-primary">
        Entre em Contato
      </h2>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-6 bg-darkBg rounded-xl p-8 shadow-lg"
      >
        <div>
          <label htmlFor="name" className="block mb-2 font-semibold">
            Nome
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            className={`w-full rounded-md bg-lightBg text-darkBg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary ${
              errors.name ? "border-2 border-red-600" : "border border-transparent"
            }`}
            value={formData.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            required
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-sm text-red-600">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="block mb-2 font-semibold">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            className={`w-full rounded-md bg-lightBg text-darkBg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary ${
              errors.email ? "border-2 border-red-600" : "border border-transparent"
            }`}
            value={formData.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="message" className="block mb-2 font-semibold">
            Mensagem
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            className={`w-full rounded-md bg-lightBg text-darkBg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary resize-none ${
              errors.message ? "border-2 border-red-600" : "border border-transparent"
            }`}
            value={formData.message}
            onChange={handleChange}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            required
          />
          {errors.message && (
            <p id="message-error" className="mt-1 text-sm text-red-600">
              {errors.message}
            </p>
          )}
        </div>
        <motion.button
          type="submit"
          aria-label="Enviar mensagem"
          className="rounded-full bg-primary px-8 py-4 text-lg font-semibold text-darkBg shadow-lg hover:bg-accent focus:outline-none focus:ring-4 focus:ring-primary/50 self-center"
          variants={buttonVariants}
          animate="animate"
          whileTap="tap"
        >
          Solicitar Automação
        </motion.button>
      </form>
    </section>
  );
}
