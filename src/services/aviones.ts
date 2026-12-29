import axios from "axios";
import { Aviones } from "../types";

const baseUrl = "/api/aviones";

const avionesServices = {
  getAll: async () => {
    const response = await axios.get(baseUrl);
    return response.data;
  },
  create: async (avion: Aviones) => {
    const response = await axios.post(baseUrl, avion);
    return response.data;
  },
};

export default avionesServices;
