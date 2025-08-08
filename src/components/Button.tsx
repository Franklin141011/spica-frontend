import React from 'react';
import Button from '@mui/material/Button';

// Interfaz para las props del botón
interface ButtonProps {
	text: string; // Texto a mostrar en el botón
	onClick: () => void; // Función a ejecutar al hacer clic
	disabled?: boolean; // Estado de deshabilitado, opcional
}

// Componente de botón personalizado
const CustomButton: React.FC<ButtonProps> = ({ text, onClick, disabled = false }) => {
	return (
		<Button
			variant="contained" // Estilo del botón
			color="primary" // Color del botón
			onClick={onClick} // Manejador de clic
			disabled={disabled} // Estado de deshabilitado
			sx={{ margin: 1 }} // Estilo adicional
		>
			{text}
		</Button>
	);
};

export default CustomButton;
