import React from 'react'
import { motion } from 'framer-motion'
import projects from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export default function Projects(){
  return (
   <section className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} >
         <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Catálogo de projetos</p>
        <h2 className="mt-2 text-4xl font-bold text-white">Trabalhos selecionados</h2>
        <p className="mt-4 max-w-2xl text-slate-400">Explore minhas principais aplicações autorais, com foco em estrutura de código, interface moderna e integração de APIs.</p>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="grid gap-6 sm:grid-cols-2">
        {projects.map(p=> (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </motion.div>
    </section>

  )
}
