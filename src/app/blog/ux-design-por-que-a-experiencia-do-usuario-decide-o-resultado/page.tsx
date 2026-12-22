import { AnimatedSection } from '@/components/ui/AnimatedSection';
import Link from 'next/link';
import { Metadata } from 'next';
import { ParallaxBackground } from '@/components/ui/ParallaxBackground';
import { TableOfContents } from '@/components/ui/TableOfContents';
import dynamic from 'next/dynamic';
const AudioPlayer = dynamic(() => import('@/components/AudioPlayer'));

export const metadata: Metadata = {
  title: "UX design: por que a experiência do usuário decide o resultado do seu site ou app | Vies Studios",
  description: "Interface bonita não basta. Entenda o que é UX design de verdade, quanto custa ignorar a experiência do usuário e como um bom processo de UX transforma visitas em clientes.",
  keywords: ["ux design","experiência do usuário","importância do ux","ux e ui","design de produto","usabilidade"],
  alternates: {
    canonical: "https://www.viesstudios.com.br/blog/ux-design-por-que-a-experiencia-do-usuario-decide-o-resultado",
  },
  openGraph: {
    title: "UX design: por que a experiência do usuário decide o resultado do seu site ou app",
    description: "Interface bonita não basta. Entenda o que é UX design de verdade, quanto custa ignorar a experiência do usuário e como um bom processo de UX transforma visitas em clientes.",
    type: 'article',
    images: ["/marketing/capa-ux-design.webp"],
  },
};

const faqJsonLd = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Qual a diferença entre UX e UI?","acceptedAnswer":{"@type":"Answer","text":"UI é a interface: a parte visual, como cores, tipografia e botões. UX é a experiência: a lógica de como o produto funciona, a ordem das informações e os caminhos que o usuário percorre. Uma boa UI deixa o produto bonito; um bom UX deixa o produto fácil de usar. Os dois trabalham juntos."}},{"@type":"Question","name":"UX design vale a pena para empresas pequenas?","acceptedAnswer":{"@type":"Answer","text":"Sim, talvez ainda mais. Empresas pequenas têm menos margem para desperdiçar tráfego e menos gente para responder dúvidas. Um site claro, que leva o visitante direto ao contato, faz o investimento em divulgação render mais. O processo de UX se adapta ao tamanho do projeto."}},{"@type":"Question","name":"Dá para melhorar o UX de um site que já existe?","acceptedAnswer":{"@type":"Answer","text":"Dá. O caminho costuma começar por uma análise do que já existe: dados de acesso, pontos de abandono e conversas com clientes. A partir disso, é possível priorizar ajustes de maior impacto, sem precisar refazer tudo de uma vez."}}]};

export default function ArticlePage() {
  const tocItems = [
    { id: 'o-que-e-ux', label: 'O que é UX design, de verdade' },
    { id: 'ux-e-ui', label: 'UX não é só interface bonita' },
    { id: 'custo-experiencia-ruim', label: 'Quanto custa uma experiência ruim' },
    { id: 'onde-ux-aparece', label: 'Onde o UX aparece no resultado' },
    { id: 'processo-ux', label: 'Como é um processo de UX na prática' },
    { id: 'ux-na-pratica', label: 'UX na prática: dois exemplos reais' },
    { id: 'sinais', label: 'Sinais de que seu produto precisa de UX' },
    { id: 'conclusao', label: 'Experiência é estratégia' },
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
                <span className="bg-[#d75310] text-white px-3 py-1.5 rounded">UX design</span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h1
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6 max-w-4xl"
                style={{ fontFamily: 'var(--font-manrope), sans-serif' }}
              >
                UX design: por que a experiência do usuário decide o resultado do seu site ou app
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl">
                Interface bonita não basta. Entenda o que é UX design de verdade, quanto custa ignorar a experiência do usuário e como um bom processo de UX transforma visitas em clientes.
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
                    22 Dez 2026 <span className="mx-1">&middot;</span> 6 min de leitura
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
                src="/marketing/capa-ux-design.webp"
                alt="Site do Colégio Omega em notebook e celular, projeto de UX da Viés Studios"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Audio Player */}
            <div className="mb-12">
              <AudioPlayer
                title="Ouvir artigo"
                text={`Todo mundo já desistiu de uma compra porque o site travou no checkout, abandonou um cadastro que pedia informação demais ou fechou um app sem entender onde estava o botão que procurava. Nenhuma dessas pessoas reclamou. Elas simplesmente foram embora. É assim que uma experiência ruim custa dinheiro: em silêncio. O visitante não manda e-mail explicando por que não comprou. Ele só não volta. E a empresa fica olhando para o número de acessos sem entender por que o resultado não acompanha. Neste artigo, você vai entender o que é UX design de verdade, por que ele vai muito além da aparência e como um bom processo de experiência do usuário afeta conversão, retenção e até o custo da sua operação. O que é UX design, de verdade UX design, ou design de experiência do usuário, é o trabalho de projetar como uma pessoa se sente e o que ela consegue fazer ao usar um produto. Não só o que ela vê na tela, mas o caminho inteiro: entender a proposta, encontrar a informação, tomar uma decisão e concluir uma tarefa sem esforço desnecessário. Um bom UX responde perguntas simples antes que o usuário precise fazê-las. O que é isso? Isso é para mim? O que eu faço agora? Quando essas respostas aparecem no lugar e no momento certos, a pessoa avança. Quando não aparecem, ela trava, e travar na internet quase sempre significa sair. UX não é só interface bonita É comum confundir UX com UI. A UI, interface do usuário, cuida da camada visual: cores, tipografia, botões, ícones. O UX cuida da lógica por trás dela: a ordem das informações, os fluxos, o que aparece primeiro, o que pode esperar e o que nem deveria estar ali. Uma interface pode ser linda e ainda assim confusa. Um botão elegante que ninguém percebe, um menu com dez opções que dizem a mesma coisa, um formulário bem desenhado que pede o CPF antes de explicar por quê. A estética chama atenção, mas é a experiência que faz a pessoa ficar. Os dois trabalham juntos. A diferença é que um bom UX funciona até em um layout simples, enquanto uma UI caprichada não salva uma experiência mal pensada. Quanto custa uma experiência ruim O custo de um UX ruim raramente aparece em uma linha da planilha, mas ele está espalhado por toda a operação: Conversão perdida. Visitantes interessados que desistem no meio do caminho porque não encontraram o preço, não entenderam a oferta ou se cansaram do formulário. Suporte sobrecarregado. Cada dúvida que a interface não responde vira uma mensagem no WhatsApp, um e-mail ou uma ligação. A equipe passa o dia explicando o que o produto deveria explicar sozinho. Retrabalho no desenvolvimento. Funcionalidades construídas sem validar o fluxo costumam voltar para a mesa depois do lançamento. Corrigir um problema de experiência no código custa muito mais do que corrigi-lo no protótipo. Confiança abalada. Um site confuso passa a impressão de empresa desorganizada, mesmo que o serviço seja excelente. A experiência digital virou parte da reputação. Somados, esses custos costumam ser bem maiores do que o investimento em pensar a experiência antes de construir. Onde o UX aparece no resultado Quando a experiência é bem projetada, o efeito aparece em métricas que importam para o negócio, não só para o designer: Mais conversão. Menos atrito entre o interesse e a ação. O visitante encontra o que precisa e chega ao botão certo sem se perder. Mais retenção. Em apps e SaaS, a pessoa que entende o valor do produto nos primeiros minutos tende a voltar. Quem se frustra no primeiro uso dificilmente dá uma segunda chance. Menos custo de atendimento. Informação clara e fluxos óbvios reduzem dúvidas repetidas. Decisões mais seguras. Um processo de UX gera conhecimento sobre o público, que serve para marketing, vendas e para as próximas versões do produto. Também existe a relação com performance e SEO. Um site lento, que pula na tela enquanto carrega, é uma experiência ruim antes mesmo de qualquer clique. Falamos mais sobre isso no artigo Velocidade de site afeta o caixa da empresa. Como é um processo de UX na prática UX não é uma etapa mágica feita no fim do projeto. É um jeito de conduzir o projeto inteiro. Na prática, ele passa por alguns momentos: Entender o público. Quem usa, o que procura, quais dúvidas carrega e em que contexto acessa. Conversas com clientes, dados de uso e análise de concorrentes entram aqui. Organizar a informação. Definir a arquitetura: quais páginas ou telas existem, o que cada uma resolve e como elas se conectam. Desenhar os fluxos. Mapear o caminho de cada tarefa importante, do primeiro clique até a conclusão, eliminando passos que não precisam existir. Prototipar e testar. Validar as ideias com protótipos antes de investir em desenvolvimento. É muito mais barato mudar um retângulo no Figma do que refazer uma tela pronta. Medir e evoluir. Depois do lançamento, o comportamento real dos usuários mostra o que ajustar. Um bom produto continua melhorando. UX na prática: dois exemplos reais No site do Colégio Omega, pais de futuros alunos e famílias que já estudam na escola chegam com perguntas completamente diferentes. Em vez de tratar todo mundo igual, a home passou a ter duas portas de entrada logo no topo: uma para quem quer estudar no Omega e outra para quem já faz parte da família. Cada público encontra seu caminho no primeiro segundo. Veja o case do Colégio Omega. No GameLog, um diário de jogos, o momento mais importante é registrar uma avaliação. Por isso dar nota leva um toque, a análise escrita é opcional e quem quer comentar o final de um jogo pode esconder spoilers atrás de um aviso. Pequenas decisões de experiência que tiram o atrito de quem quer usar e protegem quem ainda vai jogar. Veja o case do GameLog. Sinais de que seu produto precisa de UX Alguns sintomas indicam que a experiência está atrapalhando o resultado: O site recebe visitas, mas quase ninguém pede orçamento ou compra. A equipe responde sempre as mesmas perguntas, que já estão escritas em algum lugar do site. Usuários se cadastram no app, mas não voltam depois do primeiro acesso. Cada nova funcionalidade deixa a navegação mais confusa. Ninguém na empresa sabe explicar, com dados, por que as pessoas desistem. Se dois ou mais desses pontos soam familiares, vale olhar para a experiência antes de investir em mais tráfego. Mais visitas em uma experiência ruim só aumentam o número de pessoas indo embora. Experiência é estratégia UX design não é luxo de empresa grande nem detalhe de acabamento. É o que conecta o que a sua empresa oferece ao que o seu cliente precisa, no menor número de passos possível. Quando a experiência funciona, ninguém percebe. Quando falha, todo mundo vai embora. Na Viés Studios, temos certificação internacional em UX e começamos todo projeto pela experiência: entendendo o público, desenhando fluxos e validando antes de desenvolver. Design bonito é consequência de um design que funciona. Seu site ou app está perdendo gente no caminho? Fale com a Viés Studios e descubra onde a experiência está travando o seu resultado.`}
              />
            </div>

            <div className="prose prose-lg prose-zinc max-w-none">
              <p className="text-zinc-800 text-base md:text-lg lg:text-xl leading-relaxed mb-6 font-medium">
                Todo mundo já desistiu de uma compra porque o site travou no checkout, abandonou um cadastro que pedia informação demais ou fechou um app sem entender onde estava o botão que procurava. Nenhuma dessas pessoas reclamou. Elas simplesmente foram embora.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                É assim que uma experiência ruim custa dinheiro: em silêncio. O visitante não manda e-mail explicando por que não comprou. Ele só não volta. E a empresa fica olhando para o número de acessos sem entender por que o resultado não acompanha.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Neste artigo, você vai entender o que é UX design de verdade, por que ele vai muito além da aparência e como um bom processo de experiência do usuário afeta conversão, retenção e até o custo da sua operação.
              </p>

              <h3 id="o-que-e-ux" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                O que é UX design, de verdade
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                UX design, ou design de experiência do usuário, é o trabalho de projetar como uma pessoa se sente e o que ela consegue fazer ao usar um produto. Não só o que ela vê na tela, mas o caminho inteiro: entender a proposta, encontrar a informação, tomar uma decisão e concluir uma tarefa sem esforço desnecessário.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Um bom UX responde perguntas simples antes que o usuário precise fazê-las. O que é isso? Isso é para mim? O que eu faço agora? Quando essas respostas aparecem no lugar e no momento certos, a pessoa avança. Quando não aparecem, ela trava, e travar na internet quase sempre significa sair.
              </p>

              <h3 id="ux-e-ui" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                UX não é só interface bonita
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                É comum confundir UX com UI. A UI, interface do usuário, cuida da camada visual: cores, tipografia, botões, ícones. O UX cuida da lógica por trás dela: a ordem das informações, os fluxos, o que aparece primeiro, o que pode esperar e o que nem deveria estar ali.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Uma interface pode ser linda e ainda assim confusa. Um botão elegante que ninguém percebe, um menu com dez opções que dizem a mesma coisa, um formulário bem desenhado que pede o CPF antes de explicar por quê. A estética chama atenção, mas é a experiência que faz a pessoa ficar.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Os dois trabalham juntos. A diferença é que um bom UX funciona até em um layout simples, enquanto uma UI caprichada não salva uma experiência mal pensada.
              </p>

              <h3 id="custo-experiencia-ruim" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Quanto custa uma experiência ruim
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                O custo de um UX ruim raramente aparece em uma linha da planilha, mas ele está espalhado por toda a operação:
              </p>

              <ul className="list-disc pl-6 text-zinc-600 text-base md:text-lg leading-relaxed mb-6 space-y-4">
                <li><strong>Conversão perdida.</strong> Visitantes interessados que desistem no meio do caminho porque não encontraram o preço, não entenderam a oferta ou se cansaram do formulário.</li>
                <li><strong>Suporte sobrecarregado.</strong> Cada dúvida que a interface não responde vira uma mensagem no WhatsApp, um e-mail ou uma ligação. A equipe passa o dia explicando o que o produto deveria explicar sozinho.</li>
                <li><strong>Retrabalho no desenvolvimento.</strong> Funcionalidades construídas sem validar o fluxo costumam voltar para a mesa depois do lançamento. Corrigir um problema de experiência no código custa muito mais do que corrigi-lo no protótipo.</li>
                <li><strong>Confiança abalada.</strong> Um site confuso passa a impressão de empresa desorganizada, mesmo que o serviço seja excelente. A experiência digital virou parte da reputação.</li>
              </ul>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Somados, esses custos costumam ser bem maiores do que o investimento em pensar a experiência antes de construir.
              </p>

              <h3 id="onde-ux-aparece" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Onde o UX aparece no resultado
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Quando a experiência é bem projetada, o efeito aparece em métricas que importam para o negócio, não só para o designer:
              </p>

              <ul className="list-disc pl-6 text-zinc-600 text-base md:text-lg leading-relaxed mb-6 space-y-4">
                <li><strong>Mais conversão.</strong> Menos atrito entre o interesse e a ação. O visitante encontra o que precisa e chega ao botão certo sem se perder.</li>
                <li><strong>Mais retenção.</strong> Em apps e SaaS, a pessoa que entende o valor do produto nos primeiros minutos tende a voltar. Quem se frustra no primeiro uso dificilmente dá uma segunda chance.</li>
                <li><strong>Menos custo de atendimento.</strong> Informação clara e fluxos óbvios reduzem dúvidas repetidas.</li>
                <li><strong>Decisões mais seguras.</strong> Um processo de UX gera conhecimento sobre o público, que serve para marketing, vendas e para as próximas versões do produto.</li>
              </ul>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Também existe a relação com performance e SEO. Um site lento, que pula na tela enquanto carrega, é uma experiência ruim antes mesmo de qualquer clique. Falamos mais sobre isso no artigo <Link href="/blog/velocidade-de-site-afeta-o-caixa-da-empresa" className="text-[#d75310] font-semibold underline underline-offset-4 hover:text-[#b5440c]">Velocidade de site afeta o caixa da empresa</Link>.
              </p>

              <h3 id="processo-ux" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Como é um processo de UX na prática
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                UX não é uma etapa mágica feita no fim do projeto. É um jeito de conduzir o projeto inteiro. Na prática, ele passa por alguns momentos:
              </p>

              <ul className="list-disc pl-6 text-zinc-600 text-base md:text-lg leading-relaxed mb-12 space-y-4">
                <li><strong>Entender o público.</strong> Quem usa, o que procura, quais dúvidas carrega e em que contexto acessa. Conversas com clientes, dados de uso e análise de concorrentes entram aqui.</li>
                <li><strong>Organizar a informação.</strong> Definir a arquitetura: quais páginas ou telas existem, o que cada uma resolve e como elas se conectam.</li>
                <li><strong>Desenhar os fluxos.</strong> Mapear o caminho de cada tarefa importante, do primeiro clique até a conclusão, eliminando passos que não precisam existir.</li>
                <li><strong>Prototipar e testar.</strong> Validar as ideias com protótipos antes de investir em desenvolvimento. É muito mais barato mudar um retângulo no Figma do que refazer uma tela pronta.</li>
                <li><strong>Medir e evoluir.</strong> Depois do lançamento, o comportamento real dos usuários mostra o que ajustar. Um bom produto continua melhorando.</li>
              </ul>

              <h3 id="ux-na-pratica" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                UX na prática: dois exemplos reais
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                No site do Colégio Omega, pais de futuros alunos e famílias que já estudam na escola chegam com perguntas completamente diferentes. Em vez de tratar todo mundo igual, a home passou a ter duas portas de entrada logo no topo: uma para quem quer estudar no Omega e outra para quem já faz parte da família. Cada público encontra seu caminho no primeiro segundo. Veja o <Link href="/portfolio/colegio-omega" className="text-[#d75310] font-semibold underline underline-offset-4 hover:text-[#b5440c]">case do Colégio Omega</Link>.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                No GameLog, um diário de jogos, o momento mais importante é registrar uma avaliação. Por isso dar nota leva um toque, a análise escrita é opcional e quem quer comentar o final de um jogo pode esconder spoilers atrás de um aviso. Pequenas decisões de experiência que tiram o atrito de quem quer usar e protegem quem ainda vai jogar. Veja o <Link href="/portfolio/gamelog" className="text-[#d75310] font-semibold underline underline-offset-4 hover:text-[#b5440c]">case do GameLog</Link>.
              </p>

              <h3 id="sinais" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Sinais de que seu produto precisa de UX
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                Alguns sintomas indicam que a experiência está atrapalhando o resultado:
              </p>

              <ul className="list-disc pl-6 text-zinc-600 text-base md:text-lg leading-relaxed mb-6 space-y-4">
                <li>O site recebe visitas, mas quase ninguém pede orçamento ou compra.</li>
                <li>A equipe responde sempre as mesmas perguntas, que já estão escritas em algum lugar do site.</li>
                <li>Usuários se cadastram no app, mas não voltam depois do primeiro acesso.</li>
                <li>Cada nova funcionalidade deixa a navegação mais confusa.</li>
                <li>Ninguém na empresa sabe explicar, com dados, por que as pessoas desistem.</li>
              </ul>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Se dois ou mais desses pontos soam familiares, vale olhar para a experiência antes de investir em mais tráfego. Mais visitas em uma experiência ruim só aumentam o número de pessoas indo embora.
              </p>

              <h3 id="conclusao" className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-900 mb-6 mt-12 scroll-mt-32" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                Experiência é estratégia
              </h3>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
                UX design não é luxo de empresa grande nem detalhe de acabamento. É o que conecta o que a sua empresa oferece ao que o seu cliente precisa, no menor número de passos possível. Quando a experiência funciona, ninguém percebe. Quando falha, todo mundo vai embora.
              </p>

              <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-12">
                Na Viés Studios, temos certificação internacional em UX e começamos todo projeto pela experiência: entendendo o público, desenhando fluxos e validando antes de desenvolver. Design bonito é consequência de um design que funciona.
              </p>

              <div className="bg-zinc-900 text-white rounded-xl p-8 md:p-10 my-12">
                <h4 className="text-lg md:text-xl lg:text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
                  Seu site ou app está perdendo gente no caminho?
                </h4>
                <p className="text-zinc-300 text-base md:text-lg leading-relaxed mb-8">
                  Fale com a Viés Studios e descubra onde a experiência está travando o seu resultado.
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
                    <h4 className="text-lg md:text-xl font-bold text-zinc-800 mb-3">Qual a diferença entre UX e UI?</h4>
                    <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                      UI é a interface: a parte visual, como cores, tipografia e botões. UX é a experiência: a lógica de como o produto funciona, a ordem das informações e os caminhos que o usuário percorre. Uma boa UI deixa o produto bonito; um bom UX deixa o produto fácil de usar. Os dois trabalham juntos.
                    </p>
                  </div>

                  <div className="border-b border-zinc-200 pb-6">
                    <h4 className="text-lg md:text-xl font-bold text-zinc-800 mb-3">UX design vale a pena para empresas pequenas?</h4>
                    <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                      Sim, talvez ainda mais. Empresas pequenas têm menos margem para desperdiçar tráfego e menos gente para responder dúvidas. Um site claro, que leva o visitante direto ao contato, faz o investimento em divulgação render mais. O processo de UX se adapta ao tamanho do projeto.
                    </p>
                  </div>

                  <div className="pt-2">
                    <h4 className="text-lg md:text-xl font-bold text-zinc-800 mb-3">Dá para melhorar o UX de um site que já existe?</h4>
                    <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                      Dá. O caminho costuma começar por uma análise do que já existe: dados de acesso, pontos de abandono e conversas com clientes. A partir disso, é possível priorizar ajustes de maior impacto, sem precisar refazer tudo de uma vez.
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
