import { CalendarDays } from "lucide-react";

const Bookings = () => {
  return (
    <div className="min-h-screen pb-20">
      <div className="bg-primary px-4 pb-4 pt-10">
        <h1 className="text-xl font-bold text-primary-foreground">My Bookings</h1>
      </div>
      <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
          <CalendarDays className="h-8 w-8 text-muted-foreground" />
        </div>
        <p className="font-display font-semibold text-sm">No bookings yet</p>
        <p className="text-xs text-muted-foreground mt-1">
          Your bookings will appear here after you book a service.
        </p>
      </div>
    </div>
  );
};

export default Bookings;
