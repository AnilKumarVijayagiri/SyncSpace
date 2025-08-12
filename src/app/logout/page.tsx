"use client";

import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-yellow-500 to-black-900">
      <div className="bg-white p-6 rounded-lg shadow-lg text-center">
        <h1 className="text-2xl font-bold text-green-600">
          You have successfully logged out!
        </h1>
        <p className="mt-2 text-gray-700">See you again soon 👋</p>

        <button
          onClick={() => router.push("/")}
          className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-700 text-white rounded-lg"
        >
          Want to login again?
        </button>
      </div>
    </div>
  );
}
