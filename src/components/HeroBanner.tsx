import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroBanner = () => {
  return (
    <div className="bg-primary px-4 pb-6 pt-10">
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-extrabold text-primary-foreground leading-tight">
          LUX Service Hub
        </h1>
        <p className="mt-1 text-sm text-primary-foreground/80 font-body">
          Huduma Karibu Na Wewe — Services Near You
        </p>
        <div className="mt-4 flex gap-2">
          <Button variant="mpesa" size="sm" asChild>
            <Link to="/categories">Book Service</Link>
          </Button>
          <Button variant="hero-outline" size="sm" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild>
            <Link to="/become-fundi">Become a Fundi</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
