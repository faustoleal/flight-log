"use client";

import { useAppDispatch } from "@/src/app/store";
import { logoutPiloto } from "@/src/slices/loginSlice";
import { ChevronRight, LogOut, Menu } from "lucide-react";
import Link from "next/link";

interface TopbarProps {
  onOpenMenu: () => void;
}

const Topbar = ({ onOpenMenu }: TopbarProps) => {
  const dispatch = useAppDispatch();

  return (
    <header className="h-[73px] w-full flex items-center justify-between px-4 min-[800px]:px-[42px] border-b border-border bg-card">
      <div className="flex gap-3 items-center text-[#a2a4a0]  text-[10px] tracking-[0.08em] font-mono">
        <button
          className="border-0 bg-transparent text-foreground min-[800px]:hidden"
          onClick={onOpenMenu}
          aria-label="Abrir menú"
        >
          <Menu size={20} />
        </button>
        <span>AERLOG</span>
        <span>/</span>
        <b className="text-[#344555] font-normal">Mis Vuelos</b>
      </div>
      <div className="flex items-center gap-[18px]">
        <span className="text-[10px] text-[#7a9382] first-letter:text-[#72a17f] font-mono">
          ● Sincronizado
        </span>
        <button className="border-0 bg-transparent flex items-center gap-2 text-xs text-muted-foreground">
          <div className="w-[34px] h-[34px] grid place-items-center rounded-full bg-primary text-primary-foreground text-[11px] font-mono">
            AM
          </div>
          <span>Alex Martínez</span>
          <ChevronRight size={15} />
        </button>
        <Link
          href={"/login"}
          className="text-muted-foreground border-l border-border pl-[18px]"
          aria-label="Cerrar sesión"
          onClick={() => dispatch(logoutPiloto())}
        >
          <LogOut size={17} />
        </Link>
      </div>
    </header>
  );
};

export default Topbar;
