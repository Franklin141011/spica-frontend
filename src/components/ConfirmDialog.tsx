import {
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
	Button,
	Box,
	Typography,
} from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

interface ConfirmDialogProps {
	open: boolean;
	onClose: () => void;
	onConfirm: () => void;
	message?: string;
}

const ConfirmDialog = ({
	open,
	onClose,
	onConfirm,
	message = '¿Seguro que deseas salir?',
}: ConfirmDialogProps) => {
	return (
		<Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
			<DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
				<WarningAmberIcon sx={{ color: '#FF8C00', fontSize: 28 }} />
				<Typography variant="h6" fontWeight="bold">
					Confirmación
				</Typography>
			</DialogTitle>

			<DialogContent>
				<DialogContentText
					sx={{
						fontSize: '1.1rem',
						color: '#333',
						fontWeight: 500,
						mt: 1,
					}}
				>
					{message}
				</DialogContentText>
			</DialogContent>

			<DialogActions sx={{ justifyContent: 'center', pb: 2 }}>
				<Button
					onClick={onClose}
					variant="outlined"
					color="warning"
					sx={{ width: 140, fontWeight: 'bold' }}
				>
					Cancelar
				</Button>
				<Button
					onClick={onConfirm}
					variant="contained"
					color="primary"
					sx={{
						width: 140,
						fontWeight: 'bold',
						backgroundColor: '#023E73',
						'&:hover': {
							backgroundColor: '#011f3b',
						},
					}}
				>
					Confirmar
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default ConfirmDialog;
