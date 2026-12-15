import React from "react";

interface HeaderProps {
  span: string;
  title: string;
  subtitle: string;
  button?: React.ReactNode;
}

const Header = ({ span, title, subtitle, button }: HeaderProps) => {
  return (
    <div className="flex justify-between items-end gap-5 mb-[34px]">
      <div>
        <span className="flex items-center gap-[7px] text-ring text-[10px] font-mono tracking-mono">
          {span}
        </span>
        <h1 className="text-[42px] font-normal font-serif mt-3 mx-0 my-[5px] tracking-mono">
          {title}
        </h1>
        <p className="text-muted-foreground text-[13px] m-0">{subtitle}</p>
      </div>
      {/*  Renderizado condicional del botón*/}
      {button && <>{button}</>}
    </div>
  );
};

export default Header;
