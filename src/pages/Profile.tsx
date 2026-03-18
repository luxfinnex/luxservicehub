import { User, Settings, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const menuItems = [
  { icon: User, label: "My Profile", to: "#" },
  { icon: Settings, label: "Settings", to: "#" },
  { icon: HelpCircle, label: "Help & Support", to: "#" },
];

const Profile = () => {
  return (
    <div className="min-h-screen pb-20">
      <div className="bg-primary px-4 pb-6 pt-10">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-foreground/20 font-display text-xl font-bold text-primary-foreground">
            U
          </div>
          <div>
            <p className="font-display font-bold text-primary-foreground">Guest User</p>
            <p className="text-xs text-primary-foreground/70">Sign in to manage your account</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        <Button variant="hero" className="w-full mb-6">Sign In / Create Account</Button>

        {menuItems.map(({ icon: Icon, label, to }) => (
          <Link key={label} to={to} className="flex items-center gap-3 border-b py-3.5">
            <Icon className="h-5 w-5 text-muted-foreground" />
            <span className="flex-1 text-sm">{label}</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}

        <button className="flex items-center gap-3 py-3.5 text-destructive w-full">
          <LogOut className="h-5 w-5" />
          <span className="text-sm">Log Out</span>
        </button>
      </div>
    </div>
  );
};

export default Profile;
