import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import convocatoriaReducer from '../slices/convocatoriasSlice';
import dashboardReducer from '../slices/dashboardSlice';
import cursosReducer from '../slices/cursosSlice';
import authReducer from '../slices/authSlice';
import fichaReducer from '../slices/fichaSlice';
import userReducer from '../slices/userSlice';

import signupReducer from '../slices/signupSlice';

export const store = configureStore({
	reducer: {
		convocatorias: convocatoriaReducer,
		dashboard: dashboardReducer,
		cursos: cursosReducer,
		auth: authReducer,
		ficha: fichaReducer,
		user: userReducer,

		signup: signupReducer,
	},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppThunk<ReturnType = void> = ThunkAction<
	ReturnType,
	RootState,
	unknown,
	Action<string>
>;

// Custom hook to use the correctly typed dispatch
export const useAppDispatch: () => AppDispatch = useDispatch;
