import type { Product } from "../types/product";

// Demo inventory with real branded bottle packshots. Replace prices/stock with your live inventory.
export const products: Product[] = [
  {
    id: 1,
    name: "Hennessy V.S",
    category: "Cognac",
    price: 65000,
    description:
      "Hennessy Very Special is a bold, lively cognac with toasted and fruit notes.",
    image: "https://image.pngaaa.com/283/3066283-middle.png",
    badge: "Best seller",
    inStock: true,
  },
  {
    id: 2,
    name: "Moët & Chandon Impérial",
    category: "Champagne",
    price: 85000,
    description:
      "The house signature champagne, known for its bright fruitiness and elegant maturity.",
    image:
      "https://imagevault.skulibrary.com/ColesLiquor/NoPrefix/e2520ee2b408c79be0916bdd062e372f1423c031/images/2400/id/CLG-8229672-1.jpg",
    inStock: true,
  },
  {
    id: 3,
    name: "Glenfiddich 12",
    category: "Whisky",
    price: 75000,
    description:
      "A single malt Scotch whisky with fresh pear, subtle oak and a smooth finish.",
    image: "/src/assets/images/Glenfiddich 12.jpg",
    inStock: true,
  },
  {
    id: 4,
    name: "Rémy Martin V.S.O.P",
    category: "Cognac",
    price: 90000,
    description:
      "Fine Champagne cognac with balanced notes of plum, candied orange and warm spice.",
    image: "/src/assets/images/Rémy Martin V.S.O.P.jpg",
    inStock: true,
  },
  {
    id: 5,
    name: "Rotari Brut Rosé",
    category: "Champagne",
    price: 11870,
    description:
      "An elegant Italian sparkling rosé with delicate red-fruit aromas and fine bubbles.",
    image:
      "https://images.vivino.com/thumbs/HLo01BFCTvKAdX7nPqu56w_pb_600x600.png",
    inStock: true,
  },
  {
    id: 6,
    name: "Nebla Ribera del Duero",
    category: "Red Wine",
    price: 13090,
    description:
      "Spanish Tempranillo red wine with ripe dark-fruit character and hints of vanilla.",
    image: "/src/assets/images/Nebla Ribera del Duero.webp",
    inStock: true,
  },
  {
    id: 7,
    name: "Rotari Brut",
    category: "Champagne",
    price: 14500,
    description:
      "Italian metodo classico sparkling wine made from Chardonnay grapes.",
    image:
      "https://diy335ne.user.webaccel.jp/cache/images/item/fc/16/9f19031b308fcf1c815749a01e9d7ed28c94fc16.1200x1200.fill.png",
    inStock: true,
  },
  {
    id: 8,
    name: "Guinness Draught",
    category: "Craft Beer",
    price: 2500,
    description:
      "The iconic Irish stout, known for its dark colour and smooth, creamy finish.",
    image:
      "https://www.moosdrankenhandel.nl/media/ed/ed/58/1731410714/160210.jpg?ts=1731410714",
    inStock: true,
  },
  {
    id: 9,
    name: "Chateau Ste. Michelle Chardonnay",
    category: "White Wine",
    price: 14500,
    description:
      "A Columbia Valley Chardonnay with bright fruit and a balanced, smooth finish.",
    image:
      "https://cdn.shopify.com/s/files/1/0508/7313/9356/products/Chateau-Ste_-Michelle-Chardonnay-750ml.jpg?v=1665182027",
    inStock: true,
  },
  {
    id: 10,
    name: "Yellow Tail Merlot",
    category: "Red Wine",
    price: 16500,
    description:
      "An approachable Australian Merlot with soft fruit flavours and a smooth finish.",
    image: "/src/assets/images/Yellow Tail Merlot.avif",
    inStock: true,
  },
  {
    id: 11,
    name: "Barefoot Pink Moscato",
    category: "Rosé Wine",
    price: 12500,
    description: "A sweet, fruity pink wine with bright berry character.",
    image:
      "https://images.freshop.ncrcloud.com/00085000020456/fbae661bbbe0e766727982e1c15eea61_large.png",
    inStock: true,
  },
  {
    id: 12,
    name: "Martini Asti",
    category: "Champagne",
    price: 15500,
    description: "A lively Italian sparkling wine with fragrant, fruity notes.",
    image:
      "https://solidwineonline.com/cdn/shop/files/MartiniAsti.jpg?v=1698765744&width=1445",
    inStock: true,
  },
  {
    id: 13,
    name: "Jameson Irish Whiskey",
    category: "Whisky",
    price: 42000,
    description:
      "Triple-distilled Irish whiskey with a smooth, balanced character.",
    image:
      "https://www.szomjasfutar.hu/img/92969/drs5011007015534/drs5011007015534.jpg",
    inStock: true,
  },
  {
    id: 14,
    name: "Martell V.S",
    category: "Cognac",
    price: 58000,
    description:
      "A vibrant French cognac with a rich amber colour and fruity character.",
    image:
      "https://www.bestwaywholesale.co.uk/img/products/1000/8/3219820000658.jpg",
    inStock: true,
  },
  {
    id: 15,
    name: "Jack Daniel’s Old No. 7",
    category: "Whisky",
    price: 48000,
    description:
      "Tennessee whiskey with a distinctive mellow character and amber colour.",
    image:
      "https://cdn11.bigcommerce.com/s-q90i85/images/stencil/1280x1280/products/100/1222/jd__22999.1682749666.png?c=2",
    inStock: true,
  },
  {
    id: 16,
    name: "Veuve Clicquot Yellow Label",
    category: "Champagne",
    price: 110000,
    description:
      "The house signature champagne, recognised by its bright yellow label.",
    image:
      "https://cdn.optipic.io/site-103060/5745-large_default/champagne-veuve-clicquot-brut-075l.jpg",
    inStock: true,
  },
  {
    id: 17,
    name: "Four Cousins Natural Sweet Red",
    category: "Red Wine",
    price: 13500,
    description:
      "A South African natural sweet red wine with an easy-drinking style.",
    image:
      "https://www.supermart.ng/cdn/shop/files/spasho1513_4ea44bce-1c9d-449c-9062-81f540189a2d.jpg?v=1738325350&width=460",
    inStock: true,
  },
  {
    id: 18,
    name: "Chivas Regal 12",
    category: "Whisky",
    price: 62000,
    description:
      "A blended Scotch whisky with a rich, smooth and generous flavour.",
    image:
      "https://digitalcontent.api.tesco.com/v2/media/ghs/f64b5ba5-1108-4297-bd46-ec25e719da6a/b95c77b0-aebb-4e84-b4f4-7740dbad399b_515241070.jpeg",
    inStock: true,
  },
  {
    id: 19,
    name: "Martell Blue Swift",
    category: "Cognac",
    price: 78000,
    description:
      "A distinctive spirit drink made from VSOP cognac and finished in bourbon casks.",
    image: "/src/assets/images/Martell Blue Swift.jpg",
    inStock: true,
  },
  {
    id: 20,
    name: "Freixenet Cordon Negro",
    category: "Champagne",
    price: 28000,
    description:
      "A crisp Spanish cava with fresh fruit notes and a clean finish.",
    image:
      "https://res.cloudinary.com/winecom/image/upload/rljqhtm6ipxxx0kvgl8h",
    inStock: true,
  },

  // Additional branded products. Prices are illustrative placeholders; confirm your own stock and prices before launch.
  {
    id: 21,
    name: "Johnnie Walker Black Label",
    category: "Whisky",
    price: 68000,
    description:
      "A 12-year-old blended Scotch whisky with a rich, smoky character.",
    image:
      "https://boozezone1.com/cdn/shop/files/JohnnieWalkerBlackLabel.webp?v=1777839372&width=1946",
    size: "700ml",
    inStock: true,
  },
  {
    id: 22,
    name: "Heineken Original",
    category: "Beer",
    price: 2500,
    description: "A crisp premium lager with a balanced, refreshing finish.",
    image: "/src/assets/images/Heineken Original.jpg",
    size: "330ml",
    inStock: true,
  },
  {
    id: 23,
    name: "Tanqueray London Dry Gin",
    category: "Gin",
    price: 52000,
    description:
      "A classic London dry gin with a crisp juniper-led botanical profile.",
    image:
      "https://cdn.globusonline.cz/content/images/product/tanqueray-gin-43-1-0-7-l_12843.jpg",
    size: "700ml",
    inStock: true,
  },
  {
    id: 24,
    name: "Baileys Original Irish Cream",
    category: "Liqueur",
    price: 42000,
    description:
      "A creamy Irish liqueur combining dairy cream with Irish whiskey.",
    image: "/src/assets/images/Baileys Original Irish Cream.jpg",
    size: "750ml",
    inStock: true,
  },
  {
    id: 25,
    name: "Captain Morgan Original Spiced Rum",
    category: "Rum",
    price: 38000,
    description:
      "A spiced Caribbean-style rum with warm vanilla and spice notes.",
    image:
      "https://d1fzvgv9kesp5m.cloudfront.net/images/1794/33/004110204601.jpg_q70%402.jpg",
    size: "700ml",
    inStock: true,
  },
  {
    id: 26,
    name: "The Macallan 12",
    category: "Whisky",
    price: 185000,
    description:
      "A single malt Scotch whisky matured in sherry-seasoned oak casks.",
    image: "https://images-na.ssl-images-amazon.com/images/I/41f6blTuXQL.jpg",
    size: "700ml",
    inStock: true,
  },
  {
    id: 27,
    name: "Absolut Vodka",
    category: "Vodka",
    price: 42000,
    description:
      "Swedish vodka with a clean, smooth profile, suitable for cocktails or serving chilled.",
    image:
      "https://www.pngfind.com/pngs/m/513-5137251_absolut-vodka-absolut-vodka-700-ml-hd-png.png",
    size: "700ml",
    inStock: true,
  },
  {
    id: 28,
    name: "Smirnoff No. 21 Vodka",
    category: "Vodka",
    price: 32000,
    description: "A classic triple-distilled vodka with a clean, crisp finish.",
    image:
      "https://imagevault.skulibrary.com/ColesLiquor/NoPrefix/e2520ee2b408c79be0916bdd062e372f1423c031/images/2400/id/CLG-3681607-1.jpg",
    size: "700ml",
    inStock: true,
  },
  {
    id: 29,
    name: "Bacardi Carta Blanca",
    category: "Rum",
    price: 36000,
    description:
      "A light white rum with a clean profile for classic mixed drinks.",
    image: "/src/assets/images/Bacardi Carta Blanca.jpg",
    size: "700ml",
    inStock: true,
  },
  {
    id: 30,
    name: "Patrón Silver Tequila",
    category: "Tequila",
    price: 125000,
    description:
      "A clear 100% agave tequila with fresh citrus and herbal notes.",
    image:
      "https://cdn.shopify.com/s/files/1/2141/9909/products/Patron_Silver_1.75L_large.png?v=1723959369",
    size: "750ml",
    inStock: true,
  },
  {
    id: 31,
    name: "Maltina Classic",
    category: "Malt Drinks",
    price: 1200,
    description: "A non-alcoholic malt drink with a rich, smooth taste.",
    image: "/src/assets/images/Maltina Classic.jxl",
    size: "330ml",
    inStock: true,
  },
  {
    id: 32,
    name: "Red Bull Energy Drink",
    category: "Energy Drinks",
    price: 1800,
    description:
      "A carbonated energy drink with caffeine, taurine and B-group vitamins.",
    image:
      "https://www.myamericanshop.be/cdn/shop/files/red-bull-energy-drink-original-90162602-1144822501.png?v=1777328222",
    size: "250ml",
    inStock: true,
  },
  {
    id: 33,
    name: "Gordon’s London Dry Gin",
    category: "Gin",
    price: 39000,
    description:
      "A juniper-forward London dry gin with classic botanical notes.",
    image:
      "https://digitalcontent.api.tesco.com/v2/media/ghs/af96865d-fd4e-4e36-a8ea-be7cd09f60e5/85d8b63f-85d8-41d2-9526-c15fd0f8187a_1445213328.jpeg?h=960&w=960",
    size: "700ml",
    inStock: true,
  },
  {
    id: 34,
    name: "Campari Bitter",
    category: "Aperitif & Bitters",
    price: 46000,
    description:
      "A distinctive Italian bitter aperitif with citrus and herbal notes.",
    image:
      "https://www.montrealdutyfree.ca/cdn/shop/files/58009.jpg?v=1731596328&width=2048",
    size: "750ml",
    inStock: true,
  },
  {
    id: 35,
    name: "Jose Cuervo Especial Reposado",
    category: "Tequila",
    price: 55000,
    description:
      "A golden reposado tequila with mellow agave and oak character.",
    image:
      "https://www.house-of-spirits.co.uk/cdn/shop/products/JoseCuervo100clFReposado-BottleShotcopy.png?v=1703095305",
    size: "1L",
    inStock: true,
  },
  {
    id: 36,
    name: "Coca-Cola Original",
    category: "Soft Drinks",
    price: 700,
    description: "The classic sparkling cola soft drink, best served chilled.",
    image:
      "https://www.coca-cola.com/content/dam/onexp/hr/home_images/brands/coca-cola/cr_coca-cola_prod_original_750x750_v1.jpg",
    size: "500ml",
    inStock: true,
  },
  {
    id: 37,
    name: "Yellow Tail Shiraz",
    category: "Red Wine",
    price: 18500,
    description:
      "An Australian Shiraz with ripe berry fruit and a smooth, generous finish.",
    image:
      "https://images.ctfassets.net/6jpeaipefazr/6T0utjpbkw3oH0BAzEW49g/ac2e58579bbe28d372f342b6bcd8b008/P13-9322214006229.jpg",
    size: "750ml",
    inStock: true,
  },
  {
    id: 38,
    name: "Guinness Foreign Extra Stout",
    category: "Beer & Stout",
    price: 2800,
    description:
      "A full-bodied stout with roasted malt character and a distinctive bitter finish.",
    image: "/src/assets/images/Guinness Foreign Extra Stout.jpg",
    size: "330ml",
    inStock: true,
  },
  {
    id: 39,
    name: "Fanta Orange",
    category: "Soft Drinks",
    price: 700,
    description: "A bright, sparkling orange-flavoured soft drink.",
    image:
      "https://www.coca-cola.com/content/dam/onexp/hr/hr/brands/fanta/cr_fanta_prod_orange_750x750_v1.jpg",
    size: "500ml",
    inStock: true,
  },
  {
    id: 40,
    name: "Barefoot Moscato",
    category: "White Wine",
    price: 17000,
    description:
      "A lightly sweet Californian Moscato with fresh fruit character.",
    image: "/src/assets/images/Barefoot Moscato.webp",
    size: "750ml",
    inStock: true,
  },
  {
    id: 41,
    name: "Corona Extra",
    category: "Beer",
    price: 3000,
    description: "A pale Mexican lager with a light, crisp taste.",
    image: "/src/assets/images/Corona Extra.webp",
    size: "355ml",
    inStock: true,
  },
  // {
  //   id: 42,
  //   name: "Veuve Clicquot Yellow Label",
  //   category: "Champagne",
  //   price: 145000,
  //   description:
  //     "A signature non-vintage brut Champagne with a rich, balanced style.",
  //   image:
  //     "https://elitevinho.com.br/wp-content/uploads/2023/10/Design-sem-nome-31.png",
  //   size: "750ml",
  //   inStock: true,
  // },
  // {
  //   id: 42,
  //   name: "Four Cousins Natural Sweet Red",
  //   category: "Red Wine",
  //   price: 12500,
  //   description:
  //     "A South African sweet red wine with ripe plum and strawberry notes.",
  //   image:
  //     "https://cartnear.s3.us-east-2.amazonaws.com/ng/73b0151bedd322bad4bbf2e9756e41df.jpg",
  //   size: "750ml",
  //   inStock: true,
  // },
  {
    id: 42,
    name: "Chivita 100% Orange Juice",
    category: "Juice",
    price: 2800,
    description: "A fruit juice drink made with real orange juice.",
    image:
      "https://afrizonemart.com/_next/image?dpl=dpl_3iiM5iuihpQ2Srxy7brj5VRrFN2d&q=75&url=https%3A%2F%2Fimages.afrizonemart.com%2Fproducts%2Fb8a5e70d2e97616860a876b1.png&w=3840",
    size: "1L",
    inStock: true,
  },
];

export const productCategories = [
  "All",
  "Red Wine",
  "White Wine",
  "Rosé Wine",
  "Champagne",
  "Whisky",
  "Cognac",
  "Vodka",
  "Gin",
  "Rum",
  "Tequila",
  "Liqueur",
  "Aperitif & Bitters",
  "Beer",
  "Beer & Stout",
  "Soft Drinks",
  "Malt Drinks",
  "Energy Drinks",
  "Juice",
];
