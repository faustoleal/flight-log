import type { Metadata } from "next";
import Views from "../../components/views/Views";

export const metadata: Metadata = {
  title: "Mis aviones",
  description: "Listado de los aviones que volaste.",
};

export default function AvionesPage() {
  return <Views view="aviones" />;
}
