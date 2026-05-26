import React from 'react'
import { Link } from 'react-router-dom'

export default function ProjectCard({project}){
  return (
    <article className="bg-slate-800 rounded-lg shadow p-4 hover:shadow-lg transition">
      <img src={project.thumbnail} alt="thumbnail" className="w-full h-40 object-cover rounded" />
      <h3 className="mt-3 font-semibold text-lg">{project.title}</h3>
      <p className="text-sm text-gray-400">{project.short}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {project.tech.map(t=> (
          <span key={t} className="text-xs bg-slate-700 px-2 py-1 rounded">{t}</span>
        ))}
      </div>
      <Link to={`/projeto/${project.slug}`} className="inline-block mt-4 text-blue-600">Ver detalhes →</Link>
    </article>
  )
}
