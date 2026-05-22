import { createBrowserRouter } from 'react-router';
import App from './App.jsx';
import Body from './components/Body.jsx';
import About from './components/About.jsx';
import RecipeInfo from './components/RecipeInfo.jsx';
import Error from './components/Error.jsx';
import Team from './components/Team.jsx';
export const appRouter = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        errorElement: <Error></Error>,
        children: [
            {
                path: '/',
                element: <Body />
            },
            {
                path: 'about',
                element: <About />
            },
            {
                path: 'recipeinfo/:recipeId',
                element: <RecipeInfo></RecipeInfo>
            },
            {
                path: 'team',
                element: <Team></Team>
            }
        ]
    }
]);