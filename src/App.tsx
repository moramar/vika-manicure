import { useRef, useState } from 'react'

const looks = ['Нежный нюд', 'Вишнёвый глянец', 'Тонкий френч']
const services = [
  ['Маникюр без покрытия', 'Аккуратная форма и уход за кутикулой', 'от 400 ₴', '45–60 мин'],
  ['Маникюр с гель-лаком', 'Однотонное покрытие в выбранном оттенке', 'от 650 ₴', '75–90 мин'],
  ['Маникюр с дизайном', 'Френч, акценты и идеи под настроение', 'от 750 ₴', '90–120 мин'],
]
const socials: { label: string; url?: string }[] = [{ label: 'Telegram' }, { label: 'Instagram' }]

function Spark({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 1c0 7-4 11-11 11 7 0 11 4 11 11 0-7 4-11 11-11C16 12 12 8 12 1Z" fill="currentColor"/></svg>
}

function Photo({ gallery, index = 0 }: { gallery?: boolean; index?: number }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className="grid h-full place-content-center bg-[#e6d9cd] text-[#672638]">Фото недоступно</div> :
    <img className={gallery ? 'absolute top-0 h-full w-[300%] max-w-none object-fill' : 'h-full w-full object-cover'} style={gallery ? { left: `${-100 * index}%` } : undefined} src={gallery ? './manicure-gallery.png' : './manicure-hero.png'} alt={gallery ? looks[index] : 'Глянцевый винный маникюр на фоне мягкой ткани'} onError={() => setFailed(true)} />
}

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [service, setService] = useState(services[1][0])
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  function book(value = services[1][0]) {
    setService(value)
    setDraft('')
    setCopied(false)
    dialog.current?.showModal()
  }
  return <>
    <header id="top" className="bg-[#602536] text-[#fff8f2]">
      <div className="shell flex min-h-[88px] flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
        <a href="#top" className="flex min-h-11 items-center gap-2.5 focus-visible:outline-[#fff8f2]" aria-label="Вика, мастер маникюра — начало страницы"><Spark className="w-4 shrink-0 text-[#efc3b3]"/><span><span className="display block text-4xl font-semibold leading-[.85]">Вика</span><span className="mt-1 block text-sm text-[#f3d8cf]">Мастер маникюра</span></span></a>
        <nav aria-label="Разделы страницы" className="order-last flex w-full justify-evenly gap-2 border-t border-[#986573] pt-2 text-base font-medium md:order-none md:w-auto md:justify-center md:gap-2 md:border-0 md:pt-0">
          {['Работы', 'Услуги', 'Обо мне'].map((text, i) => <a className="inline-flex min-h-11 items-center rounded-full px-3 hover:bg-[#78364a] focus-visible:outline-[#fff8f2] md:px-4" key={text} href={`#${['works', 'services', 'about'][i]}`}>{text}</a>)}
        </nav>
        <button className="pill bg-[#fff8f2] px-4 text-[#602536] hover:bg-[#f3d8cf] focus-visible:outline-[#fff8f2] sm:px-6" onClick={() => book()}>Записаться <span aria-hidden="true">↗</span></button>
      </div>
    </header>
    <main>
      <section className="shell grid items-center gap-9 py-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:py-14">
        <div>
          <div className="eyebrow mb-6 flex items-center gap-3"><span className="h-px w-7 bg-[#672638]"/> МАНИКЮР В ЧЕРНОМОРСКЕ</div>
          <h1 className="display text-[clamp(3.15rem,6.05vw,6rem)] leading-[.9] tracking-[-.055em]">Красота<br/>в <em className="font-medium text-[#672638]">деталях.</em></h1>
          <p className="mt-6 max-w-[345px] text-base leading-relaxed text-[#62524d]">Аккуратный маникюр, любимые оттенки и немного времени только для себя.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <button className="pill primary" onClick={() => book()}>Записаться на маникюр <span aria-hidden="true">↗</span></button>
            <a className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#672638] underline decoration-[#a77e84] underline-offset-4" href="#works">Смотреть работы <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="relative aspect-[1.43] overflow-hidden rounded-[22px] bg-[#e6d9cd]">
          <Photo/>
          <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-[#fcf7f1] px-4 py-2.5 text-sm text-[#672638]"><Spark className="h-3.5 w-3.5"/> Маникюр с заботой</span>
        </div>
      </section>
      <div className="bg-[#602536] text-[#fff6ee]">
        <div className="shell flex flex-wrap justify-center gap-x-9 gap-y-3 py-4 text-sm md:justify-between">
          {['Аккуратная обработка', 'Стерильные инструменты', 'Внимание к деталям'].map(text => <span key={text} className="flex items-center gap-3"><Spark className="h-3.5 w-3.5 text-[#efc3b3]"/>{text}</span>)}
        </div>
      </div>
      <section className="shell py-14" id="works">
        <div className="eyebrow">01 / ПОРТФОЛИО</div>
        <div className="mb-7 mt-2 flex flex-wrap items-end justify-between gap-3">
          <h2 className="display text-5xl tracking-tight md:text-6xl">Работы</h2>
          <p className="max-w-72 text-sm leading-relaxed text-[#62524d]">От полупрозрачного нюда до глубоких, насыщенных оттенков.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {looks.map((look, i) => <figure key={look}>
            <div className="relative aspect-[1.14] overflow-hidden rounded-2xl bg-[#e6d9cd]"><Photo gallery index={i}/></div>
            <figcaption className="mt-3 flex items-center gap-3"><span className="eyebrow">0{i + 1}</span><span>{look}</span></figcaption>
          </figure>)}
        </div>
        <p className="mt-5 text-sm text-[#62524d]">Иллюстрации для вдохновения — не фотографии работ Вики.</p>
      </section>
      <section id="services" className="bg-[#f0e6de] py-14">
        <div className="shell">
          <div className="eyebrow">02 / УСЛУГИ</div>
          <h2 className="display mb-6 mt-2 text-5xl tracking-tight md:text-6xl">Выберите маникюр</h2>
          <p className="mb-6 text-sm text-[#62524d]">Цены и время указаны для ориентира. Точную стоимость и длительность уточняйте у Вики перед записью.</p>
          {services.map(([name, description, price, duration]) => <div key={name} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-4 border-t border-[#ccbbb1] py-5 sm:grid-cols-[minmax(0,1fr)_9rem_auto] sm:gap-x-6">
            <div className="col-span-2 sm:col-span-1"><h3 className="text-lg font-medium">{name}</h3><p className="mt-1 text-sm text-[#62524d]">{description}</p></div>
            <div><p className="text-lg font-semibold text-[#672638]">{price}</p><p className="mt-1 text-sm text-[#62524d]">{duration}</p></div>
            <button className="pill border border-[#672638] px-5 text-[#672638] hover:bg-[#e8d9d2]" onClick={() => book(name)} aria-label={`Выбрать услугу: ${name}`}>Выбрать ↗</button>
          </div>)}
        </div>
      </section>
      <section id="about" className="shell py-14">
        <div className="eyebrow">03 / ОБО МНЕ</div>
        <h2 className="display mb-4 mt-2 text-5xl md:text-6xl">Привет, я Вика</h2>
        <p className="mb-6 max-w-lg leading-relaxed text-[#62524d]">Я мастер маникюра. Помогу подобрать оттенок и форму, с которыми вам будет комфортно каждый день.</p>
        <button className="pill primary" onClick={() => book()}>Записаться на маникюр ↗</button>
      </section>
    </main>
    <footer className="bg-[#602536] text-[#fff8f2]" id="contacts">
      <div className="shell grid gap-8 py-10 sm:grid-cols-[1.2fr_1fr] sm:py-12">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium tracking-[.13em] text-[#f3d8cf]"><Spark className="h-4 w-4"/> ЧЕРНОМОРСК</div>
          <h2 className="display mt-2 text-5xl leading-none">Связь и запись</h2>
          <a className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4 focus-visible:outline-[#fff8f2]" href="https://www.google.com/maps/search/?api=1&query=Chornomorsk%2C%20Ukraine" target="_blank" rel="noreferrer">Черноморск на карте <span aria-hidden="true">↗</span></a>
        </div>
        <div className="sm:justify-self-end">
          <h3 className="font-medium">Соцсети</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {socials.map(({ label, url }) => url
              ? <a key={label} className="pill border border-[#d9a9ab] px-4 focus-visible:outline-[#fff8f2]" href={url} target="_blank" rel="noreferrer">{label} ↗</a>
              : <span key={label} className="pill border border-[#b9818b] px-4 text-[#f3d8cf]">{label}</span>)}
          </div>
          {socials.some(({ url }) => !url) && <p className="mt-2 text-sm text-[#f3d8cf]">Ссылки на профили пока не добавлены.</p>}
          <button className="pill mt-5 bg-[#fff8f2] px-5 text-[#602536] hover:bg-[#f3d8cf] focus-visible:outline-[#fff8f2]" onClick={() => book()}>Подготовить сообщение для записи</button>
        </div>
      </div>
    </footer>
    <dialog ref={dialog} aria-labelledby="booking-title" className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-[#fcf7f1] p-6 text-[#2f211e] backdrop:bg-[#2f211e]/60">
      <div className="flex items-center justify-between gap-2"><h2 className="display text-4xl" id="booking-title">Запись к Вике</h2><button className="pill px-4 text-xl" aria-label="Закрыть" onClick={() => dialog.current?.close()}>×</button></div>
      <p className="mt-3 text-sm text-[#62524d]">Подготовьте сообщение для записи. Сайт не отправляет его и не бронирует время.</p>
      <form className="mt-5 grid gap-4" onSubmit={event => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setDraft(`Вика, привет! Меня зовут ${data.get('name')}. Хочу записаться на услугу «${service}». Удобное время: ${data.get('time')}. Подскажите, пожалуйста, какие есть свободные окна?`)
        setCopied(false)
      }}>
        <label className="field">Ваше имя<input name="name" autoComplete="given-name" required placeholder="Как к вам обращаться?" /></label>
        <label className="field">Услуга<select value={service} onChange={event => setService(event.target.value)}>{services.map(([name]) => <option key={name}>{name}</option>)}</select></label>
        <label className="field">Удобное время<input name="time" required placeholder="Например, в субботу утром" /></label>
        <button className="pill primary" type="submit">Подготовить сообщение</button>
      </form>
      {draft && <div className="mt-4 grid gap-2"><label className="field">Готовый текст<textarea rows={4} readOnly value={draft}/></label><button className="pill border border-[#672638] px-4" onClick={async () => { try { await navigator.clipboard.writeText(draft); setCopied(true) } catch { dialog.current?.querySelector('textarea')?.select() } }}>{copied ? 'Скопировано' : 'Скопировать текст'}</button></div>}
    </dialog>
  </>
}
