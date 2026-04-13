import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircleHeart, ChevronRight, Brain, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import LoadingAnalysis from "@/components/LoadingAnalysis";
import FinalLoading from "@/components/FinalLoading";
import heroMomChild from "@/assets/hero-mom-child.png";

const questions = [
  {
    q: "Qual é sua relação com a criança?",
    options: [
      "Mãe",
      "Pai",
      "Familiar",
      "Cuidador(a) / Profissional",
    ],
  },
  {
    q: "Qual a idade da criança?",
    options: [
      "0 a 3 anos",
      "4 a 6 anos",
      "7 a 10 anos",
      "11 anos ou mais",
    ],
  },
  {
    q: "Seu filho(a) com TEA usa palavras para se comunicar?",
    options: [
      "Não fala nenhuma palavra",
      "Usa algumas palavras isoladas",
      "Fala frases curtas com dificuldade",
      "Já fala, mas a comunicação não flui bem",
    ],
  },
  {
    q: "Como ele(a) costuma se expressar quando quer algo?",
    options: [
      "Chora ou grita",
      "Usa gestos ou aponta",
      "Puxa sua mão ou te leva até o objeto",
      "Não sei identificar",
    ],
  },
  {
    q: "Qual é a maior dificuldade de comunicação no dia a dia?",
    options: [
      "Pedir coisas básicas (água, comida, brinquedo)",
      "Entender a rotina ou prever o que vai acontecer",
      "Lidar com frustrações/crises",
      "Expressar sentimentos ou necessidades físicas (dor, sono)",
    ],
  },
  {
    q: "Você já usou imagens ou gestos para ajudar na comunicação?",
    options: [
      "Sim, uso sempre",
      "Às vezes, mas sem constância",
      "Já tentei, mas não funcionou",
      "Nunca tentei",
    ],
  },
  {
    q: "Como você se sente ao tentar entender seu filho(a)?",
    options: [
      "Totalmente perdido(a), sem saber por onde começar",
      "Ansioso(a) e frustrado(a), mas tentando ajudar",
      "Confiante em alguns momentos, mas gostaria de melhorar",
      "Tranquilo(a), acho que já sei lidar bem",
    ],
  },
  {
    q: "Você costuma perceber sinais antes de uma crise?",
    options: [
      "Não, sempre me pego de surpresa",
      "Sim, sempre percebo",
      "Às vezes noto, mas não sei como agir",
      "Meu filho(a) não costuma ter crises",
    ],
  },
  {
    q: "Com que frequência você dedica tempo específico para trabalhar a comunicação?",
    options: [
      "Não consigo dedicar tempo",
      "Alguns minutos por dia",
      "Cerca de 30 minutos diários",
      "Mais de uma hora por dia",
    ],
  },
  {
    q: "Você gostaria de aprender formas simples e práticas de entender melhor seu filho(a)?",
    options: [
      "Sim, preciso muito disso",
      "Sim, seria útil",
      "Talvez, depende do método",
      "Não, acho que não preciso",
    ],
  },
  {
    q: "Se existisse um método simples para reduzir crises e melhorar a compreensão mútua, em quanto tempo acha que veria diferença?",
    options: [
      "Não sei dizer",
      "Em mais de 6 meses",
      "Entre 3 e 6 meses",
      "Em menos de 1 mês",
    ],
  },
];

const fadeSlide = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
  transition: { duration: 0.35, ease: "easeOut" as const },
};

export default function Quiz() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"landing" | "quiz" | "loading" | "finalLoading" | "result">("landing");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [ageAnswer, setAgeAnswer] = useState(0);

  const handleStart = () => setStep("quiz");

  const handleSelect = (idx: number) => {
    setSelected(idx);
    setTimeout(() => {
      const newAnswers = [...answers, idx];
      setAnswers(newAnswers);
      setSelected(null);
      // After question 2 (index 1), show loading screen
      if (current === 1) {
        setAgeAnswer(idx);
        setStep("loading");
      } else if (current + 1 >= questions.length) {
        setStep("finalLoading");
      } else {
        setCurrent((c) => c + 1);
      }
    }, 400);
  };

  const handleLoadingComplete = () => {
    setCurrent((c) => c + 1);
    setStep("quiz");
  };

  const handleFinalLoadingComplete = () => {
    setStep("result");
  };

  if (step === "landing") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 overflow-hidden relative" style={{ background: "linear-gradient(180deg, #F8FBFF 0%, #E6F4FF 100%)", fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif", color: "#1a2332" }}>
        {/* Puzzle piece outlines in background */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
          <path d="M60 40 h20 v-10 a10 10 0 0 1 20 0 v10 h20 v20 h10 a10 10 0 0 1 0 20 h-10 v20 h-20 v10 a10 10 0 0 1-20 0 v-10 h-20 z" fill="none" stroke="#00C4B4" strokeWidth="2" transform="translate(20, 60)"/>
          <path d="M60 40 h20 v-10 a10 10 0 0 1 20 0 v10 h20 v20 h10 a10 10 0 0 1 0 20 h-10 v20 h-20 v10 a10 10 0 0 1-20 0 v-10 h-20 z" fill="none" stroke="#00C4B4" strokeWidth="2" transform="translate(280, 20) rotate(15)"/>
          <path d="M60 40 h20 v-10 a10 10 0 0 1 20 0 v10 h20 v20 h10 a10 10 0 0 1 0 20 h-10 v20 h-20 v10 a10 10 0 0 1-20 0 v-10 h-20 z" fill="none" stroke="#00C4B4" strokeWidth="2" transform="translate(500, 120) rotate(-10)"/>
          <path d="M60 40 h20 v-10 a10 10 0 0 1 20 0 v10 h20 v20 h10 a10 10 0 0 1 0 20 h-10 v20 h-20 v10 a10 10 0 0 1-20 0 v-10 h-20 z" fill="none" stroke="#00C4B4" strokeWidth="2" transform="translate(100, 500) rotate(25)"/>
          <path d="M60 40 h20 v-10 a10 10 0 0 1 20 0 v10 h20 v20 h10 a10 10 0 0 1 0 20 h-10 v20 h-20 v10 a10 10 0 0 1-20 0 v-10 h-20 z" fill="none" stroke="#00C4B4" strokeWidth="2" transform="translate(400, 450) rotate(-20)"/>
          <path d="M60 40 h20 v-10 a10 10 0 0 1 20 0 v10 h20 v20 h10 a10 10 0 0 1 0 20 h-10 v20 h-20 v10 a10 10 0 0 1-20 0 v-10 h-20 z" fill="none" stroke="#00C4B4" strokeWidth="2" transform="translate(700, 300) rotate(30)"/>
          <path d="M60 40 h20 v-10 a10 10 0 0 1 20 0 v10 h20 v20 h10 a10 10 0 0 1 0 20 h-10 v20 h-20 v10 a10 10 0 0 1-20 0 v-10 h-20 z" fill="none" stroke="#00C4B4" strokeWidth="2" transform="translate(900, 80) rotate(-5)"/>
          <path d="M60 40 h20 v-10 a10 10 0 0 1 20 0 v10 h20 v20 h10 a10 10 0 0 1 0 20 h-10 v20 h-20 v10 a10 10 0 0 1-20 0 v-10 h-20 z" fill="none" stroke="#00C4B4" strokeWidth="2" transform="translate(1100, 400) rotate(12)"/>
        </svg>

        <div className="max-w-lg w-full text-center space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto"
          >
            <img
              src={heroMomChild}
              alt="Mãe feliz se comunicando com seu filho autista"
              width={800}
              height={800}
              className="w-48 h-48 sm:w-56 sm:h-56 mx-auto object-contain rounded-2xl"
            />
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
              className="text-3xl sm:text-4xl font-extrabold leading-tight"
              style={{ color: "#1a2332" }}
            >
              Descubra os sinais que seu filho autista não verbal já dá no dia a dia
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
              className="text-base sm:text-lg leading-relaxed"
              style={{ color: "#4a5568" }}
            >
              Responda algumas perguntas rápidas e veja se você está conseguindo identificar os sinais, necessidades e formas de comunicação que muitas vezes passam despercebidos.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          >
            <Button variant="quiz" size="lg" className="w-full py-6 text-lg rounded-xl" onClick={handleStart}>
              Começar análise gratuita
              <ChevronRight className="w-5 h-5 ml-1" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="flex items-center justify-center gap-2 text-sm"
            style={{ color: "#718096" }}
          >
            <MessageCircleHeart className="w-4 h-4" style={{ color: "#00C4B4" }} />
            <span>Leva menos de 1 minuto · 100% gratuito</span>
          </motion.div>
        </div>
      </div>
    );
  }

  if (step === "loading") {
    return <LoadingAnalysis ageIndex={ageAnswer} onComplete={handleLoadingComplete} />;
  }

  if (step === "finalLoading") {
    return <FinalLoading answers={answers} onComplete={handleFinalLoadingComplete} />;
  }

  if (step === "result") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "linear-gradient(180deg, #F8FBFF 0%, #E6F4FF 100%)", fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif", color: "#1a2332" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-lg w-full text-center space-y-8"
        >
          <div className="mx-auto w-20 h-20 rounded-2xl flex items-center justify-center" style={{ background: "rgba(0,196,180,0.1)" }}>
            <Sparkles className="w-10 h-10" style={{ color: "#00C4B4" }} />
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl font-extrabold" style={{ color: "#1a2332" }}>
              Sua análise está pronta!
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: "#4a5568" }}>
              Com base nas suas respostas, identificamos pontos importantes sobre a comunicação do seu filho(a). Você pode estar deixando passar sinais valiosos no dia a dia.
            </p>
          </div>

          <div className="rounded-2xl p-6 space-y-4 text-left" style={{ background: "#FFFFFF", border: "1px solid #E2E8F0" }}>
            <div className="flex items-center gap-3">
              <Brain className="w-6 h-6" style={{ color: "#00C4B4" }} />
              <span className="font-semibold" style={{ color: "#1a2332" }}>Próximo passo recomendado</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#4a5568" }}>
              Acesse o método completo para aprender a identificar e responder aos sinais do seu filho(a), reduzir crises e melhorar a conexão no dia a dia.
            </p>
          </div>

          <Button variant="quiz" size="lg" className="w-full py-6 text-lg rounded-xl" onClick={() => navigate("/oferta#preco")}>
            Quero acessar o método
            <ChevronRight className="w-5 h-5 ml-1" />
          </Button>
        </motion.div>
      </div>
    );
  }

  const question = questions[current];
  const progress = ((current) / questions.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: "linear-gradient(180deg, #F8FBFF 0%, #E6F4FF 100%)", fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif", color: "#1a2332" }}>
      <div className="max-w-lg w-full space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm" style={{ color: "#718096" }}>
            <span>Pergunta {current + 1} de {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" style={{ background: "#CBD5E0" }} />
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={current} {...fadeSlide} className="space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold leading-snug" style={{ color: "#1a2332" }}>
              {question.q}
            </h2>

            <div className="space-y-3">
              {question.options.map((opt, idx) => (
                <button
                  key={idx}
                  className="w-full rounded-xl text-left flex items-center h-auto py-4 px-5 font-medium transition-all whitespace-normal border"
                  style={{
                    background: selected === idx ? "rgba(0,196,180,0.12)" : "#FFFFFF",
                    borderColor: selected === idx ? "#00C4B4" : "#E2E8F0",
                    borderWidth: selected === idx ? "2px" : "1px",
                    color: "#1a2332",
                  }}
                  onClick={() => handleSelect(idx)}
                >
                  <span className="mr-3 w-7 h-7 rounded-lg flex items-center justify-center text-sm font-semibold shrink-0" style={{ background: "#EDF2F7", color: "#718096" }}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
