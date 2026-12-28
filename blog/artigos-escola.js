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
     p("Mochila de rodinhas unicórnio", "esc-unicornio.jpg", "33 x 27 x 15 cm, 10 litros e 2 bolsos. Tem rodinhas e também alça de costas.", "1ucB6KK", "M4SV", { bom: "Creche e pré: troca de roupa, agenda, lanche e um caderno.", nao: "Quem já leva vários cadernos e livros: 10 litros enchem rápido." }),
     p("Mochila de rodinhas gatinho holográfica", "esc-gatinho.jpg", "18 litros e 3 bolsos (um na frente e dois do lado). Mede 42 x 30 x 16 cm e tem lugar para o nome da criança. Nota 4,9 no anúncio em 28/12.", "1rr4ZyX", "F5DY", { bom: "Fundamental 1, com cadernos grandes e livros.", nao: "Criança bem pequena, porque tem 42 cm de altura e pesa 1 kg vazia. Também não é à prova d’água. Em 28/12 era a mais cara da lista." }),
     p("Mochila preta com espaço para notebook", "esc-notebook.jpg", "20 litros, 6 compartimentos, bolso para garrafa e 800 g de peso. Lisa, em 4 cores.", "1NTFwxn", "VCS3", { bom: "Fundamental 2, médio, faculdade e trabalho.", nao: "Quem quer rodinhas. O anúncio também não diz o tamanho máximo do notebook: pergunte ao vendedor antes." })
    ]
   },
   {
    h2: "Lancheira e lanche",
    texto: ["Lancheira térmica ajuda a manter a temperatura, mas não é geladeira. Em dia quente, coloque um <strong>gelinho reutilizável</strong> junto de iogurte, queijo ou fruta cortada."],
    produtos: [
     p("Lancheira térmica de tubarão", "esc-tubarao.jpg", "6 litros, forro térmico e alça de ombro. Mede 20 x 19 x 11 cm e já vem com um pote.", "1iVn7fQ", "E2HW", { bom: "Lanche de um período: fruta, sanduíche e garrafinha.", nao: "Pote largo deitado: são só 11 cm de largura. A marmita da Patrulha Canina, aqui embaixo, pelas medidas só entra de lado." }),
     p("Lancheira térmica gatinha rosa", "esc-gatinha.jpg", "5 litros, forro térmico, alça de ombro ajustável e elástico para prender a garrafa. Já vem com um pote.", "2RGccWc", "VRX6", { bom: "Quem quer a garrafinha presa e em pé.", nao: "Lavar na máquina ou de molho: o anúncio manda limpar com pano úmido e secar à sombra." }),
     p("Marmita Patrulha Canina com divisória", "esc-marmita.jpg", "630 ml, divisória que sai e tampa com trava. O anúncio diz que vai ao micro-ondas e à lava-louças e que é livre de BPA.", "1VNV2XU", "0AT0", { bom: "Fruta de um lado e pão do outro, sem molhar.", nao: "Suco e iogurte líquido. O texto do anúncio diz que veda, mas a ficha diz que não é hermética: na dúvida, só coisa seca." }),
     p("Garrafa térmica infantil Buba 400 ml", "esc-garrafa.jpg", "Inox com parede dupla e canudo de silicone. O anúncio diz que não vaza e que é livre de BPA.", "1qSgo9L", "UZ7V", { bom: "Água fresca na sala, para criança a partir de 3 anos.", nao: "Lava-louças: segundo a ficha, tem que lavar à mão. E 400 ml é pouco para o dia inteiro sem encher de novo." })
    ]
   },
   {
    h2: "Estojo e mesa de estudo",
    texto: ["Estojo com elástico e divisória evita lápis solto no fundo da mochila. Em casa, um porta-lápis na mesa resolve o “cadê a borracha?”."],
    produtos: [
     p("Estojo box para até 100 lápis e canetas", "esc-estojo100.jpg", "24 elásticos, 6 divisórias, zíper e alça. Mede 21 x 16 x 8 cm. Em 28/12 era o 1º mais vendido em Estojos no Mercado Livre, com nota 4,9 e mais de 24 mil avaliações.", "1kadhie", "L7X5", { selo: "Mais vendido", bom: "Quem leva lápis de cor, canetinha, cola e tesoura num lugar só.", nao: "Mochila pequena, porque ele é grosso. Os lápis não vêm junto." }),
     p("Estojo grande com 72 elásticos", "esc-estojo72.jpg", "72 elásticos em 5 níveis e alça. Mede 22 x 15,5 x 7,5 cm.", "14sz1v7", "D09D", { bom: "Quem desenha e quer cada lápis de cor no seu lugar.", nao: "Quem leva só o básico: vai sobrar elástico vazio. Os lápis não vêm junto." }),
     p("Organizador de mesa em metal", "esc-organizador.jpg", "Metal telado preto, 21 x 10 x 10 cm, com 4 divisões.", "2238xvr", "RP3Z", { bom: "Lápis, clipes e bloquinho sempre à mão na mesa de casa.", nao: "Guardar papel ou caderno. Não tem gaveta nem apoio para celular." })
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
     p("Cooler Termolar 20 litros", "fer-cooler.jpg", "Segundo o anúncio, cabem 26 latas de 350 ml ou 4 garrafas de 1,5 litro. A tampa tem porta-copos.", "2JLPjL1", "GSLL", { bom: "Um dia de praia ou churrasco em família.", nao: "Ir longe a pé, sozinho: só a bebida das 26 latas pesa uns 9 kg, sem o gelo, e ele não tem rodinhas. Atenção: a ficha diz 32 litros em um ponto, mas o nome e a descrição dizem 20." }),
     p("Cadeira de praia Mor dobrável", "fer-cadeira.jpg", "Estrutura de aço, apoio de braço e limite de 110 kg. Pesa 2 kg e dobra. Nota 4,9 no anúncio em 28/12.", "2nbmGE9", "V9ZS", { bom: "Sentar na areia, na varanda ou no churrasco.", nao: "Deitar ou reclinar: ela tem uma posição só. E, por ser de aço, enxágue com água doce depois da praia." })
    ]
   },
   {
    h2: "Para arrumar a mala",
    texto: ["O truque é separar por tipo: um saquinho para roupa íntima, outro para roupa de banho e outro para a roupa suja da volta."],
    produtos: [
     p("Organizador de mala com 7 peças", "fer-mala7.jpg", "Sete saquinhos de tamanhos diferentes, com tela para ver o que tem dentro. O maior tem 40 x 26 cm e o kit pesa perto de 280 g.", "1ta6bq5", "VZCH", { bom: "Separar a roupa de cada pessoa em uma mala só.", nao: "Quem quer diminuir o volume da roupa: ele organiza, mas o anúncio não promete comprimir." })
    ]
   },
   {
    h2: "Se a praia vai ser no quintal",
    texto: ["Nem todo mundo viaja, e tudo bem. Uma piscina pequena resolve a tarde de calor. <strong>Esvazie sempre depois de usar</strong>: evita acidente e mosquito da dengue."],
    produtos: [
     p("Piscina inflável Mor 450 litros", "fer-piscina.jpg", "Redonda, com 1,52 m de largura e 30 cm de altura. Tem válvula para esvaziar e vem com adesivo de reparo. O fabricante indica para crianças de 2 a 4 anos, sempre com um adulto do lado.", "1RXJWPp", "9PCF", { bom: "Até 2 crianças pequenas, no quintal.", nao: "Adulto e criança maior, porque é rasa. Nem sacada: cheia, só a água pesa 450 kg." })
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
