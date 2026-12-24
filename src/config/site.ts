/**
 * Everything a client would change lives in this one file.
 * To re-skin this demo for a real cafe: edit the values below,
 * swap the photos in /public/images, and adjust the colors in globals.css.
 */

export type MenuItem = {
  name: string;
  description: string;
  price: number; // pesos
  tag?: "Bestseller" | "New" | "House special";
  image?: string; // path in /public, e.g. "/images/spanish-latte.webp"
};

export type MenuCategory = {
  id: string;
  name: string;
  note?: string;
  items: MenuItem[];
};

export type Review = {
  name: string;
  rating: number;
  date: string;
  text: string;
  source: "Google" | "Facebook";
};

export const site = {
  name: "Coffee and Cakes",
  tagline: "Slow mornings, good coffee and cakes baked fresh every day in Davao City.",
  isDemo: true, // shows the demo ribbon and "Sample reviews" labels
  // Agency credit in the demo ribbon and footer. Set url once the Simmerly Web site is live.
  agency: { name: "Simmerly Web", url: "https://simmerlyweb.vercel.app" },

  contact: {
    phone: "0917 234 5678",
    phoneHref: "tel:+639172345678",
    email: "hello@coffeeandcakes.ph",
    messenger: "https://m.me/coffeeandcakesdemo",
    facebook: "https://facebook.com/coffeeandcakesdemo",
    instagram: "https://instagram.com/coffeeandcakesdemo",
    address: "Ground floor, Example Building, Juna Avenue, Matina, Davao City",
    landmark: "Two doors down from the corner bakeshop, look for the green awning",
    mapEmbed: "https://www.google.com/maps?q=Juna+Avenue,+Matina,+Davao+City&output=embed",
    mapLink: "https://www.google.com/maps?q=Juna+Avenue,+Matina,+Davao+City",
    googleReviewsUrl: "https://www.google.com/maps",
    foodpanda: "https://www.foodpanda.ph",
    grabfood: "https://food.grab.com/ph/en/",
  },

  // Opening hours, used for the live "Open now" badge (Philippine time).
  // day: 0 = Sunday ... 6 = Saturday. Times are 24-hour.
  hours: [
    { day: 0, open: "08:00", close: "21:00" },
    { day: 1, open: "07:00", close: "22:00" },
    { day: 2, open: "07:00", close: "22:00" },
    { day: 3, open: "07:00", close: "22:00" },
    { day: 4, open: "07:00", close: "22:00" },
    { day: 5, open: "07:00", close: "23:00" },
    { day: 6, open: "08:00", close: "23:00" },
  ],
  hoursSummary: [
    { days: "Monday – Thursday", time: "7:00 AM – 10:00 PM" },
    { days: "Friday", time: "7:00 AM – 11:00 PM" },
    { days: "Saturday", time: "8:00 AM – 11:00 PM" },
    { days: "Sunday", time: "8:00 AM – 9:00 PM" },
  ],

  amenities: [
    { title: "Fast Wi-Fi", text: "Free 100 Mbps fiber. Ask the barista for the password." },
    { title: "Power outlets", text: "Outlets at most tables and along the window bar." },
    { title: "Parking", text: "Free parking for 6 cars in front, more along the side street." },
    { title: "Study friendly", text: "Quiet corner upstairs. No time limit on weekdays." },
  ],

  images: {
    hero: "https://images.unsplash.com/photo-1593443320739-77f74939d0da?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8bGF0dGUlMjBhcnQlMjBjYWZlfGVufDB8MXx8fDE3OTcwNDE3OTd8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
    story: "https://images.unsplash.com/photo-1507915135761-41a0a222c709?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8Mnx8YmFyaXN0YSUyMG1ha2luZyUyMGNvZmZlZXxlbnwwfDB8fHwxNzk3MDQxNzk3fDI&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
    exterior: "https://images.unsplash.com/photo-1759269106058-a52e5ac35e01?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8Y296eSUyMGNhZmUlMjBjb3JuZXJ8ZW58MHwxfHx8MTc5NzA0MTc5N3wy&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1687069414027-a55a9f7fbdca?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8Y2FmZSUyMHdpbmRvdyUyMHNlYXR8ZW58MHwxfHx8MTc5NzA0MTgwNnwy&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1758221052634-33f352d1318b?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8M3x8cG91ciUyMG92ZXIlMjBjb2ZmZWV8ZW58MHx8fHwxNzk3MDQxODI2fDI&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1711672284661-bd70e38f31b2?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8M3x8cGFzdHJpZXMlMjBkaXNwbGF5JTIwYmFrZXJ5fGVufDB8MHx8fDE3OTcwNDE4MjZ8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1545731939-9c302d5d27ed?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8bGF0dGUlMjBhcnQlMjB0b3AlMjB2aWV3fGVufDB8fHx8MTc5NzA0MTgyNnwy&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1743389412243-7dbfdf6c48dd?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8bGFwdG9wJTIwaW4lMjBjYWZlfGVufDB8MXx8fDE3OTcwNDE4MjZ8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1631857455684-a54a2f03665f?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8Mnx8Y2FrZSUyMGRpc3BsYXl8ZW58MHwwfHx8MTc5NzA0MTgyN3wy&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
    ],
  },

  menu: [
    {
      id: "coffee",
      name: "Coffee",
      note: "Hot or iced. Oat milk +₱30.",
      items: [
        { name: "Spanish Latte", description: "Espresso, milk and a touch of condensed milk.", price: 160, tag: "Bestseller", image: "https://images.unsplash.com/photo-1721273109514-f9d9eee0a128?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8M3x8aWNlZCUyMGxhdHRlfGVufDB8Mnx8fDE3OTcwNDE3OTd8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80" },
        { name: "Durian Cream Latte", description: "Our Davao signature. Espresso with a light durian cream foam.", price: 185, tag: "House special", image: "https://images.unsplash.com/photo-1553578615-ee00f2db2c5c?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8Mnx8bGF0dGUlMjBmb2FtJTIwY3JlYW18ZW58MHwyfHx8MTc5NzA0MTgwNnwy&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80" },
        { name: "Sea Salt Cold Brew", description: "18-hour cold brew topped with salted cream.", price: 175, tag: "New", image: "https://images.unsplash.com/photo-1789305577934-87366eea7089?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8M3x8bGF0dGUlMjBmb2FtJTIwY3JlYW18ZW58MHwyfHx8MTc5NzA0MTgwNnwy&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80" },
        { name: "Caramel Macchiato", description: "Vanilla milk, espresso and house caramel drizzle.", price: 170 },
        { name: "Cappuccino", description: "Equal parts espresso, steamed milk and foam.", price: 150 },
        { name: "Mocha", description: "Espresso with dark chocolate and steamed milk.", price: 165 },
        { name: "Americano", description: "Double shot of espresso over hot water or ice.", price: 120 },
      ],
    },
    {
      id: "non-coffee",
      name: "Non-coffee",
      items: [
        { name: "Matcha Latte", description: "Ceremonial-grade matcha whisked with milk.", price: 165, tag: "Bestseller" },
        { name: "Strawberry Milk", description: "House strawberry compote with fresh milk.", price: 150 },
        { name: "Dark Chocolate", description: "Rich Davao cacao, hot or iced.", price: 155 },
        { name: "Calamansi Honey Iced Tea", description: "Black tea, calamansi and wild honey.", price: 110 },
      ],
    },
    {
      id: "cakes",
      name: "Cakes & Pastries",
      note: "Baked fresh every morning. Whole cakes on 2 days' notice.",
      items: [
        { name: "Burnt Basque Cheesecake", description: "Creamy center, caramelized top. Per slice.", price: 195, tag: "Bestseller", image: "https://images.unsplash.com/photo-1676300185983-d5f242babe34?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8Mnx8YmFzcXVlJTIwY2hlZXNlY2FrZXxlbnwwfHx8fDE3OTcwNDE4MDZ8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80" },
        { name: "Chocolate Fudge Cake", description: "Three layers of moist chocolate cake and fudge.", price: 175 },
        { name: "Ube Cheese Roll", description: "Soft ube bread with a salty cheese center.", price: 95 },
        { name: "Butter Croissant", description: "Flaky, buttery, baked every morning.", price: 95 },
        { name: "Cinnamon Roll", description: "Brown sugar and cinnamon swirl with cream cheese glaze.", price: 110 },
        { name: "Carrot Walnut Cake", description: "Spiced carrot cake with cream cheese frosting.", price: 165 },
      ],
    },
    {
      id: "meals",
      name: "All-day Meals",
      items: [
        { name: "Beef Tapa Rice Bowl", description: "Garlic rice, house-cured tapa, egg and pickled papaya.", price: 260, tag: "Bestseller" },
        { name: "Chicken Pesto Pasta", description: "Penne, basil pesto, grilled chicken and parmesan.", price: 245 },
        { name: "Club Sandwich", description: "Triple-decker with ham, chicken, egg and fries.", price: 235 },
        { name: "Truffle Fries", description: "Crispy fries tossed in truffle oil and parmesan.", price: 180 },
      ],
    },
    ] as MenuCategory[],

  // On a real client's site, use ONLY genuine reviews copied from their
  // Google/Facebook pages. These are placeholders for the demo.
  reviews: [
    { name: "Bea S.", rating: 5, date: "November 2026", text: "The Spanish latte is the best I've had in Davao. Cozy place, great music, and the Basque cheesecake is a must.", source: "Google" },
    { name: "Miguel T.", rating: 5, date: "November 2026", text: "My go-to study spot. Fast Wi-Fi, outlets everywhere and they never rush you out.", source: "Google" },
    { name: "Jasmine R.", rating: 5, date: "October 2026", text: "Celebrated my mom's birthday here. They set up the corner with flowers for us and the cake was perfect.", source: "Facebook" },
    { name: "Ken L.", rating: 4, date: "October 2026", text: "Durian cream latte sounds weird but it works! Gets busy on weekend afternoons, so come early.", source: "Google" },
    { name: "Aira P.", rating: 5, date: "September 2026", text: "Beef tapa bowl for breakfast and a cold brew. Friendly staff who remember your order.", source: "Facebook" },
    { name: "Donna C.", rating: 5, date: "August 2026", text: "Ordered a whole chocolate fudge cake for a party. Everyone asked where it was from.", source: "Google" },
  ] satisfies Review[],

  reserveTypes: ["Table reservation", "Birthday or celebration", "Meeting or study group", "Private event (whole upstairs)"],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/visit", label: "Visit" },
];

export const peso = (n: number) => "₱" + n.toLocaleString("en-PH");
