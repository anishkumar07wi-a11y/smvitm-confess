"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!recipient || !message) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("confessions").insert([
      {
        recipient_name: recipient,
        message: message,
      },
    ]);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("✅ Confession Sent Successfully!");

    setRecipient("");
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 shadow-2xl">

        {/* Logo */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-3">🤫</div>

          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
            SMVITM Confess
          </h1>

          <p className="text-gray-400 mt-3">
            Send anonymous messages safely
          </p>
        </div>

        {/* Recipient */}
        <input
          type="text"
          placeholder="Recipient Name"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          className="w-full p-4 rounded-xl bg-zinc-800 text-white border border-zinc-700 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        {/* Message */}
        <textarea
          rows={7}
          placeholder="Write your confession..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-4 rounded-xl bg-zinc-800 text-white border border-zinc-700 mb-5 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
        />

        {/* Button */}
        <button
          onClick={sendMessage}
          disabled={loading}
          className="w-full p-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:scale-105 transition-all duration-300 shadow-lg"
        >
          {loading ? "Sending..." : "Send Confession"}
        </button>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-green-400 text-sm">
            🔒 100% Anonymous
          </p>

          <p className="text-gray-500 text-xs mt-2">
            Your identity is never revealed.
          </p>
        </div>
      </div>
    </main>
  );
}