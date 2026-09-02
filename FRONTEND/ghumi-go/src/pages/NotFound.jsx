import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import Navbar from "../components/Navbar";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <div className="flex min-h-[80vh] items-center justify-center px-4 text-center">
        <div>
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-red-400/10 text-red-400">
            <AlertTriangle size={35} />
          </div>

          <h1 className="mt-6 text-5xl font-black">
            404
          </h1>

          <p className="mt-3 text-slate-500">
            The page you're looking for doesn't exist.
          </p>

          <Link
            to="/"
            className="mt-7 inline-block rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}