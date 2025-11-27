import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProductListing from './index';
import { MOCK_PORTFOLIO } from '../constants';
import { ThemeProvider } from 'styled-components';
import theme from '../theme';

const STORAGE_KEY = 'portfolio_names';

beforeEach(() => {
	localStorage.clear();
	jest.clearAllMocks();
});

describe('ProductListing', () => {
	test('renders portfolios from MOCK_PORTFOLIO by default', () => {
		render(
			<ThemeProvider theme={theme}>
				<ProductListing />
			</ThemeProvider>
		);

		MOCK_PORTFOLIO.forEach((portfolio) => {
			// Portfolio name is rendered inside Typography variant="h5"
			expect(screen.getByText(portfolio.name)).toBeInTheDocument();
		});

		// Also check ProductCard count via edit button test-id
		const editButtons = screen.getAllByTestId('edit-button');
		expect(editButtons).toHaveLength(MOCK_PORTFOLIO.length);
	});

	test('uses names from localStorage if available', () => {
		const overriddenName = 'Custom Portfolio Name';

		const first = MOCK_PORTFOLIO[0];
		const storedNames = {
			[first.id]: overriddenName,
		};

		localStorage.setItem(STORAGE_KEY, JSON.stringify(storedNames));

		render(
			<ThemeProvider theme={theme}>
				<ProductListing />
			</ThemeProvider>
		);

		// Custom name from localStorage should be shown
		expect(screen.getByText(overriddenName)).toBeInTheDocument();
	});

	test('rename flow updates UI and localStorage', async () => {
		const first = MOCK_PORTFOLIO[0];
		const newName = 'Renamed Portfolio';

		render(
			<ThemeProvider theme={theme}>
				<ProductListing />
			</ThemeProvider>
		);

		// Open edit dialog for the first portfolio
		const editButtons = screen.getAllByTestId('edit-button');
		fireEvent.click(editButtons[0]);

		// Dialog should appear
		const input = screen.getByTestId('dialog-input');
		expect(input).toBeInTheDocument();

		// Change name
		fireEvent.change(input, { target: { value: newName } });

		const saveButton = screen.getByTestId('dialog-save-button');
		expect(saveButton).toBeEnabled();

		fireEvent.click(saveButton);

		// Name in UI should be updated
		await waitFor(() => {
			expect(screen.getByText(newName)).toBeInTheDocument();
		});

		// LocalStorage should contain updated name
		const stored = localStorage.getItem(STORAGE_KEY);
		expect(stored).not.toBeNull();

		const parsed = JSON.parse(stored as string) as Record<string, string>;
		expect(parsed[first.id]).toBe(newName);
	});
});
