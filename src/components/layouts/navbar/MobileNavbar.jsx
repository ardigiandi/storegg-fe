import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Award,
  Disc3Icon,
  Gamepad2Icon,
  HomeIcon,
  MenuIcon,
  RotateCcwKeyIcon,
} from "lucide-react";
import ProfileMenu from "@/components/fragments/ProfileMenu";

const MobileNavbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navbarItems = [
    { name: "Home", link: "/", icon: <HomeIcon className="w-4 h-4" /> },
    { name: "Games", link: "/", icon: <Gamepad2Icon className="w-4 h-4" /> },
    { name: "Rewards", link: "/", icon: <Award className="w-4 h-4" /> },
    { name: "Discover", link: "/", icon: <Disc3Icon className="w-4 h-4" /> },
    {
      name: "Global Rank",
      link: "/",
      icon: <RotateCcwKeyIcon className="w-4 h-4" />,
    },
  ];

  return (
    <div className="lg:hidden flex">
      <Sheet open={showMobileMenu} onOpenChange={setShowMobileMenu}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <MenuIcon className="w-8 h-8" />
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>

          <nav className="flex flex-col gap-3 mx-3 py-4 justify-between h-lvh">
            <div className="flex flex-col gap-4">
              {navbarItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="flex gap-2 items-center justify-start"
                >
                  {item.icon}
                  {item.name}
                </Button>
              ))}
            </div>
            {/* <Button>Sign In</Button> */}
            <ProfileMenu align="start" />
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileNavbar;
