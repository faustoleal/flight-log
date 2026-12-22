import axios from "axios";
import { Piloto } from "../types/pilotos";

const baseUrl = "/api/pilotos";

const pilotosService = {
  create: async (piloto: Piloto) => {
    const response = await axios.post(baseUrl, piloto);
    return response.data;
  },
  getPiloto: async (id: number) => {
    const response = await axios.get(`${baseUrl}/${id}`);
    return response.data;
  },
};

export default pilotosService;
