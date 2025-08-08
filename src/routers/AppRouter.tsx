import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../app/store';

import { PublicRoute } from './PublicRoute';
import { PrivateRoute } from './PrivateRoute';
import { AuthRouter } from './AuthRouter';

import { HomePage } from '../pages/Home';
import { CursosPage } from '../pages/Cursos';
import { SignupPage } from '../pages/Singup';
import { DescargarFichaPage } from '../pages/DescargarFicha';

export const AppRouter = () => {
	const isAuthenticated = useSelector(
		(state: RootState) => state.auth.isAuthenticated
	);

	return (
		<BrowserRouter>
			<Routes>
				{/* Rutas públicas de autenticación */}
				<Route
					path="/auth/*"
					element={
						<PublicRoute isAuthenticated={isAuthenticated}>
							<AuthRouter />
						</PublicRoute>
					}
				/>

				{/* Rutas públicas */}
				<Route path="/" element={<HomePage />} />
				<Route path="/cursos" element={<CursosPage />} />
				<Route path="/signup" element={<SignupPage />} />

				{/* Ruta privada protegida */}
				<Route
					path="/descargar-ficha"
					element={
						<PrivateRoute isAuthenticated={isAuthenticated}>
							<DescargarFichaPage />
						</PrivateRoute>
					}
				/>

				{/* Ruta por defecto */}
				<Route path="*" element={<Navigate to="/" />} />
			</Routes>
		</BrowserRouter>
	);
};
