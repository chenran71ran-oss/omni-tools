import { createRoot } from 'react-dom/client';
import 'tailwindcss/tailwind.css';
import App from 'components/App';
import { loader } from '@monaco-editor/react';

loader.config({ paths: { vs: '/vendor/vs' } });

const container = document.getElementById('root') as HTMLDivElement;
const root = createRoot(container);

root.render(<App />);
