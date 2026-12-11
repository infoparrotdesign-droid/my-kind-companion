import { createFileRoute, Link, notFound } from "@tanstack/react-router";

const SITE_URL = "https://parrotdesigngrafico.lovable.app";
const WHATSAPP_URL = "https://wa.me/message/GP7AS33LKICVO1";
const BUSINESS_ID = SITE_URL + "/#business";

type ServicePageData = {
  slug: string; title: string; seoTitle: string; description: string; intro: string;
  benefits: string[]; idealFor: string; keywords: string[];
};

const servicePages: Record<string, ServicePageData> = {
  "criacao-de-logotipos": {
    slug: "criacao-de-logotipos", title: "Criação de logótipos", seoTitle: "Criação de Logótipos em Vilankulo | Parrot",
    description: "Criação de logótipos profissionais em Vilankulo, Inhambane. Dê uma imagem própria, clara e memorável à sua marca com a Parrot.",
    intro: "A Parrot cria logótipos originais que ajudam empresas, negócios locais e projectos em Moçambique a apresentar uma imagem profissional e reconhecível. Trabalhamos o conceito, a composição, as cores e a aplicação da marca para que o símbolo comunique a personalidade do negócio.",
    benefits: ["Conceito visual alinhado à actividade e ao público da marca", "Composição legível para meios digitais e materiais impressos", "Orientação sobre cores, tipografia e utilização do logótipo"],
    idealFor: "Novas empresas, lojas, restaurantes, profissionais independentes, associações e projectos que precisam de uma identidade própria.",
    keywords: ["criação de logótipos", "designer de logótipos Vilankulo", "logótipo profissional Inhambane"]
  },
  "identidade-visual": {
    slug: "identidade-visual", title: "Identidade visual", seoTitle: "Identidade Visual e Branding em Vilankulo | Parrot",
    description: "Desenvolvimento de identidade visual e branding para empresas em Vilankulo e Inhambane. Torne a sua marca consistente com a Parrot.",
    intro: "Uma identidade visual consistente faz com que a sua marca seja reconhecida em todos os pontos de contacto. A Parrot desenvolve sistemas visuais que articulam logótipo, cores, tipografia e aplicações gráficas para comunicar com coerência.",
    benefits: ["Direcção visual adequada ao posicionamento da marca", "Combinação de cores e tipografia com regras de aplicação", "Materiais gráficos coerentes para comunicação e divulgação"],
    idealFor: "Empresas em fase de lançamento, negócios que estão a renovar a imagem e marcas que precisam de maior consistência.",
    keywords: ["identidade visual Vilankulo", "branding Inhambane", "imagem corporativa Moçambique"]
  },
  "cartoes-de-visita": {
    slug: "cartoes-de-visita", title: "Cartões de visita", seoTitle: "Cartões de Visita Personalizados em Vilankulo | Parrot",
    description: "Design e impressão de cartões de visita personalizados em Vilankulo, Inhambane. Apresente os seus contactos com profissionalismo.",
    intro: "Os cartões de visita continuam a ser uma forma prática de apresentar a sua actividade e facilitar novos contactos. A Parrot prepara o design e a impressão de cartões com informação organizada, boa leitura e uma apresentação alinhada à identidade da sua marca.",
    benefits: ["Design personalizado com os dados essenciais", "Opções de impressão frente ou frente e verso", "Preparação do ficheiro para produção gráfica"],
    idealFor: "Empresários, comerciantes, técnicos, profissionais liberais e equipas comerciais.",
    keywords: ["cartões de visita Vilankulo", "impressão de cartões Inhambane", "cartões personalizados Moçambique"]
  },
  "flyers-e-cartazes": {
    slug: "flyers-e-cartazes", title: "Flyers e cartazes", seoTitle: "Flyers e Cartazes Publicitários em Vilankulo | Parrot",
    description: "Criação e impressão de flyers e cartazes publicitários em Vilankulo e Inhambane para promoções, eventos e divulgação de negócios.",
    intro: "Divulgue campanhas, produtos, serviços e eventos com peças gráficas claras e apelativas. A Parrot organiza a mensagem, hierarquiza a informação e prepara flyers e cartazes adequados à divulgação impressa ou digital.",
    benefits: ["Composição visual que destaca a mensagem principal", "Adaptação a formatos como A5, A4 e A3", "Preparação para impressão e partilha digital"],
    idealFor: "Lojas, restaurantes, organizadores de eventos, escolas, associações e empresas.",
    keywords: ["flyers Vilankulo", "cartazes publicitários Inhambane", "impressão de flyers Moçambique"]
  },
  "convites-personalizados": {
    slug: "convites-personalizados", title: "Convites personalizados", seoTitle: "Convites Personalizados em Vilankulo | Parrot",
    description: "Design de convites personalizados para casamentos, aniversários e eventos em Vilankulo, Inhambane. Versões digitais e impressas.",
    intro: "Cada celebração merece uma comunicação especial. A Parrot cria convites personalizados para eventos familiares, sociais e empresariais, com composição adaptada ao tema, às informações e ao estilo pretendido.",
    benefits: ["Design adaptado ao tema e à identidade do evento", "Organização clara de data, hora e local", "Opções digitais ou preparadas para impressão"],
    idealFor: "Casamentos, aniversários, baptizados, cerimónias, inaugurações e eventos empresariais.",
    keywords: ["convites personalizados Vilankulo", "convites de casamento Inhambane", "convites digitais Moçambique"]
  },
  "design-para-redes-sociais": {
    slug: "design-para-redes-sociais", title: "Design para redes sociais", seoTitle: "Design para Redes Sociais em Vilankulo | Parrot",
    description: "Criação de posts, banners e conteúdos gráficos para Facebook, Instagram e WhatsApp de negócios em Vilankulo e Inhambane.",
    intro: "Uma presença digital profissional começa com conteúdos visuais coerentes e fáceis de reconhecer. A Parrot cria peças para redes sociais que apresentam promoções, produtos, novidades e mensagens da sua empresa de forma organizada.",
    benefits: ["Peças alinhadas à identidade visual da marca", "Adaptação aos formatos das principais plataformas", "Comunicação visual para campanhas e publicações regulares"],
    idealFor: "Lojas, restaurantes, alojamentos, prestadores de serviços, marcas pessoais e organizações.",
    keywords: ["design para redes sociais Vilankulo", "posts Facebook Inhambane", "design Instagram Moçambique"]
  },
  "design-de-menus": {
    slug: "design-de-menus", title: "Design de menus", seoTitle: "Design e Impressão de Menus em Vilankulo | Parrot",
    description: "Design e impressão de menus para restaurantes, cafés e hotéis em Vilankulo e Inhambane, com apresentação clara de pratos e preços.",
    intro: "Um menu bem organizado facilita a escolha do cliente e valoriza a apresentação do estabelecimento. A Parrot desenvolve menus impressos e digitais com hierarquia visual, leitura simples e identidade adequada ao espaço.",
    benefits: ["Organização de categorias, produtos e preços", "Design adaptado ao estilo do restaurante ou hotel", "Preparação para impressão e consulta digital"],
    idealFor: "Restaurantes, cafés, bares, hotéis, lodges e serviços de catering.",
    keywords: ["design de menus Vilankulo", "impressão de menus Inhambane", "menu digital restaurante Moçambique"]
  },
  "materiais-promocionais": {
    slug: "materiais-promocionais", title: "Materiais promocionais", seoTitle: "Materiais Promocionais e Publicidade em Vilankulo | Parrot",
    description: "Criação de materiais promocionais e peças publicitárias para empresas, campanhas e eventos em Vilankulo e Inhambane.",
    intro: "Dê visibilidade a produtos, campanhas e iniciativas com materiais promocionais pensados para comunicar a mensagem certa. A Parrot desenvolve peças gráficas que ajudam a apresentar ofertas e reforçar a presença da sua marca.",
    benefits: ["Conceito visual adaptado à campanha", "Materiais coerentes com a identidade da empresa", "Ficheiros preparados para diferentes aplicações"],
    idealFor: "Empresas, comércio, organizações, eventos, lançamentos e campanhas sazonais.",
    keywords: ["materiais promocionais Vilankulo", "publicidade Inhambane", "design publicitário Moçambique"]
  },
  "impressao-e-personalizacao": {
    slug: "impressao-e-personalizacao", title: "Impressão e personalização", seoTitle: "Impressão e Personalização em Vilankulo | Parrot",
    description: "Serviços de impressão e personalização de materiais gráficos em Vilankulo, Inhambane. Consulte a Parrot para a sua encomenda.",
    intro: "A Parrot combina preparação gráfica e produção de materiais para transformar ideias em peças físicas. Ajudamos a escolher formatos e aplicações adequados ao objectivo, mantendo atenção à apresentação final.",
    benefits: ["Apoio na preparação dos ficheiros", "Soluções para necessidades comerciais e pessoais", "Coordenação entre design e material final"],
    idealFor: "Empresas, empreendedores, instituições, eventos e clientes que precisam de materiais impressos ou personalizados.",
    keywords: ["impressão Vilankulo", "serviços gráficos Inhambane", "personalização Moçambique"]
  },
  "solucoes-criativas": {
    slug: "solucoes-criativas", title: "Soluções criativas", seoTitle: "Soluções Criativas e Design Gráfico em Vilankulo | Parrot",
    description: "Soluções criativas de design gráfico e comunicação visual para empresas e eventos em Vilankulo e na Província de Inhambane.",
    intro: "Nem todos os projectos cabem num serviço padrão. A Parrot ajuda a definir soluções gráficas à medida, desde a ideia inicial até à escolha dos materiais e formatos mais adequados à comunicação.",
    benefits: ["Análise do objectivo e do público do projecto", "Proposta visual ajustada à necessidade", "Acompanhamento da preparação gráfica"],
    idealFor: "Negócios, instituições, eventos e projectos que necessitam de uma solução visual específica.",
    keywords: ["soluções criativas Vilankulo", "design gráfico Inhambane", "comunicação visual Moçambique"]
  },
  "estampagem-de-camisetas": {
    slug: "estampagem-de-camisetas", title: "Estampagem de camisetas", seoTitle: "Estampagem de Camisetas em Vilankulo | Parrot",
    description: "Personalização e estampagem de camisetas para empresas, equipas e eventos em Vilankulo, Inhambane. Peça uma cotação à Parrot.",
    intro: "Transforme camisetas em peças de identificação, divulgação ou oferta. A Parrot prepara estampas personalizadas para marcas, equipas, actividades promocionais e eventos, de acordo com a arte e a quantidade pretendidas.",
    benefits: ["Personalização com logótipos, nomes e artes gráficas", "Soluções para equipas, empresas e eventos", "Apoio na preparação da arte para estampagem"],
    idealFor: "Empresas, escolas, equipas, grupos, eventos e campanhas promocionais.",
    keywords: ["estampagem de camisetas Vilankulo", "camisetas personalizadas Inhambane", "camisetas estampadas Moçambique"]
  },
  "canecas-personalizadas": {
    slug: "canecas-personalizadas", title: "Canecas personalizadas", seoTitle: "Canecas Personalizadas em Vilankulo | Parrot",
    description: "Canecas personalizadas para presentes, empresas e campanhas em Vilankulo e Inhambane. Criação gráfica e encomendas com a Parrot.",
    intro: "Canecas personalizadas são uma opção para presentes, lembranças e comunicação de marca. A Parrot prepara composições gráficas com nomes, mensagens, logótipos ou imagens para criar uma peça com significado.",
    benefits: ["Arte personalizada para cada ocasião", "Aplicação de logótipos e mensagens", "Opções para ofertas individuais e encomendas empresariais"],
    idealFor: "Presentes, aniversários, empresas, brindes, campanhas e eventos.",
    keywords: ["canecas personalizadas Vilankulo", "canecas com logótipo Inhambane", "canecas personalizadas Moçambique"]
  },
  "carimbos-personalizados": {
    slug: "carimbos-personalizados", title: "Carimbos personalizados", seoTitle: "Carimbos Personalizados em Vilankulo | Parrot",
    description: "Produção de carimbos personalizados para empresas e profissionais em Vilankulo, Inhambane. Consulte modelos e condições com a Parrot.",
    intro: "Carimbos ajudam a identificar documentos e a agilizar tarefas administrativas. A Parrot prepara carimbos personalizados com os dados e a composição necessários para a actividade da sua empresa ou profissão.",
    benefits: ["Composição com nome, contactos ou identificação", "Preparação da arte para produção", "Soluções para uso profissional e administrativo"],
    idealFor: "Empresas, escritórios, profissionais, instituições e pequenos negócios.",
    keywords: ["carimbos personalizados Vilankulo", "produção de carimbos Inhambane", "carimbo para empresa Moçambique"]
  },
  "placas-e-sinalizacao": {
    slug: "placas-e-sinalizacao", title: "Placas e sinalização", seoTitle: "Placas e Sinalização em Vilankulo | Parrot",
    description: "Design de placas informativas, identificação e sinalização visual para negócios e espaços em Vilankulo e Inhambane.",
    intro: "A sinalização orienta pessoas, identifica espaços e transmite informação de forma directa. A Parrot desenvolve propostas gráficas para placas informativas, identificação de ambientes e comunicação visual de estabelecimentos.",
    benefits: ["Informação organizada e de leitura clara", "Design adaptado ao espaço e à finalidade", "Preparação gráfica para diferentes aplicações"],
    idealFor: "Lojas, hotéis, restaurantes, escritórios, instituições, obras e espaços comerciais.",
    keywords: ["placas e sinalização Vilankulo", "placas informativas Inhambane", "comunicação visual Moçambique"]
  }
};

export const Route = createFileRoute("/servicos/$slug")({
  loader: ({ params }) => {
    const service = servicePages[params.slug];
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ name: "robots", content: "noindex, nofollow" }] };
    const service = loaderData;
    const canonical = SITE_URL + "/servicos/" + service.slug;
    return {
      meta: [
        { title: service.seoTitle },
        { name: "description", content: service.description },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Parrot" },
        { property: "og:title", content: service.seoTitle },
        { property: "og:description", content: service.description },
        { property: "og:url", content: canonical },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: service.seoTitle },
        { name: "twitter:description", content: service.description }
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify([
          {
            "@context": "https://schema.org", "@type": "Service", name: service.title,
            description: service.description, serviceType: service.title,
            areaServed: [
              { "@type": "City", name: "Vilankulo" },
              { "@type": "AdministrativeArea", name: "Província de Inhambane" },
              { "@type": "Country", name: "Moçambique" }
            ],
            provider: { "@id": BUSINESS_ID }, url: canonical, keywords: service.keywords.join(", ")
          },
          {
            "@context": "https://schema.org", "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL + "/" },
              { "@type": "ListItem", position: 2, name: "Serviços", item: SITE_URL + "/#servicos" },
              { "@type": "ListItem", position: 3, name: service.title, item: canonical }
            ]
          }
        ])
      }]
    };
  },
  component: ServicePage
});

function ServicePage() {
  const service = Route.useLoaderData();
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link to="/" className="text-xl font-extrabold tracking-tight text-foreground">PARROT</Link>
          <Link to="/#servicos" className="text-sm font-semibold text-primary hover:underline">Todos os serviços</Link>
        </div>
      </header>
      <article className="mx-auto max-w-4xl px-5 py-14 md:py-20">
        <nav aria-label="Navegação estrutural" className="mb-8 text-sm text-muted-foreground">
          <Link to="/" className="hover:underline">Início</Link><span aria-hidden="true"> / </span>
          <Link to="/#servicos" className="hover:underline">Serviços</Link><span aria-hidden="true"> / </span>
          <span aria-current="page">{service.title}</span>
        </nav>
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-primary">Parrot · Vilankulo, Inhambane</p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{service.title} em Vilankulo e Inhambane</h1>
        <p className="mt-7 text-lg leading-8 text-muted-foreground">{service.intro}</p>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">O que a Parrot oferece</h2>
          <ul className="mt-5 grid gap-3">
            {service.benefits.map((benefit) => <li key={benefit} className="flex gap-3 rounded-xl border border-border p-4"><span aria-hidden="true" className="font-bold text-primary">✓</span><span>{benefit}</span></li>)}
          </ul>
        </section>
        <section className="mt-12 rounded-2xl bg-muted p-6 md:p-8">
          <h2 className="text-2xl font-bold">Para quem é este serviço?</h2>
          <p className="mt-3 leading-7 text-muted-foreground">{service.idealFor}</p>
          <p className="mt-5 text-sm text-muted-foreground">Atendimento em Vilankulo e na Província de Inhambane, Moçambique.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">Pedir orçamento pelo WhatsApp</a>
        </section>
        <footer className="mt-12 border-t border-border pt-7 text-sm text-muted-foreground">
          <p>Parrot — Damos forma às suas ideias e valor à sua marca.</p>
          <p className="mt-2">Vilankulo · Inhambane · Moçambique</p>
          <a className="mt-3 inline-block text-primary hover:underline" href="mailto:info.parrotdesign@gmail.com">info.parrotdesign@gmail.com</a>
        </footer>
      </article>
    </main>
  );
}
