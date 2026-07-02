import { useState, useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

const DIAS_SEMANA = [
  { valor: 0, label: 'D' },
  { valor: 1, label: 'S' },
  { valor: 2, label: 'T' },
  { valor: 3, label: 'Q' },
  { valor: 4, label: 'Q' },
  { valor: 5, label: 'S' },
  { valor: 6, label: 'S' },
];

const IMPORTANCIAS = [
  { valor: 'baixa', label: 'Baixa', cor: 'bg-baixa' },
  { valor: 'media', label: 'Média', cor: 'bg-media' },
  { valor: 'alta', label: 'Alta', cor: 'bg-alta' },
];

const ALERTAS = [
  { valor: 'ambos', label: 'Notificação + alarme' },
  { valor: 'notificacao', label: 'Só notificação' },
  { valor: 'alarme', label: 'Só alarme sonoro' },
  { valor: 'nenhum', label: 'Nenhum' },
];

const DURACOES = [
  { valor: 'indefinido', label: 'Sem limite' },
  { valor: '15dias', label: '15 dias' },
  { valor: '30dias', label: '30 dias' },
  { valor: '6meses', label: '6 meses' },
  { valor: '1ano', label: '1 ano' },
];

function valoresIniciais(dataPadrao) {
  return {
    titulo: '',
    descricao: '',
    importancia: 'media',
    data: dataPadrao || format(new Date(), 'yyyy-MM-dd'),
    horario: '09:00',
    repeticao: 'nao_repete',
    duracaoFim: 'indefinido',
    diasSemana: [],
    alerta: 'ambos',
  };
}

export default function TarefaForm({ aberto, onFechar, onSalvar, onExcluir, onExcluirOcorrencia, tarefaEditando, dataPadrao }) {
  const [dados, setDados] = useState(() => valoresIniciais(dataPadrao));
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (!aberto) return;
    if (tarefaEditando) {
      setDados({
        titulo: tarefaEditando.titulo,
        descricao: tarefaEditando.descricao || '',
        importancia: tarefaEditando.importancia,
        data: tarefaEditando.data,
        horario: tarefaEditando.horario,
        repeticao: tarefaEditando.repeticao,
        duracaoFim: tarefaEditando.duracaoFim || 'indefinido',
        diasSemana: tarefaEditando.diasSemana || [],
        alerta: tarefaEditando.alerta,
      });
    } else {
      setDados(valoresIniciais(dataPadrao));
    }
    setErro('');
  }, [aberto, tarefaEditando, dataPadrao]);

  if (!aberto) return null;

  function atualizar(campo, valor) {
    setDados((prev) => ({ ...prev, [campo]: valor }));
  }

  function alternarDiaSemana(valor) {
    setDados((prev) => {
      const jaTem = prev.diasSemana.includes(valor);
      return {
        ...prev,
        diasSemana: jaTem ? prev.diasSemana.filter((d) => d !== valor) : [...prev.diasSemana, valor].sort(),
      };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!dados.titulo.trim()) {
      setErro('Dá um título pra essa tarefa.');
      return;
    }
    if (!dados.data || !dados.horario) {
      setErro('Data e horário são obrigatórios.');
      return;
    }
    if (dados.repeticao === 'dias_especificos' && dados.diasSemana.length === 0) {
      setErro('Escolhe pelo menos um dia da semana.');
      return;
    }
    onSalvar(dados);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 sm:items-center sm:p-4">
      <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-paper shadow-xl sm:max-w-md sm:rounded-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-line bg-paper px-5 py-4">
          <h2 className="font-display text-lg font-semibold text-ink">
            {tarefaEditando ? 'Editar tarefa' : 'Nova tarefa'}
          </h2>
          <button onClick={onFechar} aria-label="Fechar" className="rounded-full p-1.5 text-ink-soft hover:bg-paper-deep">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-5 py-5">
          <div>
            <label className="mb-1 block text-sm font-medium text-ink-soft">Título</label>
            <input
              autoFocus
              type="text"
              value={dados.titulo}
              onChange={(e) => atualizar('titulo', e.target.value)}
              placeholder="Ex: Correr"
              className="w-full rounded-lg border border-line bg-white/60 px-3 py-2.5 text-ink outline-none focus:border-capa"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-ink-soft">Descrição (opcional)</label>
            <textarea
              value={dados.descricao}
              onChange={(e) => atualizar('descricao', e.target.value)}
              placeholder="Detalhes da tarefa..."
              rows={2}
              className="w-full resize-none rounded-lg border border-line bg-white/60 px-3 py-2.5 text-ink outline-none focus:border-capa"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-ink-soft">Data</label>
              <input
                type="date"
                value={dados.data}
                onChange={(e) => atualizar('data', e.target.value)}
                className="w-full rounded-lg border border-line bg-white/60 px-3 py-2.5 text-ink outline-none focus:border-capa"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink-soft">Horário</label>
              <input
                type="time"
                value={dados.horario}
                onChange={(e) => atualizar('horario', e.target.value)}
                className="w-full rounded-lg border border-line bg-white/60 px-3 py-2.5 text-ink outline-none focus:border-capa"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-soft">Importância</label>
            <div className="flex gap-2">
              {IMPORTANCIAS.map((op) => (
                <button
                  type="button"
                  key={op.valor}
                  onClick={() => atualizar('importancia', op.valor)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border py-2 text-sm font-medium transition-colors ${
                    dados.importancia === op.valor
                      ? 'border-ink bg-paper-deep text-ink'
                      : 'border-line text-ink-soft'
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${op.cor}`} />
                  {op.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-soft">Repetição</label>
            <select
              value={dados.repeticao}
              onChange={(e) => atualizar('repeticao', e.target.value)}
              className="w-full rounded-lg border border-line bg-white/60 px-3 py-2.5 text-ink outline-none focus:border-capa"
            >
              <option value="nao_repete">Não repete</option>
              <option value="diaria">Diária</option>
              <option value="semanal">Semanal (mesmo dia)</option>
              <option value="dias_especificos">Dias específicos da semana</option>
            </select>
            {dados.repeticao === 'dias_especificos' && (
              <div className="mt-2 flex gap-1.5">
                {DIAS_SEMANA.map((d) => (
                  <button
                    type="button"
                    key={d.valor}
                    onClick={() => alternarDiaSemana(d.valor)}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-medium ${
                      dados.diasSemana.includes(d.valor)
                        ? 'border-capa bg-capa text-paper'
                        : 'border-line text-ink-soft'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            )}
            {dados.repeticao !== 'nao_repete' && (
              <div className="mt-3">
                <p className="mb-1.5 text-xs font-medium text-ink-soft">Repetir por quanto tempo?</p>
                <div className="flex gap-1.5">
                  {DURACOES.map((op) => (
                    <button
                      type="button"
                      key={op.valor}
                      onClick={() => atualizar('duracaoFim', op.valor)}
                      className={`flex-1 rounded-lg border py-1.5 text-xs font-medium transition-colors ${
                        dados.duracaoFim === op.valor
                          ? 'border-capa bg-capa text-paper'
                          : 'border-line text-ink-soft hover:border-ink-soft'
                      }`}
                    >
                      {op.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-soft">Tipo de alerta</label>
            <div className="flex flex-col gap-1.5">
              {ALERTAS.map((op) => (
                <label
                  key={op.valor}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm ${
                    dados.alerta === op.valor ? 'border-ink bg-paper-deep' : 'border-line'
                  }`}
                >
                  <input
                    type="radio"
                    name="alerta"
                    value={op.valor}
                    checked={dados.alerta === op.valor}
                    onChange={(e) => atualizar('alerta', e.target.value)}
                    className="accent-capa"
                  />
                  {op.label}
                </label>
              ))}
            </div>
          </div>

          {erro && <p className="text-sm font-medium text-alta">{erro}</p>}

          {tarefaEditando && tarefaEditando.repeticao !== 'nao_repete' && (
            <div className="flex gap-2 rounded-lg border border-line bg-paper-deep px-3 py-2.5">
              <Trash2 size={15} className="mt-0.5 shrink-0 text-alta" />
              <div className="flex flex-1 flex-col gap-1.5">
                <p className="text-xs font-medium text-ink-soft">Excluir esta tarefa recorrente:</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onExcluirOcorrencia(tarefaEditando)}
                    className="flex-1 rounded-md border border-line py-1.5 text-xs font-medium text-ink-soft hover:border-alta hover:text-alta"
                  >
                    Só esta ocorrência
                  </button>
                  <button
                    type="button"
                    onClick={() => onExcluir(tarefaEditando)}
                    className="flex-1 rounded-md border border-alta/40 bg-alta/10 py-1.5 text-xs font-medium text-alta hover:bg-alta/20"
                  >
                    Todas as ocorrências
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="mt-1 flex gap-2">
            {tarefaEditando && tarefaEditando.repeticao === 'nao_repete' && (
              <button
                type="button"
                onClick={() => onExcluir(tarefaEditando)}
                aria-label="Excluir tarefa"
                className="flex items-center justify-center rounded-lg border border-line px-3.5 text-alta hover:bg-paper-deep"
              >
                <Trash2 size={18} />
              </button>
            )}
            <button
              type="submit"
              className="flex-1 rounded-lg bg-capa py-2.5 font-medium text-paper transition-colors hover:bg-capa-dark"
            >
              {tarefaEditando ? 'Salvar alterações' : 'Adicionar à caderneta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
