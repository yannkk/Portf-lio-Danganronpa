"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import WalkingSprite from "./WalkingSprite";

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

export default function PartnerSlot({ className = "" }) {
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState("entrando"); // entrando, parado e saindo

  // quando tá parado, espera uns 5 segundos e manda ele embora
  useEffect(() => {
    if (fase !== "parado") return;
    const id = setTimeout(() => setFase("saindo"), 5000);
    return () => clearTimeout(id);
  }, [fase]);

  function aoTerminarAnimacao() {
    if (fase === "entrando") {
      setFase("parado");
    } else if (fase === "saindo") {
      setIndice((i) => (i + 1) % PARCEIROS.length);
      setFase("entrando");
    }
  }

  const correndo = fase !== "parado";

  return (
    <div className={`relative ${className}`}>
      <motion.div
        key={indice}
        initial={{ x: "-60vw" }}
        animate={{ x: fase === "saindo" ? "60vw" : 0 }}
        transition={
          fase === "saindo"
            ? { duration: 0.7, ease: "easeIn" }
            : { duration: 1.4, ease: "easeOut" }
        }
        onAnimationComplete={aoTerminarAnimacao}>
        <WalkingSprite
          nome={PARCEIROS[indice]}
          interval={correndo ? 80 : 150}
          className="w-full"/>
      </motion.div>
    </div>
  );
}