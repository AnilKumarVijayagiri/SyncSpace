import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 text-white flex justify-between">
      <div className="text-xl font-bold">My Website</div>
      <div className="space-x-4">
        <Link href="/" className="hover:text-gray-300">Home</Link>
        <Link href="/about" className="hover:text-gray-300">About</Link>
        <Link href="/contact" className="hover:text-gray-300">Contact</Link>
        <Link href="/login" className="hover:text-yellow-300 font-semibold">Login</Link>
      </div>
    </nav>
  );
}
