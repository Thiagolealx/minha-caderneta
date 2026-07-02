import { useState, useEffect, useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { format, parseISO, addDays, addMonths, addYears } from 'date-fns';
import { carregarTarefas, salvarTarefas } from '../lib/storage';
import { ocorreNaData } from '../lib/recorrencia';

function calcularDataFim(dataInicio, duracaoFim) {
  if (!duracaoFim || duracaoFim === 'indefinido') return undefined;
  const base = parseISO(dataInicio);
  if (duracaoFim === '15dias') return format(addDays(base, 15), 'yyyy-MM-dd');
  if (duracaoFim === '30dias') return format(addDays(base, 30), 'yyyy-MM-dd');
  if (duracaoFim === '6meses') return format(addMonths(base, 6), 'yyyy-MM-dd');
  if (duracaoFim === '1ano') return format(addYears(base, 1), 'yyyy-MM-dd');
  return undefined;
}

export function useTarefas() {
  const [tarefas, setTarefas] = useState(() => carregarTarefas());

  useEffect(() => {
    salvarTarefas(tarefas);
  }, [tarefas]);

  const criarTarefa = useCallback((dados) => {
    const repeticao = dados.repeticao || 'nao_repete';
    const duracaoFim = repeticao !== 'nao_repete' ? (dados.duracaoFim || 'indefinido') : undefined;
    const nova = {
      id: uuidv4(),
      titulo: dados.titulo,
      descricao: dados.descricao || '',
      importancia: dados.importancia || 'media',
      data: dados.data,
      horario: dados.horario,
      repeticao,
      duracaoFim,
      dataFim: repeticao !== 'nao_repete' ? calcularDataFim(dados.data, duracaoFim) : undefined,
      diasSemana: repeticao === 'dias_especificos' ? (dados.diasSemana || []) : undefined,
      alerta: dados.alerta || 'nenhum',
      concluida: false,
      concluidas: {},
      excluidas: {},
    };
    setTarefas((prev) => [...prev, nova]);
    return nova;
  }, []);

  const atualizarTarefa = useCallback((id, dados) => {
    const repeticao = dados.repeticao || 'nao_repete';
    const duracaoFim = repeticao !== 'nao_repete' ? (dados.duracaoFim || 'indefinido') : undefined;
    setTarefas((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              ...dados,
              repeticao,
              duracaoFim,
              dataFim: repeticao !== 'nao_repete' ? calcularDataFim(dados.data, duracaoFim) : undefined,
              diasSemana: repeticao === 'dias_especificos' ? (dados.diasSemana || t.diasSemana || []) : undefined,
            }
          : t
      )
    );
  }, []);

  const excluirTarefa = useCallback((id) => {
    setTarefas((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Exclui apenas uma ocorrência específica de uma tarefa recorrente.
  const excluirOcorrencia = useCallback((id, dataISO) => {
    setTarefas((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const excluidas = { ...(t.excluidas || {}), [dataISO]: true };
        return { ...t, excluidas };
      })
    );
  }, []);

  // Alterna conclusão para uma ocorrência específica (data).
  const alternarConcluida = useCallback((id, dataISO) => {
    setTarefas((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        if (t.repeticao === 'nao_repete') {
          return { ...t, concluida: !t.concluida };
        }
        const concluidas = { ...(t.concluidas || {}) };
        concluidas[dataISO] = !concluidas[dataISO];
        return { ...t, concluidas };
      })
    );
  }, []);

  const estaConcluidaEm = useCallback((tarefa, dataISO) => {
    if (tarefa.repeticao === 'nao_repete') return !!tarefa.concluida;
    return !!(tarefa.concluidas || {})[dataISO];
  }, []);

  // Retorna as tarefas (com flag de conclusão resolvida) que ocorrem numa data.
  const tarefasDoDia = useCallback(
    (data) => {
      const dataISO = format(data, 'yyyy-MM-dd');
      return tarefas
        .filter((t) => ocorreNaData(t, data))
        .map((t) => ({ ...t, _dataISO: dataISO, _concluidaHoje: estaConcluidaEm(t, dataISO) }))
        .sort((a, b) => a.horario.localeCompare(b.horario));
    },
    [tarefas, estaConcluidaEm]
  );

  // Mapa de contagem { 'yyyy-MM-dd': { total, concluidas } } útil para Mês/Semana.
  const contagemPorData = useCallback(
    (datas) => {
      const mapa = {};
      datas.forEach((data) => {
        const dia = tarefasDoDia(data);
        const dataISO = format(data, 'yyyy-MM-dd');
        mapa[dataISO] = {
          total: dia.length,
          concluidas: dia.filter((t) => t._concluidaHoje).length,
        };
      });
      return mapa;
    },
    [tarefasDoDia]
  );

  return useMemo(
    () => ({
      tarefas,
      criarTarefa,
      atualizarTarefa,
      excluirTarefa,
      excluirOcorrencia,
      alternarConcluida,
      tarefasDoDia,
      contagemPorData,
    }),
    [tarefas, criarTarefa, atualizarTarefa, excluirTarefa, excluirOcorrencia, alternarConcluida, tarefasDoDia, contagemPorData]
  );
}
