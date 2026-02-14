"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/AuthProvider";
import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { showToast } from "@/config/ToastConfig";
import { useMutation } from "@apollo/client";
import { LOGIN_MUTATION } from "@/graphql/mutations/auth";

interface LoginFormProps {
  setShowLoginModal: (show: boolean) => void;
  setShowSignupModal: (show: boolean) => void;
}

const LoginForm = ({
  setShowLoginModal,
  setShowSignupModal,
}: LoginFormProps) => {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [loginMutation] = useMutation(LOGIN_MUTATION);

  useEffect(() => {
    requestAnimationFrame(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    });
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setLoading(true);
      const formData = new FormData(event.currentTarget);
      const email = formData.get("email") as string;
      const password = formData.get("password") as string;

      const { data } = await loginMutation({
        variables: { input: { email, password } },
      });

      login(data.login.token, data.login.user);
      showToast({
        type: "success",
        title: "Successfully Signed In",
        description: "Welcome back!",
      });
      setShowLoginModal(false);
    } catch {
      showToast({
        type: "error",
        title: "Sign In Failed",
        description:
          "Unable to sign in. Please check your credentials and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
      <form onSubmit={handleSubmit} aria-label="Login form">
        <div className="space-y-4 mb-4">
          <div>
            <label htmlFor="login-email" className="sr-only">
              Email
            </label>
            <input
              ref={inputRef}
              type="email"
              id="login-email"
              name="email"
              placeholder="Email"
              required
              autoComplete="email"
              className="w-full px-4 py-2 border rounded-md transition duration-300 focus:outline-primary bg-card! text-foreground autofill:bg-background! autofill:text-foreground"
            />
          </div>
          <div>
            <label htmlFor="login-password" className="sr-only">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="login-password"
                name="password"
                placeholder="Password"
                required
                autoComplete="current-password"
                className="w-full px-4 py-2 pr-10 border rounded-md transition duration-300 focus:outline-primary bg-card! text-foreground autofill:bg-background! autofill:text-foreground"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        <Button type="submit" disabled={loading} className="w-full mb-4 h-10">
          {loading ? "Signing in..." : "Continue"}
        </Button>

        <p className="text-center text-sm text-muted-foreground mb-4">
          Don&apos;t have an account?{" "}
          <button
            type="button"
            onClick={() => {
              setShowLoginModal(false);
              setShowSignupModal(true);
            }}
            className="text-primary hover:underline font-medium"
          >
            Sign Up
          </button>
        </p>

        <hr className="my-4" />

        <p className="text-xs text-muted-foreground text-center">
          By signing in, you agree to our Terms and Policy.
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
