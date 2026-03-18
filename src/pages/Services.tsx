import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import { providers } from "@/data/providers";
import ProviderCard from "@/components/ProviderCard";
import SearchBar from "@/components/SearchBar";
import { Button } from "@/components/ui/button";

const Services = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  const filtered = category
    ? providers.filter((p) => p.category === category)
    : providers;

  const categoryLabel = category
    ? category.charAt(0).toUpperCase() + category.slice(1).replace("-", " ")
    : "All Services";

  return (
    <div className="min-h-screen pb-20">
      <div className="bg-primary px-4 pb-4 pt-10">
        <h1 className="text-xl font-bold text-primary-foreground">{categoryLabel}</h1>
        <p className="text-xs text-primary-foreground/70">{filtered.length} providers found</p>
      </div>
      <SearchBar />

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto px-4 pb-2 no-scrollbar">
        {["Price", "Rating", "Distance", "Available Today"].map((f) => (
          <Button key={f} variant="outline" size="sm" className="shrink-0 text-xs h-8">
            {f}
          </Button>
        ))}
        <Button variant="outline" size="sm" className="shrink-0 text-xs h-8">
          <SlidersHorizontal className="h-3.5 w-3.5 mr-1" />
          Filters
        </Button>
      </div>

      {/* Listings */}
      <div className="flex flex-col gap-2 px-4 py-2">
        {filtered.length > 0 ? (
          filtered.map((p) => <ProviderCard key={p.id} provider={p} />)
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-muted-foreground text-sm">No providers found in this category.</p>
            <p className="text-xs text-muted-foreground mt-1">Try a different category or search term.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
