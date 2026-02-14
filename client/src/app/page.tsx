"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/AuthProvider";
import { ROUTES } from "@/constants/routes";
import { Role } from "@/types";
import ModeToggle from "@/shared/ModeToggle";
import AccountDropdown from "@/shared/AccountDropdown";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      if (user.role === Role.MANAGER) {
        router.replace(ROUTES.DASHBOARD);
      } else {
        router.replace(ROUTES.PRODUCTS);
      }
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (user) return null;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 p-4">
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <span className="text-xl font-bold text-primary-foreground">S</span>
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Slooze</h1>
        <p className="text-muted-foreground max-w-md">
          Commodities Management System — Sign in to manage your inventory,
          track stock levels, and oversee operations.
        </p>
      </div>
      <div className="flex items-center gap-4">
        <AccountDropdown />
        <ModeToggle />
      </div>
      <div className="text-xs text-muted-foreground mt-8">
        Demo: manager@slooze.com / storekeeper@slooze.com (password:
        &quot;password&quot;)
      </div>
    </div>
  );
}
