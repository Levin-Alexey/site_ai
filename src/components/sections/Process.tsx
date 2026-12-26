import { motion } from 'motion/react';
import { SectionTitle } from '../ui/SectionTitle';

const steps = [
  {
    num: '01',
    title: 'Полный анализ задачи',
    desc: 'Брифинг, изучение текущих процессов и точек потерь в поддержке и продажах. Фиксируем цели и метрики, по которым будем оценивать результат.',
    points: ['Бриф и интервью с командой', 'Разбор текущих диалогов и заявок', 'Цели, KPI и границы проекта'],
    term: 'Срок: 1-3 дня',
    stripe: 'from-cyan-500 to-sky-500',
    badge: 'from-cyan-500/22 to-sky-500/12 border-cyan-200/80 text-cyan-700',
    dot: 'bg-cyan-500',
  },
  {
    num: '02',
    title: 'Проектирование сценариев',
    desc: 'Формируем карту диалогов, логику автоматизации и единый tone of voice. Согласовываем сценарии до начала разработки, чтобы не переделывать.',
    points: ['Карта диалогов и ветвление', 'Правила передачи менеджеру', 'Tone of voice под ваш бренд'],
    term: 'Срок: 3-5 дней',
    stripe: 'from-blue-500 to-indigo-500',
    badge: 'from-blue-500/22 to-indigo-500/12 border-blue-200/80 text-blue-700',
    dot: 'bg-blue-500',
  },
  {
    num: '03',
    title: 'Подготовка базы знаний',
    desc: 'Собираем документы и регламенты, структурируем и загружаем в RAG. Агент отвечает по вашим данным, а не придумывает ответы.',
    points: ['Сбор и очистка материалов', 'Структурирование и разметка', 'Загрузка в RAG и проверка ответов'],
    term: 'Срок: 3-7 дней',
    stripe: 'from-violet-500 to-fuchsia-500',
    badge: 'from-violet-500/22 to-fuchsia-500/12 border-violet-200/80 text-violet-700',
    dot: 'bg-violet-500',
  },
  {
    num: '04',
    title: 'Разработка и интеграции',
    desc: 'Реализуем агента, подключаем API, CRM и внутренние сервисы в общий контур. Показываем промежуточные версии, чтобы вы видели прогресс.',
    points: ['Разработка логики агента', 'Интеграции с CRM и мессенджерами', 'Промежуточные демо для согласования'],
    term: 'Срок: 1-3 недели',
    stripe: 'from-emerald-500 to-teal-500',
    badge: 'from-emerald-500/22 to-teal-500/12 border-emerald-200/80 text-emerald-700',
    dot: 'bg-emerald-500',
  },
  {
    num: '05',
    title: 'Запуск и развитие проекта',
    desc: 'Тестируем, запускаем в прод и дообучаем на реальных диалогах и бизнес-данных. Следим за метриками и регулярно улучшаем качество ответов.',
    points: ['Тестирование и запуск в прод', 'Дообучение на реальных диалогах', 'Отчеты и развитие сценариев'],
    term: 'Поддержка после запуска',
    stripe: 'from-amber-500 to-orange-500',
    badge: 'from-amber-500/24 to-orange-500/14 border-amber-200/80 text-amber-700',
    dot: 'bg-amber-500',
  },
];

export default function Process() {
  return (
    <section className="-mt-px pt-[calc(7rem+1px)] pb-28 relative isolate overflow-hidden">
      <div className="site-shell relative z-10">
        <SectionTitle
          pills={['Workflow', 'Этапы работы']}
          title="Как мы работаем"
          subtitle="Прозрачный процесс от первой встречи до запуска готового продукта без срыва сроков."
        />

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 md:gap-7">
          <div className="pointer-events-none absolute inset-0 -z-10 rounded-[34px] bg-white/14"></div>
          {steps.map((step, i) => {
            const placement = i === 3 ? 'lg:col-span-2 lg:col-start-2' : 'lg:col-span-2';

            return (
              <motion.article
                key={step.num}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`group relative flex min-h-0 flex-col overflow-hidden rounded-[22px] border border-t-0 border-white/78 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(245,248,251,0.90))] px-5 pt-6 pb-5 shadow-[0_20px_44px_rgba(25,31,45,0.11),0_6px_18px_rgba(25,31,45,0.05),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-200/95 hover:bg-white hover:shadow-[0_28px_58px_rgba(25,31,45,0.14),0_8px_22px_rgba(25,31,45,0.08)] sm:min-h-[500px] sm:rounded-[28px] sm:px-8 sm:pt-9 sm:pb-6 ${placement}`}
              >
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${step.stripe}`}></div>
                <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(159,211,245,0.34),transparent_68%)] blur-2xl transition-transform duration-500 group-hover:scale-110"></div>

                <div className="mb-7 flex h-28 w-full items-center justify-between">
                  <div
                    className={`flex h-[84px] w-[84px] items-center justify-center rounded-[1.5rem] border bg-gradient-to-br text-[2rem] font-black shadow-[0_12px_26px_rgba(15,23,42,0.10)] transition-transform duration-300 group-hover:scale-[1.04] group-hover:-rotate-1 ${step.badge}`}
                  >
                    {step.num}
                  </div>
                  <span className="text-xs font-bold tracking-[0.18em] text-slate-400 uppercase">Этап {i + 1} / {steps.length}</span>
                </div>

                <div className="flex flex-1 flex-col">
                  <h3 className="mb-2.5 text-[1.28rem] leading-[1.35] font-semibold tracking-[-0.02em] text-[#050505] sm:text-[1.55rem]">{step.title}</h3>
                  <p className="mb-5 text-[0.95rem] leading-[1.55] font-normal text-[#4a4a4d] sm:text-[1.02rem]">{step.desc}</p>

                  <ul className="mb-6 flex flex-col gap-2.5 sm:mb-8">
                    {step.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[0.92rem] leading-[1.45] text-[#2c2c2f]">
                        <span className={`mt-[0.45rem] h-2 w-2 shrink-0 rounded-full ${step.dot}`}></span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto inline-flex min-h-[50px] w-full items-center justify-center rounded-[16px] border-2 border-slate-900/10 bg-slate-50/80 px-5 py-3 text-[0.92rem] font-semibold text-[#111111] sm:min-h-[56px] sm:rounded-[18px] sm:text-[0.95rem]">
                    {step.term}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
