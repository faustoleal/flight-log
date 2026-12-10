import type { Metadata } from "next";
import AuthView from "../../components/views/AuthView";

export const metadata: Metadata = {
  title: "Iniciar sesión — Aerlog",
  description: "Vista de inicio de sesión de Aerlog.",
};

export default function LoginPage() {
  return <AuthView mode="login" />;
}
