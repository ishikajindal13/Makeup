// import Link from 'next/link';
// import { Category } from '../data/categories';

// export default function CategoryCard({ cat }: { cat: Category }) {
//   return (
//     <Link
//       href={`/artists/${cat.id}`}
//       className="block p-4 rounded-xl shadow-sm hover:shadow-md transition bg-white"
//     >
//       <div className="flex items-center gap-3">
//         <div
//           className={`w-14 h-14 rounded-lg flex items-center justify-center text-sm ${cat.color || 'bg-gray-100'}`}
//         >
//           {cat.name.split(' ')[0].slice(0, 2).toUpperCase()}
//         </div>
//         <div>
//           <h3 className="text-sm font-semibold">{cat.name}</h3>
//           <p className="text-xs text-gray-500">{cat.subs.join(' · ')}</p>
//         </div>
//       </div>
//     </Link>
//   );
// }
"use client";
import { motion } from "framer-motion";
import Link from "next/link";

type Props = {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
};

export default function CategoryCard({ id, name, icon, color }: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="rounded-xl shadow-sm hover:shadow-md transition"
    >
      <Link
        href={`/artists/${id}`}
        className="block p-6 rounded-xl text-center bg-white border border-gray-100 hover:border-pink-200"
      >
        <div className={`mx-auto w-14 h-14 flex items-center justify-center rounded-full ${color}`}>
          {icon}
        </div>
        <h3 className="mt-4 font-semibold text-gray-800">{name}</h3>
      </Link>
    </motion.div>
  );
}
