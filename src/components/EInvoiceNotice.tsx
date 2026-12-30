import { useEffect, useRef } from "react";
import { FileCheck2, MessageCircle, X } from "lucide-react";
import { BRAND, waLink } from "@/lib/contact";

const KEY = "aviso-facturacion-electronica";
const msg = `Hola, quisiera información sobre la facturación electrónica de ${BRAND}.`;

// Aviso al ingresar: se muestra una sola vez por visita (sessionStorage).
export function EInvoiceNotice() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
      sessionStorage.setItem(KEY, "1");
    } catch {
      // Sin almacenamiento disponible: se muestra igual.
    }
    ref.current?.showModal?.();
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog ref={ref} aria-labelledby="aviso-titulo" onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-[1.75rem] bg-white p-0 text-foreground shadow-lift backdrop:bg-ink/60">
      <div className="relative p-7 md:p-9">
        <button type="button" onClick={close} aria-label="Cerrar aviso"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-muted-foreground hover:bg-water hover:text-ink">
          <X className="h-5 w-5" />
        </button>
        <span className="grid h-14 w-14 place-items-center rounded-full bg-water text-primary"><FileCheck2 className="h-7 w-7" /></span>
        <h2 id="aviso-titulo" className="mt-5 font-display text-3xl font-bold leading-tight text-ink">Facturación electrónica disponible</h2>
        <p className="mt-3 text-lg text-muted-foreground">
          {BRAND} ya cuenta con el módulo de facturación electrónica. Se suma a cualquier plan, con un costo adicional.
        </p>
        <a href={waLink(msg)} target="_blank" rel="noopener" onClick={close}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-primary-foreground transition hover:bg-primary/90">
          <MessageCircle className="h-5 w-5" />Consultar por WhatsApp
        </a>
        <button type="button" onClick={close} className="mt-2 w-full rounded-full px-6 py-3 font-bold text-primary hover:bg-water">Ver la página</button>
      </div>
    </dialog>
  );
}
