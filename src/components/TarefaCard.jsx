import { Bell, BellRing, Volume2, Pencil, Trash2, Repeat } from 'lucide-react';

const CORES_IMPORTANCIA = {
  baixa: { barra: 'bg-baixa', texto: 'text-baixa', label: 'Baixa' },
  media: { barra: 'bg-media', texto: 'text-media', label: 'Média' },
  alta: { barra: 'bg-alta', texto: 'text-alta', label: 'Alta' },
};

const ICONE_ALERTA = {
  notificacao: Bell,
  alarme: Volume2,
  ambos: BellRing,
  nenhum: null,
};

export default function TarefaCard({ tarefa, onToggle, onEditar, onExcluir }) {
  const cor = CORES_IMPORTANCIA[tarefa.importancia] || CORES_IMPORTANCIA.media;
  const IconeAlerta = ICONE_ALERTA[tarefa.alerta];
  const concluida = tarefa._concluidaHoje;

  return (
    <div
      className={`group relative flex gap-3 rounded-lg border border-line/70 bg-paper/60 pl-0 pr-3 py-3 shadow-sm transition-opacity ${
        concluida ? 'opacity-60' : ''
      }`}
    >
      <div className={`w-1.5 rounded-l-lg ${cor.barra} shrink-0`} aria-hidden="true" />

      <button
        onClick={() => onToggle(tarefa)}
        aria-label={concluida ? 'Marcar como não feita' : 'Marcar como feita'}
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          concluida ? 'border-capa bg-capa text-paper' : 'border-ink-faint text-transparent'
        }`}
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
          <path d="M3 8.5L6.2 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-[15px] font-semibold text-ink-soft tabular-nums">{tarefa.horario}</span>
          <h3 className={`truncate font-display text-base font-medium text-ink ${concluida ? 'line-through decoration-2 decoration-ink-faint' : ''}`}>
            {tarefa.titulo}
          </h3>
        </div>
        {tarefa.descricao && (
          <p className={`mt-0.5 text-sm text-ink-soft ${concluida ? 'line-through decoration-ink-faint' : ''}`}>
            {tarefa.descricao}
          </p>
        )}
        <div className="mt-1.5 flex items-center gap-3 text-xs text-ink-faint">
          <span className={`font-medium ${cor.texto}`}>{cor.label}</span>
          {tarefa.repeticao !== 'nao_repete' && (
            <span className="flex items-center gap-1">
              <Repeat size={12} />
              {tarefa.repeticao === 'diaria' && 'Diária'}
              {tarefa.repeticao === 'semanal' && 'Semanal'}
              {tarefa.repeticao === 'dias_especificos' && 'Dias específicos'}
            </span>
          )}
          {IconeAlerta && (
            <span className="flex items-center gap-1">
              <IconeAlerta size={12} />
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 flex-col gap-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 sm:opacity-100">
        <button
          onClick={() => onEditar(tarefa)}
          aria-label="Editar tarefa"
          className="rounded p-1.5 text-ink-faint hover:bg-paper-deep hover:text-ink"
        >
          <Pencil size={15} />
        </button>
        <button
          onClick={() => onExcluir(tarefa)}
          aria-label="Excluir tarefa"
          className="rounded p-1.5 text-ink-faint hover:bg-paper-deep hover:text-alta"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
