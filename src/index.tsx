import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import reportWebVitals from './reportWebVitals';

const cont = document.getElementById('root');
const root = createRoot(cont!);
root.render(<App />);

reportWebVitals(console.log);
