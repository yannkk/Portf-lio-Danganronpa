"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function AnimatedButton({
  children,       
  aoTerminar,    
  className = "",
}) {
  // "parado" -> "enchendo" -> "esvaziando" -> "terminou"
  const [fase, setFase] = useState("parado");

  function aoClicar() {
    if (fase !== "parado") return; // ignora cliques durante a animação
    setFase("enchendo");   
  }

  // chamada quando o branco termina de encher ou de esvaziar
  function quandoOBrancoTerminar() {
    if (fase === "enchendo") {
      setFase("esvaziando");
    }
    else {
      setFase("terminou");
      if (aoTerminar) aoTerminar();
    }
  }

    const botaoApareceu = fase === "parado" || fase === "enchendo";
    const brancoApareceu = fase === "enchendo" || fase === "esvaziando";

  return (
    <div className={className}>
      {/* o botão de verdade, some quando o branco já cobriu ele todo */}
      {botaoApareceu && (
        <button type="button" onClick={aoClicar} className="font-pixel flex h-full w-full cursor-pointer items-center justify-center bg-[#2b2b2b] transition-colors duration-150 hover:bg-dr-red focus-visible:bg-dr-red">
          {children}
        </button>
      )}

      {/* o branco: enche da esquerda pra direita, depois sai na mesma direção.
          clipPath é um recorte: inset(cima direita baixo esquerda), cada número é quanto se corta daquele lado.
          duration 0.125s por etapa (0.25s no total). ease é a curva: começa rápido e desacelera. */}
      {brancoApareceu && (
        <motion.div
          className="pointer-events-none absolute inset-0 bg-white"
          initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
          animate={{ clipPath: fase === "enchendo" ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 0% 100%)" }}
          transition={{ duration: 0.125, ease: [0.2, 0.8, 0.5, 0.85] }}
          onAnimationComplete={quandoOBrancoTerminar}/>
      )}
    </div>
  );
}