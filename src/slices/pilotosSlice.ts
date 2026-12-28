import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { NewPiloto, Piloto } from "../types";
import pilotosService from "../services/pilotos";
import { setNotification } from "./notificationSlice";
import { AppDispatch } from "../app/store";

const initialState: Piloto[] = [];

const pilotosSlice = createSlice({
  name: "pilotos",
  initialState,
  reducers: {
    setPilotos(_state, action: PayloadAction<Piloto[]>) {
      return action.payload;
    },
    appendPiloto(state, action: PayloadAction<Piloto>) {
      state.push(action.payload);
    },
  },
});

export const getPilotos = () => {
  return async (dispatch: AppDispatch) => {
    const pilotos = await pilotosService.getAll();
    dispatch(setPilotos(pilotos));
  };
};

export const createPiloto = (piloto: NewPiloto) => {
  return async (dispatch: AppDispatch) => {
    try {
      const newPiloto = await pilotosService.create({
        name: piloto.name,
        usuario: piloto.usuario,
        password: piloto.password,
      });
      dispatch(appendPiloto(newPiloto));
      dispatch(
        setNotification({
          message: "Usuario creado correctamente",
          type: "success",
        }),
      );
    } catch (error: unknown) {
      let message = "Error al crear el piloto";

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

export const { appendPiloto, setPilotos } = pilotosSlice.actions;
export default pilotosSlice.reducer;
