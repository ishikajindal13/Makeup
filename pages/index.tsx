// import Hero from '../components/Hero';
// import CategoryCard from '../components/CategoryCard';
// import Footer from '../components/Footer';
// import { categories } from '../data/categories';

// export default function Home() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <main className="flex-grow">
//         <Hero />
//         <section id="categories" className="px-4 py-6">
//           <h2 className="text-lg font-semibold mb-3">Makeup Categories</h2>
//           <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
//             {categories.map(c => <CategoryCard key={c.id} cat={c} />)}
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </div>
//   )
// }
import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import Footer from "../components/Footer";
import { categories } from "../data/categories";
import { Sparkles, Scissors, Heart, Star } from "lucide-react";

const icons = [<Sparkles />, <Scissors />, <Heart />, <Star />];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow">
        <Hero />

        <section id="categories" className="px-6 py-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Browse Categories
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {categories.map((cat, i) => (
                <CategoryCard
                  key={cat.id}
                  id={cat.id}
                  name={cat.name}
                  icon={icons[i % icons.length]}
                  color="bg-pink-100 text-pink-600"
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

