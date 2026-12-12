// Demonstração não oficial. Preços indicativos, a confirmar com o estabelecimento.
export const BUSINESS = {
  "slug": "primo-piatto-setubal",
  "storageKey": "primo-piatto-setubal_cart_v1",
  "name": "Primo Piatto",
  "shortName": "Primo Piatto",
  "neighborhood": "Setúbal, Portugal",
  "tagline": "Pizza napolitana de 28 cm, para comer no local, levar ou receber em casa.",
  "heroImage": "/images/hero-loja.webp",
  "heroAlt": "Primo Piatto",
  "address": "Av. Nuno Álvares 44C, Setúbal",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Primo%20Piatto%20Set%C3%BAbal",
  "hoursText": "Horário a confirmar",
  "openLabel": "Demonstração",
  "closedLabel": "Demonstração",
  "ratingLabel": "Ver no Google Maps",
  "whatsapp": "5511977044976",
  "orderTypes": [
    {
      "id": "retirada",
      "label": "Para levar"
    },
    {
      "id": "mesa",
      "label": "Na mesa"
    },
    {
      "id": "delivery",
      "label": "Entrega"
    }
  ],
  "payments": [
    "MB Way",
    "Multibanco",
    "Dinheiro"
  ],
  "paymentSummary": "MB Way, Multibanco e dinheiro (a confirmar)",
  "highlights": [
    "Pizzas napolitanas de 28 cm",
    "Pedido organizado direto no WhatsApp",
    "Código QR por mesa"
  ],
  "upgradeOffer": null,
  "primaryCta": {
    "categoryId": "pizzas",
    "label": "Pizzas Napolitanas"
  },
  "secondaryCta": {
    "categoryId": "bebidas",
    "label": "Bebidas"
  },
  "searchPlaceholder": "Pesquisar na ementa...",
  "footerSubtext": "Proposta de ementa digital, ainda não ativada.",
  "tutorialSteps": [
    {
      "id": "0",
      "iconName": "smartphone",
      "badge": "1 · Um link só",
      "title": "A ementa abre no telemóvel",
      "desc": "Sem descarregar aplicações: o cliente abre o link ou o código QR e vê fotos e preços.",
      "tip": "Funciona no Google Maps, Instagram e WhatsApp."
    },
    {
      "id": "1",
      "iconName": "trending",
      "badge": "2 · Sugestões no pedido",
      "title": "Bebida sugerida antes de enviar",
      "desc": "Ao rever o pedido, o cliente pode juntar uma bebida com um toque.",
      "tip": "Menos perguntas por mensagem."
    },
    {
      "id": "2",
      "iconName": "message",
      "badge": "3 · Pedido no WhatsApp",
      "title": "Chega tudo organizado",
      "desc": "Artigos, quantidades, modalidade e forma de pagamento numa só mensagem."
    },
    {
      "id": "3",
      "iconName": "zap",
      "badge": "4 · Sem comissões",
      "title": "Os pedidos são vossos",
      "desc": "A Primo Piatto recebe os pedidos diretamente, sem comissão por pedido.",
      "tip": "Experimente montar um pedido."
    }
  ]
}

export const CATEGORIES = [
  {
    "id": "pizzas",
    "name": "Pizzas Napolitanas",
    "subtitle": "28 cm"
  },
  {
    "id": "bebidas",
    "name": "Bebidas",
    "subtitle": "Para acompanhar"
  }
]

export const FEATURED_IDS = [
  "margherita",
  "quatro",
  "pepperoni",
  "capricciosa"
]
export const CROSS_SELL_DRINK_IDS = [
  "cola",
  "agua"
]

export const ITEMS = [
  {
    "id": "margherita",
    "category": "pizzas",
    "name": "Margherita",
    "price": 10.5,
    "image": "/images/margherita.webp",
    "desc": "Molho de tomate, mozzarella, manjericão, azeite e orégãos.",
    "options": [],
    "tag": "Clássica"
  },
  {
    "id": "caprese",
    "category": "pizzas",
    "name": "Caprese",
    "price": 13.5,
    "image": "/images/caprese.webp",
    "desc": "Tomate, mozzarella de búfala e manjericão.",
    "options": []
  },
  {
    "id": "quatro",
    "category": "pizzas",
    "name": "4 Formaggio",
    "price": 13.0,
    "image": "/images/quatro.webp",
    "desc": "Mozzarella, gorgonzola, queijo de cabra e parmesão.",
    "options": []
  },
  {
    "id": "pepperoni",
    "category": "pizzas",
    "name": "Pepperoni",
    "price": 14.0,
    "image": "/images/pepperoni.webp",
    "desc": "Mozzarella, pepperoni e azeitonas pretas.",
    "options": []
  },
  {
    "id": "capricciosa",
    "category": "pizzas",
    "name": "Capricciosa",
    "price": 13.8,
    "image": "/images/capricciosa.webp",
    "desc": "Cogumelos, fiambre, alcachofras e azeitonas.",
    "options": []
  },
  {
    "id": "prosciutto",
    "category": "pizzas",
    "name": "Prosciutto",
    "price": 14.0,
    "image": "/images/prosciutto.webp",
    "desc": "Pizza da casa com presunto.",
    "options": []
  },
  {
    "id": "cola",
    "category": "bebidas",
    "name": "Refrigerante de cola",
    "price": 2.0,
    "image": "/images/cola.webp",
    "desc": "Servido fresco. Preço ilustrativo.",
    "options": []
  },
  {
    "id": "agua",
    "category": "bebidas",
    "name": "Água",
    "price": 1.5,
    "image": "/images/agua.webp",
    "desc": "Preço ilustrativo.",
    "options": []
  }
]

const eur = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' })
export function formatEUR(v) {
  return eur.format(v)
}

export function isOpenNow() {
  return true
}
