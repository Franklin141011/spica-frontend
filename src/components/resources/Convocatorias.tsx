import { useEffect } from 'react';
import GridSedes from '../custom/GridSedes';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import useConvocatoriaStore from '../../hooks/useConvocatoriaStore';
import Fade from '@mui/material/Fade'; // Para animar

/**
 * Página principal que muestra las convocatorias disponibles para inscripción.
 */
const Convocatorias = () => {
	const { startConvocatorias } = useConvocatoriaStore();

	useEffect(() => {
		startConvocatorias();
	}, []);

	return (
		<Box
			sx={{
				textAlign: 'center',
				py: 3,
				px: 2,
				background: 'linear-gradient(to bottom, #f0f4f8, #f9fafb)', // Gradiente más suave
			}}
		>
			{/* Animación de entrada para título y subtítulo */}
			<Fade in timeout={1000}>
				<Box>
					<Typography
						variant="h3" // Cambio de h4 → h3 para hacerlo más impactante
						gutterBottom
						sx={{
							fontWeight: 'bold',
							color: '#023E73',
							textTransform: 'uppercase',
							letterSpacing: 2,
							textShadow: '2px 2px 5px rgba(0,0,0,0.15)', // Sombra un poquito más suave
						}}
					>
						Bienvenido/a al CIIE
					</Typography>

					<Typography
						variant="subtitle1"
						sx={{
							color: 'text.secondary',
							mb: 2, // Compactar aún más
						}}
					>
						Seleccione la sede en la que desea inscribir a su hijo/a:
					</Typography>

					<Divider
						sx={{
							maxWidth: 300,
							mx: 'auto',
							mb: 3,
							boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)', // Sombra ligera en la línea
						}}
					/>
				</Box>
			</Fade>

			<GridSedes />
		</Box>
	);
};

export default Convocatorias;
