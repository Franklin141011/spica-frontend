import React from 'react';
import { Box, Paper, Typography, Button } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { keyframes } from '@emotion/react';

// Props esperadas por el componente
interface Props {
	onVolver: () => void; // Función para volver al formulario
	errorMessage?: string; // Mensaje de error personalizado (opcional)
}

// Animación para el ícono de error (temblor)
const shake = keyframes`
  0% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-5px); }
  100% { transform: translateX(0); }
`;

// Componente principal para mostrar mensaje de error al guardar
const ErrorAlGuardar = ({ onVolver, errorMessage }: Props) => {
	// Mensaje por defecto
	let mensaje = 'Ocurrió un problema al guardar tu inscripción. Por favor, intenta de nuevo.';

	// Si el mensaje recibido es JSON, se intenta extraer el mensaje
	try {
		const parsed = JSON.parse(errorMessage || '');
		if (parsed?.message) mensaje = parsed.message;
	} catch {
		// Si no es JSON válido, se usa el texto tal como viene
		if (errorMessage) mensaje = errorMessage;
	}

	return (
		<Box
			sx={{
				background: 'linear-gradient(to right, #fbe9e7, #ffcdd2)', // Fondo degradado en tonos rojos
				minHeight: '100vh',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				padding: 2,
			}}
		>
			<Paper
				elevation={6}
				sx={{
					padding: 5,
					borderRadius: 4,
					maxWidth: 500,
					textAlign: 'center',
					boxShadow: '0px 8px 20px rgba(0,0,0,0.1)',
				}}
			>
				{/* Ícono de error con animación */}
				<ErrorOutlineIcon
					sx={{
						fontSize: 80,
						color: '#d32f2f',
						mb: 2,
						animation: `${shake} 0.5s ease-in-out`,
					}}
				/>

				{/* Título del error */}
				<Typography variant="h4" fontWeight="bold" color="error.main" gutterBottom>
					¡Ups! Algo salió mal
				</Typography>

				{/* Mensaje de error dinámico */}
				<Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
					{mensaje}
				</Typography>

				{/* Botón para volver al formulario */}
				<Button
					variant="contained"
					color="error"
					onClick={onVolver}
					sx={{
						textTransform: 'none',
						paddingX: 4,
						fontWeight: 'bold',
						transition: 'all 0.3s ease',
						'&:hover': {
							boxShadow: '0 4px 12px rgba(211, 47, 47, 0.3)',
						},
					}}
				>
					Volver al Formulario
				</Button>
			</Paper>
		</Box>
	);
};

export default ErrorAlGuardar;
