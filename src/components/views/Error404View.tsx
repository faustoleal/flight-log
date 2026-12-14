import Link from "next/link";
import { ArrowLeft, Plane } from "lucide-react";

const Error404View = () => {
  return (
    <main className="min-h-svh bg-background px-6 py-8 text-foreground sm:px-10 sm:py-10">
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col">
        <header className="flex items-center justify-between border-b border-border pb-6">
          <Link
            href="/"
            aria-label="Aerlog, volver al inicio"
            className="flex items-center gap-3"
          >
            <span className="grid size-10 place-items-center border border-primary text-primary">
              <Plane aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-[0.24em]">
                AERLOG
              </span>
              <span className="mt-1 block font-mono text-[9px] tracking-[0.2em] text-muted-foreground">
                FLIGHT LOGBOOK
              </span>
            </span>
          </Link>
          <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
            SISTEMA DE NAVEGACIÓN
          </span>
        </header>

        <section
          aria-labelledby="not-found-title"
          className="grid flex-1 items-center gap-12 py-14 md:grid-cols-[1fr_0.85fr] md:gap-20"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-primary">
              CONTROL DE RUTA / ERROR
            </p>
            <h1
              id="not-found-title"
              className="mt-5 font-serif text-[clamp(6rem,18vw,12rem)] leading-[0.82] tracking-[-0.08em] text-foreground"
            >
              404
            </h1>
            <h2 className="mt-8 max-w-lg font-serif text-3xl leading-tight sm:text-4xl">
              Esta ruta no está en el plan de vuelo.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              No encontramos la página que buscas. Puede que el enlace haya
              cambiado o que la dirección no exista.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex min-h-12 items-center gap-3 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Volver a Aerlog
            </Link>
          </div>

          <div
            role="status"
            className="border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                REGISTRO DE NAVEGACIÓN
              </p>
              <span className="font-mono text-xs text-primary">404</span>
            </div>
            <div className="flex items-center gap-4 py-8">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-background text-primary">
                <Plane aria-hidden="true" className="size-4 -rotate-12" />
              </span>
              <div
                className="min-w-0 flex-1 border-t border-dashed border-border"
                aria-hidden="true"
              />
              <span
                className="size-2 shrink-0 rounded-full bg-primary"
                aria-hidden="true"
              />
            </div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
              ESTADO DEL DESTINO
            </p>
            <p className="mt-2 text-base font-medium">Endpoint no encontrado</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Comprueba la dirección o vuelve a la página principal para
              continuar.
            </p>
          </div>
        </section>

        <footer className="flex items-center justify-between border-t border-border pt-5 font-mono text-[9px] tracking-[0.16em] text-muted-foreground">
          <span>AERLOG / FLIGHT RECORDS</span>
          <span>FIN DE TRANSMISIÓN</span>
        </footer>
      </div>
    </main>
  );
};

export default Error404View;
