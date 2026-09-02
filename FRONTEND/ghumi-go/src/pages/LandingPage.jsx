import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bike,
  CalendarDays,
  ChevronRight,
  Clock3,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

import bikes from "../data/mockData";
import BikeCard from "../components/BikeCard";

function LandingPage() {
  const [search, setSearch] = useState("");

  const filteredBikes = bikes.filter((bike) =>
    bike.make_model.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#171714]">
      {/* =========================================================
          HERO
      ========================================================== */}
      <section className="relative min-h-[760px] overflow-hidden bg-[#171714] sm:min-h-[820px]">
        {/* Real background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/background.png')",
          }}
        />

        {/* Premium cinematic grading */}
        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#171714] to-transparent" />

        {/* HERO CONTENT */}
        <div className="relative mx-auto flex min-h-[760px] max-w-7xl flex-col justify-center px-5 pb-28 pt-28 sm:min-h-[820px] sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            
            {/* Main heading */}
            <h1
              className="max-w-3xl text-[3.3rem] font-black leading-[0.94] tracking-[-0.055em] text-white sm:text-6xl md:text-7xl lg:text-[5.8rem]"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              Your campus.
              <br />

              <span className="text-[#f3a43b]">Your ride.</span>
            </h1>

            <p className="mt-7 max-w-xl text-[15px] leading-7 text-white/75 sm:text-lg sm:leading-8">
              Rent bikes directly from fellow students.
              <br className="hidden sm:block" />
              Simple, verified and built around campus life.
            </p>

            {/* =====================================================
                SEARCH PANEL
            ====================================================== */}
            <div className="mt-9 max-w-4xl">
              <div className="overflow-hidden rounded-[18px] bg-white p-2 shadow-[0_25px_70px_rgba(0,0,0,0.35)]">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  {/* Search */}
                  <div className="flex min-h-[62px] flex-1 items-center gap-3 border-b border-[#e8e6e1] px-4 sm:border-b-0 sm:border-r">
                    <Search
                      size={21}
                      strokeWidth={2}
                      className="shrink-0 text-[#77756f]"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#96938c]">
                        Find your ride
                      </p>

                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search bikes, scooters..."
                        className="w-full bg-transparent text-[15px] font-medium text-[#171714] outline-none placeholder:text-[#99968f]"
                      />
                    </div>
                  </div>

                  {/* Location */}
                  <div className="hidden min-h-[62px] w-[190px] items-center gap-3 px-4 sm:flex">
                    <MapPin
                      size={20}
                      strokeWidth={2}
                      className="shrink-0 text-[#77756f]"
                    />

                    <div>
                      <p className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#96938c]">
                        Location
                      </p>

                      <p className="text-sm font-semibold text-[#24231f]">
                        MANIT Campus
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/consumer"
                    className="flex min-h-[58px] items-center justify-center gap-2 rounded-[12px] bg-[#f29f32] px-7 text-sm font-extrabold text-[#171714] transition duration-200 hover:bg-[#ffad42] active:scale-[0.98]"
                  >
                    Search
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to="/consumer"
                className="group flex items-center gap-2 rounded-[10px] bg-white px-5 py-3.5 text-sm font-extrabold text-[#171714] transition duration-200 hover:bg-[#f4f2ed]"
              >
                Explore bikes
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/host"
                className="flex items-center gap-2 rounded-[10px] border border-white/30 bg-black/15 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-[2px] transition duration-200 hover:border-white/50 hover:bg-black/30"
              >
                List your bike
              </Link>
            </div>
          </div>

          {/* Hero bottom information */}
          <div className="absolute bottom-9 left-5 right-5 flex flex-col justify-between gap-5 border-t border-white/15 pt-5 sm:left-8 sm:right-8 sm:flex-row lg:left-10 lg:right-10">
            <div className="flex items-center gap-6 text-xs font-medium text-white/65">
              <span className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#f3a43b]" />
                Verified students
              </span>

              <span className="hidden h-4 w-px bg-white/20 sm:block" />

              <span className="flex items-center gap-2">
                <MapPin size={15} className="text-[#f3a43b]" />
                Around campus
              </span>
            </div>

            <div className="text-xs font-medium text-white/50">
              Ride local. Ride smarter.
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          TRUST STRIP
      ========================================================== */}
      <section className="border-b border-[#dedbd3] bg-[#f5f3ee]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
          <TrustItem
            icon={<ShieldCheck size={20} />}
            title="Verified users"
            text="Students you can trust"
          />

          <TrustItem
            icon={<Bike size={20} />}
            title="Quality rides"
            text="Bikes checked before listing"
          />

          <TrustItem
            icon={<Clock3 size={20} />}
            title="Flexible rentals"
            text="Rent when you need it"
          />

          <TrustItem
            icon={<MessageCircle size={20} />}
            title="Direct chat"
            text="Talk to the bike owner"
          />
        </div>
      </section>

      {/* =========================================================
          FEATURED BIKES
      ========================================================== */}
      <section
        id="bikes"
        className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
      >
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-7 bg-[#f29f32]" />

              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9a6a2d]">
                Available around campus
              </p>
            </div>

            <h2 className="text-4xl font-black tracking-[-0.04em] text-[#171714] sm:text-5xl">
              Find your ride.
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-[#77746d] sm:text-base">
              Bikes listed by students, for students. Pick a ride that fits
              your day and get moving.
            </p>
          </div>

          <Link
            to="/consumer"
            className="group flex w-fit items-center gap-2 text-sm font-extrabold text-[#171714]"
          >
            View all bikes
            <ChevronRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Bike grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredBikes.slice(0, 4).map((bike) => (
            <BikeCard key={bike.id} bike={bike} />
          ))}
        </div>

        {/* No result */}
        {filteredBikes.length === 0 && (
          <div className="mt-10 border border-dashed border-[#cbc7bd] bg-white px-6 py-16 text-center">
            <Search className="mx-auto mb-4 text-[#9a968d]" size={30} />

            <h3 className="text-lg font-extrabold text-[#25241f]">
              No bikes found
            </h3>

            <p className="mt-2 text-sm text-[#77746d]">
              Try searching for another bike or scooter.
            </p>
          </div>
        )}
      </section>

      {/* =========================================================
          HOW IT WORKS
      ========================================================== */}
      <section className="border-y border-[#dedbd3] bg-[#ebe8e0]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-7 bg-[#f29f32]" />

              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9a6a2d]">
                How it works
              </p>
            </div>

            <h2 className="text-4xl font-black tracking-[-0.04em] text-[#171714] sm:text-5xl">
              From search to ride.
              <br />
              <span className="text-[#77746d]">It’s that simple.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden border border-[#d4d0c7] bg-[#d4d0c7] md:grid-cols-3">
            <StepCard
              number="01"
              icon={<Search size={22} />}
              title="Find a bike"
              text="Browse bikes available around your campus and choose the one that works for you."
            />

            <StepCard
              number="02"
              icon={<CalendarDays size={22} />}
              title="Request a booking"
              text="Choose your rental dates and send a booking request directly to the owner."
            />

            <StepCard
              number="03"
              icon={<Bike size={22} />}
              title="Pick up & ride"
              text="Once approved, connect with the owner, collect your bike and start riding."
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          WHY GHUMI
      ========================================================== */}
      <section className="bg-[#171714]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left */}
          <div className="relative overflow-hidden px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#f29f32]/10 blur-3xl" />

            <div className="relative">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-7 bg-[#f3a43b]" />

                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#f3a43b]">
                  Why Ghumi
                </p>
              </div>

              <h2 className="max-w-lg text-4xl font-black leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl">
                Your campus is easier
                <span className="text-[#f3a43b]"> on two wheels.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/55 sm:text-base">
                No rental shops. No complicated process. Just students helping
                students get around campus affordably.
              </p>

              <Link
                to="/consumer"
                className="mt-8 inline-flex items-center gap-2 border-b border-[#f3a43b] pb-2 text-sm font-extrabold text-white transition hover:text-[#f3a43b]"
              >
                Start exploring
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Right */}
          <div className="grid border-t border-white/10 sm:grid-cols-2 lg:border-l lg:border-t-0">
            <FeatureItem
              icon={<UserRound size={21} />}
              title="Made for students"
              text="Built around the way campus communities actually move."
            />

            <FeatureItem
              icon={<ShieldCheck size={21} />}
              title="Trust first"
              text="User verification and bike approval keep the marketplace safer."
            />

            <FeatureItem
              icon={<Sparkles size={21} />}
              title="Better value"
              text="Peer-to-peer rentals can be more affordable than traditional rentals."
            />

            <FeatureItem
              icon={<MessageCircle size={21} />}
              title="Talk directly"
              text="Chat with the owner instead of dealing with a rental counter."
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          HOST CTA
      ========================================================== */}
      <section className="bg-[#f5f3ee]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="relative overflow-hidden bg-[#d9d5cb] px-6 py-12 sm:px-10 sm:py-14 lg:px-16">
            {/* Decorative blocks */}
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[35px] border-[#f29f32]/20" />

            <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-7 bg-[#f29f32]" />

                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#8c612a]">
                    For bike owners
                  </p>
                </div>

                <h2 className="text-4xl font-black leading-tight tracking-[-0.04em] text-[#171714] sm:text-5xl">
                  Your bike is sitting idle.
                  <br />
                  <span className="text-[#77746d]">Let it earn.</span>
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-6 text-[#66635c] sm:text-base">
                  List your bike on Ghumi and connect with verified students
                  looking for an easy way to get around campus.
                </p>
              </div>

              <Link
                to="/host"
                className="group flex w-fit shrink-0 items-center gap-3 rounded-[10px] bg-[#171714] px-6 py-4 text-sm font-extrabold text-white transition duration-200 hover:bg-[#292823]"
              >
                List your bike
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================== */}
      <section className="border-t border-[#dedbd3] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 lg:px-10 lg:py-20">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9a6a2d]">
            Ready to ride?
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-[#171714] sm:text-4xl">
            Find a bike. Get moving.
          </h2>

          <Link
            to="/consumer"
            className="mt-7 inline-flex items-center gap-2 rounded-[10px] bg-[#171714] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#2b2a25]"
          >
            Explore bikes
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}

/* =============================================================
   SMALL COMPONENTS
============================================================= */

function TrustItem({ icon, title, text }) {
  return (
    <div className="flex items-center gap-4 border-b border-[#dedbd3] px-5 py-6 last:border-b-0 sm:px-7 lg:border-b-0 lg:border-r lg:last:border-r-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white text-[#a36c28]">
        {icon}
      </div>

      <div>
        <p className="text-sm font-extrabold text-[#24231f]">{title}</p>

        <p className="mt-0.5 text-[11px] text-[#88857d]">{text}</p>
      </div>
    </div>
  );
}

function StepCard({ number, icon, title, text }) {
  return (
    <div className="bg-[#f5f3ee] p-7 sm:p-9">
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center bg-[#171714] text-[#f3a43b]">
          {icon}
        </div>

        <span className="text-xs font-black tracking-[0.15em] text-[#aaa69d]">
          {number}
        </span>
      </div>

      <h3 className="mt-10 text-xl font-black tracking-[-0.02em] text-[#171714]">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-[#77746d]">{text}</p>
    </div>
  );
}

function FeatureItem({ icon, title, text }) {
  return (
    <div className="border-b border-white/10 p-8 last:border-b-0 sm:p-10 lg:border-b lg:border-white/10">
      <div className="flex h-10 w-10 items-center justify-center bg-[#f3a43b] text-[#171714]">
        {icon}
      </div>

      <h3 className="mt-7 text-lg font-extrabold text-white">{title}</h3>

      <p className="mt-3 max-w-xs text-sm leading-6 text-white/50">{text}</p>
    </div>
  );
}

export default LandingPage;