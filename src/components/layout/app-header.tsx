"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Activity,
  Bell,
  ShoppingCart,
  Briefcase,
  CandlestickChart,
  BookOpen,
  Landmark,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AppHeader() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navLinks = [
    { href: "/", label: "Dashboard", icon: Activity },
    { href: "/profile", label: "Holdings", icon: Briefcase },
    { href: "/positions", label: "Positions", icon: CandlestickChart },
    { href: "/orders", label: "Orders", icon: BookOpen },
    { href: "/funds", label: "Funds", icon: Landmark },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center px-4 md:px-6">
        <div className="flex items-center gap-2 mr-6">
          <Activity className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold font-headline text-foreground">
            TradeWise
          </h1>
        </div>
        <nav className="hidden md:flex items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                pathname === link.href
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">NIFTY 50 </span>
              <span className="font-semibold text-red-500">24567.30 </span>
              <span className="text-xs text-red-500">-17.75 (-0.07%)</span>
            </div>
            <div>
              <span className="text-muted-foreground">SENSEX </span>
              <span className="font-semibold text-red-500">80498.88 </span>
              <span className="text-xs text-red-500">-105.20 (-0.13%)</span>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <ShoppingCart className="h-5 w-5" />
            <span className="sr-only">Bids</span>
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Notifications</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
               <Avatar className="cursor-pointer">
                <AvatarImage
                  src={user?.photoURL || "https://placehold.co/40x40.png"}
                  alt={user?.displayName || "User"}
                  data-ai-hint="profile picture"
                />
                <AvatarFallback>{user?.displayName?.[0] || 'U'}</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile">Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
