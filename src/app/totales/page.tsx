import type { Metadata } from "next";
import Views from "../../components/views/Views";

export const metadata: Metadata = {
  title: "Totales",
  description: "Revisa tus horas, y como los llevaste a cabo.",
};

export default function TotalesPage() {
  return <Views view="totales" />;
}
