import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80 py-8 text-slate-500">
      <div className="container mx-auto px-4 text-center text-sm">
        <p>© {new Date().getFullYear()} Davi Grah. Todos os direitos reservados.</p>
        <p className="mt-2">Use o menu para navegar pelas seções e conferir os projetos em detalhes.</p>
      </div>
    </footer>
  )
}
