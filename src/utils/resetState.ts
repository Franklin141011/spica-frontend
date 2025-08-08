// utils/resetState.ts
import { AppDispatch } from '../app/store';
import { resetConvocatorias } from '../slices/convocatoriasSlice';
import { logout } from '../slices/authSlice';
import { resetSignup } from '../slices/signupSlice';
import { clearFicha } from '../slices/fichaSlice';
import { resetCursoSeleccionado } from '../slices/convocatoriasSlice';

export const resetInscripcionState = () => (dispatch: AppDispatch) => {
	// Limpiar Redux
	dispatch(resetConvocatorias());
	dispatch(resetSignup());
	dispatch(logout());
	dispatch(clearFicha());
	dispatch(resetCursoSeleccionado());
};
