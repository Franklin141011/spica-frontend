import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
	AppBar,
	Toolbar,
	Typography,
	Button,
	Box,
	ThemeProvider,
	Snackbar,
	Alert,
	useMediaQuery,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import LogoutIcon from '@mui/icons-material/ExitToApp';
import theme from '../styles/theme';
import { AppDispatch, RootState } from '../app/store';
import { logout } from '../slices/authSlice';
import { resetInscripcionState } from '../utils/resetState';
import { setResourceActive } from '../slices/dashboardSlice';
import ConfirmDialog from './ConfirmDialog';
import { reset } from '../slices/cursosSlice';

// Props esperadas para el componente Navbar
interface NavbarProps {
	isFormDirty: boolean; // Indica si el formulario tiene cambios sin guardar
}

// Componente de barra de navegación
const Navbar: React.FC<NavbarProps> = ({ isFormDirty }) => {
	const navigate = useNavigate(); // Hook para navegación
	const dispatch: AppDispatch = useDispatch(); // Hook para despachar acciones de Redux
	const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated); // Verifica si el usuario está autenticado
	const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // Verifica si la pantalla es móvil

	// Estados locales para manejar la lógica del componente
	const [openDialog, setOpenDialog] = useState(false); // Controla la apertura del diálogo de confirmación
	const [targetRoute, setTargetRoute] = useState<'home' | 'logo' | null>(null); // Ruta objetivo para navegación
	const [showSnackbar, setShowSnackbar] = useState(false); // Controla la visibilidad del Snackbar

	// Maneja la confirmación de navegación
	const handleConfirm = () => {
		if (targetRoute === 'home' || targetRoute === 'logo') {
			if (isAuthenticated) dispatch(logout()); // Cierra sesión si el usuario está autenticado
			dispatch(resetInscripcionState()); // Resetea el estado de inscripción
			dispatch(setResourceActive('convocatorias')); // Establece el recurso activo en el dashboard
			dispatch(reset()); // Resetea el estado de cursos
			navigate('/'); // Navega a la página principal
		}
		setOpenDialog(false); // Cierra el diálogo
		setTargetRoute(null); // Resetea la ruta objetivo
		setShowSnackbar(true); // Muestra el Snackbar
	};

	// Maneja la cancelación de navegación
	const handleCancel = () => {
		setOpenDialog(false); // Cierra el diálogo
		setTargetRoute(null); // Resetea la ruta objetivo
	};

	// Maneja la navegación principal
	const handleNavigation = (route: 'home' | 'logo') => {
		if (isFormDirty) {
			setTargetRoute(route); // Establece la ruta objetivo
			setOpenDialog(true); // Abre el diálogo de confirmación
		} else {
			if (route === 'home' || route === 'logo') {
				if (isAuthenticated) dispatch(logout()); // Cierra sesión si el usuario está autenticado
				dispatch(resetInscripcionState()); // Resetea el estado de inscripción
				dispatch(setResourceActive('convocatorias')); // Establece el recurso activo en el dashboard
				dispatch(reset()); // Resetea el estado de cursos
				navigate('/');
			}
		}
	};

	// Maneja el cierre de sesión
	const handleLogout = () => {
		dispatch(logout()); // Despacha la acción de cierre de sesión
	};

	return (
		<ThemeProvider theme={theme}>
			<AppBar
				position="static"
				sx={{
					background: 'linear-gradient(90deg, #ffffff 0%, #f0f4f8 100%)',
					boxShadow: '0px 4px 10px rgba(0,0,0,0.05)',
					borderBottom: '1px solid #E0E0E0',
				}}
			>
				<Toolbar
					sx={{
						display: 'flex',
						flexDirection: isMobile ? 'column' : 'row',
						justifyContent: isMobile ? 'center' : 'space-between',
						alignItems: 'center',
						px: 4,
						py: isMobile ? 2 : 0,
						minHeight: isMobile ? 120 : 80,
						textAlign: 'center',
					}}
				>
					{/* Centro: logo + texto */}
					<Box
						display="flex"
						alignItems="center"
						justifyContent="center"
						gap={2}
						sx={{
							cursor: 'pointer',
							flexDirection: isMobile ? 'column' : 'row', // Dirección de flexión según el tamaño de pantalla
						}}
					>
						<Box
							component="img"
							src="/logo.png"
							alt="CIIE Logo"
							onClick={() => handleNavigation('logo')}
							sx={{
								height: 55,
								borderRadius: 2,
								border: '1px solid #ddd',
								backgroundColor: '#fff',
								boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
							}}
						/>

						<Box
							sx={{
								px: 3,
								py: 1,
								backgroundColor: '#E3F2FD',
								borderRadius: '8px',
								boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
							}}
						>
							<Typography
								variant="h6"
								sx={{
									color: '#2E3A59', // Color del texto
									fontWeight: 'bold',
									fontFamily: 'Roboto, sans-serif',
									letterSpacing: '1px',
								}}
							>
								Inscripciones
							</Typography>
						</Box>
					</Box>

					{/* Botones a la derecha o abajo */}
					<Box
						mt={isMobile ? 2 : 0} // Margen superior según el tamaño de pantalla
						display="flex"
						flexDirection={isMobile ? 'column' : 'row'} // Dirección de flexión según el tamaño de pantalla
						alignItems="center"
						justifyContent="center"
						gap={2}
					>
						<Button
							onClick={() => handleNavigation('home')}
							startIcon={<HomeIcon />}
							sx={{
								px: 3,
								py: 1.5,
								fontSize: '1rem',
								color: '#333',
								textTransform: 'none',
								fontWeight: 600,
								borderRadius: 3,
								transition: 'all 0.3s ease-in-out',
								'&:hover': {
									backgroundColor: '#E3F2FD',
								},
							}}
						>
							Inicio
						</Button>

						{isAuthenticated && (
							<Button
								onClick={handleLogout}
								startIcon={<LogoutIcon />}
								sx={{
									px: 3,
									py: 1.5,
									fontSize: '1rem',
									backgroundColor: '#EF5350',
									color: '#fff',
									fontWeight: 600,
									textTransform: 'none',
									borderRadius: 3,
									boxShadow: '0px 2px 6px rgba(0,0,0,0.1)',
									transition: 'all 0.3s ease-in-out',
									'&:hover': {
										backgroundColor: '#D32F2F',
									},
								}}
							>
								Cerrar Sesión
							</Button>
						)}
					</Box>
				</Toolbar>
			</AppBar>

			{/* Diálogo de confirmación */}
			<ConfirmDialog
				open={openDialog} // Estado que controla la apertura del diálogo
				message="Hay datos sin guardar. ¿Seguro que deseas salir?" // Mensaje del diálogo
				onClose={handleCancel} // Manejador al cerrar el diálogo
				onConfirm={handleConfirm} // Manejador al confirmar el diálogo
			/>

			{/* Snackbar para notificaciones */}
			<Snackbar
				open={showSnackbar} // Estado que controla la visibilidad del Snackbar
				autoHideDuration={4000} // Duración de la notificación
				onClose={() => setShowSnackbar(false)} // Manejador al cerrar el Snackbar
				anchorOrigin={{ vertical: 'top', horizontal: 'center' }} // Posición del Snackbar
			>
				<Alert severity="info" onClose={() => setShowSnackbar(false)}>
					Salida confirmada. Cambios descartados.
				</Alert>
			</Snackbar>
		</ThemeProvider>
	);
};

export default Navbar;
