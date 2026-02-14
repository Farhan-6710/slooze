import { toast } from "sonner";

interface ToastOptions {
  type: "success" | "error" | "info" | "warning";
  title: string;
  description?: string;
}

export function showToast({ type, title, description }: ToastOptions) {
  toast[type](title, { description });
}
