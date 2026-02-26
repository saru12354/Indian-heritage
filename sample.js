import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">React Counter</h1>

      <div className="bg-white shadow-md rounded-2xl p-8 text-center">
        <p className="text-4xl font-semibold text-blue-600 mb-6">{count}</p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setCount(count - 1)}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-xl transition duration-200"
          >
            Decrement
          </button>

          <button
            onClick={() => setCount(0)}
            className="bg-gray-400 hover:bg-gray-500 text-white font-medium py-2 px-4 rounded-xl transition duration-200"
          >
            Reset
          </button>

          <button
            onClick={() => setCount(count + 1)}
            className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-xl transition duration-200"
          >
            Increment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
