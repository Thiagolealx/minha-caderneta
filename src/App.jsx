import { useState, useCallback, useMemo } from 'react';
import { format } from 'date-fns';
import { BookOpen } from 'lucide-react';

import { useTarefas } from './hooks/useTarefas';
import { useAlertas } from './hooks/useAlertas';

import DiaView from './components/DiaView';
import SemanaView from './components/SemanaView';
import MesView from './components/MesView';
import NavegacaoInferior from './components/NavegacaoInferior';
import TarefaForm from './components/TarefaForm';
import AlarmeOverlay from './components/AlarmeOverlay';
import AvisoNotificacao from './components/AvisoNotificacao';

function estaConcluidaEmFn(tarefa, dataISO) {
  if (tarefa.repeticao === 'nao_repete') return !!tarefa.concluida;
  return !!(tarefa.concluidas || {})[dataISO];
}

export default function App() {
  const { tarefas, criarTarefa, atualizarTarefa, excluirTarefa, excluirOcorrencia, alternarConcluida, tarefasDoDia, contagemPorData } =
    useTarefas();

  const [abaAtiva, setAbaAtiva] = useState('dia');
  const [dataSelecionada, setDataSelecionada] = useState(new Date());
  const [formAberto, setFormAberto] = useState(false);
  const [tarefaEditando, setTarefaEditando] = useState(null);

  const { tocandoAlarme, desligarAlarme, audioRef } = useAlertas(tarefas, estaConcluidaEmFn);

  const tarefasDoDiaAtual = useMemo(() => tarefasDoDia(dataSelecionada), [tarefasDoDia, dataSelecionada]);

  const abrirNovaTarefa = useCallback(() => {
    setTarefaEditando(null);
    setFormAberto(true);
  }, []);

  const abrirEdicao = useCallback((tarefa) => {
    setTarefaEditando(tarefa);
    setFormAberto(true);
  }, []);

  const fecharForm = useCallback(() => {
    setFormAberto(false);
    setTarefaEditando(null);
  }, []);

  const salvarTarefa = useCallback(
    (dados) => {
      if (tarefaEditando) {
        atualizarTarefa(tarefaEditando.id, dados);
      } else {
        criarTarefa(dados);
      }
      fecharForm();
    },
    [tarefaEditando, atualizarTarefa, criarTarefa, fecharForm]
  );

  const excluirEFechar = useCallback(
    (tarefa) => {
      excluirTarefa(tarefa.id);
      fecharForm();
    },
    [excluirTarefa, fecharForm]
  );

  const excluirOcorrenciaEFechar = useCallback(
    (tarefa) => {
      excluirOcorrencia(tarefa.id, tarefa._dataISO);
      fecharForm();
    },
    [excluirOcorrencia, fecharForm]
  );

  const handleToggle = useCallback(
    (tarefa) => {
      alternarConcluida(tarefa.id, tarefa._dataISO);
    },
    [alternarConcluida]
  );

  const irParaDia = useCallback((data) => {
    setDataSelecionada(data);
    setAbaAtiva('dia');
  }, []);

  return (
    <div className="mx-auto flex h-screen max-w-md flex-col bg-paper">
      <header className="spiral-edge flex items-center gap-2 border-b border-line bg-capa px-5 pb-3 pt-[calc(env(safe-area-inset-top,0px)+12px)] pl-8">
        <BookOpen size={20} className="text-paper" />
        <h1 className="font-display text-lg font-semibold tracking-tight text-paper">Minha Caderneta</h1>
      </header>

      <AvisoNotificacao />

      <main className="min-h-0 flex-1 overflow-hidden pb-16">
        {abaAtiva === 'dia' && (
          <DiaView
            data={dataSelecionada}
            onMudarData={setDataSelecionada}
            tarefas={tarefasDoDiaAtual}
            onToggle={handleToggle}
            onEditar={abrirEdicao}
            onExcluir={excluirEFechar}
            onNovaTarefa={abrirNovaTarefa}
          />
        )}
        {abaAtiva === 'semana' && (
          <SemanaView
            data={dataSelecionada}
            onMudarData={setDataSelecionada}
            contagemPorData={contagemPorData}
            onSelecionarDia={irParaDia}
          />
        )}
        {abaAtiva === 'mes' && (
          <MesView
            data={dataSelecionada}
            onMudarData={setDataSelecionada}
            contagemPorData={contagemPorData}
            onSelecionarDia={irParaDia}
          />
        )}
      </main>

      <NavegacaoInferior abaAtiva={abaAtiva} onMudarAba={setAbaAtiva} />

      <TarefaForm
        aberto={formAberto}
        onFechar={fecharForm}
        onSalvar={salvarTarefa}
        onExcluir={excluirEFechar}
        onExcluirOcorrencia={excluirOcorrenciaEFechar}
        tarefaEditando={tarefaEditando}
        dataPadrao={format(dataSelecionada, 'yyyy-MM-dd')}
      />

      <AlarmeOverlay tarefa={tocandoAlarme} onDesligar={desligarAlarme} />

      <audio ref={audioRef} src="/alarme.mp3" loop preload="auto" />
    </div>
  );
}
