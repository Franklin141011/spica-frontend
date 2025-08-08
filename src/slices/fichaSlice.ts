// Importaciones necesarias
import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { Pais } from '../interfaces/ubicacion/Pais';
import { Departamento } from '../interfaces/ubicacion/Departamento';
import { Municipio } from '../interfaces/ubicacion/Municipio';
import { EscolaridadPadres } from '../interfaces/ficha/EscolaridadPadres';
import { ICursoConvocatoria } from '../interfaces/resources/cursosConvocatoria';
import { IFicha } from '../interfaces/ficha/Ficha';
import { axiosWithCookie } from '../helpers/axios';

// Estructura del estado del slice de ficha
interface FichaState {
	ficha: IFicha; // Datos de la ficha actual del aspirante
	paises: Pais[];
	departamentos: Departamento[];
	municipios: Municipio[];
	escolaridadesPadres: EscolaridadPadres[];

	loading: boolean; // Indicador de carga
	isLoading: boolean; // Este campo no se usa en el slice (podría eliminarse si es redundante)
	error: string | null; // Mensaje de error
	fichaGuardada: boolean; // Marca si la ficha fue guardada correctamente
}

// Estado inicial del slice
const initialState: FichaState = {
	ficha: {
		identidad: '',
		convocatoria_id: '',
		curso_id: '',
		nombres: '',
		apellidos: '',
		fecha_nacimiento: '',
		colegio_procedencia: '',
		direccion: '',
		telefono: '',
		celular: '',
		nombre_madre: '',
		nombre_padre: '',
		sede_id: '',
		fecha_inscripcion: '',
		curso: {} as ICursoConvocatoria,
		nombre_encargado: '',
		telefono_encargado: '',
		direccion_encargado: '',
		genero: '',
		inscrito: false,
		correo_encargado: '',
		departamento_id: '',
		id_pais: undefined,
		municipio_id: '',
		pais_id: undefined,
		sexo_id: '',
		finaliza_pago: '',
		inicio_pago: '',
		horario: '',
		entrega_documentos: '',
		trabaja_madre: '',
		trabaja_padre: '',
		arte_practica: '',
		deporte_practica: '',
	},
	paises: [],
	departamentos: [],
	municipios: [],
	escolaridadesPadres: [],
	loading: false,
	isLoading: false,
	error: null,
	fichaGuardada: false,
};

// THUNK: Consulta de ficha según identidad y convocatoria
export const getFichaByIdentidadThunk = createAsyncThunk(
	'ficha/getFichaByIdentidad',
	async (
		{ identidad, convocatoria_id }: { identidad: string; convocatoria_id: number },
		{ dispatch }
	) => {
		dispatch(startLoading());

		try {
			const resp = await axiosWithCookie({
				endpoint: 'u/admision/ficha/byId',
				method: 'POST',
				data: { identidad, convocatoria_id },
			});

			if (resp.status === 200 && resp.data.ficha) {
				dispatch(setFicha(resp.data.ficha));
				dispatch(setFichaGuardada(true));
			} else {
				dispatch(setError('No se encontró la ficha del aspirante.'));
			}
		} catch (err) {
			dispatch(setError('Error al obtener la ficha desde el servidor.'));
		} finally {
			dispatch(stopLoading());
		}
	}
);

// Slice de Redux para el estado de ficha
export const fichaSlice = createSlice({
	name: 'ficha',
	initialState,
	reducers: {
		// Activa indicador de carga
		startLoading: (state) => {
			state.loading = true;
			state.error = null;
		},

		// Desactiva indicador de carga
		stopLoading: (state) => {
			state.loading = false;
		},

		// Establece la ficha cargada
		setFicha: (state, action: PayloadAction<IFicha>) => ({
			...state,
			ficha: action.payload,
		}),

		// Establece la lista de países
		setPaises: (state, action: PayloadAction<Pais[]>) => ({
			...state,
			paises: [...action.payload],
		}),

		// Establece departamentos
		setDepartamentos: (state, action: PayloadAction<Departamento[]>) => ({
			...state,
			departamentos: [...action.payload],
		}),

		// Establece municipios
		setMunicipios: (state, action: PayloadAction<Municipio[]>) => ({
			...state,
			municipios: [...action.payload],
		}),

		// Establece escolaridades de padres
		setEscolaridadesPadres: (state, action: PayloadAction<EscolaridadPadres[]>) => ({
			...state,
			escolaridadesPadres: [...action.payload],
		}),

		// Marca si la ficha fue guardada
		setFichaGuardada: (state, action: PayloadAction<boolean>) => ({
			...state,
			fichaGuardada: action.payload,
		}),

		// Establece un error en el estado
		setError: (state, action: PayloadAction<string>) => {
			state.error = action.payload;
			state.loading = false;
		},

		// Limpia el error
		clearError: (state) => {
			state.error = null;
		},

		// Reinicia todo el estado de la ficha
		clearFicha: (state) => ({
			...initialState,
		}),
	},
});

// Exportación de acciones para su uso en componentes y hooks
export const {
	startLoading,
	stopLoading,
	setFicha,
	setPaises,
	setDepartamentos,
	setMunicipios,
	setEscolaridadesPadres,
	setFichaGuardada,
	setError,
	clearError,
	clearFicha,
} = fichaSlice.actions;

export default fichaSlice.reducer;
