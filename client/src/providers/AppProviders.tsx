import { ThemeProvider } from "./ThemeProvider";
import { ApolloProvider } from "./ApolloProvider";
import { AuthProvider } from "./AuthProvider";

export const AppProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ApolloProvider>
        <AuthProvider>{children}</AuthProvider>
      </ApolloProvider>
    </ThemeProvider>
  );
};
