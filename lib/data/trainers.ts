import type { Trainer } from "@/types";

export const trainers: Trainer[] = [
  {
    id: "marcus",
    slug: "marcus-cole",
    name: "Marcus Cole",
    role: "Head strength coach",
    initials: "MC",
    yearsExperience: 12,
    specialties: ["Powerlifting", "Olympic Lifting", "Hypertrophy"],
    certifications: ["Certified strength coach", "Olympic lifting coach, level 2"],
    bio: "Marcus built Iron & Oak's barbell program from the platform up. About half of his lifters had never touched a barbell. Four of them now compete.",
    availability: [
      { day: "Mon", slots: ["06:00", "07:00", "16:00", "17:00"] },
      { day: "Wed", slots: ["06:00", "07:00", "16:00"] },
      { day: "Fri", slots: ["06:00", "07:00", "08:00"] },
    ],
  },
  {
    id: "nadia",
    slug: "nadia-rey",
    name: "Nadia Rey",
    role: "Conditioning coach",
    initials: "NR",
    yearsExperience: 9,
    specialties: ["HIIT", "Metcon", "Endurance"],
    certifications: ["Certified personal trainer", "Endurance coaching"],
    bio: "Nadia ran the 800 meters in college and still times everything. Her classes are short, loud and hard, and she tells you when to back off.",
    availability: [
      { day: "Tue", slots: ["09:00", "10:00", "18:00"] },
      { day: "Thu", slots: ["09:00", "10:00", "18:00", "19:00"] },
      { day: "Sat", slots: ["08:00", "09:00"] },
    ],
  },
  {
    id: "theo",
    slug: "theo-laurent",
    name: "Théo Laurent",
    role: "Mobility and recovery",
    initials: "TL",
    yearsExperience: 8,
    specialties: ["Mobility", "Yoga", "Recovery"],
    certifications: ["Mobility specialist", "500-hour yoga teacher"],
    bio: "Théo is who you see when your shoulder hurts. He plans the recovery classes and teaches you which stretches to do at home.",
    availability: [
      { day: "Mon", slots: ["11:00", "12:00", "19:00"] },
      { day: "Wed", slots: ["11:00", "12:00", "19:00", "20:00"] },
      { day: "Sun", slots: ["09:00", "10:00", "11:00"] },
    ],
  },
  {
    id: "saanvi",
    slug: "saanvi-rao",
    name: "Saanvi Rao",
    role: "Personal trainer",
    initials: "SR",
    yearsExperience: 7,
    specialties: ["Fat Loss", "Functional", "Kettlebell"],
    certifications: ["Certified personal trainer", "Kettlebell instructor"],
    bio: "Saanvi writes one plan at a time and changes it every four weeks. Most of her clients train twice a week around jobs and kids.",
    availability: [
      { day: "Tue", slots: ["06:00", "07:00", "12:00", "17:00"] },
      { day: "Thu", slots: ["06:00", "07:00", "12:00"] },
      { day: "Sat", slots: ["10:00", "11:00", "12:00"] },
    ],
  },
  {
    id: "darius",
    slug: "darius-king",
    name: "Darius King",
    role: "Strength and performance",
    initials: "DK",
    yearsExperience: 10,
    specialties: ["Athletic Performance", "Sprint Mechanics", "Strongman"],
    certifications: ["Certified strength coach", "Speed and power coaching"],
    bio: "Darius played college football and trains people who still play something. Expect sprints, sleds and a lot of video replay.",
    availability: [
      { day: "Mon", slots: ["08:00", "09:00", "18:00"] },
      { day: "Wed", slots: ["08:00", "09:00", "18:00"] },
      { day: "Fri", slots: ["16:00", "17:00", "18:00"] },
    ],
  },
];

export function getTrainer(id: string): Trainer | undefined {
  return trainers.find((t) => t.id === id);
}

export function getTrainerBySlug(slug: string): Trainer | undefined {
  return trainers.find((t) => t.slug === slug);
}
