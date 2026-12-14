import type { Metadata } from "next";
import Views from "../components/views/Views";

export const metadata: Metadata = {
  title: "Aerlog",
  description: "Lleva un registro de tus horas de vuelo.",
};

export default function HomePage() {
  return <Views view="inicio" />;
}
