import { createSlice } from "@reduxjs/toolkit";
import loginService from "../services/login";
import { setNotification } from "./notificationSlice";
import { AppDispatch } from "../app/store";
import { LoginData } from "../types";
import axios from "axios";

const loginSlice = createSlice({
  name: "login",
  initialState: null,
  reducers: {
    initPiloto(_state, action) {
      return action.payload;
    },
    login(_state, action) {
      return action.payload;
    },
    logout(_state, action) {
      return action.payload;
    },
  },
});

export const initializeLogin = () => {
  return async (dispatch: AppDispatch) => {
    const loggedPilotoJSON = window.localStorage.getItem("loggedPiloto");
    if (loggedPilotoJSON) {
      const piloto = JSON.parse(loggedPilotoJSON);
      //horasService.setToken(piloto.token);
      dispatch(initPiloto(piloto));
    } else {
      dispatch(initPiloto(null));
    }
  };
};

export const loginPiloto = (data: LoginData) => {
  return async (dispatch: AppDispatch) => {
    try {
      const piloto = await loginService.login(data);
      window.localStorage.setItem("loggedPiloto", JSON.stringify(piloto));
      //horasService.setToken(piloto.token);
      dispatch(login(piloto));
    } catch (error: unknown) {
      let message = "Error al iniciar sesión";

      if (axios.isAxiosError<{ error?: string; message?: string }>(error)) {
        message = error.response?.data?.error ?? message;
      } else if (error instanceof Error) {
        message = error.message;
      }

      dispatch(
        setNotification({
          message,
          type: "danger",
        }),
      );
    }
  };
};

export const logoutPiloto = () => {
  return (dispatch: AppDispatch) => {
    window.localStorage.removeItem("loggedPiloto");
    //horasService.setToken(null);
    dispatch(logout(null));
  };
};

export const { login, initPiloto, logout } = loginSlice.actions;
export default loginSlice.reducer;
