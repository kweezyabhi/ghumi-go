import { Link, useLocation } from "react-router-dom";
import { Bike } from "lucide-react";

function Footer() {
  const location = useLocation();

  if (
    location.pathname === "/login" ||
    location.pathname === "/register"
  ) {
    return null;
  }

  return (
    <footer className="bg-gray-950 px-5 py-12 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 md:grid-cols-4">

          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
                <Bike size={22} />
              </div>

              <div>
                <h2 className="font-black text-xl">
                  Ghumi
                </h2>

                <p className="text-xs text-indigo-300">
                  Campus Rides
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-6 text-gray-400">
              A trusted peer-to-peer bike rental platform built
              specifically for college students.
            </p>
          </div>

          <div>
            <h3 className="font-bold">
              Platform
            </h3>

            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <Link
                to="/consumer"
                className="block hover:text-white"
              >
                Find Bikes
              </Link>

              <Link
                to="/host"
                className="block hover:text-white"
              >
                List Your Bike
              </Link>

              <Link
                to="/register"
                className="block hover:text-white"
              >
                Create Account
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">
              Support
            </h3>

            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <p>Terms & Conditions</p>
              <p>Safety Guidelines</p>
              <p>Contact Support</p>
            </div>
          </div>

        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          © 2026 Ghumi Campus Rides. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
