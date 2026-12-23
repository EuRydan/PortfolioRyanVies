import { AnimatedSection } from '@/components/ui/AnimatedSection';
import Link from 'next/link';
import { Metadata } from 'next';
import { ParallaxBackground } from '@/components/ui/ParallaxBackground';
import { TableOfContents } from '@/components/ui/TableOfContents';
import dynamic from 'next/dynamic';
const AudioPlayer = dynamic(() => import('@/components/AudioPlayer'));

export const metadata: Metadata = {
  title: "IA em 2027 e as tendências de design que vão moldar sites e produtos digitais | Vies Studios",
  description: "Agentes de IA, busca generativa, interfaces que se adaptam e uma estética que valoriza o humano. Veja o que deve mudar em 2027 e como preparar o site e o produto da sua empresa.",
  keywords: ["ia em 2027","tendências de design 2027","tendências de ux","inteligência artificial e design","busca generativa","agentes de ia","web design 2027"],
  alternates: {
    canonical: "https://www.viesstudios.com.br/blog/ia-em-2027-e-tendencias-de-design",
  },
  openGraph: {
    title: "IA em 2027 e as tendências de design que vão moldar sites e produtos digitais",
    description: "Agentes de IA, busca generativa, interfaces que se adaptam e uma estética que valoriza o humano. Veja o que deve mudar em 2027 e como preparar o site e o produto da sua empresa.",
    type: 'article',
    images: ["/marketing/capa-2027.webp"],
  },
};

const faqJsonLd = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"O SEO vai acabar com a busca por IA?","acceptedAnswer":{"@type":"Answer","text":"Não. Os assistentes e resumos de IA continuam usando sites como fonte, e os buscadores tradicionais seguem trazendo muito tráfego. O que muda é a forma: conteúdo claro, bem estruturado, com experiência real e dados organizados tende a ser mais citado. O trabalho técnico de SEO continua sendo a base."}},{"@type":"Question","name":"Preciso colocar um chat com IA no meu site?","acceptedAnswer":{"@type":"Answer","text":"Não necessariamente. Um assistente faz sentido quando o seu público tem dúvidas variadas e o atendimento não dá conta. Para muitas empresas, um site claro, com boas respostas e um caminho direto para o contato, resolve mais do que um chat. O ideal é partir da necessidade do usuário, não da ferramenta."}},{"@type":"Question","name":"Vale a pena seguir todas as tendências de design?","acceptedAnswer":{"@type":"Answer","text":"Não. Tendência é repertório, não regra. O que vale é escolher as que fazem sentido para a sua marca e para o seu público e aplicá-las com critério. Um site que segue todas as modas ao mesmo tempo fica datado rápido e perde identidade."}}]};

export default function ArticlePage() {
  const tocItems = [
    { id: 'busca-generativa', label: '1. A busca muda: do clique para a resposta' },
    { id: 'agentes', label: '2. Agentes de IA também vão visitar o seu site' },
    { id: 'interfaces-adaptativas', label: '3. Interfaces que se adaptam a cada pessoa' },
    { id: 'estetica-humana', label: '4. A estética do humano e do imperfeito' },
    { id: 'tipografia-e-movimento', label: '5. Tipografia expressiva e movimento com propósito' },
    { id: 'profundidade', label: '6. Profundidade, camadas e materiais translúcidos' },
    { id: 'acessibilidade-e-performance', label: '7. Acessibilidade e performance como padrão' },
    { id: 'como-se-preparar', label: 'Como preparar seu site e seu produto para 2027' },
    { id: 'conclusao', label: 'O futuro é útil, claro e humano' },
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
                <span className="bg-[#d75310] text-white px-3 py-1.5 rounded">Tendências</span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h1
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6 max-w-4xl"
                style={{ fontFamily: 'var(--font-manrope), sans-serif' }}
              >
                IA em 2027 e as tendências de design que vão moldar sites e produtos digitais
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl">
                Agentes de IA, busca generativa, interfaces que se adaptam e uma estética que valoriza o humano. Veja o que deve mudar em 2027 e como preparar o site e o produto da sua empresa.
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
                    23 Dez 2026 <span className="mx-1">&middot;</span> 6 min de leitura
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
                src="/marketing/capa-2027.webp"
                alt="Número 2027 em destaque laranja sobre fundo escuro com grade"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Audio Player */}
            <div className="mb-12">
              <AudioPlayer
                title="Ouvir artigo"
                text={`Em 2025 e 2026, a inteligência artificial deixou de ser novidade e virou ferramenta de trabalho. Em 2027, a mudança fica mais profunda: ela passa a mudar o jeito como as pessoas encontram empresas, navegam por sites e usam produtos digitais. Para quem tem um site, um app ou uma marca, a pergunta não é mais se a IA vai afetar o negócio, e sim onde. Alguns efeitos já estão visíveis, outros começam agora. E, em paralelo, o design responde a tudo isso com uma direção clara: menos genérico, mais humano, mais útil. Reunimos aqui as tendências de IA e de design que acompanhamos de perto nos nossos projetos e o que cada uma significa, na prática, para a sua empresa. Não são previsões de futurologia, são movimentos que já começaram e devem ganhar força no próximo ano. 1. A busca muda: do clique para a resposta Cada vez mais gente faz perguntas para assistentes de IA e para os resumos gerados pelos buscadores, em vez de abrir dez links. A resposta chega pronta, e o site aparece como fonte citada, quando aparece. Isso não mata o SEO, mas muda o objetivo. Além de ranquear, o conteúdo precisa ser fácil de entender e de citar: respostas diretas, informação organizada, dados estruturados e autoridade real sobre o assunto. Textos genéricos, escritos só para repetir palavras-chave, tendem a perder espaço. Na prática, isso significa páginas claras sobre o que a empresa faz, para quem e onde; perguntas frequentes bem respondidas; e conteúdo com experiência de verdade, não só volume. É o mesmo cuidado de base que falamos em Velocidade de site afeta o caixa da empresa: o técnico bem feito continua contando. 2. Agentes de IA também vão visitar o seu site Os agentes de IA, assistentes que executam tarefas em nome do usuário, como pesquisar preços, comparar serviços ou preencher um formulário, estão saindo dos testes e entrando no uso real. Em 2027, parte das visitas ao seu site pode não ser de uma pessoa olhando a tela, mas de um agente lendo a página por ela. Sites confusos para humanos costumam ser ainda mais confusos para máquinas. Alguns cuidados ajudam os dois públicos ao mesmo tempo: Estrutura semântica. Títulos na ordem certa, botões que são botões e textos que descrevem o que cada coisa faz. Informação explícita. Preço, prazo, região de atendimento e forma de contato escritos na página, não escondidos em imagens. Fluxos simples. Formulários curtos e etapas previsíveis. Se uma pessoa se perde, um agente também se perde. Repare que tudo isso também é boa acessibilidade e bom UX design. Projetar bem para gente continua sendo a melhor forma de projetar para máquinas. 3. Interfaces que se adaptam a cada pessoa Com a IA embutida nos produtos, as interfaces começam a deixar de ser iguais para todo mundo. Painéis que priorizam o que cada usuário mais usa, buscas que entendem linguagem natural, onboarding que muda conforme o perfil e assistentes integrados que resolvem uma tarefa sem a pessoa sair da tela. O desafio de design aqui é grande: personalizar sem confundir. Uma interface que muda demais faz o usuário perder as referências. A tendência mais madura é a adaptação discreta, com uma estrutura estável e conteúdo que se ajusta, sempre com controle claro para a pessoa. Também vale um alerta: nem todo produto precisa de um chat. A conversa funciona bem para perguntas abertas, mas para tarefas repetidas um bom botão continua sendo mais rápido. Em 2027, o diferencial não é ter IA, é colocá-la no ponto certo da jornada. 4. A estética do humano e do imperfeito Com a internet cheia de imagens geradas, com a mesma luz perfeita e os mesmos rostos sem história, o público aprendeu a reconhecer e ignorar o artificial. A resposta do design é valorizar o que tem marca de gente: Fotografia real. Equipe, bastidores, clientes e lugares de verdade no lugar de bancos de imagem e cenas geradas. Texturas e imperfeições. Granulado, traços feitos à mão, colagens e ilustrações com personalidade. Tom de voz próprio. Textos que soam como alguém falando, com opinião e exemplos específicos. É o mesmo raciocínio do artigo Como ser diferente na era da IA: quando produzir ficou fácil, o autêntico virou diferencial. 5. Tipografia expressiva e movimento com propósito A tipografia segue ganhando protagonismo. Fontes variáveis, títulos grandes, contrastes de peso e composições que usam o texto como elemento visual principal ajudam marcas a serem reconhecidas mesmo sem imagens. O movimento também amadurece. Em vez de animações decorativas que atrasam a navegação, a tendência é a microinteração com função: indicar que algo foi salvo, guiar o olhar para o próximo passo, mostrar a transição entre duas telas. Animação que explica, não que enfeita, e que respeita quem prefere menos movimento nas configurações do sistema. 6. Profundidade, camadas e materiais translúcidos Depois de anos de design totalmente plano, as interfaces voltaram a ter profundidade: camadas translúcidas, sombras suaves, desfoque de fundo e pequenos elementos em 3D. Os próprios sistemas operacionais dos celulares puxaram esse movimento, e os sites seguem o caminho. Usada com moderação, a profundidade ajuda a hierarquia, mostrando o que está na frente, o que é secundário e o que pode ser tocado. Usada em excesso, prejudica a leitura e o desempenho. O cuidado com contraste e performance é o que separa o efeito bonito do efeito que atrapalha. 7. Acessibilidade e performance como padrão Acessibilidade deixou de ser diferencial para virar requisito. Na Europa, a Lei Europeia de Acessibilidade passou a valer em junho de 2025 para uma série de produtos e serviços digitais, e no Brasil a Lei Brasileira de Inclusão já prevê acessibilidade em sites. Mais importante que a lei: um site acessível atende mais gente, funciona melhor em qualquer dispositivo e, como vimos, é mais fácil de entender também para a IA. Performance anda junto. Sites leves carregam mais rápido em conexões móveis, gastam menos energia e convertem mais. Em 2027, com experiências cada vez mais ricas, entregar tudo isso sem pesar a página é um dos sinais mais claros de um projeto bem feito. Como preparar seu site e seu produto para 2027 Não é preciso refazer tudo de uma vez. Um bom ponto de partida: Revise se o site explica com clareza o que a empresa faz, para quem, onde e como contratar, em texto, não só em imagem. Organize perguntas frequentes reais e use dados estruturados nas páginas mais importantes. Troque imagens genéricas por fotos e cases de verdade. Avalie a acessibilidade básica: contraste, tamanhos de fonte, navegação por teclado e textos alternativos. Meça a velocidade no celular e corrija o que pesa. Se você tem um produto digital, mapeie em que ponto da jornada a IA realmente economizaria tempo do usuário, antes de adicionar qualquer recurso. O futuro é útil, claro e humano A IA em 2027 deve mudar a porta de entrada dos clientes, o jeito de navegar e o que esperamos de um produto digital. O design acompanha esse movimento indo em duas direções que se completam: mais inteligente por trás e mais humano na frente. Na Viés Studios, acompanhamos essas mudanças projeto a projeto, sempre com o mesmo filtro: a tendência só entra se ajudar o usuário e o resultado do negócio. Moda passa. Clareza, experiência e identidade continuam. Quer deixar seu site pronto para 2027? Fale com a Viés Studios e descubra o que atualizar no seu site ou produto para acompanhar as mudanças da IA e do design.`}
              />
            </div>

            <div className="prose prose-lg prose-zinc max-w-none">
              <p className="text-zinc-800 text-base md:text-lg lg:text-xl leading-relaxed mb-6 font-medium">
                Em 2025 e 2026, a inteligência artificial deixou de ser novidade e virou ferramenta de trabalho. Em 2027, a mudança fica mais profunda: ela passa a mudar o jeito como as pessoas encontram empresas, navegam por sites e usam produtos digitais.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Para quem tem um site, um app ou uma marca, a pergunta não é mais se a IA vai afetar o negócio, e sim onde. Alguns efeitos já estão visíveis, outros começam agora. E, em paralelo, o design responde a tudo isso com uma direção clara: menos genérico, mais humano, mais útil.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Reunimos aqui as tendências de IA e de design que acompanhamos de perto nos nossos projetos e o que cada uma significa, na prática, para a sua empresa. Não são previsões de futurologia, são movimentos que já começaram e devem ganhar força no próximo ano.
              </p>

              <h3 id="busca-generativa" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                1. A busca muda: do clique para a resposta
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Cada vez mais gente faz perguntas para assistentes de IA e para os resumos gerados pelos buscadores, em vez de abrir dez links. A resposta chega pronta, e o site aparece como fonte citada, quando aparece.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Isso não mata o SEO, mas muda o objetivo. Além de ranquear, o conteúdo precisa ser fácil de entender e de citar: respostas diretas, informação organizada, dados estruturados e autoridade real sobre o assunto. Textos genéricos, escritos só para repetir palavras-chave, tendem a perder espaço.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Na prática, isso significa páginas claras sobre o que a empresa faz, para quem e onde; perguntas frequentes bem respondidas; e conteúdo com experiência de verdade, não só volume. É o mesmo cuidado de base que falamos em <Link href="/blog/velocidade-de-site-afeta-o-caixa-da-empresa" className="text-[#d75310] font-semibold underline underline-offset-4 hover:text-[#b5440c]">Velocidade de site afeta o caixa da empresa</Link>: o técnico bem feito continua contando.
              </p>

              <h3 id="agentes" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                2. Agentes de IA também vão visitar o seu site
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Os agentes de IA, assistentes que executam tarefas em nome do usuário, como pesquisar preços, comparar serviços ou preencher um formulário, estão saindo dos testes e entrando no uso real. Em 2027, parte das visitas ao seu site pode não ser de uma pessoa olhando a tela, mas de um agente lendo a página por ela.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Sites confusos para humanos costumam ser ainda mais confusos para máquinas. Alguns cuidados ajudam os dois públicos ao mesmo tempo:
              </p>

              <ul className="list-disc pl-6 text-zinc-600 text-base md:text-lg leading-relaxed mb-6 space-y-4">
                <li><strong>Estrutura semântica.</strong> Títulos na ordem certa, botões que são botões e textos que descrevem o que cada coisa faz.</li>
                <li><strong>Informação explícita.</strong> Preço, prazo, região de atendimento e forma de contato escritos na página, não escondidos em imagens.</li>
                <li><strong>Fluxos simples.</strong> Formulários curtos e etapas previsíveis. Se uma pessoa se perde, um agente também se perde.</li>
              </ul>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Repare que tudo isso também é boa acessibilidade e bom <Link href="/blog/ux-design-por-que-a-experiencia-do-usuario-decide-o-resultado" className="text-[#d75310] font-semibold underline underline-offset-4 hover:text-[#b5440c]">UX design</Link>. Projetar bem para gente continua sendo a melhor forma de projetar para máquinas.
              </p>

              <h3 id="interfaces-adaptativas" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                3. Interfaces que se adaptam a cada pessoa
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Com a IA embutida nos produtos, as interfaces começam a deixar de ser iguais para todo mundo. Painéis que priorizam o que cada usuário mais usa, buscas que entendem linguagem natural, onboarding que muda conforme o perfil e assistentes integrados que resolvem uma tarefa sem a pessoa sair da tela.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                O desafio de design aqui é grande: personalizar sem confundir. Uma interface que muda demais faz o usuário perder as referências. A tendência mais madura é a adaptação discreta, com uma estrutura estável e conteúdo que se ajusta, sempre com controle claro para a pessoa.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Também vale um alerta: nem todo produto precisa de um chat. A conversa funciona bem para perguntas abertas, mas para tarefas repetidas um bom botão continua sendo mais rápido. Em 2027, o diferencial não é ter IA, é colocá-la no ponto certo da jornada.
              </p>

              <h3 id="estetica-humana" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                4. A estética do humano e do imperfeito
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Com a internet cheia de imagens geradas, com a mesma luz perfeita e os mesmos rostos sem história, o público aprendeu a reconhecer e ignorar o artificial. A resposta do design é valorizar o que tem marca de gente:
              </p>

              <ul className="list-disc pl-6 text-zinc-600 text-base md:text-lg leading-relaxed mb-6 space-y-4">
                <li><strong>Fotografia real.</strong> Equipe, bastidores, clientes e lugares de verdade no lugar de bancos de imagem e cenas geradas.</li>
                <li><strong>Texturas e imperfeições.</strong> Granulado, traços feitos à mão, colagens e ilustrações com personalidade.</li>
                <li><strong>Tom de voz próprio.</strong> Textos que soam como alguém falando, com opinião e exemplos específicos.</li>
              </ul>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                É o mesmo raciocínio do artigo <Link href="/blog/como-ser-diferente-na-era-da-ia" className="text-[#d75310] font-semibold underline underline-offset-4 hover:text-[#b5440c]">Como ser diferente na era da IA</Link>: quando produzir ficou fácil, o autêntico virou diferencial.
              </p>

              <h3 id="tipografia-e-movimento" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                5. Tipografia expressiva e movimento com propósito
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                A tipografia segue ganhando protagonismo. Fontes variáveis, títulos grandes, contrastes de peso e composições que usam o texto como elemento visual principal ajudam marcas a serem reconhecidas mesmo sem imagens.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                O movimento também amadurece. Em vez de animações decorativas que atrasam a navegação, a tendência é a microinteração com função: indicar que algo foi salvo, guiar o olhar para o próximo passo, mostrar a transição entre duas telas. Animação que explica, não que enfeita, e que respeita quem prefere menos movimento nas configurações do sistema.
              </p>

              <h3 id="profundidade" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                6. Profundidade, camadas e materiais translúcidos
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Depois de anos de design totalmente plano, as interfaces voltaram a ter profundidade: camadas translúcidas, sombras suaves, desfoque de fundo e pequenos elementos em 3D. Os próprios sistemas operacionais dos celulares puxaram esse movimento, e os sites seguem o caminho.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Usada com moderação, a profundidade ajuda a hierarquia, mostrando o que está na frente, o que é secundário e o que pode ser tocado. Usada em excesso, prejudica a leitura e o desempenho. O cuidado com contraste e performance é o que separa o efeito bonito do efeito que atrapalha.
              </p>

              <h3 id="acessibilidade-e-performance" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                7. Acessibilidade e performance como padrão
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Acessibilidade deixou de ser diferencial para virar requisito. Na Europa, a Lei Europeia de Acessibilidade passou a valer em junho de 2025 para uma série de produtos e serviços digitais, e no Brasil a Lei Brasileira de Inclusão já prevê acessibilidade em sites. Mais importante que a lei: um site acessível atende mais gente, funciona melhor em qualquer dispositivo e, como vimos, é mais fácil de entender também para a IA.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Performance anda junto. Sites leves carregam mais rápido em conexões móveis, gastam menos energia e convertem mais. Em 2027, com experiências cada vez mais ricas, entregar tudo isso sem pesar a página é um dos sinais mais claros de um projeto bem feito.
              </p>

              <h3 id="como-se-preparar" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Como preparar seu site e seu produto para 2027
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Não é preciso refazer tudo de uma vez. Um bom ponto de partida:
              </p>

              <ul className="list-disc pl-6 text-zinc-600 text-base md:text-lg leading-relaxed mb-12 space-y-4">
                <li>Revise se o site explica com clareza o que a empresa faz, para quem, onde e como contratar, em texto, não só em imagem.</li>
                <li>Organize perguntas frequentes reais e use dados estruturados nas páginas mais importantes.</li>
                <li>Troque imagens genéricas por fotos e cases de verdade.</li>
                <li>Avalie a acessibilidade básica: contraste, tamanhos de fonte, navegação por teclado e textos alternativos.</li>
                <li>Meça a velocidade no celular e corrija o que pesa.</li>
                <li>Se você tem um produto digital, mapeie em que ponto da jornada a IA realmente economizaria tempo do usuário, antes de adicionar qualquer recurso.</li>
              </ul>

              <h3 id="conclusao" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                O futuro é útil, claro e humano
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                A IA em 2027 deve mudar a porta de entrada dos clientes, o jeito de navegar e o que esperamos de um produto digital. O design acompanha esse movimento indo em duas direções que se completam: mais inteligente por trás e mais humano na frente.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Na Viés Studios, acompanhamos essas mudanças projeto a projeto, sempre com o mesmo filtro: a tendência só entra se ajudar o usuário e o resultado do negócio. Moda passa. Clareza, experiência e identidade continuam.
              </p>

              <div className="bg-zinc-900 text-white rounded-xl p-8 md:p-10 my-12">
                <h4 className="text-lg md:text-xl lg:text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                  Quer deixar seu site pronto para 2027?
                </h4>
                <p className="text-zinc-300 text-base md:text-lg leading-relaxed mb-8">
                  Fale com a Viés Studios e descubra o que atualizar no seu site ou produto para acompanhar as mudanças da IA e do design.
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
                    <h4 className="text-lg md:text-xl font-bold text-zinc-800 mb-3">O SEO vai acabar com a busca por IA?</h4>
                    <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                      Não. Os assistentes e resumos de IA continuam usando sites como fonte, e os buscadores tradicionais seguem trazendo muito tráfego. O que muda é a forma: conteúdo claro, bem estruturado, com experiência real e dados organizados tende a ser mais citado. O trabalho técnico de SEO continua sendo a base.
                    </p>
                  </div>

                  <div className="border-b border-zinc-200 pb-6">
                    <h4 className="text-lg md:text-xl font-bold text-zinc-800 mb-3">Preciso colocar um chat com IA no meu site?</h4>
                    <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                      Não necessariamente. Um assistente faz sentido quando o seu público tem dúvidas variadas e o atendimento não dá conta. Para muitas empresas, um site claro, com boas respostas e um caminho direto para o contato, resolve mais do que um chat. O ideal é partir da necessidade do usuário, não da ferramenta.
                    </p>
                  </div>

                  <div className="pt-2">
                    <h4 className="text-lg md:text-xl font-bold text-zinc-800 mb-3">Vale a pena seguir todas as tendências de design?</h4>
                    <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                      Não. Tendência é repertório, não regra. O que vale é escolher as que fazem sentido para a sua marca e para o seu público e aplicá-las com critério. Um site que segue todas as modas ao mesmo tempo fica datado rápido e perde identidade.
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
