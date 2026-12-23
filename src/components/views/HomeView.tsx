"use client";

import { Sparkles, Plus } from "lucide-react";
import Button from "../ui/Button";
import { useAppDispatch, useAppSelector } from "@/src/app/store";
import { useEffect } from "react";
import { getPilotos } from "@/src/slices/pilotosSlice";

const HomeView = () => {
  const pilotos = useAppSelector((state) => state.pilotos);
  console.log(pilotos);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getPilotos());
  }, [dispatch]);

  return (
    <section className="min-h-[calc(-73px_+_100vh)]  bg-[#e9e5dc] relative overflow-hidden px-[9%] pb-[38px] pt-[clamp(50px,9vw,105px)] after:absolute after:right-[5%] after:top-[32%] after:rotate-90 after:content-['FLIGHT_RECORD_/_005'] after:font-mono after:text-[10px] after:tracking-[0.22em] after:text-[#c9c4b8]">
      <div className="max-w-[440px] relative z-1">
        <span className="flex items-center gap-[7px] text-primary text-[10px] font-mono tracking-mono">
          <Sparkles size={14} /> TU BITÁCORA DIGITAL
        </span>
        <h1 className="font-serif font-normal leading-[0.9] text-[clamp(52px,7vw,88px)] text-foreground tracking-[-0.07em] my-[27px] mx-0">
          El cielo es
          <br />
          <em className="text-primary font-italic">tu cuaderno.</em>
        </h1>
        <p className="max-w-[340px] text-muted-foreground text-[14px] leading-[1.65]">
          Registra cada despegue, descubre tus patrones de vuelo y mantén tu
          progreso siempre a la vista.
        </p>
        <Button isPrimary>
          <Plus size={17} /> Registrar nuevo vuelo
        </Button>
      </div>
      <div className="absolute right-[7%] top-[15%] w-[min(43vw - 480px)]">
        <div className="w-[min(38vw,390px)] aspect-square mx-auto rounded-full border border-[#c9bda6] relative opacity-90 bg-[repeating-radial-gradient(circle,transparent_0_27%,#d7cfbf_27.3%_27.6%),linear-gradient(90deg,transparent_49.7%,#d7cfbf_50%,transparent_50.3%),linear-gradient(0deg,transparent_49.7%,#d7cfbf_50%,transparent_50.3%)]">
          <div className="absolute inset-[13%] border rounded-full border-dashed border-[#cabd9e]" />
          <div className="absolute w-50 h-[1px] left-1/2 top-1/2 bg-[#af7c3b] origin-left animate-[sweep_5s_linear_infinite]" />
          <span className="absolute w-[8px] h-[8px] rounded-full bg-[#b98239] shadow-[0_0_0_5px_#b9823920] left-[27%] top-[38%]" />
          <span className="absolute w-[8px] h-[8px] rounded-full bg-[#b98239] shadow-[0_0_0_5px_#b9823920] right-[22%] top-[63%]" />
          <div className="absolute text-[#b4a88f] text-[9px] font-[Courier_New,monospace] top-[9%] left-[32%]">
            N 40°24&apos; W 003°42&apos;
          </div>
          <div className="absolute text-[#b4a88f] text-[9px] font-[Courier_New,monospace] bottom-[9%] left-[28%]">
            ALT 35,000 FT
          </div>
        </div>
      </div>
      <div className="absolute bottom-[30px] left-[9%] right-[9%] flex gap-[60px] border-t border-[#d3cec3] pt-[19px]">
        <div>
          <span className="block text-foreground text-[9px] font-mono tracking-[0.1em]">
            HORAS REGISTRADAS
          </span>
          <strong className="block text-foreground text-[17px] font-serif font-normal mt-2">
            369
            <span className="inline text-ring text-xs font-[Arial]">
              h
            </span>{" "}
          </strong>
        </div>
        <div>
          <span className="block text-foreground text-[9px] font-mono tracking-[0.1em]">
            VUELOS ESTE AÑO
          </span>
          <strong className="block text-foreground text-[17px] font-serif font-normal mt-2">
            96
          </strong>
        </div>
        <div>
          <span className="block text-foreground text-[9px] font-mono tracking-[0.1em]">
            RUTA MÁS VOLADA
          </span>
          <strong className="block text-foreground text-[17px] font-serif font-normal mt-2">
            ATE <small className="text-ring text-[15px]">→</small> PER
          </strong>
        </div>
      </div>
    </section>
  );
};

export default HomeView;
