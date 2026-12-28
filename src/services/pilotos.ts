import axios from "axios";
import { NewPiloto } from "../types";

const baseUrl = "/api/pilotos";

const pilotosService = {
  getAll: async () => {
    const response = await axios.get(baseUrl);
    return response.data;
  },
  create: async (piloto: NewPiloto) => {
    const response = await axios.post(baseUrl, piloto);
    return response.data;
  },
  getPiloto: async (id: number) => {
    const response = await axios.get(`${baseUrl}/${id}`);
    return response.data;
  },
};

export default pilotosService;
