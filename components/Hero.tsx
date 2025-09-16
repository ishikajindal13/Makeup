// // components/Hero.tsx
// import Link from 'next/link';

// export default function Hero() {
//   return (
//     <section className="px-4 py-8 bg-gradient-to-b from-white to-pink-50">
//       <div className="max-w-3xl mx-auto text-center">
//         <h1 className="text-3xl sm:text-4xl font-bold">
//           Book a Makeup Artist — Look flawless on your day
//         </h1>
//         <p className="mt-3 text-sm sm:text-base text-gray-600">
//           Quick booking, verified artists, and industry-standard looks.
//         </p>
//         <div className="mt-6 flex justify-center gap-3">
//           <Link
//             href="#categories"
//             className="px-5 py-3 rounded-full bg-pink-600 text-white text-sm shadow hover:bg-pink-700 transition"
//           >
//             Browse Categories
//           </Link>
//           <Link
//             href="/my-bookings"
//             className="px-5 py-3 rounded-full border border-gray-300 text-sm hover:bg-gray-200 transition"
//           >
//             My Bookings
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative px-6 py-16 bg-gradient-to-b from-pink-50 to-white overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          Book a Makeup Artist 💄 <br />
          <span className="text-pink-600">Look flawless on your big day</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Quick booking, verified artists, and industry-standard looks — all at
          your fingertips.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="#categories"
            className="px-6 py-3 rounded-full bg-pink-600 text-white font-medium shadow-lg hover:bg-pink-700 transition"
          >
            Browse Categories
          </Link>
          <Link
            href="/my-bookings"
            className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 font-medium hover:border-pink-600 hover:text-pink-600 transition"
          >
            My Bookings
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
