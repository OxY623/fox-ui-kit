import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders the workspace dashboard and switches themes', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /хороший день для больших идей/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /включить тёмную тему/i }));

  expect(screen.getByRole('button', { name: /включить светлую тему/i })).toBeInTheDocument();
  expect(document.querySelector('.workspace')).toHaveClass('theme-dark');
});
