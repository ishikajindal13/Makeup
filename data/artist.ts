// data/artists.ts
export interface Artist {
  id: string;
  name: string;
  price: number;
  rating: number; // 0-5
  categories: string[]; // category ids
  avatar?: string;
  bio?: string;
}

export const artists: Artist[] = [
  { id: "a1", name: "Neha Kapoor", price: 8000, rating: 4.8, categories: ["bridal","specialty"], avatar: "/artists/artist1.jpg" },
  { id: "a2", name: "Maya Singh", price: 4500, rating: 4.5, categories: ["party","casual"], avatar: "artists/artist2.jpg" },
  { id: "a3", name: "Riya Patel", price: 6000, rating: 4.7, categories: ["fashion","photoshoot"], avatar: "artists/artist3.jpeg" },
  { id: "a4", name: "Anya Doshi", price: 3000, rating: 4.2, categories: ["casual","party"], avatar: "artists/artist4.jpg" },
  // add more as needed
];
