import { Link } from "react-router-dom";
import {
  Wrench, Sparkles, Truck, Palette, Smartphone,
  Home, BookOpen, Car, UtensilsCrossed, Package,
} from "lucide-react";

const categories = [
  { icon: Wrench, label: "Fundi", slug: "fundi" },
  { icon: Sparkles, label: "Cleaning", slug: "cleaning" },
  { icon: Truck, label: "Delivery", slug: "delivery" },
  { icon: Palette, label: "Design", slug: "design" },
  { icon: Smartphone, label: "Repairs", slug: "repairs" },
  { icon: Home, label: "House Help", slug: "house-help" },
  { icon: BookOpen, label: "Tutoring", slug: "tutoring" },
  { icon: Car, label: "Car Hire", slug: "car-hire" },
  { icon: UtensilsCrossed, label: "Catering", slug: "catering" },
  { icon: Package, label: "Moving", slug: "moving" },
];

const CategoryGrid = () => {
  return (
    <div className="px-4 py-2">
      <h2 className="mb-3 text-lg font-bold">Popular Categories</h2>
      <div className="grid grid-cols-5 gap-3">
        {categories.map(({ icon: Icon, label, slug }) => (
          <Link
            key={slug}
            to={`/services?category=${slug}`}
            className="flex flex-col items-center gap-1.5 rounded-lg p-2 transition-colors hover:bg-muted"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <span className="text-[11px] font-medium text-center leading-tight">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;
