import type { Metadata } from "next";
import AuthView from "@/src/components/views/AuthView";

export const metadata: Metadata = {
  title: "Crear cuenta — Aerlog",
  description: "Vista de registro de Aerlog.",
};

export default function RegisterPage() {
  return <AuthView mode="register" />;
}
