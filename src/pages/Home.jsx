import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-300">Portfólio Acadêmico & Profissional</span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">Davi Grah</h1>
            <p className="mt-4 max-w-xl text-slate-300">Desenvolvedor Full Stack em formação, focado em aplicações modernas para web e mobile. Crio soluções com React, Node.js e arquitetura orientada a APIs de alto desempenho.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/projetos" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Ver projetos</Link>
              <Link to="/contato" className="rounded-full border border-slate-700 px-5 py-3 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-white">Contato</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:max-w-md">
            <div className="rounded-3xl bg-slate-950/80 p-5 ring-1 ring-white/10">
              <h2 className="text-lg font-semibold text-white">Área de Atuação</h2>
              <p className="mt-3 text-slate-300">Desenvolvedor Full Stack com foco em Backend, APIs e aplicações mobile.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5 ring-1 ring-white/10">
              <h2 className="text-lg font-semibold text-white">Objetivo Profissional</h2>
              <p className="mt-3 text-slate-300">Contribuir para projetos de tecnologia que unam usabilidade e performance nas plataformas digitais.</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/20">
          <h2 className="text-3xl font-bold text-white">Mini Biografia</h2>
          <p className="mt-4 text-slate-300 leading-8">Sou estudante e desenvolvedor em constante evolução, com experiência em projetos autorais que conectam front-end moderno e lógica de backend. Minha jornada começou na automação de processos e cresceu até o desenvolvimento de aplicações completas com foco em experiência e manutenção.</p>
          <p className="mt-4 text-slate-300 leading-8">Tenho paixão por aprender novas tecnologias e estruturar soluções que resolvam problemas reais. Estou comprometido com metodologias limpas, documentação clara e entrega de produtos com alto valor para usuários.</p>
        </motion.div>

        <motion.aside initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/20">
          <div>
            <h2 className="text-3xl font-bold text-white">Tech Stack</h2>
            <p className="mt-3 text-slate-400">Linguagens, frameworks, bancos de dados e ferramentas que uso regularmente.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {['React', 'Tailwind CSS', 'JavaScript', 'Node.js', 'Git', 'Framer Motion'].map(item => (
              <span key={item} className="inline-flex items-center justify-center rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-200 shadow-sm">{item}</span>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  )
}
