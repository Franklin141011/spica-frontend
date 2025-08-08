/**
 * @copyright © 2025 Universidad Pedagógica Nacional «Francisco Morazán» - UPNFM

 * Dirección de Tecnologías de Información - DTI
 * Departamento de Desarrollo de Sistemas - DSI
 * Laboratorio de Ingeniería Informática «Nébula»

 * -- Delta PU -- Siigei: Sistema informático integrado de gestión institucional

 * @author Marlon López <milopez@upnfm.edu.hn>
*/

// =============================== Importaciones ==============================

import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

import { useAppSelector, useAppDispatch } from '../app/hooks';
import { cleanAlert } from '../slices/dashboardSlice';

// ============================================================================

export const AlertMessage = () => {
	const dispatch = useAppDispatch();
	const { alert } = useAppSelector((state) => state.dashboard);

	const handleClose = () => {
		dispatch(cleanAlert());
	};

	return (
		<Snackbar open={!!alert} autoHideDuration={6000} onClose={handleClose}>
			{alert && (
				<Alert severity={alert['estado']} sx={{ width: '100%' }}>
					{alert['mensaje']}
				</Alert>
			)}
		</Snackbar>
	);
};
