export interface Piloto {
  id: number;
  name: string;
  usuario: string;
  passwordHash: string;
}

export type DecodePiloto = Omit<"Piloto", "passwordHash">;
