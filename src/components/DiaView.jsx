import { ChevronLeft, ChevronRight, CalendarClock, Plus } from 'lucide-react';
import { format, addDays, isToday } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import TarefaCard from './TarefaCard';

export default function DiaView({ data, onMudarData, tarefas, onToggle, onEditar, onExcluir, onNovaTarefa }) {
  const tituloData = format(data, "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR });
  const tituloCapitalizado = tituloData.charAt(0).toUpperCase() + tituloData.slice(1);
  const concluidas = tarefas.filter((t) => t._concluidaHoje).length;

  return (
    <div className="flex h-full flex-col">
      <div className="torn-edge border-b border-line/70 bg-paper-deep/40 px-5 pb-4 pt-3">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onMudarData(addDays(data, -1))}
            aria-label="Dia anterior"
            className="rounded-full p-2 text-ink-soft hover:bg-paper-deep"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="text-center">
            <p className="font-display text-[17px] font-semibold leading-tight text-ink">{tituloCapitalizado}</p>
            {isToday(data) && (
              <span className="mt-1 inline-block rounded-full bg-capa/10 px-2 py-0.5 text-[11px] font-medium text-capa">
                Hoje
              </span>
            )}
          </div>
          <button
            onClick={() => onMudarData(addDays(data, 1))}
            aria-label="Próximo dia"
            className="rounded-full p-2 text-ink-soft hover:bg-paper-deep"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        {tarefas.length > 0 && (
          <p className="mt-2 text-center text-xs text-ink-faint">
            {concluidas} de {tarefas.length} concluída{tarefas.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      <div className="ruled-paper flex-1 overflow-y-auto px-4 py-4">
        {tarefas.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 pb-16 text-center text-ink-faint">
            <CalendarClock size={40} strokeWidth={1.5} />
            <p className="max-w-[220px] text-sm">Nenhuma tarefa por aqui. Bora escrever algo nessa página?</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {tarefas.map((tarefa) => (
              <TarefaCard key={tarefa.id} tarefa={tarefa} onToggle={onToggle} onEditar={onEditar} onExcluir={onExcluir} />
            ))}
          </div>
        )}
      </div>

      <button
        onClick={onNovaTarefa}
        aria-label="Nova tarefa"
        className="fixed bottom-20 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-capa text-paper shadow-lg transition-transform active:scale-95 sm:bottom-6"
      >
        <Plus size={26} />
      </button>
    </div>
  );
}
