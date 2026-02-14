"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package } from "lucide-react";
import ModeToggle from "@/shared/ModeToggle";
import AccountDropdown from "@/shared/AccountDropdown";
import { useAuth } from "@/providers/AuthProvider";
import { Role } from "@/types";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const { user } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const navLinks = [
    ...(user.role === Role.MANAGER
      ? [{ href: ROUTES.DASHBOARD, label: "Dashboard", icon: LayoutDashboard }]
      : []),
    { href: ROUTES.PRODUCTS, label: "Products", icon: Package },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4">
        {/* Brand */}
        <Link href={ROUTES.PRODUCTS} className="mr-6 flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
            <span className="text-sm font-bold text-primary-foreground">S</span>
          </div>
          <span className="font-semibold tracking-tight">Slooze</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                pathname === href
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <Icon size={15} />
              {label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-3">
          <ModeToggle />
          <AccountDropdown />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
