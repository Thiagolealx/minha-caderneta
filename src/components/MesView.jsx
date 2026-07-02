import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  format,
  isToday,
  isSameMonth,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

const DIAS_LABEL = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

export default function MesView({ data, onMudarData, contagemPorData, onSelecionarDia }) {
  const inicioMes = startOfMonth(data);
  const fimMes = endOfMonth(data);
  const inicioGrade = startOfWeek(inicioMes, { weekStartsOn: 0 });
  const fimGrade = endOfWeek(fimMes, { weekStartsOn: 0 });

  const dias = [];
  let cursor = inicioGrade;
  while (cursor <= fimGrade) {
    dias.push(cursor);
    cursor = addDays(cursor, 1);
  }

  const contagens = contagemPorData(dias);
  const tituloMes = format(data, 'MMMM yyyy', { locale: ptBR });
  const tituloCapitalizado = tituloMes.charAt(0).toUpperCase() + tituloMes.slice(1);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-line/70 bg-paper-deep/40 px-5 py-3">
        <button
          onClick={() => onMudarData(addMonths(data, -1))}
          aria-label="Mês anterior"
          className="rounded-full p-2 text-ink-soft hover:bg-paper-deep"
        >
          <ChevronLeft size={20} />
        </button>
        <p className="font-display text-[15px] font-semibold text-ink">{tituloCapitalizado}</p>
        <button
          onClick={() => onMudarData(addMonths(data, 1))}
          aria-label="Próximo mês"
          className="rounded-full p-2 text-ink-soft hover:bg-paper-deep"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-medium uppercase tracking-wide text-ink-faint">
          {DIAS_LABEL.map((d, i) => (
            <div key={i}>{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-1">
          {dias.map((dia) => {
            const iso = format(dia, 'yyyy-MM-dd');
            const c = contagens[iso] || { total: 0, concluidas: 0 };
            const dentroDoMes = isSameMonth(dia, data);
            const tudoFeito = c.total > 0 && c.concluidas === c.total;

            return (
              <button
                key={iso}
                onClick={() => onSelecionarDia(dia)}
                className="flex flex-col items-center gap-1 py-1.5"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full font-display text-[15px] transition-colors ${
                    isToday(dia)
                      ? 'bg-capa font-semibold text-paper'
                      : dentroDoMes
                      ? 'text-ink'
                      : 'text-ink-faint/50'
                  }`}
                >
                  {format(dia, 'd')}
                </span>
                <span className="flex h-1.5 items-center gap-0.5">
                  {c.total > 0 && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        tudoFeito ? 'bg-baixa' : isToday(dia) ? 'bg-capa' : 'bg-ochre'
                      }`}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
