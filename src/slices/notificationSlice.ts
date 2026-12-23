import { createSlice } from "@reduxjs/toolkit";
import { AppDispatch } from "../app/store";

interface Notification {
  message: string;
  type: "success" | "danger";
}

const notificationSlice = createSlice({
  name: "notification",
  initialState: null,
  reducers: {
    showNotification(state, action) {
      return action.payload;
    },
    hideNotification(state, action) {
      return action.payload;
    },
  },
});

export const setNotification = ({ message, type }: Notification) => {
  return (dispatch: AppDispatch) => {
    dispatch(showNotification({ message, type }));
    setTimeout(() => {
      dispatch(hideNotification(null));
    }, 3000);
  };
};

export const { showNotification, hideNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
