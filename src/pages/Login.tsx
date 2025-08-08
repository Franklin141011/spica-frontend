import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../app/store';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../hooks/useAuthStore';
import useFichaStore from '../hooks/useFichaStore';

import {
	Container,
	TextField,
	Button,
	Checkbox,
	FormControlLabel,
	Typography,
	Paper,
	Alert,
	InputAdornment,
	IconButton,
	Grid,
	Box,
} from '@mui/material';
import { Visibility, VisibilityOff, ArrowBack } from '@mui/icons-material';

export const LoginPage = () => {
	const dispatch = useDispatch<AppDispatch>();
	const navigate = useNavigate();

	// Redux: Obtener curso seleccionado desde el store
	const cursoSeleccionado = useSelector((state: RootState) => state.cursos.cursoSeleccionado);

	const [id, setId] = useState('');
	const [password, setPassword] = useState('');
	const [remember, setRemember] = useState(false);
	const [error, setError] = useState('');
	const [showPassword, setShowPassword] = useState(false);

	const { startLogin } = useAuthStore();
	const { getFichaByIdentidad } = useFichaStore();

	const handleLogin = async () => {
		setError('');

		if (!id || !password) {
			setError('Por favor ingrese su ID y contraseña.');
			return;
		}

		// Validar curso seleccionado
		if (!cursoSeleccionado) {
			setError('Debe seleccionar una sede y un curso antes de iniciar sesión.');
			return;
		}

		const convocatoriaId = parseInt(cursoSeleccionado.convocatoria_id.toString());

		if (!convocatoriaId || isNaN(convocatoriaId)) {
			setError('La convocatoria del curso seleccionado no es válida.');
			return;
		}

		try {
			const resultado = await dispatch(startLogin(id, password, convocatoriaId));
			if (resultado) {
				await getFichaByIdentidad(id, convocatoriaId);
				navigate('/descargar-ficha');
			} else {
				setError('Hubo un error con el inicio de sesión.');
			}
		} catch (err: any) {
			const errorMessage =
				typeof err === 'string'
					? err
					: err?.message || 'Error desconocido al iniciar sesión.';
			setError(errorMessage);
		}
	};

	return (
		<Container
			maxWidth="xs"
			sx={{
				minHeight: '100vh',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				background: 'linear-gradient(to right, #e0f7fa, #e3f2fd)',
			}}
		>
			<Paper
				elevation={10}
				sx={{
					padding: 4,
					borderRadius: 4,
					width: '100%',
					maxWidth: 400,
					boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
					textAlign: 'center',
				}}
			>
				<Box sx={{ mb: 2 }}>
					<img src="/logo.png" alt="logo" style={{ width: 80, height: 'auto' }} />
				</Box>

				<Typography
					variant="h4"
					gutterBottom
					sx={{
						fontWeight: 'bold',
						color: '#023E73',
						fontFamily: 'Oswald, sans-serif',
						letterSpacing: 1,
						textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
					}}
				>
					Iniciar Sesión
				</Typography>

				{error && (
					<Alert severity="error" sx={{ mb: 2 }}>
						{error}
					</Alert>
				)}

				<TextField
					fullWidth
					label="ID"
					variant="outlined"
					margin="normal"
					value={id}
					onChange={(e) => setId(e.target.value)}
				/>

				<TextField
					fullWidth
					label="Contraseña"
					type={showPassword ? 'text' : 'password'}
					variant="outlined"
					margin="normal"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					InputProps={{
						endAdornment: (
							<InputAdornment position="end">
								<IconButton
									onClick={() => setShowPassword(!showPassword)}
									edge="end"
								>
									{showPassword ? <VisibilityOff /> : <Visibility />}
								</IconButton>
							</InputAdornment>
						),
					}}
				/>

				<FormControlLabel
					control={
						<Checkbox
							checked={remember}
							onChange={(e) => setRemember(e.target.checked)}
						/>
					}
					label="Recordarme"
					sx={{ mt: 1 }}
				/>

				<Grid container spacing={2} sx={{ mt: 3 }}>
					<Grid item xs={6}>
						<Button
							variant="contained"
							fullWidth
							onClick={handleLogin}
							sx={{
								backgroundColor: '#023E73',
								'&:hover': {
									backgroundColor: '#01539d',
								},
							}}
						>
							Iniciar Sesión
						</Button>
					</Grid>
					<Grid item xs={6}>
						<Button
							variant="outlined"
							fullWidth
							startIcon={<ArrowBack />}
							onClick={() => navigate('/')}
							sx={{
								color: '#9C27B0',
								borderColor: '#9C27B0',
								'&:hover': {
									backgroundColor: '#f3e5f5',
									borderColor: '#7B1FA2',
								},
							}}
						>
							Regresar
						</Button>
					</Grid>
				</Grid>
			</Paper>
		</Container>
	);
};
