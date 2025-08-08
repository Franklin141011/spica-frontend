import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { Container, Box, Typography } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

// Componentes y hooks personalizados
import TablaCursos from '../components/custom/TablaCursos';
import { ICursoConvocatoria } from '../interfaces/resources/cursosConvocatoria';
import useCursosStore from '../hooks/useCursosStore';
import { useAppDispatch } from '../app/hooks';
import { setCursoSeleccionado } from '../slices/cursosSlice';
import { setConvocatoriaSeleccionada } from '../slices/convocatoriasSlice';

// Componente principal de la página de cursos por sede
export const CursosPage: React.FC = () => {
	// Parámetro de la URL que contiene el ID de la sede
	const { sede } = useParams<{ sede: string }>();
	const navigate = useNavigate();
	const dispatch = useAppDispatch();

	const { cursos, startGetCursos } = useCursosStore();

	// Lista de convocatorias desde el store global
	const convocatorias = useSelector((state: RootState) => state.convocatorias.convocatorias);

	// Busca la convocatoria correspondiente a la sede actual
	const convocatoriaActiva = convocatorias.find((convocatoria) => convocatoria.sede_id === sede);

	// Si no se encuentra la sede, se asigna un objeto por defecto
	const sedeSeleccionada = convocatoriaActiva
		? convocatoriaActiva.sede
		: { id: '', etiqueta: 'Desconocida' };

	// Filtra los cursos que pertenecen a la convocatoria activa
	const cursosFiltrados = cursos.filter(
		(curso) => curso.convocatoria_id === Number(convocatoriaActiva?.id)
	);

	// Acción al hacer clic en "Inscribirse"
	const handleInscribirse = (curso: ICursoConvocatoria) => {
		dispatch(setCursoSeleccionado(curso));
		if (convocatoriaActiva) {
			dispatch(setConvocatoriaSeleccionada(convocatoriaActiva));
		}
		navigate('/terms');
	};

	// Navegación a otra ruta manualmente
	const handleNavigate = (path: string) => {
		navigate(path);
	};

	// Al montar el componente, si hay convocatoria activa, carga sus cursos
	useEffect(() => {
		if (convocatoriaActiva) {
			dispatch(startGetCursos(convocatoriaActiva.id));
		}
	}, []);

	return (
		<Container sx={{ mt: 12 }}>
			{/* Encabezado de la página */}
			<Box sx={{ textAlign: 'center', marginBottom: 4 }}>
				<Typography variant="h4" sx={{ fontWeight: 'bold', color: '#023E73' }}>
					Cursos disponibles en la sede {sedeSeleccionada.etiqueta}
				</Typography>
			</Box>

			{/* Tabla con los cursos filtrados */}
			<TablaCursos
				cursos={cursosFiltrados}
				sede={sedeSeleccionada}
				handleInscribirse={handleInscribirse}
				navigate={handleNavigate}
			/>
		</Container>
	);
};
