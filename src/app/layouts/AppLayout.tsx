import { Link, NavLink, Outlet } from 'react-router';
import { Container, Stack, Button, useTheme } from '@/shared/ui';
import { ROUTES } from '@/shared/config/routes';
import { Moon, Sun } from 'lucide-react';

export function AppLayout() {
  const { theme, toggle } = useTheme();
  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="border-b border-border">
        <Container>
          <Stack direction="row" align="center" justify="between" gap="md" className="py-3">
            <Link to={ROUTES.HOME} className="text-lg font-semibold">LMS</Link>
            <Stack as="nav" direction="row" gap="sm" align="center">
              <NavLink to={ROUTES.CATALOG} className="text-sm">Catalog</NavLink>
              <NavLink to={ROUTES.NOTES} className="text-sm">Notes</NavLink>
              <NavLink to={ROUTES.PROFILE} className="text-sm">Profile</NavLink>
              <Button variant="ghost" size="icon" onClick={toggle} aria-label="toggle theme">
                {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </Button>
            </Stack>
          </Stack>
        </Container>
      </header>
      <main className="py-6">
        <Container>
          <Outlet />
        </Container>
      </main>
    </div>
  );
}
