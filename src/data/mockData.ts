export type Fish = {
  id: string;
  name: string;
  category: "Ikan" | "Udang" | "Cumi" | "Kepiting" | "Kerang";
  price: number;
  stock: number;
  unit: string;
  description: string;
  image: string;
  fishermanId: string;
  badge?: "Fresh Today" | "Best Seller" | "Limited Stock";
};

export type Fisherman = {
  id: string;
  name: string;
  location: string;
  experience: string;
  specialty: string;
  photo: string;
  phone: string;
  rating: number;
  reviews: number;
};

export const fishermenData: Fisherman[] = [
  {
    id: "f1", name: "Bapak Made Widana", location: "Pelabuhan Jimbaran, Bali",
    experience: "15+ Tahun", specialty: "Deep Sea Fishing",
    photo: "https://images.unsplash.com/photo-1559963110-71b394e7494d?w=400&h=400&fit=crop",
    phone: "6281234567890", rating: 4.8, reviews: 124,
  },
  {
    id: "f2", name: "Bapak Sutrisno", location: "Pelabuhan Muncar, Banyuwangi",
    experience: "20+ Tahun", specialty: "Coastal Fishing",
    photo: "https://images.unsplash.com/photo-1553267751-1c148a7280a1?w=400&h=400&fit=crop",
    phone: "6281234567891", rating: 4.9, reviews: 210,
  },
  {
    id: "f3", name: "Bapak Hasan", location: "Pelabuhan Bitung, Sulut",
    experience: "12+ Tahun", specialty: "Tuna Specialist",
    photo: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=400&h=400&fit=crop",
    phone: "6281234567892", rating: 4.7, reviews: 98,
  },
  {
    id: "f4", name: "Bapak Rahmat", location: "Pelabuhan Benoa, Bali",
    experience: "18+ Tahun", specialty: "Traditional Fishing",
    photo: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=400&fit=crop",
    phone: "6281234567893", rating: 4.8, reviews: 156,
  },
  {
    id: "f5", name: "Bapak Joko", location: "Pelabuhan Makassar, Sulsel",
    experience: "10+ Tahun", specialty: "Daily Catch",
    photo: "https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=400&h=400&fit=crop",
    phone: "6281234567894", rating: 4.6, reviews: 87,
  },
  {
    id: "f6", name: "Bapak Yusuf", location: "Pelabuhan Gresik, Jatim",
    experience: "22+ Tahun", specialty: "Premium Catch",
    photo: "https://images.unsplash.com/photo-1583195764036-6dc248ac07d9?w=400&h=400&fit=crop",
    phone: "6281234567895", rating: 4.9, reviews: 178,
  },
];

export const fishData: Fish[] = [];

export const categories = ["Semua", "Ikan", "Udang", "Cumi", "Kepiting", "Kerang"] as const;
