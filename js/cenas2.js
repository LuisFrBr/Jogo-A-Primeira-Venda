/* Cenas depois da cozinha. Carregue DEPOIS de cenas.js.

   Mapa dos caminhos:
     cena1 (cozinha) -> cena2 (mercadinho) -> escolha (onde vender?)
       Caminho ESCOLA: a1_intervalo -> a2_corredor -> a3_rick -> a4_feira -> final_escola
       Caminho BAIRRO: b1_praca -> b2_marta -> b3_seuze -> b4_quarto -> b5_festa -> final_bairro

   Cada escolha pode ter:
     saldo    - quanto o dinheiro muda (se o jogador voltar a uma cena, vale só a última escolha dela)
     vai      - id da cena seguinte (avançar, voltar ou trocar de caminho)
     gameover - { titulo, mensagem }: a partida acaba e o jogador recomeça do início
   Sem "vai" e sem "gameover", o jogo segue para a cena indicada em "proxima". */

const N = (texto, o) => ({ quem: 'Eduardo', estilo: 'narracao', texto, ...o }); /* narração do Eduardo */
const E = (texto, o) => ({ quem: 'Eduardo', texto, ...o });                      /* fala do Eduardo */
const F = (quem, texto, o) => ({ quem, texto, ...o });                           /* fala de outro personagem */
const A = (texto, o) => ({ estilo: 'acao', texto, ...o });                       /* ação ou transição */

Object.assign(CENAS, {

  /* ================= INTRODUÇÃO ================= */

  cena2: { proxima: 'escolha', passos: [
    N('Sábado de manhã. Lista na mão, potinho debaixo do braço e o coração batendo mais rápido do que deveria.', { fundo: 'bg_mercadinho', esq: 'eduardo_nervoso', dir: null }),
    N('O plano é simples: leite condensado, chocolate e manteiga. O difícil é fazer isso sem gastar tudo o que eu tenho.'),
    A('(Eduardo entra. Seu Zé levanta os olhos do jornal.)', { dir: 'seuze_serio', dirClasse: 'atras-balcao' }),
    F('Seu Zé', 'Eduardo? O filho da Cláudia? Vai levar o mercado inteiro hoje?'),
    E('Bom dia, Seu Zé. É que... eu vou fazer brigadeiro pra vender.'),
    F('Seu Zé', '(cruzando os braços) Vender. Hum. E você já fez a conta de quanto vai gastar e de quanto vai ganhar?'),
    N('Não tinha feito. Mas resolvi fingir que sim.'),
    E('Mais ou menos...'),
    F('Seu Zé', 'Mais ou menos não paga conta, garoto. Me dá essa lista.'),
    A('(Seu Zé lê, coça o bigode e soma tudo na calculadora.)'),
    F('Seu Zé', 'Dá R$ 90 certinho. E agora, como vai ser?'),
    { escolhas: [
      { texto: 'Contar o plano pro Seu Zé e pedir um desconto.', saldo: 250, resultado: [
        A('Seu Zé fica em silêncio e olha para a foto antiga do bairro na parede.', { dir: 'seuze_surpreso' }),
        F('Seu Zé', 'Sua avó me vendia brigadeiro quando eu era moleque. O melhor da rua.', { dir: 'seuze_sorrindo' }),
        A('Ele dá um desconto, coloca um granulado de brinde e ainda compra a primeira caixinha.'),
        N('Eu entrei pra comprar e saí com um cliente.', { esq: 'eduardo_animado' }) ] },
      { texto: 'Pagar o preço normal e levar só o necessário.', saldo: 100, resultado: [
        F('Seu Zé', 'Bom comércio, garoto.'),
        A('Eduardo leva o que precisa e faz as primeiras caixinhas para os vizinhos.'),
        N('Nada demais, mas tudo certo.') ] },
      { texto: 'Levar o triplo e pagar depois, no fiado.',
        gameover: { titulo: 'Afogado em dívidas', mensagem: 'O Eduardo levou ingredientes demais, metade estragou na geladeira e o fiado virou uma dívida que ele não conseguiu pagar. A mãe descobriu e o negócio acabou antes de começar.' },
        resultado: [
          F('Seu Zé', 'Tem certeza? O que sobra, estraga.'),
          A('Eduardo, empolgado, leva o triplo. Em casa, metade dos ingredientes estraga antes de ele usar.', { esq: 'eduardo_nervoso' }),
          N('E o fiado... o fiado não estragou. Continuou lá, esperando pagamento.', { esq: 'eduardo_triste' }) ] },
    ] },
  ] },

  /* A pergunta que divide a história em dois caminhos */
  escolha: { passos: [
    N('Domingo à noite. Panelas lavadas, caixinhas prontas e uma dúvida que não me deixava dormir.', { fundo: 'bg_quarto', esq: 'eduardo_determinado', dir: null }),
    N('Onde é que eu começo a vender?'),
    N('Na escola tem fila no intervalo e todo mundo com fome. No bairro tem a praça, os vizinhos... e gente que conhecia a vovó.'),
    { escolhas: [
      { texto: 'Na escola, no intervalo. Lá tem muita gente com fome.', vai: 'a1_intervalo', resultado: [
        N('Decidido: segunda-feira o brigadeiro vai pra escola.', { esq: 'eduardo_animado' }) ] },
      { texto: 'No bairro, começando pela praça no sábado.', vai: 'b1_praca', resultado: [
        N('Decidido: o bairro conhecia a vovó. Agora vai conhecer o neto.', { esq: 'eduardo_animado' }) ] },
    ] },
  ] },

  /* ================= CAMINHO ESCOLA ================= */

  a1_intervalo: { passos: [
    N('Segunda-feira. Na mochila: doze caixinhas de brigadeiro, um coração disparado e nenhuma ideia de como começar.', { fundo: 'bg_patio', esq: 'eduardo_nervoso', dir: null }),
    A('(Ao longe, a coordenadora Sílvia atravessa o pátio com a prancheta.)', { dir: 'silvia_seria' }),
    E('Se eu abrir a mochila aqui, ou vendo tudo... ou sou parado.'),
    N('O intervalo estava no auge. Todo mundo com fome. Eu tinha o produto. Faltava decidir como entrar nessa.'),
    { escolhas: [
      { texto: 'Falar com a coordenadora Sílvia e pedir autorização.', saldo: 800, vai: 'a2_corredor', resultado: [
        F('Sílvia', 'Eduardo? Você nunca vem aqui por vontade própria. O que aconteceu?', { fundo: 'bg_coordenacao' }),
        E('Quero vender brigadeiro no intervalo. Mas só se a senhora deixar.'),
        F('Sílvia', 'Muita gente chega aqui pedindo desculpa. Poucos chegam pedindo licença.', { dir: 'silvia_sorrindo' }),
        A('Ela autoriza a venda perto da cantina. No intervalo, forma-se uma fila e tudo acaba em vinte minutos.'),
        N('Pedi autorização e ainda ganhei uma cliente fiel.', { esq: 'eduardo_animado' }) ] },
      { texto: 'Deixar a escola de lado e vender na praça no sábado.', saldo: 100, vai: 'b1_praca', resultado: [
        N('Escola tem regra demais. Vendi duas caixinhas pros amigos e guardei o resto pro sábado.', { dir: null }),
        N('Se a escola não é o lugar, a praça vai ser.') ] },
      { texto: 'Vender escondido atrás do bloco das salas.',
        gameover: { titulo: 'Pego no flagra', mensagem: 'A coordenação encontrou a venda escondida, recolheu as caixinhas e chamou a mãe do Eduardo. Ele ficou proibido de vender qualquer coisa na escola.' },
        resultado: [
          N('Se eu pedir, ela pode dizer não. Melhor não perguntar.', { dir: null }),
          A('Ele vende duas caixinhas rápidas, até uma sombra aparecer.'),
          F('Sílvia', 'Eduardo. Mochila. Agora.', { dir: 'silvia_seria' }),
          E('Eu... posso explicar.', { esq: 'eduardo_envergonhado' }),
          F('Sílvia', 'Venda escondida não pode. Vou ligar pra sua mãe.') ] },
    ] },
  ] },

  a2_corredor: { passos: [
    N('No corredor, entre uma aula e outra, alguém me puxou pela manga da camiseta.', { fundo: 'bg_corredor', esq: 'eduardo_nervoso', dir: 'julia_curiosa' }),
    F('Júlia', 'Você é o Eduardo, do brigadeiro, né? Eu vi você no intervalo.'),
    E('Eu... tentei vender. Mais ou menos.'),
    F('Júlia', '(abrindo o caderno) Eu desenho. E olha o que eu anotei: a sua caixinha parece de remédio.'),
    N('Passei a noite fazendo brigadeiro. Ninguém tinha me avisado que a caixinha era o problema.'),
    F('Júlia', 'O brigadeiro é bom, mas ninguém sabe que é seu. Eu faço uma etiqueta e te ajudo a divulgar nos stories. Só quero meu nome na etiqueta e um brigadeiro por semana.', { dir: 'julia_animada' }),
    N('Eu nunca pedi ajuda pra ninguém. Pedir sempre me pareceu um jeito de perder.'),
    F('Júlia', 'Então, como vai ser?'),
    { escolhas: [
      { texto: 'Aceitar a ajuda da Júlia.', saldo: 800, vai: 'a3_rick', resultado: [
        F('Júlia', 'Combinado! Amanhã você vai ficar surpreso.'),
        A('Naquela noite ela desenha uma etiqueta com uma panelinha sorridente e posta nos stories. No dia seguinte, o celular do Eduardo não para de vibrar.'),
        N('Entrei no corredor com uma caixinha sem nome e saí com uma aliada criativa.', { esq: 'eduardo_animado' }) ] },
      { texto: 'Recusar e divulgar sozinho no grupo da família.', saldo: 300, vai: 'b2_marta', resultado: [
        F('Júlia', 'Tudo bem. Se mudar de ideia, a oferta fica de pé.'),
        A('Eduardo manda mensagem no grupo da família. Quem responde primeiro é a vizinha, Dona Marta, com um pedido enorme.'),
        N('Da escola pro bairro em uma mensagem. Ok, vamos nessa.') ] },
      { texto: 'Não divulgar e tentar o intervalo de novo amanhã.', saldo: 0, vai: 'a1_intervalo', resultado: [
        A('Júlia dá de ombros: "Quem sabe numa outra hora."', { dir: null }),
        N('Sem divulgação, ninguém lembrou de mim. Amanhã eu tento o intervalo de novo, do zero.', { esq: 'eduardo_envergonhado' }) ] },
    ] },
  ] },

  a3_rick: { passos: [
    N('Terça-feira. No pátio, uma fila que não era minha: um garoto do terceiro ano vendia trufa, e vendia bem.', { fundo: 'bg_patio', esq: 'eduardo_nervoso', dir: 'rick_desafiador' }),
    F('Rick', 'Então você é o menino do brigadeiro. Rick. A minha trufa é R$ 3 e o seu brigadeiro é R$ 4.'),
    E('O meu é feito com receita da família.', { esq: 'eduardo_determinado' }),
    F('Rick', '(rindo) E o meu é feito com vontade de ir pra Florianópolis com o time de futsal. Cada um tem seus motivos, né?', { dir: 'rick_rindo' }),
    N('Ele também estava juntando dinheiro pra alguma coisa.'),
    F('Rick', 'A fila é grande, mas não dá pra todo mundo. Como vai ser?', { dir: 'rick_desafiador' }),
    { escolhas: [
      { texto: 'Propor uma parceria: um combo de brigadeiro com trufa.', saldo: 900, vai: 'a4_feira', resultado: [
        F('Rick', 'Você é o primeiro que me propõe isso em vez de brigar.', { dir: 'rick_surpreso' }),
        A('Eles criam um combo: um brigadeiro e uma trufa por R$ 6. A fila dobra.', { dir: 'rick_rindo' }),
        N('Meu concorrente virou meu parceiro de combo.', { esq: 'eduardo_animado' }) ] },
      { texto: 'Deixar a escola pro Rick e levar o brigadeiro pra praça.', saldo: 200, vai: 'b1_praca', resultado: [
        F('Rick', 'Sem ressentimento, hein? Boa sorte lá fora.'),
        N('O pátio é dele. A praça pode ser minha.') ] },
      { texto: 'Provocar o Rick nas redes sociais.',
        gameover: { titulo: 'Briga no pátio', mensagem: 'A indireta virou discussão, a discussão chegou à coordenação e as vendas de doces foram proibidas para todo mundo. Sem clientes, o sonho do PS5 parou ali.' },
        resultado: [
          A('Eduardo posta uma indireta. Rick vê, e a discussão chega ao pátio.', { dir: 'rick_surpreso' }),
          A('A coordenadora Sílvia aparece no meio da confusão.', { dir: 'silvia_seria' }),
          F('Sílvia', 'Chega. A partir de hoje, ninguém vende mais nada nesta escola.'),
          N('Briga de pátio não vende brigadeiro.', { esq: 'eduardo_triste' }) ] },
    ] },
  ] },

  a4_feira: { passos: [
    N('Sábado de feira. A quadra virou um mar de barracas, bandeirinhas e gente com fome.', { fundo: 'bg_feira', esq: 'eduardo_determinado', dir: 'silvia_sorrindo' }),
    F('Sílvia', 'Eduardo, a sua barraca fica na entrada. Foi sorteio, então não me agradeça.'),
    N('Era o dia. Tudo o que eu aprendi, numa barraca só.'),
    E('Se eu investir um pouco na barraca, posso atrair muito mais gente...'),
    N('Ou posso gastar demais e perder tudo. Hora de escolher.'),
    { escolhas: [
      { texto: 'Investir R$ 100 numa barraca decorada com a receita da vovó.', saldo: 1400, vai: 'final_escola', resultado: [
        A('Toalha, bandeirinhas, um cartaz com a receita da vovó Lúcia e brigadeiro de colher para experimentar. A fila vira o corredor.', { dir: null, esq: 'eduardo_animado' }),
        N('O investimento voltou dez vezes.') ] },
      { texto: 'Montar uma barraca simples e voltar pro corredor pra divulgar com a Júlia.', saldo: 900, vai: 'a2_corredor', resultado: [
        A('Uma mesa, uma toalha e as caixinhas. A barraca passa despercebida entre as outras.', { dir: null }),
        N('Faltou gente. Preciso de divulgação antes da próxima feira.') ] },
      { texto: 'Gastar todo o dinheiro do PS5 numa barraca gigante.',
        gameover: { titulo: 'Tudo numa aposta só', mensagem: 'O Eduardo gastou o potinho inteiro numa barraca enorme. Choveu, a quadra esvaziou e ele voltou para casa sem dinheiro e com cem caixinhas de brigadeiro.' },
        resultado: [
          A('Tenda, luzes, balões e uma placa luminosa. O potinho fica vazio.', { dir: null, esq: 'eduardo_nervoso' }),
          A('No meio da tarde, uma chuva forte. A quadra esvazia em minutos.'),
          N('Apostei tudo numa tarde só. E a tarde não colaborou.', { esq: 'eduardo_triste' }) ] },
    ] },
  ] },

  final_escola: { final: true, passos: [
    A('Fim da feira. As últimas caixinhas acabam e a Júlia, o Rick e a Sílvia passam na barraca para se despedir.', { fundo: 'bg_feira', esq: 'eduardo_feliz', dir: 'silvia_sorrindo' }),
    F('Sílvia', 'Ano que vem, essa barraca fica na entrada de novo. E dessa vez não foi sorteio.'),
    N('Domingo à noite, virei o potinho na mesa. Hora de contar.', { fundo: 'bg_sala', dir: null }),
    { decidirFinal: true },
  ] },

  /* ================= CAMINHO BAIRRO ================= */

  b1_praca: { passos: [
    N('Sábado, meio-dia. Trinta e oito graus na praça. O sol derretia até a sombra.', { fundo: 'bg_praca', esq: 'eduardo_animado', dir: null }),
    N('Eu tinha vinte caixinhas na mochila e um inimigo que nenhuma receita da vovó previa: o calor.'),
    A('(Eduardo abre uma caixinha. O brigadeiro está mole, quase escorrendo.)', { esq: 'eduardo_nervoso' }),
    F('Cliente (voz)', 'Moço, o brigadeiro tá meio molinho. É assim mesmo?'),
    N('Hora de decidir antes que o último brigadeiro virasse brigadeiro de colher.'),
    { escolhas: [
      { texto: 'Pedir gelo na banca de picolé e montar uma caixa térmica.', saldo: 700, vai: 'b2_marta', resultado: [
        F('Moço do picolé (voz)', 'Gelo? Pra molhar brigadeiro?'),
        E('Pra salvar ele!', { esq: 'eduardo_determinado' }),
        A('Ele monta uma caixa de isopor com gelo e os brigadeiros voltam a ficar firmes.'),
        F('Cliente (voz)', 'Brigadeiro geladinho, nesse calor? Me vê três!'),
        N('O brigadeiro gelado virou meu diferencial. E uma senhora de avental anotou meu telefone.', { esq: 'eduardo_animado' }) ] },
      { texto: 'Desistir da praça e tentar vender na escola na segunda.', saldo: 0, vai: 'a1_intervalo', resultado: [
        A('Eduardo guarda as caixinhas na geladeira.'),
        N('Na escola tem sombra e ventilador. Segunda-feira eu tento lá.') ] },
      { texto: 'Vender mole mesmo, do jeito que está.',
        gameover: { titulo: 'Brigadeiro derretido', mensagem: 'Os clientes compraram brigadeiro derretido, sujaram a roupa e reclamaram para a praça inteira. Ninguém mais quis comprar do Eduardo.' },
        resultado: [
          A('Alguns clientes compram, mas o brigadeiro escorre pelas mãos e mancha as roupas.'),
          F('Cliente (voz)', 'Olha a minha camisa! Nunca mais compro de você!'),
          N('Em uma tarde, virei o menino do brigadeiro que mancha.', { esq: 'eduardo_triste' }) ] },
    ] },
  ] },

  b2_marta: { passos: [
    N('Quinta-feira à noite. A Dona Marta, nossa vizinha, me chamou na varanda com um sorriso e um pedido enorme.', { fundo: 'bg_varanda_marta', esq: 'eduardo_nervoso', dir: 'dona_marta_sorrindo' }),
    F('Dona Marta', 'Eduardo, minha neta faz quinze anos no sábado e eu preciso de cem brigadeiros. Você consegue?'),
    N('Cem. Eu nunca tinha feito mais de vinte.'),
    F('Dona Marta', 'Pago bem, mas tem que estar pronto até sábado de manhã. Combinado?', { dir: 'dona_marta_preocupada' }),
    N('Era a maior oportunidade até agora. E a maior chance de dar errado.'),
    { escolhas: [
      { texto: 'Aceitar e pedir ajuda à minha mãe.', saldo: 1000, vai: 'b3_seuze', resultado: [
        F('Cláudia', 'Cem brigadeiros? Então vamos dividir as panelas.', { fundo: 'bg_cozinha', esq: 'claudia_rindo', esqClasse: 'atras-mesa', dir: 'eduardo_nervoso' }),
        A('Os dois enrolam brigadeiro a noite toda, e ela conta como a vovó fazia. A entrega é perfeita.'),
        N('Eu achava que pedir ajuda era perder. Descobri que era ganhar tempo, e uma noite inesquecível.', { dir: 'eduardo_animado' }) ] },
      { texto: 'Aceitar e fazer tudo sozinho, virando a noite.', saldo: 700, vai: 'b4_quarto', resultado: [
        A('Eduardo faz tudo sozinho na cozinha, dorme na aula na sexta e entrega com atraso.', { fundo: 'bg_cozinha', esq: null, dir: 'eduardo_cansado' }),
        N('Entreguei. Mas fiquei tão cansado que a semana seguinte desandou.') ] },
      { texto: 'Aceitar e fazer tudo às pressas, sem conferir nada.',
        gameover: { titulo: 'Festa estragada', mensagem: 'Os brigadeiros feitos às pressas queimaram e chegaram duros na festa. A Dona Marta ficou chateada, contou para a vizinhança e as encomendas acabaram.' },
        resultado: [
          A('Fogo alto, panela sem mexer e cem bolinhas enroladas correndo.', { fundo: 'bg_cozinha', esq: null, dir: 'eduardo_nervoso' }),
          A('No sábado, os brigadeiros chegam duros como pedra.'),
          F('Dona Marta', 'Ah, Eduardo... justo na festa da minha neta.', { fundo: 'bg_varanda_marta', esq: 'eduardo_triste', esqClasse: '', dir: 'dona_marta_preocupada' }) ] },
    ] },
  ] },

  b3_seuze: { passos: [
    N('Segunda-feira. Voltei ao mercadinho com a lista de sempre e uma surpresa na prateleira.', { fundo: 'bg_mercadinho', esq: 'eduardo_nervoso', dir: 'seuze_serio', dirClasse: 'atras-balcao' }),
    F('Seu Zé', 'O leite condensado subiu, garoto. Quarenta por cento. Não fui eu, foi o fornecedor.'),
    E('Quarenta?! Assim meu lucro some.'),
    F('Seu Zé', 'Comerciante de verdade não chora: faz conta. O que você vai fazer?'),
    { escolhas: [
      { texto: 'Negociar uma compra grande com desconto.', saldo: 400, vai: 'b4_quarto', resultado: [
        F('Seu Zé', 'Comprando a caixa fechada, eu faço um preço melhor.', { dir: 'seuze_sorrindo' }),
        N('Dividi o custo, mantive o preço e ainda ganhei um fornecedor de confiança.', { esq: 'eduardo_animado' }) ] },
      { texto: 'Subir o preço e testar de novo na praça.', saldo: 100, vai: 'b1_praca', resultado: [
        F('Seu Zé', 'Pode ser. Mas vê se o cliente aceita antes de comemorar.'),
        N('Novo preço, velha praça. Vamos ver se cola.') ] },
      { texto: 'Levar o brigadeiro pra feira da escola, onde a venda é maior.', saldo: 0, vai: 'a4_feira', resultado: [
        F('Seu Zé', 'A feira da escola? Boa ideia. Leva umas caixinhas da minha parte também.', { dir: 'seuze_sorrindo' }),
        N('Se o custo subiu, eu preciso vender mais. E a feira é o lugar.') ] },
    ] },
  ] },

  b4_quarto: { passos: [
    N('Semana difícil. As vendas caíram e eu fiquei olhando o potinho como quem olha uma conta que não fecha.', { fundo: 'bg_quarto', esq: 'eduardo_cansado', dir: null }),
    A('(O celular vibra. É o Thiago, em chamada de vídeo.)', { dir: 'thiago_animado' }),
    F('Thiago', 'E aí, parceiro! Cadê aquele sorriso de quem vai jogar GTA comigo?'),
    E('Thiago... eu acho que não vai dar. Não sei se vale a pena continuar.'),
    F('Thiago', 'Cara, eu nem ligo do PS5. Eu só quero jogar com você. Mas se desistir agora, você vai se arrepender depois.', { dir: 'thiago_preocupado' }),
    A('(Cláudia aparece na porta com uma xícara de chocolate quente.)', { dir: 'claudia_emocionada' }),
    F('Cláudia', 'Não vou dizer o que fazer. Só que você já provou que sabe vender, Edu.'),
    E('Tá bom... então o que eu faço?', { esq: 'eduardo_determinado' }),
    { escolhas: [
      { texto: 'Conversar com os clientes fiéis e preparar a festa do bairro.', saldo: 600, vai: 'b5_festa', resultado: [
        A('Eduardo pergunta o que os clientes mais gostam. Eles dizem que voltam pelo sabor e pelo carinho.', { dir: null, esq: 'eduardo_animado' }),
        N('Escutar o cliente custa zero e rende muito. E a festa do bairro está chegando.') ] },
      { texto: 'Descansar e voltar às encomendas da vizinhança.', saldo: 100, vai: 'b2_marta', resultado: [
        A('Eduardo dorme o fim de semana inteiro. Na quinta, a Dona Marta chama de novo.', { dir: null }),
        N('Descansado, eu tento de novo, com mais calma.') ] },
      { texto: 'Desistir de tudo.',
        gameover: { titulo: 'Desistência', mensagem: 'O Eduardo guardou as panelas, apagou o anúncio e desistiu. O potinho ficou parado na estante, e a promessa com o Thiago também.' },
        resultado: [
          E('Chega. Eu não nasci pra isso.', { esq: 'eduardo_triste' }),
          F('Thiago', 'Tem certeza, cara?', { dir: 'thiago_preocupado' }),
          N('Eu tinha. Pelo menos naquela noite.') ] },
    ] },
  ] },

  b5_festa: { passos: [
    N('Sábado, fim de tarde. A praça virou festa do bairro, com luzes nas árvores e barracas na calçada.', { fundo: 'bg_praca', esq: 'eduardo_determinado', dir: 'dona_marta_sorrindo' }),
    F('Dona Marta', 'Eduardo! Guardei um lugar pra você do lado da minha barraca de pastel.'),
    N('Última grande venda. Tudo o que eu aprendi, numa barraca só.'),
    { escolhas: [
      { texto: 'Montar a barraca junto com a Dona Marta e o Seu Zé.', saldo: 1300, vai: 'final_bairro', resultado: [
        A('Pastel de um lado, brigadeiro do outro, e o Seu Zé anunciando "o melhor da rua" para quem passa.', { dir: 'seuze_sorrindo' }),
        N('O bairro inteiro passou pela barraca. E muita gente lembrou da vovó Lúcia.', { esq: 'eduardo_animado' }) ] },
      { texto: 'Vender sozinho e voltar a negociar ingredientes com o Seu Zé.', saldo: 700, vai: 'b3_seuze', resultado: [
        A('Eduardo vende bem, mas acaba o estoque cedo.', { dir: null }),
        N('Faltou ingrediente. Segunda-feira eu volto ao mercadinho.') ] },
      { texto: 'Gastar todo o dinheiro do PS5 numa barraca gigante.',
        gameover: { titulo: 'Tudo numa aposta só', mensagem: 'O Eduardo gastou o potinho inteiro numa barraca enorme. Choveu, a festa acabou cedo e ele voltou para casa sem dinheiro e com cem caixinhas de brigadeiro.' },
        resultado: [
          A('Tenda, luzes e balões. O potinho fica vazio.', { dir: null, esq: 'eduardo_nervoso' }),
          A('Às sete da noite, uma chuva forte. A festa acaba em minutos.'),
          N('Apostei tudo numa noite só. E a noite não colaborou.', { esq: 'eduardo_triste' }) ] },
    ] },
  ] },

  final_bairro: { final: true, passos: [
    A('A festa termina. A Dona Marta e o Seu Zé ajudam a desmontar a barraca.', { fundo: 'bg_praca', esq: 'eduardo_feliz', dir: 'dona_marta_sorrindo' }),
    F('Dona Marta', 'Sua avó estaria orgulhosa, menino.'),
    N('Domingo à noite, virei o potinho na mesa. Hora de contar.', { fundo: 'bg_sala', dir: null }),
    { decidirFinal: true },
  ] },
});

/* Final pelo dinheiro: fantástico (R$ 4.600 ou mais), bom (a partir de R$ 3.500) ou ruim (abaixo disso). */
const FINAIS = {
  fantastico: [
    A('Na loja de eletrônicos, Eduardo compra o PS5 e ainda sobra dinheiro. Ele paga uma conta da casa e compra um presente para a mãe.', { fundo: 'bg_loja', esq: 'eduardo_feliz', dir: 'claudia_emocionada' }),
    F('Cláudia', 'Você pagou o PS5... e ainda ajudou em casa?'),
    A('(O Thiago aparece na chamada de vídeo.)', { dir: 'thiago_animado' }),
    F('Thiago', 'Quando joga?'),
    E('Agora. E depois vou fazer cem brigadeiros pra festa de alguém.'),
    N('Eu queria um videogame. Acabei descobrindo um negócio: o Brigadeiro da Vovó Lúcia.'),
  ],
  bom: [
    A('Na loja de eletrônicos, Eduardo compra o PS5.', { fundo: 'bg_loja', esq: 'eduardo_feliz', dir: 'claudia_emocionada' }),
    F('Cláudia', 'Vi você contar cada moeda. Estou muito orgulhosa.'),
    A('(O Thiago aparece na chamada de vídeo.)', { dir: 'thiago_animado' }),
    F('Thiago', 'No dia do lançamento, a gente joga junto!'),
    N('Não foi fácil, mas foi meu. Cada moeda tem uma panela por trás.'),
  ],
  ruim: [
    A('Faltou dinheiro para o PS5. Eduardo fica quieto, olhando as moedas.', { esq: 'eduardo_triste', dir: 'claudia_emocionada' }),
    F('Cláudia', 'Faltou dinheiro, mas sobrou aprendizado. Isso você já não perde.'),
    A('(O Thiago aparece na chamada de vídeo.)', { dir: 'thiago_preocupado' }),
    F('Thiago', 'Eu espero. Jogo tem fase de novo.'),
    N('Ainda não foi desta vez. Mas a receita continua aqui, e eu também.', { esq: 'eduardo_determinado' }),
  ],
};

const TELA_FINAL = {
  fantastico: ['THE END', 'Final fantástico: o sonho virou negócio!'],
  bom: ['THE END', 'Final bom: o PS5 é seu!'],
  ruim: ['QUASE LÁ', 'Faltou dinheiro para o PS5. Tente outro caminho!'],
};
