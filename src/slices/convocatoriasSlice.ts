import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { ISede } from '../interfaces/ubicacion/sede';
import { axiosWithCookie } from '../helpers/axios';

// Tipo de cada convocatoria
export interface IConvocatoria {
	id: string;
	centro_id: string;
	sede_id: string;
	sede: ISede;
	descripcion: string;
	anio: number;
	periodo: number;
	fecha_inicio: string;
	fecha_final: string;
	activo: boolean;
	inicio_resultados: string;
	finaliza_resultados: string;
	cod_pago: string;
	inicio_pago: string;
	finaliza_pago: string;
}

// Estado del slice
interface IConvocatoriasState {
	convocatorias: IConvocatoria[];
	convocatoriaSeleccionada?: IConvocatoria;
	idConvocatoria?: number;
	idSede?: number;
	cursoSeleccionado?: any;
	isLoading: boolean;
	error: string | null;
}

// Estado inicial
const initialState: IConvocatoriasState = {
	convocatorias: [],
	idConvocatoria: undefined,
	idSede: undefined,
	cursoSeleccionado: undefined,
	isLoading: false,
	error: null,
};

// Thunk para cargar convocatorias desde la API
export const startConvocatorias = createAsyncThunk(
	'convocatorias/startConvocatorias',
	async (_, { rejectWithValue }) => {
		try {
			const resp = await axiosWithCookie({
				endpoint: 'u/admision/convocatorias',
			});
			const data = await resp.data;

			console.log('Convocatorias cargadas ✅:', data.convocatorias);
			return data.convocatorias as IConvocatoria[];
		} catch (error: any) {
			if (
				error.response?.status === 404 &&
				error.response?.data?.msg === 'No existen convocatorias activas.'
			) {
				console.warn('⚠️ No hay convocatorias activas (404):', error.response.data.msg);
				return []; // Devuelve arreglo vacío, no como error
			}

			console.error('❌ Error técnico en startConvocatorias:', error);
			return rejectWithValue(
				error.response?.data?.message || 'Error al cargar convocatorias.'
			);
		}
	}
);

// Slice principal
const convocatoriasSlice = createSlice({
	name: 'admision/convocatorias',
	initialState,
	reducers: {
		setConvocatorias: (state, action: PayloadAction<IConvocatoria[]>) => {
			state.convocatorias = action.payload;
		},
		setConvocatoriaSeleccionada: (state, action: PayloadAction<IConvocatoria>) => {
			state.convocatoriaSeleccionada = action.payload;
		},
		setIdConvocatoria: (state, action: PayloadAction<number>) => {
			state.idConvocatoria = action.payload;
		},
		setIdSede: (state, action: PayloadAction<number>) => {
			state.idSede = action.payload;
		},
		resetCursoSeleccionado: (state) => {
			state.cursoSeleccionado = undefined;
		},
		resetConvocatorias: (state) => {
			state.convocatoriaSeleccionada = undefined;
			state.cursoSeleccionado = undefined;
			state.idConvocatoria = undefined;
			state.idSede = undefined;
		},
	},

	extraReducers: (builder) => {
		builder
			.addCase(startConvocatorias.pending, (state) => {
				state.isLoading = true;
				state.error = null;
			})
			.addCase(
				startConvocatorias.fulfilled,
				(state, action: PayloadAction<IConvocatoria[]>) => {
					state.isLoading = false;
					state.convocatorias = action.payload;
				}
			)
			.addCase(startConvocatorias.rejected, (state, action) => {
				state.isLoading = false;
				state.error =
					(action.payload as string) || 'Ocurrió un error al cargar las convocatorias.';
			});
	},
});

// Exportaciones
export const {
	setConvocatorias,
	setConvocatoriaSeleccionada,
	setIdConvocatoria,
	setIdSede,
	resetCursoSeleccionado,
	resetConvocatorias,
} = convocatoriasSlice.actions;

export default convocatoriasSlice.reducer;
