import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon, InstagramIcon } from '@/components/ui/icons'

const contacts = [
  {
    label: 'Email',
    value: 'aarthurcesardev@gmail.com',
    href: 'mailto:aarthurcesardev@gmail.com',
    icon: Mail,
  },
  {
    label: 'GitHub',
    value: 'github.com/aarthurcesar',
    href: 'https://github.com/aarthurcesar',
    icon: GithubIcon,
  },
  {
    label: 'Instagram',
    value: '@arthurcdev_',
    href: 'https://instagram.com/arthurcdev_',
    icon: InstagramIcon,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/aarthurcesar',
    href: 'https://linkedin.com/in/aarthurcesar',
    icon: LinkedinIcon,
  },
]

export function ContactSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-24" ref={ref}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-purple-400 text-sm font-medium tracking-widest uppercase">Contato</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">Vamos conversar</h2>
          <p className="text-slate-400 mb-12">
            Tem um projeto em mente? Entre em contato e vamos transformar sua ideia em realidade.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {contacts.map((contact, i) => {
            const Icon = contact.icon
            return (
              <motion.a
                key={contact.label}
                href={contact.href}
                target={contact.label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ y: -4 }}
                className="flex-1 bg-[#161b22] border border-slate-800 hover:border-purple-600/50 rounded-xl p-6 flex flex-col items-center gap-3 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-600/10 border border-purple-600/20 flex items-center justify-center group-hover:bg-purple-600/20 transition-colors">
                  <Icon size={20} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">{contact.label}</p>
                  <p className="text-sm text-slate-300 group-hover:text-white transition-colors font-medium">
                    {contact.value}
                  </p>
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
