"use client";

import { Building2, LoaderCircle, Search } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

// A search box that suggests employer names as you type. Free text still works when a
// company is not in the list; `onSelect` fires only for a chosen suggestion.
export default function CompanyAutocomplete({
  name = "company",
  placeholder = "Start typing your employer",
  required = false,
  autoFocus = false,
  invalid = false,
  onSelect,
  onTextChange
}) {
  const listId = useId();
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const skipNextSearch = useRef(false);

  useEffect(() => {
    if (skipNextSearch.current) {
      skipNextSearch.current = false;
      return undefined;
    }
    const q = text.trim();
    if (q.length < 2) {
      setItems([]);
      setOpen(false);
      return undefined;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/companies?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        const body = await res.json();
        setItems(body.companies ?? []);
        setActive(-1);
        setOpen(true);
      } catch (error) {
        if (error.name !== "AbortError") setItems([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [text]);

  const choose = (company) => {
    skipNextSearch.current = true;
    setText(company.name);
    setSelectedId(company.id);
    setOpen(false);
    onTextChange?.(company.name);
    onSelect?.(company);
  };

  const onKeyDown = (event) => {
    if (!open || items.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (index + 1) % items.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => (index <= 0 ? items.length - 1 : index - 1));
    } else if (event.key === "Enter" && active >= 0) {
      event.preventDefault();
      choose(items[active]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="company-search">
      <span className="company-search-icon" aria-hidden="true">
        {loading ? <LoaderCircle className="spin" size={18} /> : <Search size={18} />}
      </span>
      <input
        name={name}
        value={text}
        required={required}
        autoFocus={autoFocus}
        autoComplete="off"
        placeholder={placeholder}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        aria-invalid={invalid || undefined}
        onChange={(event) => {
          setText(event.target.value);
          setSelectedId("");
          onTextChange?.(event.target.value);
        }}
        onKeyDown={onKeyDown}
        onFocus={() => items.length > 0 && setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
      />
      <input type="hidden" name={`${name}Id`} value={selectedId} />
      {open && (
        <ul className="company-options" id={listId} role="listbox">
          {items.length === 0 && <li className="company-empty">No match. You can still type your company name.</li>}
          {items.map((company, index) => (
            <li
              key={company.id}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === active}
              className={index === active ? "active" : ""}
              onMouseDown={(event) => {
                event.preventDefault();
                choose(company);
              }}
              onMouseEnter={() => setActive(index)}
            >
              <Building2 size={16} aria-hidden="true" />
              <span>{company.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
