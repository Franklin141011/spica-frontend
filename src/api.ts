import axios from 'axios';

import { satelles, solarem } from './helpers/application';

const api = axios.create({
	baseURL: process.env.REACT_APP_API_URL,
});

api.defaults.withCredentials = true;

// api.defaults.headers.common['Accept'] = 'application/json';
// api.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
// api.defaults.headers.common['x-satelles'] = satelles();
// api.defaults.headers.common['x-solarem'] = solarem();

api.interceptors.request.use((config) => {
	if (config.headers) {
		config.headers['Accept'] = 'application/json';
		config.headers['X-Requested-With'] = 'XMLHttpRequest';
		config.headers['x-satelles'] = satelles();
		config.headers['x-solarem'] = solarem();
	}

	return config;
});

export default api;
