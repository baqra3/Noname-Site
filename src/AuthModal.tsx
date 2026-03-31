/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Eye, EyeOff } from "lucide-react";

interface User {
  username: string;
  email: string;
  password: string;
}

interface AuthModalProps {
  mode: "signin" | "signup";
  onClose: () => void;
  onAuth: (user: { username: string; email: string }) => void;
  onSwitchMode: (mode: "signin" | "signup") => void;
}

function getUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem("noname_users") || "[]");
  } catch {
    return [];
  }
}

function saveUser(user: User) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("noname_users", JSON.stringify(users));
}

export default function AuthModal({ mode, onClose, onAuth, onSwitchMode }: AuthModalProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const isSignUp = mode === "signup";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (isSignUp) {
      if (username.trim().length < 2) {
        setError("Username must be at least 2 characters.");
        return;
      }
      if (!email.includes("@")) {
        setError("Enter a valid email.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      const users = getUsers();
      if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
        setError("An account with this email already exists.");
        return;
      }
      saveUser({ username: username.trim(), email: email.toLowerCase(), password });
      onAuth({ username: username.trim(), email: email.toLowerCase() });
    } else {
      const users = getUsers();
      const user = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      if (!user) {
        setError("Wrong email or password.");
        return;
      }
      onAuth({ username: user.username, email: user.email });
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, rotate: -1 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-[#0a0a0a] border-2 border-white w-full max-w-md relative"
          style={{ boxShadow: "6px 6px 0px #ff0055" }}
        >
          {/* Header */}
          <div className="bg-[#ff0055] px-6 py-4 flex justify-between items-center">
            <span className="font-graffiti text-white text-xl">
              {isSignUp ? "JOIN THE CREW" : "WELCOME BACK"}
            </span>
            <button onClick={onClose}>
              <X className="w-5 h-5 text-white hover:scale-110 transition-transform" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} autoComplete="off" className="p-6 space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-widest mb-1 opacity-60">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="your_tag"
                  className="w-full bg-transparent border-b-2 border-white/30 focus:border-[#ff0055] outline-none py-2 font-mono text-sm transition-colors placeholder:opacity-30"
                  autoComplete="off"
                />
              </div>
            )}

            <div>
              <label className="block text-[10px] font-mono font-bold uppercase tracking-widest mb-1 opacity-60">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full bg-transparent border-b-2 border-white/30 focus:border-[#ff0055] outline-none py-2 font-mono text-sm transition-colors placeholder:opacity-30"
                autoComplete="off"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold uppercase tracking-widest mb-1 opacity-60">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isSignUp ? "min. 6 characters" : "••••••••"}
                  className="w-full bg-transparent border-b-2 border-white/30 focus:border-[#ff0055] outline-none py-2 font-mono text-sm transition-colors placeholder:opacity-30 pr-8"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-2 opacity-40 hover:opacity-100 transition-opacity"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-[#ff0055] font-mono text-xs border-l-2 border-[#ff0055] pl-2"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              className="w-full bg-white text-black font-display text-xl py-3 uppercase hover:bg-[#ff0055] hover:text-white transition-all transform hover:-translate-y-0.5 mt-2"
            >
              {isSignUp ? "CREATE ACCOUNT" : "SIGN IN"}
            </button>

            <p className="text-center font-mono text-xs opacity-50 pt-2">
              {isSignUp ? "Already in the crew?" : "New to NONAME?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setError("");
                  onSwitchMode(isSignUp ? "signin" : "signup");
                }}
                className="text-[#ff0055] underline hover:opacity-100"
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
