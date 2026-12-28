"use client";

import { useAppDispatch } from "@/src/app/store";
import { createPiloto } from "@/src/slices/pilotosSlice";
import { loginPiloto } from "@/src/slices/loginSlice";
import { ArrowRight } from "lucide-react";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

interface AuthFormProps {
  isRegister: boolean;
  onSuccess?: (isRegister: boolean) => void;
}

const AuthForm = ({ isRegister, onSuccess }: AuthFormProps) => {
  const [name, setName] = useState<string>("");
  const [usuario, setUsuario] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const router = useRouter();

  const dispatch = useAppDispatch();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (isRegister && password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);
    try {
      if (isRegister) {
        await dispatch(
          createPiloto({
            name: name.trim(),
            usuario: usuario.trim(),
            password,
          }),
        );
      } else {
        await dispatch(
          loginPiloto({
            usuario: usuario.trim(),
            password,
          }),
        );
      }
      setPassword("");
      setConfirmPassword("");
      onSuccess?.(isRegister);

      router.replace("/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <form
      className="mt-6 flex flex-col gap-4"
      aria-describedby="auth-preview-note"
      onSubmit={handleSubmit}
    >
      {isRegister && (
        <label
          className="flex flex-col gap-2 text-xs font-medium"
          htmlFor="auth-name"
        >
          Nombre completo
          <input
            id="auth-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="h-11 rounded-sm border border-border bg-card px-3 text-sm font-normal text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
          />
        </label>
      )}

      <label
        className="flex flex-col gap-2 text-xs font-medium"
        htmlFor="auth-usuario"
      >
        Usuario
        <input
          id="auth-usuario"
          name="usuario"
          type="text"
          autoComplete="usuario"
          placeholder="plima"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
          className="h-11 rounded-sm border border-border bg-card px-3 text-sm font-normal text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
        />
      </label>

      <label
        className="flex flex-col gap-2 text-xs font-medium"
        htmlFor="auth-password"
      >
        Contraseña
        <input
          id="auth-password"
          name="password"
          type="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="h-11 rounded-sm border border-border bg-card px-3 text-sm font-normal text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
        />
      </label>

      {isRegister && (
        <label
          className="flex flex-col gap-2 text-xs font-medium"
          htmlFor="auth-confirm-password"
        >
          Repite la contraseña
          <input
            id="auth-confirm-password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="h-11 rounded-sm border border-border bg-card px-3 text-sm font-normal text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
          />
        </label>
      )}

      <button
        className="mt-2 flex h-11 items-center justify-center gap-2 rounded-sm bg-primary px-4 text-sm font-medium text-primary-foreground opacity-70"
        type="submit"
      >
        {isRegister ? "Crear cuenta" : "Iniciar sesión"}
        <ArrowRight size={15} aria-hidden="true" />
      </button>
    </form>
  );
};

export default AuthForm;
