import React from "react";

export default function Card({ speed, text, price }) {
  return (
    <div className="w-75 p-5 bg-transparent border-solid text-white h-100 rounded-lg border-2 border-gray-700">
      <h1 className="text-3xl font-sans font-bold">{speed}</h1>
      <h1 className="text-3xl font-sans font-bold my-5">{price}</h1>
      <p className="text-lg my-5">{text}</p>
      <button className="border-2 w-60 h-14 border-solid hover:bg-gradient-to-r hover:from-blue-700 hover:to-pink-500 hover:border-none rounded-xl transition ease-in-out delay-50 duration-300">
        დაწყება{" "}
      </button>
    </div>
  );
}
