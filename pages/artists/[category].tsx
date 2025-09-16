// import { useRouter } from 'next/router';
// import Link from 'next/link';
// import { artists } from '../../data/artist';
// import { categories } from '../../data/categories';
// import Footer from '../../components/Footer';

// export default function ArtistsByCategory() {
//   const router = useRouter();
//   const { category } = router.query as { category?: string };
//   const cat = categories.find((c) => c.id === category);
//   const filtered = artists.filter((a) => a.categories.includes(category || ''));

//   return (
//     <div className="min-h-screen flex flex-col">
//       <main className="flex-grow px-4 py-6">
//         <h1 className="text-xl font-bold mb-2">{cat ? cat.name : 'Artists'}</h1>
//         <p className="text-sm text-gray-600 mb-4">
//           {cat?.subs?.slice(0, 2).join(' · ')}
//         </p>

//         <div className="space-y-3">
//           {filtered.length === 0 && <p>No artists found in this category.</p>}
//           {filtered.map((a) => (
//             <div
//               key={a.id}
//               className="flex items-center justify-between bg-white p-3 rounded shadow-sm"
//             >
//               <div className="flex items-center gap-3">
//                 <img
//                   src={a.avatar || '/placeholder.jpg'}
//                   className="w-14 h-14 rounded-full object-cover"
//                   alt={a.name}
//                 />
//                 <div>
//                   <div className="font-medium">{a.name}</div>
//                   <div className="text-xs text-gray-500">
//                     Rating:{' '}
//                     {'★'.repeat(Math.round(a.rating))}
//                     {'☆'.repeat(5 - Math.round(a.rating))}
//                   </div>
//                 </div>
//               </div>
//               <div className="text-right">
//                 <div className="font-semibold">₹{a.price}</div>
//                 <Link
//                   href={`/book?artistId=${a.id}`}
//                   className="mt-2 inline-block px-3 py-1 rounded bg-pink-600 text-white text-sm hover:bg-pink-700 transition"
//                 >
//                   Book
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </main>
//       <Footer />
//     </div>
//   );
// }
"use client";
import { useRouter } from "next/router";
import Link from "next/link";
import { motion } from "framer-motion";
import { artists } from "../../data/artist";
import { categories } from "../../data/categories";
import Footer from "../../components/Footer";
import { Star } from "lucide-react";

export default function ArtistsByCategory() {
  const router = useRouter();
  const { category } = router.query as { category?: string };

  const cat = categories.find((c) => c.id === category);
  const filtered = artists.filter((a) => a.categories.includes(category || ""));

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow px-6 py-10 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            {cat ? cat.name : "Artists"}
          </h1>
          <p className="text-gray-600 mb-8">
            {cat?.subs?.slice(0, 2).join(" · ")}
          </p>

          {filtered.length === 0 && (
            <p className="text-center text-gray-500 text-lg py-20">
              No artists found in this category 😢
            </p>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden flex flex-col"
              >
                {/* <img
                  src={a.avatar || "/placeholder.jpg"}
                  alt={a.name}
                  className="h-48 w-full object-cover"
                /> */}
                <img
              src={a.avatar || "https://via.placeholder.com/150"}
              alt={a.name}
              className="w-16 h-16 rounded-full object-cover"
            />

                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="font-semibold text-lg text-gray-800">
                    {a.name}
                  </h3>
                  <div className="flex items-center gap-1 text-yellow-500 text-sm my-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        size={16}
                        fill={idx < Math.round(a.rating) ? "currentColor" : "none"}
                      />
                    ))}
                    <span className="text-gray-500 ml-2 text-xs">
                      {a.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 flex-grow">
                    Specializes in: {a.categories.join(", ")}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-semibold text-pink-600">
                      ₹{a.price}
                    </span>
                    <Link
                      href={`/book?artistId=${a.id}`}
                      className="px-4 py-2 rounded-lg bg-pink-600 text-white text-sm font-medium hover:bg-pink-700 transition"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
