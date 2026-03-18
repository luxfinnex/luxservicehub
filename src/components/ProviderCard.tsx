import { Star, MapPin, BadgeCheck, Award } from "lucide-react";
import { Link } from "react-router-dom";
import type { Provider } from "@/data/providers";

const ProviderCard = ({ provider }: { provider: Provider }) => {
  return (
    <Link
      to={`/provider/${provider.id}`}
      className="flex gap-3 rounded-lg border bg-card p-3 transition-colors hover:bg-muted/50 animate-fade-in"
    >
      {/* Avatar */}
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-lg font-bold text-primary">
        {provider.avatar}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="font-display font-semibold text-sm truncate">{provider.name}</span>
          {provider.verified && <BadgeCheck className="h-4 w-4 text-primary shrink-0" />}
          {provider.topFundi && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-accent/20 px-1.5 py-0.5 text-[10px] font-bold text-accent-foreground">
              <Award className="h-3 w-3 text-accent" />
              Top Fundi
            </span>
          )}
        </div>
        <span className="text-xs text-muted-foreground truncate">{provider.service}</span>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-0.5">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            {provider.rating} ({provider.reviews})
          </span>
          <span className="flex items-center gap-0.5">
            <MapPin className="h-3.5 w-3.5" />
            {provider.distance}
          </span>
        </div>
      </div>

      {/* Price */}
      <div className="flex flex-col items-end justify-center shrink-0">
        <span className="font-display text-sm font-bold">KES {provider.price.toLocaleString()}</span>
        <span className="text-[10px] text-muted-foreground">from</span>
      </div>
    </Link>
  );
};

export default ProviderCard;
