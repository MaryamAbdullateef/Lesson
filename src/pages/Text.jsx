import React, { useState } from "react";

export default function Text() {

  const [number, setNumber] = useState("");

  const buttons = [
    { num: "1", letters: "" },
    { num: "2", letters: "ABC" },
    { num: "3", letters: "DEF" },
    { num: "4", letters: "GHI" },
    { num: "5", letters: "JKL" },
    { num: "6", letters: "MNO" },
    { num: "7", letters: "PQRS" },
    { num: "8", letters: "TUV" },
    { num: "9", letters: "WXYZ" },
    { num: "*", letters: "" },
    { num: "0", letters: "+" },
    { num: "#", letters: "" },
  ];

  const handleClick = (value) => {
    setNumber(number + value);
  };

  const clearNumber = () => {
    setNumber("");
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white">

      {/* Display Screen */}
      <div className="mb-8 text-3xl tracking-widest">
        {number || "Enter number"}
      </div>

      {/* Dial Pad */}
      
      <div className="grid grid-cols-3 gap-6">

        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={() => handleClick(btn.num)}
            className="w-24 h-24 bg-black rounded-2xl flex flex-col items-center justify-center text-white hover:bg-gray-800 transition"
          >
            <span className="text-3xl">{btn.num}</span>
            <span className="text-xs tracking-widest">{btn.letters}</span>
          </button>
        ))}

      </div>

      {/* Network Buttons */}
      <div className="flex gap-6 mt-10">

        <button
          onClick={ (clearNumber) => alert(`Dialing ${number} with MTN`)}
          className="bg-green-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700"
        >
          1 Glo NG
        </button>

        <button
          onClick={() => alert(`Dialing ${number} with MTN`)}
          className="bg-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700"
        >
          2 MTN NG
        </button>

      </div>

    </div>
  );
}