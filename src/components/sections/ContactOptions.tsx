import { Mail, Send } from 'lucide-react';
import { SectionPills } from '../ui/SectionPills';
import { motion } from 'motion/react';
import ContactForm from '../ContactForm';

const contacts = [
  {
    label: 'Написать на почту',
    href: 'mailto:busines.levin@gmail.com',
    Icon: Mail,
    accent: 'from-[#3867d5] to-[#6548c7]',
  },
  {
    label: 'Написать в TG',
    href: 'tg://resolve?domain=LevinMSK',
    Icon: Send,
    accent: 'from-[#1596c8] to-[#3867d5]',
  },
];

export default function ContactOptions() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div className="site-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <SectionPills items={['Contact', 'Расчет стоимости']} />
          <h2 className="section-heading text-slate-900">
            Рассчитать стоимость проекта
          </h2>

          <div className="mx-auto mt-10 max-w-3xl">
            <ContactForm />
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2 sm:gap-6">
            {contacts.map(({ label, href, Icon, accent }, index) => (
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
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
