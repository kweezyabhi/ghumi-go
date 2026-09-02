export const ROLES = {
  RENTER: "renter",
  HOST: "host",
  ADMIN: "admin"
};

export const BOOKING_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  COMPLETED: "completed",
  DECLINED: "declined"
};

export const BIKE_STATUS = {
  PENDING: "pending",
  ACTIVE: "active",
  INACTIVE: "inactive"
};

export const initialUsers = [
  {
    id: "u1",
    fullName: "Rahul Sharma",
    phone: "+91 98765 43210",
    role: ROLES.RENTER,
    aadhaarUrl: "",
    drivingLicenseUrl: "",
    isVerified: false
  },
  {
    id: "u2",
    fullName: "Aman Verma",
    phone: "+91 91234 56789",
    role: ROLES.HOST,
    aadhaarUrl: "",
    drivingLicenseUrl: "",
    isVerified: true
  },
  {
    id: "u3",
    fullName: "Campus Admin",
    phone: "+91 90000 00000",
    role: ROLES.ADMIN,
    aadhaarUrl: "",
    drivingLicenseUrl: "",
    isVerified: true
  }
];

export const initialBikes = [
  {
    id: "b1",
    ownerId: "u2",
    makeModel: "Honda SP 125",
    licensePlate: "MP04 AB 4821",
    hourlyRate: 45,
    dailyRate: 320,
    pickupLocation: "Hostel Block A",
    city: "Bhopal",
    fuel: "Petrol",
    transmission: "Manual",
    helmet: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1558980664-10ea2a5c1f1a?auto=format&fit=crop&w=1200&q=85"
    ],
    rcUrl: "",
    nocUrl: "",
    isApproved: true,
    platformFeePaid: true,
    status: BIKE_STATUS.ACTIVE
  },
  {
    id: "b2",
    ownerId: "u2",
    makeModel: "TVS Raider 125",
    licensePlate: "MP04 CD 7290",
    hourlyRate: 50,
    dailyRate: 350,
    pickupLocation: "Hostel Block C",
    city: "Bhopal",
    fuel: "Petrol",
    transmission: "Manual",
    helmet: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=85"
    ],
    rcUrl: "",
    nocUrl: "",
    isApproved: true,
    platformFeePaid: true,
    status: BIKE_STATUS.ACTIVE
  },
  {
    id: "b3",
    ownerId: "u2",
    makeModel: "Bajaj Pulsar 150",
    licensePlate: "MP04 EF 1198",
    hourlyRate: 55,
    dailyRate: 390,
    pickupLocation: "MANIT Main Gate",
    city: "Bhopal",
    fuel: "Petrol",
    transmission: "Manual",
    helmet: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85"
    ],
    rcUrl: "",
    nocUrl: "",
    isApproved: true,
    platformFeePaid: true,
    status: BIKE_STATUS.ACTIVE
  },
  {
    id: "b4",
    ownerId: "u2",
    makeModel: "Royal Enfield Hunter 350",
    licensePlate: "MP04 GH 8082",
    hourlyRate: 90,
    dailyRate: 650,
    pickupLocation: "Library Road",
    city: "Bhopal",
    fuel: "Petrol",
    transmission: "Manual",
    helmet: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1558980394-0c95b0b8e3d7?auto=format&fit=crop&w=1200&q=85"
    ],
    rcUrl: "",
    nocUrl: "",
    isApproved: true,
    platformFeePaid: true,
    status: BIKE_STATUS.ACTIVE
  }
];

export const initialBookings = [
  {
    id: "bk1",
    bikeId: "b1",
    renterId: "u1",
    startTime: "2026-09-03T10:00",
    endTime: "2026-09-03T18:00",
    totalPrice: 320,
    status: BOOKING_STATUS.PENDING
  }
];