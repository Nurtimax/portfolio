import Image from 'next/image';

import { CopyEmail } from '@/components/copy-email';
import { Gallery } from '@/components/gallery';
import { ProjectLinks } from '@/components/project-links';
import { ThemeToggle } from '@/components/theme-toggle';
import { byGroup } from '@/data/projects';
import { EMAIL, LINKS, REPOSITORIES_URL, SERVICES, SITE, SKILLS, TELEGRAM } from '@/data/site';

export default function Page() {
  return (
    <>
      <header className="header">
        <div className="wrap header-row">
          <a className="header-name" href="#top">
            {SITE.name}
          </a>
          <nav aria-label="Разделы">
            <a href="#work">Проекты</a>
            <a href="#about">Обо мне</a>
            <a href="#contact">Контакты</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top">
        <section className="wrap hero">
          <h1>Делаю сайты, приложения и Telegram-ботов</h1>
          <div className="hero-side">
            <p>
              Я Нуртилек, разработчик из Бишкека. Собираю интерфейс на React, пишу сервер на NestJS
              и довожу проект до запуска.
            </p>
            <div className="actions">
              <a className="button" href={TELEGRAM.href} target="_blank" rel="noreferrer">
                Написать в Telegram
              </a>
              <a
                className="button button-quiet"
                href={LINKS[0].href}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>

        <section id="work" aria-label="Главные проекты">
          <Gallery projects={byGroup('main')} />
        </section>

        <section className="wrap section">
          <h2>Сайты и веб-приложения</h2>
          <ul className="cards">
            {byGroup('web').map((project) => (
              <li key={project.id} id={project.id} className="card">
                <div className="card-screen" style={{ background: project.tone?.background }}>
                  {project.image && (
                    <Image
                      src={project.image.src}
                      width={project.image.width}
                      height={project.image.height}
                      alt={`Экран проекта ${project.title}`}
                      sizes="(max-width: 860px) 90vw, 800px"
                      quality={90}
                    />
                  )}
                </div>
                <div className="card-text">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p className="stack">
                    {project.year}, {project.stack.join(', ')}
                  </p>
                  <ProjectLinks project={project} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap section">
          <h2>Учебные работы и утилиты</h2>
          <ul className="rows">
            {byGroup('practice').map((project) => (
              <li key={project.id} id={project.id}>
                <h3>{project.title}</h3>
                <div>
                  <p>{project.description}</p>
                  <p className="stack">
                    {project.year}, {project.stack.join(', ')}
                  </p>
                </div>
                <ProjectLinks project={project} />
              </li>
            ))}
          </ul>
          <a className="more" href={REPOSITORIES_URL} target="_blank" rel="noreferrer">
            Все репозитории на GitHub
          </a>
        </section>

        <section id="about" className="wrap section about">
          <Image src="/portrait.jpg" width={354} height={472} alt={SITE.name} sizes="354px" />
          <div>
            <h2>Обо мне</h2>
            <p className="lead">
              Я начинал с вёрстки и React, а сейчас веду проекты целиком: собираю интерфейс, пишу
              сервер, подключаю базу и запускаю.
            </p>
            <h3>С чем можно обратиться</h3>
            <ul className="services">
              {SERVICES.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap section">
          <h2>Технологии</h2>
          <dl className="skills">
            {SKILLS.map(({ title, items }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>Расскажите, что нужно сделать</h2>
          <p className="lead">
            Быстрее всего связаться в Telegram. Для подробного описания удобна почта.
          </p>
          <div className="actions">
            <a className="button" href={TELEGRAM.href} target="_blank" rel="noreferrer">
              Написать в Telegram
            </a>
            <CopyEmail />
          </div>
          <dl className="contact-links">
            <div>
              <dt>Почта</dt>
              <dd>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </dd>
            </div>
            {[TELEGRAM, ...LINKS].map(({ label, handle, href }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <a href={href} target="_blank" rel="noreferrer">
                    {handle}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </footer>
    </>
  );
}
