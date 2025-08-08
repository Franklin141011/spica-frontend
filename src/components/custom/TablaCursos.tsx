import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';

import useCursosStore from '../../hooks/useCursosStore';
import FilaCursos from './FilaCursos';
import { ICursoConvocatoria } from '../../interfaces/resources/cursosConvocatoria';
import { ISede } from '../../interfaces/ubicacion/sede';

// Definición de las props esperadas por el componente
interface IProps {
	cursos: ICursoConvocatoria[];
	sede: ISede;
	handleInscribirse: (curso: ICursoConvocatoria) => void;
	navigate: (path: string) => void;
}

// Componente que muestra una tabla con los cursos disponibles por sede
const TablaCursos = ({ sede, handleInscribirse, navigate }: IProps) => {
	const { cursos } = useCursosStore(); // Obtener cursos desde el store

	return (
		<Box
			sx={{
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'flex-start',
				mt: { xs: 6, sm: 8, md: 10 },
				px: { xs: 1, sm: 3, md: 4 },
			}}
		>
			<Paper
				sx={{
					borderRadius: 3,
					boxShadow: 3,
					width: '100%',
					maxWidth: { xs: '100%', sm: '90%', md: '1000px' },
					padding: { xs: 2, sm: 3, md: 4 },
				}}
			>
				{/* Título de la sección con el nombre de la sede */}
				<Typography
					variant="h5"
					sx={{
						fontWeight: 'bold',
						color: '#023E73',
						marginBottom: 2,
					}}
				>
					Cursos disponibles en la sede {sede.etiqueta}
				</Typography>

				{/* Contenedor de la tabla */}
				<TableContainer>
					<Table>
						{/* Cabecera de la tabla */}
						<TableHead>
							<TableRow sx={{ backgroundColor: '#023E73' }}>
								{[
									'Curso',
									'Jornada',
									'Cupos disponibles',
									'Rango de fechas',
									'Acción',
								].map((header) => (
									<TableCell
										key={header}
										align="center"
										sx={{
											color: 'white',
											fontWeight: 'bold',
										}}
									>
										{header}
									</TableCell>
								))}
							</TableRow>
						</TableHead>

						{/* Cuerpo de la tabla con los cursos */}
						<TableBody>
							{cursos.length > 0 ? (
								cursos.map((curso) => (
									<FilaCursos
										key={`${curso.convocatoria_id}-${curso.curso_id}`}
										curso={curso}
									/>
								))
							) : (
								// Mensaje cuando no hay cursos disponibles
								<TableRow>
									<TableCell colSpan={5} align="center">
										No hay cursos disponibles para esta convocatoria.
									</TableCell>
								</TableRow>
							)}
						</TableBody>
					</Table>
				</TableContainer>
			</Paper>
		</Box>
	);
};

export default TablaCursos;
