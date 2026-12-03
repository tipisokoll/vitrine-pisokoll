// =====================================================================
//  LISTA DE PRODUTOS DO CARROSSEL — PISOKOLL
//  - As fotos ficam na pasta "imagens" (ao lado deste arquivo).
//  - Para remover um produto, apague o bloco { ... } dele.
//  - Para mudar a ordem, mude a ordem dos blocos.
//  - "linha" define a cor do selo: argamassas, rejuntes,
//    impermeabilizantes ou nivelamento.
//  - "preco" é opcional. Deixe "" para não mostrar.
//  - "novidade: true" mostra a etiqueta NOVIDADE.
//  - "ficha" liga o produto à ficha técnica (arquivo fichas.js).
//  - "cores" liga o produto a uma cartela (resinado ou acrilico).
// =====================================================================

var CONFIG = {
  senhaAdmin: "",       // senha do administrador (5 toques no canto superior esquerdo da tela)
  logo: "imagens/logo-pisokoll-branco.png",
  selo: "imagens/selo-colou-ficou-branco.png",
  segundosPorSlide: 7,
  segundosInatividade: 90,  // sem toque por esse tempo, volta para a vitrine

  // Mensagem da lista enviada pelo WhatsApp (deixe "" para não usar)
  nomeLoja: "",             // ex.: "Casa do Construtor – Centro"
  rodapeWhatsapp: ""        // ex.: "Dúvidas? Fale com a gente: (19) 99999-9999"
};

// Cartela de cores dos rejuntes (catálogo 2026 — igual ao site)
var CARTELAS = {
  resinado: {
    nome: "Rejunte Resinado Flexível",
    resumo: "Juntas de 2 a 10 mm · áreas internas e externas",
    cores: [["Preto","#151313"],["Marrom","#685A59"],["Cerejeira","#A98D7E"],["Bege","#D7CBBE"],["Travertino","#F1F2F3"],["Marfim","#F3E8CD"],["Capuccino","#9D9996"],["Corda","#E1D5CA"],["Grafite","#7C7B7B"],["Cinza","#B9B0AC"],["Platina","#CECCCA"],["Branca","#FFFFFF"],["Mogno","#A37F76"],["Madeira","#9D8379"],["Garapeira","#C69E71"],["Cambará","#D2BCB9"]]
  },
  acrilico: {
    nome: "Rejunte Acrílico Premium",
    resumo: "Juntas de 1 a 5 mm · inclusive piscinas e saunas",
    cores: [["Preto","#151313"],["Marrom","#685B5A"],["Cerejeira","#AA8D7F"],["Bege","#D8CCBF"],["Travertino","#F1F2F3"],["Marfim","#F3E9CE"],["Azul Samoa","#8EA9C2"],["Verde Palau","#A0AEA5"],["Grafite","#7C7C7C"],["Cinza","#B9B0AC"],["Platina","#CFCDCB"],["Branca","#FFFFFF"],["Mogno","#A38076"],["Madeira","#9D8379"],["Garapeira","#C79E71"],["Cambará","#D3BDBA"],["Verde Menta","#D8E9E1"],["Capuccino","#9D9996"],["Corda","#E1D5CA"],["Azul Celeste","#C1D4EB"]]
  }
};

// Cores de piso/revestimento para a simulação
var TONS_PISO = [["Porcelanato claro","#F2EFEA"],["Bege","#D9C6A8"],["Madeira","#8B6A4E"],["Grafite","#4A4D55"]];

var PRODUTOS = [
  { nome: "ACI", linha: "argamassas", categoria: "Argamassa",
    descricao: "Cerâmicas até 70 cm x 70 cm, pisos e paredes internas em áreas secas.",
    preco: "", ficha: "argamassa-ac-i", imagem: "imagens/ac-1.webp" },

  { nome: "Superflex", linha: "argamassas", categoria: "Argamassa",
    descricao: "Cerâmicas até 90 cm x 90 cm, pisos e paredes em áreas secas e molhadas.",
    preco: "", ficha: "argamassa-superflex", imagem: "imagens/superflex.webp" },

  { nome: "ACIII 7 em 1 Cinza", linha: "argamassas", categoria: "Argamassa",
    descricao: "Cerâmicas e porcelanatos até 150 x 150 cm em áreas internas e até 120 x 120 cm em áreas externas. Mármores e granitos em áreas internas.",
    preco: "", ficha: "argamassa-ac-iii-7-em-1-cinza", imagem: "imagens/ac3-7em1-cinza.webp" },

  { nome: "ACIII 7 em 1 Branca", linha: "argamassas", categoria: "Argamassa",
    descricao: "Cerâmicas e porcelanatos até 150 x 150 cm em áreas internas e até 120 x 120 cm em áreas externas. Mármores e granitos em áreas internas.",
    preco: "", ficha: "argamassa-ac-iii-7-em-1-branca", imagem: "imagens/ac3-7em1-branca.webp" },

  { nome: "ACIII-E 10 em 1 Cinza", linha: "argamassas", categoria: "Argamassa",
    descricao: "Cerâmicas, porcelanatos, mármores e granitos até 200 x 200 cm em áreas internas e 160 x 160 cm em áreas externas. Piscinas com ou sem aquecimento.",
    preco: "", ficha: "argamassa-ac-iii-multiuso-10-em-1-cinza", imagem: "imagens/ac3-10em1-cinza.webp" },

  { nome: "ACIII-E 10 em 1 Branca", linha: "argamassas", categoria: "Argamassa",
    descricao: "Cerâmicas, porcelanatos, mármores e granitos até 200 x 200 cm em áreas internas e 160 x 160 cm em áreas externas. Piscinas com ou sem aquecimento.",
    preco: "", ficha: "argamassa-ac-iii-multiuso-10-em-1-branca", imagem: "imagens/ac3-10em1-branca.webp" },

  { nome: "Porcelanato Flex", linha: "argamassas", categoria: "Argamassa",
    descricao: "Cerâmicas e porcelanatos até 120 x 120 cm em áreas internas e 90 x 90 cm em áreas externas.",
    preco: "", ficha: "argamassa-porcelanato-flex", imagem: "imagens/porcelanato-flex.webp" },

  { nome: "Telhakoll", linha: "argamassas", categoria: "Argamassa",
    descricao: "Aplicação em cumeeiras, acabamento fino e durável, várias cores.",
    preco: "", ficha: "argamassa-telhakoll", imagem: "imagens/telhakoll.webp" },

  { nome: "Massa Pronta Reboco/Emboço", linha: "argamassas", categoria: "Argamassa",
    descricao: "Argamassa para reboco/emboço, assentamento de tijolos e blocos de concreto.",
    preco: "", ficha: "massa-pronta-reboco-emboco", imagem: "imagens/massa-pronta.webp" },

  { nome: "Autonivelante de Contrapisos", linha: "argamassas", categoria: "Argamassa",
    descricao: "Nivelar e recuperar contrapisos e bases de concreto, espessura de 1 mm a 10 mm.",
    preco: "", ficha: "argamassa-autonivelante-de-contrapisos", imagem: "imagens/autonivelante.webp" },

  { nome: "Rejunte Resinado Flexível 5 kg", linha: "rejuntes", categoria: "Rejunte", novidade: true,
    descricao: "Sem areia na composição: acabamento liso, cores uniformes e permanentes, fácil aplicação e excelente aderência. Ideal para porcelanato.",
    preco: "", cores: "resinado", ficha: "rejunte-resinado-flexivel-5kg", imagem: "imagens/rejunte-resinado-5kg.webp" },

  { nome: "Rejunte Resinado Flexível 2 kg", linha: "rejuntes", categoria: "Rejunte",
    descricao: "Sem areia na composição: acabamento liso, cores uniformes e permanentes, fácil aplicação e excelente aderência. Ideal para porcelanato.",
    preco: "", cores: "resinado", ficha: "rejunte-resinado-flexivel-2kg", imagem: "imagens/rejunte-resinado-2kg.webp" },

  { nome: "Rejunte Resinado Flexível 1 kg", linha: "rejuntes", categoria: "Rejunte",
    descricao: "Sem areia na composição: acabamento liso, cores uniformes e permanentes, fácil aplicação e excelente aderência. Ideal para porcelanato.",
    preco: "", cores: "resinado", ficha: "rejunte-resinado-flexivel-1kg", imagem: "imagens/rejunte-resinado-1kg.webp" },

  { nome: "Rejunte Acrílico Premium 2 kg", linha: "rejuntes", categoria: "Rejunte",
    descricao: "Para cerâmicas retificadas, porcelanatos, fachadas, pastilhas de vidro e porcelana, ardósia e blocos de vidro. Áreas internas e externas.",
    preco: "", cores: "acrilico", ficha: "rejunte-acrilico-premium-2kg", imagem: "imagens/rejunte-acrilico-2kg.webp" },

  { nome: "Rejunte Acrílico Premium 1 kg", linha: "rejuntes", categoria: "Rejunte",
    descricao: "Para cerâmicas retificadas, porcelanatos, fachadas, pastilhas de vidro e porcelana, ardósia e blocos de vidro. Áreas internas e externas.",
    preco: "", cores: "acrilico", ficha: "rejunte-acrilico-premium-1kg", imagem: "imagens/rejunte-acrilico-1kg.webp" },

  { nome: "Primer para Autonivelante", linha: "impermeabilizantes", categoria: "Primer", novidade: true,
    descricao: "Monocomponente à base de resinas acrílicas: aumenta a aderência em superfícies de baixa aderência e alta absorção.",
    preco: "", ficha: "primer-para-autonivelante", imagem: "imagens/primer.webp" },

  { nome: "Vedakoll 1000", linha: "impermeabilizantes", categoria: "Impermeabilizante",
    descricao: "Revestimento semiflexível para proteger e impermeabilizar concretos, alvenarias e argamassas.",
    preco: "", ficha: "vedakoll-1000", imagem: "imagens/vedakoll-1000.webp" },

  { nome: "Vedakoll 7000", linha: "impermeabilizantes", categoria: "Impermeabilizante",
    descricao: "Argamassa bicomponente com resinas termoplásticas e fibras especiais, para estruturas sujeitas a movimentações.",
    preco: "", ficha: "vedakoll-7000", imagem: "imagens/vedakoll-7000.webp" },

  { nome: "Ultrafix", linha: "impermeabilizantes", categoria: "Aditivo",
    descricao: "Aditivo à base de PVA que melhora a aderência de argamassas e chapiscos em concreto, reboco e alvenaria. Galão de 3,6 kg.",
    preco: "", ficha: "ultrafix", imagem: "imagens/ultrafix-galao.webp" },   // o balde de 18 kg saiu de linha

  { nome: "PU 40 Multiuso", linha: "impermeabilizantes", categoria: "Selante",
    descricao: "Selante elástico multifuncional para vedações e calafetações em superfícies verticais e horizontais.",
    preco: "", ficha: "pu-40-multiuso", imagem: "imagens/pu40.webp" },

  { nome: "Nivelakoll", linha: "nivelamento", categoria: "Cunhas e Niveladores",
    descricao: "Alinhamento preciso e juntas uniformes para cerâmicas e porcelanatos de 4 a 12 mm. Reduz o tempo de instalação em até 50%.",
    preco: "", ficha: "nivelakoll", imagem: "imagens/nivelakoll.webp" }
];
