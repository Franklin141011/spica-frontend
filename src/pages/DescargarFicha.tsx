import React, { useEffect } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Box, Container, Typography, Button, Paper, Skeleton, Alert } from '@mui/material';
import {
	Download as DownloadIcon,
	Edit as EditIcon,
	Person as PersonIcon,
	Fingerprint as FingerprintIcon,
	School as SchoolIcon,
	Place as PlaceIcon,
	CalendarMonth as CalendarIcon,
	Logout as LogoutIcon,
} from '@mui/icons-material';
import { logoUPNBase64 } from '../assests/logoUPN';
import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import useFichaStore from '../hooks/useFichaStore';
import { resetInscripcionState } from '../utils/resetState';
import { setResourceActive } from '../slices/dashboardSlice';
import { logout } from '../slices/authSlice';

export const DescargarFichaPage: React.FC = () => {
	const navigate = useNavigate();
	const dispatch = useAppDispatch();

	const { ficha, getFichaByIdentidad } = useFichaStore();
	const identidad = useAppSelector((state) => state.auth.userId);
	const convocatoriaId = useAppSelector((state) => state.auth.id_convocatoria);
	const convocatoriaSeleccionada = useAppSelector(
		(state) => state.convocatorias.convocatoriaSeleccionada
	);
	const cursoSeleccionado = useAppSelector((state) => state.cursos.cursoSeleccionado);

	const fichaData = Array.isArray(ficha) ? ficha[0] : ficha;

	const estaInscrito =
		String(fichaData?.inscrito) === '1' || String(fichaData?.inscrito).toLowerCase() === 'true';

	const convocatoriaData = Array.isArray(convocatoriaSeleccionada)
		? convocatoriaSeleccionada[0]
		: convocatoriaSeleccionada;

	const hayCupoDisponible =
		!!cursoSeleccionado &&
		typeof cursoSeleccionado.cupo_max === 'number' &&
		cursoSeleccionado.cupo_max > 0;

	useEffect(() => {
		window.history.pushState(null, '', window.location.href);
		window.onpopstate = () => {
			navigate('/', { replace: true });
		};
	}, [navigate]);

	useEffect(() => {
		if (!fichaData && identidad && convocatoriaId) {
			getFichaByIdentidad(identidad, convocatoriaId);
		}
	}, [fichaData, identidad, convocatoriaId, getFichaByIdentidad]);

	const formatearFecha = (fecha: string) =>
		new Date(fecha).toLocaleDateString('es-HN', { timeZone: 'UTC' });

	const handleDownloadPDF = () => {
		if (!fichaData) return;
		const doc = new jsPDF();
		doc.addImage(logoUPNBase64, 'PNG', 5, 4, 30, 30);
		const sedeNombre = convocatoriaSeleccionada?.sede?.etiqueta?.toUpperCase() || 'SEDE';

		doc.setDrawColor(0);
		doc.rect(180, 4, 25, 30);
		doc.setFontSize(10);
		doc.setTextColor(0);
		doc.text('Foto', 192.5, 20, { align: 'center' });

		doc.setFont('helvetica', 'bold');
		doc.setFontSize(14);
		doc.setTextColor(0);
		doc.text('UNIVERSIDAD PEDAGÓGICA NACIONAL FRANCISCO MORAZÁN', 105, 40, { align: 'center' });
		doc.setFontSize(12);
		doc.text('VICE RECTORÍA ACADÉMICA', 105, 48, { align: 'center' });
		doc.text('CENTRO DE INVESTIGACIÓN E INNOVACIÓN EDUCATIVAS (CIIE)', 105, 56, {
			align: 'center',
		});
		doc.setFontSize(13);
		doc.text(`FICHA DE ADMISIÓN 2025 - ${sedeNombre}`, 105, 64, { align: 'center' });
		doc.line(15, 69, 195, 69);

		const tableData: string[][] = [
			['Identidad', fichaData.identidad || 'N/A'],
			['Nombre', `${fichaData.nombres || 'N/A'} ${fichaData.apellidos || ''}`],
			['Fecha de Nacimiento', formatearFecha(fichaData.fecha_nacimiento)],
			['Grado', cursoSeleccionado?.curso?.abreviatura || fichaData.curso_id],
			['Colegio de Procedencia', fichaData.colegio_procedencia || 'N/A'],
			['Dirección', fichaData.direccion_encargado || 'N/A'],
			['Nombre del Encargado', fichaData.nombre_encargado || 'N/A'],
			['Teléfono del Encargado', fichaData.telefono_encargado || 'N/A'],
		];

		if (fichaData.nombre_madre?.trim())
			tableData.push(['Nombre Madre', fichaData.nombre_madre]);
		if (fichaData.nombre_padre?.trim())
			tableData.push(['Nombre Padre', fichaData.nombre_padre]);

		if (fichaData.entrega_documentos && fichaData.horario) {
			const fechaEntrega = formatearFecha(fichaData.entrega_documentos);
			tableData.push([
				'Entrega de documentos',
				`En mesa: 1 el ${fechaEntrega} de ${fichaData.horario}`,
			]);
		}

		autoTable(doc, {
			startY: 75,
			theme: 'grid',
			styles: { fontSize: 10, cellPadding: 4 },
			headStyles: { fillColor: [200, 200, 200], textColor: 0 },
			bodyStyles: { textColor: 0 },
			alternateRowStyles: { fillColor: [245, 245, 245] },
			columnStyles: {
				0: { fontStyle: 'bold', cellWidth: 65 },
				1: { cellWidth: 115 },
			},
			body: tableData,
		});

		const finalY = (doc as any).lastAutoTable.finalY + 10;
		doc.setFont('times', 'normal');
		doc.setFontSize(10);
		doc.setTextColor(0);
		doc.text('Acuerdo:', 15, finalY);

		const textoAcuerdo = `Yo ${fichaData.nombre_encargado}, con número de identidad ____________________________ responsable legal del niño(a)/joven: ${fichaData.nombres} ${fichaData.apellidos}. Declaro que he leído y llenado esta ficha, que acepto todas las condiciones para la inscripción del proceso de admisión, que mi hijo(a) cumple con todos los requisitos de ingreso, que toda esta información es correcta y completa a la fecha, que en ella se consigna la verdad, teniendo el CIIE el derecho de verificar tal información mediante cualquier forma que sea requerida.`;

		doc.text(textoAcuerdo, 15, finalY + 7, { maxWidth: 180, align: 'justify' });

		doc.setFont('times', 'bold');
		const centerX = 105;
		doc.line(centerX - 40, finalY + 60, centerX + 40, finalY + 60);
		doc.text('Firma Responsable Legal', centerX, finalY + 66, { align: 'center' });

		doc.setFontSize(8);
		doc.text('Documento generado por el Sistema de Admisión - UPNFM © 2025', 105, 290, {
			align: 'center',
		});

		doc.addPage();
		doc.addImage(logoUPNBase64, 'PNG', 5, 4, 28, 28);
		doc.setFont('helvetica', 'bold');
		doc.setFontSize(14);
		doc.text('UNIVERSIDAD PEDAGÓGICA NACIONAL FRANCISCO MORAZÁN', 105, 30, { align: 'center' });
		doc.setFontSize(12);
		doc.text('VICE RECTORÍA ACADÉMICA', 105, 38, { align: 'center' });
		doc.text('CENTRO DE INVESTIGACIÓN E INNOVACIÓN EDUCATIVAS (CIIE)', 105, 46, {
			align: 'center',
		});
		doc.setFont('times', 'italic');
		doc.setFontSize(12);
		doc.text(`BOLETA PARA PAGO DE EXAMEN DE ADMISIÓN 2025 - ${sedeNombre}`, 105, 58, {
			align: 'center',
		});

		doc.setFont('times', 'normal');
		doc.setFontSize(10);
		doc.setTextColor(0);
		doc.text(`Nombre: ${fichaData.nombres} ${fichaData.apellidos}`, 15, 75);
		doc.text(`Partida de nacimiento No.: ${fichaData.identidad}`, 15, 83);
		doc.text('El pago será por: L. 250.00', 15, 91);

		const inicioPago = formatearFecha(fichaData.inicio_pago);
		const finalPago = formatearFecha(fichaData.finaliza_pago);
		const sede = convocatoriaSeleccionada?.sede?.etiqueta?.toLowerCase();

		const metodoPago = sede?.includes('tegucigalpa')
			? `El pago debe ser efectuado del ${inicioPago} al ${finalPago} en agencias de BAC HONDURAS`
			: `El pago debe ser efectuado del ${inicioPago} al ${finalPago} en ventanilla de la universidad`;

		doc.setFont('times', 'italic');
		doc.text(metodoPago, 15, 99);
		doc.setFont('times', 'bold');
		doc.setFontSize(10);
		doc.text(`Código de pago: ${fichaData.identidad}`, 15, 109);

		doc.setFont('times', 'italic');
		doc.setFontSize(9);
		doc.text(
			'* La información relacionada con el examen de admisión se les estará brindando el día de la entrega de documentos.',
			15,
			119,
			{ maxWidth: 180 }
		);

		doc.setFontSize(8);
		doc.text('Documento generado por el Sistema de Admisión - UPNFM © 2025', 105, 290, {
			align: 'center',
		});

		doc.save(`Ficha_${fichaData.identidad}.pdf`);
	};

	const handleEditarFicha = () => {
		navigate('/signup');
	};

	const handleLogout = () => {
		dispatch(logout());
		dispatch(resetInscripcionState());
		dispatch(setResourceActive('convocatorias'));
		setTimeout(() => navigate('/', { replace: true }), 50);
	};

	return (
		<Box
			sx={{
				minHeight: '100vh',
				background: 'linear-gradient(to bottom right, #e3f2fd, #ffffff)',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				padding: 2,
			}}
		>
			<Container maxWidth="sm">
				{fichaData ? (
					<Paper
						elevation={5}
						sx={{
							p: 4,
							borderRadius: 4,
							backgroundColor: '#ffffff',
							boxShadow: '0px 6px 20px rgba(0, 0, 0, 0.08)',
						}}
					>
						<Typography
							variant="h5"
							fontWeight="bold"
							align="center"
							sx={{
								mb: 3,
								color: '#2c3e50',
								textTransform: 'uppercase',
								letterSpacing: 1,
							}}
						>
							Ficha de Admisión
						</Typography>

						<Typography sx={{ mb: 1 }}>
							<PersonIcon sx={{ mr: 1, verticalAlign: 'middle', color: '#34495e' }} />
							<strong>Nombre:</strong> {fichaData.nombres} {fichaData.apellidos}
						</Typography>
						<Typography sx={{ mb: 1 }}>
							<FingerprintIcon
								sx={{ mr: 1, verticalAlign: 'middle', color: '#34495e' }}
							/>
							<strong>Identidad:</strong> {fichaData.identidad}
						</Typography>
						<Typography sx={{ mb: 1 }}>
							<SchoolIcon sx={{ mr: 1, verticalAlign: 'middle', color: '#34495e' }} />
							<strong>Curso:</strong>{' '}
							{cursoSeleccionado?.curso?.abreviatura || fichaData.curso_id}
						</Typography>
						<Typography sx={{ mb: 1 }}>
							<PlaceIcon sx={{ mr: 1, verticalAlign: 'middle', color: '#34495e' }} />
							<strong>Sede:</strong>{' '}
							{convocatoriaSeleccionada?.sede?.etiqueta || 'Desconocida'}
						</Typography>
						<Typography>
							<CalendarIcon
								sx={{ mr: 1, verticalAlign: 'middle', color: '#34495e' }}
							/>
							<strong>Fecha Inscripción:</strong>{' '}
							{new Date(fichaData.fecha_inscripcion).toLocaleDateString('es-HN')}
						</Typography>

						{estaInscrito &&
							convocatoriaData?.inicio_pago &&
							convocatoriaData?.finaliza_pago && (
								<Box
									sx={{
										mt: 2,
										mb: 2,
										p: 2,
										border: '1px solid #2e7d32',
										borderRadius: 2,
										backgroundColor: '#e8f5e9',
									}}
								>
									<Typography
										sx={{
											color: '#2e7d32',
											fontWeight: 'bold',
											fontSize: '0.95rem',
										}}
									>
										{(() => {
											const inicio = new Date(
												convocatoriaData.inicio_pago
											).toLocaleDateString('es-HN');
											const finaliza = new Date(
												convocatoriaData.finaliza_pago
											).toLocaleDateString('es-HN');

											if (String(convocatoriaData.pago_banco) === '1') {
												return `El periodo de pago es del ${inicio} al ${finaliza}. El pago debe realizarse en BAC. Código de pago: ${fichaData.identidad}.`;
											} else {
												return `El periodo de pago es del ${inicio} al ${finaliza}. El pago debe hacerse en ventanilla de la universidad.`;
											}
										})()}
									</Typography>
								</Box>
							)}

						{/* Alerta si no está inscrito */}
						{!estaInscrito && (
							<Alert
								severity={hayCupoDisponible ? 'warning' : 'error'}
								sx={{
									mt: 3,
									mb: 2,
									textAlign: 'center',
									fontWeight: 'bold',
									fontSize: '0.95rem',
								}}
							>
								{hayCupoDisponible
									? 'Actualmente no está inscrito. Hay cupos disponibles, puede intentar reenviar su ficha y quedar inscrito.'
									: 'Actualmente no está inscrito. No hay cupos disponibles actualmente para este curso. Inténtelo más tarde.'}
							</Alert>
						)}

						{/* Botones de acción */}
						{estaInscrito ? (
							<Button
								variant="contained"
								color="success"
								startIcon={<DownloadIcon />}
								fullWidth
								onClick={handleDownloadPDF}
								sx={{
									mt: 4,
									fontWeight: 'bold',
									fontSize: '1rem',
									py: 1.3,
									textTransform: 'none',
								}}
							>
								DESCARGAR FICHA EN PDF
							</Button>
						) : hayCupoDisponible ? (
							<Button
								variant="contained"
								color="warning"
								startIcon={<EditIcon />}
								fullWidth
								onClick={handleEditarFicha}
								sx={{
									mt: 4,
									fontWeight: 'bold',
									fontSize: '1rem',
									py: 1.3,
									textTransform: 'none',
								}}
							>
								EDITAR Y REENVIAR FICHA
							</Button>
						) : null}

						<Button
							variant="outlined"
							color="error"
							startIcon={<LogoutIcon />}
							fullWidth
							onClick={handleLogout}
							sx={{
								mt: 2,
								fontWeight: 'bold',
								fontSize: '1rem',
								py: 1.3,
								textTransform: 'none',
							}}
						>
							CERRAR SESIÓN
						</Button>
					</Paper>
				) : (
					<Skeleton variant="rectangular" height={300} />
				)}
			</Container>
		</Box>
	);
};
