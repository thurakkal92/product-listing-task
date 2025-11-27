import { Dialog, DialogActions, DialogContent, DialogTitle, Box } from '@mui/material';
import { useState, useRef, useEffect } from 'react';
import { Button } from '../components/Button';
import { TextField } from '../components/TextField';

interface EditDialogProps {
	isOpen: boolean;
	portfolioId: string;
	currentName: string;
	onClose: () => void;
	onSave: (id: string, newName: string) => void;
}

export function EditDialog({ isOpen, portfolioId, currentName, onClose, onSave }: EditDialogProps) {
	const [editedName, setEditedName] = useState(currentName);
	const inputRef = useRef<HTMLInputElement | null>(null);
	useEffect(() => {
		if (isOpen && inputRef.current) {
			setEditedName(currentName);
			setTimeout(() => {
				inputRef.current?.focus();
				inputRef.current?.select();
			}, 100);
		}
	}, [isOpen, currentName]);

	const isNameChanged = editedName.trim() !== currentName && editedName.trim() !== '';

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		const trimmedName = editedName.trim();
		if (trimmedName && trimmedName !== currentName) {
			onSave(portfolioId, trimmedName);
			onClose();
		}
	};

	return (
		<Dialog
			fullWidth
			maxWidth='xs'
			open={isOpen}
			onClose={onClose}
			aria-labelledby='alert-dialog-title'
			aria-describedby='alert-dialog-description'
		>
			<form onSubmit={handleSubmit}>
				<DialogTitle id='alert-dialog-title'>Edit portfolio name</DialogTitle>
				<DialogContent>
					<div>
						<TextField
							label='Portfolio name'
							id='portfolio-name'
							type='text'
							fullWidth
							value={editedName}
							onChange={(e) => setEditedName(e.target.value)}
							data-testid='dialog-input'
						/>
					</div>
				</DialogContent>
				<DialogActions>
					<Box px={2} display='flex' gap={2} pb={2}>
						<Button data-testid='dialog-cancel-button' onClick={onClose} type='button'>
							Cancel
						</Button>
						<Button data-testid='dialog-save-button' disabled={!isNameChanged} type='submit' autoFocus>
							Save changes
						</Button>
					</Box>
				</DialogActions>
			</form>
		</Dialog>
	);
}
