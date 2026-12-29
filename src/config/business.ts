// Shop details.
export const BUSINESS_CONFIG = {
  shopName: "B Care Service",
  city: "Kolkata",
  streetAddress: "Pancheshwar Nath Shiv Mandir, East, Ghosh Para Rd, Singur",
  postcode: "743125",
  // Shop's Google Maps listing: name + address for search, place ID for the exact shop.
  mapQuery: "B Care Service, Pancheshwar Nath Shiv Mandir, East, Ghosh Para Rd, Singur, West Bengal 743125",
  mapPlaceId: "ChIJIw5Nwc-R-DkREqptMkis5Do",
  phoneDisplay: "8910400530",
  phoneE164: "918910400530", // country code 91 + number, required by wa.me
  email: "jafaraliansari54@gmail.com",
  hours: "Opens 10:00 AM",
  serviceRadiusKm: 30, // doorstep repair radius from the shop
  legalEntity: "Banty Care Service, owner Banty Khan",
  ownerName: "Banty Khan",
  currency: "INR",
} as const;
