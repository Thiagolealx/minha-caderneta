import { BellRing } from 'lucide-react';

export default function AlarmeOverlay({ tarefa, onDesligar }) {
  if (!tarefa) return null;

  return (
    <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-6 bg-capa-dark px-6 text-center">
      <div className="animate-ring flex h-24 w-24 items-center justify-center rounded-full bg-capa/40">
        <BellRing size={44} className="text-paper" />
      </div>
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-paper/60">Alarme · {tarefa.horario}</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-paper">{tarefa.titulo}</h2>
        {tarefa.descricao && <p className="mt-2 max-w-xs text-sm text-paper/70">{tarefa.descricao}</p>}
      </div>
      <button
        onClick={onDesligar}
        className="rounded-full bg-paper px-8 py-3 font-medium text-capa-dark shadow-lg active:scale-95"
      >
        Desligar alarme
      </button>
    </div>
  );
}
