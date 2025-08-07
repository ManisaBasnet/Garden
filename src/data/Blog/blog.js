import Flower_1 from "../../assets/Flower_1.avif";
import Flower_2 from "../../assets/Flower_2.avif";
import Flower_3 from "../../assets/Flower_3.avif";

const blogPosts = [
  {
    id: 1,
    title: "The Language of Flowers: What Your Bouquet Says",
    date: "7/23/2025",
    intro: `Did you know every flower holds a secret message? The Victorians used flowers as a silent language to express emotions that couldn't be spoken aloud. Even today, the symbolism of flowers continues to charm and inspire.`,
    symbolism: [
      { flower: "Roses", meaning: "Red symbolizes passionate love, white represents innocence, and yellow conveys friendship or new beginnings." },
      { flower: "Daisies", meaning: "These cheerful blooms represent purity and new adventures." },
      { flower: "Lilies", meaning: "Often associated with funerals, lilies convey peace, rebirth, and the soul’s return to innocence." },
    ],
    tips: [
      "Combine colors intentionally. Red and white roses together signify unity.",
      "Add herbs like rosemary (remembrance) or lavender (devotion) for extra meaning.",
      "Personalize your bouquet for birthdays, weddings, or anniversaries with symbolic flowers that match the occasion.",
    ],
    trivia: `In ancient Persia, flower arrangements were part of diplomatic messages between rulers.`,
    image: Flower_1,
  },

  {
    id: 2,
    title: "5 Easy Flowers to Grow in Your Balcony Garden",
    date: "7/20/2025",
    intro: `Don't have a backyard? No problem! Your balcony can become a mini paradise with these five low-maintenance, colorful flowers.`,
    flowers: [
      { name: "Petunias", description: "Bloom from spring to frost, available in many colors, and thrive in full sunlight." },
      { name: "Marigolds", description: "Hardy annuals that repel pests and love sunlight. Perfect for beginners." },
      { name: "Pansies", description: "Ideal for cooler seasons, pansies come in bi-colored varieties and are perfect for small containers." },
      { name: "Geraniums", description: "Require minimal watering and produce beautiful blooms throughout the summer." },
      { name: "Begonias", description: "Shade-loving flowers that bloom all summer and are perfect for hanging baskets." },
    ],
    careTips: [
      "Water in the early morning to avoid fungal diseases.",
      "Use a balanced fertilizer every 4 weeks for vibrant blooms.",
      "Deadhead spent flowers to encourage new growth.",
    ],
    image: Flower_2,
  },

  {
    id: 3,
    title: "The Healing Power of Flowers in Aromatherapy",
    date: "7/18/2025",
    intro: `Flowers like lavender, chamomile, and jasmine aren’t just beautiful—they offer healing through scent. Discover how aromatherapy can naturally relieve stress and anxiety.`,
    benefits: [
      { flower: "Lavender", effect: "Promotes relaxation, reduces anxiety, and improves sleep quality." },
      { flower: "Chamomile", effect: "Calms nerves and soothes digestive issues." },
      { flower: "Jasmine", effect: "Boosts mood and relieves stress." },
    ],
    howToUse: [
      "Add a few drops of essential oil to a diffuser during your work or relaxation time.",
      "Use scented bath salts infused with flower extracts for a calming soak.",
      "Apply diluted essential oils to pulse points for quick stress relief.",
    ],
    scientificNote: `Studies show aromatherapy can influence the limbic system, which controls emotions and memory, creating therapeutic benefits.`,
    image: Flower_3,
  },
];

export default blogPosts;
