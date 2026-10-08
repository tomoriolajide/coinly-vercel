"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { FaqGroup } from "@/lib/faqs";
import { PlusIcon } from "./Icons";

export function FaqTabs({ groups }: { groups: FaqGroup[] }) {
  const [active, setActive] = useState(groups[1]?.id ?? groups[0].id);
  const [open, setOpen] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const group = groups.find((g) => g.id === active) ?? groups[0];

  const select = (id: string) => {
    setActive(id);
    setOpen(null);
  };

  // Roving focus across tabs with arrow keys, per the WAI-ARIA tabs pattern.
  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const last = groups.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    select(groups[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="FAQ topics">
        {groups.map((g, i) => (
          <button
            key={g.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${g.id}`}
            aria-selected={g.id === active}
            aria-controls={`${uid}-panel`}
            tabIndex={g.id === active ? 0 : -1}
            onClick={() => select(g.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="faq-panel" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${group.id}`}>
        {group.items.map((item, i) => {
          const key = `${group.id}-${i}`;
          const isOpen = open === key;
          return (
            <div className="faq-item" key={key}>
              <h3>
                <button
                  type="button"
                  className="faq-item__q"
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-${key}`}
                  onClick={() => setOpen(isOpen ? null : key)}
                >
                  {item.q}
                  <span className="faq-item__icon" aria-hidden="true">
                    <PlusIcon size={16} />
                  </span>
                </button>
              </h3>
              <div className="faq-item__a" id={`${uid}-${key}`} data-open={isOpen} role="region" aria-hidden={!isOpen}>
                <div>
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
