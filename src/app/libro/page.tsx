import type { Metadata } from "next";
import Views from "../../components/views/Views";

export const metadata: Metadata = {
  title: "Libro de Vuelo",
  description: "Tu libro de vuelo de forma digital.",
};

export default function LibroPage() {
  return <Views view="libro" />;
}
