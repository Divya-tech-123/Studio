"use client";

import { useId, useRef, useState } from "react";
import { Check, Paperclip, X } from "lucide-react";
import { FILE_RULES, validateFile } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

const fieldLabel = "eyebrow text-body";
const errorCls = "mt-2 text-xs text-[#a8432b]";

export function TextField({
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
  required,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  required?: boolean;
  suffix?: React.ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={fieldLabel}>
        {label} {required && <span className="text-bronze">*</span>}
      </label>
      <div className={cn("mt-3 flex items-center border-b transition-colors focus-within:border-bronze/40", error ? "border-[#a8432b]" : "border-ink/20")}>
        <input
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-e` : undefined}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-w-0 bg-transparent py-3 font-serif text-xl text-ink outline-none placeholder:text-muted focus-visible:outline-none sm:text-2xl lg:text-3xl"
        />
        {suffix}
      </div>
      {error && (
        <p id={`${id}-e`} role="alert" className={errorCls}>
          {error}
        </p>
      )}
    </div>
  );
}

export function TextArea({ label, value, onChange, error, placeholder, required }: { label: string; value: string; onChange: (v: string) => void; error?: string; placeholder?: string; required?: boolean }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className={fieldLabel}>
          {label} {required && <span className="text-bronze">*</span>}
        </label>
        <span className="text-[0.65rem] text-muted tabular-nums">{value.length} / 2000</span>
      </div>
      <textarea
        id={id}
        rows={6}
        maxLength={2000}
        value={value}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-e` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={cn("mt-3 w-full resize-y border bg-transparent p-4 text-[0.95rem] leading-relaxed text-ink outline-none placeholder:text-muted focus:border-bronze/40", error ? "border-[#a8432b]" : "border-ink/20")}
        data-lenis-prevent
      />
      {error && (
        <p id={`${id}-e`} role="alert" className={errorCls}>
          {error}
        </p>
      )}
    </div>
  );
}

/** Chip group — single or multi select, keyboard accessible. */
export function ChoiceGroup({ label, options, value, onChange, multiple, error, required }: { label: string; options: string[]; value: string | string[]; onChange: (v: string | string[]) => void; multiple?: boolean; error?: string; required?: boolean }) {
  const id = useId();
  const selected = (o: string) => (Array.isArray(value) ? value.includes(o) : value === o);
  const toggle = (o: string) => {
    if (multiple && Array.isArray(value)) onChange(value.includes(o) ? value.filter((x) => x !== o) : [...value, o]);
    else onChange(o);
  };
  return (
    <fieldset aria-describedby={error ? `${id}-e` : undefined}>
      <legend className={fieldLabel}>
        {label} {required && <span className="text-bronze">*</span>} {multiple && <span className="normal-case tracking-normal text-muted">(select all that apply)</span>}
      </legend>
      <div className="mt-4 flex flex-wrap gap-2" role={multiple ? "group" : "radiogroup"}>
        {options.map((o) => (
          <button
            key={o}
            type="button"
            role={multiple ? "checkbox" : "radio"}
            aria-checked={selected(o)}
            onClick={() => toggle(o)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-md border px-4 py-2.5 text-sm transition-colors duration-300",
              selected(o) ? "border-ink bg-ink text-white" : "border-ink/20 bg-white/60 text-body hover:border-ink/50 hover:text-ink",
            )}
          >
            {selected(o) && <Check className="size-3.5" strokeWidth={2} />}
            {o}
          </button>
        ))}
      </div>
      {error && (
        <p id={`${id}-e`} role="alert" className={errorCls}>
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function FileDrop({ files, onChange, error }: { files: File[]; onChange: (f: File[]) => void; error?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [local, setLocal] = useState<string | null>(null);

  const add = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const problems = incoming.map(validateFile).filter(Boolean) as string[];
    const ok = incoming.filter((f) => !validateFile(f));
    const next = [...files, ...ok].slice(0, FILE_RULES.maxFiles);
    if (files.length + ok.length > FILE_RULES.maxFiles) problems.push(`Only ${FILE_RULES.maxFiles} files can be attached.`);
    setLocal(problems.length ? problems.join(" · ") : null);
    onChange(next);
  };

  const fmt = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(b / 1024)} KB`);

  return (
    <div>
      <p className={fieldLabel}>Attachments (optional)</p>
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && input.current?.click()}
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          add(e.dataTransfer.files);
        }}
        className={cn("mt-3 flex cursor-pointer flex-col items-center justify-center gap-3 border border-dashed px-6 py-10 text-center transition-colors", drag ? "border-bronze/40 bg-sand" : "border-ink/20 hover:border-ink/20")}
      >
        <Paperclip className="size-5 text-bronze" strokeWidth={1.3} />
        <p className="text-sm text-body">Drop site plans, drawings or reference images — or click to browse</p>
        <p className="text-xs text-muted">PDF, JPG, PNG, WEBP, DWG, ZIP · up to 10 MB each · max {FILE_RULES.maxFiles} files</p>
        <input ref={input} type="file" multiple accept={FILE_RULES.accept.join(",")} className="hidden" onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
      </div>
      {files.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2">
          {files.map((f, i) => (
            <li key={f.name + i} className="flex items-center justify-between border border-line px-4 py-3 text-sm">
              <span className="truncate">{f.name}</span>
              <span className="ml-4 flex shrink-0 items-center gap-4 text-xs text-muted">
                {fmt(f.size)}
                <button type="button" aria-label={`Remove ${f.name}`} onClick={() => onChange(files.filter((_, k) => k !== i))} className="text-body hover:text-ink">
                  <X className="size-4" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {(local || error) && (
        <p role="alert" className={errorCls}>
          {local || error}
        </p>
      )}
    </div>
  );
}

export function Consent({ checked, onChange, error }: { checked: boolean; onChange: (v: boolean) => void; error?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-4">
        <span className="relative mt-0.5 shrink-0">
          <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer size-5 cursor-pointer appearance-none rounded border border-ink/30 bg-white checked:border-ink checked:bg-ink" aria-invalid={!!error} />
          <Check className="pointer-events-none absolute inset-0.5 size-4 text-white opacity-0 peer-checked:opacity-100" strokeWidth={2.2} />
        </span>
        <span className="text-sm leading-relaxed text-body">
          I agree that Studio R may use these details to respond to my enquiry, as described in the{" "}
          <a href="/privacy-policy" className="underline underline-offset-4 hover:text-ink">
            Privacy Policy
          </a>
          . <span className="text-bronze">*</span>
        </span>
      </label>
      {error && (
        <p role="alert" className={errorCls}>
          {error}
        </p>
      )}
    </div>
  );
}
