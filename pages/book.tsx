// import { useRouter } from 'next/router';
// import { useEffect, useState } from 'react';
// import { artists } from '../data/artist';
// import Footer from '../components/Footer';
// import { useForm } from 'react-hook-form';

// interface FormData {
//   name: string;
//   contact: string;
//   artistId: string;
//   category: string;
//   date: string;
//   time: string;
//   notes?: string;
// }

// export default function Book() {
//   const router = useRouter();
//   const { artistId } = router.query as { artistId?: string };
//   const [artist, setArtist] = useState(() => artists.find(a => a.id === artistId));
//   const { register, handleSubmit, setValue } = useForm<FormData>();

//   useEffect(() => {
//     if (artistId) {
//       const a = artists.find(x => x.id === artistId);
//       setArtist(a);
//       if (a) {
//         setValue('artistId', a.id);
//         setValue('category', a.categories[0] || '');
//       }
//     }
//   }, [artistId, setValue]);

//   const onSubmit = (data: FormData) => {
//     const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
//     const id = `bk_${Date.now()}`;
//     const booking = { id, ...data, createdAt: new Date().toISOString() };
//     bookings.push(booking);
//     localStorage.setItem('bookings', JSON.stringify(bookings));
//     router.push(`/confirmation?id=${id}`);
//   }

//   return (
//     <div className="min-h-screen flex flex-col">
//       <main className="flex-grow px-4 py-6 max-w-xl mx-auto">
//         <h1 className="text-lg font-semibold mb-4">Book {artist?.name || 'Artist'}</h1>
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-4 rounded shadow-sm">
//           <div>
//             <label className="text-xs">Your Name</label>
//             <input {...register('name', { required: true })} className="w-full mt-1 p-2 border rounded" />
//           </div>
//           <div>
//             <label className="text-xs">Email / Phone</label>
//             <input {...register('contact', { required: true })} className="w-full mt-1 p-2 border rounded" />
//           </div>

//           <div>
//             <label className="text-xs">Artist</label>
//             <input {...register('artistId')} value={artist?.name || ''} readOnly className="w-full mt-1 p-2 border rounded bg-gray-50" />
//           </div>

//           <div className="grid grid-cols-2 gap-2">
//             <div>
//               <label className="text-xs">Date</label>
//               <input type="date" {...register('date', { required: true })} className="w-full mt-1 p-2 border rounded" />
//             </div>
//             <div>
//               <label className="text-xs">Time</label>
//               <input type="time" {...register('time', { required: true })} className="w-full mt-1 p-2 border rounded" />
//             </div>
//           </div>

//           <div>
//             <label className="text-xs">Notes (optional)</label>
//             <textarea {...register('notes')} className="w-full mt-1 p-2 border rounded" rows={3}/>
//           </div>

//           <button type="submit" className="w-full py-2 rounded bg-pink-600 text-white">Confirm Booking</button>
//         </form>
//       </main>
//       <Footer />
//     </div>
//   )
// }

import { useForm } from "react-hook-form";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { artists } from "../data/artist";
import Footer from "../components/Footer";

type FormData = {
  name: string;
  email: string;
  date: string;
  time: string;
};

export default function BookPage() {
  const router = useRouter();
  const { artistId } = router.query as { artistId?: string };

  const [artist, setArtist] = useState<any>(null);

  useEffect(() => {
    if (artistId) {
      const found = artists.find((a) => a.id === artistId);
      setArtist(found || null);
    }
  }, [artistId]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const booking = {
      id: Date.now(),
      artistId: artist?.name,
      ...data,
      createdAt: new Date().toISOString(),
    };

    const existing = JSON.parse(localStorage.getItem("bookings") || "[]");
    localStorage.setItem("bookings", JSON.stringify([...existing, booking]));

    router.push("/confirmation");
  };

  return (
    <div className="min-h-screen flex flex-col bg-pink-50">
      <main className="flex-grow px-4 py-10 max-w-lg mx-auto w-full">
        <h1 className="text-2xl font-bold text-center text-pink-700 mb-6">
          Book Your Makeup Artist
        </h1>

        {artist && (
          <div className="bg-white p-4 rounded-lg shadow mb-6 flex items-center gap-4">
            <img
            key={artist.id}
              src={artist.avatar || "https://via.placeholder.com/150"}
              alt={artist.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h2 className="font-semibold">{artist.name}</h2>
              <p className="text-sm text-gray-500">₹{artist.price}</p>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-6 rounded-xl shadow space-y-4"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Your Name</label>
            <input
              {...register("name", { required: true })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-pink-500 outline-none"
              placeholder="Enter your name"
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">
                Name is required
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              {...register("email", { required: true })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-pink-500 outline-none"
              placeholder="Enter your email"
              type="email"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                Email is required
              </p>
            )}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input
              {...register("date", { required: true })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-pink-500 outline-none"
              type="date"
            />
            {errors.date && (
              <p className="text-red-500 text-xs mt-1">
                Date is required
              </p>
            )}
          </div>

          {/* Time */}
          <div>
            <label className="block text-sm font-medium mb-1">Time</label>
            <input
              {...register("time", { required: true })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-pink-500 outline-none"
              type="time"
            />
            {errors.time && (
              <p className="text-red-500 text-xs mt-1">
                Time is required
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-md bg-pink-600 text-white font-semibold hover:bg-pink-700 transition shadow"
          >
            Confirm Booking
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
