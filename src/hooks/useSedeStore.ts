import { createAsyncThunk } from '@reduxjs/toolkit';
import { useAppSelector } from '../app/hooks';
import { axiosWithCookie } from '../helpers/axios';
import { setSedes } from '../slices/sedeSlice';

const useSedeStore = () => {
	//const { sedes, isLoading, error } = useAppSelector((state) => state.sedes);

	const startSedes = createAsyncThunk(
		'startSedes',
		async (_, { dispatch }) => {
			console.log('Ejecutando startSedes...');
			try {
				const resp = await axiosWithCookie({
					endpoint: 'u/admision/convocatorias/sedes',
				});
				const data = await resp.data;
				console.log('Datos de sedes obtenidos:', data);
				dispatch(setSedes(data.sedes));
			} catch (error) {
				console.log('Error en startSedes:', error);
			}
		}
	);

	return {
		/*sedes, isLoading, error, startSedes*/
	};
};

export default useSedeStore;
