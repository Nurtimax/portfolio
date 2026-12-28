import { Fragment, type ReactNode } from 'react';

type Button = string;

function Keyboard({ rows }: { rows: Button[][] }) {
  return (
    <div className="keyboard">
      {rows.map((row) => (
        <div key={row.join()} className="keyboard-row">
          {row.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

function Lines({ lines }: { lines: ReactNode[] }) {
  return lines.map((line, index) => (
    <Fragment key={index}>
      {index > 0 && <br />}
      {line}
    </Fragment>
  ));
}

function CargoMessages() {
  return (
    <>
      <div className="message">
        <p>Добро пожаловать в бота! Пожалуйста, выберите опцию ниже:</p>
        <Keyboard
          rows={[
            ['Профиль', 'Адрес'],
            ['Мои посылки', 'Помощь'],
            ['Запрещённые', 'Инструктор'],
            ['Добавить трек']
          ]}
        />
      </div>
      <div className="message">
        <p>
          <Lines
            lines={[
              'Вот ваши товары:',
              '',
              '📦 YT7421096385',
              '🔢 Количество: 2',
              '⚖️ Вес: 1.4 кг',
              <Fragment key="price">
                💵: <b>420</b> c
              </Fragment>,
              '',
              'Итого:',
              '- Количество товаров: 2',
              '- Общий вес: 1.4 кг',
              '- Общая цена: 420 c'
            ]}
          />
        </p>
      </div>
    </>
  );
}

function LalafoMessages() {
  return (
    <div className="message">
      <p>
        <Lines
          lines={[
            <b key="title">iPhone 13, 128 ГБ</b>,
            '💰 32 000 KGS',
            '📍 Бишкек',
            '',
            'Данные для malbazar:',
            '🟢 title/description',
            '🟢 price',
            '🟢 village',
            '🔴 images',
            '🟢 город: Бишкек',
            '🟢 phones',
            '🔴 category — выбор при одобрении'
          ]}
        />
      </p>
      <Keyboard rows={[['🔗 Открыть на lalafo'], ['✅ Одобрить'], ['🗑 Удалить', '🚫 Забанить']]} />
    </div>
  );
}

const CHATS = {
  cargo: { title: 'Cargo Bot', messages: <CargoMessages /> },
  lalafo: { title: 'Модерация объявлений', messages: <LalafoMessages /> }
};

/** Тексты и кнопки взяты из кода ботов, товары — для примера. */
export function Chat({ name }: { name: keyof typeof CHATS }) {
  const { title, messages } = CHATS[name];
  return (
    <figure className="chat" aria-label={`Пример сообщений: ${title}`}>
      <figcaption>
        <b>{title}</b>
        <span>пример переписки</span>
      </figcaption>
      <div className="chat-body">{messages}</div>
    </figure>
  );
}
