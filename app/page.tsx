"use client";
import { useState } from "react";

const choices = [
  { id: "rock", label: "✊" },
  { id: "paper", label: "✋" },
  { id: "scissors", label: "✌️" },
] as const;
type Choice = typeof choices[number]["id"];

export default function Home() {
  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [message, setMessage] = useState("Make your move!");
  const [buttonColor, setButtonColor] = useState("bg-gray-800");

  const genCompChoice = (): Choice => {
    const random = Math.floor(Math.random() * choices.length);
    return choices[random].id;
  };

  const handleGame = (userChoice: Choice) => {
    const compChoice = genCompChoice();

    if (compChoice === userChoice) {
      setMessage("It's a Draw!");
      setButtonColor("bg-gray-700");
      return;
    }

    let userWins = false;
    if (userChoice === "rock") userWins = compChoice === "scissors";
    else if (userChoice === "paper") userWins = compChoice === "rock";
    else if (userChoice === "scissors") userWins = compChoice === "paper";

    if (userWins) {
      setUserScore((p) => p + 1);
      setMessage("You Win!");
      setButtonColor("bg-green-600");
    } else {
      setCompScore((p) => p + 1);
      setMessage("You Lose!");
      setButtonColor("bg-red-600");
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-start bg-[#B392AC] text-[#735D78] p-4">
      <h1 className="bg-[#735D78] text-[#f7d1cd] text-3xl sm:text-4xl md:text-5xl font-bold py-4 w-full text-center">
        Rock Paper Scissors
      </h1>

      <div className="flex flex-col sm:flex-row justify-evenly items-center w-full py-8 sm:py-10 bg-[#B392AC] gap-6">
        {choices.map(({ id, label }) => (
          <div
            key={id}
            onClick={() => handleGame(id)}
            className="hover:opacity-60 transition-all cursor-pointer text-6xl sm:text-7xl md:text-9xl"
          >
            {label}
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 mt-6 w-full max-w-md">
        <div className="flex justify-between w-full text-2xl sm:text-3xl font-semibold">
          <div className="text-center flex-1">
            <p>{userScore}</p>
            <p>You</p>
          </div>
          <div className="text-center flex-1">
            <p>{compScore}</p>
            <p>Computer</p>
          </div>
        </div>

        <button
          className={`text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg text-xl sm:text-2xl font-semibold transition-colors ${buttonColor}`}
        >
          {message}
        </button>
      </div>
    </main>
  );
}
