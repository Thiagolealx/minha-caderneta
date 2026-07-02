import { Sun, CalendarDays, LayoutGrid } from 'lucide-react';

const ABAS = [
  { id: 'dia', label: 'Dia', Icone: Sun },
  { id: 'semana', label: 'Semana', Icone: CalendarDays },
  { id: 'mes', label: 'Mês', Icone: LayoutGrid },
];

export default function NavegacaoInferior({ abaAtiva, onMudarAba }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-md">
        {ABAS.map(({ id, label, Icone }) => (
          <button
            key={id}
            onClick={() => onMudarAba(id)}
            className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs font-medium transition-colors ${
              abaAtiva === id ? 'text-capa' : 'text-ink-faint'
            }`}
          >
            <Icone size={20} strokeWidth={abaAtiva === id ? 2.4 : 1.8} />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
