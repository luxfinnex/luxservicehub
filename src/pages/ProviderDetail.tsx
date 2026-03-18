import { useParams, Link } from "react-router-dom";
import { Star, MapPin, BadgeCheck, Award, Phone, MessageCircle, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { providers } from "@/data/providers";

const reviews = [
  { name: "Mary K.", rating: 5, text: "Excellent work! Very professional and arrived on time.", date: "2 days ago" },
  { name: "John O.", rating: 4, text: "Good service, fair pricing. Would recommend.", date: "1 week ago" },
  { name: "Sarah N.", rating: 5, text: "The best fundi in Nairobi! Always reliable.", date: "2 weeks ago" },
];

const ProviderDetail = () => {
  const { id } = useParams();
  const provider = providers.find((p) => p.id === id);

  if (!provider) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Provider not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-28">
      {/* Header */}
      <div className="bg-primary px-4 pb-6 pt-10">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-primary-foreground/80 mb-3">
          <ChevronLeft className="h-4 w-4" /> Back
        </Link>
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-foreground/20 font-display text-2xl font-bold text-primary-foreground">
            {provider.avatar}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <h1 className="text-lg font-bold text-primary-foreground">{provider.name}</h1>
              {provider.verified && <BadgeCheck className="h-5 w-5 text-primary-foreground" />}
            </div>
            <p className="text-sm text-primary-foreground/80">{provider.service}</p>
            <div className="mt-1 flex items-center gap-3 text-xs text-primary-foreground/70">
              <span className="flex items-center gap-0.5">
                <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                {provider.rating} ({provider.reviews} reviews)
              </span>
              <span className="flex items-center gap-0.5">
                <MapPin className="h-3.5 w-3.5" />
                {provider.location}
              </span>
            </div>
            {provider.topFundi && (
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-accent/20 px-2 py-0.5 text-[11px] font-bold text-primary-foreground">
                <Award className="h-3 w-3 text-accent" />
                Top Fundi
              </span>
            )}
          </div>
        </div>
      </div>

      {/* About */}
      <section className="px-4 py-4 border-b">
        <h2 className="font-display text-sm font-bold mb-2">About</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{provider.description}</p>
      </section>

      {/* Pricing */}
      <section className="px-4 py-4 border-b">
        <h2 className="font-display text-sm font-bold mb-2">Pricing</h2>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between rounded-lg bg-muted p-3">
            <span className="text-sm">Standard Service</span>
            <span className="font-display font-bold">KES {provider.price.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-muted p-3">
            <span className="text-sm">Emergency (same-day)</span>
            <span className="font-display font-bold">KES {(provider.price * 1.5).toLocaleString()}</span>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="px-4 py-4">
        <h2 className="font-display text-sm font-bold mb-3">Reviews</h2>
        <div className="flex flex-col gap-3">
          {reviews.map((r, i) => (
            <div key={i} className="rounded-lg border p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="font-display text-sm font-semibold">{r.name}</span>
                <span className="text-[11px] text-muted-foreground">{r.date}</span>
              </div>
              <div className="flex gap-0.5 mb-1">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sticky Bottom Actions */}
      <div className="fixed bottom-16 left-0 right-0 z-40 border-t bg-background px-4 py-3">
        <div className="flex gap-2 max-w-lg mx-auto">
          <Button variant="outline" size="icon" className="shrink-0">
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="shrink-0">
            <MessageCircle className="h-4 w-4" />
          </Button>
          <Button variant="mpesa" className="flex-1">
            Pay via M-Pesa · KES {provider.price.toLocaleString()}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProviderDetail;
