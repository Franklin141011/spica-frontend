import { createAsyncThunk } from '@reduxjs/toolkit';

import { useAppSelector } from '../app/hooks';
import { setCursos } from '../slices/cursosSlice';
import { axiosWithCookie } from '../helpers/axios';
import { setAlert } from '../slices/dashboardSlice';

/**
 * Hook encargado de gestionar los datos de cursos almacenadoe en redux
 */
const useCursosStore = () => {
	const { cursos, cursoSeleccionado } = useAppSelector((state) => state.cursos);

	/**
	 * Retorna los cursos activos por id de convocatoria recibida como parametro
	 *
	 * @param {string} convocatoria_id - id de la convocatoria - Promise que se resuelve cuando se obtienen los cursos
	 */
	const startGetCursos = createAsyncThunk(
		'startGetCursos',
		async (convocatoria_id: string, { dispatch }) => {
			try {
				const res = await axiosWithCookie({
					endpoint: 'u/admision/convocatorias/cursos',
					method: 'GET',
					data: { convocatoria_id },
				});

				if (res.status === 200) {
					const data = res.data['cursos'];
					dispatch(setCursos(data));
					/* dispatch(
						setAlert({ estado: 'success', mensaje: 'Cursos obtenidos con exito' })
					); */
				}
			} catch (error) {
				console.log(error);
				dispatch(setAlert({ estado: 'error', mensaje: 'Error al obtener los cursos' }));
			}
		}
	);

	return {
		cursos,
		cursoSeleccionado,

		startGetCursos,
	};
};

export default useCursosStore;
