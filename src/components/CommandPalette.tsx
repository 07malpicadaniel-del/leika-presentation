import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search, Terminal, X } from 'lucide-react';
import {
  COMMAND_PALETTE_ITEMS,
  type CommandActionId,
  type TelemetryModule,
} from '../data/content';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onExecute: (actionId: CommandActionId) => void;
}

const MODULE_BADGE: Record<TelemetryModule, string> = {
  LEIKA: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
  AXIS: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
  BOB: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
  AURORA: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
  MOLEX: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300',
};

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

  // Group filtered items while preserving flat index for keyboard selection
  const groups = ['Acciones en Vivo', 'Navegación', 'Interfaz'] as const;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-md sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Paleta de comandos del Ecosistema LEIKA"
      onClick={onClose}
    >
      <div
        className="animate-palette-in w-full max-w-xl overflow-hidden rounded-2xl border border-slate-400/25 bg-[#0B0E17]/95 shadow-[0_32px_90px_-12px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-slate-400/15 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-sky-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder="Operar LEIKA: escribe 'quiron', 'tecnica', 'ambar', 'molex'..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar paleta de comandos"
            className="rounded-lg border border-slate-400/15 bg-slate-900 p-1 text-slate-400 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-[380px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-slate-400">
              No se encontraron comandos para "{query}".
            </div>
          ) : (
            groups.map((groupName) => {
              const itemsInGroup = filtered.filter((i) => i.group === groupName);
              if (itemsInGroup.length === 0) return null;

              return (
                <div key={groupName} className="mb-2 last:mb-0">
                  <div className="px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                    {groupName}
                  </div>
                  <div className="space-y-0.5">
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
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            isSelected
                              ? 'bg-white/10 text-white ring-1 ring-inset ring-sky-400/35'
                              : 'text-slate-300 hover:bg-white/[0.05]'
                          }`}
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <Terminal
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                isSelected ? 'text-sky-400' : 'text-slate-500'
                              }`}
                            />
                            <div className="min-w-0">
                              <div className="truncate text-xs font-semibold text-white">
                                {item.title}
                              </div>
                              <div className="truncate text-[11px] text-slate-400">
                                {item.subtitle}
                              </div>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <span
                              className={`rounded-md border px-1.5 py-0.5 font-mono text-[9px] font-semibold ${MODULE_BADGE[item.moduleTag]}`}
                            >
                              {item.moduleTag}
                            </span>
                            {isSelected && (
                              <CornerDownLeft className="h-3.5 w-3.5 text-sky-300" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-400/12 bg-[#070910] px-4 py-2 font-mono text-[10px] text-slate-400">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-400/25 bg-slate-900 px-1 py-0.5 text-slate-200">
                ↑↓
              </kbd>
              seleccionar
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-400/25 bg-slate-900 px-1 py-0.5 text-slate-200">
                Enter
              </kbd>
              ejecutar
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-400/25 bg-slate-900 px-1 py-0.5 text-slate-200">
                Esc
              </kbd>
              cerrar
            </span>
          </div>
          <span className="text-sky-300">AXIS COMMAND SHELL</span>
        </div>
      </div>
    </div>
  );
}
