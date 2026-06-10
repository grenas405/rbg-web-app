/**
 * business.ts — one job: hold the facts about the gym.
 * Source: public business directories (Yelp, Yahoo Local) + Facebook page.
 */

export interface DayHours {
  readonly day: string;
  readonly open: string;
  readonly close: string;
  readonly closed?: boolean;
}

export interface Business {
  readonly name: string;
  readonly nickname: string;
  readonly tagline: string;
  readonly address: {
    readonly street: string;
    readonly city: string;
    readonly state: string;
    readonly zip: string;
  };
  readonly phone: string;
  readonly phoneHref: string;
  readonly email: string;
  readonly mapsUrl: string;
  readonly facebookUrl: string;
  readonly instagramUrl: string;
  readonly hours: readonly DayHours[];
}

export const business: Business = {
  name: "Rival Boxing Gym OKC",
  nickname: "Rival Boxing",
  tagline: "Real boxing, real coaching — south Oklahoma City's fight gym",
  address: {
    street: "330 SW 25th St",
    city: "Oklahoma City",
    state: "OK",
    zip: "73109",
  },
  phone: "(405) 570-2617",
  phoneHref: "tel:+14055702617",
  email: "rivalboxinggymokc@hotmail.com",
  mapsUrl: "https://maps.google.com/?q=Rival+Boxing+Gym+330+SW+25th+St+Oklahoma+City+OK+73109",
  facebookUrl: "https://www.facebook.com/RivalBoxingGymOKC/",
  instagramUrl: "https://www.instagram.com/rivalboxinggymokc/",
  hours: [
    { day: "Sunday", open: "", close: "", closed: true },
    { day: "Monday", open: "5:30 PM", close: "8:00 PM" },
    { day: "Tuesday", open: "5:30 PM", close: "9:00 PM" },
    { day: "Wednesday", open: "5:30 PM", close: "9:00 PM" },
    { day: "Thursday", open: "5:30 PM", close: "9:00 PM" },
    { day: "Friday", open: "6:00 PM", close: "8:00 PM" },
    { day: "Saturday", open: "11:00 AM", close: "1:00 PM" },
  ],
};

/** Returns today's hours using the gym's local (Central) time. */
export function hoursToday(now: Date = new Date()): DayHours {
  const day = now.toLocaleDateString("en-US", { weekday: "long", timeZone: "America/Chicago" });
  return business.hours.find((h) => h.day === day) ?? business.hours[0];
}

/** Human-readable hours for a day: "5:30 PM – 8:00 PM" or "Closed". */
export function formatHours(h: DayHours): string {
  return h.closed ? "Closed" : `${h.open} – ${h.close}`;
}
