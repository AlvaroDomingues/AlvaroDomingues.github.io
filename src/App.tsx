import { useState } from "react";
import { about, facts, intro, jobs, otherProjects, person, projects, type Project } from "./content";

/** Trabalhos e projetos principais entram no topo automaticamente, na ordem de content.ts. */
const highlights = [
  ...jobs.map(({ id, company, headline }) => ({ id, name: company, headline })),
  ...projects.map(({ id, name, headline }) => ({ id, name, headline })),
];

function CaseStudy({ project }: { project: Project }) {
  const { image } = project;
  return (
    <article className="case" id={project.id}>
      <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
      <div className="case-head">
        <h3>{project.name}</h3>
        <p className="case-summary">{project.summary}</p>
        <p className="case-context">{project.context}</p>
        <a className="text-link" href={project.repo}>
          Ver código do {project.name}
        </a>
      </div>
      <div className="case-body">
        <dl>
          {project.points.map((point) => (
            <div key={point.title}>
              <dt>{point.title}</dt>
              <dd>{point.text}</dd>
            </div>
          ))}
        </dl>
        <p className="stack">Feito com {project.stack.join(", ")}</p>
      </div>
    </article>
  );
}

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button type="button" className="button quiet" onClick={copy} aria-live="polite">
      {copied ? "E-mail copiado" : "Copiar e-mail"}
    </button>
  );
}

export function App() {
  const { email, whatsapp, resume } = person;
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>

      <div className="top">
        <header className="bar wrap">
          <nav aria-label="Seções">
            <a href="#experiencia">Experiência</a>
            <a href="#projetos">Projetos</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
          </nav>
        </header>
        <div className="wrap" id="inicio">
          <h1>{person.name}</h1>
          <p className="role">
            {intro.role}. {intro.text}
          </p>
          <div className="actions">
            <a className="button" href="#experiencia">
              Ver experiência
            </a>
            <a className="button quiet" href="#projetos">
              Ver projetos
            </a>
          </div>
          <div className="built">
            <h2>O que já construí</h2>
            <ul>
              {highlights.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>
                    <span>{item.headline}</span>
                    <span className="where">{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <main id="conteudo">
        <section className="jobs" id="experiencia">
          <div className="wrap">
            <h2>Experiência</h2>
            {jobs.map((job) => (
              <article key={job.id} id={job.id}>
                <div>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                  <p className="period">{job.period}</p>
                </div>
                <div>
                  <p className="job-text">{job.text}</p>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="stack">Feito com {job.stack.join(", ")}</p>
                </div>
              </article>
            ))}
            {resume && (
              <a className="button quiet" href={resume} download>
                Baixar currículo em PDF
              </a>
            )}
          </div>
        </section>

        <section className="wrap" id="projetos">
          <h2>Projetos</h2>
          {projects.map((project) => (
            <CaseStudy key={project.id} project={project} />
          ))}
          <h3 className="others-title">Outros projetos</h3>
          <ul className="others">
            {otherProjects.map((item) => (
              <li key={item.id} id={item.id}>
                <span className="year">{item.year}</span>
                <a href={item.url}>{item.name}</a>
                <p>{item.text}</p>
                <span className="tech">{item.stack.join(", ")}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap about" id="sobre">
          <h2>Sobre mim</h2>
          <div>
            {about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <dl>
            {facts.map((fact) => (
              <div key={fact.area}>
                <dt>{fact.area}</dt>
                <dd>{fact.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="contato">
        <div className="wrap">
          <h2>Quer saber mais sobre o meu trabalho? Fale comigo.</h2>
          <div className="actions">
            {whatsapp && (
              <a className="button" href={`https://wa.me/${whatsapp}`}>
                Chamar no WhatsApp
              </a>
            )}
            {email && (
              <a className={whatsapp ? "button quiet" : "button"} href={`mailto:${email}`}>
                Enviar e-mail
              </a>
            )}
            {email && <CopyEmail email={email} />}
            <a className={whatsapp || email ? "button quiet" : "button"} href={person.linkedin}>
              Chamar no LinkedIn
            </a>
            <a className="button quiet" href={person.github}>
              Ver GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
