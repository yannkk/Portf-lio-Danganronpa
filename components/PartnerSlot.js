"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import WalkingSprite from "./WalkingSprite";

const PASTA = "/images/spritedanganronpa";

const PARCEIROS = [
  "chiaki",
  "akane",
  "fuyuhiko",
  "gundham",
  "hiyoko",
  "ibuki",
  "kazuichi",
  "mahiru",
  "mikan",
  "nagito",
  "nekomaru",
  "peko",
  "sonia",
  "teru",
];

const MONOKUMA = [
  `${PASTA}/monokuma/monokumatitle.png`,
  `${PASTA}/monokuma/monokumatitle2.png`,
];

const MONOMI = [
  `${PASTA}/monomi/monomititle.png`,
  `${PASTA}/monomi/monomititle2.png`,
];

// tempos em segundos: mexa aqui para ajustar o ritmo
const TEMPO_PARADO = 5; // quanto o parceiro fica andando com o Hinata
const MONOKUMA_CHEGADA = 2; // Monokuma vindo da esquerda até o parceiro
const MONOKUMA_LEVADA = 2.2; // os dois indo embora pela direita
const MONOMI_CHEGADA = 1.6; // Monomi voando até o parceiro
const MONOMI_LEVADA = 1.8; // os dois voando embora

// o quanto a Monomi voa mais alto que o parceiro, no começo e no fim do voo
// (negativo = para cima). Mude para ela começar/terminar mais alta ou mais baixa
const ALTURA_DO_VOO = "-12vh";

export default function PartnerSlot({ className = "" }) {
  const [indice, setIndice] = useState(0);
  // entrando -> parado -> chegando -> levando -> (próximo parceiro) entrando...
  const [fase, setFase] = useState("entrando");

  const parceiro = PARCEIROS[indice];
  // posição par sai com o Monokuma, posição ímpar sai com a Monomi
  const saida = indice % 2 === 0 ? "monokuma" : "monomi";

  const levando = fase === "levando";
  const buscadorNaTela = fase === "chegando" || levando;
  const pendurado = saida === "monomi" && levando; // a Monomi segura o parceiro no ar
  const tempoChegada = saida === "monomi" ? MONOMI_CHEGADA : MONOKUMA_CHEGADA;
  const tempoLevada = saida === "monomi" ? MONOMI_LEVADA : MONOKUMA_LEVADA;

  // parado por um tempo, depois quem vem buscar aparece
  useEffect(() => {
    if (fase !== "parado") return;
    const id = setTimeout(() => setFase("chegando"), TEMPO_PARADO * 1000);
    return () => clearTimeout(id);
  }, [fase]);

  // o parceiro avisa quando termina de entrar e quando termina de ser levado
  function aoTerminarParceiro() {
    if (fase === "entrando") {
      setFase("parado");
    } else if (fase === "levando") {
      setIndice((i) => (i + 1) % PARCEIROS.length);
      setFase("entrando");
    }
  }

  // quem vem buscar (Monokuma ou Monomi) avisa quando chegou até o parceiro
  function aoTerminarChegada() {
    if (fase === "chegando") setFase("levando");
  }

  return (
    <div className={`relative ${className}`}>
      {/* o parceiro */}
      <motion.div
        key={indice}
        initial={{ x: "-60vw" }}
        animate={{
          x: levando ? "60vw" : 0,
          y: pendurado ? ALTURA_DO_VOO : 0,
        }}
        transition={
          levando
            ? { duration: tempoLevada, ease: "linear" }
            : { duration: 1.4, ease: "easeOut" }
        }
        onAnimationComplete={aoTerminarParceiro}
      >
        <WalkingSprite
          key={pendurado ? "pendurado" : "andando"}
          nome={parceiro}
          // pendurado, ele fica só com a imagem parada (sem mexer as pernas)
          frames={pendurado ? [`${PASTA}/${parceiro}/${parceiro}parado.png`] : undefined}
          interval={fase === "entrando" ? 80 : 150}
          className="w-full"
        />
      </motion.div>

      {/* Monokuma: anda pelo chão, vem por trás do parceiro e leva ele */}
      {buscadorNaTela && saida === "monokuma" && (
        <motion.div
          className="absolute bottom-0 left-0 w-full"
          initial={{ x: "-60vw" }}
          animate={{ x: levando ? "55vw" : "-5vw" }}
          transition={{ duration: levando ? tempoLevada : tempoChegada, ease: "linear" }}
          onAnimationComplete={aoTerminarChegada}
        >
          <WalkingSprite frames={MONOKUMA} interval={200} pulo={0} className="w-full" />
        </motion.div>
      )}

      {/* Monomi: voa, fica em cima do parceiro e leva ele pendurado */}
      {buscadorNaTela && saida === "monomi" && (
        <div className="absolute bottom-[90%] left-1/2 w-[70%] -translate-x-1/2">
          <motion.div
            initial={{ x: "-60vw", y: ALTURA_DO_VOO }}
            animate={{
              x: levando ? "60vw" : 0,
              y: levando ? ALTURA_DO_VOO : 0,
            }}
            transition={{ duration: levando ? tempoLevada : tempoChegada, ease: "linear" }}
            onAnimationComplete={aoTerminarChegada}
          >
            <WalkingSprite frames={MONOMI} interval={200} pulo={0} className="w-full" />
          </motion.div>
        </div>
      )}
    </div>
  );
}
