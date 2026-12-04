"use client";

import { useEffect, useState } from "react";

export default function WalkingSprite({
  nome,
  interval = 150,
  pulo = 3,
  className = "",
}) {
  const [passo, setPasso] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setPasso((p) => !p), interval);
    return () => clearInterval(id);
  }, [interval]);

  const base = `/images/spritedanganronpa/${nome}/${nome}`;

  return (
    <div
      className={className}
      style={{ transform: passo ? `translateY(-${pulo}%)` : "none" }}
    >
      <img src={`${base}parado.png`} alt="" className={passo ? "hidden" : "block w-full"} />
      <img src={`${base}andando.png`} alt="" className={passo ? "block w-full" : "hidden"} />
    </div>
  );
}