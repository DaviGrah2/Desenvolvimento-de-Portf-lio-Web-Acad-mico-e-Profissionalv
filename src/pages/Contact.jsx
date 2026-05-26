import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState({ sent: false, sending: false, message: '', error: '' })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus({ sent: false, sending: true, message: '', error: '' })

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao enviar mensagem')
      }

      setForm({ name: '', email: '', subject: '', message: '' })
      setStatus({ sent: true, sending: false, message: '', error: '' })
    } catch (error) {
      console.error('Email send error:', error)
      setStatus({ sent: false, sending: false, message: '', error: error.message || 'Não foi possível enviar. Tente novamente mais tarde.' })
    }
  }

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-8">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/20">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Contato</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Vamos conversar?</h1>
        <p className="mt-4 max-w-2xl text-slate-400">Preencha o formulário ou use um dos canais diretos para me enviar uma mensagem sobre oportunidades, projetos ou parcerias.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/20">
          {status.sent ? (
            <div className="rounded-3xl bg-green-500/10 p-6 text-green-200 ring-1 ring-green-500/20">
              <h2 className="text-2xl font-semibold">Mensagem recebida</h2>
              <p className="mt-3 text-slate-200">Obrigado! Sua mensagem foi enviada com sucesso. Em breve retornarei o contato.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {status.error && (
                <div className="rounded-3xl bg-red-500/10 p-4 text-red-200 ring-1 ring-red-500/20">
                  {status.error}
                </div>
              )}
              {status.message && (
                <div className="rounded-3xl bg-cyan-500/10 p-4 text-cyan-200 ring-1 ring-cyan-500/20">
                  {status.message}
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Nome" className="w-full rounded-3xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400" required />
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="E-mail" className="w-full rounded-3xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400" required />
              </div>
              <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Assunto" className="w-full rounded-3xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400" />
              <textarea name="message" value={form.message} onChange={handleChange} placeholder="Mensagem" rows="6" className="w-full rounded-3xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400" required />
              <button type="submit" disabled={status.sending} className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-700">
                {status.sending ? 'Enviando...' : 'Enviar mensagem'}
              </button>
            </form>
          )}
        </div>

        <aside className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/20">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-white">Canais Diretos</h2>
              <p className="mt-3 text-slate-400">Use qualquer um dos links para conversar diretamente comigo.</p>
            </div>
            <div className="space-y-4 rounded-3xl bg-slate-950/80 p-6 ring-1 ring-slate-800">
              <p className="text-slate-300"><strong>Email:</strong> <a href="mailto:davigrah2010@gmail.com" className="text-cyan-300 hover:text-cyan-200">davigrah2010@gmail.com</a></p>
              <p className="text-slate-300"><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/DaviGrah2" target="_blank" rel="noreferrer" className="text-cyan-300 hover:text-cyan-200">linkedin.com/in/DaviGrah2</a></p>
              <p className="text-slate-300"><strong>GitHub:</strong> <a href="https://github.com/DaviGrah2" target="_blank" rel="noreferrer" className="text-cyan-300 hover:text-cyan-200">github.com/DaviGrah2</a></p>
              <p className="text-slate-300"><strong>Instagram:</strong> <a href="https://instagram.com/grah_hz" target="_blank" rel="noreferrer" className="text-cyan-300 hover:text-cyan-200">@grah_hz</a></p>
            </div>
          </div>
        </aside>
      </div>
    </motion.section>
  )
}
