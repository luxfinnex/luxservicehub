import ProviderCard from "./ProviderCard";
import { providers } from "@/data/providers";

const NearYouSection = () => {
  const nearby = providers.filter((p) => !p.topFundi).slice(0, 4);

  return (
    <section className="px-4 py-2">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold">Services Near You</h2>
        <span className="text-xs text-primary font-medium">See all</span>
      </div>
      <div className="flex flex-col gap-2">
        {nearby.map((p) => (
          <ProviderCard key={p.id} provider={p} />
        ))}
      </div>
    </section>
  );
};

export default NearYouSection;
