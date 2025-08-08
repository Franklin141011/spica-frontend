import React, { useEffect } from 'react';

// Componentes personalizados
import TablaCursos from '../custom/TablaCursos';
import Navbar from '../Navbar';

// Hooks y navegación
import useCursosStore from '../../hooks/useCursosStore';
import useConvocatoriaStore from '../../hooks/useConvocatoriaStore';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../app/hooks';

// Interfaces y acciones
import { ICursoConvocatoria } from '../../interfaces/resources/cursosConvocatoria';
import { setCursoSeleccionado } from '../../slices/cursosSlice';

// Componente principal que muestra los cursos disponibles
const Cursos = () => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const { cursos, startGetCursos } = useCursosStore();
	const { convocatoriaSeleccionada } = useConvocatoriaStore();

	// Al montar el componente, si hay una convocatoria seleccionada y aún no hay cursos, se cargan
	useEffect(() => {
		if (convocatoriaSeleccionada?.id && cursos.length === 0) {
			dispatch(startGetCursos(convocatoriaSeleccionada.id));
		}
	}, [convocatoriaSeleccionada, cursos.length, dispatch, startGetCursos]);

	// Función para manejar la inscripción a un curso
	const handleInscribirse = (curso: ICursoConvocatoria) => {
		dispatch(setCursoSeleccionado(curso));
		navigate('/terms'); // Redirige a la vista de términos
	};

	// Navegación general
	const handleNavigate = (path: string) => {
		navigate(path);
	};

	// Sede actual, tomada desde la convocatoria seleccionada
	const sede = convocatoriaSeleccionada?.sede || { id: '', etiqueta: '' };

	return (
		<>
			{/* Navbar sin alerta de cambios pendientes */}
			<Navbar isFormDirty={false} />

			{/* Componente que muestra los cursos disponibles */}
			<TablaCursos
				cursos={cursos}
				sede={sede}
				handleInscribirse={handleInscribirse}
				navigate={handleNavigate}
			/>
		</>
	);
};

export default Cursos;
