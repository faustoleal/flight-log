import type { Metadata } from "next";
import LoginView from "../../components/views/LoginView";

export const metadata: Metadata = {
  title: "Iniciar sesión — Aerlog",
  description: "Vista de inicio de sesión de Aerlog.",
};

export default function LoginPage() {
  return <LoginView mode="login" />;
}
