import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Heart, ShieldCheck, BookOpen, Eye, MessageCircle, Puzzle,
  HandHeart, Lightbulb, Gift, CheckCircle2, Star, ChevronRight,
  Users, Play, FileText, Layout, ArrowRight, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel, CarouselContent, CarouselItem,
  CarouselPrevious, CarouselNext
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";
import testimonial4 from "@/assets/testimonial-4.jpg";

function FadeInSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const modules = [
  { icon: BookOpen, title: "Entendendo o Autismo Não Verbal" },
  { icon: MessageCircle, title: "Como a Comunicação Realmente Acontece" },
  { icon: Eye, title: "Erros que Bloqueiam a Comunicação" },
  { icon: Puzzle, title: "Primeiros Passos para se Comunicar" },
  { icon: Lightbulb, title: "Ferramentas Simples para Melhorar a Comunicação no Dia a Dia" },
  { icon: HandHeart, title: "Os Sinais que Você Está Ignorando" },
  { icon: Heart, title: "Como Transformar o Dia a Dia em Momentos Reais de Conexão" },
];

const bonuses = [
  { icon: Play, title: "7 Vídeos de 6 Minutos", desc: "Um vídeo prático para cada módulo — direto ao ponto, sem enrolação", highlight: true },
  { icon: CheckCircle2, title: "Checklist \"Primeiros 7 Dias de Comunicação\"", desc: "Um guia passo a passo para aplicar o método desde o primeiro dia" },
  { icon: Layout, title: "Modelos Editáveis de Pranchas de Comunicação", desc: "Pranchas visuais prontas para usar e adaptar à realidade do seu filho" },
  { icon: Users, title: "Acesso ao Grupo de Pais", desc: "Uma comunidade acolhedora de pais que estão passando pelo mesmo caminho" },
];

const testimonials = [
  {
    img: testimonial1,
    name: "Camila Souza",
    city: "São Paulo, SP",
    text: "Em uma semana meu filho começou a apontar para as imagens quando queria algo. Eu chorei de alegria. Pela primeira vez senti que ele estava se comunicando comigo de verdade.",
  },
  {
    img: testimonial2,
    name: "Rafael Oliveira",
    city: "Belo Horizonte, MG",
    text: "Eu me sentia completamente perdido. Depois do método, passei a perceber sinais que sempre estiveram ali. As crises diminuíram muito porque agora eu entendo o que meu filho tenta me dizer.",
  },
  {
    img: testimonial3,
    name: "Juliana Ferreira",
    city: "Curitiba, PR",
    text: "Os vídeos são curtos e práticos. Consegui aplicar tudo mesmo com a rotina corrida. Minha filha está mais calma e eu me sinto menos sozinha nessa jornada.",
  },
  {
    img: testimonial4,
    name: "Patrícia Lima",
    city: "Salvador, BA",
    text: "Eu já tinha tentado de tudo. Esse método me mostrou que a comunicação vai muito além da fala. Hoje meu filho se expressa de formas que eu nunca tinha percebido antes.",
  },
];

const painPoints = [
  "Seu filho não fala e você sente que não consegue entender o que ele precisa",
  "As crises são frequentes e você não sabe o que fazer quando elas começam",
  "Você se sente culpado(a) por não conseguir ajudar mais",
  "Já tentou imagens, gestos, aplicativos — mas nada parece funcionar de verdade",
  "Sente que está sozinho(a) nessa jornada e que ninguém entende",
  "Tem medo de estar perdendo tempo valioso e deixando passar sinais importantes",
];

const CTAButton = ({ text = "QUERO TRANSFORMAR A COMUNICAÇÃO COM MEU FILHO AGORA" }: { text?: string }) => (
  <div className="flex flex-col items-center gap-3">
    <Button
      className="w-full max-w-lg text-white font-bold text-base sm:text-lg px-8 py-7 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
      style={{ background: "#FF6B00" }}
      onClick={() => window.open("#link-de-pagamento", "_blank")}
    >
      {text}
      <ArrowRight className="w-5 h-5 ml-2" />
    </Button>
    <span className="text-xs opacity-60" style={{ color: "#1F2937" }}>
      🔗 Link de pagamento será colocado aqui
    </span>
  </div>
);

export default function SalesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif", color: "#1F2937" }}>
      {/* HERO */}
      <section
        className="min-h-screen flex items-center justify-center px-4 py-16 sm:py-24"
        style={{ background: "linear-gradient(180deg, #F8FBFF 0%, #E6F4FF 100%)" }}
      >
        <div className="max-w-3xl w-full text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight"
              style={{ fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif" }}
            >
              Você está cansado de tentar adivinhar o que seu filho quer e{" "}
              <span style={{ color: "#00C4B4" }}>não conseguir?</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-base sm:text-lg leading-relaxed max-w-2xl mx-auto opacity-80"
          >
            Baseado nas suas respostas do quiz, você sabe que está deixando passar sinais importantes. Isso gera mais crises, mais frustração e mais distância.{" "}
            <strong>Mas pode ser diferente.</strong>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <CTAButton text="Quero o método completo por apenas R$ 27,90" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="text-sm opacity-60 flex items-center justify-center gap-2"
          >
            <Users className="w-4 h-4" />
            Mais de 1.200 pais já transformaram a comunicação com seus filhos
          </motion.p>
        </div>
      </section>

      {/* PAIN SECTION */}
      <section className="px-4 py-16 sm:py-24" style={{ background: "#FFFFFF" }}>
        <div className="max-w-3xl mx-auto space-y-10">
          <FadeInSection className="text-center">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold"
              style={{ fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif" }}
            >
              Você se identifica com isso?
            </h2>
          </FadeInSection>

          <div className="space-y-4">
            {painPoints.map((point, i) => (
              <FadeInSection key={i} delay={i * 0.08}>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-red-50/60 border border-red-100">
                  <Heart className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "#FF6B00" }} />
                  <p className="text-sm sm:text-base leading-relaxed">{point}</p>
                </div>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection className="text-center">
            <p className="text-base sm:text-lg leading-relaxed opacity-80 max-w-xl mx-auto">
              Se você se identificou com pelo menos uma dessas situações, saiba que <strong>você não está sozinho(a)</strong> — e que existe um caminho mais leve.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* PRODUCT PRESENTATION */}
      <section
        className="px-4 py-16 sm:py-24"
        style={{ background: "linear-gradient(180deg, #E6F4FF 0%, #F8FBFF 100%)" }}
      >
        <div className="max-w-3xl mx-auto space-y-10 text-center">
          <FadeInSection>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" style={{ background: "rgba(0,196,180,0.1)", color: "#00C4B4" }}>
              <Sparkles className="w-4 h-4" />
              Método Completo
            </div>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold"
              style={{ fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif" }}
            >
              Apresentamos{" "}
              <span style={{ color: "#00C4B4" }}>Comunicação Sem Palavras</span>
            </h2>
          </FadeInSection>

          <FadeInSection delay={0.1}>
            <p className="text-base sm:text-lg leading-relaxed opacity-80 max-w-2xl mx-auto">
              O método prático com <strong>7 módulos</strong> (ebook + vídeo de 6 minutos cada) criado para pais que têm pouco tempo e precisam de <strong>resultados reais no dia a dia</strong>.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* 7 MODULES */}
      <section className="px-4 py-16 sm:py-24" style={{ background: "#FFFFFF" }}>
        <div className="max-w-3xl mx-auto space-y-10">
          <FadeInSection className="text-center">
            <h2
              className="text-2xl sm:text-3xl font-extrabold"
              style={{ fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif" }}
            >
              O que você vai aprender
            </h2>
          </FadeInSection>

          <div className="space-y-4">
            {modules.map((mod, i) => {
              const Icon = mod.icon;
              return (
                <FadeInSection key={i} delay={i * 0.06}>
                  <div className="flex items-center gap-4 p-5 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: "rgba(0,196,180,0.1)" }}
                    >
                      <Icon className="w-6 h-6" style={{ color: "#00C4B4" }} />
                    </div>
                    <div className="text-left">
                      <span className="text-xs font-semibold uppercase tracking-wide opacity-40">
                        Módulo {i + 1}
                      </span>
                      <p className="font-semibold text-sm sm:text-base">{mod.title}</p>
                    </div>
                  </div>
                </FadeInSection>
              );
            })}
          </div>

          <FadeInSection className="pt-4">
            <CTAButton />
          </FadeInSection>
        </div>
      </section>

      {/* BONUSES */}
      <section
        className="px-4 py-16 sm:py-24"
        style={{ background: "linear-gradient(180deg, #F8FBFF 0%, #E6F4FF 100%)" }}
      >
        <div className="max-w-3xl mx-auto space-y-10">
          <FadeInSection className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" style={{ background: "rgba(255,107,0,0.1)", color: "#FF6B00" }}>
              <Gift className="w-4 h-4" />
              Bônus Exclusivos
            </div>
            <h2
              className="text-2xl sm:text-3xl font-extrabold"
              style={{ fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif" }}
            >
              Você também recebe
            </h2>
          </FadeInSection>

          <div className="grid gap-4">
            {bonuses.map((bonus, i) => {
              const Icon = bonus.icon;
              return (
                <FadeInSection key={i} delay={i * 0.08}>
                  <div
                    className={`p-5 rounded-2xl border transition-shadow duration-300 hover:shadow-md ${
                      bonus.highlight ? "border-2 shadow-sm" : "border-gray-100 bg-white"
                    }`}
                    style={bonus.highlight ? { borderColor: "#FF6B00", background: "rgba(255,107,0,0.03)" } : {}}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: bonus.highlight ? "rgba(255,107,0,0.1)" : "rgba(0,196,180,0.1)" }}
                      >
                        <Icon className="w-6 h-6" style={{ color: bonus.highlight ? "#FF6B00" : "#00C4B4" }} />
                      </div>
                      <div>
                        <p className="font-bold text-sm sm:text-base">
                          {bonus.title}
                          {bonus.highlight && (
                            <span className="ml-2 text-xs px-2 py-0.5 rounded-full text-white" style={{ background: "#FF6B00" }}>
                              PRINCIPAL
                            </span>
                          )}
                        </p>
                        <p className="text-sm opacity-70 mt-1">{bonus.desc}</p>
                      </div>
                    </div>
                  </div>
                </FadeInSection>
              );
            })}
          </div>

          <FadeInSection className="pt-4">
            <CTAButton />
          </FadeInSection>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-4 py-16 sm:py-24" style={{ background: "#FFFFFF" }}>
        <div className="max-w-3xl mx-auto space-y-10">
          <FadeInSection className="text-center">
            <h2
              className="text-2xl sm:text-3xl font-extrabold"
              style={{ fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif" }}
            >
              O que dizem pais que já aplicaram o método
            </h2>
          </FadeInSection>

          <FadeInSection>
            <Carousel
              opts={{ loop: true, align: "start" }}
              plugins={[Autoplay({ delay: 4000, stopOnInteraction: false })]}
              className="w-full"
            >
              <CarouselContent>
                {testimonials.map((t, i) => (
                  <CarouselItem key={i} className="md:basis-1/2">
                    <div className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm h-full flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <img
                          src={t.img}
                          alt={t.name}
                          className="w-12 h-12 rounded-full object-cover"
                          loading="lazy"
                          width={48}
                          height={48}
                        />
                        <div>
                          <p className="font-semibold text-sm">{t.name}</p>
                          <p className="text-xs opacity-50">{t.city}</p>
                        </div>
                      </div>
                      <div className="flex gap-1 mb-3">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-sm leading-relaxed opacity-80 flex-1">"{t.text}"</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex -left-4" />
              <CarouselNext className="hidden sm:flex -right-4" />
            </Carousel>
          </FadeInSection>
        </div>
      </section>

      {/* PRICE */}
      <section
        className="px-4 py-16 sm:py-24"
        style={{ background: "linear-gradient(180deg, #E6F4FF 0%, #F8FBFF 100%)" }}
      >
        <div className="max-w-xl mx-auto text-center space-y-8">
          <FadeInSection>
            <h2
              className="text-2xl sm:text-3xl font-extrabold"
              style={{ fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif" }}
            >
              Oferta especial por tempo limitado
            </h2>
          </FadeInSection>

          <FadeInSection delay={0.1}>
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 sm:p-10 space-y-6">
              <div>
                <p className="text-lg line-through opacity-40">De R$ 197,00</p>
                <p className="text-5xl sm:text-6xl font-extrabold" style={{ color: "#00C4B4", fontFamily: "'Poppins', sans-serif" }}>
                  R$ 27,90
                </p>
                <p className="text-sm opacity-60 mt-2">Ou 3x de R$ 9,97 sem juros</p>
              </div>

              <div className="space-y-2 text-left max-w-xs mx-auto">
                {[
                  "7 módulos completos (ebook)",
                  "7 vídeos práticos de 6 minutos",
                  "Checklist dos primeiros 7 dias",
                  "Pranchas de comunicação editáveis",
                  "Acesso ao grupo de pais",
                  "Garantia de 15 dias",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "#00C4B4" }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <CTAButton />
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="px-4 py-16 sm:py-24" style={{ background: "#FFFFFF" }}>
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <FadeInSection>
            <div
              className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-4"
              style={{ background: "rgba(0,196,180,0.1)" }}
            >
              <ShieldCheck className="w-10 h-10" style={{ color: "#00C4B4" }} />
            </div>
            <h2
              className="text-2xl sm:text-3xl font-extrabold"
              style={{ fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif" }}
            >
              Garantia de 15 dias
            </h2>
          </FadeInSection>

          <FadeInSection delay={0.1}>
            <p className="text-base sm:text-lg leading-relaxed opacity-80 max-w-lg mx-auto">
              Teste tranquilo. Se não gostar ou não ver diferença, <strong>devolvo 100% do seu dinheiro</strong>. Sem burocracia, sem perguntas. O risco é todo meu.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="px-4 py-16 sm:py-24"
        style={{ background: "linear-gradient(180deg, #F8FBFF 0%, #E6F4FF 100%)" }}
      >
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <FadeInSection>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight"
              style={{ fontFamily: "'Poppins', 'Plus Jakarta Sans', sans-serif" }}
            >
              Seu filho merece ser entendido.{" "}
              <span style={{ color: "#00C4B4" }}>Você merece ter paz e conexão.</span>
            </h2>
          </FadeInSection>

          <FadeInSection delay={0.1}>
            <p className="text-base sm:text-lg leading-relaxed opacity-80 max-w-lg mx-auto">
              Dê esse passo hoje. Cada dia que passa é uma oportunidade de conexão que não volta.
            </p>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <CTAButton />
          </FadeInSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-4 py-8 text-center text-xs opacity-40" style={{ background: "#F8FBFF" }}>
        <p>© {new Date().getFullYear()} Comunicação Sem Palavras. Todos os direitos reservados.</p>
        <p className="mt-1">Este produto não substitui acompanhamento profissional.</p>
      </footer>
    </div>
  );
}
