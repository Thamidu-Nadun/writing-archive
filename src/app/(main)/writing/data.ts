import type { ItemCardProps } from "@/src/types/collection";

const writings: ItemCardProps[] = [
  {
    id: 1,
    title: "The Sound of Silence",
    slug: "the-sound-of-silence",
    description:
      "Hello darkness, my old friend, I've come to talk with you again...",
    createdAt: "2023-06-01T12:00:00Z",
  },
  {
    id: 2,
    title: "Bohemian Rhapsody",
    slug: "bohemian-rhapsody",
    description:
      "Is this the real life? Is this just fantasy? Caught in a landslide, no escape from reality...",
    createdAt: "2023-06-02T12:00:00Z",
  },
  {
    id: 3,
    title: "Imagine",
    slug: "imagine",
    description:
      "Imagine there's no heaven, It's easy if you try, No hell below us, Above us only sky...",
    createdAt: "2023-06-03T12:00:00Z",
  },
];
export default writings;
