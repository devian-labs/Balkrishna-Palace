import type { Room } from "./types";
import { whatsappLink } from "./site";

export const rooms: Room[] = [
  {
    id: "palace",
    name: "The Palace",
    subtitle: "Balcony · City View",
    baseRate: 2699,
    maxGuests: 3,
    size: "140 sq.ft",
    bed: "1 Double",
    view: "City View",
    image:
      "https://media.easemytrip.com/media/Hotel/SHL-23051750105246/Room/Room4A9GnW.png",
    images: [
      "https://media.easemytrip.com/media/Hotel/SHL-23051750105246/Room/Room4A9GnW.png",
    ],
    features: [
      { icon: "door-open", label: "Private Balcony" },
      { icon: "building-2", label: "City View" },
      { icon: "wifi", label: "Free Wi-Fi" },
      { icon: "wind", label: "Air Conditioning" },
      { icon: "bell", label: "24-hr Room Service" },
      { icon: "sparkles", label: "24-hr Housekeeping" },
    ],
  },
  {
    id: "twins",
    name: "The Twins",
    subtitle: "Balcony · Hill View",
    baseRate: 3200,
    maxGuests: 2,
    size: "168 sq.ft",
    bed: "2 Single",
    view: "Hill View",
    image: "/assets/room-twins.webp",
    images: [
      "/assets/room-twins.webp",
      "/assets/rooms/the-twins/twins-1.webp",
      "/assets/rooms/the-twins/twins-2.webp",
      "/assets/rooms/the-twins/twins-3.webp",
    ],
    features: [
      { icon: "door-open", label: "Private Balcony" },
      { icon: "mountain", label: "Hill View" },
      { icon: "wifi", label: "Free Wi-Fi" },
      { icon: "bell", label: "24-hr Room Service" },
      { icon: "utensils", label: "In-room Dining" },
      { icon: "droplets", label: "Mineral Water" },
    ],
  },
  {
    id: "royals",
    name: "The Royals",
    subtitle: "Balcony · City View",
    baseRate: 5500,
    maxGuests: 3,
    size: "180 sq.ft",
    bed: "1 King",
    view: "Hill View",
    image: "/assets/rooms/the-royals/royals-1.webp",
    images: [
      "/assets/rooms/the-royals/royals-1.webp",
      "/assets/rooms/the-royals/royals-2.webp",
      "/assets/rooms/the-royals/royals-3.webp",
      "/assets/rooms/the-royals/royals-4.webp",
    ],
    featured: true,
    features: [
      { icon: "door-open", label: "Private Balcony" },
      { icon: "building-2", label: "City View" },
      { icon: "wifi", label: "Free Wi-Fi" },
      { icon: "bell", label: "24-hr Room Service" },
      { icon: "utensils", label: "In-room Dining" },
      { icon: "wind", label: "Air Purifier" },
    ],
  },
  {
    id: "suite",
    name: "Balkrishna Suite",
    subtitle: "Bathtub · Balcony · City or Hill View",
    baseRate: 7500,
    maxGuests: 3,
    size: "384 sq.ft",
    bed: "1 King",
    view: "Hill View",
    image: "/assets/rooms/the-suites/suites-2.webp",
    images: [
      "/assets/rooms/the-suites/suites-2.webp",
      "/assets/gallery-suite.webp",
      "/assets/gallery-bathtub.webp",
      "/assets/rooms/the-suites/suites-1.webp",
      "/assets/rooms/the-suites/suites-3.webp",
      "/assets/rooms/the-suites/suites-4.webp",
      "/assets/rooms/the-suites/suites-5.webp",
    ],
    featured: true,
    features: [
      { icon: "bath", label: "Private Bathtub" },
      { icon: "door-open", label: "Private Balcony" },
      { icon: "mountain", label: "City / Hill View" },
      { icon: "wifi", label: "Free Wi-Fi" },
      { icon: "bell", label: "Room Service" },
      { icon: "sparkles", label: "Daily Housekeeping" },
    ],
  },
];

export function getRoom(id: string): Room | undefined {
  return rooms.find((r) => r.id === id);
}

export const amenities = [
  { icon: "wifi", label: "Free Wi-Fi" },
  { icon: "utensils", label: "Multi-Cuisine Restaurant" },
  { icon: "car", label: "Free Parking" },
  { icon: "bell", label: "24/7 Room Service" },
  { icon: "coffee", label: "Complimentary Breakfast" },
  { icon: "users", label: "Banquet & Events" },
  { icon: "zap", label: "Power Backup" },
  { icon: "arrow-up-down", label: "Elevator / Lift" },
];

export const galleryCategories = [
  {
    id: "hotel",
    label: "The Hotel",
    images: [
      { src: "/assets/hotel/gallery-exterior.webp", alt: "Hotel Exterior" },
      { src: "/assets/hotel/hotel-exterior-night.webp", alt: "Hotel at Night" },
      { src: "/assets/hotel/corridor.webp", alt: "Hotel Corridor" },
      { src: "/assets/hotel/hotel-lobby.webp", alt: "Hotel Lobby" },
    ],
  },
  {
    id: "restobar",
    label: "Chill & Relax Restobar",
    images: [
      { src: "/assets/restobar/restobar-7.webp", alt: "Chill & Relax Restobar Sign" },
      { src: "/assets/restobar/restobar-1.webp", alt: "Restobar Signature Cocktails" },
      { src: "/assets/restobar/restobar-2.webp", alt: "Restobar Cocktail" },
      { src: "/assets/restobar/restobar-3.webp", alt: "Restobar Garnish Detail" },
      { src: "/assets/restobar/restobar-4.webp", alt: "Restobar Drinks" },
      { src: "/assets/restobar/restobar-5.webp", alt: "Restobar Cocktail Garnish" },
      { src: "/assets/restobar/restobar-6.webp", alt: "The Bar Counter" },
      { src: "/assets/restobar/restobar-8.webp", alt: "Restobar Ambience" },
    ],
  },
  {
    id: "banquet",
    label: "Banquet Hall",
    images: [
      { src: "/assets/banquet-hall/banquet-hall-1.webp", alt: "Banquet Hall Setup" },
      { src: "/assets/banquet-hall/banquet-hall-2.webp", alt: "Banquet Hall Celebration" },
      { src: "/assets/banquet-hall/banquet-hall-3.webp", alt: "Banquet Hall Catering" },
      { src: "/assets/banquet-hall/banquet-hall-4.webp", alt: "Banquet Hall Event Setup" },
    ],
  },
  {
    id: "restaurant",
    label: "Swad Sadan Restaurant",
    images: [
      { src: "/assets/restaurant/restaurant-1.webp", alt: "Swad Sadan Restaurant" },
      { src: "/assets/restaurant/restaurant-2.webp", alt: "Swad Sadan Restaurant Interior" },
      { src: "/assets/restaurant/restaurant-3.webp", alt: "Swad Sadan Restaurant Rooftop View" },
      { src: "/assets/restaurant/restaurant-4.webp", alt: "Swad Sadan Restaurant Signature Dish" },
    ],
  },
];

export const galleryImages = galleryCategories.flatMap((c) => c.images);

export const testimonials = [
  {
    name: "Rajesh Kumar",
    source: "Google Review · Verified Guest",
    text: "Responsible and helpful staff provide great service. Rooms are clean, comfortable, and well-maintained. The food is absolutely tasty. Highly recommended for anyone visiting Jeypore!",
  },
  {
    name: "Priya Sharma",
    source: "Google Review · Verified Guest",
    text: "Best hotel in Jeypore, without a doubt. The view from the restaurant is fantastic. Spacious, clean rooms and a team that truly cares about your experience. Will absolutely return!",
  },
  {
    name: "Amit Patel",
    source: "Goibibo Review · Verified Guest",
    text: "Very popular among tourists visiting Koraput district. The food, hospitality, and cleanliness are all top-notch. One of the better three-star hotels I have stayed in across Odisha.",
  },
  {
    name: "Sunita Mishra",
    source: "Google Review · Verified Guest",
    text: "Attended a wedding reception here and the banquet arrangements were magnificent. The staff goes above and beyond to ensure every event is perfect. Highly recommended!",
  },
];

export const trustStats = [
  { value: "4.5", star: true, label: "Google · 2,000+ Reviews" },
  { value: "4.1", star: true, label: "MakeMyTrip · 122 Reviews" },
  { value: "4.2", star: true, label: "Goibibo · 23 Reviews" },
  { value: "₹2,699", star: false, label: "Starting Price", suffix: "/night" },
];

/** OTA / external booking platform links — kept exactly as on the v1 site. */
export const otaLinks = [
  {
    name: "Direct",
    note: "Best Rate",
    logo: null,
    href: whatsappLink(
      "Hi, I would like to book a room at The Balkrishna Palace.",
    ),
    highlight: true,
  },
  {
    name: "MakeMyTrip",
    note: "4.1 ★",
    logo: "/assets/logo-mmt.webp",
    href: "https://www.makemytrip.com/hotels/hotel-details/?hotelId=202304112224393540&checkin=06222026&checkout=06232026&city=CTJEY&country=IN&roomCount=1&roomStayQualifier=2e0e&rsc=1e2e0e&totalGuestCount=2",
  },
  {
    name: "Goibibo",
    note: "4.2 ★",
    logo: "/assets/logo-goibibo.webp",
    href: "https://www.goibibo.com/hotels/hotel-details/?checkin=20260622&checkout=20260623&roomString=1-2-0&searchText=Balkrishna%20palace&locusId=CTJEY&locusType=city&cityCode=CTJEY&cc=IN&giHotelId=2955103442769612792&mmtId=202304112224393540&topHtlId=202304112224393540&sType=hotel",
  },
  {
    name: "Agoda",
    note: "Book Now",
    logo: "/assets/logo-agoda.webp",
    href: "https://www.agoda.com/en-in/balkrishna-palace-h56135110/hotel/jeypore-in.html?countryId=35&adults=2&children=0&rooms=1&currencyCode=INR",
  },
  {
    name: "Cleartrip",
    note: "Book Now",
    logo: "/assets/logo-cleartrip.webp",
    href: "https://www.cleartrip.com/hotels/details/4279322?c=22062026|23062026&r=2,0",
  },
  {
    name: "Ixigo",
    note: "Book Now",
    logo: "/assets/logo-ixigo.webp",
    href: "https://www.ixigo.com/hotels/1750460/details?hotelInfoToken=true|2022|1&checkinDate=22062026&checkoutDate=23062026&adultCount=2&roomCount=1&childCount=0&hName=The%20Balkrishna%20Palace",
  },
  {
    name: "EaseMyTrip",
    note: "Book Now",
    logo: "/assets/logo-easemytrip.webp",
    href: "https://www.easemytrip.com/hotel-new/details?e=1781892814085&city=JEYPORE,%20INDIA&cin=22%2F06%2F2026&cOut=23%2F06%2F2026&Hotel=NA&Rooms=1&pax=2&ecid=EMTHOTEL-4378788&hid=EMTHOTEL-4378788",
  },
];
