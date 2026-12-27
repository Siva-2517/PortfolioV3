"use client";

import { useRef, useState } from "react";
import { resumes } from "@/content/resumes";
import { Disclosure } from "./Disclosure";
import { Icon } from "./Icons";

export function ResumeMenu() {
  const [current, select] = useState<(typeof resumes)[number]>();
  const modal = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement>(null);
  return (
    <>
      <Disclosure className="resume">
        <summary className="button" ref={trigger}>
          <Icon name="download" size={18} /> Resume <Icon name="chevron" size={14} />
        </summary>
        <div>
          {resumes.map((item) => (
            <div className="resume-row" key={item.role}>
              <a download href={item.href} aria-label={item.role + " PDF"}>
                {item.role} <Icon name="download" size={16} />
              </a>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                title="Preview"
                aria-label={"Preview " + item.role + " résumé"}
                aria-haspopup="dialog"
                onClick={(e) => {
                  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
                  e.preventDefault();
                  select(item);
                  modal.current?.showModal();
                }}
              >
                <Icon name="eye" size={18} />
              </a>
            </div>
          ))}
        </div>
      </Disclosure>
      <dialog
        ref={modal}
        className="pdf-view"
        aria-label="Résumé preview"
        onClose={() => {
          select(undefined);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className="pdf-heading">
          <strong>{current?.role} résumé</strong>
          <button aria-label="Close preview" onClick={() => modal.current?.close()}>
            <Icon name="close" />
          </button>
        </div>
        {current && (
          <>
            <div className="pdf-actions">
              <a href={current.href} target="_blank" rel="noopener noreferrer">
                Open in new tab <Icon name="out" size={16} />
              </a>
              <a download href={current.href}>
                Download PDF <Icon name="download" size={16} />
              </a>
            </div>
            <iframe title={current.role + " PDF"} src={current.href + "#view=FitH"} />
          </>
        )}
      </dialog>
    </>
  );
}
