import { ICursoConvocatoria } from '../resources/cursosConvocatoria';

export interface IFicha {
	trabaja_madre: string;
	trabaja_padre: string;
	arte_practica: string;
	deporte_practica: string;
	horario: string;
	entrega_documentos: string;
	finaliza_pago: string;
	inicio_pago: string;
	departamento_id: string;
	sexo_id: string;
	pais_id: any;
	municipio_id: string;
	id_pais: any;
	identidad: string;
	convocatoria_id: string;
	nombres: string;
	apellidos: string;
	fecha_nacimiento: string;
	colegio_procedencia: string;
	direccion: string;
	telefono: string;
	celular: string;
	nombre_madre: string;
	nombre_padre: string;
	curso_id: string;
	sede_id: string;
	fecha_inscripcion: string;
	genero: string;
	curso: ICursoConvocatoria;
	nombre_encargado: string;
	telefono_encargado: string;
	direccion_encargado: string;
	inscrito: boolean;
	correo_encargado: string;
}

export interface Pais {
	id: number;
	iso: string;
	descripcion: string;
}

export interface FormData {
	dniPasaporte: string;
	nombres: string;
	apellidos: string;
	gradoAspira: string;
	genero: string;
	fechaNacimiento: string;

	departamento: string;
	municipio: string;
	direccion: string;
	institutoProcedencia: string;

	madreNombre: string;
	madreCelular: string;
	madreEscolaridad: string;
	madreTitulo: string;
	trabajaMadre: boolean;
	dondeTrabajaMadre: string;
	direccionTrabajoMadre: string;
	telefonoTrabajoMadre: string;

	padreNombre: string;
	padreCelular: string;
	padreEscolaridad: string;
	padreTitulo: string;
	trabajaPadre: boolean;
	dondeTrabajaPadre: string;
	direccionTrabajoPadre: string;
	telefonoTrabajoPadre: string;

	encargadoNombre: string;
	encargadoDireccion: string;
	encargadoCelular: string;
	encargadoCorreo: string;

	arte: string;
	arteCiie: string;
	institucionArte: string;

	deporte: string;
	deporteCiie: string;
	institucionDeporteTipo: string;
	institucionPracticaDeporte: string;

	id_pais: string;
	idConvocatoria: number;
	idSede: string;
	curso_id: string;

	clave?: string;
	confirmarClave?: string;
}

export interface DatosConfirmacion {
	nombre: string;
	id: string;
	clave: string;
}
