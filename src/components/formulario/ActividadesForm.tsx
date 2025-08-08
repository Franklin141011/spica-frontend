import { TextField, Typography, RadioGroup, FormControlLabel, Radio } from '@mui/material';

// Props esperadas del componente
interface Props {
	formData: any; // Datos generales del formulario
	handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void; // Manejador de cambio para campos
	arte: string; // Estado actual del valor "¿Practica arte?"
	setArte: (value: string) => void; // Función para cambiar el valor de arte
	deporte: string; // Estado actual del valor "¿Practica deporte?"
	setDeporte: (value: string) => void; // Función para cambiar el valor de deporte
}

// Componente que agrupa los campos relacionados a actividades deportivas y artísticas
const ActividadesForm = ({
	formData,
	handleInputChange,
	arte,
	setArte,
	deporte,
	setDeporte,
}: Props) => {
	return (
		<>
			{/* Título principal de la sección */}
			<Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 'bold', color: '#0d47a1' }}>
				Actividades: Deportes y Artes
			</Typography>

			{/* Sección de deportes */}
			<Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'medium' }}>
				¿Practica algún deporte?
			</Typography>
			<RadioGroup row value={deporte} onChange={(e) => setDeporte(e.target.value)}>
				<FormControlLabel value="Sí" control={<Radio />} label="Sí" />
				<FormControlLabel value="No" control={<Radio />} label="No" />
			</RadioGroup>

			{/* Si respondió "Sí", mostrar campos adicionales */}
			{deporte === 'Sí' && (
				<>
					<TextField
						fullWidth
						label="Deporte que Practica"
						name="deporte"
						margin="normal"
						value={formData.deporte}
						onChange={handleInputChange}
						InputLabelProps={{ shrink: true }}
					/>

					<TextField
						fullWidth
						label="Institución o Grupo donde lo Practica"
						name="institucionPracticaDeporte"
						margin="normal"
						value={formData.institucionPracticaDeporte}
						onChange={handleInputChange}
						InputLabelProps={{ shrink: true }}
					/>

					<Typography variant="subtitle2" sx={{ mt: 2 }}>
						Tipo de Institución
					</Typography>
					<RadioGroup
						row
						name="institucionDeporteTipo"
						value={formData.institucionDeporteTipo}
						onChange={handleInputChange}
					>
						<FormControlLabel value="Pública" control={<Radio />} label="Pública" />
						<FormControlLabel value="Privada" control={<Radio />} label="Privada" />
					</RadioGroup>

					<TextField
						fullWidth
						label="Deporte que le gustaría practicar en el CIIE"
						name="deporteCiie"
						margin="normal"
						value={formData.deporteCiie}
						onChange={handleInputChange}
						InputLabelProps={{ shrink: true }}
					/>
				</>
			)}

			{/* Sección de artes */}
			<Typography variant="subtitle2" sx={{ mt: 3, mb: 1, fontWeight: 'medium' }}>
				¿Practica algún tipo de arte?
			</Typography>
			<RadioGroup row value={arte} onChange={(e) => setArte(e.target.value)}>
				<FormControlLabel value="Sí" control={<Radio />} label="Sí" />
				<FormControlLabel value="No" control={<Radio />} label="No" />
			</RadioGroup>

			{/* Si respondió "Sí", mostrar campos adicionales */}
			{arte === 'Sí' && (
				<>
					<TextField
						fullWidth
						label="Arte que Practica"
						name="arte"
						margin="normal"
						value={formData.arte}
						onChange={handleInputChange}
						InputLabelProps={{ shrink: true }}
					/>

					<TextField
						fullWidth
						label="Arte que le gustaría practicar en el CIIE"
						name="arteCiie"
						margin="normal"
						value={formData.arteCiie}
						onChange={handleInputChange}
						InputLabelProps={{ shrink: true }}
					/>
				</>
			)}
		</>
	);
};

export default ActividadesForm;
