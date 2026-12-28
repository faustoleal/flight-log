import axios from "axios";
import { LoginData } from "../types";

const baseUrl = "/api/login";

const loginService = {
  login: async (data: LoginData) => {
    const response = await axios.post(baseUrl, data);
    return response.data;
  },
};

export default loginService;
