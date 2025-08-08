import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ICursoConvocatoria } from '../interfaces/resources/cursosConvocatoria';

// Estado del slice de cursos
interface CursosState {
	cursos: ICursoConvocatoria[]; // Lista de cursos disponibles
	cursoSeleccionado?: ICursoConvocatoria; // Curso seleccionado para inscripción
}

// Estado inicial del slice
const initialState: CursosState = {
	cursos: [],
};

// Slice de Redux para manejo de cursos
const cursosSlice = createSlice({
	name: 'cursos',
	initialState,
	reducers: {
		// Reinicia el estado a su valor inicial
		reset: () => ({ ...initialState }),

		// Establece la lista de cursos cargados desde el backend
		setCursos: (state, action: PayloadAction<ICursoConvocatoria[]>) => ({
			...state,
			cursos: action.payload,
		}),

		// Define el curso seleccionado (para mostrar en formulario o confirmar inscripción)
		setCursoSeleccionado: (state, action: PayloadAction<ICursoConvocatoria>) => ({
			...state,
			cursoSeleccionado: action.payload,
		}),
	},
});

// Exportación de las acciones
export const { reset, setCursos, setCursoSeleccionado } = cursosSlice.actions;

// Exportación del reducer para integrarlo al store
export default cursosSlice.reducer;
