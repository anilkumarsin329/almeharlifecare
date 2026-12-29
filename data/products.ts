import { rupees } from "@/lib/format";
import type { Faq, LabelIngredient, Product, ProductImage } from "@/lib/types";

/**
 * Mock catalogue. Names, sizes, prices and compare-at prices were taken from
 * almeharlifecare.in on 29 December 2026. Ingredient lists were read from the
 * product pages and from the pack labels photographed there. Benefit claims
 * printed on packs and banners are intentionally left out.
 */

const CUTOUT = { width: 1200, height: 1500, kind: "cutout" } as const;

const cutout = (file: string, altText: string): ProductImage => ({
  url: `/images/products/${file}.webp`,
  altText,
  ...CUTOUT,
});

const photo = (
  url: string,
  altText: string,
  width: number,
  height: number,
): ProductImage => ({ url, altText, width, height, kind: "photo" });

const deliveryFaqs: Faq[] = [
  {
    question: "How long does delivery take?",
    answer:
      "The published estimate is 5–7 business days, depending on your location and the courier. Tracking details are shared once an order is dispatched, wherever tracking is available.",
  },
  {
    question: "Can I pay by Cash on Delivery?",
    answer:
      "Yes, Cash on Delivery is offered where available. Any other payment options will appear at checkout once they are active.",
  },
  {
    question: "Can I return an opened product?",
    answer:
      "No. For hygiene and safety reasons, opened or used products cannot be returned. If yours arrives damaged, defective or incorrect, contact us with your order details and clear photographs or an unboxing video.",
  },
];

const wellnessGuidance = [
  "Follow the directions printed on the pack you receive, or as directed by your physician.",
  "Speak to a qualified practitioner before use if you are pregnant, nursing, taking medication or managing a health condition.",
  "Store in a cool, dry place with the lid tightly closed, out of reach of children.",
];

const capsuleHerbs: LabelIngredient[] = [
  { name: "Shilajit", amount: "200 mg" },
  { name: "Safed Musli", amount: "150 mg" },
  { name: "Gokshura", amount: "150 mg" },
  { name: "Ashwagandha", amount: "125 mg" },
  { name: "Akarkara", amount: "100 mg" },
  { name: "Jaiphal", amount: "75 mg" },
  { name: "Kaunch Beej", amount: "75 mg" },
  { name: "Shatavari", amount: "75 mg" },
  { name: "Vidarikand", amount: "50 mg" },
  { name: "Salam Mishri", amount: "50 mg" },
  { name: "Punarnava", amount: "50 mg" },
  { name: "Jatamansi", amount: "50 mg" },
  { name: "Amla", amount: "50 mg" },
  { name: "Mulethi", amount: "50 mg" },
  { name: "Giloy", amount: "50 mg" },
  { name: "Shuddha Shilajit", amount: "25 mg" },
  { name: "Kesar", amount: "20 mg" },
  { name: "Banslochan", amount: "20 mg" },
  { name: "Pippali", amount: "20 mg" },
  { name: "Lavang", amount: "20 mg" },
];

const capsuleOther =
  "Other ingredients: vegetable capsule shell (HPMC), talc, magnesium stearate (INS 470(i)), microcrystalline cellulose (INS 460(i)).";

const shampooHerbs: LabelIngredient[] = [
  { name: "Amla" },
  { name: "Reetha" },
  { name: "Shikakai" },
  { name: "Brahmi" },
  { name: "Bhringraj" },
  { name: "Methi" },
  { name: "Rose" },
  { name: "Rosemary" },
  { name: "Aloe vera" },
];

/** The live page also lists "Dhaiphala" and "Hapia"; spelling unconfirmed. */
const hairOilHerbs: LabelIngredient[] = [
  { name: "Neem" },
  { name: "Methi" },
  { name: "Hibiscus" },
  { name: "Amla" },
  { name: "Kalonji" },
  { name: "Jatamansi" },
  { name: "Rasout" },
  { name: "Til (sesame)" },
];

const brandSpec = { label: "Brand", value: "AL MEHAR LIFE CARE" };

export const products: Product[] = [
  {
    id: "mock-al-majoon-e-josh",
    handle: "al-majoon-e-josh",
    title: "AL-MAJOON-E-JOSH",
    shortTitle: "AL-MAJOON-E-JOSH",
    size: "200 g",
    collection: "health-wellness",
    price: rupees(1399),
    compareAtPrice: rupees(2000),
    availableForSale: true,
    bestSeller: true,
    summary: "A traditional-style herbal majoon in a 200 g jar.",
    description: [
      "AL-MAJOON-E-JOSH is a herbal majoon: a thick, spoonable preparation in which powdered herbs and spices are bound in a honey or sugar syrup base.",
      "The label lists fifteen ingredient groups, among them ashwagandha, safed musli, shatavari, saffron and cardamom.",
    ],
    images: [
      cutout("al-majoon-e-josh", "AL-MAJOON-E-JOSH 200 g jar, black with a gold lid"),
      photo(
        "/images/products/al-majoon-e-josh-studio.webp",
        "AL-MAJOON-E-JOSH jar under warm studio light",
        1122,
        1402,
      ),
      photo(
        "/images/products/al-majoon-e-josh-label.webp",
        "Back label of the AL-MAJOON-E-JOSH jar showing its ingredients and composition",
        1122,
        1402,
      ),
    ],
    ingredientsIntro: "As listed under Key Ingredients & Composition on the jar.",
    ingredients: [
      { name: "Ashwagandha", amount: "250 mg" },
      { name: "Honey / sugar syrup", amount: "250 mg" },
      { name: "Safed Musli", amount: "200 mg" },
      { name: "Kaunch Beej", amount: "200 mg" },
      { name: "Shatavari", amount: "200 mg" },
      { name: "Gokshura", amount: "200 mg" },
      { name: "Salab Misri & Salab Panja", amount: "200 mg" },
      { name: "Behman Safed & Surkh", amount: "200 mg" },
      { name: "Vidarikand", amount: "200 mg" },
      { name: "Akarkara", amount: "150 mg" },
      { name: "Clove & Cinnamon", amount: "150 mg" },
      { name: "Cardamom & Bay Leaf", amount: "100 mg" },
      { name: "Shuddha Shilajit", amount: "100 mg" },
      { name: "Bhasma / Kushta", amount: "100 mg" },
      { name: "Saffron", amount: "50 mg" },
    ],
    otherIngredients:
      "Bhasma and kushta are traditional calcined mineral preparations. Ask your practitioner whether they are suitable for you.",
    howToUse: wellnessGuidance,
    specifications: [
      brandSpec,
      { label: "Net quantity", value: "200 g" },
      { label: "Format", value: "Majoon (herbal paste)" },
      { label: "Pack", value: "1 jar" },
      { label: "MRP on pack", value: "₹2,000, inclusive of all taxes" },
    ],
    faqs: [
      {
        question: "What is a majoon?",
        answer:
          "A majoon is a semi-solid preparation from the Unani and Ayurvedic traditions. Powdered ingredients are mixed into honey or a sugar syrup and taken by the spoon.",
      },
      ...deliveryFaqs,
    ],
    related: [
      "azam-e-gold-premium-wellness-capsules",
      "azam-e-gold-complete-combo-pack",
      "azam-e-gold-premium-oil",
    ],
  },
  {
    id: "mock-azam-e-gold-complete-combo-pack",
    handle: "azam-e-gold-complete-combo-pack",
    title: "AZAM-E-GOLD Complete Combo Pack",
    shortTitle: "AZAM-E-GOLD Combo",
    size: "30 capsules + 30 ml oil",
    collection: "health-wellness",
    price: rupees(1499),
    compareAtPrice: rupees(2999),
    availableForSale: true,
    bestSeller: true,
    summary: "AZAM-E-GOLD Capsules and Premium Oil, together in one pack.",
    description: [
      "The Complete Combo Pack brings the two AZAM-E-GOLD products together: a bottle of 30 capsules and a 30 ml bottle of Premium Oil with a dropper.",
      "It is the simplest way to order both at once, in matching black and gold packaging.",
    ],
    includes: ["AZAM-E-GOLD Capsules, 30 capsules", "AZAM-E-GOLD Premium Oil, 30 ml"],
    images: [
      cutout(
        "azam-e-gold-combo",
        "AZAM-E-GOLD capsule bottle beside the AZAM-E-GOLD oil dropper bottle",
      ),
      photo(
        "/images/products/azam-e-gold-combo-studio.webp",
        "AZAM-E-GOLD oil and capsules photographed against black and gold",
        1122,
        1402,
      ),
      photo(
        "/images/products/azam-e-gold-combo-label.webp",
        "AZAM-E-GOLD oil beside the back label of the capsule bottle",
        1122,
        1402,
      ),
    ],
    ingredientsIntro: "Each capsule contains, as listed on the capsule label:",
    ingredients: capsuleHerbs,
    otherIngredients: `${capsuleOther} The ingredient list for the oil is printed on its pack.`,
    howToUse: wellnessGuidance,
    specifications: [
      brandSpec,
      { label: "Capsules", value: "30 capsules" },
      { label: "Premium Oil", value: "30 ml" },
      { label: "Pack", value: "2 products" },
    ],
    faqs: [
      {
        question: "What is included in the combo?",
        answer:
          "One bottle of AZAM-E-GOLD Capsules (30 capsules) and one bottle of AZAM-E-GOLD Premium Oil (30 ml).",
      },
      ...deliveryFaqs,
    ],
    related: [
      "azam-e-gold-premium-wellness-capsules",
      "azam-e-gold-premium-oil",
      "al-majoon-e-josh",
    ],
  },
  {
    id: "mock-azam-e-gold-premium-oil",
    handle: "azam-e-gold-premium-oil",
    title: "AZAM-E-GOLD Premium Oil",
    shortTitle: "AZAM-E-GOLD Oil",
    size: "30 ml",
    collection: "health-wellness",
    price: rupees(699),
    compareAtPrice: rupees(999),
    availableForSale: true,
    bestSeller: true,
    summary: "A personal care oil in a 30 ml amber dropper bottle.",
    description: [
      "AZAM-E-GOLD Premium Oil is a personal care oil presented in an amber bottle with a dropper, so you can measure out a few drops at a time.",
      "The label identifies it as a Unani medicine.",
    ],
    images: [
      cutout("azam-e-gold-oil", "AZAM-E-GOLD Premium Oil 30 ml amber dropper bottle"),
      photo(
        "/images/products/azam-e-gold-combo-studio.webp",
        "AZAM-E-GOLD Premium Oil pictured with AZAM-E-GOLD Capsules, sold separately",
        1122,
        1402,
      ),
    ],
    ingredientsIntro:
      "We have not published this ingredient list yet. Please read the pack, or contact us before ordering.",
    ingredients: [],
    howToUse: wellnessGuidance,
    specifications: [
      brandSpec,
      { label: "Net quantity", value: "30 ml" },
      { label: "Format", value: "Oil with dropper" },
      { label: "Marked on label", value: "Unani medicine" },
      { label: "Pack", value: "1 bottle" },
    ],
    faqs: deliveryFaqs,
    related: [
      "azam-e-gold-complete-combo-pack",
      "azam-e-gold-premium-wellness-capsules",
      "al-majoon-e-josh",
    ],
  },
  {
    id: "mock-big-hair-complete-combo",
    handle: "big-hair-complete-combo",
    title: "BIG Hair Complete Combo",
    shortTitle: "BIG Hair Combo",
    size: "Shampoo 200 ml + Oil 100 ml",
    collection: "hair-care",
    price: rupees(849),
    compareAtPrice: rupees(2000),
    availableForSale: true,
    bestSeller: true,
    summary: "BIG Hair Herbal Shampoo and Herbal Oil, paired for wash day.",
    description: [
      "The Complete Combo pairs BIG Hair Herbal Shampoo with BIG Hair Herbal Oil, so your oiling and washing routine comes in one pack.",
      "The shampoo is made with amla, reetha, shikakai, brahmi and bhringraj. The oil is made with neem, methi, hibiscus, amla and kalonji.",
    ],
    includes: ["BIG Hair Herbal Shampoo, 200 ml", "BIG Hair Herbal Oil, 100 ml"],
    images: [
      cutout("big-hair-combo", "BIG Hair Herbal Oil and BIG Hair Herbal Shampoo bottles"),
      photo(
        "/images/products/big-hair-combo-studio.webp",
        "BIG Hair shampoo and oil surrounded by amla, bark and flowers",
        1214,
        1295,
      ),
      photo(
        "/images/lifestyle/big-hair-oil-ritual.webp",
        "A woman pouring BIG Hair Herbal Oil onto her hair",
        1024,
        1536,
      ),
      photo(
        "/images/lifestyle/big-hair-shampoo-ritual.webp",
        "A woman lathering BIG Hair Herbal Shampoo into her hair",
        1024,
        1536,
      ),
    ],
    ingredientsIntro: "As named on the product pages, for the shampoo and the oil together:",
    ingredients: [
      ...shampooHerbs,
      ...hairOilHerbs.filter(
        ({ name }) => !shampooHerbs.some((herb) => herb.name === name),
      ),
    ],
    otherIngredients: "Both products contain other ingredients, listed on each pack.",
    howToUse: [
      "Massage the herbal oil into your scalp and lengths.",
      "Leave it on, then wash out with the herbal shampoo and rinse well.",
      "Follow the directions on each pack. For external use only; avoid contact with eyes.",
    ],
    specifications: [
      brandSpec,
      { label: "Herbal Shampoo", value: "200 ml" },
      { label: "Herbal Oil", value: "100 ml" },
      { label: "Total quantity", value: "300 ml" },
      { label: "Pack", value: "2 products" },
    ],
    faqs: [
      {
        question: "Can I buy the shampoo and oil separately?",
        answer:
          "Yes. BIG Hair Herbal Shampoo (200 ml) and BIG Hair Herbal Oil (100 ml) are also sold on their own.",
      },
      ...deliveryFaqs,
    ],
    related: ["big-hair-herbal-shampoo", "big-hair-herbal-oil", "al-majoon-e-josh"],
  },
  {
    id: "mock-azam-e-gold-premium-wellness-capsules",
    handle: "azam-e-gold-premium-wellness-capsules",
    title: "AZAM-E-GOLD Premium Wellness Capsules",
    shortTitle: "AZAM-E-GOLD Capsules",
    size: "30 capsules",
    collection: "health-wellness",
    price: rupees(999),
    compareAtPrice: rupees(2000),
    availableForSale: true,
    bestSeller: false,
    summary: "Twenty label-listed herbs and minerals in a bottle of 30 capsules.",
    description: [
      "AZAM-E-GOLD Premium Wellness Capsules come in a bottle of 30. The label describes them as an Ayurvedic proprietary medicine and gives the quantity of every herb per capsule.",
      "Shilajit, safed musli, gokshura and ashwagandha are the four largest entries on the list.",
    ],
    images: [
      cutout("azam-e-gold-capsules", "AZAM-E-GOLD Capsules bottle, black with a gold lid"),
      photo(
        "/images/products/azam-e-gold-capsules-label.webp",
        "Back label of AZAM-E-GOLD Capsules showing the composition per capsule",
        980,
        1420,
      ),
    ],
    ingredientsIntro: "Each capsule contains, as listed on the label:",
    ingredients: capsuleHerbs,
    otherIngredients: capsuleOther,
    howToUse: wellnessGuidance,
    specifications: [
      brandSpec,
      { label: "Net quantity", value: "30 capsules" },
      { label: "Marked on label", value: "Ayurvedic proprietary medicine" },
      { label: "Capsule shell", value: "Vegetable (HPMC)" },
      { label: "MRP on pack", value: "₹2,000, inclusive of all taxes" },
    ],
    faqs: [
      {
        question: "Are the capsule shells vegetarian?",
        answer: "The label lists a vegetable capsule shell made from HPMC.",
      },
      ...deliveryFaqs,
    ],
    related: [
      "azam-e-gold-complete-combo-pack",
      "azam-e-gold-premium-oil",
      "al-majoon-e-josh",
    ],
  },
  {
    id: "mock-big-hair-herbal-shampoo",
    handle: "big-hair-herbal-shampoo",
    title: "BIG Hair Herbal Shampoo",
    shortTitle: "BIG Hair Shampoo",
    size: "200 ml",
    collection: "hair-care",
    price: rupees(399),
    compareAtPrice: rupees(1000),
    availableForSale: true,
    bestSeller: false,
    summary: "A herbal shampoo with amla, reetha, shikakai, brahmi and bhringraj.",
    description: [
      "BIG Hair Herbal Shampoo is a 200 ml shampoo made with herbs long associated with hair washing in Indian homes, including amla, reetha, shikakai, brahmi and bhringraj.",
      "Use it on its own, or after oiling with BIG Hair Herbal Oil.",
    ],
    images: [
      cutout("big-hair-shampoo", "BIG Hair Herbal Shampoo 200 ml bottle"),
      photo(
        "/images/lifestyle/big-hair-shampoo-ritual.webp",
        "A woman lathering BIG Hair Herbal Shampoo into her hair",
        1024,
        1536,
      ),
    ],
    ingredientsIntro: "As named on the product page:",
    ingredients: shampooHerbs,
    otherIngredients: "Contains other ingredients, listed on the pack.",
    howToUse: [
      "Apply to wet hair and massage gently.",
      "Rinse thoroughly.",
      "Follow the directions on the pack. For external use only; avoid contact with eyes.",
    ],
    specifications: [
      brandSpec,
      { label: "Net quantity", value: "200 ml" },
      { label: "Format", value: "Liquid shampoo" },
      { label: "Pack", value: "1 bottle" },
    ],
    faqs: deliveryFaqs,
    related: ["big-hair-complete-combo", "big-hair-herbal-oil", "al-majoon-e-josh"],
  },
  {
    id: "mock-big-hair-herbal-oil",
    handle: "big-hair-herbal-oil",
    title: "BIG Hair Herbal Oil",
    shortTitle: "BIG Hair Oil",
    size: "100 ml",
    collection: "hair-care",
    price: rupees(499),
    compareAtPrice: rupees(1000),
    availableForSale: true,
    bestSeller: false,
    summary: "A herbal hair oil with neem, methi, hibiscus, amla and kalonji.",
    description: [
      "BIG Hair Herbal Oil is a 100 ml oil made with herbs and seeds including neem, methi, hibiscus, amla and kalonji, for the unhurried part of your hair routine.",
      "Massage it in before washing, then follow with BIG Hair Herbal Shampoo.",
    ],
    images: [
      cutout("big-hair-oil", "BIG Hair Herbal Oil 100 ml white bottle"),
      photo(
        "/images/lifestyle/big-hair-oil-ritual.webp",
        "A woman pouring BIG Hair Herbal Oil onto her hair",
        1024,
        1536,
      ),
    ],
    ingredientsIntro: "As named on the product page:",
    ingredients: hairOilHerbs,
    otherIngredients: "Contains other ingredients, listed on the pack.",
    howToUse: [
      "Warm a little oil between your palms.",
      "Massage gently into your scalp and through your lengths, then wash out with shampoo.",
      "Follow the directions on the pack. For external use only; avoid contact with eyes.",
    ],
    specifications: [
      brandSpec,
      { label: "Net quantity", value: "100 ml" },
      { label: "Format", value: "Hair oil" },
      { label: "Pack", value: "1 bottle" },
    ],
    faqs: deliveryFaqs,
    related: ["big-hair-complete-combo", "big-hair-herbal-shampoo", "al-majoon-e-josh"],
  },
];
