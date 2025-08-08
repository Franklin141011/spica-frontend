import { Box, Button } from '@mui/material';
import HowToRegIcon from '@mui/icons-material/HowToReg';

interface Props {
	onSubmit?: () => void;
	isExisting: boolean;
	isLoading: boolean;
	error: string;
}

const BotonesInscripcion = ({ onSubmit, isExisting, isLoading, error }: Props) => {
	return (
		<Box mt={4} display="flex" justifyContent="center">
			<Button
				variant="contained"
				color="success"
				startIcon={<HowToRegIcon />}
				type="submit"
				sx={{
					fontWeight: 'bold',
					fontSize: '16px',
					padding: '10px 30px',
					borderRadius: '8px',
					textTransform: 'none',
					boxShadow: 2,
				}}
				disabled={isLoading || isExisting || !!error} // Aquí está la validación
			>
				{isLoading ? 'Cargando...' : 'Guardar Ficha'}
			</Button>
		</Box>
	);
};

export default BotonesInscripcion;
