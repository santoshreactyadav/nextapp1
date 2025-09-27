"use client";

import { useRouter } from "next/navigation";

export default function About() {
  const router = useRouter();
  return (
    <div>
      <h1>About Page</h1>
      <p>This is the about page of our application.</p>
      <button
        onClick={() => router.push("/")}
        className="px-4 py-2 mt-4 text-white bg-blue-500 rounded-lg cursor-pointer"
      >
        Go to Home
      </button>
    </div>
  );
}
