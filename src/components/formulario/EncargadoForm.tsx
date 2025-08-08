import { TextField, Typography } from '@mui/material';

// Props esperadas para este subcomponente
interface Props {
	formData: any; // Objeto que contiene los valores del formulario principal
	errors: { [key: string]: string }; // Errores de validación por campo
	handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void; // Función para actualizar el estado del formulario
	getInputProps: (fieldName: string) => any; // 👈 Nuevo prop para mostrar íconos de validación
}

// Subcomponente que renderiza los campos del encargado o responsable
const EncargadoForm = ({ formData, errors, handleInputChange, getInputProps }: Props) => {
	const camposEncargado = [
		{
			name: 'encargadoNombre',
			label: 'Nombre del Encargado',
			restrict: 'letras',
		},
		{
			name: 'encargadoDireccion',
			label: 'Dirección del Encargado',
		},
		{
			name: 'encargadoCelular',
			label: 'Celular del Encargado',
			restrict: 'numeros',
		},
		{
			name: 'encargadoCorreo',
			label: 'Correo del Encargado',
		},
	];

	return (
		<>
			<Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 'bold', color: '#0d47a1' }}>
				Datos del Responsable
			</Typography>

			{camposEncargado.map(({ name, label, restrict }) => (
				<TextField
					key={name}
					fullWidth
					label={label}
					name={name}
					margin="normal"
					value={formData[name]}
					onChange={handleInputChange}
					onKeyDown={(e) => {
						if (
							restrict === 'letras' &&
							!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]$/.test(e.key) &&
							!['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight'].includes(e.key)
						) {
							e.preventDefault();
						}
						if (
							restrict === 'numeros' &&
							!/^[0-9]$/.test(e.key) &&
							!['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight'].includes(e.key)
						) {
							e.preventDefault();
						}
					}}
					error={!!errors[name]}
					helperText={errors[name]}
					InputLabelProps={{ shrink: true }}
					InputProps={getInputProps(name)}
				/>
			))}
		</>
	);
};

export default EncargadoForm;
