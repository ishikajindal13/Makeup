import { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import Link from 'next/link';

export default function MyBookings() {
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    setBookings(JSON.parse(localStorage.getItem('bookings') || '[]'));
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow px-4 py-6 max-w-3xl mx-auto">
        <h1 className="text-lg font-semibold mb-4">My Bookings</h1>
        {bookings.length === 0 && (
          <p>
            No bookings yet.{" "}
            <Link href="/" className="text-pink-600 hover:underline">
              Browse artists
            </Link>
          </p>
        )}
        <div className="space-y-3 mt-4">
          {bookings.map((b) => (
            <div key={b.id} className="p-3 bg-white rounded shadow-sm">
              <div className="flex justify-between">
                <div>
                  <div className="font-medium">{b.artistId}</div>
                  <div className="text-xs text-gray-500">
                    {b.date} • {b.time}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500">
                    {new Date(b.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
