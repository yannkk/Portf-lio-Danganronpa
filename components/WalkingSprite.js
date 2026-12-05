"use client";

import { useEffect, useState } from "react";

export default function WalkingSprite({
  nome, // personagem normal: monta os caminhos parado/andando sozinho
  frames, // ou uma lista de imagens (ex: Monokuma), que vale mais que o nome
  interval = 150,
  pulo = 3,
  className = "",
}) {
  const [atual, setAtual] = useState(0);

  const imagens = frames ?? [
    `/images/spritedanganronpa/${nome}/${nome}parado.png`,
    `/images/spritedanganronpa/${nome}/${nome}andando.png`,
  ];

  useEffect(() => {
    if (imagens.length < 2) return; // com uma imagem só, não há o que trocar
    const id = setInterval(() => setAtual((a) => (a + 1) % imagens.length), interval);
    return () => clearInterval(id);
  }, [imagens.length, interval]);

  return (
    <div
      className={className}
      style={{ transform: atual === 1 ? `translateY(-${pulo}%)` : "none" }}
    >
      {imagens.map((src, n) => (
        <img key={src} src={src} alt="" className={n === atual ? "block w-full" : "hidden"} />
      ))}
    </div>
  );
}
