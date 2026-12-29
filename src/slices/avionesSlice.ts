import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import avionesService from "../services/aviones";
import { setNotification } from "../slices/notificationSlice";
import { AppDispatch } from "../app/store";
import { Aviones } from "../types";
import axios from "axios";

const initialState: Aviones[] = [];

const avionesSlice = createSlice({
  name: "aviones",
  initialState,
  reducers: {
    setAvion(_state, action: PayloadAction<Aviones[]>) {
      return action.payload;
    },
    appendAvion(state, action: PayloadAction<Aviones>) {
      state.push(action.payload);
    },
  },
});

export const initializeAviones = () => {
  return async (dispatch: AppDispatch) => {
    const aviones = await avionesService.getAll();
    dispatch(setAvion(aviones));
  };
};

export const createAvion = (avion: Aviones) => {
  return async (dispatch: AppDispatch) => {
    try {
      const newAvion = await avionesService.create(avion);
      dispatch(appendAvion(newAvion));
      dispatch(
        setNotification({
          message: `se agrego el avion ${newAvion.matricula}`,
          type: "success",
        }),
      );
    } catch (error: unknown) {
      let message = "Error al agregar un nuevo avión";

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

export const { setAvion, appendAvion } = avionesSlice.actions;
export default avionesSlice.reducer;
