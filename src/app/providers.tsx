import { type ReactNode, useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { createQueryClient } from '@/shared/api';
import { ThemeProvider, ToastProvider, Tooltip } from '@/shared/ui';
import { RootErrorBoundary } from './error/RootErrorBoundary';

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => createQueryClient());

  return (
    <RootErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <Tooltip.Provider>
            <ToastProvider>{children}</ToastProvider>
          </Tooltip.Provider>
        </ThemeProvider>
      </QueryClientProvider>
    </RootErrorBoundary>
  );
}
