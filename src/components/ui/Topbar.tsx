"use client";

import { ChevronRight, LogOut, Menu } from "lucide-react";

interface TopbarProps {
  onOpenMenu: () => void;
}

const Topbar = ({ onOpenMenu }: TopbarProps) => {
  return (
    <header className="h-[73px] w-full flex items-center justify-between px-4 min-[800px]:px-[42px] border-b border-[#dedbd4] bg-[#fffefc]">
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
        <span className="text-[10px] text-[#7a9382] first-letter:text-[#72a17f] font-[Courier_New,monospace]">
          ● Sincronizado
        </span>
        <button className="border-0 bg-transparent flex items-center gap-2 text-xs text-[#334454]">
          <div className="w-[34px] h-[34px] grid place-items-center rounded-full bg-[#c49a5a] text-[#fffaf1] text-[11px] font-[Courier_New,monospace]">
            AM
          </div>
          <span>Alex Martínez</span>
          <ChevronRight size={15} />
        </button>
        <button
          className="text-[#8b9293] border-l border-[#dedbd4] pl-[18px]"
          aria-label="Cerrar sesión"
        >
          <LogOut size={17} />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
