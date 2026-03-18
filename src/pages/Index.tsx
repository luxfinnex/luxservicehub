import HeroBanner from "@/components/HeroBanner";
import SearchBar from "@/components/SearchBar";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedProviders from "@/components/FeaturedProviders";
import NearYouSection from "@/components/NearYouSection";

const Index = () => {
  return (
    <div className="min-h-screen pb-20">
      <HeroBanner />
      <SearchBar />
      <CategoryGrid />
      <FeaturedProviders />
      <NearYouSection />
    </div>
  );
};

export default Index;
