import { ContactForm } from "@/components/ui/ContactForm";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { VideoBanner } from "@/components/ui/VideoBanner";
import dynamic from "next/dynamic";

const ClientCarousel = dynamic(() => import("@/components/ui/ClientCarousel").then(mod => mod.ClientCarousel));
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fale Conosco | Solicite seu Orçamento',
  description: 'Pronto para elevar o nível do seu negócio? Entre em contato com a Vies Studios e solicite um orçamento personalizado para o seu próximo projeto digital.',
  alternates: {
    canonical: "https://www.viesstudios.com.br/fale-conosco",
  },
};

export default function FaleConoscoPage() {
  return (
    <main className="min-h-screen bg-zinc-900">
      {/* Video Background Banner */}
      <VideoBanner src="/brand/12552791_1920_1080_30fps.mp4" playbackRate={0.6} title="Fale Conosco" />

      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-14 lg:px-24 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Coluna da Esquerda (Texto) */}
          <div className="lg:col-span-4 flex flex-col pt-4">
            <AnimatedSection>
              <h1 
                className="text-3xl md:text-4xl lg:text-5xl font-medium text-[#d75310] mb-8 tracking-tight"
                style={{ fontFamily: 'var(--font-manrope), sans-serif' }}
              >
                Orçamento sob medida
              </h1>
              
              <div className="w-12 h-px bg-zinc-700 mb-8"></div>
              
              <p className="text-zinc-200 text-lg md:text-xl font-medium mb-12 max-w-[300px] leading-relaxed" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Retornaremos o seu contato para te ouvir e entender a sua necessidade em detalhes.
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-[2px] h-4 bg-zinc-500"></div>
                <p className="text-zinc-400 text-sm">Seus dados estarão seguros.</p>
              </div>
            </AnimatedSection>
          </div>

          {/* Coluna da Direita (Formulário) */}
          <div className="lg:col-span-8">
            <AnimatedSection delay={0.2}>
              <ContactForm />
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* Clientes Section */}
      <section className="w-full pt-12 md:pt-16 pb-20 md:pb-32 lg:pb-40 overflow-hidden">
        <div className="w-full max-w-[1920px] mx-auto px-6 md:px-14 lg:px-24">
          <AnimatedSection className="flex flex-col items-start mb-12">
            <h2 
              className="text-sm sm:text-base uppercase tracking-[0.2em] text-zinc-400 font-semibold" 
              style={{ fontFamily: 'var(--font-manrope), sans-serif' }}
            >
              Quem já passou pela Viés
            </h2>
          </AnimatedSection>
        </div>
        
        {/* Carrossel de logos */}
        <AnimatedSection delay={0.2} className="w-full mt-4">
          <ClientCarousel />
        </AnimatedSection>
      </section>
    </main>
  );
}
