import { Box, Typography, Button, Paper } from '@mui/material';
import HourglassTopIcon from '@mui/icons-material/HourglassTop';
import { useNavigate } from 'react-router-dom';
import { keyframes } from '@emotion/react';

// Animación de latido para el ícono de espera
const pulse = keyframes`
  0%   { transform: scale(1); }
  50%  { transform: scale(1.1); }
  100% { transform: scale(1); }
`;

// Página de espera después de no quedar inscrito
const Espera = () => {
	const navigate = useNavigate();

	// Función para redirigir al formulario
	const handleReintentar = () => {
		navigate('/');
	};

	return (
		<Box
			sx={{
				background: 'linear-gradient(to right, #fff3e0, #ffe0b2)',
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
				{/* Ícono de espera animado */}
				<HourglassTopIcon
					sx={{
						fontSize: 90,
						color: '#fb8c00',
						mb: 2,
						animation: `${pulse} 2s infinite`,
					}}
				/>

				{/* Título principal */}
				<Typography variant="h4" fontWeight="bold" gutterBottom>
					Inscripción Pendiente
				</Typography>

				{/* Subtítulo */}
				<Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
					Actualmente no hay cupos disponibles en esta convocatoria. Estamos buscando un
					nuevo espacio para usted.
				</Typography>

				{/* Mensaje adicional */}
				<Typography variant="body2" sx={{ mb: 4, color: '#616161' }}>
					Por favor, regrese más tarde para verificar si hay disponibilidad o comuníquese
					con el CIIE para más información.
				</Typography>

				{/* Botón para regresar */}
				<Button
					variant="contained"
					color="warning"
					onClick={handleReintentar}
					sx={{
						mt: 2,
						px: 4,
						py: 1,
						textTransform: 'none',
						fontWeight: 'bold',
						transition: '0.3s',
						'&:hover': {
							backgroundColor: '#ef6c00',
							transform: 'scale(1.03)',
						},
					}}
				>
					Regresar al Inicio
				</Button>
			</Paper>
		</Box>
	);
};

export default Espera;
