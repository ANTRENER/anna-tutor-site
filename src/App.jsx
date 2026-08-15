import { useState, useRef, Fragment } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import annaPhoto from './assets/ania_sajt.jpg'
import {
  TELEGRAM,
  TELEGRAM_HANDLE,
  studentServices,
  tutorServices,
  studentPrices,
  tutorPrices,
  portfolio,
} from './data.js'

function CTAButton({ children, className = '' }) {
  return (
    <a
      href={TELEGRAM}
      target="_blank"
      rel="noopener noreferrer"
      className={`cta ${className}`}
    >
      <span className="cta__shine" aria-hidden="true" />
      <span className="cta__label">{children}</span>
    </a>
  )
}

function Portfolio() {
  const [i, setI] = useState(0)
  const n = portfolio.length
  const go = (d) => setI((prev) => (prev + d + n) % n)

  // Свайп рукой (мышь + тач через Pointer Events)
  const drag = useRef({ x: 0, active: false })
  const onDown = (e) => { drag.current = { x: e.clientX, active: true } }
  const onUp = (e) => {
    if (!drag.current.active) return
    drag.current.active = false
    const dx = e.clientX - drag.current.x
    if (dx <= -50) go(1)
    else if (dx >= 50) go(-1)
  }

  return (
    <div className="carousel">
      <button className="carousel__arrow left" onClick={() => go(-1)} aria-label="Назад">‹</button>

      <div
        className="carousel__viewport"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerLeave={onUp}
      >
        <div className="carousel__track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {portfolio.map((item, idx) => (
            <figure className="slide" key={idx}>
              <div className="slide__frame glass">
                <div className="slide__badge">{item.tag}</div>
                <p className="slide__title">{item.title}</p>

                {item.images && item.images.length ? (
                  <div className={`slide__imgs count-${item.images.length}`}>
                    {item.images.map((src, k) => (
                      <img
                        src={src}
                        alt={item.title}
                        className="slide__photo"
                        key={k}
                        draggable={false}
                      />
                    ))}
                  </div>
                ) : null}

                {item.review && (
                  <div className="slide__review">
                    <span className="slide__review-label">мини-отзыв</span>
                    <img src={item.review} alt="Отзыв" className="slide__review-img" draggable={false} />
                  </div>
                )}
              </div>
              <figcaption className="slide__caption">
                <strong>{idx + 1})</strong> {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <button className="carousel__arrow right" onClick={() => go(1)} aria-label="Вперёд">›</button>

      <div className="carousel__dots">
        {portfolio.map((_, idx) => (
          <button
            key={idx}
            className={`dot ${idx === i ? 'active' : ''}`}
            onClick={() => setI(idx)}
            aria-label={`Слайд ${idx + 1}`}
          />
        ))}
      </div>
      <p className="carousel__hint">Листайте пальцем или стрелками →</p>
    </div>
  )
}

export default function App() {
  return (
    <div className="page">
      {/* мягкие розовые блобы фона */}
      <div className="bg-blob b1" />
      <div className="bg-blob b2" />
      <div className="bg-blob b3" />

      {/* ================= HERO ================= */}
      <header className="hero container">
        <div className="hero__note glass">
          Я репетитор и научный консультант с&nbsp;<b>5-летним опытом</b>.
        </div>

        <figure className="photo-card glass">
          <img src={annaPhoto} alt="Анна" className="photo" />
          <figcaption className="photo-name">Анна</figcaption>
        </figure>

        <blockquote className="hero__quote">
          <span className="quote-mark">“</span>
          За плечами — путь от студенческой курсовой до кандидатской диссертации.
          Хорошо знаю ГОСТ, вузовские стандарты и тонкости защиты.
          <br />
          <br />
          Мои тексты всегда проходят проверку на плагиат, а слайды получают похвалу
          от комиссии.
          <br />
          Работаю со студентами любых специальностей и с коллегами-репетиторами,
          которым нужны готовые методические материалы.
          <span className="quote-mark quote-mark--close">”</span>
        </blockquote>

        <div className="hero__cta">
          <CTAButton className="cta--xl">заказать услугу</CTAButton>
        </div>
      </header>

      {/* ============== ДЛЯ СТУДЕНТОВ ============== */}
      <section className="container section">
        <h2 className="section-title">
          <span className="hl">Для студентов</span>
        </h2>

        <div className="table-card glass">
          <div className="trow thead">
            <div>Услуга</div>
            <div>Что входит</div>
            <div>Сроки</div>
          </div>
          {studentServices.map((s, idx) => (
            <div className="trow" key={idx}>
              <div className="cell-service">{s.service}</div>
              <div className="cell-muted">{s.includes}</div>
              <div className="cell-term">{s.term}</div>
            </div>
          ))}
        </div>

        <div className="combo glass">
          <span className="combo__title">Комбо-пакет — диплом + презентация + речь</span>
          <span className="combo__save">🎁 Скидка 15% при заказе всех трёх услуг</span>
        </div>
      </section>

      {/* ============== ДЛЯ РЕПЕТИТОРОВ ============== */}
      <section className="container section">
        <h2 className="section-title">
          <span className="hl hl--violet">Для репетиторов</span>
        </h2>

        <div className="table-card glass">
          <div className="trow thead two">
            <div>Услуга</div>
            <div>Описание</div>
          </div>
          {tutorServices.map((s, idx) => (
            <div className="trow two" key={idx}>
              <div className="cell-service">{s.service}</div>
              <div className="cell-muted">{s.desc}</div>
            </div>
          ))}
        </div>

        <div className="combo combo--violet glass">
          <span className="combo__eyebrow">полный аутсорс подготовки материалов</span>
          <span className="combo__title">Абонемент на месяц</span>
          <span className="combo__save combo__save--violet">
            4 комплекта (презентация + тест) со скидкой 20% — идеально для регулярных занятий
          </span>
        </div>
      </section>

      {/* ================= ЦЕНЫ ================= */}
      <section className="container section">
        <h2 className="section-title"><span className="hl">Цены</span></h2>
        <p className="prices-note">
          Окончательная стоимость зависит от сложности, объёма и срочности.
        </p>

        <div className="prices-grid">
          <div className="price-card glass">
            <h3 className="price-card__head">Для студентов</h3>
            {studentPrices.map((p, idx) => (
              <Fragment key={idx}>
                {p.highlight && (
                  <div className="fix-note">
                    Исправлю работу любой сложности, чтобы она прошла проверку и
                    удовлетворила преподавателя&nbsp;— <b>от 1000 ₽</b>
                  </div>
                )}
                <div className={`prow ${p.highlight ? 'prow--hl' : ''}`}>
                  <span className="prow__name">{p.service}</span>
                  <span className="prow__price">
                    {p.price}
                    {p.note && <em className="prow__note">{p.note}</em>}
                  </span>
                </div>
              </Fragment>
            ))}
          </div>

          <div className="price-card glass">
            <h3 className="price-card__head price-card__head--violet">Для репетиторов</h3>
            {tutorPrices.map((p, idx) => (
              <div className={`prow ${p.highlight ? 'prow--hl' : ''}`} key={idx}>
                <span className="prow__name">{p.service}</span>
                <span className="prow__price">
                  {p.price}
                  {p.note && <em className="prow__note">{p.note}</em>}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="urgent-note">Срочный заказ (менее 24 часов) +30% к цене.</p>
      </section>

      {/* ================= ПОРТФОЛИО ================= */}
      <section className="container section">
        <h2 className="section-title"><span className="hl">Портфолио</span></h2>
        <Portfolio />
      </section>

      {/* ================= КОНТАКТ / TG + QR ================= */}
      <section className="container section contact">
        <div className="contact__card glass">
          <div className="contact__text">
            <h3>Готовы начать?</h3>
            <p>Напишите мне в Telegram — обсудим задачу, сроки и стоимость.</p>
            <CTAButton>Написать в Telegram {TELEGRAM_HANDLE}</CTAButton>
          </div>

          <a
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="qr-wrap"
            aria-label="QR-код на Telegram"
          >
            <div className="qr glass">
              <QRCodeSVG
                value={TELEGRAM}
                size={168}
                bgColor="transparent"
                fgColor="#e5559b"
                level="M"
                marginSize={2}
              />
            </div>
            <span className="qr-caption">Наведите камеру · {TELEGRAM_HANDLE}</span>
          </a>
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Анна · Репетитор и научный консультант</span>
      </footer>
    </div>
  )
}
