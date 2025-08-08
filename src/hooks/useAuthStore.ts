import { AppThunk } from '../app/store';
import { axiosLogin } from '../helpers/axios';
import { block, unblock } from '../slices/dashboardSlice';
import { login, logout, setDatosAspirante } from '../slices/authSlice';
import { clearFicha } from '../slices/fichaSlice';

const useAuthStore = () => {
	/**
	 * Inicia sesión enviando las credenciales al backend.
	 * Si el login devuelve datos válidos, guarda en Redux y retorna `true`.
	 */
	const startLogin =
		(id: string, clave: string, convocatoria_id: number): AppThunk<Promise<boolean>> =>
		async (dispatch) => {
			dispatch(block());

			try {
				const { data } = await axiosLogin({ id, clave, convocatoria_id });

				// Redirige solo si hay 'data' (como hicimos al inicio)
				if (data) {
					dispatch(
						setDatosAspirante({
							identidad: id,
							id_convocatoria: convocatoria_id,
						})
					);

					dispatch(login());
					return true;
				} else {
					dispatch(logout());
					return false;
				}
			} catch (error: any) {
				console.error('🔴 Error al iniciar sesión:', error?.response?.data || error);
				dispatch(logout());
				return false;
			} finally {
				dispatch(unblock());
			}
		};

	/**
	 * Cierra la sesión y limpia estado.
	 */
	const startLogout = (): AppThunk => async (dispatch) => {
		dispatch(block());
		dispatch(logout());
		dispatch(unblock());
		dispatch(clearFicha());
	};

	return {
		startLogin,
		startLogout,
	};
};

export default useAuthStore;
