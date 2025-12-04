import Home from './pages/Home';
import Templates from './pages/Templates';
import Editor from './pages/Editor';
import Vault from './pages/Vault';
import Settings from './pages/Settings';
import Login from './pages/Login';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
  requiresAuth?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Login',
    path: '/login',
    element: <Login />,
    requiresAuth: false
  },
  {
    name: 'Home',
    path: '/',
    element: <Home />,
    requiresAuth: true
  },
  {
    name: 'Templates',
    path: '/templates',
    element: <Templates />,
    requiresAuth: true
  },
  {
    name: 'Editor',
    path: '/editor',
    element: <Editor />,
    requiresAuth: true
  },
  {
    name: 'Vault',
    path: '/vault',
    element: <Vault />,
    requiresAuth: true
  },
  {
    name: 'Settings',
    path: '/settings',
    element: <Settings />,
    requiresAuth: true
  }
];

export default routes;
