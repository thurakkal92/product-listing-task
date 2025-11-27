import { Typography } from '../components/Typography';
import { Container } from '../components/Container';
import { Box } from '@mui/material';
import ProductListing from '../product-listing';

export default function HomePage() {
	return (
		<>
			<header></header>
			<main>
				<Box pt={10} />
				<Container>
					<Typography variant='h1' color='bold'>
						Your portfolios
					</Typography>
					<Box pt={1} />
					<Typography variant='body2' color='subtle'>
						Manage and track your portfolios
					</Typography>
					<Box pt={6} />
					<ProductListing />
				</Container>
				<Box pt={10} />
			</main>
			<footer></footer>
		</>
	);
}
