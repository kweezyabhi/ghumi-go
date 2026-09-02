import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950 px-5">

      <div className="text-center">

        <p className="text-8xl font-black text-indigo-500">
          404
        </p>

        <h1 className="mt-4 text-3xl font-black text-white">
          Page Not Found
        </h1>

        <p className="mt-2 text-gray-400">
          The page you are looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white"
        >
          Go Home
        </Link>

      </div>

    </div>
  );
}

export default NotFound;
