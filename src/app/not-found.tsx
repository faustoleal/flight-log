import type { Metadata } from "next";
import Error404View from "../components/views/Error404View";

export const metadata: Metadata = {
  title: "404 — Ruta no encontrada | Aerlog",
  description:
    "La ruta que buscas no existe en Aerlog. Vuelve a tu bitácora de vuelo.",
};

export default function NotFound() {
  return <Error404View />;
}
