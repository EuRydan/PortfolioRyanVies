import { AnimatedSection } from '@/components/ui/AnimatedSection';
import Link from 'next/link';
import { Metadata } from 'next';
import { ParallaxBackground } from '@/components/ui/ParallaxBackground';
import { TableOfContents } from '@/components/ui/TableOfContents';
import dynamic from 'next/dynamic';
const AudioPlayer = dynamic(() => import('@/components/AudioPlayer'));

export const metadata: Metadata = {
  title: "Como ser diferente na era da IA, quando todo mundo pode criar tudo | Vies Studios",
  description: "A inteligência artificial deixou fácil produzir sites, textos e imagens. O efeito colateral é um mar de marcas iguais. Entenda o que a IA não substitui e como usar isso para sua empresa se destacar.",
  keywords: ["inteligência artificial","diferenciação de marca","ia e design","branding na era da ia","sites feitos com ia","como se destacar"],
  alternates: {
    canonical: "https://www.viesstudios.com.br/blog/como-ser-diferente-na-era-da-ia",
  },
  openGraph: {
    title: "Como ser diferente na era da IA, quando todo mundo pode criar tudo",
    description: "A inteligência artificial deixou fácil produzir sites, textos e imagens. O efeito colateral é um mar de marcas iguais. Entenda o que a IA não substitui e como usar isso para sua empresa se destacar.",
    type: 'article',
    images: ["/marketing/capa-ia.webp"],
  },
};

const faqJsonLd = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Vale a pena criar o site da minha empresa só com IA?","acceptedAnswer":{"@type":"Answer","text":"Para testar uma ideia rapidamente, pode ser útil. Para a presença principal da empresa, o risco é alto: o resultado tende a ser genérico, pouco alinhado ao seu público e, muitas vezes, com falhas de segurança e performance que não aparecem à primeira vista. O ideal é usar a IA como apoio dentro de um projeto com estratégia e revisão profissional."}},{"@type":"Question","name":"A IA vai substituir designers e agências?","acceptedAnswer":{"@type":"Answer","text":"A IA substitui tarefas, não critério. Produzir variações ficou mais rápido, mas decidir o que a marca deve comunicar, para quem e de que forma continua exigindo entendimento do negócio, repertório e responsabilidade pelo resultado. O papel do profissional se desloca da produção para a direção."}},{"@type":"Question","name":"Como saber se a minha marca está genérica?","acceptedAnswer":{"@type":"Answer","text":"Um teste simples: troque o seu logo pelo de um concorrente no seu site e nas suas redes. Se nada parecer estranho, a marca está genérica. Outros sinais são textos que serviriam para qualquer empresa do setor e imagens que não mostram nada real do seu negócio."}}]};

export default function ArticlePage() {
  const tocItems = [
    { id: 'era-do-igual', label: 'A era do conteúdo igual' },
    { id: 'onde-ia-ajuda', label: 'Onde a IA ajuda de verdade' },
    { id: 'o-que-ia-nao-substitui', label: 'O que a IA não substitui' },
    { id: 'como-se-diferenciar', label: 'Como se diferenciar na prática' },
    { id: 'ia-sem-perder-identidade', label: 'Como usar IA sem perder a identidade' },
    { id: 'conclusao', label: 'Ser humano virou diferencial' },
    { id: 'faq', label: 'Perguntas frequentes' },
  ];

  return (
    <main className="min-h-screen bg-white flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Article Header Section */}
      <section className="w-full bg-black flex flex-col justify-center pt-24 md:pt-32 pb-16 lg:pb-24 relative overflow-hidden" style={{ minHeight: '534px' }}>
        <ParallaxBackground src="/brand/bg-header.jpg" />

        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-14 lg:px-24 relative z-10">

          <AnimatedSection className="mb-8">
            <Link href="/blog" className="text-zinc-400 font-bold text-xs tracking-widest uppercase hover:text-[#d75310] transition-colors inline-flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Voltar para o Blog
            </Link>
          </AnimatedSection>

          <div className="flex flex-col items-start">
            <AnimatedSection>
              <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest mb-6">
                <span className="bg-[#d75310] text-white px-3 py-1.5 rounded">Marca e estratégia</span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h1
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6 max-w-4xl"
                style={{ fontFamily: 'var(--font-manrope), sans-serif' }}
              >
                Como ser diferente na era da IA, quando todo mundo pode criar tudo
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl">
                A inteligência artificial deixou fácil produzir sites, textos e imagens. O efeito colateral é um mar de marcas iguais. Entenda o que a IA não substitui e como usar isso para sua empresa se destacar.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="flex items-center gap-4 mt-8">
                <img
                  src="/marketing/Ryan%20Ferreira.jpeg"
                  alt="Ryan Ferreira"
                  className="w-12 h-12 rounded-full object-cover border border-zinc-800"
                />
                <div className="flex flex-col">
                  <span className="text-white font-bold text-base" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                    Ryan Ferreira
                  </span>
                  <span className="text-zinc-500 text-sm font-medium mt-0.5">
                    22 Dez 2026 <span className="mx-1">&middot;</span> 5 min de leitura
                  </span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Article Content Section */}
      <section className="w-full flex-1 bg-white py-10 md:py-16 lg:py-24">
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-14 lg:px-24 flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">

          <div className="flex-1 min-w-0 w-full max-w-3xl flex flex-col">

            <div className="w-full aspect-video md:aspect-[21/9] bg-zinc-100 rounded-xl overflow-hidden mb-12">
              <img
                src="/marketing/capa-ia.webp"
                alt="Grade de cards cinzas iguais com um único card laranja em destaque"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Audio Player */}
            <div className="mb-12">
              <AudioPlayer
                title="Ouvir artigo"
                text={`Nunca foi tão fácil criar. Em poucos minutos, qualquer pessoa gera um logo, escreve um texto de vendas, monta um site e publica uma campanha. A inteligência artificial derrubou a barreira da produção. E, junto com ela, derrubou a diferença entre quem faz e quem faz bem. O resultado já aparece por toda parte: sites com a mesma estrutura, textos com o mesmo ritmo, imagens com a mesma luz perfeita e a mesma falta de personalidade. Quando todo mundo usa as mesmas ferramentas do mesmo jeito, todo mundo chega no mesmo lugar. Este artigo não é contra a IA. É sobre o que ela não faz por você, e por que justamente isso virou a vantagem competitiva mais valiosa de uma marca. A era do conteúdo igual Modelos de IA aprendem com o que já existe. Ao pedir um site para uma clínica, um texto para uma loja ou uma identidade para uma startup, você recebe uma combinação muito competente do que é mais comum naquele assunto. Em outras palavras, a média. A média tem seu valor: ela raramente erra feio. O problema é que ninguém escolhe uma empresa por ela ser parecida com todas as outras. Se o seu site poderia trocar o logo com o do concorrente sem ninguém perceber, ele não está ajudando o cliente a escolher você. Quanto mais conteúdo genérico existe, mais o público aprende a ignorá-lo. A atenção migra para o que soa verdadeiro, específico e humano. Onde a IA ajuda de verdade Seria ingênuo ignorar a IA. Usada com critério, ela é uma ferramenta excelente: Velocidade nas tarefas repetitivas. Rascunhos, variações, resumos e trechos de código previsíveis saem muito mais rápido. Exploração de ideias. Ela ajuda a abrir caminhos no começo de um projeto, sugerindo ângulos que talvez não aparecessem de primeira. Escala. Adaptar um conteúdo para vários formatos ou públicos ficou mais barato. O ponto é a ordem das coisas. A IA acelera um caminho que alguém precisa definir. Ela é ótima como motor, mas fraca como direção. O que a IA não substitui Algumas coisas continuam dependendo de gente, e são exatamente elas que fazem uma marca ser lembrada: Entendimento do contexto. Saber que o seu cliente decide pelo WhatsApp, que o público da sua região desconfia de preço escondido ou que a sua concorrência erra sempre no mesmo ponto. Isso vem de conversa, observação e experiência, não de um prompt. Critério. A IA gera dez opções. Escolher a certa, e principalmente dizer não para as outras nove, exige gosto, repertório e clareza sobre onde a marca quer chegar. Ponto de vista. Marcas fortes defendem alguma coisa. Uma opinião, um jeito de trabalhar, um cuidado que os outros não têm. A média, por definição, não tem opinião. Responsabilidade. Quando algo dá errado, alguém precisa entender o porquê e resolver. Sites montados às pressas com IA muitas vezes funcionam bem por fora e escondem falhas sérias por dentro, como mostramos em Quantas brechas o seu site esconde sem você saber? Relação. Confiança se constrói entre pessoas. Cliente que conhece quem está por trás do trabalho volta, indica e perdoa um deslize. Como se diferenciar na prática Diferenciação não é fazer algo estranho para chamar atenção. É ser reconhecível pelo que você realmente é. Alguns caminhos concretos: Tenha uma identidade própria. Cores, tipografia, linguagem visual e tom de voz pensados para a sua marca, e não escolhidos no primeiro template que apareceu. Uma identidade consistente é reconhecida antes mesmo de o logo aparecer. Mostre provas reais. Cases com nome, fotos da equipe, bastidores, números verdadeiros. Em um mundo de imagens geradas, o real virou diferencial. Fale como gente. Escreva do jeito que você explicaria para um cliente na sua frente. Textos com exemplos do seu dia a dia são impossíveis de copiar. Projete a experiência para o seu público. Um site pensado para a jornada específica do seu cliente converte mais do que um modelo genérico, por mais bonito que ele seja. É aqui que o UX design faz diferença. Cuide dos detalhes que ninguém pede. Velocidade, acessibilidade, segurança e um atendimento que responde rápido. São essas coisas que fazem o cliente sentir que alguém pensou nele. Como usar IA sem perder a identidade A pergunta certa não é usar ou não usar IA, e sim quem está no comando. Algumas regras simples ajudam: Defina primeiro a estratégia, o público e o tom da marca. Só depois use a IA para produzir dentro desses limites. Trate tudo que a IA entrega como rascunho, nunca como versão final. Revise com olhar humano: isso soa como a gente? Um cliente perceberia que é genérico? Não terceirize para a IA aquilo que é a sua essência: sua história, suas opiniões e seus resultados. Em código e segurança, revise sempre. O que funciona na demonstração nem sempre está protegido em produção. Ser humano virou diferencial A IA tornou a produção abundante. Quando algo fica abundante, o valor muda de lugar. Hoje ele está no que é escasso: visão, critério, cuidado e autenticidade. Empresas que usarem a IA para fazer mais do mesmo vão se misturar na multidão. As que usarem a tecnologia para ganhar tempo e investirem esse tempo em ser mais elas mesmas vão se destacar ainda mais. Na Viés Studios, a tecnologia acelera o trabalho, mas cada projeto nasce de gente entendendo gente: o seu negócio, o seu público e o que faz a sua marca ser única. É assim que a sua empresa deixa de ser mais uma e passa a ser a escolha certa. Sua marca está parecida com todas as outras? Fale com a Viés Studios e construa uma presença digital com identidade, estratégia e experiência pensadas para você.`}
              />
            </div>

            <div className="prose prose-lg prose-zinc max-w-none">
              <p className="text-zinc-800 text-base md:text-lg lg:text-xl leading-relaxed mb-6 font-medium">
                Nunca foi tão fácil criar. Em poucos minutos, qualquer pessoa gera um logo, escreve um texto de vendas, monta um site e publica uma campanha. A inteligência artificial derrubou a barreira da produção. E, junto com ela, derrubou a diferença entre quem faz e quem faz bem.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                O resultado já aparece por toda parte: sites com a mesma estrutura, textos com o mesmo ritmo, imagens com a mesma luz perfeita e a mesma falta de personalidade. Quando todo mundo usa as mesmas ferramentas do mesmo jeito, todo mundo chega no mesmo lugar.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Este artigo não é contra a IA. É sobre o que ela não faz por você, e por que justamente isso virou a vantagem competitiva mais valiosa de uma marca.
              </p>

              <h3 id="era-do-igual" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                A era do conteúdo igual
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Modelos de IA aprendem com o que já existe. Ao pedir um site para uma clínica, um texto para uma loja ou uma identidade para uma startup, você recebe uma combinação muito competente do que é mais comum naquele assunto. Em outras palavras, a média.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                A média tem seu valor: ela raramente erra feio. O problema é que ninguém escolhe uma empresa por ela ser parecida com todas as outras. Se o seu site poderia trocar o logo com o do concorrente sem ninguém perceber, ele não está ajudando o cliente a escolher você.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Quanto mais conteúdo genérico existe, mais o público aprende a ignorá-lo. A atenção migra para o que soa verdadeiro, específico e humano.
              </p>

              <h3 id="onde-ia-ajuda" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Onde a IA ajuda de verdade
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Seria ingênuo ignorar a IA. Usada com critério, ela é uma ferramenta excelente:
              </p>

              <ul className="list-disc pl-6 text-zinc-600 text-base md:text-lg leading-relaxed mb-6 space-y-4">
                <li><strong>Velocidade nas tarefas repetitivas.</strong> Rascunhos, variações, resumos e trechos de código previsíveis saem muito mais rápido.</li>
                <li><strong>Exploração de ideias.</strong> Ela ajuda a abrir caminhos no começo de um projeto, sugerindo ângulos que talvez não aparecessem de primeira.</li>
                <li><strong>Escala.</strong> Adaptar um conteúdo para vários formatos ou públicos ficou mais barato.</li>
              </ul>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                O ponto é a ordem das coisas. A IA acelera um caminho que alguém precisa definir. Ela é ótima como motor, mas fraca como direção.
              </p>

              <h3 id="o-que-ia-nao-substitui" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                O que a IA não substitui
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Algumas coisas continuam dependendo de gente, e são exatamente elas que fazem uma marca ser lembrada:
              </p>

              <ul className="list-disc pl-6 text-zinc-600 text-base md:text-lg leading-relaxed mb-12 space-y-4">
                <li><strong>Entendimento do contexto.</strong> Saber que o seu cliente decide pelo WhatsApp, que o público da sua região desconfia de preço escondido ou que a sua concorrência erra sempre no mesmo ponto. Isso vem de conversa, observação e experiência, não de um prompt.</li>
                <li><strong>Critério.</strong> A IA gera dez opções. Escolher a certa, e principalmente dizer não para as outras nove, exige gosto, repertório e clareza sobre onde a marca quer chegar.</li>
                <li><strong>Ponto de vista.</strong> Marcas fortes defendem alguma coisa. Uma opinião, um jeito de trabalhar, um cuidado que os outros não têm. A média, por definição, não tem opinião.</li>
                <li><strong>Responsabilidade.</strong> Quando algo dá errado, alguém precisa entender o porquê e resolver. Sites montados às pressas com IA muitas vezes funcionam bem por fora e escondem falhas sérias por dentro, como mostramos em <Link href="/blog/quantas-brechas-o-seu-site-esconde-sem-voce-saber" className="text-[#d75310] font-semibold underline underline-offset-4 hover:text-[#b5440c]">Quantas brechas o seu site esconde sem você saber?</Link></li>
                <li><strong>Relação.</strong> Confiança se constrói entre pessoas. Cliente que conhece quem está por trás do trabalho volta, indica e perdoa um deslize.</li>
              </ul>

              <h3 id="como-se-diferenciar" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Como se diferenciar na prática
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Diferenciação não é fazer algo estranho para chamar atenção. É ser reconhecível pelo que você realmente é. Alguns caminhos concretos:
              </p>

              <ul className="list-disc pl-6 text-zinc-600 text-base md:text-lg leading-relaxed mb-12 space-y-4">
                <li><strong>Tenha uma identidade própria.</strong> Cores, tipografia, linguagem visual e tom de voz pensados para a sua marca, e não escolhidos no primeiro template que apareceu. Uma identidade consistente é reconhecida antes mesmo de o logo aparecer.</li>
                <li><strong>Mostre provas reais.</strong> Cases com nome, fotos da equipe, bastidores, números verdadeiros. Em um mundo de imagens geradas, o real virou diferencial.</li>
                <li><strong>Fale como gente.</strong> Escreva do jeito que você explicaria para um cliente na sua frente. Textos com exemplos do seu dia a dia são impossíveis de copiar.</li>
                <li><strong>Projete a experiência para o seu público.</strong> Um site pensado para a jornada específica do seu cliente converte mais do que um modelo genérico, por mais bonito que ele seja. É aqui que o <Link href="/blog/ux-design-por-que-a-experiencia-do-usuario-decide-o-resultado" className="text-[#d75310] font-semibold underline underline-offset-4 hover:text-[#b5440c]">UX design</Link> faz diferença.</li>
                <li><strong>Cuide dos detalhes que ninguém pede.</strong> Velocidade, acessibilidade, segurança e um atendimento que responde rápido. São essas coisas que fazem o cliente sentir que alguém pensou nele.</li>
              </ul>

              <h3 id="ia-sem-perder-identidade" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Como usar IA sem perder a identidade
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                A pergunta certa não é usar ou não usar IA, e sim quem está no comando. Algumas regras simples ajudam:
              </p>

              <ul className="list-disc pl-6 text-zinc-600 text-base md:text-lg leading-relaxed mb-12 space-y-4">
                <li>Defina primeiro a estratégia, o público e o tom da marca. Só depois use a IA para produzir dentro desses limites.</li>
                <li>Trate tudo que a IA entrega como rascunho, nunca como versão final.</li>
                <li>Revise com olhar humano: isso soa como a gente? Um cliente perceberia que é genérico?</li>
                <li>Não terceirize para a IA aquilo que é a sua essência: sua história, suas opiniões e seus resultados.</li>
                <li>Em código e segurança, revise sempre. O que funciona na demonstração nem sempre está protegido em produção.</li>
              </ul>

              <h3 id="conclusao" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Ser humano virou diferencial
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                A IA tornou a produção abundante. Quando algo fica abundante, o valor muda de lugar. Hoje ele está no que é escasso: visão, critério, cuidado e autenticidade.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Empresas que usarem a IA para fazer mais do mesmo vão se misturar na multidão. As que usarem a tecnologia para ganhar tempo e investirem esse tempo em ser mais elas mesmas vão se destacar ainda mais.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Na Viés Studios, a tecnologia acelera o trabalho, mas cada projeto nasce de gente entendendo gente: o seu negócio, o seu público e o que faz a sua marca ser única. É assim que a sua empresa deixa de ser mais uma e passa a ser a escolha certa.
              </p>

              <div className="bg-zinc-900 text-white rounded-xl p-8 md:p-10 my-12">
                <h4 className="text-lg md:text-xl lg:text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                  Sua marca está parecida com todas as outras?
                </h4>
                <p className="text-zinc-300 text-base md:text-lg leading-relaxed mb-8">
                  Fale com a Viés Studios e construa uma presença digital com identidade, estratégia e experiência pensadas para você.
                </p>
                <Link href="/fale-conosco" className="inline-block bg-[#d75310] hover:bg-[#b5440c] text-white font-bold py-3 px-8 rounded-full transition-colors">
                  Falar com especialista
                </Link>
              </div>

              <h3 id="faq" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-8 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Perguntas frequentes
              </h3>

              <div className="space-y-6 mb-12">
                  <div className="border-b border-zinc-200 pb-6">
                    <h4 className="text-lg md:text-xl font-bold text-zinc-800 mb-3">Vale a pena criar o site da minha empresa só com IA?</h4>
                    <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                      Para testar uma ideia rapidamente, pode ser útil. Para a presença principal da empresa, o risco é alto: o resultado tende a ser genérico, pouco alinhado ao seu público e, muitas vezes, com falhas de segurança e performance que não aparecem à primeira vista. O ideal é usar a IA como apoio dentro de um projeto com estratégia e revisão profissional.
                    </p>
                  </div>

                  <div className="border-b border-zinc-200 pb-6">
                    <h4 className="text-lg md:text-xl font-bold text-zinc-800 mb-3">A IA vai substituir designers e agências?</h4>
                    <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                      A IA substitui tarefas, não critério. Produzir variações ficou mais rápido, mas decidir o que a marca deve comunicar, para quem e de que forma continua exigindo entendimento do negócio, repertório e responsabilidade pelo resultado. O papel do profissional se desloca da produção para a direção.
                    </p>
                  </div>

                  <div className="pt-2">
                    <h4 className="text-lg md:text-xl font-bold text-zinc-800 mb-3">Como saber se a minha marca está genérica?</h4>
                    <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                      Um teste simples: troque o seu logo pelo de um concorrente no seu site e nas suas redes. Se nada parecer estranho, a marca está genérica. Outros sinais são textos que serviriam para qualquer empresa do setor e imagens que não mostram nada real do seu negócio.
                    </p>
                  </div>
              </div>

            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-[280px] shrink-0 hidden lg:block sticky top-32">
            <TableOfContents items={tocItems} />
          </aside>

        </div>
      </section>
    </main>
  );
}
