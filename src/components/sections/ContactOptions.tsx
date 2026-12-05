import { Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';

const contacts = [
  {
    label: 'Написать на почту',
    detail: 'busines.levin@gmail.com',
    href: 'mailto:busines.levin@gmail.com',
    Icon: Mail,
    accent: 'from-[#3867d5] to-[#6548c7]',
  },
  {
    label: 'Написать в TG',
    detail: 'Связаться в Telegram',
    href: 'tg://resolve?domain=LevinMSK',
    Icon: Send,
    accent: 'from-[#1596c8] to-[#3867d5]',
  },
];

export default function ContactOptions() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-slate-100/35 bg-[linear-gradient(180deg,#e8f2f6_0%,#edf4f7_42%,#f5edf3_100%)] py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_12%,rgba(255,255,255,0.46),transparent_34%),radial-gradient(circle_at_88%_20%,rgba(194,226,249,0.24),transparent_42%),radial-gradient(circle_at_80%_84%,rgba(244,214,230,0.22),transparent_46%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_88%_72%_at_50%_44%,#000_62%,transparent_100%)]" />
      <div className="section-fade-bottom fade-rose" />

      <div className="site-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="text-4xl font-black leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Рассчитать стоимость проекта
          </h2>

          <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2 sm:gap-6">
            {contacts.map(({ label, detail, href, Icon, accent }, index) => (
              <motion.div
                key={href}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-[26px] border border-white/80 bg-white/70 p-6 shadow-[0_18px_48px_rgba(47,65,98,0.10)] backdrop-blur-xl sm:p-8"
              >
                <a
                  href={href}
                  className={`group inline-flex min-h-[60px] w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r ${accent} px-6 py-4 text-base font-bold text-white shadow-[0_12px_28px_rgba(56,87,170,0.24)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(56,87,170,0.32)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700`}
                >
                  <Icon size={20} aria-hidden="true" />
                  {label}
                </a>
                <a
                  href={href}
                  className="mt-4 inline-block text-sm font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4 transition hover:text-blue-700 hover:decoration-blue-400"
                >
                  {detail}
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
