import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import pilotosReducer from "../slices/pilotosSlice";
import notificationReducer from "../slices/notificationSlice";
import loginReducer from "../slices/loginSlice";
import avionesReducer from "../slices/avionesSlice";

export const store = configureStore({
  reducer: {
    pilotos: pilotosReducer,
    notification: notificationReducer,
    login: loginReducer,
    aviones: avionesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
