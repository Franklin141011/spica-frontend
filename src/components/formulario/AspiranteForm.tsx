import {
	TextField,
	Typography,
	FormControl,
	InputLabel,
	Select,
	MenuItem,
	RadioGroup,
	FormControlLabel,
	Radio,
	InputAdornment,
} from '@mui/material';
import { SelectChangeEvent } from '@mui/material';
import { ICursoConvocatoria } from '../../interfaces/resources/cursosConvocatoria';
import { Dispatch, SetStateAction, useEffect } from 'react';
import { CheckCircle, Error } from '@mui/icons-material';

interface Props {
	formData: any;
	errors: { [key: string]: string };
	handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	handleSelectChange: (e: SelectChangeEvent<string>) => void;
	handleDepartamentoChange: (e: SelectChangeEvent<string>) => void;
	paises: any[];
	departamentos: any[];
	municipios: any[];
	cursoSeleccionado: ICursoConvocatoria | null | undefined;
	setErrors: Dispatch<SetStateAction<{ [key: string]: string }>>;
	getInputProps: (fieldName: string) => any;
	identidadError: string;
}

const AspiranteForm = ({
	formData,
	errors,
	handleInputChange,
	handleSelectChange,
	handleDepartamentoChange,
	paises,
	departamentos,
	municipios,
	cursoSeleccionado,
	setErrors,
	getInputProps,
	identidadError,
}: Props) => {
	const esHonduras = formData.id_pais?.toString() === '102';

	// Actualizar el estado de errores cuando identidadError cambia
	useEffect(() => {
		if (identidadError) {
			setErrors((prevErrors) => ({
				...prevErrors,
				dniPasaporte: identidadError,
			}));
		} else {
			setErrors((prevErrors) => {
				const { dniPasaporte, ...rest } = prevErrors;
				return rest;
			});
		}
	}, [identidadError, setErrors]);

	const paisValido =
		paises
			.find((p: any) => p?.id?.toString().trim() === formData.id_pais?.toString().trim())
			?.id?.toString()
			.trim() || '';
	const departamentoValido = formData.departamento?.toString().trim() || '';
	const municipioValido = formData.municipio?.toString().trim() || '';

	return (
		<>
			<Typography variant="h6" sx={{ mt: 3, mb: 2, fontWeight: 'bold', color: '#0d47a1' }}>
				Datos del Aspirante
			</Typography>

			<FormControl fullWidth margin="normal">
				<InputLabel shrink>País de Nacimiento</InputLabel>
				<Select
					name="id_pais"
					value={paisValido}
					onChange={(e) => {
						handleSelectChange(e);
						const esHN = e.target.value === '102';

						handleSelectChange({
							...e,
							target: { ...e.target, name: 'departamento', value: esHN ? '' : '00 ' },
						} as any);

						handleSelectChange({
							...e,
							target: { ...e.target, name: 'municipio', value: esHN ? '' : '0   ' },
						} as any);
					}}
				>
					{paises.map((pais: any) => (
						<MenuItem key={pais.id} value={pais.id.toString().trim()}>
							{pais.descripcion}
						</MenuItem>
					))}
				</Select>
			</FormControl>

			<FormControl
				fullWidth
				margin="normal"
				disabled={!esHonduras}
				error={!!errors.departamento}
			>
				<InputLabel shrink>Departamento</InputLabel>
				<Select
					name="departamento"
					value={departamentoValido}
					onChange={handleDepartamentoChange}
				>
					{departamentos
						.filter((dep: any) => dep.descripcion?.toLowerCase() !== 'otro')
						.map((dep: any) => (
							<MenuItem key={dep.id} value={dep.id.toString().trim()}>
								{dep.descripcion}
							</MenuItem>
						))}
				</Select>
				{errors.departamento && (
					<Typography variant="caption" color="error" sx={{ ml: 1, mt: 0.5 }}>
						{errors.departamento}
					</Typography>
				)}
			</FormControl>

			<FormControl
				fullWidth
				margin="normal"
				disabled={!esHonduras || !formData.departamento}
				error={!!errors.municipio}
			>
				<InputLabel shrink>Municipio</InputLabel>
				<Select name="municipio" value={municipioValido} onChange={handleSelectChange}>
					{municipios
						.filter((mun: any) => mun.descripcion?.toLowerCase() !== 'otro')
						.map((mun: any) => (
							<MenuItem key={mun.id} value={mun.id.toString().trim()}>
								{mun.descripcion}
							</MenuItem>
						))}
				</Select>
				{errors.municipio && (
					<Typography variant="caption" color="error" sx={{ ml: 1, mt: 0.5 }}>
						{errors.municipio}
					</Typography>
				)}
			</FormControl>

			<TextField
				fullWidth
				label={
					esHonduras
						? 'Documento Nacional de Identidad (DNI)'
						: 'Documento de Identificación'
				}
				name="dniPasaporte"
				margin="normal"
				value={formData.dniPasaporte}
				onChange={handleInputChange}
				inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
				onKeyDown={(e) => {
					if (
						!/^[0-9]$/.test(e.key) &&
						e.key !== 'Backspace' &&
						e.key !== 'Tab' &&
						e.key !== 'ArrowLeft' &&
						e.key !== 'ArrowRight'
					) {
						e.preventDefault();
					}
				}}
				error={!!errors.dniPasaporte}
				helperText={errors.dniPasaporte}
				InputLabelProps={{ shrink: true }}
				InputProps={{
					...getInputProps('dniPasaporte'),
					endAdornment: (
						<InputAdornment position="end">
							{errors.dniPasaporte ? (
								<Error color="error" fontSize="small" />
							) : (
								<CheckCircle color="success" fontSize="small" />
							)}
						</InputAdornment>
					),
				}}
			/>

			<TextField
				fullWidth
				label="Nombres del Alumno"
				name="nombres"
				margin="normal"
				value={formData.nombres}
				onChange={handleInputChange}
				error={!!errors.nombres}
				helperText={errors.nombres}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('nombres')}
			/>

			<TextField
				fullWidth
				label="Apellidos del Alumno"
				name="apellidos"
				margin="normal"
				value={formData.apellidos}
				onChange={handleInputChange}
				error={!!errors.apellidos}
				helperText={errors.apellidos}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('apellidos')}
			/>

			<TextField
				fullWidth
				label="Grado al que Aspira"
				name="gradoAspira"
				margin="normal"
				variant="outlined"
				value={formData.gradoAspira}
				InputProps={{
					readOnly: true,
					style: {
						backgroundColor: '#e3f2fd',
						fontWeight: '600',
						color: '#0d47a1',
						borderRadius: 4,
						paddingLeft: 8,
					},
				}}
				InputLabelProps={{
					shrink: true,
					style: {
						color: '#0d47a1',
						fontWeight: 'bold',
					},
				}}
				sx={{
					'& .MuiOutlinedInput-root': {
						'& fieldset': {
							borderColor: '#64b5f6',
						},
						'&:hover fieldset': {
							borderColor: '#1976d2',
						},
					},
				}}
			/>

			<TextField
				fullWidth
				label="Fecha de Nacimiento"
				type="date"
				name="fechaNacimiento"
				margin="normal"
				value={formData.fechaNacimiento}
				onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
					handleInputChange(e);
					if (cursoSeleccionado) {
						const fechaMin = new Date(cursoSeleccionado.fecha_minima);
						const fechaMax = new Date(cursoSeleccionado.fecha_maxima);
						const fechaIngresada = new Date(e.target.value);
						if (fechaIngresada < fechaMin || fechaIngresada > fechaMax) {
							setErrors((prev) => ({
								...prev,
								fechaNacimiento: `Debe estar entre ${fechaMin.toLocaleDateString(
									'es-HN'
								)} y ${fechaMax.toLocaleDateString('es-HN')}`,
							}));
						} else {
							setErrors((prev) => {
								const { fechaNacimiento, ...rest } = prev;
								return rest;
							});
						}
					}
				}}
				error={!!errors.fechaNacimiento}
				helperText={
					errors.fechaNacimiento
						? errors.fechaNacimiento
						: cursoSeleccionado
						? `Fecha válida: entre ${new Date(
								cursoSeleccionado.fecha_minima
						  ).toLocaleDateString('es-HN')} y ${new Date(
								cursoSeleccionado.fecha_maxima
						  ).toLocaleDateString('es-HN')}`
						: ''
				}
				InputLabelProps={{ shrink: true }}
				inputProps={{
					min: cursoSeleccionado
						? cursoSeleccionado.fecha_minima.split('T')[0]
						: undefined,
					max: cursoSeleccionado
						? cursoSeleccionado.fecha_maxima.split('T')[0]
						: undefined,
				}}
				InputProps={getInputProps('fechaNacimiento')}
			/>

			<TextField
				fullWidth
				label="Dirección Actual"
				name="direccion"
				margin="normal"
				value={formData.direccion}
				onChange={handleInputChange}
				error={!!errors.direccion}
				helperText={errors.direccion}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('direccion')}
			/>

			<TextField
				fullWidth
				label="Instituto de Procedencia"
				name="institutoProcedencia"
				margin="normal"
				value={formData.institutoProcedencia}
				onChange={handleInputChange}
				error={!!errors.institutoProcedencia}
				helperText={errors.institutoProcedencia}
				InputLabelProps={{ shrink: true }}
				InputProps={getInputProps('institutoProcedencia')}
			/>

			<div data-name="genero">
				<Typography variant="h6" sx={{ mt: 2, fontWeight: 'bold' }}>
					Género
				</Typography>
				<RadioGroup
					row
					name="genero"
					value={formData.genero}
					onChange={(e) => handleInputChange(e)}
				>
					<FormControlLabel value="Masculino" control={<Radio />} label="Masculino" />
					<FormControlLabel value="Femenino" control={<Radio />} label="Femenino" />
				</RadioGroup>
				{errors.genero && (
					<Typography color="error" sx={{ fontSize: 13, mt: 1, ml: 1 }}>
						{errors.genero}
					</Typography>
				)}
			</div>
		</>
	);
};

export default AspiranteForm;
