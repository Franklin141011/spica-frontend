import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Tipos de pasos del flujo de inscripción
export type PasoSignup =
	| 'terminos' // Paso donde se aceptan términos y condiciones
	| 'formulario' // Formulario de inscripción
	| 'confirmacion' // Confirmación exitosa con credenciales (cuando queda inscrito)
	| 'espera' // NUEVO PASO: Esperando cupo (guardó ficha, pero no alcanzó cupo)
	| 'ficha' // Redirección a descarga de ficha
	| 'error'; // En caso de error durante el registro

// Estructura del estado del slice de inscripción
interface SignupState {
	paso: PasoSignup; // Paso actual del proceso de inscripción
	mensajeError: string | null; // Mensaje de error (si ocurre)
}

// Estado inicial
const initialState: SignupState = {
	paso: 'terminos', // Comienza en términos
	mensajeError: null,
};

// Slice principal
const signupSlice = createSlice({
	name: 'signup',
	initialState,
	reducers: {
		// Cambia el paso actual del flujo
		setPaso: (state, action: PayloadAction<PasoSignup>) => {
			state.paso = action.payload;
		},

		// Establece o limpia el mensaje de error
		setMensajeError: (state, action: PayloadAction<string | null>) => {
			state.mensajeError = action.payload;
		},

		// Reinicia todo el proceso de inscripción al estado inicial
		resetSignup: () => initialState,
	},
});

// Exportación de acciones
export const { setPaso, setMensajeError, resetSignup } = signupSlice.actions;

export default signupSlice.reducer;
