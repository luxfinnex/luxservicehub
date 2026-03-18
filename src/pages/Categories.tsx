import { Link } from "react-router-dom";
import {
  Wrench, Sparkles, Truck, Palette, Smartphone,
  Home, BookOpen, Car, UtensilsCrossed, Package, ChevronRight,
} from "lucide-react";
import SearchBar from "@/components/SearchBar";

const categories = [
  { icon: Wrench, label: "Fundi Services", desc: "Plumber, Electrician, Carpenter", slug: "fundi", count: 48 },
  { icon: Sparkles, label: "Cleaning Services", desc: "Home & Office cleaning", slug: "cleaning", count: 35 },
  { icon: Truck, label: "Delivery & Errands", desc: "Parcels, groceries, documents", slug: "delivery", count: 22 },
  { icon: Palette, label: "Graphic Design", desc: "Logos, branding, social media", slug: "design", count: 19 },
  { icon: Smartphone, label: "Phone & Laptop Repair", desc: "Screen, battery, software", slug: "repairs", count: 41 },
  { icon: Home, label: "House Help / Nanny", desc: "Domestic workers, nannies", slug: "house-help", count: 27 },
  { icon: BookOpen, label: "Tutoring", desc: "KCSE, University, Online", slug: "tutoring", count: 15 },
  { icon: Car, label: "Car Hire & Mechanics", desc: "Rentals, repairs, towing", slug: "car-hire", count: 33 },
  { icon: UtensilsCrossed, label: "Catering & Events", desc: "Weddings, corporate, parties", slug: "catering", count: 18 },
  { icon: Package, label: "Moving Services", desc: "Relocation, packing, transport", slug: "moving", count: 12 },
];

const Categories = () => {
  return (
    <div className="min-h-screen pb-20">
      <div className="bg-primary px-4 pb-4 pt-10">
        <h1 className="text-xl font-bold text-primary-foreground">Browse Categories</h1>
      </div>
      <SearchBar />
      <div className="px-4">
        {categories.map(({ icon: Icon, label, desc, slug, count }) => (
          <Link
            key={slug}
            to={`/services?category=${slug}`}
            className="flex items-center gap-3 border-b py-3.5 transition-colors hover:bg-muted/50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 shrink-0">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display text-sm font-semibold">{label}</p>
              <p className="text-xs text-muted-foreground truncate">{desc}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-xs text-muted-foreground">{count}</span>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
