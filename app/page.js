"use client";
import { useState } from "react";
import { loginWithEmail, createAccount, resetEmail } from "./core/authLogic";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-600 to-pink-500 p-6">
      
      <div className="bg-white/20 backdrop-blur-xl shadow-2xl rounded-3xl p-8 w-full max-w-md border border-white/30">
        
        <h1 className="text-4xl font-bold text-center text-white drop-shadow">
          Welcome!!!
        </h1>
        <p className="text-center text-white/80 mt-2">
          Login or create an account to continue
        </p>

        <div className="mt-8 space-y-5">
          <div>
            <label className="text-white/90 text-sm font-semibold mb-1 block">
              Email
            </label>
            <input
              className="w-full bg-white/70 px-4 py-3 rounded-xl shadow focus:outline-none focus:ring-2 focus:ring-white/50 placeholder-gray-700"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
            />
          </div>

          <div>
            <label className="text-white/90 text-sm font-semibold mb-1 block">
              Password
            </label>
            <input
              className="w-full bg-white/70 px-4 py-3 rounded-xl shadow focus:outline-none focus:ring-2 focus:ring-white/50 placeholder-gray-700"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
            />
          </div>
        </div>

        <div className="mt-8 space-y-4">

          <button
            onClick={() => loginWithEmail(email, password, router)}
            className="w-full bg-white text-indigo-700 font-semibold py-3 rounded-xl shadow hover:bg-gray-200 transition"
          >
            Login
          </button>

          <button
            onClick={() => createAccount(email, password)}
            className="w-full bg-white text-indigo-700 font-semibold py-3 rounded-xl shadow hover:bg-gray-200 transition"
          >
            Create Account
          </button>

          <button
            onClick={() => resetEmail(email)}
            className="w-full bg-white text-indigo-700 font-semibold py-3 rounded-xl shadow hover:bg-gray-200 transition"
          >
            Forgot Password?
          </button>

        </div>
        

      </div>
    </div>
  );
}
