import {
  createContext,
  useContext,
  useMemo,
  useState
} from "react";

import {
  initialBikes,
  initialBookings,
  BOOKING_STATUS,
  BIKE_STATUS
} from "../types";

const BikeContext = createContext(null);

export function BikeProvider({ children }) {
  const [bikes, setBikes] = useState(initialBikes);

  const [bookings, setBookings] = useState(initialBookings);

  const [messages, setMessages] = useState({
    b1: [
      {
        id: "m1",
        senderId: "u2",
        text: "Hi! The bike is available near Hostel Block A.",
        time: "10:14 AM"
      },
      {
        id: "m2",
        senderId: "u1",
        text: "Great. Is a helmet included?",
        time: "10:16 AM"
      },
      {
        id: "m3",
        senderId: "u2",
        text: "Yes, one helmet is included.",
        time: "10:17 AM"
      }
    ]
  });

  const addBike = (bike) => {
    setBikes((prev) => [...prev, bike]);
  };

  const updateBike = (bikeId, updates) => {
    setBikes((prev) =>
      prev.map((bike) =>
        bike.id === bikeId
          ? {
              ...bike,
              ...updates
            }
          : bike
      )
    );
  };

  const approveBike = (bikeId) => {
    updateBike(bikeId, {
      isApproved: true,
      status: BIKE_STATUS.ACTIVE
    });
  };

  const rejectBike = (bikeId) => {
    updateBike(bikeId, {
      isApproved: false,
      status: BIKE_STATUS.INACTIVE
    });
  };

  const createBooking = (booking) => {
    const newBooking = {
      id: `bk-${Date.now()}`,
      status: BOOKING_STATUS.PENDING,
      ...booking
    };

    setBookings((prev) => [newBooking, ...prev]);

    return newBooking;
  };

  const updateBooking = (bookingId, status) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId
          ? {
              ...booking,
              status
            }
          : booking
      )
    );
  };

  const sendMessage = (bikeId, message) => {
    const newMessage = {
      id: `m-${Date.now()}`,
      senderId: "u1",
      text: message,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    setMessages((prev) => ({
      ...prev,
      [bikeId]: [
        ...(prev[bikeId] || []),
        newMessage
      ]
    }));
  };

  const value = useMemo(
    () => ({
      bikes,
      bookings,
      messages,
      addBike,
      updateBike,
      approveBike,
      rejectBike,
      createBooking,
      updateBooking,
      sendMessage
    }),
    [bikes, bookings, messages]
  );

  return (
    <BikeContext.Provider value={value}>
      {children}
    </BikeContext.Provider>
  );
}

export function useBikes() {
  const context = useContext(BikeContext);

  if (!context) {
    throw new Error("useBikes must be used inside BikeProvider");
  }

  return context;
}