import {
  Bike,
  ShieldCheck
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">

        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-white">
            <Bike size={17} />
          </span>

          <div>
            <p className="text-sm font-black text-slate-950">
              CampusRide
            </p>

            <p className="text-xs text-slate-400">
              Built for campus mobility.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <ShieldCheck size={15} />
          Student-first • Verified users • Secure payments
        </div>

      </div>
    </footer>
  );
}