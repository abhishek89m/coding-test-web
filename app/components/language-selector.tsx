"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "../../lib/i18n";

interface LanguageSelectorOption {
  href: string;
  isActive: boolean;
  label: string;
  locale: Locale;
}

interface LanguageSelectorProps {
  currentCode: string;
  label: string;
  options: LanguageSelectorOption[];
}

export function LanguageSelector({
  currentCode,
  label,
  options,
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const triggerId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!target || !containerRef.current?.contains(target as Node)) {
        setIsOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <nav
      className="company-panel__language-selector"
      aria-label={label}
      ref={containerRef}
    >
      <button
        aria-controls={menuId}
        aria-expanded={isOpen}
        aria-label={`${label}: ${currentCode}`}
        className="company-panel__language-trigger"
        id={triggerId}
        onClick={() => setIsOpen((value) => !value)}
        ref={triggerRef}
        type="button"
      >
        <svg className="company-panel__language-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a14 14 0 0 1 0 18" />
          <path d="M12 3a14 14 0 0 0 0 18" />
        </svg>
        <span className="company-panel__language-code">{currentCode}</span>
        <svg
          className="company-panel__language-chevron"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M7 10l5 5 5-5" />
        </svg>
      </button>
      {isOpen ? (
        <ul
          aria-label={label}
          className="company-panel__language-menu"
          id={menuId}
        >
          {options.map((option) => (
            <li className="company-panel__language-menu-item" key={option.locale}>
              <Link
                aria-current={option.isActive ? "page" : undefined}
                className={`company-panel__language-option${
                  option.isActive ? " company-panel__language-option--active" : ""
                }`}
                href={option.href}
                onClick={() => setIsOpen(false)}
              >
                <span>{option.label}</span>
                <span className="company-panel__language-check" aria-hidden="true">
                  {option.isActive ? "✓" : ""}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </nav>
  );
}
