// components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-6 mt-8">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center px-4">
        <div className="text-gray-600 font-semibold">💄 Makeup Booking</div>
        <nav className="flex gap-4 mt-3 sm:mt-0">
          <Link href="/" className="text-gray-600 hover:text-pink-600">Home</Link>
          <Link href="/" className="text-gray-600 hover:text-pink-600">Categories</Link>
          <Link href="/" className="text-gray-600 hover:text-pink-600">About</Link>
          <Link href="/" className="text-gray-600 hover:text-pink-600">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
