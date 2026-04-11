import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const rotatingMessages = [
  "Lendo padrões de comunicação do dia a dia...",
  "Identificando sinais que podem estar passando despercebidos...",
  "Mapeando os pontos de maior frustração...",
  "Organizando sua análise personalizada...",
  "Preparando a melhor devolutiva para você...",
];

interface FinalLoadingProps {
  answers: number[];
  onComplete: () => void;
}

function generateInsights(answers: number[]): string[] {
  const insights: string[] = [];

  // answers index mapping (0-based question index):
  // 0 = relação, 1 = idade, 2 = fala, 3 = expressão, 4 = dificuldade,
  // 5 = imagens/gestos, 6 = sentimento, 7 = sinais crise, 8 = frequência,
  // 9 = aprender, 10 = tempo resultado

  const age = answers[1];
  const speech = answers[2];
  const difficulty = answers[4];
  const images = answers[5];
  const feeling = answers[6];
  const crisisSigns = answers[7];

  // Speech-based
  if (speech === 0) {
    insights.push("Pelos seus relatos, a comunicação pode estar acontecendo mais por sinais, comportamento, olhar, gestos ou tentativas indiretas do que por palavras.");
  } else if (speech === 1) {
    insights.push("Pelos seus relatos, já existem algumas palavras, mas é possível que muita comunicação ainda aconteça por gestos, comportamento e expressões que merecem atenção.");
  }

  // Crisis signs
  if (crisisSigns === 0) {
    insights.push("Seu resultado sugere atenção especial aos sinais pequenos que aparecem antes da frustração aumentar, como tensão no corpo, afastamento, agitação ou recusa.");
  } else if (crisisSigns === 2) {
    insights.push("É possível que você já perceba alguns sinais antes das crises, mas ainda precise de ferramentas práticas para agir nesses momentos com mais segurança.");
  }

  // Images/gestures
  if (images === 3) {
    insights.push("Pode haver espaço para melhorar bastante a comunicação com recursos simples e visuais, sem depender apenas da fala.");
  } else if (images === 2) {
    insights.push("É possível que tentativas anteriores com recursos visuais não tenham funcionado por falta de orientação adequada — muitas famílias passam por isso.");
  }

  // Difficulty
  if (difficulty === 0 && insights.length < 3) {
    insights.push("Uma das áreas que mais merece foco no seu caso parece ser a comunicação funcional do dia a dia: pedir, recusar, escolher e sinalizar necessidades básicas.");
  } else if (difficulty === 2 && insights.length < 3) {
    insights.push("Muitas famílias relatam que as crises e frustrações costumam diminuir quando a criança encontra formas mais claras de se expressar no dia a dia.");
  }

  // Feeling
  if ((feeling === 0 || feeling === 1) && insights.length < 3) {
    insights.push("Seus relatos mostram que o desgaste emocional também faz parte dessa rotina, e isso costuma acontecer quando a comunicação da criança ainda não está clara para quem cuida.");
  }

  // Age-based fallback
  if (insights.length < 3) {
    const ageInsights: Record<number, string> = {
      0: "Na faixa etária informada, muitas dúvidas costumam girar em torno de sinais iniciais, gestos, resposta ao nome e formas de comunicação além da fala.",
      1: "Nessa fase, muitas famílias relatam dificuldades com pedidos simples, compreensão da rotina, previsibilidade e crises por frustração.",
      2: "Nessa fase, costuma ser importante observar autonomia, organização da rotina e formas mais funcionais de expressar necessidades.",
      3: "Nessa fase, muitos cuidadores buscam entender melhor sinais emocionais, comportamento, previsibilidade e formas já existentes de comunicação.",
    };
    insights.push(ageInsights[age] ?? ageInsights[0]);
  }

  return insights.slice(0, 3);
}

export default function FinalLoading({ answers, onComplete }: FinalLoadingProps) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const insights = useMemo(() => generateInsights(answers), [answers]);

  useEffect(() => {
    const duration = 10000;
    const interval = 80;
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
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(onComplete, 600);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg w-full text-center space-y-8"
      >
        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Brain className="w-10 h-10 text-primary" />
          </motion.div>
        </motion.div>

        {/* Title */}
        <div className="space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-2xl sm:text-3xl font-extrabold text-foreground"
          >
            Analisando as respostas e preparando sua devolutiva...
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-muted-foreground text-base leading-relaxed"
          >
            Estamos cruzando as informações que você respondeu para identificar os pontos que mais costumam dificultar a comunicação e aumentar a frustração no dia a dia.
          </motion.p>
        </div>

        {/* Insights */}
        <div className="space-y-3">
          {insights.map((insight, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.6, duration: 0.5 }}
              className="bg-primary/5 border border-primary/10 rounded-xl p-4 text-left"
            >
              <p className="text-sm text-foreground/80 leading-relaxed">
                {insight}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Progress bar & rotating messages */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.4 }}
          className="space-y-4"
        >
          <Progress
            value={progress}
            className="h-2.5 bg-muted [&>div]:bg-primary [&>div]:transition-all [&>div]:duration-100"
          />

          <div className="h-6 flex items-center justify-center">
            <AnimatePresence mode="wait">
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
            </AnimatePresence>
          </div>

          <p className="text-muted-foreground text-xs">
            Leia com calma — sua análise está sendo preparada
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
