import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { AuthFrame } from "@/components/AuthFrame";

export const metadata: Metadata = { title: "Sign Up" };

export default function Page() {
  return (
    <AuthFrame title="Create Account" intro="Join Bharat Sanskriti in a few seconds">
      <AuthForm mode="signup" />
    </AuthFrame>
  );
}
