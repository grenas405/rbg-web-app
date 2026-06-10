/**
 * programs.ts — one job: hold the gym's training programs.
 * Each program is plain data; views and the API both read from here.
 */

export type ProgramId = "classes" | "competition" | "fitness" | "private";

export interface Program {
  readonly id: ProgramId;
  readonly title: string;
  readonly blurb: string;
  readonly details: readonly string[];
  readonly icon: string;
}

export const programs: readonly Program[] = [
  {
    id: "classes",
    title: "Boxing Classes",
    blurb:
      "Group sessions for every skill level — learn the sweet science from the stance up: technique, conditioning and controlled sparring.",
    details: [
      "All skill levels welcome",
      "Fundamentals: stance, footwork, defense",
      "Bag work, mitts & partner drills",
      "Controlled sparring when you're ready",
    ],
    icon: "glove",
  },
  {
    id: "competition",
    title: "Competition Team",
    blurb:
      "Specialized coaching for amateur boxers with their eye on the ring — fight preparation, strategy and corner work on fight night.",
    details: [
      "Fight camp & bout preparation",
      "Strategy & ring generalship",
      "USA Boxing amateur circuit",
      "Cornered by your own coaches",
    ],
    icon: "bell",
  },
  {
    id: "fitness",
    title: "Boxing Fitness",
    blurb:
      "High-intensity boxing-based workouts that build strength, endurance and confidence — no fights required, sweat guaranteed.",
    details: [
      "Rounds-based conditioning",
      "Heavy bag & speed bag circuits",
      "Strength, endurance & footwork",
      "Burn it down, no sparring needed",
    ],
    icon: "bag",
  },
  {
    id: "private",
    title: "Private Training",
    blurb:
      "One-on-one coaching tailored to your goals — from first wrap to advanced craft, at your pace, on your schedule.",
    details: [
      "1-on-1 with an experienced coach",
      "Custom plan for your goals",
      "Beginner basics to advanced skills",
      "Book by phone or message",
    ],
    icon: "mitt",
  },
];

export function byId(id: ProgramId): Program {
  return programs.find((p) => p.id === id) ?? programs[0];
}

export function isProgramId(value: string): value is ProgramId {
  return programs.some((p) => p.id === value);
}
