import { Box, Card, CardContent, Dialog } from '@mui/material';
import * as React from 'react';
import { Typography } from '../components/Typography';
import { Portfolio } from '../types/portfolio';
import { PencilIcon } from '../components/Icons';
import { EditDialog } from './edit-dialog';

interface PortfolioCardProps {
	portfolio: Portfolio;
	onRename: (id: string, newName: string) => void;
}

function ProductCard({ portfolio, onRename }: PortfolioCardProps) {
	const [isDialogOpen, setIsDialogOpen] = React.useState(false);

	const handleOpenDialog = () => {
		setIsDialogOpen(true);
	};

	const handleCloseDialog = () => {
		setIsDialogOpen(false);
	};

	const handleSave = (id: string, newName: string) => {
		onRename(id, newName);
	};

	return (
		<>
			<Card>
				<CardContent>
					<Box display='flex' alignItems='center' justifyContent='space-between' pb={2}>
						<Typography variant='h5' color='info'>
							{portfolio.name}
						</Typography>
						<Box pr={4} />
						<Box
							borderRadius={2}
							p={2}
							sx={{ cursor: 'pointer' }}
							data-testid='edit-button'
							onClick={handleOpenDialog}
							aria-label='Edit portfolio name'
						>
							<PencilIcon />
						</Box>
					</Box>
					<Typography variant='h3'>$125,430.50</Typography>
					<Box display='flex' alignItems='center' justifyContent='space-around' gap={4} pt={4}>
						<Box>
							<Typography color='subtle' variant='overline'>
								CASH ACCOUNT
							</Typography>
							<Typography variant='body2'>{portfolio.cashAccount}</Typography>
						</Box>
						<Box>
							<Typography color='subtle' variant='overline'>
								ACCOUNT NUMBER
							</Typography>
							<Typography variant='body2'>{portfolio.accountNumber}</Typography>
						</Box>
					</Box>
				</CardContent>
			</Card>

			<EditDialog
				isOpen={isDialogOpen}
				currentName={portfolio.name}
				portfolioId={portfolio.id}
				onClose={handleCloseDialog}
				onSave={handleSave}
			/>
		</>
	);
}

export default ProductCard;
