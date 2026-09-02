import {
  Bike,
  Menu,
  ShieldCheck,
  UserRound,
  X
} from "lucide-react";

import { useState } from "react";
import { ROLES } from "../types";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ role, setRole }) {
  const [open, setOpen] = useState(false);

  const {
    currentUser,
    loginAs
  } = useAuth();

  const changeRole = (nextRole) => {
    loginAs(nextRole);
    setRole(nextRole);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

        <button
          onClick={() => setRole(ROLES.RENTER)}
          className="flex items-center gap-2"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
            <Bike size={20} />
          </span>

          <span className="text-left">
            <span className="block text-sm font-black tracking-tight text-slate-950">
              CampusRide
            </span>

            <span className="hidden text-[10px] font-semibold text-slate-400 sm:block">
              Peer-to-peer mobility
            </span>
          </span>
        </button>

        <div className="hidden items-center gap-2 md:flex">
          {[
            [ROLES.RENTER, "Rent a bike"],
            [ROLES.HOST, "List my bike"],
            [ROLES.ADMIN, "Admin"]
          ].map(([value, label]) => (
            <button
              key={value}
              onClick={() => changeRole(value)}
              className={`rounded-xl px-3 py-2 text-sm font-bold transition ${
                role === value
                  ? "bg-slate-950 text-white"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">

          <div className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 sm:flex">
            {currentUser?.role === ROLES.ADMIN ? (
              <ShieldCheck size={15} />
            ) : (
              <UserRound size={15} />
            )}

            <span className="text-xs font-bold capitalize text-slate-700">
              {currentUser?.role}
            </span>
          </div>

          <button
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 md:hidden"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>

        </div>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white p-3 md:hidden">

          {[
            [ROLES.RENTER, "Rent a bike"],
            [ROLES.HOST, "List my bike"],
            [ROLES.ADMIN, "Admin"]
          ].map(([value, label]) => (
            <button
              key={value}
              onClick={() => changeRole(value)}
              className={`mb-1 w-full rounded-xl px-4 py-3 text-left text-sm font-bold ${
                role === value
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {label}
            </button>
          ))}

        </div>
      )}
    </header>
  );
}