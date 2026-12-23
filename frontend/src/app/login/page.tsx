import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { AuthFrame } from "@/components/AuthFrame";

export const metadata: Metadata = { title: "Log In" };

export default function Page() {
  return (
    <AuthFrame title="Welcome Back" intro="Sign in to continue to Bharat Sanskriti">
      <AuthForm mode="login" />
    </AuthFrame>
  );
}
