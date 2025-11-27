import * as React from 'react';
import { Portfolio } from '../types/portfolio';
import { MOCK_PORTFOLIO } from '../constants';
import ProductCard from './product-card';
import { Box } from '@mui/material';

const STORAGE_KEY = 'portfolio_names';

function getInitialPortfolios(): Portfolio[] {
	if (typeof window === 'undefined') {
		return MOCK_PORTFOLIO;
	}

	try {
		const storedNames = localStorage.getItem(STORAGE_KEY);
		if (storedNames) {
			const parsedNames = JSON.parse(storedNames) as Record<string, string>;
			return MOCK_PORTFOLIO.map((portfolio) => ({
				...portfolio,
				name: parsedNames[portfolio.id] || portfolio.name,
			}));
		}
	} catch (error) {
		console.error('Failed to parse stored portfolio names:', error);
	}

	return MOCK_PORTFOLIO;
}

function ProductListing() {
	const [portfolios, setPortfolios] = React.useState<Portfolio[]>(getInitialPortfolios());

	React.useEffect(() => {
		const storedNames = localStorage.getItem(STORAGE_KEY);
		if (storedNames) {
			try {
				const parsedNames = JSON.parse(storedNames) as Record<string, string>;
				setPortfolios((prevPortfolios) =>
					prevPortfolios.map((portfolio) => ({
						...portfolio,
						name: parsedNames[portfolio.id] || portfolio.name,
					}))
				);
			} catch (error) {
				console.error('Failed to parse stored portfolio names:', error);
			}
		}
	}, []);

	const handleRename = (id: string, newName: string) => {
		setPortfolios((prevPortfolios) => {
			const updatedPortfolios = prevPortfolios.map((portfolio) =>
				portfolio.id === id ? { ...portfolio, name: newName } : portfolio
			);

			const portfolioNames = updatedPortfolios.reduce((acc, portfolio) => {
				acc[portfolio.id] = portfolio.name;
				return acc;
			}, {} as Record<string, string>);
			localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioNames));

			return updatedPortfolios;
		});
	};

	return (
		<Box display='flex' gap={4}>
			{portfolios.map((portfolio) => (
				<ProductCard onRename={handleRename} key={portfolio.id} portfolio={portfolio} />
			))}
		</Box>
	);
}

export default ProductListing;
