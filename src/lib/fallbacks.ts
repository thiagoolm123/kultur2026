import type { VibeProfile, Itinerary } from "./schemas";

export const fallbackVibeProfile: VibeProfile = {
  vibe_label: "Curious Explorer",
  vibe_tags: ["culture", "foodie", "adventure"],
  pace: "balanced",
  budget: "mid",
  destination_suggestions: [
    { city: "Lisbon", country: "Portugal", why: "Vibrant street art, pastéis de nata, and epic nightlife on a budget." },
    { city: "Bangkok", country: "Thailand", why: "Street food paradise with temples, markets, and rooftop bars." },
    { city: "Mexico City", country: "Mexico", why: "World-class food scene, incredible museums, and nonstop energy." },
  ],
};

export function fallbackItinerary(destination: string): Itinerary {
  return {
    destination,
    vibe: "explorer",
    days: [
      {
        day: 1,
        slots: {
          morning: [
            { title: "Walk the main historic quarter", type: "culture", why: "Get the lay of the land and soak in the architecture." },
            { title: "Grab coffee at a popular local café", type: "food", why: "Fuel up where the locals go — skip the tourist traps." },
          ],
          afternoon: [
            { title: "Visit the top-rated local market", type: "shopping", why: "Street food, souvenirs, and people-watching all in one." },
            { title: "Explore a well-known museum or gallery", type: "culture", why: "Get some culture without the textbook vibes." },
          ],
          night: [
            { title: "Dinner at a hyped local restaurant", type: "food", why: "The place everyone posts about — and it actually lives up." },
            { title: "Check out the main nightlife district", type: "nightlife", why: "Bar hop and see where the night takes you." },
          ],
        },
      },
      {
        day: 2,
        slots: {
          morning: [
            { title: "Sunrise at a scenic viewpoint", type: "nature", why: "Early bird gets the best photos and zero crowds." },
            { title: "Brunch at a trendy spot", type: "food", why: "Aesthetic plates and good vibes to start day two." },
          ],
          afternoon: [
            { title: "Take a day trip to nearby nature", type: "nature", why: "Escape the city for waterfalls, beaches, or mountains." },
            { title: "Try an adventure activity", type: "activity", why: "Get your adrenaline fix — hiking, kayaking, or biking." },
          ],
          night: [
            { title: "Sunset drinks at a rooftop bar", type: "nightlife", why: "Golden hour + cocktails = unbeatable combo." },
            { title: "Street food crawl", type: "food", why: "The best eats are always on the street." },
          ],
        },
      },
      {
        day: 3,
        slots: {
          morning: [
            { title: "Yoga or wellness session", type: "relax", why: "Reset before the last day of exploring." },
            { title: "Visit a local neighborhood off the tourist trail", type: "culture", why: "See how locals actually live — the real vibe." },
          ],
          afternoon: [
            { title: "Shopping in the artisan district", type: "shopping", why: "Unique finds you won't get on Amazon." },
            { title: "Chill at a park or waterfront", type: "relax", why: "Sometimes the best plan is no plan." },
          ],
          night: [
            { title: "Farewell dinner at the best restaurant in town", type: "food", why: "Go all out — you deserve it." },
            { title: "One last night out", type: "nightlife", why: "Make it a night to remember (or not)." },
          ],
        },
      },
    ],
  };
}
