import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import projects from '../data/projects'

export default function Project(){
  const { slug } = useParams()
  const project = projects.find(p=> p.slug === slug)
  if(!project) return <p className="text-slate-300">Projeto não encontrado.</p>

  return (
    <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-8">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/20">
        <Link to="/projetos" className="text-sm text-cyan-300 hover:text-cyan-200">← Voltar aos projetos</Link>
        <h1 className="mt-4 text-4xl font-bold text-white">{project.title}</h1>
        <p className="mt-3 max-w-2xl text-slate-300">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map(tech => (
            <span key={tech} className="rounded-full bg-slate-950 px-4 py-2 text-sm text-slate-200 ring-1 ring-slate-700">{tech}</span>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/20">
          <img src={project.thumbnail} alt={project.title} className="h-72 w-full rounded-3xl object-cover" />
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Objetivo do projeto</h2>
              <p className="mt-2 text-slate-300">Este projeto foi criado para demonstrar habilidades em criação de APIs, integração de front-end e geração de interfaces dinâmicas com React e backend.</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Descrição completa</h2>
              <p className="mt-2 text-slate-300">{project.description}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Funcionalidades</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">
                {project.features.map(f=> <li key={f}>{f}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Desafios técnicos</h2>
              <p className="mt-2 text-slate-300">{project.challenges}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Aprendizados</h2>
              <p className="mt-2 text-slate-300">{project.learnings}</p>
            </div>
          </section>
        </div>

        <aside className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/20">
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-white">Links técnicos</h2>
            <a href={project.repo} target="_blank" rel="noreferrer" className="block rounded-2xl bg-cyan-500 px-4 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Ver repositório</a>
            <a href={project.deploy} target="_blank" rel="noreferrer" className="block rounded-2xl border border-slate-700 px-4 py-3 text-center text-sm text-slate-200 transition hover:border-cyan-400 hover:text-white">Abrir deploy</a>
          </div>
          <div className="space-y-3 rounded-3xl bg-slate-950 p-5 text-slate-300 ring-1 ring-slate-800">
            <h3 className="text-lg font-semibold text-white">Melhorias futuras</h3>
            <ul className="list-disc space-y-2 pl-5">
              <li>Adicionar autenticação segura com JWT</li>
              <li>Melhorar a validação de formulários</li>
              <li>Otimizar performance e deploy contínuo</li>
            </ul>
          </div>
        </aside>
      </div>
    </motion.article>
  )
}
