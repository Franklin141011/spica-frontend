import { JSX, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../app/store';
import { clearRedirectAfterLogin } from '../slices/authSlice';

interface PublicRouteProps {
	isAuthenticated: boolean;
	children: JSX.Element;
}

export const PublicRoute = ({ isAuthenticated, children }: PublicRouteProps): JSX.Element => {
	const dispatch = useDispatch();
	const redirectAfterLogin = useSelector((state: RootState) => state.auth.redirectAfterLogin);
	const [shouldRedirect, setShouldRedirect] = useState(false);

	useEffect(() => {
		if (isAuthenticated) {
			dispatch(clearRedirectAfterLogin());
			setShouldRedirect(true);
		}
	}, [isAuthenticated, dispatch]);

	if (shouldRedirect) {
		const redirectPath = redirectAfterLogin || '/descargar-ficha';
		return <Navigate to={redirectPath} />;
	}

	return children;
};
