import { parseISO, isBefore, isAfter, getDay, isSameDay, format } from 'date-fns';

// Verifica se uma tarefa ocorre em uma determinada data,
// considerando o campo `repeticao` e, no caso de "dias_especificos",
// o array `diasSemana` (0 = domingo ... 6 = sábado).
export function ocorreNaData(tarefa, dataAlvo) {
  const dataBase = parseISO(tarefa.data);

  // Tarefas nunca ocorrem antes da data em que foram cadastradas.
  if (isBefore(dataAlvo, dataBase) && !isSameDay(dataAlvo, dataBase)) {
    return false;
  }

  // Respeita a data de término da repetição, se definida.
  if (tarefa.dataFim) {
    const dataFim = parseISO(tarefa.dataFim);
    if (isAfter(dataAlvo, dataFim)) return false;
  }

  // Ignora ocorrências excluídas individualmente.
  const dataISO = format(dataAlvo, 'yyyy-MM-dd');
  if (tarefa.excluidas && tarefa.excluidas[dataISO]) return false;

  switch (tarefa.repeticao) {
    case 'diaria':
      return true;
    case 'semanal':
      return getDay(dataAlvo) === getDay(dataBase);
    case 'dias_especificos':
      return Array.isArray(tarefa.diasSemana) && tarefa.diasSemana.includes(getDay(dataAlvo));
    case 'nao_repete':
    default:
      return isSameDay(dataAlvo, dataBase);
  }
}

export function chaveOcorrencia(tarefa, dataISO) {
  return `${tarefa.id}__${dataISO}`;
}
