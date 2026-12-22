import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { Piloto } from "../types/pilotos";
import pilotosService from "../services/pilotos";
import { setNotification } from "./notificationSlice";
import { AppDispatch } from "../store";

const initialState: Piloto[] = [];

const pilotosSlice = createSlice({
  name: "pilotos",
  initialState,
  reducers: {
    appendPiloto(state, action: PayloadAction<Piloto>) {
      state.push(action.payload);
    },
  },
});

export const createPiloto = (piloto: Piloto) => {
  return async (dispatch: AppDispatch) => {
    try {
      const newPiloto = await pilotosService.create(piloto);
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

export const { appendPiloto } = pilotosSlice.actions;
export default pilotosSlice.reducer;
