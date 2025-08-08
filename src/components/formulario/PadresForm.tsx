import {
	TextField,
	Typography,
	RadioGroup,
	FormControlLabel,
	Radio,
	MenuItem,
} from '@mui/material';
import { EscolaridadPadres } from '../../interfaces/ficha/EscolaridadPadres';

interface Props {
	formData: any;
	errors: { [key: string]: string };
	handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	trabajaMadre: boolean;
	setTrabajaMadre: (value: boolean) => void;
	trabajaPadre: boolean;
	setTrabajaPadre: (value: boolean) => void;
	escolaridadesPadres: EscolaridadPadres[];
	getInputProps: (fieldName: string) => any;
}

const PadresForm = ({
	formData,
	errors,
	handleInputChange,
	trabajaMadre,
	setTrabajaMadre,
	trabajaPadre,
	setTrabajaPadre,
	escolaridadesPadres,
	getInputProps,
}: Props) => {
	return (
		<>
			<Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 'bold', color: '#0d47a1' }}>
				Datos de la Madre
			</Typography>

			<TextField
				fullWidth
				label="Nombre de la Madre"
				name="madreNombre"
				margin="normal"
				value={formData.madreNombre}
				onChange={handleInputChange}
				error={!!errors.madreNombre}
				helperText={errors.madreNombre}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('madreNombre')}
			/>

			<TextField
				fullWidth
				label="Celular de la Madre"
				name="madreCelular"
				margin="normal"
				value={formData.madreCelular}
				onChange={handleInputChange}
				error={!!errors.madreCelular}
				helperText={errors.madreCelular}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('madreCelular')}
			/>

			<TextField
				select
				fullWidth
				label="Escolaridad de la Madre"
				name="madreEscolaridad"
				margin="normal"
				value={formData.madreEscolaridad || ''}
				onChange={handleInputChange}
				error={!!errors.madreEscolaridad}
				helperText={errors.madreEscolaridad}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('madreEscolaridad')}
			>
				{escolaridadesPadres.map((item) => (
					<MenuItem key={item.id} value={item.id}>
						{item.descripcion}
					</MenuItem>
				))}
			</TextField>

			<TextField
				fullWidth
				label="Título de la Madre"
				name="madreTitulo"
				margin="normal"
				value={formData.madreTitulo}
				onChange={handleInputChange}
				error={!!errors.madreTitulo}
				helperText={errors.madreTitulo}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('madreTitulo')}
			/>

			<Typography variant="subtitle2" sx={{ mt: 2, fontWeight: 'medium' }}>
				¿Trabaja la Madre?
			</Typography>
			<RadioGroup
				row
				value={trabajaMadre ? 'Sí' : 'No'}
				onChange={(e) => setTrabajaMadre(e.target.value === 'Sí')}
			>
				<FormControlLabel value="Sí" control={<Radio />} label="Sí" />
				<FormControlLabel value="No" control={<Radio />} label="No" />
			</RadioGroup>

			{trabajaMadre && (
				<>
					<TextField
						fullWidth
						label="¿Dónde trabaja la Madre?"
						name="dondeTrabajaMadre"
						margin="normal"
						value={formData.dondeTrabajaMadre}
						onChange={handleInputChange}
						InputLabelProps={{ shrink: true }}
						InputProps={getInputProps('dondeTrabajaMadre')}
					/>
					<TextField
						fullWidth
						label="Dirección del Trabajo de la Madre"
						name="direccionTrabajoMadre"
						margin="normal"
						value={formData.direccionTrabajoMadre}
						onChange={handleInputChange}
						InputLabelProps={{ shrink: true }}
						InputProps={getInputProps('direccionTrabajoMadre')}
					/>
					<TextField
						fullWidth
						label="Teléfono del Trabajo de la Madre"
						name="telefonoTrabajoMadre"
						margin="normal"
						value={formData.telefonoTrabajoMadre}
						onChange={handleInputChange}
						InputLabelProps={{ shrink: true }}
						InputProps={getInputProps('telefonoTrabajoMadre')}
					/>
				</>
			)}

			<Typography variant="h6" sx={{ mt: 4, mb: 2, fontWeight: 'bold', color: '#0d47a1' }}>
				Datos del Padre
			</Typography>

			<TextField
				fullWidth
				label="Nombre del Padre"
				name="padreNombre"
				margin="normal"
				value={formData.padreNombre}
				onChange={handleInputChange}
				error={!!errors.padreNombre}
				helperText={errors.padreNombre}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('padreNombre')}
			/>

			<TextField
				fullWidth
				label="Celular del Padre"
				name="padreCelular"
				margin="normal"
				value={formData.padreCelular}
				onChange={handleInputChange}
				error={!!errors.padreCelular}
				helperText={errors.padreCelular}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('padreCelular')}
			/>

			<TextField
				select
				fullWidth
				label="Escolaridad del Padre"
				name="padreEscolaridad"
				margin="normal"
				value={formData.padreEscolaridad || ''}
				onChange={handleInputChange}
				error={!!errors.padreEscolaridad}
				helperText={errors.padreEscolaridad}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('padreEscolaridad')}
			>
				{escolaridadesPadres.map((item) => (
					<MenuItem key={item.id} value={item.id}>
						{item.descripcion}
					</MenuItem>
				))}
			</TextField>

			<TextField
				fullWidth
				label="Título del Padre"
				name="padreTitulo"
				margin="normal"
				value={formData.padreTitulo}
				onChange={handleInputChange}
				error={!!errors.padreTitulo}
				helperText={errors.padreTitulo}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('padreTitulo')}
			/>

			<Typography variant="subtitle2" sx={{ mt: 2, fontWeight: 'medium' }}>
				¿Trabaja el Padre?
			</Typography>
			<RadioGroup
				row
				value={trabajaPadre ? 'Sí' : 'No'}
				onChange={(e) => setTrabajaPadre(e.target.value === 'Sí')}
			>
				<FormControlLabel value="Sí" control={<Radio />} label="Sí" />
				<FormControlLabel value="No" control={<Radio />} label="No" />
			</RadioGroup>

			{trabajaPadre && (
				<>
					<TextField
						fullWidth
						label="¿Dónde trabaja el Padre?"
						name="dondeTrabajaPadre"
						margin="normal"
						value={formData.dondeTrabajaPadre}
						onChange={handleInputChange}
						InputLabelProps={{ shrink: true }}
						InputProps={getInputProps('dondeTrabajaPadre')}
					/>
					<TextField
						fullWidth
						label="Dirección del Trabajo del Padre"
						name="direccionTrabajoPadre"
						margin="normal"
						value={formData.direccionTrabajoPadre}
						onChange={handleInputChange}
						InputLabelProps={{ shrink: true }}
						InputProps={getInputProps('direccionTrabajoPadre')}
					/>
					<TextField
						fullWidth
						label="Teléfono del Trabajo del Padre"
						name="telefonoTrabajoPadre"
						margin="normal"
						value={formData.telefonoTrabajoPadre}
						onChange={handleInputChange}
						InputLabelProps={{ shrink: true }}
						InputProps={getInputProps('telefonoTrabajoPadre')}
					/>
				</>
			)}
		</>
	);
};

export default PadresForm;
