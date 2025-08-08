import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Paso 1: Definir la estructura de una sede
interface ISede {
	centroid: string; // Identificador del centro
	sedeid: string; // ID de la sede
	descripcion: string; // Nombre completo de la sede
	abreviatur: string; // Nombre abreviado de la sede
}

// Paso 2: Definir la estructura del estado de las sedes en Redux
interface ISedesState {
	sedes: ISede[]; // Lista de sedes disponibles
	isLoading: boolean; // Indica si los datos están cargando
	error?: string; // Guarda un posible error en la carga de datos
}

// Paso 3: Inicializar el estado con una lista vacía de sedes
const initialState: ISedesState = {
	sedes: [],
	isLoading: false,
	error: undefined,
};

const sedeSlice = createSlice({
	name: 'admision/convocatoria/sedes', // Nombre del slice en Redux
	initialState, // Estado inicial definido arriba
	reducers: {
		// Acción para actualizar la lista de sedes en el estado global
		setSedes: (state, action: PayloadAction<ISede[]>) => {
			console.log('Guardando sedes en Redux:', action.payload); // <-- Verificar si los datos llegan
			return {
				...state,
				sedes: action.payload, // Guarda las sedes recibidas en Redux
				isLoading: false, // Indica que ya terminó la carga
				error: undefined, // Resetea cualquier error previo
			};
		},
	},
});

// Paso 5: Exportar la acción para que pueda ser usada en otros archivos
export const { setSedes } = sedeSlice.actions;

// Paso 6: Exportar el reducer para integrarlo en Redux
export default sedeSlice.reducer;
