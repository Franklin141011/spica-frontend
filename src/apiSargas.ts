import axios from 'axios';

const apiSargas = axios.create({
	baseURL: process.env.REACT_APP_API_SARGAS_URL,
});

apiSargas.defaults.withCredentials = true;

apiSargas.interceptors.request.use((config) => {
	if (config.headers) {
		config.headers.Accept = 'application/json';
		config.headers.origin = 'http://localhost:4000/api';
		config.headers['X-Requested-With'] = 'XMLHttpRequest';
	}

	return config;
});

export default apiSargas;
