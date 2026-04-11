import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const ageTexts: Record<number, string> = {
  0: "Nessa fase, muitos pais têm dúvidas sobre sinais iniciais de comunicação, atenção compartilhada, gestos, resposta ao nome e formas de expressão além da fala.",
  1: "Nessa fase, muitas famílias relatam desafios com pedidos simples, compreensão da rotina, frustrações, crises e dificuldade para entender o que a criança está tentando comunicar.",
  2: "Nessa fase, é comum surgirem dúvidas sobre autonomia, expressão de necessidades, previsibilidade, comportamento em diferentes ambientes e formas mais funcionais de comunicação.",
  3: "Nessa fase, muitos cuidadores buscam entender melhor comportamentos, sinais emocionais, formas de comunicação já existentes e maneiras de reduzir o desgaste no dia a dia.",
};

const rotatingMessages = [
  "Lendo padrão de comunicação...",
  "Mapeando dificuldades mais comuns...",
  "Preparando análise personalizada...",
];

interface LoadingAnalysisProps {
  ageIndex: number;
  onComplete: () => void;
}

export default function LoadingAnalysis({ ageIndex, onComplete }: LoadingAnalysisProps) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const duration = 5000;
    const interval = 50;
    const step = 100 / (duration / interval);
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, interval);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % rotatingMessages.length);
    }, 1600);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(onComplete, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg w-full text-center space-y-8"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Eye className="w-10 h-10 text-primary" />
          </motion.div>
        </motion.div>

        <div className="space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-2xl sm:text-3xl font-extrabold text-foreground"
          >
            Analisando o perfil da criança...
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-muted-foreground text-base leading-relaxed"
          >
            Com base na idade informada, estamos identificando padrões comuns de comunicação e os pontos que mais costumam gerar dúvidas no dia a dia.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-primary/80 text-sm leading-relaxed italic"
          >
            {ageTexts[ageIndex] ?? ageTexts[0]}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className="space-y-4"
        >
          <Progress value={progress} className="h-2.5 bg-muted [&>div]:bg-primary [&>div]:transition-all [&>div]:duration-100" />

          <div className="h-6 flex items-center justify-center">
            <motion.span
              key={messageIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="text-primary text-sm font-medium"
            >
              {rotatingMessages[messageIndex]}
            </motion.span>
          </div>

          <p className="text-muted-foreground text-xs">
            Isso leva apenas alguns segundos
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
