"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/AuthProvider";
import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { showToast } from "@/config/ToastConfig";
import { useMutation } from "@apollo/client";
import { SIGNUP_MUTATION } from "@/graphql/mutations/auth";

interface SignUpFormProps {
  setShowLoginModal: (show: boolean) => void;
  setShowSignupModal: (show: boolean) => void;
}

const SignUpForm = ({
  setShowLoginModal,
  setShowSignupModal,
}: SignUpFormProps) => {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [signupMutation] = useMutation(SIGNUP_MUTATION);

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
      const name = formData.get("new-username") as string;
      const email = formData.get("new-email") as string;
      const password = formData.get("new-password") as string;
      const confirmPassword = formData.get("confirm-password") as string;

      if (password !== confirmPassword) {
        showToast({
          type: "error",
          title: "Password Mismatch",
          description: "The passwords you entered do not match.",
        });
        return;
      }

      if (password.length < 6) {
        showToast({
          type: "error",
          title: "Weak Password",
          description: "Password must be at least 6 characters.",
        });
        return;
      }

      const { data } = await signupMutation({
        variables: { input: { name, email, password } },
      });

      login(data.signup.token, data.signup.user);
      showToast({
        type: "success",
        title: "Account Created",
        description: "Welcome to Slooze!",
      });
      setShowSignupModal(false);
    } catch {
      showToast({
        type: "error",
        title: "Sign Up Failed",
        description:
          "Unable to create account. Please check your information and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>
      <form onSubmit={handleSubmit} aria-label="Sign up form">
        <div className="space-y-4 mb-4">
          <div>
            <label htmlFor="signup-username" className="sr-only">
              Full Name
            </label>
            <input
              ref={inputRef}
              type="text"
              id="signup-username"
              name="new-username"
              placeholder="Full Name"
              required
              autoComplete="name"
              className="w-full px-4 py-2 border rounded-md transition duration-300 focus:outline-primary bg-card! text-foreground autofill:bg-background! autofill:text-foreground"
            />
          </div>
          <div>
            <label htmlFor="signup-email" className="sr-only">
              Email
            </label>
            <input
              type="email"
              id="signup-email"
              name="new-email"
              placeholder="Email"
              required
              autoComplete="email"
              className="w-full px-4 py-2 border rounded-md transition duration-300 focus:outline-none focus:ring-2 focus:ring-primary bg-card! text-foreground autofill:bg-background! autofill:text-foreground"
            />
          </div>
          <div>
            <label htmlFor="signup-password" className="sr-only">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="signup-password"
                name="new-password"
                placeholder="Password"
                required
                autoComplete="new-password"
                className="w-full px-4 py-2 pr-10 border rounded-md transition duration-300 focus:outline-none focus:ring-2 focus:ring-primary bg-card! text-foreground autofill:bg-background! autofill:text-foreground"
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
          <div>
            <label htmlFor="confirm-password" className="sr-only">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="confirm-password"
                name="confirm-password"
                placeholder="Confirm Password"
                required
                autoComplete="new-password"
                className="w-full px-4 py-2 pr-10 border rounded-md transition duration-300 focus:outline-none focus:ring-2 focus:ring-primary bg-card! text-foreground autofill:bg-background! autofill:text-foreground"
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
          {loading ? "Creating account..." : "Sign Up"}
        </Button>

        <p className="text-center text-sm text-muted-foreground mb-4">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => {
              setShowSignupModal(false);
              setShowLoginModal(true);
            }}
            className="text-primary hover:underline font-medium"
          >
            Login
          </button>
        </p>

        <hr className="my-4" />

        <p className="text-xs text-muted-foreground text-center">
          By signing up, you agree to our Terms and Policy.
        </p>
      </form>
    </div>
  );
};

export default SignUpForm;
