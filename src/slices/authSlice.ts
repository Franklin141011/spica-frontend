import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../app/store';

interface AuthState {
	isAuthenticated: boolean;
	userId: string | null;
	id_convocatoria: number | null;
	redirectAfterLogin: string | null;
	status: 'idle' | 'loading' | 'succeeded' | 'failed';
	error: string | null;
}

const initialState: AuthState = {
	isAuthenticated: false,
	userId: null,
	id_convocatoria: null,
	redirectAfterLogin: null,
	status: 'idle',
	error: null,
};

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		// Marca como autenticado
		login: (state) => {
			state.isAuthenticated = true;
		},

		// Cierra sesión y reinicia el estado
		logout: () => {
			return { ...initialState };
		},

		// Guarda el ID y convocatoria del usuario autenticado
		setDatosAspirante: (
			state,
			action: PayloadAction<{ identidad: string; id_convocatoria: number }>
		) => {
			state.isAuthenticated = true;
			state.userId = action.payload.identidad;
			state.id_convocatoria = action.payload.id_convocatoria;
		},

		// Guarda la ruta a redirigir después del login
		setRedirectAfterLogin: (state, action: PayloadAction<string>) => {
			state.redirectAfterLogin = action.payload;
		},

		// Limpia la ruta de redirección
		clearRedirectAfterLogin: (state) => {
			state.redirectAfterLogin = null;
		},
	},
});

export const { setDatosAspirante, login, logout, setRedirectAfterLogin, clearRedirectAfterLogin } =
	authSlice.actions;

export const selectAuth = (state: RootState) => ({
	identidad: state.auth.userId,
	id_convocatoria: state.auth.id_convocatoria,
	redirectAfterLogin: state.auth.redirectAfterLogin,
});

export default authSlice.reducer;
