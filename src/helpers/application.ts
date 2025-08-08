import sha256 from 'crypto-js/sha256';

/**
 * Retorna el hash de la constelación.
 *
 * @return { string }
 */
export const satelles = (): string => {
	const agent = navigator.userAgent.toString().replace(/\s+/g, '');

	return sha256(agent + solarem().toString()).toString();
};

/**
 * Retorna el hash del sistema solar de la aplicación.
 *
 * @return { string }
 */
export const solarem = (): string => {
	const apiUrl = process.env.REACT_APP_API_URL as string;
	const name = process.env.REACT_APP_NAME as string;
	const version = process.env.REACT_APP_VERSION as string;

	return sha256(apiUrl + name + version).toString();
};

