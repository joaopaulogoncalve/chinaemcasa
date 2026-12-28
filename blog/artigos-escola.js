// 28/12 (João: "pode fazer"): época de volta às aulas e férias. Links e códigos conferidos no Mercado Livre em 28/12.
const p = (nome, foto, texto, link, idml, extra = {}) => ({ nome, foto, texto, link: "https://meli.la/" + link, idml: "HNABFC-" + idml, ...extra });
module.exports = [
 {
  atualizado: "dezembro de 2026",
  publicar: "2026-12-28",
  cat: "escola",
  slug: "lista-de-material-escolar-barata",
  titulo: "Lista de material escolar 2027: o que comprar e como gastar menos",
  h1: "Lista de material escolar 2027: o que comprar e como gastar menos",
  descricao: "Lista básica de material escolar por idade, o que a escola não pode pedir, 6 jeitos de economizar e mochila, lancheira e estojo bem avaliados no Mercado Livre.",
  capa: "esc-unicornio.jpg",
  intro: [
   "Janeiro chega e a lista da escola vem junto. Antes de sair comprando tudo, vale gastar <strong>10 minutos em casa</strong>: metade da lista pode estar na mochila do ano passado.",
   "Se preferir, abra a [[lista-de-material-para-imprimir|lista para marcar e imprimir]]. Aqui tem uma lista básica por idade, o que a escola <strong>não pode</strong> pedir e os itens que a gente achou com boa nota no Mercado Livre."
  ],
  resumo: [
   "📝 <strong>Primeiro:</strong> veja o que sobrou do ano passado e risque da lista.",
   "🎒 <strong>Gaste melhor em:</strong> mochila e estojo, que são usados todo dia.",
   "🚫 <strong>Não pode:</strong> a escola exigir material de uso coletivo, como papel higiênico e giz de lousa."
  ],
  tabela: {
   titulo: "Lista básica por idade",
   cab: ["Item", "Creche e pré", "Fundamental 1", "Fundamental 2 e médio"],
   linhas: [
    ["Mochila", "Pequena, com rodinhas ou bem leve", "Média, com rodinhas ou alça larga", "Com vários bolsos e espaço para notebook"],
    ["Lanche", "Lancheira térmica e pote com divisória", "Lancheira térmica", "Pote e garrafa"],
    ["Estojo", "Simples, se a escola pedir", "Com divisórias", "Grande, para canetas e marca-texto"],
    ["Escrita", "Giz de cera grosso", "Lápis preto, borracha, apontador, lápis de cor", "Canetas, lapiseira, marca-texto"],
    ["Papel", "O que a escola pedir", "Cadernos brochura", "Caderno por matéria ou fichário"]
   ]
  },
  secoes: [
   {
    h2: "Mochila: acerte o tamanho",
    texto: ["Mochila grande demais pesa e desequilibra. Para os pequenos, ela deve ficar mais ou menos da largura das costas e não passar da cintura. A recomendação mais usada é carregar <strong>no máximo 10% do peso da criança</strong>."],
    produtos: [
     p("Mochila de rodinhas unicórnio", "esc-unicornio.jpg", "Tamanho pequeno, para quem está começando na creche ou na escolinha. Tem rodinhas e também alça de costas.", "1ucB6KK", "M4SV", { pros: ["Rodinhas e alça de costas", "33 cm de altura, 10 litros"], contras: ["Pequena: não cabe caderno grande"] }),
     p("Mochila de rodinhas gatinho holográfica", "esc-gatinho.jpg", "18 litros e 3 bolsos (um na frente e dois do lado). Mede 42 x 30 x 16 cm, boa para o Fundamental 1.", "1rr4ZyX", "F5DY", { pros: ["Mais espaço: 18 litros", "Nota 4,9 no anúncio"], contras: ["A mais cara da lista"] }),
     p("Mochila preta com espaço para notebook", "esc-notebook.jpg", "20 litros, 6 compartimentos e bolso para garrafa. Serve para o Fundamental 2, o médio, a faculdade e o trabalho.", "1NTFwxn", "VCS3", { pros: ["Dura mais de um ano sem cansar do desenho", "4 cores"], contras: ["Sem rodinhas"] })
    ]
   },
   {
    h2: "Lancheira e lanche",
    texto: ["Lancheira térmica ajuda a manter a temperatura, mas não é geladeira. Em dia quente, coloque um <strong>gelinho reutilizável</strong> junto de iogurte, queijo ou fruta cortada."],
    produtos: [
     p("Lancheira térmica de tubarão", "esc-tubarao.jpg", "6 litros, forro térmico e alça de ombro.", "1iVn7fQ", "E2HW"),
     p("Lancheira térmica gatinha rosa", "esc-gatinha.jpg", "5 litros, forro térmico e alça de ombro.", "2RGccWc", "VRX6"),
     p("Marmita Patrulha Canina com divisória", "esc-marmita.jpg", "Pote com divisória, para a fruta não molhar o pão, e tampa com trava. O anúncio diz que vai ao micro-ondas.", "1VNV2XU", "0AT0"),
     p("Garrafa térmica infantil Buba 400 ml", "esc-garrafa.jpg", "Inox com parede dupla e canudo de silicone. Boa para água fresca na sala.", "1qSgo9L", "UZ7V")
    ]
   },
   {
    h2: "Estojo e mesa de estudo",
    texto: ["Estojo com elástico e divisória evita lápis solto no fundo da mochila. Em casa, um porta-lápis na mesa resolve o “cadê a borracha?”."],
    produtos: [
     p("Estojo box para até 100 lápis e canetas", "esc-estojo100.jpg", "24 elásticos, divisórias, zíper e alça. No dia 28/12 era o 1º mais vendido em Estojos no Mercado Livre.", "1kadhie", "L7X5", { selo: "Mais vendido", pros: ["Nota 4,9 com mais de 24 mil avaliações"], contras: ["Os lápis não vêm junto"] }),
     p("Estojo grande com 72 elásticos", "esc-estojo72.jpg", "Para quem tem muito lápis de cor. Mede 22 x 15,5 x 7,5 cm e tem alça. Os lápis não vêm junto.", "14sz1v7", "D09D"),
     p("Organizador de mesa em metal", "esc-organizador.jpg", "Espaço para lápis, clipes e bloquinho. Deixa o cantinho de estudo arrumado.", "2238xvr", "RP3Z")
    ]
   },
   {
    h2: "6 jeitos de gastar menos",
    dicas: [
     ["🔍", "Comece em casa", "Tesoura, régua, estojo e mochila do ano passado muitas vezes ainda servem."],
     ["👨‍👩‍👧", "Junte com outros pais", "Caderno, lápis e cola em pacote grande costumam sair mais baratos por unidade."],
     ["🎭", "Personagem custa mais", "Caderno liso com um adesivo do personagem agrada igual e pesa menos no bolso."],
     ["📦", "Olhe o frete antes", "Produto barato com frete caro engana. Compare o total."],
     ["🎟️", "Ative o cupom", "No app do Mercado Livre, veja a aba Cupons antes de fechar a compra."],
     ["🗓️", "Não deixe pro fim", "Comprando antes, dá tempo de trocar o que vier errado."]
    ]
   },
   {
    h2: "O que a escola não pode pedir",
    texto: [
     "A <strong>Lei 12.886/2013</strong> diz que material de uso coletivo não pode ser cobrado dos pais, nem em lista nem como taxa extra. Esse custo já deve estar na mensalidade. Exemplos: papel higiênico, giz de lousa, copo descartável e produto de limpeza.",
     "Na dúvida sobre um item, peça para a escola explicar para que ele serve. Se não resolver, procure o <strong>Procon</strong> da sua cidade.",
     "E olhe a embalagem: artigo escolar para criança precisa ter o <strong>selo do Inmetro</strong>."
    ]
   }
  ],
  faq: [
   ["A escola pode exigir marca ou loja?", "Em geral, não. A escola deve descrever o item, e a família escolhe marca e lugar de compra. A exceção costuma ser material próprio, como apostila."],
   ["Qual o peso máximo da mochila?", "A orientação mais comum é até 10% do peso da criança. Se ela pesa 25 kg, a mochila cheia deve ficar em torno de 2,5 kg."],
   ["Mochila de rodinhas ou de costas?", "Rodinhas ajudam quando a escola é plana e perto. Se tem muita escada, a de costas, leve e com alça larga, é mais prática."],
   ["Vale a pena comprar material escolar pela internet?", "Vale para mochila, estojo, lancheira e itens em kit. Confira o prazo de entrega e a nota do vendedor antes de comprar."]
  ]
 },
 {
  atualizado: "dezembro de 2026",
  publicar: "2026-12-28",
  cat: "ferias",
  slug: "o-que-levar-para-a-praia",
  titulo: "O que levar para a praia: lista completa para família com criança",
  h1: "O que levar para a praia: lista completa para a família",
  descricao: "Checklist do que levar para a praia com criança: sombra, água, comida, segurança e mala. Com cooler, cadeira e organizador bem avaliados no Mercado Livre.",
  capa: "fer-cadeira.jpg",
  intro: [
   "Quem já esqueceu o protetor solar sabe: na praia, tudo custa o dobro. Esta lista serve para <strong>um dia de areia ou uma semana de férias</strong>.",
   "Salve a página no celular e vá riscando enquanto arruma a bolsa."
  ],
  resumo: [
   "🧴 <strong>Não esqueça:</strong> protetor solar, chapéu e muita água.",
   "🧊 <strong>Vale o investimento:</strong> um cooler bom, que serve o ano todo.",
   "👀 <strong>Com criança:</strong> um adulto sempre de olho, mesmo no raso."
  ],
  tabela: {
   titulo: "Checklist rápido",
   cab: ["Para quê", "O que levar"],
   linhas: [
    ["Sol", "Protetor solar, chapéu ou boné, óculos escuros, guarda-sol, camiseta com proteção"],
    ["Comer e beber", "Cooler, água, fruta, sanduíche, guardanapo, saco de lixo"],
    ["Conforto", "Cadeira, canga, toalha, chinelo"],
    ["Criança", "Boia adequada à idade, brinquedo de areia, roupa seca, pulseira com nome e telefone"],
    ["Emergência", "Curativo, remédio de uso da família, documento, um pouco de dinheiro"],
    ["Celular", "Capinha à prova d'água e carregador portátil"]
   ]
  },
  secoes: [
   {
    h2: "Para ficar na areia sem passar aperto",
    produtos: [
     p("Cooler Termolar 20 litros", "fer-cooler.jpg", "Segundo o anúncio, cabem 26 latas de 350 ml ou 4 garrafas de 1,5 litro. A tampa tem porta-copos.", "2JLPjL1", "GSLL", { pros: ["Marca conhecida", "Serve também para churrasco e viagem de carro"], contras: ["Cheio, fica pesado: leve em dois"] }),
     p("Cadeira de praia Mor dobrável", "fer-cadeira.jpg", "Estrutura de aço, apoio de braço e limite de 110 kg. Dobra e ocupa pouco espaço no porta-malas.", "2nbmGE9", "V9ZS", { pros: ["Nota 4,9 no anúncio", "Dobra fácil"], contras: ["É de aço: enxágue com água doce depois da praia"] })
    ]
   },
   {
    h2: "Para arrumar a mala",
    texto: ["O truque é separar por tipo: um saquinho para roupa íntima, outro para roupa de banho e outro para a roupa suja da volta."],
    produtos: [
     p("Organizador de mala com 7 peças", "fer-mala7.jpg", "Sete saquinhos de tamanhos diferentes, em nylon, com tela para ver o que tem dentro.", "1ta6bq5", "VZCH")
    ]
   },
   {
    h2: "Se a praia vai ser no quintal",
    texto: ["Nem todo mundo viaja, e tudo bem. Uma piscina pequena resolve a tarde de calor. <strong>Esvazie sempre depois de usar</strong>: evita acidente e mosquito da dengue."],
    produtos: [
     p("Piscina inflável Mor 450 litros", "fer-piscina.jpg", "30 cm de altura. O fabricante indica para crianças de 2 a 4 anos, sempre com um adulto do lado.", "1RXJWPp", "9PCF")
    ]
   },
   {
    h2: "Cuidados que valem mais que qualquer produto",
    dicas: [
     ["🧴", "Protetor antes de sair", "Passe em casa, uns 15 a 30 minutos antes do sol, e repasse a cada 2 horas ou depois da água."],
     ["⏰", "Fuja do sol forte", "Entre 10h e 16h, prefira a sombra."],
     ["🚩", "Olhe a bandeira", "Bandeira vermelha é perigo: não entre. Fique perto do posto de guarda-vidas."],
     ["🧒", "Combine um ponto", "Mostre para a criança onde é o guarda-sol e coloque nome e telefone na pulseira."],
     ["💧", "Água toda hora", "Ofereça água mesmo sem a criança pedir."],
     ["🗑️", "Leve o lixo de volta", "Um saquinho resolve, e a praia agradece."]
    ]
   }
  ],
  faq: [
   ["O que não pode faltar na bolsa de praia?", "Protetor solar, água, chapéu, canga ou toalha, uma troca de roupa e documento. O resto depende do tamanho da turma."],
   ["Que comida levar para a praia?", "Fruta inteira, sanduíche simples, biscoito e água. Evite maionese e outros alimentos que estragam rápido no calor."],
   ["Como gelar o cooler por mais tempo?", "Coloque as bebidas já geladas, use gelo em pedaço grande, deixe na sombra e abra o menos possível."],
   ["Bebê pode ir à praia?", "Antes dos 6 meses, o protetor solar não costuma ser indicado e o bebê deve ficar longe do sol direto. Converse com o pediatra antes."]
  ]
 }
];
