"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useProfileStore } from "@/store/useAppStore";
import { ArrowRight, ArrowLeft, Zap, Loader2, Sparkles } from "lucide-react";
import type { DnaResult } from "@/types";

const QUESTIONS = [
  { id: "q1", text: "Je préfère les hôtels avec tout le confort", dimension: "comfort", weight: 1 },
  { id: "q2", text: "Je veux vivre comme un local, pas comme un touriste", dimension: "culture", weight: 1 },
  { id: "q3", text: "Je suis toujours partant pour une randonnée imprévue", dimension: "adventure", weight: 1 },
  { id: "q4", text: "Voyager seul(e) ne me fait pas peur", dimension: "spontaneity", weight: 1 },
  { id: "q5", text: "Je prévois chaque journée à l'avance", dimension: "comfort", weight: -1 },
  { id: "q6", text: "Je préfère les auberges de jeunesse pour rencontrer du monde", dimension: "social", weight: 1 },
  { id: "q7", text: "Un musée est incontournable dans chaque ville", dimension: "culture", weight: 1 },
  { id: "q8", text: "Je suis prêt à changer mes plans à la dernière minute", dimension: "spontaneity", weight: 1 },
  { id: "q9", text: "Soirées et rencontres sont essentielles en voyage", dimension: "social", weight: 1 },
  { id: "q10", text: "Je cherche des sensations fortes (saut, rafting, etc.)", dimension: "adventure", weight: 1 },
  { id: "q11", text: "J'aime les guides touristiques et visites organisées", dimension: "comfort", weight: 1 },
  { id: "q12", text: "Discuter avec les habitants est ce qu'il y a de mieux", dimension: "culture", weight: 1 },
  { id: "q13", text: "Ma valise est toujours prête à partir", dimension: "spontaneity", weight: 1 },
  { id: "q14", text: "Voyager en groupe est plus amusant que seul", dimension: "social", weight: 1 },
  { id: "q15", text: "Un peu d'inconfort fait partie de l'aventure", dimension: "adventure", weight: 1 },
];

const ARCHETYPES: Record<string, { name: string; desc: string; primary: string }> = {
  "Explorateur Intrépide": { name: "Explorateur Intrépide", desc: "Vous vivez pour l'inconnu. Les chemins non tracés et les défis imprévus sont votre carburant.", primary: "adventure" },
  "Voyageur Culturel": { name: "Voyageur Culturel", desc: "Chaque destination est une leçon d'histoire et de culture. Vous voyagez pour comprendre le monde.", primary: "culture" },
  "Nomade Social": { name: "Nomade Social", desc: "Les rencontres sont le cœur de vos voyages. Votre réseau s'étend à chaque nouveau départ.", primary: "social" },
  "Globe-trotteur Équilibré": { name: "Globe-trotteur Équilibré", desc: "Vous aimez le confort mais savez sortir de votre zone. Un mélange parfait d'aventure et de douceur.", primary: "comfort" },
  "Esprit Libre": { name: "Esprit Libre", desc: "Pas de plan, pas de limite. Vous suivez le vent et chaque journée est une nouvelle surprise.", primary: "spontaneity" },
  "Aventurier Polyvalent": { name: "Aventurier Polyvalent", desc: "Vous excellez dans tous les domaines du voyage. Aussi à l'aise en 5 étoiles que dans la nature sauvage.", primary: "adventure" },
};

export default function DnaPage() {
  const router = useRouter();
  const { setDna } = useProfileStore();
  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    adventure: 50, culture: 50, comfort: 50, social: 50, spontaneity: 50,
  });
  const [result, setResult] = useState<DnaResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAnswer = (value: number) => {
    const q = QUESTIONS[currentQ];
    const dim = q.dimension;
    const newScores = { ...scores, [dim]: Math.max(0, Math.min(100, scores[dim] + value * q.weight * 10)) };
    setScores(newScores);

    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      calculateResult(newScores);
    }
  };

  const calculateResult = (finalScores: Record<string, number>) => {
    setIsProcessing(true);
    setTimeout(() => {
      const maxDim = Object.entries(finalScores).sort((a, b) => b[1] - a[1])[0][0];
      const archetype = Object.values(ARCHETYPES).find(a => a.primary === maxDim) || ARCHETYPES["Aventurier Polyvalent"];
      const dna: DnaResult = {
        adventure: finalScores.adventure,
        culture: finalScores.culture,
        comfort: finalScores.comfort,
        social: finalScores.social,
        spontaneity: finalScores.spontaneity,
        archetype: archetype.name,
        archetypeDesc: archetype.desc,
      };
      setResult(dna);
      setDna(dna);
      setIsProcessing(false);
      setStep("result");
    }, 2000);
  };

  const restart = () => {
    setStep("intro");
    setCurrentQ(0);
    setScores({ adventure: 50, culture: 50, comfort: 50, social: 50, spontaneity: 50 });
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col relative overflow-hidden">
      <div className="mesh-bg" />
      <div className="fixed top-[-20%] left-[-10%] w-[55%] h-[55%] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent-dim/8 blur-[130px] rounded-full pointer-events-none" />
      <div className="fixed top-[30%] right-[15%] w-[20%] h-[20%] bg-accent/5 blur-[80px] rounded-full pointer-events-none" />
      <main className="flex-1 flex items-center justify-center p-6 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {step === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-lg text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 bg-accent/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 border border-accent/10"
              >
                <Zap className="text-accent" size={36} />
              </motion.div>
              <h1 className="font-display text-5xl font-bold mb-4 tracking-tighter">
                Voyage <span className="gradient-text">DNA</span>
              </h1>
              <p className="text-text-muted text-lg mb-6 font-medium leading-relaxed">
                Découvrez votre profil de voyageur unique. 15 questions pour révéler votre style et trouver vos compagnons idéaux.
              </p>
              <div className="flex flex-wrap justify-center gap-3 mb-12">
                {["Aventure", "Culture", "Confort", "Social", "Spontanéité"].map(tag => (
                  <span key={tag} className="badge badge-accent px-4 py-2">
                    {tag}
                  </span>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep("quiz")}
                className="btn-accent px-12 py-5 text-sm font-black uppercase tracking-[0.2em]"
              >
                Commencer le test
              </motion.button>
            </motion.div>
          )}

          {step === "quiz" && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl w-full"
            >
              {/* Progress */}
              <div className="flex items-center gap-4 mb-12">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] gradient-text">
                  Question {currentQ + 1}/{QUESTIONS.length}
                </span>
                <div className="flex-1 progress-bar">
                  <motion.div
                    className="progress-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQ) / QUESTIONS.length) * 100}%` }}
                    transition={{ duration: 0.5, ease: "circOut" }}
                  />
                </div>
                <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">
                  {Math.round((currentQ / QUESTIONS.length) * 100)}%
                </span>
              </div>

              {/* Question */}
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card p-10 rounded-[3.5rem] mb-10"
              >
                <div className="badge badge-accent mb-4">{QUESTIONS[currentQ].dimension}</div>
                <h2 className="font-display text-3xl font-bold mb-8 tracking-tighter leading-tight">
                  {QUESTIONS[currentQ].text}
                </h2>

                <div className="flex items-center justify-between gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02, borderColor: "rgba(239, 68, 68, 0.3)" }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleAnswer(-1)}
                    className="btn-shadowset flex-1 py-4 text-[10px] font-black uppercase tracking-widest"
                  >
                    Pas du tout
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleAnswer(0)}
                    className="btn-shadowset flex-1 py-4 text-[10px] font-black uppercase tracking-widest"
                  >
                    Mitigé
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleAnswer(1)}
                    className="btn-shadowset-accent flex-1 py-4 text-[10px] font-black uppercase tracking-widest"
                  >
                    Totalement
                  </motion.button>
                </div>
              </motion.div>

              {/* Mini scores bar */}
              <div className="flex gap-2">
                {Object.entries(scores).map(([dim, val]) => (
                  <div key={dim} className="flex-1 glass-card p-3 rounded-2xl text-center">
                    <div className="text-[7px] font-black uppercase tracking-widest text-text-muted mb-1">{dim.slice(0, 4)}</div>
                    <div className="text-xs font-bold gradient-text">{val}%</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === "result" && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-lg text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-24 h-24 bg-accent/5 rounded-[3rem] flex items-center justify-center mx-auto mb-8 border border-accent/20 relative"
              >
                <Sparkles className="text-accent" size={40} />
                <motion.div
                  animate={{ scale: [1, 1.4], opacity: [0.4, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-[3rem] border border-accent"
                />
              </motion.div>

              <span className="badge badge-accent mb-4">Votre profil de voyage</span>
              <h1 className="font-display text-5xl font-bold mb-4 tracking-tighter gradient-text">{result.archetype}</h1>
              <p className="text-text-muted text-base mb-10 font-medium leading-relaxed max-w-md mx-auto">{result.archetypeDesc}</p>

              {/* Radar-style scores */}
              <div className="grid grid-cols-5 gap-3 mb-10">
                {Object.entries(result).filter(([k]) => k !== "archetype" && k !== "archetypeDesc").map(([dim, val]) => (
                  <div key={dim} className="glass-card p-4 rounded-2xl">
                    <div className="text-[7px] font-black uppercase tracking-widest text-text-muted mb-2">{dim}</div>
                    <div className="text-lg font-bold gradient-text">{val}%</div>
                    <div className="w-full progress-bar mt-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${val}%` }}
                        transition={{ duration: 1, delay: 0.5, ease: "circOut" }}
                        className="progress-bar-fill"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={restart}
                  className="btn-shadowset px-8 py-4 text-[10px] font-black uppercase tracking-widest"
                >
                  Refaire le test
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push("/dashboard/profile")}
                  className="btn-accent px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2"
                >
                  Voir mon profil <ArrowRight size={14} />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
