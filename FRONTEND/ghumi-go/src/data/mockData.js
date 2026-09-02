export const mockBikes = [
  {
    id: "bike-1",
    owner_id: "host-1",
    make_model: "Royal Enfield Hunter 350",
    license_plate: "MP04 AB 1234",
    hourly_rate: 80,
    daily_rate: 650,
    pickup_location: "MANIT Hostel Block A",
    description:
      "Well maintained Hunter 350 available for campus and city rides.",
    image_urls: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80",
    ],
    specifications: {
      engine: "349cc",
      mileage: "35 km/l",
      transmission: "5 Speed",
      fuel: "Petrol",
    },
    owner: {
      name: "Rahul Sharma",
      rating: 4.8,
      phone: "9876543210",
    },
    is_approved: true,
    platform_fee_paid: true,
  },

  {
    id: "bike-2",
    owner_id: "host-2",
    make_model: "Honda Activa 6G",
    license_plate: "MP04 CD 5678",
    hourly_rate: 50,
    daily_rate: 400,
    pickup_location: "MANIT Hostel Block C",
    description:
      "Comfortable scooter perfect for daily college commuting.",
    image_urls: [
      "https://images.unsplash.com/photo-1558980664-10ea8c0f4a9c?auto=format&fit=crop&w=1200&q=80",
    ],
    specifications: {
      engine: "109.5cc",
      mileage: "45 km/l",
      transmission: "Automatic",
      fuel: "Petrol",
    },
    owner: {
      name: "Priya Verma",
      rating: 4.7,
      phone: "9876543211",
    },
    is_approved: true,
    platform_fee_paid: true,
  },

  {
    id: "bike-3",
    owner_id: "host-3",
    make_model: "Yamaha MT-15",
    license_plate: "MP04 EF 9012",
    hourly_rate: 90,
    daily_rate: 750,
    pickup_location: "MANIT Main Gate",
    description:
      "Sporty and powerful bike for weekend rides around Bhopal.",
    image_urls: [
      "https://images.unsplash.com/photo-1558980394-0c7d1b9e6f65?auto=format&fit=crop&w=1200&q=80",
    ],
    specifications: {
      engine: "155cc",
      mileage: "48 km/l",
      transmission: "6 Speed",
      fuel: "Petrol",
    },
    owner: {
      name: "Aditya Singh",
      rating: 4.9,
      phone: "9876543212",
    },
    is_approved: true,
    platform_fee_paid: true,
  },

  {
    id: "bike-4",
    owner_id: "host-4",
    make_model: "TVS Raider 125",
    license_plate: "MP04 GH 3456",
    hourly_rate: 60,
    daily_rate: 480,
    pickup_location: "MANIT Hostel Block B",
    description:
      "Lightweight and economical bike for students.",
    image_urls: [
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=80",
    ],
    specifications: {
      engine: "125cc",
      mileage: "56 km/l",
      transmission: "5 Speed",
      fuel: "Petrol",
    },
    owner: {
      name: "Vikas Patel",
      rating: 4.6,
      phone: "9876543213",
    },
    is_approved: true,
    platform_fee_paid: true,
  },
];

export const mockBookings = [
  {
    id: "booking-1",
    bike_id: "bike-1",
    renter_id: "student-1",
    start_time: "2026-09-03T10:00",
    end_time: "2026-09-03T18:00",
    total_price: 640,
    status: "pending",
  },
];

export const mockUsers = [
  {
    id: "student-1",
    full_name: "Demo Student",
    phone: "9999999999",
    role: "renter",
    is_verified: false,
    aadhaar_url:
      "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=800&q=80",
    driving_license_url:
      "https://images.unsplash.com/photo-1604537466573-5e94508fd243?auto=format&fit=crop&w=800&q=80",
  },
];