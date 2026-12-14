"use client";

import { useState } from "react";
import Sidebar from "../ui/Sidebar";
import Topbar from "../ui/Topbar";
import AnalyticsPage from "./AnalyticsView";
import AvionesPage from "./AvionesView";
import HomePage from "./HomeView";
import LibroPage from "./LIbroView";
import TotalesPage from "./TotalesView";

type AuthViewProps = {
  view: "inicio" | "libro" | "aviones" | "totales" | "analisis";
};

const Views = ({ view }: AuthViewProps) => {
  const [openMenu, setOpenMenu] = useState<boolean>(false);

  return (
    <main className="min-h-screen flex bg-[var(--background)]">
      <Sidebar isOpen={openMenu} onCloseMenu={() => setOpenMenu(false)} />
      <div className="flex-1 min-w-[0]">
        <Topbar onOpenMenu={() => setOpenMenu(true)} />
        {view === "inicio" && <HomePage />}
        {view === "libro" && <LibroPage />}
        {view === "aviones" && <AvionesPage />}
        {view === "totales" && <TotalesPage />}
        {view === "analisis" && <AnalyticsPage />}
      </div>
    </main>
  );
};
export default Views;
