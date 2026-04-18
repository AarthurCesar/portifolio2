import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const skills = [
  'React', 'TypeScript', 'JavaScript', 'HTML/CSS',
  'Tailwind CSS', 'Node.js', 'Git', 'Figma',
  'Vite', 'REST APIs', 'Chrome Extensions', 'Responsive Design',
]

export function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-24" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-purple-400 text-sm font-medium tracking-widest uppercase">Sobre</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">Quem sou eu</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-slate-400 leading-relaxed mb-4">
              Sou desenvolvedor front-end apaixonado por criar interfaces modernas e funcionais.
              Tenho experiência em construir aplicações web responsivas, extensões para browsers
              e projetos que combinam design e código de forma eficiente.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Gosto de transformar ideias em experiências digitais que realmente funcionam,
              com atenção aos detalhes visuais e à experiência do usuário.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-4 text-slate-200">Tecnologias</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.04 }}
                  className="px-3 py-1.5 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700 hover:border-purple-600 hover:text-purple-300 transition-colors"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
