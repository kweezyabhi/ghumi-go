import { useState, useEffect } from "react";
import { Search, Star, MapPin, ArrowRight } from "lucide-react";
import bikes from "../data/mockData";
import BookingModal from "../components/BookingModal";
import bhopalBg from "../assets/bhopal.jpg";
import animatedBike from "../assets/animation.gif"; 

function ConsumerDashboard() {
  const [search, setSearch] = useState("");
  const [selectedBike, setSelectedBike] = useState(null);
  
  // 🔥 STEP 2: State to track if the sticky search bar should be visible
  const [showStickySearch, setShowStickySearch] = useState(false);

  // 🔥 STEP 1: Scroll Listener to trigger the sticky bar
  useEffect(() => {
    const handleScroll = () => {
      // 350px is roughly where the main search bar scrolls out of view
      if (window.scrollY > 350) {
        setShowStickySearch(true);
      } else {
        setShowStickySearch(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredBikes = bikes.filter((bike) =>
    bike.make_model
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const playRevSound = () => {
    const audio = new Audio('/rev.mp3');
    audio.volume = 0.4; 
    audio.play().catch(error => {
      console.log("Audio play prevented by browser:", error);
    });
  };

  return (
    <div 
      className="min-h-screen text-white pt-20 relative bg-slate-950"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(2, 6, 23, 0.5), rgba(2, 6, 23, 0.7)), url(${bhopalBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >

      {/* 🔥 STEP 3: STICKY FLOATING SEARCH BAR (Slides down on scroll) 🔥 */}
      <div 
        className={`fixed top-0 left-0 right-0 z-[60] flex justify-center border-b border-slate-800 bg-slate-950/80 py-4 backdrop-blur-md transition-all duration-500 ${
          showStickySearch ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <div className="flex w-full max-w-xl items-center gap-3 rounded-lg bg-slate-900 px-4 py-2 shadow-2xl border border-slate-700">
          <Search size={18} className="text-orange-500" />
          {/* STEP 4: This input uses the exact same 'search' state as the main bar */}
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search bike model..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* TOP CENTER TEXT LOGO */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none select-none">
        <h1 className="text-3xl font-black italic tracking-[0.15em] drop-shadow-[0_4px_10px_rgba(0,0,0,1)]">
          <span className="text-white">GHUMI</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">-GO</span>
        </h1>
      </div>

      {/* COMPACT ANIMATED LOGIN BUTTON WITH FIRE HOVER & SOUND */}
      <div className="absolute top-4 right-6 z-50">
        <button 
          onMouseEnter={playRevSound}
          className="group relative block h-14 w-20 overflow-hidden rounded-xl border border-slate-700 bg-slate-800 shadow-lg transition-all duration-300 hover:scale-110 hover:border-orange-500 hover:shadow-orange-500/40"
        >
          
          <img 
            src={animatedBike} 
            alt="Login Bike" 
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="mt-4 text-[10px] font-black tracking-[0.15em] text-white drop-shadow-[0_2px_2px_rgba(0,0,0,1)] transition-colors duration-300 group-hover:text-orange-500">
              LOGIN
            </span>
          </div>

        </button>
      </div>

      {/* HEADER WITH VIDEO BACKGROUND */}
      <section className="relative overflow-hidden bg-black px-5 py-16 text-white sm:px-8 border-b border-slate-800">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-50 pointer-events-none"
        >
          <source src="/bikebg.mp4" type="video/mp4" />
        </video>

        <div className="relative z-10 mx-auto max-w-7xl">
          <h1 className="mt-2 text-4xl font-black">
            Find your next ride
          </h1>

          <p className="mt-2 text-sm text-gray-300">
            Browse verified bikes available around campus.
          </p>

          {/* MAIN SEARCH BAR */}
          <div className="mt-7 flex max-w-2xl items-center gap-3 rounded-2xl bg-white p-2 shadow-lg">
            <Search
              size={20}
              className="ml-3 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bike model..."
              className="w-full bg-transparent py-3 text-sm text-gray-900 outline-none"
            />
          </div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <main className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 z-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white">
              Available Bikes
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              {filteredBikes.length} bikes found
            </p>
          </div>

          <button className="hidden rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-white sm:block">
            Filter
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredBikes.map((bike) => (
            <div
              key={bike.id}
              onClick={() => setSelectedBike(bike)}
              className="cursor-pointer overflow-hidden rounded-3xl border border-slate-800 bg-white shadow-sm text-slate-900 transition hover:shadow-xl"
            >
              <img
                src={bike.image}
                alt={bike.make_model}
                className="h-52 w-full object-cover"
              />

              <div className="p-5">
                <div className="flex justify-between gap-2">
                  <h3 className="font-bold">
                    {bike.make_model}
                  </h3>

                  <span className="flex items-center gap-1 text-xs font-bold text-yellow-600">
                    <Star
                      size={13}
                      fill="currentColor"
                    />
                    {bike.owner_rating}
                  </span>
                </div>

                <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
                  <MapPin size={15} />
                  {bike.pickup_location}
                </p>

                <div className="mt-4 flex justify-between">
                  <div>
                    <span className="font-black">
                      ₹{bike.daily_rate}
                    </span>

                    <span className="text-xs text-gray-400">
                      /day
                    </span>
                  </div>

                  <span className="text-sm text-gray-500">
                    ₹{bike.hourly_rate}/hr
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedBike(bike);
                  }}
                  className="group relative mt-5 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-slate-900 py-3.5 text-sm font-black tracking-wide text-white transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:shadow-[0_10px_20px_rgba(249,115,22,0.3)]"
                >
                  <span className="relative z-10">Request to Book</span>
                  <ArrowRight 
                    size={16} 
                    className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" 
                  />
                </button>
                
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* BOOKING MODAL */}
      {selectedBike && (
        <BookingModal
          bike={selectedBike}
          onClose={() => setSelectedBike(null)}
        />
      )}

    </div>
  );
}

export default ConsumerDashboard;