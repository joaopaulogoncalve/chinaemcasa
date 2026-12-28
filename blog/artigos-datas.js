// 28/12 (João): um artigo pra cada data de 2027, agendado umas 4 semanas antes. Os PRODUTOS entram depois, perto da data.
// Como colocar produto: no PRODUTOS abaixo, na linha da data:
//   { nome: "…", foto: "arquivo.jpg da pasta img (ou link)", texto: "só o que está no anúncio", link: "https://meli.la/…", idml: "HNABFC-…" }
// Depois: node blog/gerar.js, commit e push. Sem produto, o artigo sai só com as dicas (sem buraco na página).
const PRODUTOS = {
  "carnaval-o-que-levar": [],
  "presente-dia-da-mulher": [],
  "dia-do-consumidor-como-aproveitar": [],
  "pascoa-gastando-pouco": [],
  "presente-dia-das-maes": [],
  "presente-dia-dos-namorados": [],
  "como-deixar-a-casa-quente-no-inverno": [],
  "festa-junina-em-casa": [],
  "ferias-de-julho-em-casa": [],
  "presente-dia-do-amigo": [],
  "presente-dia-dos-avos": [],
  "presente-dia-dos-pais": [],
  "dia-do-cliente-descontos": [],
  "presente-dia-das-criancas": [],
  "presente-dia-dos-professores": [],
  "halloween-em-casa": [],
  "black-friday-como-se-preparar": []
};
const MES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const A = (publicar, cat, slug, titulo, descricao, x) => ({ atualizado: `${MES[+publicar.slice(5, 7) - 1]} de ${publicar.slice(0, 4)}`, publicar, cat, slug, titulo, h1: titulo, descricao, capa: `data-${slug}.jpg`, ...x,
  secoes: [...(PRODUTOS[slug].length ? [{ h2: "Achados que a gente separou", produtos: PRODUTOS[slug] }] : []), ...x.secoes] });

module.exports = [
A("2027-01-15", "ferias", "carnaval-o-que-levar", "Carnaval 2027: o que levar para o bloquinho e para a viagem", "Checklist do bloco, dicas de segurança com celular e dinheiro e o que fazer com criança no Carnaval.", {
  intro: ["O Carnaval de 2027 cai na <strong>terça, 9 de fevereiro</strong>. Quem vai para o bloco precisa de pouca coisa, mas da coisa certa."],
  resumo: ["💧 <strong>Água</strong> antes, durante e depois.", "👟 <strong>Tênis fechado</strong> e já usado.", "📱 <strong>Celular</strong> em pochete por baixo da roupa."],
  tabela: { titulo: "Checklist do bloco", cab: ["Levar", "Deixar em casa"], linhas: [["Documento e um cartão", "Carteira cheia"], ["Protetor solar e boné", "Joia e relógio caro"], ["Água e uma barrinha", "Bolsa grande"], ["Pochete justa ao corpo", "Chinelo e salto"], ["Capa de chuva fina", "Guarda-chuva"]] },
  secoes: [
    { h2: "Fantasia rápida e barata", dicas: [["🌈", "Uma cor só", "Roupa, tiara e glitter da mesma cor já viram fantasia."], ["👫", "Tema do grupo", "Um acessório igual para todos ajuda até a se achar."], ["✨", "Glitter de rosto", "Use só o próprio para pele e tire com óleo ou demaquilante."], ["🎭", "Reaproveite", "Fantasia do ano passado com outro acessório é fantasia nova."]] },
    { h2: "Celular e dinheiro", texto: ["Antes de sair, <strong>baixe o limite do Pix</strong> no aplicativo do banco e ative a localização do aparelho. Combine com o grupo um ponto de encontro com nome de rua, porque o sinal some.", "Se levarem o celular, ligue para o banco e para a operadora e registre o boletim de ocorrência."] },
    { h2: "Com criança", texto: ["Prefira blocos infantis, de manhã e com sombra. Coloque uma <strong>pulseira com nome e telefone</strong>, proteja os ouvidos perto do som e vá embora antes de ela cansar."] }],
  faq: [["Quando é o Carnaval em 2027?", "Terça-feira, 9 de fevereiro. A Quarta-feira de Cinzas é dia 10."], ["Carnaval é feriado nacional?", "Não. É ponto facultativo, e alguns lugares têm feriado por lei própria. Confirme no trabalho."], ["Quando comprar a fantasia?", "Umas três semanas antes, para dar tempo de chegar e trocar."]] }),
A("2027-02-10", "presentes", "presente-dia-da-mulher", "Dia da Mulher: ideias de lembrança e presente útil", "Sugestões simples para 8 de março: para a equipe do trabalho, para a mãe, a esposa e a amiga, sem cair no clichê.", {
  intro: ["O 8 de março de 2027 cai em uma <strong>segunda-feira</strong>. Um bom presente aqui mostra atenção, não estereótipo: pense no que ela gosta, não no que “mulher gosta”."],
  resumo: ["💼 <strong>Equipe:</strong> a mesma lembrança para todas.", "📖 <strong>Seguro:</strong> algo do hobby dela.", "🚫 <strong>Evite:</strong> produto de limpeza ou indireta sobre aparência."],
  tabela: { titulo: "Ideias por pessoa", cab: ["Para quem", "Ideia"], linhas: [["Equipe do trabalho", "Caderno, caneca, garrafa, chocolate"], ["Esposa ou namorada", "Algo que ela já comentou que queria"], ["Mãe", "Tempo junto e algo para ela, não para a casa"], ["Amiga", "Livro, planta, item do hobby"]] },
  secoes: [
    { h2: "Como acertar", dicas: [["👂", "Lembre da conversa", "O que ela disse que precisava ou queria neste mês?"], ["🎁", "Vale-escolha", "Vale-presente não é falta de carinho: é liberdade."], ["✍️", "Bilhete à mão", "Uma frase específica vale mais que cartão pronto."], ["📦", "Prazo", "Compre até o fim de fevereiro para chegar com folga."]] },
    { h2: "No trabalho", texto: ["Se for dar lembrança à equipe, dê <strong>a mesma para todas</strong> e combine com uma ação que valha o ano inteiro: ouvir, reconhecer e pagar igual. Flor sozinha, sem isso, soa vazia."] }],
  faq: [["Dia da Mulher é feriado?", "Não é feriado nacional."], ["Quanto gastar com a equipe?", "O que couber para todas. Uma lembrança simples e igual funciona melhor que um item caro para poucas."], ["Flor ainda vale?", "Vale, se ela gosta. Uma planta em vaso dura mais."]] }),
A("2027-02-22", "ofertas", "dia-do-consumidor-como-aproveitar", "Dia do Consumidor: como aproveitar sem cair em desconto falso", "O que é o 15 de março, como conferir se o desconto é real, seus direitos na compra online e lista do que vale olhar.", {
  intro: ["Dia <strong>15 de março</strong> as lojas fazem uma espécie de “Black Friday do primeiro semestre”. Tem oferta boa e tem preço maquiado. A diferença você descobre anotando o preço antes."],
  resumo: ["📝 <strong>Anote o preço hoje</strong> do que você quer.", "🔄 <strong>7 dias</strong> para desistir da compra online.", "🎟️ <strong>Cupom</strong> costuma ter limite: ative cedo."],
  secoes: [
    { h2: "Como saber se o desconto é real", dicas: [["📸", "Print do preço", "Tire agora e compare no dia."], ["🔎", "Mesmo modelo", "Compare o código do produto, não só o nome."], ["🚚", "Some o frete", "O que vale é o total no carrinho."], ["⭐", "Leia as notas ruins", "Elas contam o defeito que se repete."], ["⏰", "Contador não é motivo", "Se você não precisava ontem, não precisa em 10 minutos."]] },
    { h2: "Seus direitos", texto: ["Pelo <strong>artigo 49 do Código de Defesa do Consumidor</strong>, quem compra pela internet pode desistir em até <strong>7 dias</strong> depois de receber, com o dinheiro de volta.", "Para defeito, o prazo para reclamar é de 30 dias em produto não durável e 90 dias em durável. Guarde a nota e as conversas."] },
    { h2: "O que vale olhar", texto: ["Itens que você já ia comprar: eletroportátil, cama e banho, fone, ferramenta. Deixe de lado o que entrou na lista só porque baixou."] }],
  faq: [["Quando é o Dia do Consumidor?", "15 de março. Em 2027, uma segunda-feira. Muitas lojas fazem ofertas a semana toda."], ["É melhor que a Black Friday?", "Depende do produto. Só dá para saber comparando com o preço anotado antes."], ["A loja pode cancelar minha compra?", "Oferta anunciada, em regra, deve ser cumprida. Se cancelarem sem motivo, reclame na loja, no Procon ou no consumidor.gov.br."]] }),
A("2027-02-26", "criancas", "pascoa-gastando-pouco", "Páscoa gastando pouco: ideias além do ovo caro", "Como economizar no chocolate, montar cesta em casa, fazer caça aos ovos e o que dar para quem não come doce.", {
  intro: ["A Páscoa de 2027 é cedo: <strong>28 de março</strong>. Antes de comprar o ovo, olhe o <strong>preço por 100 gramas</strong>. A barra do mesmo chocolate quase sempre sai bem mais barata."],
  resumo: ["⚖️ <strong>Compare por 100 g</strong>, não pelo tamanho da caixa.", "🧺 <strong>Cesta montada em casa</strong> rende mais.", "🐰 <strong>A brincadeira</strong> é o que a criança lembra."],
  secoes: [
    { h2: "Cesta feita em casa", dicas: [["🧺", "Base", "Cesta, caixa ou balde que vire brinquedo depois."], ["🍫", "Chocolate", "Bombons e barras pequenas no lugar de um ovo grande."], ["🧸", "Um item que fica", "Livro, massinha, jogo ou pelúcia."], ["🎀", "Acabamento", "Papel picado e um laço resolvem."]] },
    { h2: "Caça aos ovos", texto: ["Esconda de 10 a 15 itens e <strong>anote onde colocou</strong>. Para criança pequena, deixe à vista; para as maiores, use pistas escritas.", "Pegadas de coelho com farinha e um molde de papel custam quase nada e fazem sucesso."] },
    { h2: "Cuidados", texto: ["Ovo com brinquedo precisa ter indicação de idade: peça pequena não é para menores de 3 anos. Se tiver alergia na família, leia o rótulo, porque muitos chocolates avisam sobre leite, amendoim e castanhas.", "Tem cachorro ou gato em casa? <strong>Chocolate faz mal para eles.</strong> Guarde no alto."] }],
  faq: [["Quando é a Páscoa em 2027?", "Domingo, 28 de março. A Sexta-feira Santa é dia 26."], ["Quando comprar mais barato?", "Antes tem mais escolha. Depois do domingo costuma ter promoção, mas sobra pouco."], ["O que dar para quem não pode chocolate?", "Livro, jogo, fruta seca, biscoito feito em casa ou um passeio."]] }),
A("2027-04-05", "presentes", "presente-dia-das-maes", "Presente de Dia das Mães: ideias por tipo de mãe", "Como escolher presente para mãe prática, vaidosa, que cozinha ou que diz não precisar de nada, com prazo para chegar a tempo.", {
  intro: ["Em 2027 o Dia das Mães é <strong>9 de maio</strong>. E a frase “não precisa de nada, não” continua não valendo."],
  resumo: ["👀 <strong>Repare</strong> no que ela usa até acabar.", "🎯 <strong>Para ela</strong>, não para a casa, a não ser que ela peça.", "📦 <strong>Compre até 25 de abril</strong> para ter folga."],
  tabela: { titulo: "Ideias por tipo de mãe", cab: ["Ela é…", "Pense em"], linhas: [["Prática", "Algo que poupe tempo no dia a dia"], ["Vaidosa", "O perfume ou creme que ela já usa"], ["Da cozinha", "Um item melhor do que o que ela tem"], ["Das plantas", "Vaso, ferramenta de jardim, uma muda"], ["Cansada", "Massagem, travesseiro novo, um dia de folga"], ["“Não quero nada”", "Foto da família impressa e almoço pronto"]] },
  secoes: [
    { h2: "Como acertar", dicas: [["🧴", "Olhe o banheiro", "Repor o produto preferido é acerto garantido."], ["👗", "Tamanho", "Veja a etiqueta de uma roupa que ela usa muito."], ["👨‍👩‍👧‍👦", "Junte os irmãos", "Um presente bom vale mais que quatro lembrancinhas."], ["💌", "Escreva", "Conte uma lembrança de vocês. É a parte que ela guarda."]] },
    { h2: "Para sogra, avó e mãe de primeira viagem", texto: ["<strong>Sogra:</strong> fique no seguro, como item de casa bonito ou uma planta. <strong>Avó:</strong> foto dos netos e conforto. <strong>Mãe de bebê:</strong> o presente é para ela, não para o bebê. Comida pronta e uma soneca contam."] }],
  faq: [["Quando é o Dia das Mães em 2027?", "Domingo, 9 de maio. É sempre o segundo domingo de maio."], ["E se não servir?", "Compra pela internet pode ser devolvida em até 7 dias depois de receber. Se comprar muito antes, confira a troca do vendedor."], ["Dar eletrodoméstico pega mal?", "Só se ela não pediu. Se ela quer, é um ótimo presente."]] }),
A("2027-05-10", "presentes", "presente-dia-dos-namorados", "Presente de Dia dos Namorados: ideias para cada fase", "O que dar com um mês, um ano ou dez anos juntos, quanto gastar e como montar uma noite especial em casa.", {
  intro: ["O 12 de junho de 2027 cai em um <strong>sábado</strong>. Restaurante vai lotar, então reserve cedo ou capriche em casa."],
  resumo: ["🌱 <strong>Começo de namoro:</strong> simples e leve.", "💬 <strong>Muitos anos:</strong> experiência ou algo pedido.", "🤝 <strong>Combinem um valor</strong> e ninguém fica sem graça."],
  tabela: { titulo: "Ideias por fase", cab: ["Tempo juntos", "Ideia"], linhas: [["Poucas semanas", "Chocolate, livro, passeio"], ["Alguns meses", "Algo do hobby da pessoa"], ["Um ano ou mais", "Perfume preferido, foto impressa, viagem curta"], ["Casados", "O que ela ou ele vive adiando comprar"]] },
  secoes: [
    { h2: "Noite especial em casa", dicas: [["🕯️", "Luz baixa", "Vela ou luzinha muda o clima da sala."], ["🍝", "Um prato só", "Faça bem feito o que você já sabe fazer."], ["🎵", "Lista de músicas", "Com as que têm história para vocês."], ["📵", "Sem celular", "Duas horas. É o presente mais raro."]] },
    { h2: "O que evitar", texto: ["Roupa sem saber o tamanho, presente que é indireta (balança, por exemplo) e pedido surpresa em público, se a pessoa é tímida."] }],
  faq: [["Quando comprar?", "Até o fim de maio, se for pela internet. Na véspera, sobra pouca opção."], ["Quanto gastar?", "O que não pesa. Combinar um teto antes evita constrangimento."], ["E se eu esqueci?", "Vale-presente digital e um bilhete sincero, com um passeio já marcado."]] }),
A("2027-05-20", "dicas", "festa-junina-em-casa", "Festa junina em casa: lista completa e barata", "Comidas, decoração, brincadeiras e quantidade por pessoa para fazer arraial em casa gastando pouco.", {
  intro: ["Arraial bom é o que cada um leva um prato. Você cuida da <strong>decoração, da bebida quente e da música</strong>."],
  resumo: ["🌽 <strong>Divida os pratos</strong> por família.", "🚩 <strong>Bandeirinha</strong> dá para fazer com revista.", "🎣 <strong>Três brincadeiras</strong> bastam."],
  tabela: { titulo: "Quanto fazer por pessoa", cab: ["Item", "Conta aproximada"], linhas: [["Salgados e pratos quentes", "3 a 4 porções pequenas"], ["Doces", "3 a 4 pedaços"], ["Quentão ou chocolate quente", "2 copos pequenos"], ["Água e suco", "500 ml"]] },
  secoes: [
    { h2: "Decoração com pouco", dicas: [["🚩", "Bandeirinhas", "Papel de seda, revista ou tecido velho no barbante."], ["🧺", "Mesa", "Toalha xadrez, cesto e palha."], ["💡", "Luz", "Um cordão de luz faz metade do trabalho."], ["👒", "Fantasia", "Camisa xadrez, chapéu e lápis de olho para as sardas."]] },
    { h2: "Brincadeiras", texto: ["<strong>Pescaria:</strong> peixes de papel com clipe e vara com ímã. <strong>Argola:</strong> garrafas com um pouco de areia. <strong>Correio elegante:</strong> papel, caneta e alguém sem vergonha para entregar.", "Prêmio pequeno para todo mundo evita choro."] },
    { h2: "Segurança", texto: ["Fogueira só em lugar aberto e longe de fio e árvore. Fogos, nunca com criança. <strong>Soltar balão é crime ambiental</strong> no Brasil: fique com o balão de papel na decoração."] }],
  faq: [["Quando são as festas juninas?", "Santo Antônio é 13 de junho, São João é 24 e São Pedro, 29. Muita gente faz em julho também."], ["Quanto tempo antes organizar?", "Duas a três semanas: uma para convidar e dividir os pratos, outra para a decoração."], ["O que levar em festa junina?", "Pipoca, bolo de milho, amendoim ou refrigerante. Pergunte ao dono da festa para não repetir."]] }),
A("2027-05-28", "dicas", "como-deixar-a-casa-quente-no-inverno", "Como deixar a casa quente no inverno gastando pouco", "Truques para tampar o frio, cuidar da cama, usar aquecedor com segurança e segurar a conta de luz.", {
  intro: ["O inverno começa em <strong>21 de junho</strong>. Antes de pensar em aquecedor, tampe por onde o vento entra: é o mais barato e o que mais resolve."],
  resumo: ["🚪 <strong>Vede portas e janelas</strong> primeiro.", "🛏️ <strong>Camadas na cama</strong> esquentam mais que uma coberta grossa.", "🔌 <strong>Aquecedor</strong> nunca na extensão."],
  secoes: [
    { h2: "Do mais barato ao mais caro", dicas: [["☀️", "Sol de dia", "Abra a cortina de manhã e feche antes de escurecer."], ["🚪", "Rolo na porta", "Um pano enrolado já segura o vento."], ["🧦", "Pé quente", "Tapete ao lado da cama e meia seca."], ["🛏️", "Camadas", "Lençol, manta e edredom, do mais fino para o mais grosso."], ["🫖", "Bolsa térmica", "Esquente a cama antes de deitar. Não durma encostado nela."]] },
    { h2: "Aquecedor com segurança", texto: ["Ligue <strong>direto na tomada</strong>, longe de cortina, cama e roupa, e desligue antes de dormir. Aparelho a gás ou a álcool em lugar fechado é perigoso: a falta de ventilação pode intoxicar.", "Para ter ideia do gasto: um aquecedor de 1.500 W ligado 3 horas usa <strong>4,5 kWh</strong>. Multiplique pelo valor do kWh da sua conta."] },
    { h2: "Ar seco e mofo", texto: ["Mesmo no frio, abra a casa uns 15 minutos por dia. Diminui mofo e ajuda quem tem rinite. Lave cobertas guardadas antes de usar."] }],
  faq: [["Qual aquecedor gasta menos?", "O consumo depende da potência e do tempo ligado. Entre aparelhos da mesma potência, o gasto por hora é praticamente o mesmo."], ["Manta ou edredom?", "Manta é leve e seca rápido. Edredom esquenta mais. Os dois juntos funcionam melhor."], ["Quando comprar coberta?", "Em abril e maio tem mais opção. Em agosto costuma ter liquidação."]] }),
A("2027-06-14", "ferias", "ferias-de-julho-em-casa", "Férias de julho em casa: 15 ideias para as crianças", "Brincadeiras baratas para dias frios, dias de sol e dias de chuva, com rotina simples para quem trabalha em casa.", {
  intro: ["Criança em casa o dia todo e adulto trabalhando: dá certo com uma <strong>rotina leve</strong> e uma caixa de ideias pronta."],
  resumo: ["📅 <strong>Combine o dia</strong> de manhã, com desenho na parede.", "📦 <strong>Caixa surpresa:</strong> uma atividade nova por dia.", "📺 <strong>Tela com hora</strong> para começar e acabar."],
  tabela: { titulo: "15 ideias", cab: ["Dia de sol", "Dia frio", "Dia de chuva"], linhas: [["Piquenique no quintal", "Cabana de lençol", "Quebra-cabeça"], ["Pular corda", "Bolo feito junto", "Teatro com meia"], ["Bolha de sabão", "Jogo de tabuleiro", "Massinha caseira"], ["Caça ao tesouro", "Cinema com pipoca", "Pintura com esponja"], ["Bicicleta na praça", "Dança com as músicas dela", "Carta para um parente"]] },
  secoes: [
    { h2: "Rotina para quem trabalha em casa", dicas: [["🌅", "Manhã", "Energia alta: brincadeira de corpo."], ["🍽️", "Almoço", "Ela ajuda a pôr a mesa."], ["🎨", "Tarde", "Atividade parada, enquanto você faz o que exige atenção."], ["🌙", "Noite", "Um jogo ou uma história com você inteiro ali."]] },
    { h2: "Massinha caseira", texto: ["Misture 2 xícaras de farinha de trigo, 1 de sal, 1 de água e 1 colher de óleo. Junte corante de alimento e amasse. Guarde em pote fechado.", "Não é para comer: tem muito sal. Fique por perto com os pequenos e longe dos cachorros."] },
    { h2: "Tédio também serve", texto: ["Não precisa encher cada hora. É no “não tem nada para fazer” que sai a melhor brincadeira."] }],
  faq: [["Quando são as férias de julho em 2027?", "Muda por estado e por escola. Confira o calendário da sua."], ["Como diminuir a tela?", "Troque, não só tire: deixe a atividade pronta antes de desligar."], ["O que fazer com idades diferentes?", "Dê uma função ao mais velho: juiz, contador de história, chefe da cozinha."]] }),
A("2027-06-28", "presentes", "presente-dia-do-amigo", "Dia do Amigo: lembranças simples que fazem sucesso", "Ideias baratas para 20 de julho, para amigo de longe, do trabalho e de infância, e mensagens prontas.", {
  intro: ["Dia <strong>20 de julho</strong> ninguém espera presente. Por isso uma lembrança pequena faz tanto efeito."],
  resumo: ["💸 <strong>Barato mesmo:</strong> o gesto é o presente.", "📷 <strong>Foto antiga</strong> impressa nunca falha.", "📞 <strong>Longe?</strong> Ligue em vez de mandar figurinha."],
  secoes: [
    { h2: "Ideias por amigo", dicas: [["🏠", "De infância", "Foto de vocês com a data atrás."], ["💼", "Do trabalho", "Café, caneca ou o doce preferido."], ["✈️", "De longe", "Uma carta de verdade, pelo correio."], ["🎮", "Do jogo", "Um acessório ou uma noite marcada."], ["🐶", "Do pet", "Um mimo para o bicho dele."]] },
    { h2: "Mensagens para copiar", texto: ["“Obrigado por atender quando eu ligo fora de hora.”", "“A gente se vê pouco e se entende rápido. Feliz dia, amigo.”", "“Lista de quem eu chamaria para carregar um sofá: você.”"] }],
  faq: [["Quando é o Dia do Amigo?", "No Brasil, 20 de julho. Em 2027 cai em uma terça-feira."], ["Precisa dar presente?", "Não. Uma ligação ou um café já valem."], ["E em grupo?", "Façam um sorteio, como amigo secreto, com valor combinado."]] }),
A("2027-07-05", "presentes", "presente-dia-dos-avos", "Presente para avô e avó: ideias que eles usam mesmo", "Conforto, memória e segurança: o que dar no Dia dos Avós, 26 de julho, e o que costuma ficar na gaveta.", {
  intro: ["Avó guarda o presente bonito “para uma ocasião”. Dê o que <strong>entra na rotina</strong>, e entregue pessoalmente se puder."],
  resumo: ["🧦 <strong>Conforto</strong> ganha de enfeite.", "🖼️ <strong>Foto grande</strong>, com nome atrás.", "🔠 <strong>Letra e botão grandes</strong> em qualquer aparelho."],
  tabela: { titulo: "O que costuma dar certo", cab: ["Ideia", "Repare em"], linhas: [["Chinelo ou pantufa", "Sola que não escorrega"], ["Manta leve", "Fácil de lavar"], ["Porta-retrato", "Foto grande e nítida"], ["Copo térmico", "Tampa fácil de abrir"], ["Luz noturna com sensor", "Ajuda no caminho do banheiro"], ["Radinho ou relógio", "Números grandes"]] },
  secoes: [
    { h2: "Presente que não se compra", dicas: [["🎙️", "Grave as histórias", "Pergunte como eles se conheceram e deixe o celular gravando."], ["📖", "Caderno de receitas", "Escreva junto com ela, com as medidas “de olho”."], ["🔧", "Um conserto", "Aquela torneira ou lâmpada que está esperando."], ["📱", "Aula de celular", "Com paciência, e anotado em papel."]] },
    { h2: "Cuidado com a queda", texto: ["Tapete solto e chinelo gasto derrubam muita gente. Se for dar tapete, que seja <strong>antiderrapante</strong>. Uma luz no corredor é presente simples e que protege."] }],
  faq: [["Quando é o Dia dos Avós?", "26 de julho. Em 2027 é uma segunda-feira, então dá para comemorar no domingo, dia 25."], ["O que dar para quem já tem tudo?", "Visita marcada, foto da família e comida que eles gostam."], ["Celular é bom presente?", "Se alguém for ensinar e ajudar depois, sim. Configure letra grande antes de entregar."]] }),
A("2027-07-08", "presentes", "presente-dia-dos-pais", "Presente de Dia dos Pais: ideias por tipo de pai", "Para o pai da ferramenta, do churrasco, do esporte, da tecnologia e o que nunca pede nada.", {
  intro: ["Em 2027 o Dia dos Pais é <strong>8 de agosto</strong>. Fuja da terceira caneca de “melhor pai do mundo” e olhe o que ele usa até estragar."],
  resumo: ["🔧 <strong>Troque o velho:</strong> a carteira, a chave, o fone.", "🔥 <strong>Hobby</strong> é acerto fácil.", "📦 <strong>Compre até 25 de julho</strong>."],
  tabela: { titulo: "Ideias por tipo de pai", cab: ["Ele é…", "Pense em"], linhas: [["Do conserto", "Jogo de chaves, lanterna, caixa organizadora"], ["Do churrasco", "Faca boa, tábua, avental, cooler"], ["Do esporte", "Garrafa térmica, camisa do time, meia"], ["Da tecnologia", "Fone, carregador portátil, suporte"], ["Do carro", "Aspirador portátil, organizador de porta-malas"], ["“Não precisa”", "Repor o que ele usa todo dia"]] },
  secoes: [
    { h2: "Como descobrir sem perguntar", dicas: [["🧰", "Olhe a caixa dele", "O que está quebrado ou emprestado?"], ["🗣️", "Pergunte à mãe", "Ela sabe do que ele reclama."], ["📏", "Tamanho", "Veja a etiqueta da camisa e o número do sapato."], ["🤝", "Junte os irmãos", "Um presente bom no lugar de três meias."]] },
    { h2: "Feito pela criança", texto: ["Desenho emoldurado, vale-lavagem do carro ou café na cama. Escreva atrás a data e a idade: em dez anos, é o que ele vai mostrar."] }],
  faq: [["Quando é o Dia dos Pais em 2027?", "Domingo, 8 de agosto. É sempre o segundo domingo de agosto."], ["Presente até R$ 50 é possível?", "É. Ferramenta pequena, meia boa, garrafa e acessório de churrasco cabem nesse valor."], ["E padrasto ou avô que criou?", "O dia é de quem fez o papel. A mesma lista serve."]] }),
A("2027-08-25", "ofertas", "dia-do-cliente-descontos", "Dia do Cliente: vale a pena comprar em 15 de setembro?", "O que é a data, o que costuma ter desconto, o que esperar pela Black Friday e como não gastar por impulso.", {
  intro: ["Dia <strong>15 de setembro</strong> muita loja faz promoção. É menor que a Black Friday, mas tem uma vantagem: <strong>menos correria</strong>."],
  resumo: ["🛒 <strong>Bom para</strong> o que você precisa agora.", "⏳ <strong>Espere novembro</strong> para compra grande que não tem pressa.", "🎟️ <strong>Procure cupom</strong> no aplicativo."],
  tabela: { titulo: "Comprar agora ou esperar?", cab: ["Item", "Sugestão"], linhas: [["Quebrou e faz falta", "Compre agora, comparando preço"], ["Presente do Dia das Crianças", "Agora: em outubro fica disputado"], ["TV, celular, geladeira sem pressa", "Anote o preço e compare em novembro"], ["Roupa de inverno", "Fim de estação costuma baratear"]] },
  secoes: [
    { h2: "Regra dos 3 dias", texto: ["Viu, gostou, não estava na lista? Deixe no carrinho por <strong>três dias</strong>. Se ainda fizer sentido, compre. Muita loja até manda cupom para quem largou o carrinho."] },
    { h2: "Antes de fechar", dicas: [["💳", "Total", "Produto, frete e juros da parcela."], ["⭐", "Vendedor", "Nota e número de vendas."], ["📦", "Prazo", "Olhe a data de chegada, não a de envio."], ["↩️", "Desistência", "Compra online: 7 dias para devolver."]] }],
  faq: [["Dia do Cliente e Dia do Consumidor são a mesma coisa?", "Não. O do Consumidor é 15 de março e o do Cliente, 15 de setembro."], ["Todas as lojas participam?", "Não. Cada uma decide se faz promoção."], ["Os descontos são bons?", "Varia muito. Só o preço anotado antes responde."]] }),
A("2027-09-08", "criancas", "presente-dia-das-criancas", "Presente de Dia das Crianças por idade: guia rápido", "O que dar para cada idade, de 1 a 12 anos, como conferir a segurança do brinquedo e quanto gastar.", {
  intro: ["O 12 de outubro de 2027 cai em uma <strong>terça-feira</strong>. O melhor brinquedo é o que ela usa <strong>de muitos jeitos</strong>, não o que faz barulho sozinho."],
  resumo: ["🔢 <strong>Idade da caixa</strong> é segurança, não inteligência.", "🏷️ <strong>Selo do Inmetro</strong> sempre.", "🎁 <strong>Um bom</strong> vale mais que cinco pequenos."],
  tabela: { titulo: "Ideias por idade", cab: ["Idade", "Costuma agradar"], linhas: [["1 a 2 anos", "Encaixe, empurrar e puxar, livro de pano"], ["3 a 4 anos", "Massinha, blocos grandes, faz de conta"], ["5 a 6 anos", "Bola, quebra-cabeça, fantasia, patinete"], ["7 a 9 anos", "Jogo de tabuleiro, blocos menores, kit de arte"], ["10 a 12 anos", "Esporte, jogo de estratégia, fone, livro de série"]] },
  secoes: [
    { h2: "Segurança em 1 minuto", dicas: [["🧩", "Peça pequena", "Não é para menores de 3 anos."], ["🔋", "Pilha botão", "Compartimento com parafuso. Engolir é emergência: hospital na hora."], ["🧵", "Cordão longo", "Evite para os pequenos."], ["⛑️", "Rodas", "Patinete e patins pedem capacete junto."]] },
    { h2: "E se ela pedir algo caro?", texto: ["Explique o valor com sinceridade e ofereça escolha: <strong>um item da lista</strong> agora ou juntar para o Natal. Criança entende combinado melhor que desculpa."] },
    { h2: "Presente sem gastar", texto: ["Um dia em que ela decide o cardápio, o passeio e o filme. Faça um “vale” desenhado e cumpra."] }],
  faq: [["Quando comprar?", "Até o fim de setembro, para fugir do esgotado e do atraso."], ["Dia das Crianças é feriado?", "12 de outubro é feriado nacional por causa de Nossa Senhora Aparecida."], ["Presente para filho dos outros?", "Livro, jogo ou material de arte. Pergunte a idade e evite o que faz barulho: os pais agradecem."]] }),
A("2027-09-20", "presentes", "presente-dia-dos-professores", "Presente para professor: ideias que não viram enfeite", "Lembranças úteis e baratas para 15 de outubro, presente coletivo da turma e o que evitar.", {
  intro: ["Professor já tem caneca. O que falta é <strong>material bom e reconhecimento</strong>. Em 2027, o 15 de outubro é uma sexta-feira."],
  resumo: ["✍️ <strong>Bilhete da criança</strong> vem primeiro.", "👥 <strong>Juntar a turma</strong> rende presente melhor.", "☕ <strong>Consumível</strong> não ocupa espaço."],
  secoes: [
    { h2: "Ideias que ele usa", dicas: [["🖊️", "Canetas boas", "Vermelha, azul e marca-texto acabam rápido."], ["🍶", "Garrafa térmica", "Quem fala o dia todo precisa de água."], ["👜", "Bolsa resistente", "Que caiba prova e notebook."], ["📓", "Planner", "Do ano seguinte, já em outubro."], ["🍯", "Mimo para a voz", "Chá e mel, com cartão."]] },
    { h2: "Presente da turma", texto: ["Combine um valor pequeno e <strong>opcional</strong>, sem lista de quem não deu. Junte uma folha com uma frase de cada aluno: costuma ser a parte guardada.", "Lembre também do auxiliar, da merendeira e do porteiro."] },
    { h2: "O que evitar", texto: ["Presente muito caro de uma família só pode constranger, e algumas escolas têm regra sobre isso. Perfume e roupa são pessoais demais."] }],
  faq: [["Quando é o Dia dos Professores?", "15 de outubro."], ["Tem aula?", "Muitas escolas emendam ou não têm aula. Confirme e entregue antes, se precisar."], ["Quanto gastar?", "Pouco. O bilhete feito pela criança vale mais que o preço."]] }),
A("2027-10-01", "criancas", "halloween-em-casa", "Halloween em casa: decoração e fantasia sem gastar muito", "Ideias com o que você já tem, brincadeiras, lanches assustadores e segurança na hora de pedir doces.", {
  intro: ["O 31 de outubro de 2027 é um <strong>domingo</strong>. Dá para fazer uma festa em casa com lençol velho, papel preto e lanterna."],
  resumo: ["👻 <strong>Lençol, papel e luz</strong> fazem o cenário.", "🍪 <strong>Lanche comum</strong> com nome assustador.", "🔦 <strong>Fantasia clara</strong> ou com faixa refletiva na rua."],
  secoes: [
    { h2: "Decoração em uma tarde", dicas: [["🕸️", "Teia", "Lã branca esticada na porta."], ["🦇", "Morcegos", "Papel preto dobrado e colado na parede."], ["👻", "Fantasmas", "Pano branco amarrado em uma bola de papel."], ["🎃", "Abóbora", "Desenhe com caneta em vez de cortar: dura mais e não machuca."]] },
    { h2: "Fantasia rápida", texto: ["<strong>Múmia:</strong> tiras de lençol velho sobre roupa branca. <strong>Gato:</strong> roupa preta, orelhas e bigode de lápis. <strong>Fantasma:</strong> lençol, com furo grande para ver e respirar.", "Maquiagem só a própria para pele infantil, testada antes no braço."] },
    { h2: "Na rua ou no prédio", texto: ["Combine com os vizinhos quem participa, vá com um adulto e olhe os doces antes de a criança comer. Vela, só de LED."] }],
  faq: [["Que lanche fazer?", "Salsicha enrolada em massa vira múmia, gelatina vira gosma e uva sem pele vira olho. Corte a uva para os pequenos."], ["Quando comprar fantasia?", "Até meados de outubro."], ["31 de outubro também é Dia do Saci?", "Sim, a data é comemorada no Brasil. Dá para misturar os dois na festa."]] }),
A("2027-10-20", "ofertas", "black-friday-como-se-preparar", "Black Friday 2027: como se preparar um mês antes", "Lista, teto de gasto, preço anotado, cupom e golpes comuns: o que fazer em cada semana até 26 de novembro.", {
  intro: ["A Black Friday de 2027 é em <strong>26 de novembro</strong>. Quem economiza de verdade começa agora, com papel e caneta."],
  resumo: ["📝 <strong>Lista e teto</strong> antes de ver oferta.", "📸 <strong>Preço de hoje</strong> guardado em print.", "🔒 <strong>Pagamento</strong> só dentro do site da loja."],
  tabela: { titulo: "Semana a semana", cab: ["Quando", "O que fazer"], linhas: [["Fim de outubro", "Escrever a lista e o valor máximo de cada item"], ["1ª semana de novembro", "Salvar o preço atual de tudo"], ["11/11", "Comparar: algumas ofertas já aparecem aqui"], ["Semana da Black Friday", "Ativar cupons e conferir endereço e cartão"], ["26/11", "Comprar só o que está na lista"], ["29/11", "Cyber Monday: última olhada no que faltou"]] },
  secoes: [
    { h2: "Golpes mais comuns", dicas: [["🔗", "Site clonado", "Digite o endereço você mesmo. Não entre por link de mensagem."], ["💸", "Pix com desconto por fora", "Vendedor que pede para sair da plataforma: desista."], ["📱", "Central falsa", "Banco não liga pedindo senha nem transferência."], ["📦", "Taxa de entrega", "Mensagem cobrando para liberar pacote é golpe comum. Confira no aplicativo da loja."]] },
    { h2: "Metade do dobro", texto: ["O truque é subir o preço em outubro e “baixar” em novembro. O seu <strong>print</strong> desmonta isso em segundos. Compare sempre o mesmo modelo, com frete."] },
    { h2: "Já pense no Natal", texto: ["Se os presentes estiverem na lista, você resolve dezembro em novembro, com mais prazo de entrega e menos fila."] }],
  faq: [["Quando é a Black Friday 2027?", "Sexta-feira, 26 de novembro. A Cyber Monday é na segunda, dia 29."], ["Posso devolver?", "Compra online pode ser devolvida em até 7 dias depois do recebimento, mesmo em promoção."], ["11.11 ou Black Friday?", "Varia por produto. Se em 11/11 o preço bateu o seu teto, compre e tire da lista."]] })
];
