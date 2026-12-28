import type { Project } from '@/data/projects';

export function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: 'Открыть сайт', href: project.demo },
    { label: 'App Store', href: project.appStore },
    { label: 'Код на GitHub', href: project.github },
    { label: 'Макет в Figma', href: project.figma }
  ];

  return (
    <ul className="project-links">
      {links.map(
        ({ label, href }) =>
          href && (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${label}: ${project.title}`}
              >
                {label}
              </a>
            </li>
          )
      )}
      {!project.github && <li className="closed">Код закрыт</li>}
    </ul>
  );
}
