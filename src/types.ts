export interface Piloto {
  id: number;
  name: string;
  usuario: string;
  passwordHash: string;
}

export type NewPiloto = Omit<Piloto, "id" | "passwordHash"> & {
  password: string;
};

export type DecodePiloto = Omit<Piloto, "passwordHash">;

export interface LoginData {
  usuario: string;
  password: string;
}

export interface Aviones {
  matricula: string;
  modelo: string;
  potencia: string;
  clase: string;
}
