import {
	Container,
	Box,
	FormControlLabel,
	Checkbox,
	Button,
	Paper,
	Typography,
	Link,
	Fade,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Props esperadas por el componente
interface Props {
	onAceptar: () => void; // Función que se ejecuta al aceptar los términos
}

// Componente de aceptación de términos y condiciones antes del registro
const Terminos = ({ onAceptar }: Props) => {
	const [acepto, setAcepto] = useState(false); // Estado para manejar si el usuario aceptó
	const navigate = useNavigate();

	// Alternar el estado del checkbox
	const handleCheckbox = () => setAcepto(!acepto);

	// Maneja el botón de aceptar si está marcado
	const handleAceptar = () => acepto && onAceptar();

	// Si no aceptó y presiona "Regresar", se vuelve a la página anterior
	const handleRegresar = () => !acepto && navigate(-1);

	return (
		<Container maxWidth="md" sx={{ mt: 6 }}>
			<Fade in timeout={500}>
				<Paper
					elevation={4}
					sx={{
						p: { xs: 3, md: 5 },
						borderRadius: 4,
						backgroundColor: '#f8fbff',
						boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
					}}
				>
					{/* Título principal */}
					<Typography
						variant="h5"
						fontWeight="bold"
						gutterBottom
						sx={{ color: '#023E73' }}
					>
						Objetivos del Proceso de Admisión:
					</Typography>

					{/* Lista de objetivos */}
					<Typography variant="body1" paragraph>
						1. Conocer el perfil de las y los aspirantes al CIIE. <br />
						2. Determinar la demanda a cada uno de los niveles y carreras que ofrece la
						institución. <br />
						3. Implementar un proceso de orientación pertinente para los aspirantes.{' '}
						<br />
						4. Asegurar la participación de los aspirantes en las pruebas de admisión.
					</Typography>

					{/* Requisitos antes de continuar */}
					<Typography variant="h6" fontWeight="bold" gutterBottom sx={{ mt: 3 }}>
						Para proceder al ingreso de datos en la Ficha de Inscripción, debe
						considerar lo siguiente:
					</Typography>

					{/* Enlaces informativos */}
					<Typography variant="body1" paragraph sx={{ mb: 2 }}>
						Conoce los requisitos a cumplir para participar en el Proceso de Admisión:{' '}
						<Link
							href="https://web.upnfm.edu.hn/ciie/index.php/matricula-2024/documentos-a-presentar"
							target="_blank"
							rel="noopener"
							underline="hover"
							color="primary"
						>
							Ver Requisitos
						</Link>
						<br />
						Conoce el manual de recomendaciones a seguir:{' '}
						<Link href="#" color="primary" underline="hover">
							Ver Manual
						</Link>
						<br />
						Conoce los costos:{' '}
						<Link
							href="https://web.upnfm.edu.hn/ciie/index.php/matricula-2024/pago-de-matricula"
							target="_blank"
							rel="noopener"
							underline="hover"
							color="primary"
						>
							Ver Información
						</Link>
						<br />
						Consultas:{' '}
						<Link href="mailto:ciieupnfm@upnfm.edu.hn" color="primary">
							ciieupnfm@upnfm.edu.hn
						</Link>
					</Typography>

					{/* Checkbox de aceptación de términos */}
					<Box mt={3}>
						<FormControlLabel
							control={<Checkbox checked={acepto} onChange={handleCheckbox} />}
							label={
								<Typography variant="body2">
									<strong>
										Acepto que he leído todas las consideraciones anteriores,
										conozco las indicaciones presentadas en esta página y me
										hago responsable por la información que proporcione.
									</strong>
								</Typography>
							}
						/>
					</Box>

					{/* Botones de acción */}
					<Box
						mt={4}
						display="flex"
						justifyContent="space-between"
						flexWrap="wrap"
						gap={2}
					>
						{/* Botón de regresar (solo si no ha aceptado) */}
						<Button
							variant="outlined"
							color="secondary"
							startIcon={<ArrowBackIcon />}
							onClick={handleRegresar}
							disabled={acepto}
						>
							Regresar
						</Button>

						{/* Botón para registrar usuario (activo solo si aceptó) */}
						<Button
							variant="contained"
							color="primary"
							onClick={handleAceptar}
							disabled={!acepto}
							startIcon={<CheckCircleIcon />}
							sx={{
								boxShadow: acepto ? '0px 4px 10px rgba(0,0,0,0.2)' : 'none',
								transform: acepto ? 'scale(1.05)' : 'scale(1)',
								transition: 'all 0.3s ease',
							}}
						>
							Registrar Usuario
						</Button>
					</Box>
				</Paper>
			</Fade>
		</Container>
	);
};

export default Terminos;
