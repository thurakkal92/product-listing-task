import styled from 'styled-components';

const Container = styled('div')(({ theme }) => ({
	maxWidth: 1200,
	width: '100%',
	margin: '0 auto',
	padding: `0 ${theme.size(4)}`,
}));

export { Container };
