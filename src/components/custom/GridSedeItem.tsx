import { useState } from 'react';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Box } from '@mui/material';

import {
	IConvocatoria,
	setConvocatoriaSeleccionada,
	setIdConvocatoria,
	setIdSede,
} from '../../slices/convocatoriasSlice';

import { useAppDispatch } from '../../app/hooks';
import { setResourceActive } from '../../slices/dashboardSlice';

interface IProps {
	convocatoria: IConvocatoria;
}

const GridSedeItem = ({ convocatoria }: IProps) => {
	const dispatch = useAppDispatch();
	const [imagenError, setImagenError] = useState(false);

	const handleClickOnCard = () => {
		dispatch(setConvocatoriaSeleccionada(convocatoria));
		dispatch(setIdConvocatoria(parseInt(convocatoria.id)));
		dispatch(setIdSede(parseInt(convocatoria.sede.id)));
		dispatch(setResourceActive('cursos'));
	};

	const imageUrl = `/images/${convocatoria.sede.etiqueta.toLowerCase().replace(/\s/g, '_')}.jpg`;

	return (
		<Card
			onClick={handleClickOnCard}
			sx={{
				width: '100%',
				maxWidth: 600,
				borderRadius: 8,
				cursor: 'pointer',
				overflow: 'hidden',
				backdropFilter: 'blur(10px)',
				backgroundColor: 'rgba(255, 255, 255, 0.08)',
				border: '1px solid rgba(255, 255, 255, 0.2)',
				boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
				transition: 'all 0.4s ease',
				position: 'relative',
				'&:hover': {
					boxShadow: '0 0 20px rgba(2, 62, 115, 0.5)',
					transform: 'scale(1.02)',
				},
				'&:hover .media': {
					transform: 'scale(1.03)',
				},
				'&:hover .content': {
					backgroundColor: 'rgba(3, 87, 148, 0.95)',
				},
			}}
		>
			<CardActionArea>
				{/* Mostrar imagen si existe, si no mostrar fondo con ícono y nombre */}
				{!imagenError ? (
					<CardMedia
						className="media"
						component="img"
						height="360"
						image={imageUrl}
						alt={`Sede ${convocatoria.sede.etiqueta}`}
						sx={{
							objectFit: 'cover',
							transition: 'transform 0.4s ease',
						}}
						onError={() => setImagenError(true)}
					/>
				) : (
					<Box
						className="media"
						sx={{
							height: 360,
							background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)', // Degradado elegante
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							transition: 'transform 0.4s ease',
							position: 'relative',
							boxShadow: 'inset 0 0 30px rgba(0, 0, 0, 0.05)', // Sombra interna ligera
						}}
					>
						<LocationOnIcon sx={{ fontSize: 60, color: '#0d47a1', mb: 1 }} />{' '}
						{/* Ícono grande */}
						<Typography
							variant="h4"
							fontWeight="bold"
							sx={{ color: '#0d47a1', textAlign: 'center' }}
						>
							{convocatoria.sede.etiqueta}
						</Typography>
					</Box>
				)}

				<CardContent
					className="content"
					sx={{
						backgroundColor: 'rgba(2, 62, 115, 0.95)',
						color: 'white',
						textAlign: 'center',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						height: 64,
						transition: 'background-color 0.3s ease',
					}}
				>
					<LocationOnIcon sx={{ fontSize: 26, mr: 1, color: '#ffffff' }} />
					<Typography variant="h6" fontWeight="bold">
						{convocatoria.sede.etiqueta}
					</Typography>
				</CardContent>
			</CardActionArea>
		</Card>
	);
};

export default GridSedeItem;
