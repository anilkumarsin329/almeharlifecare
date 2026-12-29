import type { Collection } from "@/lib/types";

export const collections: Collection[] = [
  {
    handle: "hair-care",
    title: "Hair Care",
    description: "Herbal shampoo and oil for wash day.",
    longDescription:
      "BIG Hair Herbal Shampoo and Herbal Oil, made with familiar herbs such as amla, bhringraj, neem and hibiscus. Choose one, or keep the pair.",
    image: {
      url: "/images/lifestyle/big-hair-oil-ritual.webp",
      altText: "A woman pouring BIG Hair Herbal Oil onto her hair",
      position: "50% 30%",
    },
  },
  {
    handle: "health-wellness",
    title: "Health & Wellness",
    description: "Majoon, capsules and oil in black and gold.",
    longDescription:
      "AL-MAJOON-E-JOSH and the AZAM-E-GOLD range. Every ingredient list we have is shown in full, so you can read before you choose.",
    image: {
      url: "/images/products/al-majoon-e-josh-studio.webp",
      altText: "AL-MAJOON-E-JOSH jar under warm studio light",
      position: "50% 60%",
    },
  },
  {
    handle: "weight-management",
    title: "Weight Management",
    description: "A new range, in preparation.",
    longDescription:
      "This range isn’t on sale yet. Until it is, our journal has simple, general reading on everyday eating.",
    image: {
      url: "/images/editorial/salad-bowl.webp",
      altText: "A white bowl of salad on a table beside a window",
      position: "68% 50%",
    },
  },
];
