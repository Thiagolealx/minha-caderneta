import { useEffect, useRef, useState, useCallback } from 'react';
import { format } from 'date-fns';
import { ocorreNaData, chaveOcorrencia } from '../lib/recorrencia';
import { carregarDisparadas, salvarDisparadas } from '../lib/storage';

const INTERVALO_MS = 30 * 1000;

export function useAlertas(tarefas, estaConcluidaEm) {
  const [permissao, setPermissao] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );
  const [tocandoAlarme, setTocandoAlarme] = useState(null); // tarefa atualmente tocando
  const audioRef = useRef(null);
  const disparadasRef = useRef(carregarDisparadas());

  const pedirPermissao = useCallback(async () => {
    if (typeof Notification === 'undefined') return 'unsupported';
    if (Notification.permission === 'default') {
      const resultado = await Notification.requestPermission();
      setPermissao(resultado);
      return resultado;
    }
    setPermissao(Notification.permission);
    return Notification.permission;
  }, []);

  useEffect(() => {
    pedirPermissao();
  }, [pedirPermissao]);

  const dispararAlerta = useCallback((tarefa) => {
    const deveNotificar = tarefa.alerta === 'notificacao' || tarefa.alerta === 'ambos';
    const deveTocar = tarefa.alerta === 'alarme' || tarefa.alerta === 'ambos';

    if (deveNotificar && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try {
        new Notification(tarefa.titulo, {
          body: tarefa.descricao || `Está na hora: ${tarefa.horario}`,
          tag: tarefa.id,
          icon: '/pwa-192.png',
        });
      } catch (err) {
        console.error('Erro ao disparar notificação:', err);
      }
    }

    if (deveTocar) {
      setTocandoAlarme(tarefa);
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {
          // Autoplay pode ser bloqueado até haver interação do usuário.
        });
      }
    }
  }, []);

  const desligarAlarme = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setTocandoAlarme(null);
  }, []);

  useEffect(() => {
    function checar() {
      const agora = new Date();
      const dataISO = format(agora, 'yyyy-MM-dd');
      const horaAtual = format(agora, 'HH:mm');

      tarefas.forEach((tarefa) => {
        if (tarefa.alerta === 'nenhum') return;
        if (!ocorreNaData(tarefa, agora)) return;
        if (tarefa.horario !== horaAtual) return;
        if (estaConcluidaEm(tarefa, dataISO)) return;

        const chave = chaveOcorrencia(tarefa, dataISO);
        if (disparadasRef.current[chave]) return;

        disparadasRef.current[chave] = true;
        salvarDisparadas(disparadasRef.current);
        dispararAlerta(tarefa);
      });
    }

    checar();
    const id = setInterval(checar, INTERVALO_MS);
    return () => clearInterval(id);
  }, [tarefas, estaConcluidaEm, dispararAlerta]);

  return { permissao, pedirPermissao, tocandoAlarme, desligarAlarme, audioRef };
}
