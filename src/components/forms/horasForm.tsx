import { Camera, Check } from "lucide-react";

const HorasForm = () => {
  return (
    <form
      id="horas-form"
      className="grid gap-5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="flex items-center gap-[7px] text-[#ba8235] text-[10px] font-[Courier_New,monospace] tracking-[0.14em]">
            NUEVA HORA
          </span>
          <h2 className="mt-2 font-serif text-2xl text-[#203548]">
            Añade una nueva hora a tu libro
          </h2>
        </div>
        <span className="text-xs text-[#77818a]">
          Los campos marcados son obligatorios
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Fecha
          <input
            required
            type="date"
            name="fecha"
            placeholder="09/12/2026"
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Hora de Salida
          <input
            required
            type="time"
            name="hora-de-salida"
            placeholder="11:20"
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Desde
          <input
            required
            name="desde"
            placeholder="Ej: SAAR, NIN, etc"
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Hasta
          <input
            required
            name="hasta"
            placeholder="Ej: SADF, PER, etc"
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Hora de Llegada
          <input
            required
            type="time"
            name="hora-de-llegada"
            placeholder="11:20"
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Finalidad
          <select
            required
            name="finalidad"
            defaultValue=""
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          >
            <option value="" disabled>
              Selecciona una clase
            </option>
            <option>ENT</option>
            <option>INST</option>
            <option>READP</option>
            <option>EXA</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Avion
          <select
            required
            name="avion"
            defaultValue=""
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          >
            <option value="" disabled>
              Selecciona una clase
            </option>
            <option>LV-ABC</option>
            <option>LV-DEF</option>
            <option>LV-GHI</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Tiempos de Vuelo
          <select
            required
            name="tiempos-de-vuelo"
            defaultValue=""
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          >
            <option disabled>Seleccionar tiempos</option>
            <option value="local_dia_p">local dia piloto</option>
            <option value="local_dia_c">local dia copiloto</option>
            <option value="local_noche_p">local noche piloto</option>
            <option value="local_noche_c">local noche copiloto</option>
            <option value="travesia_dia_p">travesia dia piloto</option>
            <option value="travesia_dia_c">travesia dia copiloto</option>
            <option value="travesia_noche_c">travesia noche piloto</option>
            <option value="travesia_noche_c">travesia noche copiloto</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Tiempo
          <input
            required
            type="text"
            name="tiempo"
            placeholder="Ej: 1.0, 1.2, etc"
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#354553]">
          Aterrizajes
          <input
            required
            type="number"
            name="aterrizajes"
            placeholder="Ej: 1, 3, etc"
            className="min-h-11 rounded-md border border-[#d9d6ce] bg-white px-3 text-sm outline-none transition focus:border-[#bf8a3b] focus:ring-2 focus:ring-[#bf8a3b]/20"
          />
        </label>
      </div>
      <h1 className="flex w-full min-h-11 items-center font-serif text-2xl text-[#203548]">
        Discriminación tiempos
      </h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        <div className="flex w-full text-sm items-stretch overflow-hidden rounded-md border border-[#d9d6ce] bg-white divide-x divide-[#aeb6ad] focus-within:border-[##d9d6ce]">
          <label
            htmlFor="instructor"
            className="flex min-w-50 shrink-0 items-center px-3 py-2  text-sm text-[#3d4c50] bg-[#f4f2ed] select-none"
          >
            Instructor de vuelo
          </label>
          <input
            id="instructor"
            type="number"
            defaultValue={0}
            className="w-full min-w-0 min-h-11 bg-transparent px-3 py-2  text-sm text-[#2c3539] focus:outline-none"
          />
        </div>
        <div className="flex w-full text-sm items-stretch overflow-hidden rounded-md border border-[#d9d6ce] bg-white divide-x divide-[#aeb6ad] focus-within:border-[##d9d6ce]">
          <label
            htmlFor="multi-motor"
            className="flex min-w-50 shrink-0 items-center px-3 py-2  text-sm text-[#3d4c50] bg-[#f4f2ed] select-none"
          >
            Multi-motor
          </label>
          <input
            id="multi-motor"
            type="number"
            defaultValue={0}
            className="w-full min-w-0 min-h-11 bg-transparent px-3 py-2  text-sm text-[#2c3539] focus:outline-none"
          />
        </div>
        <div className="flex w-full text-sm items-stretch overflow-hidden rounded-md border border-[#d9d6ce] bg-white divide-x divide-[#aeb6ad] focus-within:border-[##d9d6ce]">
          <label
            htmlFor="reactor"
            className="flex min-w-50 shrink-0 items-center px-3 py-2  text-sm text-[#3d4c50] bg-[#f4f2ed] select-none"
          >
            Reactor
          </label>
          <input
            id="reactor"
            type="number"
            defaultValue={0}
            className="w-full min-w-0 min-h-11 bg-transparent px-3 py-2  text-sm text-[#2c3539] focus:outline-none"
          />
        </div>
        <div className="flex w-full text-sm items-stretch overflow-hidden rounded-md border border-[#d9d6ce] bg-white divide-x divide-[#aeb6ad] focus-within:border-[##d9d6ce]">
          <label
            htmlFor="turbo-helice"
            className="flex min-w-50 shrink-0 items-center px-3 py-2  text-sm text-[#3d4c50] bg-[#f4f2ed] select-none"
          >
            Turbo Hélice
          </label>
          <input
            id="turbo-helice"
            type="number"
            defaultValue={0}
            className="w-full min-w-0 min-h-11 bg-transparent px-3 py-2  text-sm text-[#2c3539] focus:outline-none"
          />
        </div>
        <div className="flex w-full text-sm items-stretch overflow-hidden rounded-md border border-[#d9d6ce] bg-white divide-x divide-[#aeb6ad] focus-within:border-[##d9d6ce]">
          <label
            htmlFor="aeroaplicador"
            className="flex min-w-50 shrink-0 items-center px-3 py-2  text-sm text-[#3d4c50] bg-[#f4f2ed] select-none"
          >
            Aeroaplicador
          </label>
          <input
            id="aeroaplicador"
            type="number"
            defaultValue={0}
            className="w-full min-w-0 min-h-11 bg-transparent px-3 py-2  text-sm text-[#2c3539] focus:outline-none"
          />
        </div>
        <div className="flex w-full text-sm items-stretch overflow-hidden rounded-md border border-[#d9d6ce] bg-white divide-x divide-[#aeb6ad] focus-within:border-[##d9d6ce]">
          <label
            htmlFor="instrumento-real-piloto"
            className="flex min-w-50 shrink-0 items-center px-3 py-2  text-sm text-[#3d4c50] bg-[#f4f2ed] select-none"
          >
            Instrumentos Piloto
          </label>
          <input
            id="instrumento-real-piloto"
            type="number"
            defaultValue={0}
            className="w-full min-w- min-h-11 bg-transparent px-3 py-2  text-sm text-[#2c3539] focus:outline-none"
          />
        </div>
        <div className="flex w-full text-sm items-stretch overflow-hidden rounded-md border border-[#d9d6ce] bg-white divide-x divide-[#aeb6ad] focus-within:border-[##d9d6ce]">
          <label
            htmlFor="instrumento-real-copiloto"
            className="flex min-w-50 shrink-0 items-center px-3 py-2  text-sm text-[#3d4c50] bg-[#f4f2ed] select-none"
          >
            Instrumentos Copiloto
          </label>
          <input
            id="instrumento-real-copiloto"
            type="number"
            defaultValue={0}
            className="w-full min-w-0 min-h-11 bg-transparent px-3 py-2  text-sm text-[#2c3539] focus:outline-none"
          />
        </div>
        <div className="flex w-full text-sm items-stretch overflow-hidden rounded-md border border-[#d9d6ce] bg-white divide-x divide-[#aeb6ad] focus-within:border-[##d9d6ce]">
          <label
            htmlFor="capota"
            className="flex min-w-50 shrink-0 items-center px-3 py-2  text-sm text-[#3d4c50] bg-[#f4f2ed] select-none"
          >
            Capota
          </label>
          <input
            id="capota"
            type="number"
            defaultValue={0}
            className="w-full min-w-0 min-h-11 bg-transparent px-3 py-2  text-sm text-[#2c3539] focus:outline-none"
          />
        </div>
      </div>
      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#203548] px-5 text-sm font-semibold text-white transition hover:bg-[#2c485f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bf8a3b] focus-visible:ring-offset-2"
      >
        <Check size={16} /> Guardar hora
      </button>
    </form>
  );
};

export default HorasForm;
