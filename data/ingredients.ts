import type { Ingredient } from "@/lib/types";

/**
 * Only ingredients named on a product page or pack label appear here.
 * Descriptions are botanical and cultural facts, never health claims.
 */
const majoon = "al-majoon-e-josh";
const capsules = "azam-e-gold-premium-wellness-capsules";
const wellnessCombo = "azam-e-gold-complete-combo-pack";
const shampoo = "big-hair-herbal-shampoo";
const hairOil = "big-hair-herbal-oil";
const hairCombo = "big-hair-complete-combo";

const image = (handle: string) => `/images/ingredients/${handle}.webp`;

export const ingredients: Ingredient[] = [
  {
    handle: "amla",
    name: "Amla",
    hindi: "आँवला",
    botanical: "Phyllanthus emblica",
    description:
      "Indian gooseberry, a pale green fruit with a sharp, sour taste. It is eaten fresh, pickled and dried, and has long been part of Indian hair oils and washes.",
    image: image("amla"),
    imageAlt: "Freshly picked green amla fruit",
    foundIn: [shampoo, hairOil, hairCombo, capsules, wellnessCombo],
  },
  {
    handle: "bhringraj",
    name: "Bhringraj",
    hindi: "भृंगराज",
    botanical: "Eclipta prostrata",
    description:
      "A low-growing herb of damp ground with small, white, daisy-like flowers. Its leaves are traditionally infused in oil for the hair.",
    image: image("bhringraj"),
    imageAlt: "White bhringraj flower among narrow green leaves",
    foundIn: [shampoo, hairCombo],
  },
  {
    handle: "hibiscus",
    name: "Hibiscus",
    hindi: "गुड़हल",
    botanical: "Hibiscus rosa-sinensis",
    description:
      "The large red flower found in gardens across India. Petals and leaves are crushed into home-made hair pastes and steeped in oils.",
    image: image("hibiscus"),
    imageAlt: "Red hibiscus flower in bloom",
    foundIn: [hairOil, hairCombo],
  },
  {
    handle: "neem",
    name: "Neem",
    hindi: "नीम",
    botanical: "Azadirachta indica",
    description:
      "An evergreen shade tree native to the Indian subcontinent, known for its bitter, serrated leaves. It appears in many everyday soaps, oils and powders.",
    image: image("neem"),
    imageAlt: "Serrated neem leaves in sunlight",
    foundIn: [hairOil, hairCombo],
  },
  {
    handle: "ashwagandha",
    name: "Ashwagandha",
    hindi: "अश्वगंधा",
    botanical: "Withania somnifera",
    description:
      "A small shrub of the nightshade family. The dried root is the part used, and it is one of the best-known names in classical Ayurvedic texts.",
    image: image("ashwagandha"),
    imageAlt: "Dried ashwagandha roots",
    foundIn: [majoon, capsules, wellnessCombo],
  },
  {
    handle: "saffron",
    name: "Saffron",
    hindi: "केसर",
    botanical: "Crocus sativus",
    description:
      "The dried red stigmas of a crocus flower, picked by hand. Three threads come from each bloom, which is why it is counted in milligrams.",
    image: image("saffron"),
    imageAlt: "Deep red saffron threads",
    foundIn: [majoon, capsules, wellnessCombo],
  },
  {
    handle: "brahmi",
    name: "Brahmi",
    hindi: "ब्राह्मी",
    botanical: "Bacopa monnieri",
    description:
      "A creeping marsh herb with small, thick leaves and pale flowers. It is a traditional ingredient in cooling hair oils.",
    image: image("brahmi"),
    imageAlt: "Brahmi plant with pale flowers",
    foundIn: [shampoo, hairCombo],
  },
  {
    handle: "methi",
    name: "Methi",
    hindi: "मेथी",
    botanical: "Trigonella foenum-graecum",
    description:
      "Fenugreek, a kitchen staple used as both leaf and seed. Soaked seeds turn silky, which made them a favourite for home hair masks.",
    image: image("methi"),
    imageAlt: "A bowl of fenugreek seeds",
    foundIn: [shampoo, hairOil, hairCombo],
  },
  {
    handle: "kalonji",
    name: "Kalonji",
    hindi: "कलौंजी",
    botanical: "Nigella sativa",
    description:
      "Small, matte black seeds with a peppery aroma, often scattered over naan. They are pressed or infused to make oil.",
    image: image("kalonji"),
    imageAlt: "A heap of black kalonji seeds",
    foundIn: [hairOil, hairCombo],
  },
  {
    handle: "gokshura",
    name: "Gokshura",
    hindi: "गोखरू",
    botanical: "Tribulus terrestris",
    description:
      "A sprawling plant of dry, sandy soil with yellow flowers and spiny fruit. The dried fruit is the part named in traditional formulas.",
    image: image("gokshura"),
    imageAlt: "Yellow gokshura flower and feathery leaves",
    foundIn: [majoon, capsules, wellnessCombo],
  },
  {
    handle: "clove",
    name: "Clove",
    hindi: "लौंग",
    botanical: "Syzygium aromaticum",
    description:
      "The unopened flower buds of a tropical tree, dried until dark brown. Clove brings warmth and aroma to majoon and masala chai alike.",
    image: image("clove"),
    imageAlt: "Whole dried cloves",
    foundIn: [majoon, capsules, wellnessCombo],
  },
  {
    handle: "cardamom",
    name: "Cardamom",
    hindi: "इलायची",
    botanical: "Elettaria cardamomum",
    description:
      "Green pods from the ginger family, grown in the hills of South India. The seeds inside carry a sweet, resinous scent.",
    image: image("cardamom"),
    imageAlt: "Green cardamom pods in a stone mortar",
    foundIn: [majoon],
  },
];
