"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// a animação inteira dura 0.25s: metade enchendo de branco, metade esvaziando
const SEGUNDOS_CADA_ETAPA = 0.125;

// curva de velocidade: começa bem rápido e desacelera, sem parar de vez no final
const CURVA_DE_VELOCIDADE = [0.2, 0.8, 0.5, 0.85];

// o branco é uma camada recortada com inset(cima direita baixo esquerda)
const BRANCO_SEM_NADA = "inset(0% 100% 0% 0%)";
const BRANCO_CHEIO = "inset(0% 0% 0% 0%)";
const BRANCO_SAIU_PELA_DIREITA = "inset(0% 0% 0% 100%)";

export default function AnimatedButton({
  children,       // o que fica dentro do botão (texto ou imagem)
  aoTerminar,     // função chamada quando a animação acaba (opcional)
  className = "", // posição e tamanho do botão na tela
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
    if (fase === "esvaziando") {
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

      {/* o branco: enche da esquerda pra direita, depois sai na mesma direção */}
      {brancoApareceu && (
        <motion.div
          className="pointer-events-none absolute inset-0 bg-white"
          initial={{ clipPath: BRANCO_SEM_NADA }}
          animate={{ clipPath: fase === "enchendo" ? BRANCO_CHEIO : BRANCO_SAIU_PELA_DIREITA }}
          transition={{ duration: SEGUNDOS_CADA_ETAPA, ease: CURVA_DE_VELOCIDADE }}
          onAnimationComplete={quandoOBrancoTerminar}/>
      )}
    </div>
  );
}