import type { Member } from "@/types";

/** The demo member used to render the (simulated) account portal. */
export const demoMember: Member = {
  name: "Alex Mercer",
  email: "alex.mercer@example.com",
  initials: "AM",
  memberSince: "last spring",
  planId: "unlimited",
  packBalance: 6,
  bookings: [
    {
      id: "b1",
      type: "class",
      title: "Forge",
      trainer: "Marcus Cole",
      date: "Monday",
      time: "17:00",
      status: "confirmed",
    },
    {
      id: "b2",
      type: "appointment",
      title: "1-on-1 Strength",
      trainer: "Marcus Cole",
      date: "Wednesday",
      time: "07:00",
      status: "confirmed",
    },
    {
      id: "b3",
      type: "class",
      title: "Ember HIIT",
      trainer: "Nadia Rey",
      date: "Thursday",
      time: "18:00",
      status: "waitlist",
    },
    {
      id: "b4",
      type: "class",
      title: "Oak Flow",
      trainer: "Théo Laurent",
      date: "Saturday",
      time: "10:00",
      status: "confirmed",
    },
  ],
  payments: [
    { id: "p1", date: "This month", description: "Unlimited membership", amount: 129, status: "paid" },
    { id: "p2", date: "Last month", description: "10-Class Pack", amount: 170, status: "paid" },
    { id: "p3", date: "Last month", description: "Unlimited membership", amount: 129, status: "paid" },
    { id: "p4", date: "Next month", description: "Unlimited membership", amount: 129, status: "upcoming" },
  ],
};
