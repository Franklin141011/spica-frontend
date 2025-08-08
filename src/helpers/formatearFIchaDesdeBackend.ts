import { IFicha } from '../interfaces/ficha/Ficha';
import { FormData } from '../interfaces/ficha/Ficha';

type IFichaExtendida = IFicha & {
	telefono_madre?: string;
	escolaridad_madre?: string;
	titulo_madre?: string;
	trabaja_madre?: boolean | number | string;
	donde_trabaja_madre?: string;
	direccion_trabajo_madre?: string;
	telefono_trabajo_madre?: string;

	telefono_padre?: string;
	escolaridad_padre?: string;
	titulo_padre?: string;
	trabaja_padre?: boolean | number | string;
	donde_trabaja_padre?: string;
	direccion_trabajo_padre?: string;
	telefono_trabajo_padre?: string;

	arte_practica?: string;
	arte_ciie?: string;
	institucion_arte?: string;

	deporte_practica?: string;
	deporte_ciie?: string;
	institucion_deporte_tipo?: string;
	institucion_practica_deporte?: string;
};

export const formatearFichaDesdeBackend = (ficha: IFichaExtendida): Partial<FormData> => {
	const depId = ficha.departamento_id?.toString().trim() || '';
	const munId = ficha.municipio_id?.toString().trim() || '';
	const paisId = ficha.pais_id?.toString().trim() || '102';

	const trabajaMadre = ficha.trabaja_madre ? true : false;
	const trabajaPadre = ficha.trabaja_padre ? true : false;

	return {
		dniPasaporte: ficha.identidad || '',
		nombres: ficha.nombres || '',
		apellidos: ficha.apellidos || '',
		gradoAspira: ficha.curso?.curso?.abreviatura || '',
		genero: ficha.sexo_id === '1' ? 'Masculino' : 'Femenino',
		fechaNacimiento: ficha.fecha_nacimiento?.substring(0, 10) || '',

		departamento: depId,
		municipio: munId,
		direccion: ficha.direccion || '',
		institutoProcedencia: ficha.colegio_procedencia || '',

		madreNombre: ficha.nombre_madre || '',
		madreCelular: ficha.telefono_madre || '',
		madreEscolaridad: ficha.escolaridad_madre || '',
		madreTitulo: ficha.titulo_madre || '',
		trabajaMadre,
		dondeTrabajaMadre: ficha.donde_trabaja_madre || '',
		direccionTrabajoMadre: ficha.direccion_trabajo_madre || '',
		telefonoTrabajoMadre: ficha.telefono_trabajo_madre || '',

		padreNombre: ficha.nombre_padre || '',
		padreCelular: ficha.telefono_padre || '',
		padreEscolaridad: ficha.escolaridad_padre || '',
		padreTitulo: ficha.titulo_padre || '',
		trabajaPadre,
		dondeTrabajaPadre: ficha.donde_trabaja_padre || '',
		direccionTrabajoPadre: ficha.direccion_trabajo_padre || '',
		telefonoTrabajoPadre: ficha.telefono_trabajo_padre || '',

		encargadoNombre: ficha.nombre_encargado || '',
		encargadoDireccion: ficha.direccion_encargado || '',
		encargadoCelular: ficha.telefono_encargado || '',
		encargadoCorreo: ficha.correo_encargado || '',

		arte: ficha.arte_practica || '',
		arteCiie: ficha.arte_ciie || '',
		institucionArte: ficha.institucion_arte || '',

		deporte: ficha.deporte_practica || '',
		deporteCiie: ficha.deporte_ciie || '',
		institucionDeporteTipo: ficha.institucion_deporte_tipo || '',
		institucionPracticaDeporte: ficha.institucion_practica_deporte || '',

		id_pais: paisId,
		idConvocatoria: parseInt(ficha.convocatoria_id),
		idSede: ficha.sede_id.toString(),
		curso_id: ficha.curso_id || '',

		clave: '',
		confirmarClave: '',
	};
};
