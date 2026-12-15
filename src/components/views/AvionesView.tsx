"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, X } from "lucide-react";
import Header from "../ui/Header";
import AvionForm from "../forms/avionForm";

type Aircraft = {
  matricula: string;
  nombre: string;
  modelo: string;
  potencia: number;
  clase: string;
  image: string;
};

const initialAircraft: Aircraft[] = [
  {
    matricula: "LV-ABC",
    nombre: "Cessna 150",
    modelo: "C-150",
    potencia: 100,
    clase: "MONT-T",
    image: "/cessna-150",
  },
  {
    matricula: "LV-DEF",
    nombre: "Cessna 152",
    modelo: "C-152",
    potencia: 110,
    clase: "MONT-T",
    image: "/c-152.jfif",
  },
  {
    matricula: "LV-GHI",
    nombre: "Piper PA-11",
    modelo: "PA-11",
    potencia: 115,
    clase: "MONT-T",
    image: "/pa-11.jpg",
  },
];

const AvionesView = () => {
  const [aircraft, setAircraft] = useState(initialAircraft);
  const [formOpen, setFormOpen] = useState(false);

  return (
    <section className="max-w-[1190px] m-auto px-[6%] py-[54px] flex flex-col gap-8">
      <Header
        span="TU FLOTA PERSONAL"
        title="Mis aviones"
        subtitle="Tu flota, lista para el próximo despegue."
        button={
          <button
            className="primary-btn inline-flex items-center justify-center gap-2"
            type="button"
            onClick={() => setFormOpen((open) => !open)}
            aria-expanded={formOpen}
            aria-controls="aircraft-form"
          >
            {formOpen ? <X size={17} /> : <Plus size={17} />}
            {formOpen ? "Cerrar formulario" : "Añadir avión"}
          </button>
        }
      />
      {formOpen && <AvionForm />}

      <div className="flex items-center justify-between border-b border-border pb-3">
        <h2 className="text-sm font-semibold tracking-wide text-foreground">
          AERONAVES REGISTRADAS
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          {aircraft.length.toString().padStart(2, "0")} EN FLOTA
        </span>
      </div>

      {aircraft.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {aircraft.map((plane) => (
            <article
              key={plane.matricula}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#e9e5dc]">
                <Image
                  src={plane.image}
                  alt={`${plane.modelo} en plataforma`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-foreground/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white">
                  {plane.matricula}
                </span>
              </div>
              <div className="p-5">
                <p className="font-mono text-[10px] tracking-wider text-muted-foreground">
                  AERONAVE
                </p>
                <h3 className="mt-1 truncate text-base font-semibold text-foreground">
                  {plane.nombre}
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-wider text-muted-foregorund">
                      POTENCIA
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {plane.potencia}{" "}
                      <span className="font-normal text-muted-foreground">
                        HP
                      </span>
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-wider text-muted-foregroun">
                      CLASE
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold text-foreground">
                      {plane.clase}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <h2 className="font-serif text-2xl text-foreground">
            Todavía no tienes aviones
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Añade la primera aeronave para empezar tu flota.
          </p>
        </div>
      )}
    </section>
  );
};

export default AvionesView;
