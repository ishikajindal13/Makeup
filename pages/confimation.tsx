// import { useRouter } from 'next/router';
// import { useEffect, useState } from 'react';
// import Footer from '../components/Footer';

// export default function Confirmation() {
//   const router = useRouter();
//   const { id } = router.query as { id?: string };
//   const [booking, setBooking] = useState<any>(null);

//   useEffect(() => {
//     if (!id) return;
//     const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
//     setBooking(bookings.find((b:any) => b.id === id));
//   }, [id]);

//   if (!booking) return (
//     <div className="min-h-screen flex flex-col items-center justify-center">
//       <p>Loading booking…</p>
//     </div>
//   );

//   return (
//     <div className="min-h-screen flex flex-col">
//       <main className="flex-grow px-4 py-6 max-w-xl mx-auto">
//         <div className="bg-white p-6 rounded shadow-sm">
//           <h1 className="text-xl font-semibold mb-2">Booking Confirmed</h1>
//           <p className="text-sm text-gray-600 mb-4">Thanks, {booking.name}! We've saved your booking.</p>
//           <div className="space-y-2">
//             <div><strong>Artist:</strong> {booking.artistId}</div>
//             <div><strong>Date & Time:</strong> {booking.date} at {booking.time}</div>
//             <div><strong>Contact:</strong> {booking.contact}</div>
//             {booking.notes && <div><strong>Notes:</strong> {booking.notes}</div>}
//           </div>
//         </div>
//       </main>
//       <Footer />
//     </div>
//   )
// }
import Link from "next/link";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

export default function ConfirmationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 to-white">
      <main className="flex-grow flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-lg w-full border border-pink-100"
        >
          {/* Floating Icon */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mx-auto w-20 h-20 flex items-center justify-center rounded-full bg-green-100 mb-6 shadow-inner"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </motion.div>

          {/* Heading */}
          <h1 className="text-3xl font-extrabold text-pink-700 mb-3">
            🎉 Booking Confirmed!
          </h1>
          <p className="text-gray-600 text-base leading-relaxed mb-8">
            Thank you for choosing us. Your appointment details have been saved.  
            A confirmation email will reach you shortly.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-pink-600 text-white font-semibold text-sm shadow hover:bg-pink-700 hover:shadow-md transition"
            >
              Back to Home
            </Link>
            <Link
              href="/bookings"
              className="w-full sm:w-auto px-6 py-3 rounded-xl border-2 border-pink-600 text-pink-600 font-semibold text-sm hover:bg-pink-50 hover:border-pink-700 transition"
            >
              View My Bookings
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
