import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TableRow, TableCell, Button } from '@mui/material';
import { useAppDispatch } from '../../app/store';
import useConvocatoriaStore from '../../hooks/useConvocatoriaStore';
import { setCursoSeleccionado } from '../../slices/cursosSlice';
import { ICursoConvocatoria } from '../../interfaces/resources/cursosConvocatoria';

interface IProps {
	curso: ICursoConvocatoria;
}

const FilaCursos = ({ curso }: IProps) => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const [disponible, setDisponible] = useState<boolean>(false);
	const { convocatoriaSeleccionada } = useConvocatoriaStore();

	const handleInscribirse = () => {
		if (!convocatoriaSeleccionada) return;

		dispatch(setCursoSeleccionado(curso));
		navigate('/signup');
	};

	const handleClickOnLogin = () => {
		if (!convocatoriaSeleccionada) return;

		dispatch(setCursoSeleccionado(curso));
		navigate('/auth/login');
	};

	useEffect(() => {
		setDisponible(curso.activo && curso.cupo_max > 0);
	}, [curso]);

	return (
		<TableRow
			sx={{
				backgroundColor: '#f5f5f5',
				'&:hover': {
					backgroundColor: '#e0e0e0',
				},
			}}
		>
			<TableCell align="center">{curso.curso.abreviatura}</TableCell>
			<TableCell align="center">{curso.jornada}</TableCell>
			<TableCell align="center">{curso.cupo_max}</TableCell>
			<TableCell align="center">
				{curso.fecha_minima.split(' ')[0]} - {curso.fecha_maxima.split(' ')[0]}
			</TableCell>
			<TableCell align="center">
				<Button
					onClick={handleInscribirse}
					variant="contained"
					color="primary"
					disabled={!disponible}
					sx={{
						backgroundColor: disponible ? '#0288d1' : '#B0BEC5',
						'&:hover': disponible ? { backgroundColor: '#0277bd' } : {},
						marginRight: '10px',
					}}
				>
					Inscribirse
				</Button>

				<Button
					variant="contained"
					color="secondary"
					onClick={handleClickOnLogin}
					sx={{
						backgroundColor: '#d32f2f',
						'&:hover': {
							backgroundColor: '#c62828',
						},
					}}
				>
					Iniciar Sesión
				</Button>
			</TableCell>
		</TableRow>
	);
};

export default FilaCursos;
