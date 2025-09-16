// data/categories.ts
export interface Category {
  id: string;
  name: string;
  subs: string[];
  color?: string;
  image?: string;
}

export const categories: Category[] = [
  {
    id: "bridal",
    name: "Bridal Makeup",
    subs: ["Traditional Bridal","Contemporary Bridal","Destination Wedding Looks"],
    color: "bg-pink-50"
  },
  {
    id: "party",
    name: "Party & Glam Makeup",
    subs: ["Cocktail Party","Red Carpet Glam","Evening Party Looks"],
    color: "bg-purple-50"
  },
  {
    id: "casual",
    name: "Casual / Everyday Makeup",
    subs: ["Office Look","Minimal/Natural","Day Out/Brunch"],
    color: "bg-yellow-50"
  },
  {
    id: "fashion",
    name: "Fashion & Editorial Makeup",
    subs: ["Runway","Photoshoot Makeup","Creative/High Fashion"],
    color: "bg-blue-50"
  },
  {
    id: "festive",
    name: "Festive / Cultural Makeup",
    subs: ["Diwali/Eid/Christmas Looks","Navratri/Garba","Regional Styles"],
    color: "bg-red-50"
  },
  {
    id: "specialty",
    name: "Specialty Makeup",
    subs: ["HD/Camera Ready","Airbrush Makeup","Theatrical/Stage"],
    color: "bg-green-50"
  }
];
