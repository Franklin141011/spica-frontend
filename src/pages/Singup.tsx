import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../app/store';

// Acciones de flujo
import { setPaso, setMensajeError } from '../slices/signupSlice';

// Componentes por paso
import Terminos from '../components/resources/signup/Terms';
import Formulario from '../components/resources/signup/Formulario';
import Confirmacion from '../components/resources/signup/Confirmation';
import ErrorAlGuardar from '../components/resources/signup/ErrorAlGuardar';
import Espera from '../components/resources/signup/Espera';

interface DatosConfirmacion {
	nombre: string;
	id: string;
	clave: string;
	inscrito: boolean;
}

export const SignupPage = () => {
	const paso = useSelector((state: RootState) => state.signup.paso);
	const error = useSelector((state: RootState) => state.signup.mensajeError);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const [datosConfirmacion, setDatosConfirmacion] = useState<DatosConfirmacion>({
		nombre: '',
		id: '',
		clave: '',
		inscrito: false,
	});

	useEffect(() => {
		if (paso === 'ficha') {
			navigate('/descargar-ficha');
		}
	}, [paso, navigate]);

	return (
		<>
			{/* Paso 1: Terminos */}
			{paso === 'terminos' && <Terminos onAceptar={() => dispatch(setPaso('formulario'))} />}

			{/* Paso 2: Formulario */}
			{paso === 'formulario' && (
				<Formulario
					onSuccess={(datos) => {
						setDatosConfirmacion(datos);
						dispatch(setPaso('confirmacion'));
					}}
				/>
			)}

			{/* Paso 3: Confirmacion */}
			{paso === 'confirmacion' && (
				<Confirmacion
					datos={datosConfirmacion}
					onFinalizar={() => navigate('/descargar-ficha')}
				/>
			)}

			{/* Paso 4: Espera (si no quedo inscrito) */}
			{paso === 'espera' && <Espera />}

			{/* Paso 5: Error */}
			{paso === 'error' && (
				<ErrorAlGuardar
					errorMessage={error ?? undefined}
					onVolver={() => {
						dispatch(setMensajeError(null));
						dispatch(setPaso('formulario'));
					}}
				/>
			)}
		</>
	);
};
