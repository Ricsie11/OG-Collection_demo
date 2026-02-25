import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ArrowLeft } from "lucide-react";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (signup(name, email, password)) {
      navigate("/");
    } else {
      setError("Please fill in all fields.");
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col justify-center px-6 md:px-12 py-12 md:py-24 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-md w-full mx-auto relative z-10 pt-8 mt-4 md:mt-0">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-8 uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> Back to Store
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-display uppercase tracking-tight text-white mb-2">
            Create Account
          </h1>
          <p className="text-gray-400 text-sm tracking-wide mb-10">
            Join the Epic OG Collection for exclusive drops and faster checkout.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {error && (
              <div className="text-red-500 text-sm tracking-wide bg-red-500/10 p-4 border left border-red-500/20">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label
                className="text-xs uppercase tracking-widest text-gray-500 font-semibold"
                htmlFor="name"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-accent/30 border border-white/10 px-4 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder:text-gray-600"
                placeholder="Enter your full name"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                className="text-xs uppercase tracking-widest text-gray-500 font-semibold"
                htmlFor="email"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-accent/30 border border-white/10 px-4 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder:text-gray-600"
                placeholder="Enter your email"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                className="text-xs uppercase tracking-widest text-gray-500 font-semibold"
                htmlFor="password"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-accent/30 border border-white/10 px-4 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder:text-gray-600"
                placeholder="Create a password"
              />
            </div>

            <button
              type="submit"
              className="mt-4 w-full bg-transparent text-white border border-white py-4 uppercase tracking-[0.2em] font-bold text-sm hover:bg-white hover:text-black transition-colors"
            >
              Create Account
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-white hover:underline underline-offset-4"
            >
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
