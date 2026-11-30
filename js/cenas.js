/* Roteiro do jogo. Cada passo pode ter:
   fundo   - cenário (nome do arquivo em assets/bg, sem .png)
   esq/dir - personagem em cada lado (nome do arquivo em assets/personagens, sem .png; null tira o personagem)
   quem    - nome de quem fala (vazio para ações e transições)
   texto   - a fala
   estilo  - 'narracao' ou 'acao' (opcional)
   escolhas - lista de opções: { texto, saldo, resultado: [passos] } */

const CENAS = {
  cena1: {
    passos: [
      { fundo: 'bg_cozinha', dir: 'eduardo_envergonhado', esq: null, quem: 'Eduardo', estilo: 'narracao',
        texto: 'Oi, eu sou o Eduardo e tenho 16 anos. Até algumas semanas atrás, minha maior preocupação era a prova de matemática.' },
      { quem: 'Eduardo', estilo: 'narracao',
        texto: 'Aí o Thiago, meu melhor amigo, se mudou pra outra cidade. Agora a gente só se vê por vídeo.' },
      { quem: 'Eduardo', estilo: 'narracao',
        texto: 'Mas a gente tem uma promessa: jogar GTA 6 juntos, no dia do lançamento. O problema é que meu videogame velho morreu, e o PS5 custa R$ 3.500.' },
      { quem: 'Eduardo', estilo: 'narracao',
        texto: 'Eu tenho R$ 300 nesse potinho. E uma ideia... meio queimada.' },

      { esq: 'claudia_cansada', esqClasse: 'atras-mesa', estilo: 'acao', texto: '(A porta abre. Entra Cláudia.)' },
      { quem: 'Cláudia', texto: 'Edu? Ainda acordado? Que cheiro é esse... queimado?' },
      { quem: 'Eduardo', texto: 'É um brigadeiro. Quer dizer... era.' },
      { esq: 'claudia_rindo', quem: 'Cláudia', texto: '(rindo) Era. E por que você resolveu virar confeiteiro?' },
      { dir: 'eduardo_determinado', quem: 'Eduardo', texto: 'Mãe, eu quero comprar o PS5. Mas sozinho. Vou vender brigadeiro.' },
      { esq: 'claudia_cansada', quem: 'Eduardo', estilo: 'narracao',
        texto: 'Sei que você trabalha em dois turnos e que essas contas não se pagam sozinhas. Por isso eu não vou pedir nada.' },
      { esq: 'claudia_emocionada', quem: 'Cláudia',
        texto: 'Esse seu orgulho me deixa feliz... e preocupada. A escola vem primeiro, não esquece disso tá?' },
      { quem: 'Eduardo', texto: 'Combinado.' },
      { estilo: 'acao', texto: '(Ela pega o caderno antigo da mesa.)' },
      { quem: 'Cláudia',
        texto: 'Essa receita era da vovó Lúcia. Quando eu era criança, ela vendia doce pra ajudar em casa. E ela dizia que doce bom começa na hora de escolher o que vai na panela.' },
      { esq: 'claudia_cansada', quem: 'Cláudia', texto: 'Então me diz, Edu: com o que você vai fazer?' },

      { escolhas: [
        { texto: 'Chocolate bom e leite condensado de marca. Se é pra fazer, que seja o melhor.', saldo: 300,
          resultado: [
            { esq: 'claudia_emocionada', quem: 'Cláudia', texto: 'A vovó diria que doce bom se vende sozinho.' },
            { fundo: 'bg_trabalho', fundoReserva: 'bg_cozinha', esq: 'claudia_rindo', esqClasse: '', dir: null, estilo: 'acao', texto: 'No dia seguinte, Cláudia leva uma caixinha para o trabalho. As colegas adoram e fazem encomendas.' },
            { fundo: 'bg_cozinha', esq: 'claudia_cansada', esqClasse: 'atras-mesa', dir: 'eduardo_animado', quem: 'Eduardo', texto: 'Minha primeira encomenda, e eu nem saí de casa!' },
          ] },
        { texto: 'Marcas normais, com bom custo-benefício.', saldo: 200,
          resultado: [
            { quem: 'Cláudia', texto: 'Equilibrado. Gostei.' },
            { fundo: 'bg_trabalho', fundoReserva: 'bg_cozinha', esq: 'claudia_rindo', esqClasse: '', dir: null, estilo: 'acao', texto: 'No trabalho da Cláudia, ficou bom: as colegas pedem uma caixinha ou outra.' },
            { fundo: 'bg_cozinha', esq: 'claudia_cansada', esqClasse: 'atras-mesa', estilo: 'acao', texto: 'De volta em casa, Eduardo anota as encomendas no caderno.' },
          ] },
        { texto: 'O mais barato que tiver.', saldo: 0,
          resultado: [
            { quem: 'Cláudia', texto: 'Economizar é bom, Edu... só não deixa o sabor pagar a conta.' },
            { fundo: 'bg_trabalho', fundoReserva: 'bg_cozinha', esq: 'claudia_cansada', esqClasse: '', dir: null, estilo: 'acao', texto: 'No trabalho, os doces ficam sem graça. As colegas agradecem educadamente, mas ninguém encomenda.' },
            { fundo: 'bg_cozinha', esq: 'claudia_cansada', esqClasse: 'atras-mesa', dir: 'eduardo_envergonhado', quem: 'Eduardo', texto: 'Ok. Aprendi uma coisa.' },
          ] },
      ] },
      { estilo: 'acao', texto: 'No sábado de manhã, com a lista na mão, Eduardo vai ao mercadinho do Seu Zé...' },
    ],
    proxima: 'cena2',
  },
};