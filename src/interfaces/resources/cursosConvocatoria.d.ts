import { ICurso } from '../academico/curso';
import { ISede } from '../ubicacion/sede';

export interface ICursoConvocatoria {
	convocatoria_id: number;
	curso_id: string;
	cupo_max: number;
	fecha_minima: string;
	fecha_maxima: string;
	jornada: string;
	msg: string;
	activo: boolean;
	curso: ICurso;
	Sede: ISede;
}
