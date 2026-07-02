import { useState } from 'react';
import { Info, X } from 'lucide-react';

const CHAVE = 'caderneta:aviso-ios-dispensado';

export default function AvisoNotificacao() {
  const [dispensado, setDispensado] = useState(() => localStorage.getItem(CHAVE) === '1');

  if (dispensado) return null;

  function dispensar() {
    localStorage.setItem(CHAVE, '1');
    setDispensado(true);
  }

  return (
    <div className="flex items-start gap-2.5 border-b border-line/70 bg-ochre/10 px-4 py-2.5 text-xs text-ink-soft">
      <Info size={15} className="mt-0.5 shrink-0 text-ochre" />
      <p className="flex-1">
        No iPhone (Safari), alertas em segundo plano são limitados — funcionam melhor com o app aberto ou recém-usado.
        No Android o suporte é mais completo.
      </p>
      <button onClick={dispensar} aria-label="Dispensar aviso" className="shrink-0 text-ink-faint hover:text-ink">
        <X size={15} />
      </button>
    </div>
  );
}
