"use client";

import { useState } from "react";

export default function ClientCounter() {
  console.log("ClientCounter");
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1 className="mt-8 mb-4 text-2xl font-bold">Client Counter</h1>
      <p className="text-lg font-semibold">Count: {count}</p>
      <button
        className="px-4 py-2 mt-4 text-white bg-blue-500 rounded-lg"
        onClick={() => setCount(count + 1)}
      >
        Increment Counter
      </button>
      <button
        className="px-4 py-2 mt-4 ml-4 text-white bg-red-500 rounded-lg"
        onClick={() => setCount(count - 1)}
      >
        Decrement Counter
      </button>
    </div>
  );
}
