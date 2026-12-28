'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { Chat } from '@/components/chat';
import { ProjectLinks } from '@/components/project-links';
import type { Project } from '@/data/projects';

function Screen({ project, priority }: { project: Project; priority: boolean }) {
  if (project.chat) return <Chat name={project.chat} />;
  if (!project.image) return null;

  const { src, width, height, phone } = project.image;
  return (
    <div className={phone ? 'phone' : 'window'}>
      <Image
        src={src}
        width={width}
        height={height}
        alt={`Экран проекта ${project.title}`}
        sizes={phone ? '320px' : '(max-width: 860px) 90vw, 760px'}
        quality={90}
        priority={priority}
      />
    </div>
  );
}

export function Gallery({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = track.current;
    if (!list) return undefined;

    const update = () => {
      const slides = [...list.children] as HTMLElement[];
      const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
      const start = slides[0].offsetLeft;
      const distances = slides.map((slide) => Math.abs(slide.offsetLeft - start - list.scrollLeft));
      setActive(atEnd ? slides.length - 1 : distances.indexOf(Math.min(...distances)));
    };

    list.addEventListener('scroll', update, { passive: true });
    return () => list.removeEventListener('scroll', update);
  }, []);

  const show = (index: number) => {
    const list = track.current;
    if (!list) return;
    const slides = [...list.children] as HTMLElement[];
    list.scrollTo({ left: slides[index].offsetLeft - slides[0].offsetLeft });
  };

  return (
    <>
      <ul className="gallery" ref={track}>
        {projects.map((project, index) => (
          <li
            key={project.id}
            id={project.id}
            className="slide"
            style={{ background: project.tone?.background, color: project.tone?.ink }}
          >
            <div className="slide-text">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="stack">
                {project.year}, {project.stack.join(', ')}
              </p>
              <ProjectLinks project={project} />
            </div>
            <div className="slide-screen">
              <Screen project={project} priority={index === 0} />
            </div>
          </li>
        ))}
      </ul>

      <div className="wrap gallery-nav">
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            aria-current={index === active || undefined}
            onClick={() => show(index)}
          >
            {project.title}
          </button>
        ))}
      </div>
    </>
  );
}
