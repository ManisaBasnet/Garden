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
      "https://i.pinimg.com/736x/2c/1f/c0/2c1fc011e77f054f56a2992815f8e332.jpg",
      "https://i.pinimg.com/736x/2c/1f/c0/2c1fc011e77f054f56a2992815f8e332.jpg",
       // Example: Close-up of Peace Lily flower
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
      "https://i.pinimg.com/1200x/42/08/9a/42089a0f8af51ae4d21460efcda9bed6.jpg",
      "https://i.pinimg.com/1200x/42/08/9a/42089a0f8af51ae4d21460efcda9bed6.jpg",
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
      "https://i.pinimg.com/1200x/3f/63/aa/3f63aac160ebc3fc3800f432132eb50e.jpg",
      "https://i.pinimg.com/1200x/3f/63/aa/3f63aac160ebc3fc3800f432132eb50e.jpg",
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
      "https://i.pinimg.com/1200x/2c/2e/2b/2c2e2b57cefd7a2830a7defd780e7d95.jpg",
      "https://i.pinimg.com/1200x/2c/2e/2b/2c2e2b57cefd7a2830a7defd780e7d95.jpg",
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
      "https://i.pinimg.com/1200x/68/43/0c/68430c772c68ca98b8d2851d5421fb93.jpg",
      "https://i.pinimg.com/1200x/68/43/0c/68430c772c68ca98b8d2851d5421fb93.jpg",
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
      "https://i.pinimg.com/736x/b8/01/81/b8018103c0865ce078dbba5b8e91e1ae.jpg",
      "https://i.pinimg.com/736x/b8/01/81/b8018103c0865ce078dbba5b8e91e1ae.jpg",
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
      "https://i.pinimg.com/1200x/be/d2/73/bed273cff7d22c8539c1cac1e974bba3.jpg",
      "https://i.pinimg.com/1200x/be/d2/73/bed273cff7d22c8539c1cac1e974bba3.jpg",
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
      "https://i.pinimg.com/1200x/23/40/3e/23403ead7bad0e95b6f25b1be493e529.jpg",
      "https://i.pinimg.com/1200x/23/40/3e/23403ead7bad0e95b6f25b1be493e529.jpg",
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
      "https://i.pinimg.com/1200x/98/d7/45/98d74531222f13f53847875f07760171.jpg",
      "https://i.pinimg.com/1200x/98/d7/45/98d74531222f13f53847875f07760171.jpg",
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
      "https://i.pinimg.com/736x/7b/25/72/7b25720169b26ada2c0c8857d4e255e1.jpg",
      "https://i.pinimg.com/736x/7b/25/72/7b25720169b26ada2c0c8857d4e255e1.jpg",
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
      "https://i.pinimg.com/736x/58/f6/d9/58f6d93bdce4307f82046154ca094573.jpg",
      "https://i.pinimg.com/736x/58/f6/d9/58f6d93bdce4307f82046154ca094573.jpg",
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
      "https://i.pinimg.com/1200x/1b/ac/d1/1bacd1e910f6bb162960519932262310.jpg",
      "https://i.pinimg.com/1200x/1b/ac/d1/1bacd1e910f6bb162960519932262310.jpg",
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
      "https://i.pinimg.com/736x/7c/9a/cd/7c9acda34aa81c5e068b0a7931fde5a5.jpg",
      "https://i.pinimg.com/736x/7c/9a/cd/7c9acda34aa81c5e068b0a7931fde5a5.jpg",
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
      "https://i.pinimg.com/1200x/14/4e/1d/144e1d102c2a7f0db1cb900a18894dcd.jpg",
      "https://i.pinimg.com/1200x/14/4e/1d/144e1d102c2a7f0db1cb900a18894dcd.jpg",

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
      "https://i.pinimg.com/736x/b3/90/0d/b3900d6a26cc5f53aa687818a0c67b5c.jpg",
      "https://i.pinimg.com/736x/b3/90/0d/b3900d6a26cc5f53aa687818a0c67b5c.jpg",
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