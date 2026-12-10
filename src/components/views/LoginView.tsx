"use client";

import Link from "next/link";
import { ArrowLeft, Plane, PlaneTakeoff } from "lucide-react";
import LoginForm from "../forms/loginForm";

type LoginViewProps = {
  mode: "login" | "register";
};

const LoginView = ({ mode }: LoginViewProps) => {
  const isRegister = mode === "register";

  return (
    <main className="min-h-screen bg-[var(--background)] text-foreground md:grid md:grid-cols-[0.9fr_1.1fr]">
      <section className="flex min-h-[250px] flex-col justify-between gap-10 bg-sidebar px-6 py-7 text-sidebar-foreground sm:px-10 sm:py-9 md:min-h-screen md:px-12 md:py-10">
        <Link
          className="flex w-fit items-center gap-3"
          href="/"
          aria-label="Aerlog, volver al inicio"
        >
          <span className="grid size-10 place-items-center border border-primary/70 text-primary">
            <Plane size={19} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-[0.24em]">
              AERLOG
            </span>
            <span className="mt-1 block font-mono text-[9px] tracking-[0.2em] text-sidebar-foreground/60">
              FLIGHT LOGBOOK
            </span>
          </span>
        </Link>

        <div className="max-w-lg">
          <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-primary">
            TU BITÁCORA DIGITAL
          </p>
          <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl">
            Cada vuelo deja
            <br />
            <em className="text-primary">su huella.</em>
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-sidebar-foreground/70">
            Tus rutas, tus horas y toda tu experiencia aeronáutica, en un solo
            lugar.
          </p>
        </div>

        <div className="hidden items-center gap-4 border-t border-sidebar-foreground/15 pt-5 sm:flex">
          <span className="grid size-9 place-items-center rounded-full bg-primary/15 text-primary">
            <PlaneTakeoff size={16} aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[9px] tracking-[0.16em] text-sidebar-foreground/55">
              RUTA DESTACADA
            </p>
            <p className="mt-1 text-xs tracking-wide">
              LEMD <span className="px-2 text-primary">→</span> LEBL
            </p>
          </div>
          <span className="ml-auto font-mono text-[10px] text-sidebar-foreground/55">
            FLIGHT RECORD / 024
          </span>
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={14} aria-hidden="true" /> Volver a Aerlog
          </Link>

          <p className="font-mono text-[10px] tracking-[0.2em] text-primary">
            {isRegister ? "NUEVA CUENTA" : "ACCESO A AERLOG"}
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight text-balance">
            {isRegister ? "Crea tu cuenta" : "Qué bueno verte"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {isRegister
              ? "Prepara tu bitácora personal para el próximo despegue."
              : "Inicia sesión para continuar con tu bitácora de vuelo."}
          </p>

          <LoginForm isRegister={mode === "register"} />

          <p className="mt-7 text-center text-sm text-muted-foreground">
            {isRegister ? "¿Ya tienes cuenta?" : "¿Todavía no tienes cuenta?"}{" "}
            <Link
              className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
              href={isRegister ? "/login" : "/register"}
            >
              {isRegister ? "Inicia sesión" : "Regístrate"}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default LoginView;
