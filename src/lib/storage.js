const STORAGE_KEY = 'caderneta:tarefas';

export function carregarTarefas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed.tarefas) ? parsed.tarefas : [];
  } catch (err) {
    console.error('Falha ao carregar tarefas do localStorage:', err);
    return [];
  }
}

export function salvarTarefas(tarefas) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tarefas }));
    return true;
  } catch (err) {
    console.error('Falha ao salvar tarefas no localStorage:', err);
    return false;
  }
}

const DISPARADAS_KEY = 'caderneta:disparadas';

// Guarda quais ocorrências (id + data) já dispararam alerta hoje,
// para não repetir notificação/alarme para a mesma ocorrência.
export function carregarDisparadas() {
  try {
    const raw = localStorage.getItem(DISPARADAS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function salvarDisparadas(mapa) {
  try {
    localStorage.setItem(DISPARADAS_KEY, JSON.stringify(mapa));
  } catch (err) {
    console.error('Falha ao salvar disparos:', err);
  }
}
