import { ChevronLeft, ChevronRight } from 'lucide-react';
import { startOfWeek, addDays, addWeeks, format, isToday, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function SemanaView({ data, onMudarData, contagemPorData, onSelecionarDia }) {
  const inicio = startOfWeek(data, { weekStartsOn: 0 });
  const dias = Array.from({ length: 7 }, (_, i) => addDays(inicio, i));
  const contagens = contagemPorData(dias);

  const rotuloSemana = `${format(inicio, 'dd MMM', { locale: ptBR })} – ${format(addDays(inicio, 6), 'dd MMM', { locale: ptBR })}`;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-line/70 bg-paper-deep/40 px-5 py-3">
        <button
          onClick={() => onMudarData(addWeeks(data, -1))}
          aria-label="Semana anterior"
          className="rounded-full p-2 text-ink-soft hover:bg-paper-deep"
        >
          <ChevronLeft size={20} />
        </button>
        <p className="font-display text-[15px] font-semibold text-ink">{rotuloSemana}</p>
        <button
          onClick={() => onMudarData(addWeeks(data, 1))}
          aria-label="Próxima semana"
          className="rounded-full p-2 text-ink-soft hover:bg-paper-deep"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="flex flex-col gap-2">
          {dias.map((dia) => {
            const iso = format(dia, 'yyyy-MM-dd');
            const c = contagens[iso] || { total: 0, concluidas: 0 };
            const progresso = c.total > 0 ? c.concluidas / c.total : 0;
            return (
              <button
                key={iso}
                onClick={() => onSelecionarDia(dia)}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                  isToday(dia) ? 'border-capa bg-capa/5' : 'border-line/70 bg-paper/50'
                }`}
              >
                <div className="w-14 shrink-0 text-center">
                  <p className="text-[11px] uppercase tracking-wide text-ink-faint">
                    {format(dia, 'EEE', { locale: ptBR })}
                  </p>
                  <p className={`font-display text-xl font-semibold ${isToday(dia) ? 'text-capa' : 'text-ink'}`}>
                    {format(dia, 'd')}
                  </p>
                </div>

                <div className="min-w-0 flex-1">
                  {c.total === 0 ? (
                    <p className="text-sm text-ink-faint">Sem tarefas</p>
                  ) : (
                    <>
                      <p className="text-sm text-ink-soft">
                        {c.concluidas} de {c.total} concluída{c.total !== 1 ? 's' : ''}
                      </p>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-paper-deep">
                        <div
                          className="h-full rounded-full bg-capa transition-all"
                          style={{ width: `${progresso * 100}%` }}
                        />
                      </div>
                    </>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
