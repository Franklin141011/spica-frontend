import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { JSX } from 'react';
import { IAlert } from '../interfaces/alert';

interface IResource {
	id: string;
	label: string;
	element?: (() => JSX.Element) | null;
}

interface IDashboardState {
	resources: IResource[];
	resourceActive?: IResource;
	alert?: IAlert;
	loading?: boolean;
}

const initialState: IDashboardState = {
	resources: [
		{
			id: 'convocatorias',
			label: 'Convocatorias',
		},
		{
			id: 'cursos',
			label: 'Cursos',
		},
		{
			id: 'terminos',
			label: 'Términos',
		},
		{
			id: 'ficha',
			label: 'Formulario',
		},
	],
	resourceActive: {
		id: 'convocatorias',
		label: 'Convocatorias',
	},
};

const dashboardSlice = createSlice({
	name: 'dashboard',
	initialState,
	reducers: {
		block: (state) => ({
			...state,
			loading: true,
		}),
		unblock: (state) => ({
			...state,
			loading: false,
		}),
		setAlert: (state, action: PayloadAction<IAlert>) => ({
			...state,
			alert: action.payload,
		}),
		cleanAlert: (state) => {
			const { alert, ...rest } = state;
			return { ...rest };
		},
		setResourceActive: (state, action: PayloadAction<string>) => ({
			...state,
			resourceActive: state.resources.find((resource) => resource.id === action.payload),
		}),
		resetDashboard: () => initialState,
	},
});

export const { block, unblock, setAlert, cleanAlert, setResourceActive, resetDashboard } =
	dashboardSlice.actions;

export default dashboardSlice.reducer;
