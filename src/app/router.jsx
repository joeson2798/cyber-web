import { createBrowserRouter } from 'react-router-dom';
import HomePage from '../features/home/HomePage';
import Layout from '../components/layout/Layout';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: 'about',
                element: <div>About Page Placeholder</div>,
            },
            {
                path: 'publication',
                element: <div>Publication Page Placeholder</div>,
            },
            {
                path: 'membership',
                element: <div>Membership Page Placeholder</div>,
            },
        ],
    },
]);

export default router;
