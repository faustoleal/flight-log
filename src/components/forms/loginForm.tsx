import { ArrowRight } from "lucide-react";

interface LoginFormProps {
  isRegister: boolean;
}

const LoginForm = ({ isRegister }: LoginFormProps) => {
  return (
    <form
      className="mt-6 flex flex-col gap-4"
      aria-describedby="auth-preview-note"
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
            required
            className="h-11 rounded-sm border border-border bg-card px-3 text-sm font-normal text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
          />
        </label>
      )}

      <label
        className="flex flex-col gap-2 text-xs font-medium"
        htmlFor="auth-email"
      >
        Correo electrónico
        <input
          id="auth-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="nombre@correo.com"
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
            required
            className="h-11 rounded-sm border border-border bg-card px-3 text-sm font-normal text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-primary"
          />
        </label>
      )}

      <button
        className="mt-2 flex h-11 items-center justify-center gap-2 rounded-sm bg-primary px-4 text-sm font-medium text-primary-foreground opacity-70"
        type="submit"
        disabled
      >
        {isRegister ? "Crear cuenta" : "Iniciar sesión"}
        <ArrowRight size={15} aria-hidden="true" />
      </button>
    </form>
  );
};

export default LoginForm;
