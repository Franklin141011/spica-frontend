import { JSX } from 'react';
import Convocatorias from '../components/resources/Convocatorias';
import Cursos from '../components/resources/Cursos';

export const getResourceById = (id: string): (() => JSX.Element) => {
	switch (id) {
		case 'convocatorias':
			return Convocatorias;
		case 'cursos':
			return Cursos;
		default:
			return Convocatorias;
	}
};
