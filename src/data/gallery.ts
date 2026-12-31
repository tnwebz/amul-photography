export type ServiceSlug =
  | "birthday"
  | "hindu_wedding"
  | "christian_wedding"
  | "naming_ceremony"
  | "engagement"
  | "housewarming"
  | "puberty"
  | "aldhi"
  | "reception"
  | "bangle_ceremony"
  | "salangai_poojai"
  | "maternity"
  | "model_shoot"
  | "gift_items"
  | "outdoor"
  | "candid"
  | "events"
  | "others"
  | "candid_videos"
  | "drone_videos"
  | "drone_shorts";

export type GalleryCategory =
  | "outdoor"
  | "candid"
  | "events"
  | "others"
  | "model_shoot"
  | "candid_videos"
  | "drone_videos"
  | "drone_shorts";

export const SERVICE_META: Record<
  ServiceSlug,
  { title: string; description: string; image: string }
> = {
  birthday: {
    title: "Birthday Party",
    description:
      "Joyous celebrations, candid smiles, and milestone birthday memories captured with warmth.",
    image: "",
  },
  hindu_wedding: {
    title: "Hindu Wedding",
    description:
      "Sacred rituals, heartfelt emotions, and timeless wedding photography crafted with care.",
    image: "",
  },
  christian_wedding: {
    title: "Christian Wedding",
    description:
      "Gracefully capturing sacred vows, elegant ceremonies, and cherished moments of your special day.",
    image: "",
  },
  naming_ceremony: {
    title: "Naming Ceremony",
    description:
      "Welcoming your little one with joy, blessings, and unforgettable family moments.",
    image: "",
  },
  engagement: {
    title: "Engagement Ceremony",
    description:
      "Celebrate the beginning of your forever with refined and intimate portraits.",
    image: "",
  },
  housewarming: {
    title: "Housewarming Ceremony",
    description: "Capturing the warmth, blessings, and joy of stepping into your new home.",
    image: "",
  },
  puberty: {
    title: "Puberty Ceremony",
    description:
      "Honoring milestone traditions with vibrant and heartfelt photography.",
    image: "",
  },
  aldhi: {
    title: "Aldhi",
    description:
      "Capturing the vibrant colors, joy, and laughter of your traditional Aldhi ceremony.",
    image: "",
  },
  reception: {
    title: "Reception",
    description:
      "Capturing the elegance, celebrations, and joyous moments of your wedding reception.",
    image: "",
  },
  bangle_ceremony: {
    title: "Bangle Ceremony",
    description:
      "Celebrating love, anticipation, and family blessings with timeless bangle ceremony portraits.",
    image: "",
  },
  salangai_poojai: {
    title: "Salangai Poojai",
    description:
      "Documenting the auspicious classical milestone and expressive performances with grace.",
    image: "",
  },
  maternity: {
    title: "Maternity Photography",
    description:
      "Celebrate the beauty of motherhood with serene, heartfelt portraits in a relaxed session.",
    image: "",
  },
  model_shoot: {
    title: "Model Shoot",
    description:
      "Editorial, portfolio, and commercial modeling shoots crafted with refined lighting.",
    image: "",
  },
  gift_items: {
    title: "Gift Items",
    description:
      "Customized photo gifts, personalized keepsakes, frames, and memorable prints.",
    image: "",
  },
  outdoor: {
    title: "Outdoor Photography",
    description:
      "Captivating outdoor portraits, scenic pre-wedding shoots, and natural light photography.",
    image: "",
  },
  candid: {
    title: "Candid Moments",
    description:
      "Unscripted moments, genuine smiles, and heartfelt emotional captures.",
    image: "",
  },
  events: {
    title: "Events & Celebrations",
    description:
      "Celebratory gatherings, grand receptions, cultural milestones, and special occasions.",
    image: "",
  },
  others: {
    title: "Modeling & Gift Collections",
    description:
      "Editorial modeling shoots, customized gifts, and bespoke photography projects.",
    image: "",
  },
  candid_videos: {
    title: "Candid Videos",
    description:
      "Cinematic wedding films, candid highlight teasers, and high-definition video coverage.",
    image: "",
  },
  drone_videos: {
    title: "Drone Shorts",
    description:
      "4K aerial videography, cinematic venue flythroughs, and sweeping landscape perspectives.",
    image: "",
  },
  drone_shorts: {
    title: "Drone Shorts",
    description:
      "4K aerial videography, cinematic venue flythroughs, and sweeping landscape perspectives.",
    image: "",
  },
};
