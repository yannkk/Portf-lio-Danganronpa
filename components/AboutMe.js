"use client";

import { motion } from "framer-motion";

export default function AboutMe() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      {/* fundo: o restaurante */}
      <img src="/images/sobremim/restaurante.png" alt="" className="absolute inset-0 h-full w-full object-cover [image-rendering:auto]"/>

      {/* template de diálogo, por cima do fundo */}
      <img src="/images/comum/dialogo.png" alt="" className="absolute [image-rendering:auto]"/>

      {/* a tela preta que some devagar (o fade de entrada) */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-50 bg-black"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.6 }}/>
    </main>
  );
}