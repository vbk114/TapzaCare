import { LayoutConfig } from "../types";
const tabs = [
  { id: "home", label: "Home", icon: "home", screen: "home" as const },
  {
    id: "bookings",
    label: "Bookings",
    icon: "calendar",
    screen: "bookings" as const,
  },
  {
    id: "prescriptions",
    label: "Prescriptions",
    icon: "file-text",
    screen: "prescriptions" as const,
  },
  { id: "profile", label: "Profile", icon: "user", screen: "profile" as const },
];
export const normalConfig: LayoutConfig = {
  version: 1,
  theme: {
    primary: "#176B62",
    secondary: "#DDF2EC",
    background: "#F5F8F7",
    surface: "#FFFFFF",
    textPrimary: "#18312F",
    textSecondary: "#647773",
    accent: "#F3A64A",
  },
  tabs,
  sections: [
    {
      id: "welcome",
      type: "hero_banner",
      background: { kind: "gradient", value: "#176B62|#2E9584" },
      title: "Care that comes closer",
      items: [
        {
          greeting: "Good morning",
          subtitle: "Your family’s health, all in one place",
          cta: "Book a consultation",
        },
      ],
    },
    {
      id: "services",
      type: "category_chips",
      background: { kind: "color", value: "#FFFFFF" },
      title: "What do you need today?",
      items: [
        { label: "Consult", emoji: "🩺" },
        { label: "Lab tests", emoji: "🧪" },
        { label: "Pharmacy", emoji: "💊" },
        { label: "Vaccines", emoji: "💉" },
        { label: "Health check", emoji: "❤️" },
      ],
    },
    {
      id: "quick",
      type: "quick_actions",
      background: { kind: "color", value: "#F5F8F7" },
      title: "Your care, at a glance",
      items: [
        { label: "Book a doctor", icon: "calendar", action: "book" },
        { label: "Prescriptions", icon: "file-text", action: "prescriptions" },
        { label: "Reminders", icon: "bell", action: "reminders" },
        { label: "Family", icon: "users", action: "family" },
      ],
    },
    {
      id: "doctors",
      type: "doctor_carousel",
      background: { kind: "color", value: "#FFFFFF" },
      title: "Doctors you can trust",
      items: [{ doctorId: "d1" }, { doctorId: "d2" }, { doctorId: "d3" }],
    },
    {
      id: "offers",
      type: "offer_strip",
      background: { kind: "color", value: "#FFF2DE" },
      title: "Preventive care, made simple",
      items: [
        {
          message: "Save 15% on family health check-ups this week",
          badge: "WELLNESS WEEK",
        },
      ],
    },
    {
      id: "services-grid",
      type: "service_grid",
      background: { kind: "color", value: "#F5F8F7" },
      title: "Explore clinic services",
      items: [
        {
          title: "Full body check-up",
          subtitle: "65+ health markers",
          price: 1299,
          emoji: "🧬",
        },
        {
          title: "Diabetes care",
          subtitle: "Consult + HbA1c",
          price: 699,
          emoji: "🩸",
        },
        {
          title: "Vaccination",
          subtitle: "For every age",
          price: 499,
          emoji: "💉",
        },
        {
          title: "Dental consultation",
          subtitle: "Gentle expert care",
          price: 399,
          emoji: "🦷",
        },
      ],
    },
  ],
};
export const festivalConfig: LayoutConfig = {
  version: 2,
  theme: {
    primary: "#8A3D26",
    secondary: "#FBE5CF",
    background: "#FFF8F1",
    surface: "#FFFFFF",
    textPrimary: "#3C241D",
    textSecondary: "#80685C",
    accent: "#E6A33C",
    festival: {
      name: "Diwali",
      greeting: "A brighter, healthier Diwali!",
      bannerImageUrl:
        "https://images.unsplash.com/photo-1604608672516-7e4b7f4a5a0d?w=1200",
    },
  },
  tabs,
  sections: [
    {
      id: "diwali-hero",
      type: "hero_banner",
      background: { kind: "gradient", value: "#8A3D26|#D77B3E" },
      title: "A season of light & good health",
      items: [
        {
          greeting: "Shubh Deepavali ✨",
          subtitle: "Give your family the gift of wellbeing",
          cta: "Find festive care",
        },
      ],
    },
    {
      id: "festival-offer",
      type: "offer_strip",
      background: { kind: "color", value: "#FCE8C9" },
      items: [
        {
          message: "Diwali wellness packages from ₹499",
          badge: "FESTIVE SPECIAL",
        },
      ],
    },
    {
      id: "festival-services",
      type: "category_chips",
      background: { kind: "color", value: "#FFF8F1" },
      title: "Care for every celebration",
      items: [
        { label: "Consult", emoji: "🩺" },
        { label: "Lab tests", emoji: "🧪" },
        { label: "Pharmacy", emoji: "💊" },
        { label: "Vaccines", emoji: "💉" },
      ],
    },
    {
      id: "festival-grid",
      type: "service_grid",
      background: { kind: "color", value: "#FFF1E3" },
      title: "Festive wellness picks",
      items: [
        {
          title: "Family health check",
          subtitle: "Start the season well",
          price: 999,
          emoji: "🎁",
        },
        {
          title: "Diabetes care",
          subtitle: "Stay on track",
          price: 599,
          emoji: "🩸",
        },
        {
          title: "Vaccination",
          subtitle: "Protect your loved ones",
          price: 449,
          emoji: "💉",
        },
        {
          title: "Nutrition consult",
          subtitle: "Eat well, feel well",
          price: 349,
          emoji: "🥗",
        },
      ],
    },
    {
      id: "festive-doctors",
      type: "doctor_carousel",
      background: { kind: "color", value: "#FFF8F1" },
      title: "Talk to a specialist",
      items: [{ doctorId: "d2" }, { doctorId: "d1" }],
    },
    {
      id: "festive-quick",
      type: "quick_actions",
      background: { kind: "color", value: "#FBE5CF" },
      title: "Your care shortcuts",
      items: [
        { label: "Book a doctor", icon: "calendar", action: "book" },
        { label: "Prescriptions", icon: "file-text", action: "prescriptions" },
        { label: "Reminders", icon: "bell", action: "reminders" },
        { label: "Family", icon: "users", action: "family" },
      ],
    },
  ],
};
