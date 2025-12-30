import { useQuery } from "@tanstack/react-query";

// Example hook for fetching dashboard data
export function useDashboardData() {
  return useQuery({
    queryKey: ["dashboard-data"],
    queryFn: async () => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return {
        stats: [
          { label: "Total Users", value: 1234 },
          { label: "Active Sessions", value: 56 },
          { label: "Revenue", value: "$12,345" },
        ],
      };
    },
  });
}
