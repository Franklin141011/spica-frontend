import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import Card from '@mui/material/Card';
import Fade from '@mui/material/Fade';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';
import EventBusyIcon from '@mui/icons-material/EventBusy'; // Ícono de calendario

import useConvocatoriaStore from '../../hooks/useConvocatoriaStore';
import GridSedeItem from './GridSedeItem';

const GridSedes = () => {
	const { convocatorias, isLoading, error } = useConvocatoriaStore();

	const noHayActivas = convocatorias.length > 0 && convocatorias.every((c) => !c.activo);

	const renderSkeletons = () => {
		return Array.from({ length: 3 }).map((_, index) => (
			<Grid
				item
				xs={12}
				sm={6}
				md={4}
				lg={3}
				key={index}
				sx={{ display: 'flex', justifyContent: 'center' }}
			>
				<Card
					sx={{
						borderRadius: 4,
						boxShadow: 3,
						width: '100%',
						maxWidth: 400,
					}}
				>
					<Skeleton variant="rectangular" height={360} animation="wave" />
					<Skeleton variant="text" height={60} animation="wave" />
				</Card>
			</Grid>
		));
	};

	return (
		<Box
			sx={{
				width: '100%',
				maxWidth: '1400px', // Limitar ancho máximo
				px: { xs: 2, sm: 3 },
				mt: 4,
				mx: 'auto', // Centrar el contenedor
			}}
		>
			<Grid container spacing={4} justifyContent="center" alignItems="center">
				{/* Cargando... */}
				{isLoading && renderSkeletons()}

				{/* Error */}
				{!isLoading && error && (
					<Grid item xs={12}>
						<Alert
							severity="error"
							variant="outlined"
							sx={{
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								textAlign: 'center',
								border: '3px solid #d32f2f',
								backgroundColor: '#ffebee',
								color: '#b71c1c',
								fontWeight: 'bold',
								fontSize: '1.2rem',
								borderRadius: 3,
								py: 3,
								px: 4,
								boxShadow: '0px 4px 20px rgba(211, 47, 47, 0.2)',
								width: '100%',
								maxWidth: 700,
								margin: '0 auto',
							}}
						>
							❗ Error al cargar las convocatorias: {error}
						</Alert>
					</Grid>
				)}

				{/* No hay convocatorias activas */}
				{!isLoading && !error && (convocatorias.length === 0 || noHayActivas) && (
					<Grid item xs={12} display="flex" justifyContent="center">
						<Card
							sx={{
								maxWidth: 600,
								borderRadius: 4,
								border: '2px solid #1976d2',
								backgroundColor: '#e3f2fd',
								color: '#0d47a1',
								px: 4,
								py: 5,
								boxShadow: '0 6px 20px rgba(25, 118, 210, 0.3)',
								textAlign: 'center',
							}}
						>
							<Box display="flex" flexDirection="column" alignItems="center">
								<EventBusyIcon sx={{ fontSize: 60, mb: 2 }} />
								<Typography variant="h5" fontWeight="bold">
									Actualmente no hay convocatorias activas
								</Typography>
								<Typography variant="body1" mt={1}>
									Por favor, vuelva más tarde o consulte con el centro educativo.
								</Typography>
							</Box>
						</Card>
					</Grid>
				)}

				{/* Mostrar convocatorias activas */}
				{!isLoading &&
					!error &&
					convocatorias
						.filter((c) => c.activo)
						.sort((a, b) => a.sede.etiqueta.localeCompare(b.sede.etiqueta)) // Orden alfabético
						.map((convocatoria, index) => (
							<Fade in timeout={600 + index * 150} key={convocatoria.id}>
								<Grid
									item
									xs={12}
									sm={6}
									md={4}
									lg={3}
									sx={{ display: 'flex', justifyContent: 'center' }}
								>
									<GridSedeItem convocatoria={convocatoria} />
								</Grid>
							</Fade>
						))}
			</Grid>
		</Box>
	);
};

export default GridSedes;
