import { Outlet } from 'react-router';
import { Container } from '@/shared/ui';

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <main className="flex min-h-screen items-center justify-center py-12">
        <Container size="sm">
          <Outlet />
        </Container>
      </main>
    </div>
  );
}
