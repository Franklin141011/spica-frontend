// Hooks personalizados y utilidades
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { axiosWithCookie } from '../helpers/axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

// Acciones de Redux relacionadas con la ficha
import {
	setPaises,
	setDepartamentos,
	setMunicipios,
	setEscolaridadesPadres,
	setFicha,
} from '../slices/fichaSlice';

import { setAlert } from '../slices/dashboardSlice';
import { FormData } from '../interfaces/ficha/Ficha';
import { formatearFichaParaEnvio } from '../helpers/formatearFichaParaEnvio';

// Thunk para obtener la lista de países
export const fetchPaisesThunk = createAsyncThunk('ficha/fetchPaises', async (_, { dispatch }) => {
	try {
		const resp = await axiosWithCookie({
			endpoint: 'u/admision/ficha/paises',
			method: 'GET',
		});
		if (resp.status === 200) {
			dispatch(setPaises(resp.data.paises));
		}
	} catch (error) {
		console.error('❌ Error al obtener países:', error);
		dispatch(setAlert({ estado: 'error', mensaje: 'Error al obtener países' }));
	}
});

// Thunk para obtener departamentos
export const fetchDepartamentosThunk = createAsyncThunk(
	'ficha/fetchDepartamentos',
	async (_, { dispatch }) => {
		try {
			const resp = await axiosWithCookie({
				endpoint: 'u/admision/ficha/departamentos',
				method: 'GET',
			});
			if (resp.status === 200) {
				dispatch(setDepartamentos(resp.data.departamentos));
			}
		} catch (error) {
			console.error('❌ Error al obtener departamentos:', error);
			dispatch(setAlert({ estado: 'error', mensaje: 'Error al obtener departamentos' }));
		}
	}
);

// Thunk para obtener municipios según el ID de departamento
export const fetchMunicipiosThunk = createAsyncThunk(
	'ficha/fetchMunicipios',
	async (departamento_id: string, { dispatch }) => {
		try {
			const resp = await axiosWithCookie({
				endpoint: 'u/admision/ficha/municipios',
				method: 'GET',
				data: { departamento_id },
			});
			if (resp.status === 200) {
				dispatch(setMunicipios(resp.data.municipios));
			}
		} catch (error) {
			console.error('❌ Error al obtener municipios:', error);
			dispatch(setAlert({ estado: 'error', mensaje: 'Error al obtener municipios' }));
		}
	}
);

// Thunk para obtener las escolaridades de los padres
export const fetchEscolaridadesThunk = createAsyncThunk(
	'ficha/fetchEscolaridades',
	async (_, { dispatch }) => {
		try {
			const resp = await axiosWithCookie({
				endpoint: 'u/admision/ficha/escolaridad',
				method: 'GET',
			});
			if (resp.status === 200) {
				dispatch(setEscolaridadesPadres(resp.data.escolaridades));
			}
		} catch (error) {
			console.error('❌ Error al obtener escolaridades:', error);
			dispatch(setAlert({ estado: 'error', mensaje: 'Error al obtener escolaridades' }));
		}
	}
);

// Hook principal que expone las funcionalidades relacionadas con la ficha de inscripción
export const useFichaStore = () => {
	const dispatch = useAppDispatch();

	// Estado del slice de ficha
	const { ficha, paises, departamentos, municipios, escolaridadesPadres } = useAppSelector(
		(state) => state.ficha
	);

	// Función para enviar la ficha al backend (POST)
	const enviarFicha = async (formData: FormData, cursoId: string) => {
		try {
			const fichaFormateada = formatearFichaParaEnvio(formData, cursoId);

			const formDataBody = new URLSearchParams();
			formDataBody.append('data', JSON.stringify(fichaFormateada));

			const resp = await axiosWithCookie({
				endpoint: 'u/admision/ficha',
				method: 'POST',
				data: formDataBody,
			});

			console.log('📥 Respuesta del backend:', resp.data);

			if (resp.status === 200 && resp.data.aspirante) {
				return {
					exito: true,
					claveDesencriptada: resp.data.aspirante.clave,
					inscrito: resp.data.aspirante.inscrito ?? true,
				};
			} else {
				console.warn('⚠️ El backend no devolvió aspirante');
				return { exito: false, mensaje: 'Error desconocido al guardar la ficha.' };
			}
		} catch (error: any) {
			console.error('❌ Error al enviar ficha (catch):', error);
			const mensaje = error?.response?.data?.message || 'Error interno al guardar la ficha.';
			return {
				exito: false,
				mensaje,
			};
		}
	};

	// Función para actualizar la ficha (PUT)
	const actualizarFicha = async (formData: FormData, cursoId: string) => {
		try {
			const fichaFormateada = formatearFichaParaEnvio(formData, cursoId);

			const formDataBody = new URLSearchParams();
			formDataBody.append('data', JSON.stringify(fichaFormateada));

			const resp = await axiosWithCookie({
				endpoint: 'u/admision/ficha',
				method: 'PUT',
				data: formDataBody,
			});

			console.log('📤 Respuesta del backend (PUT):', resp.data);

			if (resp.status === 200 && resp.data.success) {
				return {
					exito: true,
					mensaje: resp.data.message || 'Ficha actualizada correctamente.',
					claveDesencriptada: resp.data.ficha?.clave || '',
					inscrito: resp.data.ficha?.inscrito ?? false,
				};
			} else {
				return {
					exito: false,
					mensaje: 'No se pudo actualizar la ficha.',
				};
			}
		} catch (error: any) {
			console.error('❌ Error al actualizar ficha (catch):', error);
			const mensaje =
				error?.response?.data?.message || 'Error interno al actualizar la ficha.';
			return {
				exito: false,
				mensaje,
			};
		}
	};

	// Función para obtener una ficha ya guardada, según identidad y convocatoria
	const getFichaByIdentidad = async (identidad: string, convocatoria_id: number) => {
		try {
			const resp = await axiosWithCookie({
				endpoint: `u/admision/ficha?identidad=${identidad}&convocatoria_id=${convocatoria_id}`,
				method: 'GET',
			});

			if (resp.status === 200 && resp.data.ficha) {
				dispatch(
					setFicha(Array.isArray(resp.data.ficha) ? resp.data.ficha[0] : resp.data.ficha)
				);
				return resp.data.ficha;
			} else {
				console.warn('⚠️ No se encontró la ficha en el backend');
				return null;
			}
		} catch (error) {
			console.error('❌ Error al obtener ficha por identidad:', error);
			return null;
		}
	};

	// Exportación del estado y las funciones disponibles
	return {
		ficha,
		paises,
		departamentos,
		municipios,
		escolaridadesPadres,

		startGetPaises: () => dispatch(fetchPaisesThunk()),
		startGetDepartamentos: () => dispatch(fetchDepartamentosThunk()),
		startGetMunicipios: (id: string) => dispatch(fetchMunicipiosThunk(id)),
		startGetEscolaridadPadres: () => dispatch(fetchEscolaridadesThunk()),

		enviarFicha,
		actualizarFicha,
		getFichaByIdentidad,
	};
};

export default useFichaStore;
