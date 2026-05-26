import { createBrowserRouter } from 'react-router';
import { AppLayout } from '@/app/layouts/AppLayout';
import { UiShowcase } from '@/app/__ui/UiShowcase';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { path: '__ui', element: <UiShowcase /> },
    ],
  },
]);
