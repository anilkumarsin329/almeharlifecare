import type { Article } from "@/lib/types";

/**
 * The first two articles are English adaptations of the Hindi posts published
 * on almeharlifecare.in on 23 November 2026. The third is sample editorial
 * written for this front end and should be reviewed before launch.
 */
export const articles: Article[] = [
  {
    handle: "ayurvedic-lifestyle-good-habits",
    title: "An Ayurvedic lifestyle starts with small, steady habits",
    category: "Daily living",
    excerpt:
      "Five simple ideas for a more settled day, from regular meals to an earlier night.",
    readingTime: "2 min read",
    image: {
      url: "/images/editorial/herbal-tea.webp",
      altText: "A cup of herbal tea surrounded by dried flowers and leaves",
    },
    body: [
      {
        type: "paragraph",
        text: "Busy days make it easy to lose track of your own routine. An Ayurvedic way of living gives weight to ordinary things: balanced food, regular movement, enough sleep and good habits kept up over time.",
      },
      { type: "heading", text: "Five ideas for a healthier routine" },
      {
        type: "list",
        items: [
          "Eat balanced, nourishing meals every day.",
          "Drink enough water.",
          "Make regular time for yoga and exercise.",
          "Go to bed on time and get enough sleep.",
          "Keep a steady rhythm to your day.",
        ],
      },
      {
        type: "paragraph",
        text: "None of these needs special equipment or a perfect week. Choose one, keep it up until it feels normal, then add the next.",
      },
    ],
  },
  {
    handle: "why-a-balanced-diet-matters",
    title: "Why a balanced diet matters",
    category: "Food",
    excerpt:
      "What belongs on an everyday plate, and why variety does more than any single food.",
    readingTime: "2 min read",
    image: {
      url: "/images/editorial/garden-salad.webp",
      altText: "A plate of green salad on a sunlit wooden table",
    },
    body: [
      {
        type: "paragraph",
        text: "A balanced diet is central to staying well. Across a day, your meals should bring together protein, vitamins, minerals, fibre and the other nutrients your body needs.",
      },
      { type: "heading", text: "What balance gives you" },
      {
        type: "list",
        items: [
          "The nourishment your body needs.",
          "Support for steady energy through the day.",
          "Fibre, which supports normal digestion.",
          "Support for your body’s everyday functions.",
          "A healthy routine that is easier to keep.",
        ],
      },
      {
        type: "paragraph",
        text: "Start with what you already cook. Add a vegetable, swap in a whole grain, or put fruit where you can see it.",
      },
    ],
  },
  {
    handle: "how-to-read-an-ayurvedic-label",
    title: "How to read an Ayurvedic product label",
    category: "Know your herbs",
    excerpt:
      "Herb names, quantities, directions and dates: a short guide to what is on the pack.",
    readingTime: "3 min read",
    image: {
      url: "/images/editorial/herb-jars.webp",
      altText: "A hand reaching for a spoon among glass jars of dried herbs",
    },
    body: [
      {
        type: "paragraph",
        text: "A label can look crowded at first. Taken one part at a time, it tells you most of what you need to know before you buy or use a product.",
      },
      { type: "heading", text: "Start with the names" },
      {
        type: "paragraph",
        text: "Many herbs have several names. Fenugreek is also methi, and nigella is kalonji. The botanical name, usually in Latin, is the one that removes any doubt.",
      },
      { type: "heading", text: "Then check the details" },
      {
        type: "list",
        items: [
          "Quantity: how much of each herb is in one capsule, spoon or pack.",
          "Other ingredients: capsule shells, bases, binders and preservatives.",
          "Directions: how much to use, how often, and whether it is for external use only.",
          "Dates and batch number: when it was made and when to stop using it.",
          "Maker’s address and licence details: who to contact with a question.",
        ],
      },
      {
        type: "paragraph",
        text: "If you are pregnant, taking medication or managing a condition, show the label to your doctor or a qualified Ayurvedic practitioner before you begin.",
      },
    ],
  },
];
