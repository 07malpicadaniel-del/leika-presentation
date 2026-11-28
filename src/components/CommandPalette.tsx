import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search, X } from 'lucide-react';
import {
  COMMAND_PALETTE_ITEMS,
  type CommandActionId,
} from '../data/content';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onExecute: (actionId: CommandActionId) => void;
}

function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function CommandPalette({
  isOpen,
  onClose,
  onExecute,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = normalizeSearch(query.trim());
    if (!q) return COMMAND_PALETTE_ITEMS;
    return COMMAND_PALETTE_ITEMS.filter(
      (item) =>
        normalizeSearch(item.title).includes(q) ||
        normalizeSearch(item.subtitle).includes(q) ||
        normalizeSearch(item.moduleTag).includes(q) ||
        normalizeSearch(item.group).includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIdx(0);
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  useEffect(() => {
    if (selectedIdx >= filtered.length) {
      setSelectedIdx(Math.max(0, filtered.length - 1));
    }
  }, [filtered.length, selectedIdx]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        onExecute(filtered[selectedIdx].id);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIdx, onExecute, onClose]);

  if (!isOpen) return null;

  const groups = ['Acciones en Vivo', 'Navegación', 'Interfaz'] as const;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Paleta de comandos LEIKA"
      onClick={onClose}
    >
      <div
        className="animate-palette-in w-full max-w-lg overflow-hidden rounded-xl border border-[#2C2C32] bg-[#141417] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#26262B] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#7A7A85]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder="Buscar comando: quiron, tecnica, ambar, molex..."
            className="w-full bg-transparent text-sm text-[#F5F5F7] placeholder-[#6E6E78] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-md p-1 text-[#7A7A85] hover:bg-[#1E1E24] hover:text-[#F5F5F7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-[#7A7A85]">
              Sin resultados para "{query}".
            </div>
          ) : (
            groups.map((groupName) => {
              const itemsInGroup = filtered.filter((i) => i.group === groupName);
              if (itemsInGroup.length === 0) return null;

              return (
                <div key={groupName} className="mb-2 last:mb-0">
                  <div className="px-3 py-1.5 font-mono text-[10px] tracking-wider text-[#6E6E78] uppercase">
                    {groupName}
                  </div>
                  {itemsInGroup.map((item) => {
                    const flatIndex = filtered.findIndex((f) => f.id === item.id);
                    const isSelected = flatIndex === selectedIdx;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setSelectedIdx(flatIndex)}
                        onClick={() => {
                          onExecute(item.id);
                          onClose();
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                          isSelected
                            ? 'bg-[#222228] text-[#F5F5F7]'
                            : 'text-[#A1A1AA] hover:bg-[#1B1B20]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-xs font-medium text-[#F5F5F7]">
                            {item.title}
                          </div>
                          <div className="truncate text-[11px] text-[#7A7A85]">
                            {item.subtitle}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-mono text-[10px] text-[#7A7A85]">
                            {item.moduleTag}
                          </span>
                          {isSelected && (
                            <CornerDownLeft className="h-3.5 w-3.5 text-[#F5F5F7]" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#222227] bg-[#0F0F12] px-4 py-2 font-mono text-[10px] text-[#7A7A85]">
          <span>↑↓ mover · Enter ejecutar · Esc cerrar</span>
          <span>LEIKA</span>
        </div>
      </div>
    </div>
  );
}
