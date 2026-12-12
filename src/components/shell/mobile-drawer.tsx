"use client";

import { useEffect, useRef } from "react";

type MobileDrawerProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
};

// Drawer na gawa sa native na <dialog>: may sariling focus trap, Esc, at inert na background,
// at bumabalik ang focus sa button na nagbukas nito kapag isinara.
export function MobileDrawer({
  open,
  onClose,
  label,
  children,
}: MobileDrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Kapag lumaki ang screen habang bukas ang drawer, isara ito para hindi ma-lock ang pahina
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const handleChange = () => {
      if (query.matches) onClose();
    };

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      data-drawer
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        // Pag pinindot ang madilim na bahagi sa labas ng drawer
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[85vw] max-w-80 border-0 border-r bg-card p-0 text-foreground backdrop:bg-black/50 lg:hidden"
    >
      {children}
    </dialog>
  );
}
