import { useState } from 'react';
import { site } from '@lib/site';
import './contact-form.css';

const projectTypes = [
  'Сайт-визитка',
  'Лендинг',
  'Корпоративный сайт',
  'Интернет-магазин',
  'Мобильное приложение',
  'UI/UX Дизайн',
  'Другое',
];

const budgets = ['до 500 BYN', '500 – 1 500 BYN', '1 500 – 5 000 BYN', 'более 5 000 BYN', 'Пока не знаю'];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get('name') ?? '';
    const contact = data.get('contact') ?? '';
    const type = data.get('type') ?? '';
    const budget = data.get('budget') ?? '';
    const message = data.get('message') ?? '';

    const subject = encodeURIComponent(`Бриф: ${type} — ${name}`);
    const body = encodeURIComponent(
      `Имя: ${name}\nКонтакт: ${contact}\nТип проекта: ${type}\nБюджет: ${budget}\n\n${message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="contact-form__success" role="status">
        <p className="contact-form__success-icon">✓</p>
        <h3>Заявка отправлена</h3>
        <p className="muted">
          Открыли ваш почтовый клиент с готовым брифом. Если он не открылся — напишите нам
          напрямую, ответим в течение дня.
        </p>
        <a className="btn btn--gold" href={site.telegramHref} target="_blank" rel="noopener noreferrer">
          Написать в Telegram
        </a>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label className="label" htmlFor="cf-name">Имя</label>
          <input className="input" id="cf-name" name="name" type="text" required placeholder="Как к вам обращаться" />
        </div>
        <div className="field">
          <label className="label" htmlFor="cf-contact">Телефон или e-mail</label>
          <input className="input" id="cf-contact" name="contact" type="text" required placeholder="+375 __ ___ __ __" />
        </div>
        <div className="field">
          <label className="label" htmlFor="cf-type">Тип проекта</label>
          <select className="select" id="cf-type" name="type" defaultValue={projectTypes[2]}>
            {projectTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label className="label" htmlFor="cf-budget">Бюджет</label>
          <select className="select" id="cf-budget" name="budget" defaultValue={budgets[1]}>
            {budgets.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="field field--wide">
          <label className="label" htmlFor="cf-message">О проекте</label>
          <textarea
            className="textarea"
            id="cf-message"
            name="message"
            placeholder="Пара слов о задаче, целях и сроках"
          ></textarea>
        </div>
      </div>
      <div className="contact-form__footer">
        <button className="btn btn--solid" type="submit">Отправить бриф</button>
        <p className="contact-form__hint muted">Нажимая кнопку, вы соглашаетесь с обработкой данных.</p>
      </div>
    </form>
  );
}