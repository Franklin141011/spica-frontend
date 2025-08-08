import { TextField, Typography, InputAdornment, IconButton } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

// Props esperadas para el componente
interface Props {
	formData: any; // Estado general del formulario
	errors: { [key: string]: string }; // Errores de validación
	handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void; // Maneja cambios en los campos
	showPassword: boolean; // Estado de visibilidad del campo "clave"
	togglePasswordVisibility: () => void; // Función para alternar visibilidad de "clave"
	showConfirmPassword: boolean; // Estado de visibilidad del campo "confirmar clave"
	toggleConfirmPasswordVisibility: () => void; // Función para alternar visibilidad de "confirmar clave"
}

// Componente que representa el bloque de clave y confirmación de clave en el formulario
const ClaveForm = ({
	formData,
	errors,
	handleInputChange,
	showPassword,
	togglePasswordVisibility,
	showConfirmPassword,
	toggleConfirmPasswordVisibility,
}: Props) => {
	return (
		<>
			{/* Título de sección */}
			<Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 'bold', color: '#0d47a1' }}>
				Clave de Acceso
			</Typography>

			{/* Campo de Clave */}
			<TextField
				fullWidth
				label="Clave"
				type={showPassword ? 'text' : 'password'} // Muestra como texto si showPassword es true
				name="clave"
				margin="normal"
				value={formData.clave}
				onChange={handleInputChange}
				error={!!errors.clave}
				helperText={errors.clave}
				InputLabelProps={{ shrink: true }}
				InputProps={{
					endAdornment: (
						<InputAdornment position="end">
							<IconButton onClick={togglePasswordVisibility} edge="end">
								{showPassword ? <VisibilityOff /> : <Visibility />}
							</IconButton>
						</InputAdornment>
					),
				}}
			/>

			{/* Campo de Confirmación de Clave */}
			<TextField
				fullWidth
				label="Confirmar Clave"
				type={showConfirmPassword ? 'text' : 'password'} // Muestra como texto si showConfirmPassword es true
				name="confirmarClave"
				margin="normal"
				value={formData.confirmarClave}
				onChange={handleInputChange}
				error={!!errors.confirmarClave}
				helperText={errors.confirmarClave}
				InputLabelProps={{ shrink: true }}
				InputProps={{
					endAdornment: (
						<InputAdornment position="end">
							<IconButton onClick={toggleConfirmPasswordVisibility} edge="end">
								{showConfirmPassword ? <VisibilityOff /> : <Visibility />}
							</IconButton>
						</InputAdornment>
					),
				}}
			/>
		</>
	);
};

export default ClaveForm;
