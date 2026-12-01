import { Camera, Check } from "lucide-react";

const AvionForm = () => {
  return (
    <form
      id="aircraft-form"
      className="grid gap-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="flex items-center gap-[7px] text-[#ba8235] text-[10px] font-[Courier_New,monospace] tracking-[0.14em]">
            NUEVA AERONAVE
          </span>
          <h2 className="mt-2 font-serif text-2xl text-[#203548]">
            Añade un avión a tu flota
          </h2>
        </div>
        <span className="text-xs text-[#77818a]">
          Los campos marcados son obligatorios
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Nombre
          <input
            required
            name="nombre"
            placeholder="Ej. Cessna 150"
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Modelo <span className="sr-only">obligatorio</span>
          <input
            required
            name="model0"
            placeholder="Ej. C-172"
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Matrícula
          <input
            required
            name="matricula"
            placeholder="Ej. LV-AAA"
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm uppercase outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Potencia (HP)
          <input
            required
            name="potencia"
            type="number"
            min="1"
            step="1"
            placeholder="Ej. 180"
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Clase de aeronave
          <select
            required
            name="clase"
            defaultValue=""
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          >
            <option value="" disabled>
              Selecciona una clase
            </option>
            <option>Monomotor</option>
            <option>Multimotor</option>
            <option>Turbohélice</option>
            <option>Jet</option>
            <option>Helicóptero</option>
            <option>Planeador</option>
          </select>
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Foto del avión
          <span className="flex min-h-11 items-center gap-2 rounded-md border border-dashed border-[#c9c4b8] bg-[#f8f6f1] px-3 text-sm font-normal text-[#68747c] focus-within:border-[#bf8a3b]">
            <Camera size={16} aria-hidden="true" />
            <span className="truncate">
              {"Selecciona una imagen (máx. 5 MB)"}
            </span>
            <input
              aria-label="Subir foto del avión"
              type="file"
              accept="image/*"
              className="sr-only"
            />
          </span>
        </label>
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#203548] px-5 text-sm font-semibold text-white transition hover:bg-[#2c485f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bf8a3b] focus-visible:ring-offset-2"
        >
          <Check size={16} /> Guardar avión
        </button>
      </div>
    </form>
  );
};

export default AvionForm;
