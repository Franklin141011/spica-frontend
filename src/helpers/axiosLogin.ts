import axios from 'axios';
import sha256 from 'crypto-js/sha256'; // Para encriptar la clave
import Utf8 from 'crypto-js/enc-utf8'; // Para convertir a UTF-8 antes de codificar
import Base64 from 'crypto-js/enc-base64'; // Para codificar en base64

interface ILoginProps {
	id: string;
	clave: string;
	convocatoria_id: number;
}

/**
 * Realiza una petición POST al backend para iniciar sesión del usuario.
 * - Encripta la clave con SHA256.
 * - Codifica ID y clave en base64 (auth básica).
 * - Envía la convocatoria como parámetro.
 *
 * @param {ILoginProps} datos del usuario
 * @returns {Promise} respuesta del backend
 */
export const axiosLogin = async ({ id, clave, convocatoria_id }: ILoginProps) => {
	// 1. Encriptar la clave con SHA256 (igual que en el backend)
	const password = sha256(clave).toString(); // Ej: "1234567" => "e3d1f..."

	// 2. Crear token base64 para autenticación básica: "id:claveEncriptada"
	const token = Base64.stringify(Utf8.parse(`${id}:${password}`));

	// 3. Enviar la petición con headers requeridos por el backend
	return await axios.post(
		'http://deneb.upn.lab/deneb/public/session', // Ruta de login del backend
		null, // No se envía body, solo headers y params
		{
			headers: {
				Authorization: `Basic ${token}`, // Autenticación básica
				solarem: 'spica', // Nombre del entorno (obligatorio en backend)
			},
			params: {
				convocatoria_id, // ID de la convocatoria seleccionada
			},
			withCredentials: true, // Importante para manejar cookies de sesión
		}
	);
};
