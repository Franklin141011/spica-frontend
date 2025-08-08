import { JSX, useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout, setRedirectAfterLogin } from '../slices/authSlice';

interface PrivateRouteProps {
	isAuthenticated: boolean;
	children: JSX.Element;
}

export const PrivateRoute = ({ isAuthenticated, children }: PrivateRouteProps): JSX.Element => {
	const location = useLocation();
	const dispatch = useDispatch();
	const [shouldRedirect, setShouldRedirect] = useState(false);
	const [redirectToLogin, setRedirectToLogin] = useState(false);

	// Redireccionar si el usuario no está autenticado
	useEffect(() => {
		if (!isAuthenticated) {
			dispatch(setRedirectAfterLogin(location.pathname));
			setRedirectToLogin(true);
		}
	}, [isAuthenticated, location.pathname, dispatch]);

	// Forzar logout si está autenticado pero accede a ruta no permitida
	useEffect(() => {
		if (isAuthenticated && location.pathname !== '/descargar-ficha') {
			dispatch(logout());
			setShouldRedirect(true);
		}
	}, [isAuthenticated, location.pathname, dispatch]);

	if (redirectToLogin || shouldRedirect) {
		return <Navigate to="/auth/login" />;
	}

	return children;
};
