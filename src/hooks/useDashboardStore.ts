import { useAppSelector } from '../app/hooks';

const useDashboardStore = () => {
	const { resources, resourceActive } = useAppSelector(
		(state) => state.dashboard
	);

	return { resources, resourceActive };
};

export default useDashboardStore;
