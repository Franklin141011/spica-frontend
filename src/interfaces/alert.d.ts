export interface IAlert {
	estado: 'error' | 'info' | 'success' | 'warning';
	mensaje: string;
}
