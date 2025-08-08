import { Typography, Button, Box, Paper, Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DownloadIcon from '@mui/icons-material/Download';
import { keyframes } from '@emotion/react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

// Acciones y hooks
import { setDatosAspirante } from '../../../slices/authSlice';
import { useAppSelector } from '../../../app/hooks';
import { setPaso } from '../../../slices/signupSlice';
import useFichaStore from '../../../hooks/useFichaStore';

// Tipado de los datos que se mostrarán en la confirmación
interface DatosConfirmacion {
	nombre: string;
	id: string;
	clave: string;
	inscrito: boolean;
}

interface Props {
	datos: DatosConfirmacion;
	onFinalizar?: () => void;
}

// Animación de rebote para el ícono de éxito
const bounce = keyframes`
  0%   { transform: scale(1); }
  50%  { transform: scale(1.1); }
  100% { transform: scale(1); }
`;

// Componente principal que muestra mensaje de confirmación de inscripción
const Confirmacion = ({ datos, onFinalizar }: Props) => {
	const { nombre, id, clave, inscrito } = datos;

	const navigate = useNavigate();
	const dispatch = useDispatch();

	const { convocatoriaSeleccionada } = useAppSelector((state) => state.convocatorias);
	const { getFichaByIdentidad } = useFichaStore();

	// Redirige según el estado de inscripción
	const handleIrAFicha = async () => {
		if (!convocatoriaSeleccionada) {
			console.warn('⚠️ No hay convocatoria seleccionada');
			return;
		}

		const idConvocatoria = parseInt(convocatoriaSeleccionada.id);

		dispatch(setDatosAspirante({ identidad: id, id_convocatoria: idConvocatoria }));

		await getFichaByIdentidad(id, idConvocatoria);

		// Si quedó inscrito, va a descargar ficha
		if (inscrito) {
			navigate('/descargar-ficha');
		} else {
			// Si NO quedó inscrito, va a la nueva página de espera
			dispatch(setPaso('espera'));
		}
	};

	return (
		<Box
			sx={{
				background: 'linear-gradient(to right, #e3f2fd, #bbdefb)',
				minHeight: '100vh',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				p: 2,
			}}
		>
			<Paper
				elevation={6}
				sx={{
					p: 5,
					borderRadius: 4,
					maxWidth: 600,
					width: '100%',
					textAlign: 'center',
					boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
				}}
			>
				{/* Ícono de éxito */}
				<CheckCircleIcon
					sx={{
						fontSize: 100,
						color: '#4caf50',
						mb: 2,
						animation: `${bounce} 1s ease`,
					}}
				/>

				{/* Título */}
				<Typography variant="h4" fontWeight="bold" gutterBottom>
					¡Inscripción Exitosa!
				</Typography>

				<Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
					Tu inscripción ha sido registrada correctamente. Pronto recibirás más
					información en tu correo electrónico.
				</Typography>

				{/* Datos del aspirante */}
				<Typography variant="body1" sx={{ mt: 2 }}>
					<strong>Nombre:</strong> {nombre}
				</Typography>

				<Typography variant="body1">
					<strong>Usuario:</strong> {id}
				</Typography>

				{/* Clave */}
				<Typography
					variant="body1"
					sx={{
						color: clave ? '#2e7d32' : '#d32f2f',
						mt: 1,
						fontWeight: 'bold',
					}}
				>
					Clave:{' '}
					{clave ? (
						<span style={{ fontWeight: 'normal' }}>{clave}</span>
					) : (
						<span style={{ fontWeight: 'normal' }}>No disponible</span>
					)}
				</Typography>

				<Typography variant="caption" sx={{ mt: 1, display: 'block', color: '#757575' }}>
					Guarda esta clave, ya no se mostrará nuevamente.
				</Typography>

				{/* Estado de inscripción */}
				<Box sx={{ mt: 2 }}>
					<Chip
						label={inscrito ? 'Inscrito: Sí' : 'Inscrito: No'}
						color={inscrito ? 'success' : 'warning'}
						variant="outlined"
						sx={{ fontWeight: 'bold' }}
					/>
				</Box>

				{/* Botón */}
				<Button
					variant="contained"
					color="success"
					startIcon={<DownloadIcon />}
					onClick={handleIrAFicha}
					sx={{
						mt: 4,
						px: 4,
						py: 1,
						textTransform: 'none',
						fontWeight: 'bold',
						transition: '0.3s',
						'&:hover': {
							backgroundColor: '#2e7d32',
							transform: 'scale(1.03)',
						},
					}}
				>
					{inscrito ? 'Ir a mi ficha' : 'Ver estado de inscripción'}
				</Button>
			</Paper>
		</Box>
	);
};

export default Confirmacion;
