import type { Metadata } from "next";
import Views from "../../components/views/Views";

export const metadata: Metadata = {
  title: "Analisis",
  description: "Analisis detallado de tus horas registradas.",
};

export default function LoginPage() {
  return <Views view="analisis" />;
}
