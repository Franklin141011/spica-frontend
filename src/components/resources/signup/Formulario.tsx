import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { useAppDispatch } from '../../../app/store';
import { useAppSelector } from '../../../app/hooks';
import { Container, Typography, Paper, Alert, InputAdornment } from '@mui/material';
import { CheckCircle, Error } from '@mui/icons-material';
import Navbar from '../../../components/Navbar';

// Importación de los componentes del formulario
import {
	AspiranteForm,
	PadresForm,
	EncargadoForm,
	ActividadesForm,
	ClaveForm,
} from '../../formulario';

import { useValidateIdentidad } from '../../../hooks/useValidateIdentidad';
import BotonesInscripcion from '../../formulario/BotonesIncripcion';
import useCursosStore from '../../../hooks/useCursosStore';
import useFichaStore from '../../../hooks/useFichaStore';
import useConvocatoriaStore from '../../../hooks/useConvocatoriaStore';
import { FormData } from '../../../interfaces/ficha/Ficha';
import { setPaso, setMensajeError } from '../../../slices/signupSlice';
import { setDatosAspirante } from '../../../slices/authSlice';
import { clearFicha } from '../../../slices/fichaSlice';
import { formatearFichaDesdeBackend } from '../../../helpers/formatearFIchaDesdeBackend';

// Props esperadas para el componente
interface Props {
	onSuccess?: (datos: { nombre: string; id: string; clave: string; inscrito: boolean }) => void;
}

// Expresiones regulares para validación
const SOLO_NUMEROS = /^[0-9]+$/;
const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialFormData: FormData = {
	dniPasaporte: '',
	nombres: '',
	apellidos: '',
	gradoAspira: '',
	genero: '',
	fechaNacimiento: '',
	departamento: '',
	municipio: '',
	direccion: '',
	institutoProcedencia: '',
	madreNombre: '',
	madreCelular: '',
	madreEscolaridad: '',
	madreTitulo: '',
	trabajaMadre: false,
	dondeTrabajaMadre: '',
	direccionTrabajoMadre: '',
	telefonoTrabajoMadre: '',
	padreNombre: '',
	padreCelular: '',
	padreEscolaridad: '',
	padreTitulo: '',
	trabajaPadre: false,
	dondeTrabajaPadre: '',
	direccionTrabajoPadre: '',
	telefonoTrabajoPadre: '',
	encargadoNombre: '',
	encargadoDireccion: '',
	encargadoCelular: '',
	encargadoCorreo: '',
	arte: '',
	arteCiie: '',
	institucionArte: '',
	deporte: '',
	deporteCiie: '',
	institucionDeporteTipo: '',
	institucionPracticaDeporte: '',
	id_pais: '102',
	idConvocatoria: 0,
	idSede: '',
	clave: '',
	confirmarClave: '',
	curso_id: '',
};

// Componente principal del formulario de inscripción
const Formulario = ({ onSuccess }: Props) => {
	const dispatch = useAppDispatch();

	// Hooks personalizados para obtener datos
	const { cursoSeleccionado } = useCursosStore();
	const { isAuthenticated } = useAppSelector((state) => state.auth);
	const { ficha } = useFichaStore();
	const {
		paises,
		departamentos,
		municipios,
		escolaridadesPadres,
		startGetPaises,
		startGetDepartamentos,
		startGetMunicipios,
		startGetEscolaridadPadres,
		enviarFicha,
		actualizarFicha,
		getFichaByIdentidad,
	} = useFichaStore();
	const { convocatoriaSeleccionada } = useConvocatoriaStore();

	// Estados del formulario
	const [formData, setFormData] = useState<FormData>(initialFormData);
	const [errors, setErrors] = useState<{ [key: string]: string }>({});
	const [showGlobalError, setShowGlobalError] = useState(false);
	const [deporte, setDeporte] = useState('No');
	const [arte, setArte] = useState('No');
	const [trabajaMadre, setTrabajaMadre] = useState(false);
	const [trabajaPadre, setTrabajaPadre] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [isFormDirty, setIsFormDirty] = useState(false);
	const [esReinscripcion, setEsReinscripcion] = useState(false);

	// Usar el hook de validación de identidad
	const {
		error: identidadError,
		isLoading,
		isExisting,
	} = useValidateIdentidad(
		formData.dniPasaporte,
		formData.idConvocatoria,
		cursoSeleccionado?.curso?.id || ''
	);
	// Efecto para ocultar el mensaje de error global si no hay errores
	useEffect(() => {
		if (Object.keys(errors).length === 0) {
			setShowGlobalError(false);
		}
	}, [errors]);

	// Efecto para actualizar el formulario cuando cambia la convocatoria seleccionada
	useEffect(() => {
		if (convocatoriaSeleccionada?.id && convocatoriaSeleccionada?.sede?.id) {
			setFormData((prev) => ({
				...prev,
				idConvocatoria: parseInt(convocatoriaSeleccionada.id),
				idSede: convocatoriaSeleccionada.sede.id,
			}));
		}
	}, [convocatoriaSeleccionada]);

	// Efecto para cargar países y escolaridades al montar el componente
	useEffect(() => {
		startGetPaises();
		startGetEscolaridadPadres();

		if (formData.id_pais === '102') {
			startGetDepartamentos();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [formData.id_pais]);

	// Efecto para cargar departamentos si el usuario está autenticado y el país es Honduras
	useEffect(() => {
		if (isAuthenticated && ficha?.id_pais?.toString() === '102' && departamentos.length === 0) {
			startGetDepartamentos();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isAuthenticated, ficha?.id_pais, departamentos.length]);

	// Efecto para cargar municipios si el usuario está autenticado y hay un departamento seleccionado
	useEffect(() => {
		if (isAuthenticated && ficha?.departamento_id && municipios.length === 0) {
			startGetMunicipios(ficha.departamento_id.toString().trim());
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isAuthenticated, ficha?.departamento_id, municipios.length]);

	// Efecto para actualizar el grado al que aspira según el curso seleccionado
	useEffect(() => {
		if (cursoSeleccionado?.curso?.abreviatura) {
			setFormData((prev) => ({
				...prev,
				gradoAspira: cursoSeleccionado.curso.abreviatura,
			}));
		} else if (ficha?.curso?.curso.abreviatura) {
			setFormData((prev) => ({
				...prev,
				gradoAspira: ficha.curso.curso.abreviatura,
			}));
		} else if (ficha?.curso_id) {
			setFormData((prev) => ({
				...prev,
				gradoAspira: ficha.curso_id,
			}));
		}
	}, [cursoSeleccionado, ficha]);

	// Efecto para sincronizar el grado al que aspira con el curso seleccionado
	useEffect(() => {
		if (
			!formData.gradoAspira &&
			formData.curso_id &&
			cursoSeleccionado?.curso?.id === formData.curso_id
		) {
			setFormData((prev) => ({
				...prev,
				gradoAspira: cursoSeleccionado.curso.abreviatura,
			}));
		}
	}, [cursoSeleccionado, formData.curso_id, formData.gradoAspira]);

	// Efecto para cargar datos de la ficha si está disponible y el usuario está autenticado
	useEffect(() => {
		if (!ficha || ficha.identidad?.trim() === '' || String(ficha.convocatoria_id) === '0') {
			return;
		}

		if (
			isAuthenticated &&
			ficha.nombres.trim() !== '' &&
			departamentos.length > 0 &&
			municipios.length > 0
		) {
			const formateada = formatearFichaDesdeBackend(ficha);

			setFormData((prev) => ({
				...prev,
				...formateada,
			}));

			//  Mostrar secciones de arte y deporte
			setArte(formateada.arte ? 'Sí' : 'No');
			setDeporte(formateada.deporte ? 'Sí' : 'No');

			//  Setear radio buttons correctamente según valor recibido como string
			setTrabajaMadre(String(ficha.trabaja_madre) === '1');
			setTrabajaPadre(String(ficha.trabaja_padre) === '1');

			/**
			 *  Aquí detectamos si ya está inscrito:
			 * Si `inscrito` viene como string "0" o como boolean `false`, entendemos que **sí está inscrito**,
			 * caso contrario, es una nueva inscripción.
			 */
			const inscritoValor =
				typeof ficha.inscrito === 'string'
					? ficha.inscrito === '0' // String "0" significa que está inscrito
					: !ficha.inscrito; // Boolean false significa que está inscrito

			setEsReinscripcion(inscritoValor);

			//  Verificar en consola para asegurarnos:
			console.log('Valor de ficha.inscrito:', ficha.inscrito);
			console.log('¿Es reinscripción?', inscritoValor);
		}
	}, [ficha, isAuthenticated, departamentos, municipios]);

	useEffect(
		() => setFormData((prev) => ({ ...prev, trabajaMadre: !!trabajaMadre })),
		[trabajaMadre]
	);
	useEffect(() => setFormData((prev) => ({ ...prev, trabajaPadre })), [trabajaPadre]);

	// Manejadores de eventos
	const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;

		// Validación en tiempo real para campos de texto
		if (
			['nombres', 'apellidos', 'madreNombre', 'padreNombre', 'encargadoNombre'].includes(name)
		) {
			if (value && /\d/.test(value)) {
				setErrors((prev) => ({ ...prev, [name]: 'No se permiten números' }));
				return;
			}
		}

		// Validación para DNI/pasaporte
		if (name === 'dniPasaporte' && value && !SOLO_NUMEROS.test(value)) {
			setErrors((prev) => ({ ...prev, [name]: 'Solo se permiten números' }));
			return;
		}

		// Validación para email
		if (name === 'encargadoCorreo' && value && !EMAIL_VALIDO.test(value)) {
			setErrors((prev) => ({ ...prev, [name]: 'Correo inválido' }));
			return;
		}

		setFormData((prev) => {
			const updated = { ...prev, [name]: value };

			// Validación de contraseñas
			if (!esReinscripcion) {
				if (name === 'clave' || name === 'confirmarClave') {
					if (updated.clave !== updated.confirmarClave) {
						setErrors((prev) => ({
							...prev,
							confirmarClave: 'Las claves no coinciden',
						}));
					} else {
						const { confirmarClave, ...rest } = errors;
						setErrors(rest);
					}
				}
			}

			return updated;
		});

		// Limpiar errores cuando el campo es válido
		if (errors[name]) {
			setErrors((prev) => {
				const newErrors = { ...prev };
				delete newErrors[name];
				return newErrors;
			});
		}

		setIsFormDirty(true);
	};

	const handleSelectChange = (e: any) => {
		const { name, value } = e.target;

		if (name === 'id_pais') {
			const esHN = value === '102';

			setFormData((prev) => ({
				...prev,
				id_pais: value,
				departamento: esHN ? '' : '00 ',
				municipio: esHN ? '' : '0   ',
			}));

			if (esHN) startGetDepartamentos();
		} else {
			setFormData((prev) => ({ ...prev, [name]: value }));
		}
	};

	const handleDepartamentoChange = (e: any) => {
		const departamentoId = e.target.value;
		setFormData((prev) => ({ ...prev, departamento: departamentoId, municipio: '' }));
		startGetMunicipios(departamentoId);
	};

	// Funciones auxiliares
	const togglePasswordVisibility = () => setShowPassword((prev) => !prev);
	const toggleConfirmPasswordVisibility = () => setShowConfirmPassword((prev) => !prev);

	const scrollToFirstError = () => {
		const firstErrorKey = Object.keys(errors)[0];
		if (firstErrorKey) {
			const el = document.querySelector(`[name="${firstErrorKey}"]`);
			if (el) {
				el.scrollIntoView({ behavior: 'smooth', block: 'center' });
				(el as HTMLElement).focus();
			}
		}
	};

	// Validación del formulario
	const validateForm = () => {
		const newErrors: { [key: string]: string } = {};
		const required = [
			'dniPasaporte',
			'nombres',
			'apellidos',
			'gradoAspira',
			'genero',
			'fechaNacimiento',
			'direccion',
			'institutoProcedencia',
			'encargadoNombre',
			'encargadoDireccion',
			'encargadoCelular',
		];

		required.forEach((f) => {
			if (!formData[f as keyof FormData]) {
				newErrors[f] = 'Este campo es obligatorio';
			}
		});

		// Validación específica para DNI
		if (formData.id_pais === '102' && formData.dniPasaporte.length !== 13) {
			newErrors.dniPasaporte = 'Debe tener 13 dígitos';
		}

		// Validación de fechas
		if (!formData.fechaNacimiento) {
			newErrors.fechaNacimiento = 'Fecha requerida';
		}

		// Validación de contraseñas (solo si no es reinscripción)
		if (!esReinscripcion) {
			if ((formData.clave ?? '').length < 7) {
				newErrors.clave = 'La clave debe tener al menos 7 caracteres';
			}
			if (formData.clave !== formData.confirmarClave) {
				newErrors.confirmarClave = 'Las claves no coinciden';
			}
		}

		// Validación de identidad
		if (identidadError) {
			newErrors.dniPasaporte = identidadError;
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const resetForm = () => {
		setFormData({
			...initialFormData,
			idConvocatoria: convocatoriaSeleccionada ? parseInt(convocatoriaSeleccionada.id) : 0,
			idSede: convocatoriaSeleccionada ? convocatoriaSeleccionada.sede.id : '',
		});
		setErrors({});
		setDeporte('');
		setArte('');
		setTrabajaMadre(false);
		setTrabajaPadre(false);
		setIsFormDirty(false);
	};

	// Envío del formulario
	const handleSubmit = async (e?: FormEvent) => {
		e?.preventDefault();
		const isValid = validateForm();

		if (!isValid) {
			setShowGlobalError(true);
			scrollToFirstError();
			return;
		}

		setShowGlobalError(false);

		// Obtener el curso_id desde cursoSeleccionado
		const cursoId = cursoSeleccionado?.curso?.id || '';

		// Asegurar que curso_id esté incluido en los datos enviados
		const datosConCurso = {
			...formData,
			curso_id: cursoId,
		};

		if (esReinscripcion) {
			delete datosConCurso.clave;
			delete datosConCurso.confirmarClave;
		}

		let respuesta;

		const fichaValida =
			ficha &&
			typeof ficha === 'object' &&
			Object.keys(ficha).length > 0 &&
			ficha.identidad?.trim() === formData.dniPasaporte &&
			String(ficha.inscrito) === '0' &&
			String(ficha.convocatoria_id) === String(formData.idConvocatoria) &&
			String(ficha.curso_id).trim() === String(cursoId);

		if (fichaValida) {
			respuesta = await actualizarFicha(datosConCurso, cursoId);
		} else {
			respuesta = await enviarFicha(datosConCurso, cursoId);
		}

		if (respuesta?.exito) {
			dispatch(
				setDatosAspirante({
					identidad: formData.dniPasaporte,
					id_convocatoria: formData.idConvocatoria,
				})
			);

			resetForm();
			dispatch(clearFicha());

			if (respuesta.inscrito) {
				await getFichaByIdentidad(formData.dniPasaporte, formData.idConvocatoria);

				onSuccess?.({
					nombre: `${formData.apellidos} ${formData.nombres}`,
					id: formData.dniPasaporte,
					clave: respuesta.claveDesencriptada,
					inscrito: true,
				});
			} else {
				dispatch(setPaso('espera'));
			}
		} else {
			dispatch(
				setMensajeError(
					respuesta.mensaje || 'Ocurrió un problema al guardar tu inscripción.'
				)
			);
			dispatch(setPaso('error'));
		}
	};

	// Función para obtener feedback visual
	const getInputProps = (fieldName: string) => {
		const hasError = !!errors[fieldName];
		const isValid =
			!hasError &&
			typeof formData[fieldName as keyof FormData] === 'string' &&
			(formData[fieldName as keyof FormData] as string).length > 0;

		return {
			endAdornment: (
				<InputAdornment position="end">
					{hasError ? (
						<Error color="error" fontSize="small" />
					) : isValid ? (
						<CheckCircle color="success" fontSize="small" />
					) : null}
				</InputAdornment>
			),
		};
	};

	return (
		<>
			<Navbar isFormDirty={isFormDirty} />
			<Container
				maxWidth="md"
				sx={{
					mt: 4,
					mb: 4,
					backgroundColor: '#f9f9f9',
					borderRadius: 3,
					boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
					padding: { xs: 2, md: 4 },
				}}
			>
				<Paper
					elevation={3}
					sx={{
						p: { xs: 2, md: 4 },
						borderRadius: 4,
						boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
						transition: 'box-shadow 0.3s ease-in-out',
						':hover': { boxShadow: '0 6px 16px rgba(0,0,0,0.12)' },
					}}
				>
					<Typography
						variant="h4"
						align="center"
						gutterBottom
						sx={{
							fontWeight: 600,
							color: '#2c3e50',
							mb: 4,
							textTransform: 'uppercase',
						}}
					>
						Ficha de Inscripción
					</Typography>

					<form onSubmit={handleSubmit}>
						<AspiranteForm
							{...{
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
								isLoading,
								isExisting,
							}}
						/>

						<PadresForm
							{...{
								formData,
								errors,
								handleInputChange,
								trabajaMadre,
								setTrabajaMadre,
								trabajaPadre,
								setTrabajaPadre,
								escolaridadesPadres,
								getInputProps,
							}}
						/>

						<EncargadoForm
							{...{
								formData,
								errors,
								handleInputChange,
								getInputProps,
							}}
						/>

						<ActividadesForm
							{...{
								formData,
								handleInputChange,
								arte,
								setArte,
								deporte,
								setDeporte,
							}}
						/>

						{!esReinscripcion && (
							<ClaveForm
								{...{
									formData,
									errors,
									handleInputChange,
									showPassword,
									togglePasswordVisibility,
									showConfirmPassword,
									toggleConfirmPasswordVisibility,
									getInputProps,
								}}
							/>
						)}

						{showGlobalError && (
							<Alert severity="error" sx={{ mt: 3 }}>
								Hay errores en el formulario. Por favor revisa los campos
								resaltados.
							</Alert>
						)}

						<BotonesInscripcion
							isExisting={isExisting}
							isLoading={isLoading}
							error={errors.identidad}
						/>
					</form>
				</Paper>
			</Container>
		</>
	);
};

export default Formulario;
