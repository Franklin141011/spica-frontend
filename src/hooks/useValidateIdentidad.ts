import { useState, useEffect } from 'react';
import useFichaStore from '../hooks/useFichaStore';

const SOLO_NUMEROS =
	/^(0(10[1-8]|2(0[1-9]|10)|3(0[1-9]|1[0-9]|2[01])|4(0[1-9]|1[0-9]|2[0-3])|5(0[1-9]|1[0-2])|6(0[1-9]|1[0-6])|7(0[1-9]|1[0-9])|8(0[1-9]|1[0-9]|2[0-8])|90[1-6])|1(0(0[1-9]|1[0-7])|10[1-4]|2(0[1-9]|1[0-9])|3(0[1-9]|1[0-9]|2[0-8])|4(0[1-9]|1[0-6])|5(0[1-9]|1[0-9]|2[0-3])|6(0[1-9]|1[0-9]|2[0-8])|70[1-9]|8(0[1-9]|1[01])))(19[5-9][0-9]|20(0[0-9]|1[0-9]))\d{5}$/;
const DEBOUNCE_DELAY = 500; // medio segundo de espera para evitar múltiples peticiones

export const useValidateIdentidad = (
	identidad: string,
	idConvocatoria: number,
	cursoId: string
) => {
	const { getFichaByIdentidad } = useFichaStore();
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState('');
	const [isExisting, setIsExisting] = useState(false);

	useEffect(() => {
		if (identidad.length === 13 && SOLO_NUMEROS.test(identidad)) {
			const timeout = setTimeout(async () => {
				setIsLoading(true);
				setError('');
				try {
					const ficha = await getFichaByIdentidad(identidad, idConvocatoria);

					if (ficha && ficha.length > 0) {
						const coincidencia = ficha.some(
							(item: any) => String(item.curso_id) === String(cursoId)
						);

						if (coincidencia) {
							setIsExisting(true);
							setError(
								'El número de identidad proporcionado ya está inscrito en esta convocatoria y curso. Inicie sesión para consultar el estado de su inscripción.'
							);
						} else {
							setIsExisting(false);
						}
					} else {
						// Si el backend responde 404, significa que no existe la ficha, por lo tanto es nueva.
						setIsExisting(false);
						setError('');
					}
				} catch (error: any) {
					console.error('Error al validar la identidad:', error);
					if (error.response?.status === 404) {
						// Si es 404 significa que no se encontró, entonces no hay error, simplemente es nuevo
						setIsExisting(false);
						setError('');
					} else {
						setError('Error de conexión. Verifique su red.');
					}
				} finally {
					setIsLoading(false);
				}
			}, DEBOUNCE_DELAY);

			return () => clearTimeout(timeout);
		} else {
			setError('');
			setIsExisting(false);
		}
	}, [identidad, idConvocatoria, cursoId]);

	return { isLoading, error, isExisting };
};
