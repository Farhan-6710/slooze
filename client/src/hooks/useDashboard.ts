"use client";

import { useQuery } from "@apollo/client";
import { GET_DASHBOARD_STATS } from "@/graphql/queries/dashboard";
import type { DashboardStats } from "@/types";

export function useDashboard() {
  const { data, loading, error, refetch } = useQuery<{
    dashboardStats: DashboardStats;
  }>(GET_DASHBOARD_STATS);

  return {
    stats: data?.dashboardStats ?? null,
    loading,
    error,
    refetch,
  };
}
