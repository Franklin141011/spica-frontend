import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
	startConvocatorias,
	setConvocatorias,
	setConvocatoriaSeleccionada,
	setIdConvocatoria,
	setIdSede,
	resetCursoSeleccionado,
	resetConvocatorias,
} from '../slices/convocatoriasSlice';

/**
 * Hook personalizado para acceder al estado de convocatorias y despachar acciones.
 */
const useConvocatoriaStore = () => {
	const dispatch = useAppDispatch();

	// Estado global desde el slice
	const { convocatorias, convocatoriaSeleccionada, idConvocatoria, idSede, isLoading, error } =
		useAppSelector((state) => state.convocatorias);

	// Función para cargar las convocatorias usando el thunk
	const loadConvocatorias = () => {
		dispatch(startConvocatorias());
	};

	return {
		// Estado
		convocatorias,
		convocatoriaSeleccionada,
		idConvocatoria,
		idSede,
		isLoading,
		error,

		// Acciones
		startConvocatorias: loadConvocatorias,
		setConvocatorias: (data: any) => dispatch(setConvocatorias(data)),
		setConvocatoriaSeleccionada: (data: any) => dispatch(setConvocatoriaSeleccionada(data)),
		setIdConvocatoria: (id: number) => dispatch(setIdConvocatoria(id)),
		setIdSede: (id: number) => dispatch(setIdSede(id)),
		resetConvocatorias: () => dispatch(resetConvocatorias()),
		resetCursoSeleccionado: () => dispatch(resetCursoSeleccionado()),
	};
};

export default useConvocatoriaStore;
