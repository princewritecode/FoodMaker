import { createBrowserRouter } from 'react-router';
import App from './App.jsx';
import Body from './components/Body.jsx';
import About from './components/About.jsx';

export const appRouter = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                element: <Body />
            },
            {
                path: 'about',
                element: <About />
            }
        ]
    }
]);