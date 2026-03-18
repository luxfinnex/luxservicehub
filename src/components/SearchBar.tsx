import { Search, MapPin } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="px-4 py-3">
      <div className="flex items-center gap-2 rounded-lg border bg-muted px-3 py-2.5">
        <Search className="h-5 w-5 text-muted-foreground shrink-0" />
        <input
          type="text"
          placeholder='Unatafuta huduma gani?'
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <MapPin className="h-5 w-5 text-primary shrink-0" />
      </div>
    </div>
  );
};

export default SearchBar;
