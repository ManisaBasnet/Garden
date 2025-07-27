// const allProducts = [
//   // PLANTS
//   {
//     id: 1,
//     name: "Peace Lily",
//     price: 22,
//     oldPrice: 35,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/736x/2c/1f/c0/2c1fc011e77f054f56a2992815f8e332.jpg",
//     desc: "Low-light indoor plant with air purifying qualities.",
//     rating: 4.8,
//     reviews: 124,
//   },
//   {
//     id: 2,
//     name: "Snake Plant",
//     price: 18,
//     oldPrice: 25,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/1200x/42/08/9a/42089a0f8af51ae4d21460efcda9bed6.jpg",
//     desc: "Hardy plant, great for oxygen and modern decor.",
//     rating: 4.9,
//     reviews: 89,
//   },
//   {
//     id: 3,
//     name: "ZZ Plant",
//     price: 30,
//     oldPrice: 45,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/1200x/3f/63/aa/3f63aac160ebc3fc3800f432132eb50e.jpg",
//     desc: "Drought-tolerant glossy-leaf houseplant.",
//     rating: 4.7,
//     reviews: 156,
//   },
//   {
//     id: 4,
//     name: "Spider Plant",
//     price: 15,
//     oldPrice: 22,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/1200x/2c/2e/2b/2c2e2b57cefd7a2830a7defd780e7d95.jpg",
//     desc: "Easy to grow, improves indoor air quality.",
//     rating: 4.6,
//     reviews: 78,
//   },
//   {
//     id: 5,
//     name: "Areca Palm",
//     price: 35,
//     oldPrice: 50,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/1200x/68/43/0c/68430c772c68ca98b8d2851d5421fb93.jpg",
//     desc: "Lush tropical palm for corner decor.",
//     rating: 4.8,
//     reviews: 92,
//   },
//   {
//     id: 6,
//     name: "Cactus",
//     price: 10,
//     oldPrice: 15,
//     category: "Plant",
//     image:
//       "https://i.pinimg.com/736x/b8/01/81/b8018103c0865ce078dbba5b8e91e1ae.jpg",
//     desc: "Cute mini cactus in clay pot.",
//     rating: 4.5,
//     reviews: 45,
//   },

//   // VASE
//   {
//     id: 7,
//     name: "Garden Vase",
//     price: 18,
//     oldPrice: 30,
//     category: "Vase",
//     image:
//       "https://i.pinimg.com/1200x/be/d2/73/bed273cff7d22c8539c1cac1e974bba3.jpg",
//     desc: "Elegant ceramic vase for indoor plants.",
//     rating: 4.4,
//     reviews: 67,
//   },
//   {
//     id: 8,
//     name: "Glass Pot",
//     price: 20,
//     oldPrice: 35,
//     category: "Vase",
//     image:
//       "https://i.pinimg.com/1200x/23/40/3e/23403ead7bad0e95b6f25b1be493e529.jpg",
//     desc: "Transparent vase perfect for hydroponics.",
//     rating: 4.6,
//     reviews: 34,
//   },
//   {
//     id: 9,
//     name: "Clay Planter",
//     price: 12,
//     oldPrice: 20,
//     category: "Vase",
//     image:
//       "https://i.pinimg.com/1200x/98/d7/45/98d74531222f13f53847875f07760171.jpg",
//     desc: "Handcrafted terracotta clay pot.",
//     rating: 4.3,
//     reviews: 56,
//   },
//   {
//     id: 10,
//     name: "Marble Vase",
//     price: 25,
//     oldPrice: 40,
//     category: "Vase",
//     image:
//       "https://i.pinimg.com/736x/7b/25/72/7b25720169b26ada2c0c8857d4e255e1.jpg",
//     desc: "Premium finish with marble texture.",
//     rating: 4.7,
//     reviews: 23,
//   },
//   {
//     id: 11,
//     name: "Wall Hanging Vase",
//     price: 15,
//     oldPrice: 25,
//     category: "Vase",
//     image:
//       "https://i.pinimg.com/736x/58/f6/d9/58f6d93bdce4307f82046154ca094573.jpg",
//     desc: "Space-saving hanging vase design.",
//     rating: 4.2,
//     reviews: 41,
//   },

//   // SEEDS
//   {
//     id: 12,
//     name: "Sunflower Seeds",
//     price: 5,
//     oldPrice: 10,
//     category: "Seed",
//     image:
//       "https://i.pinimg.com/1200x/1b/ac/d1/1bacd1e910f6bb162960519932262310.jpg",
//     desc: "Grow bright sunflowers easily.",
//     rating: 4.5,
//     reviews: 189,
//   },
//   {
//     id: 13,
//     name: "Mint Seeds",
//     price: 4,
//     oldPrice: 9,
//     category: "Seed",
//     image:
//       "https://i.pinimg.com/736x/7c/9a/cd/7c9acda34aa81c5e068b0a7931fde5a5.jpg",
//     desc: "Fresh mint leaves for kitchen garden.",
//     rating: 4.6,
//     reviews: 145,
//   },
//   {
//     id: 14,
//     name: "Coriander Seeds",
//     price: 3,
//     oldPrice: 7,
//     category: "Seed",
//     image:
//       "https://i.pinimg.com/1200x/14/4e/1d/144e1d102c2a7f0db1cb900a18894dcd.jpg",
//     desc: "Grow aromatic coriander at home.",
//     rating: 4.4,
//     reviews: 167,
//   },
//   {
//     id: 15,
//     name: "Basil Seeds",
//     price: 6,
//     oldPrice: 10,
//     category: "Seed",
//     image:
//       "https://i.pinimg.com/736x/b3/90/0d/b3900d6a26cc5f53aa687818a0c67b5c.jpg",
//     desc: "Ideal for herbal and medicinal gardens.",
//     rating: 4.7,
//     reviews: 203,
//   },
//   {
//     id: 16,
//     name: "Lettuce Seeds",
//     price: 5,
//     oldPrice: 9,
//     category: "Seed",
//     image:
//       "https://i.pinimg.com/1200x/be/c9/68/bec96873cdd34562f8ea933867818abc.jpg",
//     desc: "Perfect for balcony veggie garden.",
//     rating: 4.3,
//     reviews: 98,
//   },

//   // FLOWERS
//   {
//     id: 17,
//     name: "Rose Plant",
//     price: 20,
//     oldPrice: 30,
//     category: "Flower",
//     image:
//       "https://i.pinimg.com/1200x/6c/6d/2e/6c6d2ef39773103052ad66819740b0e3.jpg",
//     desc: "Classic red rose flowering plant.",
//     rating: 4.8,
//     reviews: 234,
//   },
//   {
//     id: 18,
//     name: "Marigold Plant",
//     price: 12,
//     oldPrice: 18,
//     category: "Flower",
//     image:
//       "https://i.pinimg.com/1200x/f0/08/6d/f0086dc0dc0d317ae1fff8e304a94d7e.jpg",
//     desc: "Bright and festive yellow marigold.",
//     rating: 4.5,
//     reviews: 87,
//   },
//   {
//     id: 19,
//     name: "Petunia Pot",
//     price: 14,
//     oldPrice: 22,
//     category: "Flower",
//     image:
//       "https://i.pinimg.com/736x/ae/40/55/ae405554b5e78643163d39c58494ca27.jpg",
//     desc: "Colorful annual flowering beauty.",
//     rating: 4.6,
//     reviews: 76,
//   },
//   {
//     id: 20,
//     name: "Daisy Pot",
//     price: 10,
//     oldPrice: 16,
//     category: "Flower",
//     image:
//       "https://i.pinimg.com/736x/f4/55/98/f45598179e08c5ac43f20bbcafb87992.jpg",
//     desc: "Simple and pretty white daisy blooms.",
//     rating: 4.4,
//     reviews: 123,
//   },

//   // VEGETABLES
//   {
//     id: 21,
//     name: "Tomato Plant",
//     price: 12,
//     oldPrice: 20,
//     category: "Vegetables",
//     image:
//       "https://i.pinimg.com/736x/14/e2/b4/14e2b4891bc1dae189eb0529c39421cd.jpg",
//     desc: "Fresh tomato plant for terrace garden.",
//     rating: 4.7,
//     reviews: 156,
//   },
//   {
//     id: 22,
//     name: "Chili Plant",
//     price: 8,
//     oldPrice: 14,
//     category: "Vegetables",
//     image:
//       "https://i.pinimg.com/736x/b1/35/d4/b135d4cdae136b94cd7f317c89fcdcc4.jpg",
//     desc: "Hot green chili plant for spicy lovers.",
//     rating: 4.5,
//     reviews: 89,
//   },
//   {
//     id: 23,
//     name: "Spinach Bundle",
//     price: 6,
//     oldPrice: 10,
//     category: "Vegetables",
//     image:
//       "https://i.pinimg.com/736x/a8/a2/b0/a8a2b059f337957982bb287c051dc01f.jpg",
//     desc: "Grow leafy greens on your window sill.",
//     rating: 4.3,
//     reviews: 67,
//   },
//   {
//     id: 24,
//     name: "Carrot Pot",
//     price: 10,
//     oldPrice: 16,
//     category: "Vegetables",
//     image:
//       "https://i.pinimg.com/736x/53/16/4e/53164e2996ce9e5fd6498fb74000862c.jpg",
//     desc: "Grow crunchy carrots organically.",
//     rating: 4.6,
//     reviews: 98,
//   },
// ];

// export default allProducts


export const  allProducts = [
  // PLANTS
  {
    id: 1,
    name: "Peace Lily",
    price: 22,
    oldPrice: 35,
    category: "Plant",
    image:
      "https://i.pinimg.com/736x/2c/1f/c0/2c1fc011e77f054f56a2992815f8e332.jpg",
    images: [
      "https://i.pinimg.com/736x/2c/1f/c0/2c1fc011e77f054f56a2992815f8e332.jpg",
      "https://i.pinimg.com/736x/b2/23/e8/b223e8e2e28e4e9b9c0f9a2e6e3c0b0b.jpg", // Example: Peace Lily in a white pot
      "https://i.pinimg.com/736x/5f/1b/3c/5f1b3c8f8d9c2e0e4c6c9e0d1d2c2f7c.jpg", // Example: Close-up of Peace Lily flower
    ],
    desc: "Low-light indoor plant with air purifying qualities.",
    rating: 4.8,
    reviews: 124,
    features: [
      "Excellent air purifier",
      "Requires low to medium light",
      "Blooms beautiful white flowers",
      "Easy to care for",
      "Pet-friendly (non-toxic)"
    ]
  },
  {
    id: 2,
    name: "Snake Plant",
    price: 18,
    oldPrice: 25,
    category: "Plant",
    image:
      "https://i.pinimg.com/1200x/42/08/9a/42089a0f8af51ae4d21460efcda9bed6.jpg",
    images: [
      "https://i.pinimg.com/1200x/42/08/9a/42089a0f8af51ae4d21460efcda9bed6.jpg",
      "https://i.pinimg.com/736x/8f/3e/2a/8f3e2a8f8e0d4c8e7e1b7f0e3e2b2c3a.jpg", // Example: Tall snake plant in modern decor
      "https://i.pinimg.com/736x/1a/0d/1c/1a0d1c1c1c1c1c1c1c1c1c1c1c1c1c1c.jpg", // Example: Close-up of snake plant leaves
    ],
    desc: "Hardy plant, great for oxygen and modern decor.",
    rating: 4.9,
    reviews: 89,
    features: [
      "Extremely hardy and low maintenance",
      "Converts CO2 to oxygen at night",
      "Ideal for beginners",
      "Modern and sleek aesthetic",
      "Drought tolerant"
    ]
  },
  {
    id: 3,
    name: "ZZ Plant",
    price: 30,
    oldPrice: 45,
    category: "Plant",
    image:
      "https://i.pinimg.com/1200x/3f/63/aa/3f63aac160ebc3fc3800f432132eb50e.jpg",
    images: [
      "https://i.pinimg.com/1200x/3f/63/aa/3f63aac160ebc3fc3800f432132eb50e.jpg",
      "https://i.pinimg.com/736x/e4/f0/2c/e4f02c0d9a6f1a0d9b8f0d8a0c0a0d0c.jpg", // Example: ZZ plant in a terracotta pot
      "https://i.pinimg.com/736x/a2/3b/4c/a23b4c9b9b9b9b9b9b9b9b9b9b9b9b9b.jpg", // Example: Close-up of glossy ZZ leaves
    ],
    desc: "Drought-tolerant glossy-leaf houseplant.",
    rating: 4.7,
    reviews: 156,
    features: [
      "Tolerates low light and drought conditions",
      "Thick, waxy, deep green leaves",
      "Very resilient and forgiving plant",
      "Perfect for busy individuals",
      "Air-purifying qualities"
    ]
  },
  {
    id: 4,
    name: "Spider Plant",
    price: 15,
    oldPrice: 22,
    category: "Plant",
    image:
      "https://i.pinimg.com/1200x/2c/2e/2b/2c2e2b57cefd7a2830a7defd780e7d95.jpg",
    images: [
      "https://i.pinimg.com/1200x/2c/2e/2b/2c2e2b57cefd7a2830a7defd780e7d95.jpg",
      "https://i.pinimg.com/736x/1c/2a/3b/1c2a3b4c4c4c4c4c4c4c4c4c4c4c4c4c.jpg", // Example: Spider plant with 'babies'
      "https://i.pinimg.com/736x/5e/6d/7f/5e6d7f7f7f7f7f7f7f7f7f7f7f7f7f7f.jpg", // Example: Spider plant in a hanging basket
    ],
    desc: "Easy to grow, improves indoor air quality.",
    rating: 4.6,
    reviews: 78,
    features: [
      "Very easy to grow and propagate",
      "Produces 'spiderettes' (baby plants)",
      "Excellent for hanging baskets",
      "Removes toxins from the air",
      "Safe for pets"
    ]
  },
  {
    id: 5,
    name: "Areca Palm",
    price: 35,
    oldPrice: 50,
    category: "Plant",
    image:
      "https://i.pinimg.com/1200x/68/43/0c/68430c772c68ca98b8d2851d5421fb93.jpg",
    images: [
      "https://i.pinimg.com/1200x/68/43/0c/68430c772c68ca98b8d2851d5421fb93.jpg",
      "https://i.pinimg.com/736x/7f/1a/2d/7f1a2d2d2d2d2d2d2d2d2d2d2d2d2d2d.jpg", // Example: Areca palm in a living room corner
      "https://i.pinimg.com/736x/3e/4c/5d/3e4c5d5e5d5e5d5e5d5e5d5e5d5e5d5e.jpg", // Example: Close-up of areca palm fronds
    ],
    desc: "Lush tropical palm for corner decor.",
    rating: 4.8,
    reviews: 92,
    features: [
      "Adds a tropical touch to any room",
      "Effective humidifier",
      "Filters harmful chemicals from the air",
      "Relatively low maintenance",
      "Non-toxic to pets"
    ]
  },
  {
    id: 6,
    name: "Cactus",
    price: 10,
    oldPrice: 15,
    category: "Plant",
    image:
      "https://i.pinimg.com/736x/b8/01/81/b8018103c0865ce078dbba5b8e91e1ae.jpg",
    images: [
      "https://i.pinimg.com/736x/b8/01/81/b8018103c0865ce078dbba5b8e91e1ae.jpg",
      "https://i.pinimg.com/736x/a1/b2/c3/a1b2c3c3c3c3c3c3c3c3c3c3c3c3c3c3.jpg", // Example: Assortment of mini cacti
      "https://i.pinimg.com/736x/c5/d6/e7/c5d6e7e7e7e7e7e7e7e7e7e7e7e7e7e7.jpg", // Example: Cactus in a decorative pot
    ],
    desc: "Cute mini cactus in clay pot.",
    rating: 4.5,
    reviews: 45,
    features: [
      "Extremely low water requirements",
      "Perfect for sunny windowsills",
      "Variety of unique shapes and sizes",
      "Minimal care needed",
      "Drought-resistant"
    ]
  },

  // VASE
  {
    id: 7,
    name: "Garden Vase",
    price: 18,
    oldPrice: 30,
    category: "Vase",
    image:
      "https://i.pinimg.com/1200x/be/d2/73/bed273cff7d22c8539c1cac1e974bba3.jpg",
    images: [
      "https://i.pinimg.com/1200x/be/d2/73/bed273cff7d22c8539c1cac1e974bba3.jpg",
      "https://i.pinimg.com/736x/d4/e5/f6/d4e5f6f6f6f6f6f6f6f6f6f6f6f6f6f6.jpg", // Example: Garden vase with flowers
      "https://i.pinimg.com/736x/e8/9f/c0/e89fc0c0c0c0c0c0c0c0c0c0c0c0c0c0.jpg", // Example: Close-up of vase texture
    ],
    desc: "Elegant ceramic vase for indoor plants.",
    rating: 4.4,
    reviews: 67,
    features: [
      "High-quality ceramic material",
      "Drainage hole for plant health",
      "Smooth, matte finish",
      "Suitable for indoor and outdoor use",
      "Timeless design"
    ]
  },
  {
    id: 8,
    name: "Glass Pot",
    price: 20,
    oldPrice: 35,
    category: "Vase",
    image:
      "https://i.pinimg.com/1200x/23/40/3e/23403ead7bad0e95b6f25b1be493e529.jpg",
    images: [
      "https://i.pinimg.com/1200x/23/40/3e/23403ead7bad0e95b6f25b1be493e529.jpg",
      "https://i.pinimg.com/736x/b7/c1/d2/b7c1d2d2d2d2d2d2d2d2d2d2d2d2d2d2.jpg", // Example: Glass pot with roots visible
      "https://i.pinimg.com/736x/f9/a0/b1/f9a0b1b1b1b1b1b1b1b1b1b1b1b1b1b1.jpg", // Example: Glass pot with water and plant
    ],
    desc: "Transparent vase perfect for hydroponics.",
    rating: 4.6,
    reviews: 34,
    features: [
      "Clear glass for root observation",
      "Ideal for hydroponic systems",
      "Modern and minimalist aesthetic",
      "Durable and easy to clean",
      "Versatile for various plant types"
    ]
  },
  {
    id: 9,
    name: "Clay Planter",
    price: 12,
    oldPrice: 20,
    category: "Vase",
    image:
      "https://i.pinimg.com/1200x/98/d7/45/98d74531222f13f53847875f07760171.jpg",
    images: [
      "https://i.pinimg.com/1200x/98/d7/45/98d74531222f13f53847875f07760171.jpg",
      "https://i.pinimg.com/736x/2e/3f/4c/2e3f4c4c4c4c4c4c4c4c4c4c4c4c4c4c.jpg", // Example: Clay planter with a succulent
      "https://i.pinimg.com/736x/7d/8e/9f/7d8e9f9f9f9f9f9f9f9f9f9f9f9f9f9f.jpg", // Example: Close-up of clay texture
    ],
    desc: "Handcrafted terracotta clay pot.",
    rating: 4.3,
    reviews: 56,
    features: [
      "Made from natural terracotta clay",
      "Porous material for healthy root aeration",
      "Classic and rustic appeal",
      "Comes with drainage hole and saucer",
      "Suitable for outdoor use"
    ]
  },
  {
    id: 10,
    name: "Marble Vase",
    price: 25,
    oldPrice: 40,
    category: "Vase",
    image:
      "https://i.pinimg.com/736x/7b/25/72/7b25720169b26ada2c0c8857d4e255e1.jpg",
    images: [
      "https://i.pinimg.com/736x/7b/25/72/7b25720169b26ada2c0c8857d4e255e1.jpg",
      "https://i.pinimg.com/736x/1a/2b/3c/1a2b3c3c3c3c3c3c3c3c3c3c3c3c3c3c.jpg", // Example: Marble vase with a single stem flower
      "https://i.pinimg.com/736x/5f/6g/7h/5f6g7h7h7h7h7h7h7h7h7h7h7h7h7h7h.jpg", // Example: Close-up of marble pattern
    ],
    desc: "Premium finish with marble texture.",
    rating: 4.7,
    reviews: 23,
    features: [
      "Luxurious marble texture finish",
      "Adds a touch of elegance to any space",
      "Durable and heavy-duty construction",
      "Perfect for displaying floral arrangements",
      "Easy to clean surface"
    ]
  },
  {
    id: 11,
    name: "Wall Hanging Vase",
    price: 15,
    oldPrice: 25,
    category: "Vase",
    image:
      "https://i.pinimg.com/736x/58/f6/d9/58f6d93bdce4307f82046154ca094573.jpg",
    images: [
      "https://i.pinimg.com/736x/58/f6/d9/58f6d93bdce4307f82046154ca094573.jpg",
      "https://i.pinimg.com/736x/7e/8f/9g/7e8f9g9g9g9g9g9g9g9g9g9g9g9g9g9g.jpg", // Example: Wall hanging vase with string of pearls
      "https://i.pinimg.com/736x/2b/3c/4d/2b3c4d4d4d4d4d4d4d4d4d4d4d4d4d4d.jpg", // Example: Multiple wall hanging vases on a wall
    ],
    desc: "Space-saving hanging vase design.",
    rating: 4.2,
    reviews: 41,
    features: [
      "Space-saving wall-mounted design",
      "Ideal for small apartments or offices",
      "Easy to install and maintain",
      "Adds a unique vertical element to decor",
      "Suitable for succulents or air plants"
    ]
  },

  // SEEDS
  {
    id: 12,
    name: "Sunflower Seeds",
    price: 5,
    oldPrice: 10,
    category: "Seed",
    image:
      "https://i.pinimg.com/1200x/1b/ac/d1/1bacd1e910f6bb162960519932262310.jpg",
    images: [
      "https://i.pinimg.com/1200x/1b/ac/d1/1bacd1e910f6bb162960519932262310.jpg",
      "https://i.pinimg.com/736x/3d/4e/5f/3d4e5f5f5f5f5f5f5f5f5f5f5f5f5f5f.jpg", // Example: Packet of sunflower seeds
      "https://i.pinimg.com/736x/6c/7d/8e/6c7d8e8e8e8e8e8e8e8e8e8e8e8e8e8e.jpg", // Example: Sprouting sunflower seeds
    ],
    desc: "Grow bright sunflowers easily.",
    rating: 4.5,
    reviews: 189,
    features: [
      "High germination rate",
      "Produces vibrant yellow sunflowers",
      "Attracts pollinators to your garden",
      "Great for bird feed or snacking",
      "Easy to sow and grow"
    ]
  },
  {
    id: 13,
    name: "Mint Seeds",
    price: 4,
    oldPrice: 9,
    category: "Seed",
    image:
      "https://i.pinimg.com/736x/7c/9a/cd/7c9acda34aa81c5e068b0a7931fde5a5.jpg",
    images: [
      "https://i.pinimg.com/736x/7c/9a/cd/7c9acda34aa81c5e068b0a7931fde5a5.jpg",
      "https://i.pinimg.com/736x/8e/9f/a0/8e9fa0a0a0a0a0a0a0a0a0a0a0a0a0a0.jpg", // Example: Mint leaves in a bundle
      "https://i.pinimg.com/736x/1d/2e/3f/1d2e3f3f3f3f3f3f3f3f3f3f3f3f3f3f.jpg", // Example: Growing mint in a pot
    ],
    desc: "Fresh mint leaves for kitchen garden.",
    rating: 4.6,
    reviews: 145,
    features: [
      "Aromatic and flavorful herb",
      "Perfect for teas, cocktails, and cooking",
      "Easy to grow in pots or garden beds",
      "Repels some garden pests",
      "Fast-growing and prolific"
    ]
  },
  {
    id: 14,
    name: "Coriander Seeds",
    price: 3,
    oldPrice: 7,
    category: "Seed",
    image:
      "https://i.pinimg.com/1200x/14/4e/1d/144e1d102c2a7f0db1cb900a18894dcd.jpg",
    images: [
      "https://i.pinimg.com/1200x/14/4e/1d/144e1d102c2a7f0db1cb900a18894dcd.jpg",
      "https://i.pinimg.com/736x/4d/5e/6f/4d5e6f6f6f6f6f6f6f6f6f6f6f6f6f6f.jpg", // Example: Coriander seeds in a bowl
      "https://i.pinimg.com/736x/7e/8f/9g/7e8f9g9g9g9g9g9g9g9g9g9g9g9g9g9g.jpg", // Example: Fresh coriander plant
    ],
    desc: "Grow aromatic coriander at home.",
    rating: 4.4,
    reviews: 167,
    features: [
      "Dual-purpose herb (leaves and seeds)",
      "Adds fresh flavor to various cuisines",
      "Relatively quick to harvest",
      "Can be grown indoors or outdoors",
      "High yield potential"
    ]
  },
  {
    id: 15,
    name: "Basil Seeds",
    price: 6,
    oldPrice: 10,
    category: "Seed",
    image:
      "https://i.pinimg.com/736x/b3/90/0d/b3900d6a26cc5f53aa687818a0c67b5c.jpg",
    images: [
      "https://i.pinimg.com/736x/b3/90/0d/b3900d6a26cc5f53aa687818a0c67b5c.jpg",
      "https://i.pinimg.com/736x/1d/2f/3d/1d2f3d3d3d3d3d3d3d3d3d3d3d3d3d3d.jpg", // Example: Fresh basil leaves
      "https://i.pinimg.com/736x/5e/6f/7h/5e6f7h7h7h7h7h7h7h7h7h7h7h7h7h7h.jpg", // Example: Basil growing in a garden
    ],
    desc: "Ideal for herbal and medicinal gardens.",
    rating: 4.7,
    reviews: 203,
    features: [
      "Sweet and aromatic leaves",
      "Essential for Italian and Asian dishes",
      "Easy to grow from seed",
      "Can be grown indoors on a windowsill",
      "Attracts beneficial insects"
    ]
  }
]

// export default allProducts