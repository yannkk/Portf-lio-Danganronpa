"use client";

import { useState } from "react";
import AnimatedButton from "./AnimatedButton";

export default function InitialMenu() {
  // false = só o press a button aparece, true = os 3 botões do menu aparecem
  const [menuAberto, setMenuAberto] = useState(false);

  // essa função roda quando a animação do press a button termina
  function abrirMenu() {
    setMenuAberto(true);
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
    <div className="absolute inset-x-0 bottom-[11%] flex h-[27%] flex-col">
      <AnimatedButton className="relative flex-1">
        <span className="text-[1.3vw] uppercase tracking-[0.2em] text-white">Sobre mim</span>
      </AnimatedButton>

      <AnimatedButton className="relative flex-1">
        <span className="text-[1.3vw] uppercase tracking-[0.2em] text-white">Repositórios</span>
      </AnimatedButton>

      <AnimatedButton className="relative flex-1">
        <span className="text-[1.3vw] uppercase tracking-[0.2em] text-white">Portfólio</span>
      </AnimatedButton>
    </div>
  );
}