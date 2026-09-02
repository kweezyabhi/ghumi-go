import { Link } from "react-router-dom";
import { Bike } from "lucide-react";

function AuthPage({ children }) {
  return (
    <div className="min-h-screen bg-gray-950 px-5 py-10">

      <div className="mx-auto flex min-h-[90vh] max-w-md items-center justify-center">

        <div className="w-full">

          {/* LOGO */}
          <Link
            to="/"
            className="mb-8 flex items-center justify-center gap-3"
          >

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600">
              <Bike
                size={27}
                className="text-white"
              />
            </div>

            <div>
              <h1 className="text-2xl font-black text-white">
                Ghumi
              </h1>

              <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-300">
                Campus Rides
              </p>
            </div>

          </Link>

          {/* CARD */}
          <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">

            {children}

          </div>

          <Link
            to="/"
            className="mt-6 block text-center text-sm text-gray-500 hover:text-white"
          >
            ← Back to home
          </Link>

        </div>
      </div>
    </div>
  );
}

export default AuthPage;
