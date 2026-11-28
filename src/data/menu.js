//cardapio barqueada pizzaria

import { populate } from "dotenv"

//pizzas salgadas e doces (8 fatias)
export const pizzas35cm = {
    title: 'Pizzas Salgadas e Doces',
    description: 'Tamanho 35cm - oito fatias (Salgadas e Doces)',
    details: 'Escolha até dois sabores por pizza. O valor final será baseado na opção de maior valor. É obrigatório escolher pelo menos 1 sabor.',
    basePrice: 45.00,
    flavors: [
        {
            id: 'mussarela',
            name: 'Muçarela',
            description: 'A clássica base da Barqueada',
            price: 0,
            category: 'salgada',
            popular: false,
        },
        {
            id: 'marguerita',
            name: 'Marguerita',
            description: 'Base + Tomate Cereja e Manjericão',
            price: 5.00,
            category: 'salgada',
            popular: false,
        },
        {
            id: 'quatro-queijos',
            name: 'Quatro Queijos',
            description: 'Base + Parmesão, Provolone, Catupiry e Gorgonzola',
            price: 28.00,
            category: 'salgada',
            popular: false,
        },
        {
            id: 'calabresa',
            name: 'Calabresa',
            description: 'Base + Calabresa',
            price: 9.00,
            category: 'salgada',
            popular: false,
        },
        {
            id: 'calabresa-catupiry',
            name: 'Calabresa c/ Catupiry',
            description: 'Base + Calabresa e Catupiry',
            price: 14.00,
            category: 'salgada',
            popular: true,
            badge: 'MAIS PEDIDO',
        },
        {
            id: 'portuguesa',
            name: 'Portguesa',
            description: 'Base + Presunto, Ovo, Pimentão Verde e Milho',
            price: 17.00,
            category: 'salgada',
            popular: false,
        },
        {
            id: 'bacon-catupiry',
            name: 'Base + Bacon com Catupiry',
            price: 14.00,
            category: 'salgada',
            popular: false,
        },
        {
            id: 'tres-porquinhos',
            name: 'Três Porquinhos',
            description: 'Base + Presunto, Bacon e Calabresa',
            price: 18.00,
            category: 'salgada',
            popular: false,
        },
        {
            id: 'lombo-canadense',
            name: 'Lombo canadense',
            description: 'Base + Lombinho Suíno e Abacaxi',
            price: 13.00,
            category: 'salgada',
            popular: false,
        },
        {
            id: 'frango-catupiry',
            name: 'Frango com Catupiry',
            description: 'Base + Frango, Catupiry e Milho',
            price: 14.00,
            category: 'salgada',
            popular: true,
            badge: 'MAIS PEDIDO',
        },
        {
            id: 'carne-seca-banana',
            name: 'Carne Seca com Banana',
            description: 'Base + Carne Seca e Banana',
            price: 17.00,
            category: 'salgada',
            popular: false,
        },
        {
            id: 'camarao-tucupi-jambu',
            name: 'Camarão com Tucupi e Jambu',
            description: 'Molho Artesanal de tomate, Muçarela, Camarão Rosa, Tucupi Reduzido e Jambu',
            price: 27.00,
            category: 'salgada',
            popular: false,
        },
        {
            id: 'camarao-pesto-jambu',
            name: 'Camarão com Pesto de Jambu e Tomates confitados',
            description: 'Molho Artesanal de Tomate, Muçarela, Camarão Rosa, Pesto de Jambu, Cream Cheese e Tomate Cereja',
            price: 38.00,
            category: 'salgada',
            popular: false,
        },
        {
            id: 'file-pesto-jambu',
            name: 'Filé com Pesto de Jambu e Tomates confitados',
            description: 'Molho Artesanal de Tomate, Muçarela, Filé, Pesto de Jambu, Cream Cheese e Tomate Cereja',
            price: 29.00,
            category: 'salgada',
            popular: true,
            badge: 'MAIS PEDIDO',
        },
        {
            id: 'pepperoni-cream-cheese-alho',
            name: 'Pepperoni c/ Cream Cheese e Alho Frito',
            description: 'Molho Artesanal de Tomate, Muçarela, Pepperoni, Cream Cheese e Alho Frito',
            price: 22.00,
            category: 'salgada',
            popular: false,
        },

        //pizzas doces

        {
            id: 'cupuacu-queijo-cuia',
            name: 'Cupuaçu com Queijo Cuia',
            description: 'Creme de Leite, Muçarela, Doce de Cupuaçu e Queijo Cuia Maçaricado',
            price: 34.00,
            category: 'doce',
            popular: false,
        },
        {
            id: 'ganache-chocolate-mnm',
            name: 'Ganache de Chocolate e M&M',
            description: 'Creme de Leite, Ganache de Chocolate e M&M',
            price: 39.00,
            category: 'doce',
            popular: false,
        },
        {
            id: 'nutella-morango',
            name: 'Nuella com Morango',
            description: 'Creme de Leite, Nutella e Morango',
            price: 42.00,
            category: 'doce',
            popular: false
        },
        {
            id: 'banoffe',
            name: 'Banoffe',
            description: 'Creme de Leite, Banana, Doce de Leite e Canela',
            price: 4.00,
            originalPrice: 55.00,
            discount: 11,
            category: 'doce',
            popular: false,
        },
        {
            id: 'ovomaltine',
            name: 'Ovomaltine',
            description: '',
            price: 14.00,
            category: 'doce',
            popular: false,
        },
    ],
}

//pizzad doces pequenas (4 fatias)

export const pizzas20cm = {
    title: 'Pizzas Doces Pequenas',
    description: 'Tamanho 20cm - 4 fatias (somente doces)',
    details: 'Escolha um sabor por pizza',
    basePrice: 30.00,
    flavors: [
        {
            id: 'cupuacu-queijo-cuia-pequena',
            name: 'Cupuaçu com Queijo Cuia',
            description: 'Creme de Leite, Muçarela, Doce de Cupuaçu e Queijo Cuia Maçaricado',
            price: 10.00,
            category: 'doce',
            popular: false,
        },
        {
            id: 'ganache-chocolate-mnm-pequena',
            name: 'Ganache de Chocolate e M&M',
            description: 'Creme de Leite, Ganache de Chocolate e M&M',
            price: 14.00,
            category: 'doce',
            popular: false,
        },
        {
            id: 'nutella-morango-pequena',
            name: 'Nutella com Morago',
            description: 'Creme de Leite, Nutella e Morango',
            price: 15.00,
            category: 'doce',
            popular: false,
        },
        {
            id: 'banoffee-pequena',
            name: 'Banoffe',
            description: 'Creme de Leite, Banana, Doce de Leite e Canela',
            price: 0,
            category: 'doce',
            popular: false,
        },
        {
            id: 'ovomaltine-pequena',
            name: 'Ovomaltine',
            description: '',
            price: 3.00,
            category: 'doce',
            popular: false,
        },
    ],
}

//adicionais

export const adicionais = {
    salgados: {
        title: 'Adicionar salgados',
        description: 'Escolha até 1 opção',
        maxSelection: 1,
        options: [
            {id: 'oregano', name: 'Orégano', price: 0},
            { id: 'cebola', name: 'Cebola', price: 0 },
            { id: 'alho-frito', name: 'Alho Frito', price: 3.00 },
            { id: 'milho', name: 'Milho', price: 2.00 },
            { id: 'catupiry', name: 'Catupiry', price: 10.00 },
            { id: 'cream-cheese', name: 'Cream Cheese', price: 12.00 },
        ],
    },
    bordaRecheada: {
        title: 'Borda Recheada',
        description: 'Escolha até 1 opção',
        maxSelection: 1,
        options: [
            { id: 'borda-catupiry', name: 'Borda Recheada - Catupiry', price: 15.00 },
            { id: 'borda-ovomaltine', name: 'Borda Recheada - Ovomaltine', price: 15.00 },
            { id: 'borda-doce-leite', name: 'Borda Recheada - Doce de Leite', price: 15.00 },
            { id: 'borda-nutella', name: 'Borda Recheada - Nutella', price: 18.00 },
        ],
    },
    sache: {
        title: 'Sachê',
        description: 'Escolha até 1 opção',
        maxSelection: 1,
        required: true,
        options: [
            { id: 'sache-sim', name: 'Sim, vou querer o sachê de ketchup e maionese!', price: 0 },
            { id: 'sache-nao', name: 'Não, não vou querer sachês!', price: 0 },
        ],
    },
}

//stick - grissini

export const sticks = [
    {
        id: 'stick-grissini',
        name: 'Stick (Grissini)',
        description: 'Coberto com Leite e Canela, acompanha Ovomaltine e Cream Cheese',
        price: 27.00,
        category: 'entrada',
        popular: false,
    },
]

//img de referências das pizzas

export const pizzaImages = {
  'pizza-35cm': '/images/pizzas/imgPizzaDoceSalgado35cm.jpeg',
  'pizza-20cm': '/images/pizzas/imgPizzaDoce20cm.jpeg',
  'mussarela': '/images/pizzas/imgMussarela.jpeg',
  'marguerita': '/images/pizzas/imgMarguerita.jpeg',
  'quatro-queijos': '/images/pizzas/imgQuatroQueijos.jpeg',
  'calabresa': '/images/pizzas/imgCalabresa.jpeg',
  'calabresa-catupiry': '/images/pizzas/imgCalabresa-c-Catupiry.jpg',
  'portuguesa': '/images/pizzas/imgPortuguesa.jpeg',
  'bacon-catupiry': '/images/pizzas/imgBacon-c-Catupiry.jpeg',
  'tres-porquinhos': '/images/pizzas/imgTresPorquinhos.jpeg',
  'lombo-canadense': '/images/pizzas/imgLomboCanadense.jpeg',
  'frango-catupiry': '/images/pizzas/imgFrango-c-atupiry.jpeg',
  'carne-seca-banana': '/images/pizzas/imgCarneSeca-c-Banana.jpeg',
  'camarao-tucupi-jambu': '/images/pizzas/imgCamarãoc-TucupiJambu.jpeg',
  'camarao-pesto-jambu': '/images/pizzas/imgCamarão-c-PestoJambu.jpeg',
  'file-pesto-jambu': '/images/pizzas/imgFilé-c-PestoJambu.jpeg',
  'pepperoni-cream-cheese': '/images/pizzas/imgPepperoni-c-CreamCheese.jpeg',
  'pepperoni-cream-cheese-alho': '/images/pizzas/imgPepperoni-c-CreamCheeseAlhoFrito.jpeg',
  'cupuacu-queijo-cuia': '/images/pizzas/imgCupuaçu-c-QueijoCuia.jpeg',
  'ganache-chocolate-mnm': '/images/pizzas/imgGanacheChocolateMM.jpeg',
  'nutella-morango': '/images/pizzas/imgNutella-c-Morango.jpeg',
  'banoffee': '/images/pizzas/imgBanoffee.jpeg',
  'ovomaltine': '/images/pizzas/imgOvomaltine.jpg',
  'cupuacu-queijo-cuia-pequena': '/images/pizzas/imgPizzaDoce20cm.jpeg',
  'ganache-chocolate-mnm-pequena': '/images/pizzas/imgPizzaDoce20cm.jpeg',
  'nutella-morango-pequena': '/images/pizzas/imgPizzaDoce20cm.jpeg',
  'banoffee-pequena': '/images/pizzas/imgPizzaDoce20cm.jpeg',
  'ovomaltine-pequena': '/images/pizzas/imgPizzaDoce20cm.jpeg',
}

//calzones

export const calzones = [
    {
        id: 'calzone-calabresa',
        name: 'Calzone Calabresa - 1un',
        description: '',
        price: 23.00,
        category: 'calzone',
        popular: false,
        image: '/images/produtos/imgCalzone.jpeg',
    },
    {
        id: 'calzone-marguerita',
        name: 'Calzone Marguerita - 1un',
        description: '',
        price: 23.00,
        popular: false,
        image: '/images/produtos/imgCalzone.jpeg',
    },
    {
        id: 'calzone-file',
        name: 'Calzone Filé - 1un',
        description: '',
        price: 28.00,
        category: 'calzone',
        popular: false,
        image: '/images/produtos/imgCalzone.jpeg',
    },
]

//lasanha

export const lasanhas = [
    {
        id: 'lasanha-carne',
        name: 'Lasanha de carne',
        description: '',
        price: 0,
        category: 'lasanha',
        popular: false,
        soldOut: true,
        image: '/images/produtos/imgLasanhaCarne.jpeg',
    },
]

//bebidas

export const bebidas = [
    //milkshake
    {
        id: 'milkshake-ovomaltine',
        name: 'Milk-shake - Ovomaltine',
        description: '',
        price: 23.00,
        category: 'milkshake',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/bebidas/imgMilkShakeOvomaltine.jpeg',
    },
    {
        id: 'milkshake-frutas-vermelhas',
        name: 'Milk-shake - Frutas Vermelhas',
        description: '',
        price: 23.00,
        category: 'milkshake',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/bebidas/imgMilkShakeFrutasVermelhas.jpeg',
    },
    //sucos
    {
        id: 'suco-cupuacu',
        name: 'Suco 300ml - Cupuaçu',
        description: '',
        price: 8.00,
        category: 'suco',
        popular: false,
        loyaltyPoints: 120,
        soldOut: true,
        image: '/images/bebidas/imgCupuacu-300ml.jpeg',
    },
    {
        id: 'suco-maracuja',
        name: 'Suco 300ml - Maracujá',
        description: '',
        price: 8.00,
        category: 'suco',
        popular: false,
        loyaltyPoints: 120,
        image: '/images/bebidas/imgCupuacuPitaya-300ml.jpeg',
    },
    {
        id: 'suco-tapereba',
        name: 'Suco 300ml - Taperebá',
        description: '',
        price: 8.00,
        category: 'suco',
        popular: false,
        loyaltyPoints: 120,
        image: '/images/bebidas/imgTapereba-300ml.jpeg',
    },
    {
        id: 'suco-cupuacu-pitaya',
        name: 'Suco 300ml - Cupuaçu com Pitaya',
        description: '',
        price: 8.00,
        category: 'suco',
        popular: false,
        loyaltyPoints: 120,
        image: '/images/bebidas/imgCupuacuPitaya-300ml.jpeg',
    },
    {
        id: 'suco-caju',
        name: 'Suco 300ml - Caju',
        description: '',
        price: 8.00,
        category: 'suco',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/bebidas/imgCaju-300ml.jpeg',
    },
    {
        id: 'suco-manga-maracuja',
        name: 'Suco 300ml - Manga com Maracujá',
        description: '',
        price: 8.00,
        category: 'suco',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/bebidas/imgMangaMaracuja-300ml.jpeg',
    },
    {
        id: 'acerola-300ml',
        name: 'Acerola 300ml',
        description: '',
        price: 0,
        category: 'suco',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/bebidas/imgAcerola-300ml.jpeg',
    },
    {
        id: 'acerola-900ml',
        name: 'Acerola 900ml',
        description: '',
        price: 0,
        category: 'suco',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/bebidas/imgAcerola-900ml.jpeg',
    },
    //refrigerante
    {
        id: 'guarana-al',
        name: 'Guaraná Antartica - 1L',
        description: '',
        price: 12.00,
        category: 'refrigerante',
        popular: false,
        loyaltyPoints: 180,
        image: '/images/bebidas/imgGuaranaAntarctica-1l.jpeg',
    },
    {
        id: 'coca-cola-zero-1l',
        name: 'Coca-Cola Zero - 1L',
        description: '',
        price: 12.00,
        category: 'refrigerante',
        popular: true,
        badge: 'MAIS PEDIDO',
        loyaltyPoints: 180,
        image: '/images/bebidas/imgCocaCola0-1l.jpeg',
    },
    {
        id: 'guarana-lata',
        name: 'Guaraná Antartica - Lata',
        description: '',
        price: 7.00,
        category: 'refrigerante',
        popular: false,
        loyaltyPoints: 105,
        image: '/images/bebidas/imgGuaranaAntarctica-lata.jpeg',
    },
    {
        id: 'coca-cola-lata',
        name: 'Coca-Cola - Lata',
        description: '',
        price: 7.00,
        category: 'refrigerante',
        popular: false,
        loyaltyPoints: 105,
        image: '/images/bebidas/imgCocaCola0-lata.jpeg',
    },
    {
        id: 'sprite-lata',
        name: 'Sprite - Lata',
        description: '',
        category: 'refrigerante',
        popular: false,
        loyaltyPoints: 150,
        image: '/images/bebidas/imgSprite-lata.jpeg',
    },
    {
        id: 'sprite-zero-lata',
        name: 'Sprite Zero Açúcar - Lata',
        description: '',
        price: 10.00,
        category: 'refrigerante',
        popular: false,
        loyaltyPoints: 150,
        image: '/images/bebidas/imgSprite0-lata.jpeg',
    },
    // Agua
    {
        id: 'agua-sem-gas',
        name: 'Água Sem Gás 500ml',
        description: '',
        price: 5.00,
        category: 'agua',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/bebidas/imgAgua-500ml.jpeg',
    },
    {
        id: 'agua-com-gas',
        name: 'Água com Gás 500ml',
        description: '',
        price: 8.00,
        category: 'agua',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/bebidas/imgAguaGas-500ml.jpeg',
    },
    //outros
    {
        id: 'schweppes-tonica',
        name: 'Schweppes Água Tônica - 350ml',
        description: '',
        price: 10.00,
        category: 'outros',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/bebidas/imgSchweppesCitrus-lata.jpeg',
    },
    {
        id: 'tonico-350ml',
        name: 'Tônico 350ml',
        description: '',
        price: 0,
        category: 'outros',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/bebidas/imgTonico350ml.jpeg',
    },
]

//combos mais vendidos

export const combos = [
    {
        id: 'combo-tres-porquinhos-mini-ovomaltine-refri',
        name: 'Três Porquinhos + Mini Ovomaltine + Refri 1L',
        description: 'Calabresa + Bacon + Presunto + Catupiry',
        price: 105.00,
        originalPrice: 108.00,
        discount: 3,
        category: 'combo',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/combos/imgPizza-3Porquinhos-Refri1L.PNG',
        requiredOptions: [
            {
                id: 'refri-combo',
                title: 'Refri Combo',
                description: 'Escolha 1 opção',
                required: true,
                options: [
                    { id: 'guarana', name: 'Guaraná', price: 0 },
                    { id: 'coca-cola', name: 'Coca-cola', price:0 },
                ],
            },
            {
                id: 'sache-combo',
                title: 'Sachê',
                description: 'Escolha 1 opção',
                required: true,
                options: [
                    { id: 'sache-sim', name: 'Sim, vou querer sachê de ketchup e maionese!', price: 0 },
                    { id: 'sache-nao', name: 'Não, não vou querer os sachês!', price: 0 },
                ],
            },
        ],
    },
    {
        id: 'combo-frango-catupiry-refri',
        name: 'Frango c/ Catupiry + Refri 1L',
        description: 'Experimente nossa pizza de frango com catupiry, uma combinação irresistível de sabores que vai encantar seu paladar.',
        price: 69.00,
        originalPrice: 71.00,
        discount: 3.00,
        category: 'combos',
        popular: false,
        loyaltyPoints: 828,
        image: '/images/combos/imgPizza-FrangoCatupiry-Refri1L.PNG',
        requiredOptions: [
            {
                id: 'refri-combo',
                title: 'Refri Combo',
                description: 'Escolha 1 opção',
                required: true,
                options: [
                    { id: 'guarana', name: 'Guaraná', price: 0 },
                    { id: 'coca-cola', name: 'Coca-Cola', price: 0 },
                ],
            },
            {
                id: 'sache-combo',
                title: 'Sachê',
                description: 'Escolha 1 opção',
                required: true,
                options: [
                    { id: 'sache-sim', name: 'Sim, vou querer sachê de ketchup e maionese!', price: 0 },
                    { id: 'sache-nao', name: 'Não, não vou querer sachês!', price: 0 },
                ],
            },
        ],
    },
    {
        id: 'combo-file-refri',
        name: 'Filé + Refri 1L',
        description: 'Filé + Pesto de Jambu + Cream Cheese + Tomate Cereja',
        price: 85.00,
        originalPrice: 86.00,
        discount: 1,
        category: 'combo',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/combos/imgPizzaFileRefri1L.PNG',
        requiredOptions: [
            {
                id: 'refri-combo',
                title: 'Refri Combo',
                description: 'Escolha 1 opção',
                required: true,
                options: [
                    { id: 'guarana', name: 'Guaraná', price: 0 },
                    { id: 'coca-cola', name: 'Cola-Cola', price: 0 },
                ],
            },
            {
                id: 'sache-combo',
                title: 'Sachê',
                description: 'Escolha 1 opção',
                required: true,
                options: [
                { id: 'sache-sim', name: 'Sim, vou querer sachê de ketchup e maionese!', price: 0 },
                { id: 'sache-nao', name: 'Não, não vou querer sachês!', price: 0 },
                ],
            },
        ],
    },
    {
        id: 'combo-tres-porquinhos-refri',
        name: 'Três Porquinhos + Refri 1L',
        description: 'Descubra o sabor irresistível da nossa pizza Três Porquinhos, feita com ingredientes frescos e combinações saborosas que vão conquistar seu paladar.',
        price: 69.00,
        originalPrice: 75.00,
        discount: 8.00,
        category: 'combo',
        popular: false,
        loyaltyPoints: 828,
        image: '/images/combos/imgPizza-3Porquinhos-Refri1L.PNG',
        requiredOptions: [
            {
                id: 'refri-combo',
                title: 'Refri Combo',
                description: 'Escolha 1 opção',
                required: true,
                options: [
                  { id: 'guarana', name: 'Guaraná', price: 0 },
                  { id: 'coca-cola', name: 'Coca-cola', price: 0 },
                ],
              },
              {
                id: 'sache-combo',
                title: 'Sachê',
                description: 'Escolha 1 opção',
                required: true,
                options: [
                  { id: 'sache-sim', name: 'Sim, vou querer sachê de ketchup e maionese!', price: 0 },
                  { id: 'sache-nao', name: 'Não, não vou querer sachês!', price: 0 },
                ],
            },
        ],
    },
    {
        id: 'combo-calabresa-refri',
        name: 'Calabresa + Refri 1L',
        description: 'Experimente nossa saborosa pizza de calabresa, feita com ingredientes frescos e de qualidade, perfeita para compartilhar em momentos especiais. Ideal para quem busca um sabor marcante e tradicional.',
        price: 65.00,
        originalPrice: 67.00,
        discount: 2,
        category: 'combo',
        popular: false,
        loyaltyPoints: 0,
        image: '/images/combos/imgPizzaCalabresaRefri1L.PNG',
        requiredOptions: [
            {
                id: 'adicionais-salgados',
                title: 'Adicionais Salgados',
                description: 'Escolha até 1 opção',
                maxSelection: 1,
                options: [
                    { id: 'oregano', name: 'Orégano', price: 0 },
                    { id: 'cebola', name: 'Cebola', price: 0 },
                    { id: 'alho-frito', name: 'Alho Frito', price: 3.00 },
                    { id: 'milho', name: 'Milho', price: 2.00 },
                    { id: 'catupiry', name: 'Catupiry', price: 10.00 },
                    { id: 'cream-cheese', name: 'Cream Cheese', price: 12.00 },
                ],
            },
            {
                id: 'borda-recheada',
                title: 'Borda recheada',
                description: 'Escolha até 1 opção',
                maxSelection: 1,
                options: [
                    { id: 'borda-catupiry', name: 'Borda Recheada - Catupiry', price: 15.00 },
                    { id: 'borda-ovomaltine', name: 'Borda Recheada - Ovomaltine', price: 15.00 },
                    { id: 'borda-doce-leite', name: 'Borda Recheada - Doce de Leite', price: 15.00 },
                    { id: 'borda-nutella', name: 'Borda Recheada - Nutella', price: 18.00 },
                ],
            },
            {
                id: 'refri-combo',
                title: 'Refri Combo',
                description: 'Escolha 1 opção',
                required: true,
                options: [
                    { id: 'guarana', name: 'Guaraná', price: 0 },
                    { id: 'coca-cola', name: 'Coca-Cola', price: 0 },
                ],
            },
            {
                id: 'sache-combo',
                title: 'Sachê',
                description: 'Escolha 1 opção',
                required: true,
                options: [
                { id: 'sache-sim', name: 'Sim, vou querer sachê de ketchup e maionese!', price: 0 },
                { id: 'sache-nao', name: 'Não, não vou querer sachês!', price: 0 },
                ],
            },
        ],
    },
]


//categorias para navegacao

export const menuCategories = [
    {
        id: 'pizzas-35cm',
        label: 'Pizzas 35cm (8 fatias)',
        icon: 'pizza',
        count: pizzas35cm.flavors.length,
    },
    {
        id: 'pizzas-20cm',
        label: 'Pizzas Doces 20cm (4 fatias)',
        icon: 'pizza',
        count: pizzas20cm.flavors.length,
    },
    {
        id: 'combos',
        label: 'Combos (Mais Vendidos)',
        icon: 'box',
        count: combos.length,
    },
    {
        id: 'bebidas',
        label: 'Bebidas',
        icon: 'drink',
        count: bebidas.length,
    },
]

//funcoes auxiliares

export function getAllProducts() {
    return [
        ...pizzas35cm.flavors.map(f => ({ ...f, category: 'pizza-35cm', basePrice: pizzas35cm.basePrice })),
        ...pizzas20cm.flavors.map(f => ({ ...f, category: 'pizza-20cm', basePrice: pizzas20cm.basePrice })),
        ...combos,
        ...sticks,
        ...calzones,
        ...lasanhas,
        ...bebidas,
    ]
}

export function getProductsByCategory(category) {
    const allProducts = getAllProducts()
    return allProducts.filter(p => p.category === category)
}

export function getProductsById(id) {
    const allProducts = getAllProducts()
    return allProducts.filter(p => p.id === id)
}

export function calculateLoyaltyPoints(price) {
    return Math.floor(price)
}

export function formatPrice(price) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(price)
}