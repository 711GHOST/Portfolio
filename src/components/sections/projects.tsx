"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, ArrowRight, Github, X } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/data";

function Preview({ project }: { project: Project }) {
  return (
    <span className={"preview " + project.id}>
      <Image
        src={"/projects/" + project.id + ".webp"}
        alt=""
        width={1280}
        height={680}
        sizes="(max-width: 740px) 90vw, (max-width: 1370px) 43vw, 600px"
      />
    </span>
  );
}

function Details({ project }: { project: Project }) {
  return (
    <>
      {project.featured && <Preview project={project} />}
      <div className="detail-content">
        <h2 id="dialog-title">{project.title}</h2>
        <p>{project.description}</p>
        <ul className="list-disc pl-5 marker:text-blue-600">
          {project.highlights.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className="tags">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        {(project.github || project.demo) && (
          <div className="actions">
            {project.demo && (
              <a
                className="pill primary"
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                Live demo <ArrowUpRight />
              </a>
            )}
            {project.github && (
              <a
                className="pill"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github /> Source code
              </a>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const [fromList, setFromList] = useState(false);
  const listPosition = useRef(0);

  function open(project: Project | null) {
    setSelected(project);
    setFromList(!project);
    listPosition.current = 0;
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
  }

  function browse(project: Project | null) {
    const box = dialog.current!;
    if (project) listPosition.current = box.scrollTop;
    const last = selected?.id;
    setSelected(project);
    requestAnimationFrame(() => {
      box.scrollTop = project ? 0 : listPosition.current;
      const target = box.querySelector<HTMLButtonElement>(
        project ? ".back" : "#project-" + last,
      );
      target?.focus({ preventScroll: true });
    });
  }

  return (
    <section
      id="projects"
      className="wrap block-section work"
      aria-labelledby="work-title"
    >
      <div className="work-title">
        <h2 id="work-title">
          Selected projects<span>.</span>
        </h2>
        <button
          className="text-link"
          aria-haspopup="dialog"
          onClick={() => open(null)}
        >
          All projects ({PROJECTS.length}) <ArrowRight />
        </button>
      </div>
      <div className="project-grid">
        {PROJECTS.filter((p) => p.featured).map((p) => (
          <button
            key={p.id}
            className="project"
            aria-label={"View " + p.title}
            aria-haspopup="dialog"
            onClick={() => open(p)}
          >
            <Preview project={p} />
            <span className="card-title">
              {p.title}
              <ArrowUpRight />
            </span>
            <span className="card-description">{p.tagline}</span>
            <span className="tags">
              {p.tech.slice(0, 3).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="dialog-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="dialog-inner">
          <div className="dialog-bar">
            {fromList && selected ? (
              <button className="back text-link" onClick={() => browse(null)}>
                <ArrowLeft /> All projects
              </button>
            ) : (
              <span className="mono">
                {selected ? "Project overview" : "Project index"}
              </span>
            )}
            <button
              className="close"
              onClick={() => dialog.current?.close()}
              aria-label="Close projects"
            >
              <X />
            </button>
          </div>
          {selected ? (
            <Details project={selected} />
          ) : (
            <div className="project-list">
              <h2 id="dialog-title">
                All projects <sup>{PROJECTS.length}</sup>
              </h2>
              {PROJECTS.map((p) => (
                <button
                  id={"project-" + p.id}
                  key={p.id}
                  onClick={() => browse(p)}
                >
                  <span>
                    <b>{p.title}</b>
                    <small>{p.tagline}</small>
                  </span>
                  <ArrowUpRight />
                </button>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
