import { gql } from "@apollo/client";

export const GET_DASHBOARD_STATS = gql`
  query DashboardStats {
    dashboardStats {
      totalProducts
      totalCategories
      lowStockCount
      outOfStockCount
      totalInventoryValue
      categoryDistribution {
        category
        count
      }
    }
  }
`;

export const ME_QUERY = gql`
  query Me {
    me {
      id
      email
      name
      role
      createdAt
    }
  }
`;
