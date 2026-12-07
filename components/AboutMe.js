"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// imagens que ficam piscando no glitch
const GLITCH = [
  "/images/sobremim/nagitopraia.png",
  "/images/sobremim/nagitopraia2.png",
  "/images/sobremim/nagitopraia3.png",
  "/images/sobremim/nagitopraia4.png",
];

// apelido pro caminho, pra não precisar repetir ele toda hora
const PRAIA = "/images/sobremim/nagitopraia4.png";
const HINATAMOGGING = "/images/sobremim/hinatamogging.png";
const HINATAMOGGING2 = "/images/sobremim/hinatamogging2.png";

// aqui ficam as falas. cada uma tem nome, fala, cor e imagem
// sem imagem = tela preta
// pra por audio é só adicionar audio: "/audio/arquivo.mp3" na fala
const FALAS = [
  {
    nome: "???",
    fala: "Ei...",
    cor: "#ffffff",
    // audio: "/audio/ei.mp3",
  },
  { nome: "???", fala: "Consegue me ouvir...?", cor: "#ffffff" },
  { nome: "???", fala: "Você está bem?", cor: "#ffffff", imagem: PRAIA },
  { nome: "???", fala: "Você parece estar bem confuso...", cor: "#ffffff", imagem: PRAIA },
  { nome: "???", fala: "Para ser honesto, eu também... Não, todos aqui sentem o mesmo.", cor: "#ffffff", imagem: PRAIA },
  { nome: "???", fala: "Desde que quando de repente... fomos colocados nesta situação estranha.", cor: "#ffffff", imagem: PRAIA },
  { nome: "???", fala: "...", cor: "#ffffff", imagem: PRAIA },
  { nome: "???", fala: "...Ei, está me ouvindo?", cor: "#ffffff", imagem: PRAIA },
  { nome: "???", fala: "...", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "Não entendo...", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "Por que estou... aqui...?", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "...", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "O que aconteceu...?", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "Primeiro eu deveria tentar me lembrar...", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "Eu comecei a pensar, desembaraçando os nós que haviam se formado em minha mente", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "pense-pense-pense-pense-pense-pense-pense.", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "Ao reunir minhas memórias dispersas, começo a lembrar o que realmente aconteceu...", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "...", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "...", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "Isso mesmo... eu...", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "Eu...", cor: "#6cbffd", imagem: PRAIA },
  { nome: "???", fala: "Esse dia... não foi um dia típico pra mim...", cor: "#6cbffd", fade: true },
  { nome: "???", fala: "Foi um dia... mais significante que qualquer outro.", cor: "#6cbffd" },
  { nome: "???", fala: "E quando esse dia finalmente chegou, eu senti orgulho de uma maneira que não dava pra colocar em palavras", imagem: HINATAMOGGING, fade: true, cor: "#6cbffd" },
  { nome: "???", fala: "", imagem: HINATAMOGGING, cor: "#6cbffd" },
  { nome: "???", fala: "Me senti como... se eu fizesse parte de algo maior que a minha própria existência. Isso faz algum sentido?", imagem: HINATAMOGGING, cor: "#6cbffd" },
  { nome: "???", fala: "Na verdade, era exatamente como se parecia... Eu estava realmente em um sonho.", imagem: HINATAMOGGING, cor: "#6cbffd" },
  { nome: "???", fala: "Academia Pico da Esperança...", fade:true, cor: "#ffbb00" },
  { nome: "???", fala: "Para mim esse lugar era muito mais do que só uma escola.", imagem: HINATAMOGGING2, fade:true, cor: "#6cbffd" },
  { nome: "???", fala: "Crianças que ama jogar beisebol irão se unir às ligas escolares...", imagem: HINATAMOGGING2, cor: "#6cbffd" },
  { nome: "???", fala: "Crianças que ama jogar futebol irão se unir aos times de alta reputação", imagem: HINATAMOGGING2, cor: "#6cbffd" },
  { nome: "???", fala: "E desde que eu era criança, me sentia da mesma maneira sobre a Academia Pico da Esperança...", imagem: HINATAMOGGING2, cor: "#6cbffd" },


];

// junta todas as imagens usadas, sem repetir (o Set tira as repetidas)
const TODAS_IMAGENS = [
  ...new Set([...GLITCH, ...FALAS.map((f) => f.imagem).filter(Boolean)]),
];

// quantas falas rolam na tela preta antes da arte
const ANTES_DA_ARTE = 2;

export default function AboutMe() {
  // qual fala tá na tela (0 = primeira)
  const [indice, setIndice] = useState(0);

  // em que parte da animação a gente tá:
  // "preto" = tela preta com as primeiras falas
  // "branco" = tela ficando branca
  // "arte" = branco sumindo e glitch rolando por 3 segundos
  // "dialogo" = arte parada com a caixa de fala
  const [cena, setCena] = useState("preto");

  // qual imagem do glitch tá aparecendo (0 a 3)
  const [frame, setFrame] = useState(0);

  // quantas letras da fala já foram digitadas
  const [letras, setLetras] = useState(0);

  // true enquanto o espaço tá segurado
  const [espaco, setEspaco] = useState(false);

  // a fala de agora
  const falaAtual = FALAS[indice];

  // true se ainda tá digitando a fala
  const digitando = letras < falaAtual.fala.length;

  // true durante a transição pra arte (nessa hora não dá pra avançar)
  const animando = cena === "branco" || cena === "arte";

  // imagem do fundo: no glitch usa as do glitch, fora dele usa a da fala
  const imagemAtual = cena === "arte" ? GLITCH[frame] : falaAtual.imagem;

  // ---------- AVANÇAR PRA PRÓXIMA FALA ----------
  function proximaFala() {
    if (animando) return; // tá no meio da animação, não faz nada

    // se for a última fala da tela preta, começa a animação
    if (cena === "preto" && indice === ANTES_DA_ARTE - 1) {
      setCena("branco");
      return;
    }

    // se ainda tem fala, vai pra próxima e zera as letras
    if (indice < FALAS.length - 1) {
      setIndice(indice + 1);
      setLetras(0);
    }
  }

  // ---------- O QUE O ENTER FAZ ----------
  function apertouEnter() {
    if (animando) return;

    if (digitando) {
      // tava digitando: mostra a fala toda de uma vez
      setLetras(falaAtual.fala.length);
    } else {
      // já tava completa: vai pra próxima
      proximaFala();
    }
  }

  // ---------- OUVIR AS TECLAS ----------
  useEffect(() => {
    function aoApertar(e) {
      if (e.key === "Enter" && !e.repeat) apertouEnter();

      if (e.key === " ") {
        e.preventDefault(); // não deixa a página rolar com o espaço
        setEspaco(true);
      }
    }

    function aoSoltar(e) {
      if (e.key === " ") setEspaco(false);
    }

    // se a janela perder o foco, solta o espaço (senão trava segurado)
    function aoSairDaJanela() {
      setEspaco(false);
    }

    window.addEventListener("keydown", aoApertar);
    window.addEventListener("keyup", aoSoltar);
    window.addEventListener("blur", aoSairDaJanela);
    return () => {
      window.removeEventListener("keydown", aoApertar);
      window.removeEventListener("keyup", aoSoltar);
      window.removeEventListener("blur", aoSairDaJanela);
    };
  }, [indice, cena, letras]);

  // ---------- ESPAÇO SEGURADO = AVANÇA RÁPIDO ----------
  // enquanto o espaço tá apertado, passa uma fala a cada 80ms
  useEffect(() => {
    if (!espaco) return;
    const id = setInterval(proximaFala, 80);
    return () => clearInterval(id);
  }, [espaco, indice, cena]);

  // ---------- EFEITO DE DIGITAR ----------
  // a cada 40ms mostra mais uma letra, até acabar a fala
  useEffect(() => {
    if (!digitando) return;
    const id = setTimeout(() => setLetras(letras + 1), 40);
    return () => clearTimeout(id);
  }, [letras, indice]);

  // ---------- AUDIO DA FALA ----------
  // toca o audio da fala (se tiver). quando a fala muda, o audio é cortado
  useEffect(() => {
    if (!falaAtual.audio) return;
    if (animando) return; // na transição não toca nada

    const som = new Audio(falaAtual.audio);
    som.play().catch(() => {}); // se o navegador bloquear, ignora
    return () => som.pause();
  }, [indice, cena]);

  // ---------- GLITCH DE 3 SEGUNDOS ----------
  useEffect(() => {
    if (cena !== "arte") return;

    const timers = [];

    // 300 trocas, uma a cada 10ms = 3 segundos
    for (let i = 0; i < 300; i++) {
      timers.push(setTimeout(() => setFrame(i % 4), i * 10));
    }

    // acabou: começa o diálogo
    timers.push(
      setTimeout(() => {
        setIndice(ANTES_DA_ARTE);
        setLetras(0);
        setCena("dialogo");
      }, 3000)
    );

    return () => timers.forEach(clearTimeout);
  }, [cena]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      {/* todas as imagens ficam na tela (escondidas) pra já carregarem.
          só a atual fica visível. se não tiver, sobra o fundo preto */}
      {TODAS_IMAGENS.map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover ${
          falaAtual.fade ? "transition-opacity duration-1000" : ""
          } ${src === imagemAtual ? "opacity-100" : "opacity-0"}`}
        />
    ))}

      {/* caixa preta transparente com degradê no topo: só no diálogo */}
      {cena === "dialogo" && (
        <div className="absolute bottom-0 left-0 h-[35%] w-full bg-black/70">
          <div className="absolute bottom-full left-0 h-[15%] w-full bg-gradient-to-t from-black/70 to-transparent" />
        </div>
      )}

      {/* nome e fala (somem durante o glitch) */}
      {cena !== "arte" && (
        <div className="absolute bottom-0 left-0 h-[35%] w-full px-[2.5%] pt-[2vw]">
          <p className="text-[2vw] font-bold text-white">{falaAtual.nome}</p>

          {/* a parte que falta fica invisível só pra segurar o espaço da linha */}
          <p
            className="ml-[1.5%] mt-[0.5vw] w-[70%] text-[2.4vw] leading-snug"
            style={{ color: falaAtual.cor }}
          >
            <span>{falaAtual.fala.slice(0, letras)}</span>
            <span className="invisible">{falaAtual.fala.slice(letras)}</span>
          </p>
        </div>
      )}

      {/* branco 1: a tela fica toda branca */}
      {cena === "branco" && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-50 bg-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          onAnimationComplete={() => setCena("arte")}
        />
      )}

      {/* branco 2: o branco some e mostra a arte */}
      {cena === "arte" && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-50 bg-white"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        />
      )}
    </main>
  );
}