// Feedback toasts (frontend-design.md §4: useToast context over DS Toast).
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { Toast } from '../ds';

type T = { tone?: 'success' | 'error' | 'warning' | 'info'; title: ReactNode; message?: ReactNode };
const Ctx = createContext<(t: T) => void>(() => {});
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<(T & { id: number })[]>([]);
  const push = useCallback((t: T) => {
    const id = Date.now() + Math.random();
    setItems((xs) => [...xs, { ...t, id }]);
    setTimeout(() => setItems((xs) => xs.filter((x) => x.id !== id)), 6000);
  }, []);
  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="pt-toasts" aria-live="polite">
        {items.map((t) => <Toast key={t.id} tone={t.tone ?? 'success'} title={t.title} message={t.message} onClose={() => setItems((xs) => xs.filter((x) => x.id !== t.id))} />)}
      </div>
    </Ctx.Provider>
  );
}
