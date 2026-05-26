import { Outlet } from 'react-router';

export function LessonPlayerLayout() {
  return (
    <div className="grid min-h-screen grid-cols-[1fr_320px] bg-bg text-fg">
      <main className="overflow-auto p-6">
        <Outlet />
      </main>
      <aside className="border-l border-border p-4">
        <div className="text-sm text-muted">Lesson navigation</div>
      </aside>
    </div>
  );
}
