"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import AnimatedButton from "./AnimatedButton";

export default function InitialMenu() {
  // useRouter é o que permite trocar de página pelo código
  const router = useRouter();

  // false = só o press a button aparece, true = os 3 botões do menu aparecem
  const [menuAberto, setMenuAberto] = useState(false);

  // true = a tela preta está aparecendo (o fade)
  const [escurecendo, setEscurecendo] = useState(false);

  // roda quando a animação do press a button termina
  function abrirMenu() {
    setMenuAberto(true);
  }

  // roda quando a animação do botão "sobre mim" termina
  function comecarFade() {
    setEscurecendo(true);
  }

  // roda quando a tela preta termina de cobrir tudo
  function irParaSobreMim() {
    router.push("/sobremim");
  }

  // antes do clique: mostra só o press a button
  if (menuAberto === false) {
    return (
      <AnimatedButton aoTerminar={abrirMenu} className="absolute inset-x-0 bottom-[19%] h-[9%]">
        <span className="text-[1.6vw] uppercase tracking-[0.2em] text-white">Press A button</span>
      </AnimatedButton>
    );
  }

  // depois do clique: mostra os 3 botões, um embaixo do outro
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
        <motion.div className="fixed inset-0 z-50 bg-black" initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
        transition={{ duration: 0.6 }} onAnimationComplete={irParaSobreMim}/>)}
    </>
  );
}