import axios from 'axios';
import sha256 from 'crypto-js/sha256';
import Base64 from 'crypto-js/enc-base64';
import Utf8 from 'crypto-js/enc-utf8';

import api from '../api';

interface ILoginProps {
	id: string;
	clave: string;
	convocatoria_id: number;
}

interface IAxiosWithCookieProps {
	endpoint: string;
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	data?: object;
	id?: object;
}

export const axiosLogin = ({ id, clave, convocatoria_id }: ILoginProps) => {
	//const password = sha256(id + clave);
	const credentials = Utf8.parse(id + ':' + clave);

	const headers = {
		Authorization: `Basic ${Base64.stringify(credentials)}`,
	};

	return api.post('session', null, { headers, params: { convocatoria_id } });
};

export const axiosWithCookie = ({ endpoint, method = 'GET', data, id }: IAxiosWithCookieProps) => {
	switch (method) {
		case 'GET':
			return data ? api.get(endpoint, { params: data }) : api.get(endpoint);

		case 'POST':
			return api.post(endpoint, data);

		case 'PUT':
			return id ? api.put(endpoint, null, { params: id }) : api.put(endpoint, data);

		case 'DELETE':
			return id ? api.delete(endpoint, { params: id }) : api.delete(endpoint, { data });

		default:
			throw new Error('Método no soportado');
	}
};

export { api };
