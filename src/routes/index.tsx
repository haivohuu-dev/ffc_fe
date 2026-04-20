import { createBrowserRouter } from 'react-router-dom';
import { PrivateRoute } from './PrivateRoute';
import App from '../App';

// Placeholder Pages
const Home = () => <div className="flex h-screen items-center justify-center text-3xl font-bold">Welcome to Dashboard</div>;
const Login = () => <div className="flex h-screen items-center justify-center text-3xl font-bold">Login Page</div>;
const Unauthorized = () => <div className="flex h-screen items-center justify-center text-3xl font-bold text-red-500">Unauthorized</div>;
const NotFound = () => <div className="flex h-screen items-center justify-center text-3xl font-bold">404 Not Found</div>;

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // App handles Context Providers and layout wrapper
    errorElement: <NotFound />,
    children: [
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'unauthorized',
        element: <Unauthorized />,
      },
      // Protected Routes
      {
        element: <PrivateRoute />,
        children: [
          {
            path: '/',
            element: <Home />,
          },
          // More protected modules can go here
        ],
      },
    ],
  },
]);
