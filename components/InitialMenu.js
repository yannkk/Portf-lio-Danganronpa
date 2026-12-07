"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import AnimatedButton from "./AnimatedButton";

export default function InitialMenu() {
  // useRouter é o que permite trocar de página pelo código
  const router = useRouter();

  const [pressActive, setPressActive] = useState(false);

  const [escurecendo, setEscurecendo] = useState(false);

  function abrirMenu() {
    setPressActive(true);
  }

  function comecarFade() {
    setEscurecendo(true);
  }

  function irParaSobreMim() {
    router.push("/sobremim");
  }

  if (pressActive === false) {
    return (
      <AnimatedButton aoTerminar={abrirMenu} className="absolute inset-x-0 bottom-[19%] h-[9%]">
        <span className="text-[1.6vw] uppercase tracking-[0.2em] text-white">Press A button</span>
      </AnimatedButton>
    );
  }

  // dps do click vai mostra os 3 botão
  return (
    <>
      <div className="absolute inset-x-0 bottom-[11%] flex h-[27%] flex-col">
        <AnimatedButton aoTerminar={comecarFade} className="relative flex-1">
          <span className="text-[1.3vw] uppercase tracking-[0.2em] text-white">Sobre mim</span>
        </AnimatedButton>

        <AnimatedButton className="relative flex-1">
          <span className="text-[1.3vw] uppercase tracking-[0.2em] text-white">Repositórios</span>
        </AnimatedButton>

        <AnimatedButton className="relative flex-1">
          <span className="text-[1.3vw] uppercase tracking-[0.2em] text-white">Portfólio</span>
        </AnimatedButton>
      </div>

      {/* a tela preta: só existe depois de clicar em "sobre mim" */}
      {escurecendo && (
        <motion.div
          className="fixed inset-0 z-50 bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          onAnimationComplete={irParaSobreMim}/>
      )}
      </>
  );
}