import useDashboardStore from '../hooks/useDashboardStore';
import { getResourceById } from '../helpers/getResourceById';

export const HomePage = () => {
	let { resourceActive } = useDashboardStore();

	if (resourceActive) {
		resourceActive = {
			...resourceActive,
			element: getResourceById(resourceActive.id),
		};
	}

	return (
		<div>
			{/* Renderizar el elemento si existe */}
			{resourceActive?.element ? (
				<resourceActive.element />
			) : (
				<p>Cargando...</p>
			)}
		</div>
	);
};
