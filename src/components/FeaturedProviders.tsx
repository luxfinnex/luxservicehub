import ProviderCard from "./ProviderCard";
import { providers } from "@/data/providers";

const FeaturedProviders = () => {
  const featured = providers.filter((p) => p.topFundi);

  return (
    <section className="px-4 py-2">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold">Top Fundis Near You</h2>
        <span className="text-xs text-primary font-medium">See all</span>
      </div>
      <div className="flex flex-col gap-2">
        {featured.map((p) => (
          <ProviderCard key={p.id} provider={p} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProviders;
