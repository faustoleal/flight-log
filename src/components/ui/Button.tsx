import React from "react";

interface ButtonProps {
  isPrimary?: true;
  additionalStyes?: string;
  click?: () => void;
  children: React.ReactNode;
}

const Button = ({
  isPrimary,
  additionalStyes,
  click,
  children,
}: ButtonProps) => {
  const styles = isPrimary
    ? "border-0 bg-primary hover:bg-ring text-primary-foreground py-3 px-[17px] inline-flex items-center gap-2 text-xs rounded-[3px] shadow-[0_4px_12px_#b9853d26]"
    : "border border-border bg-card text-muted-foreground px-[13px] flex items-center gap-2 text-[11px]";
  return (
    <button className={`${styles} ${additionalStyes}`} onClick={click}>
      {children}
    </button>
  );
};

export default Button;
