const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const path = require('path')
const { Resend } = require('resend')

dotenv.config()

const resend = new Resend(process.env.RESEND_API_KEY)

const app = express()
const port = process.env.PORT || 5000


app.use(cors())
app.use(express.json())

app.post('/api/send-email', async (req, res) => {
  const { name, email, subject, message } = req.body

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Campos obrigatórios ausentes.' })
  }

  if (!process.env.EMAIL_HOST || !process.env.EMAIL_USER || !process.env.EMAIL_PASS || !process.env.EMAIL_TO) {
    return res.status(500).json({ error: 'Servidor de email não configurado. Verifique o arquivo .env.' })
  }

  try {
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'davigrah2010@gmail.com',
      replyTo: email,
      subject: subject || 'Novo contato pelo portfólio',

      html: `
    <h2>Novo contato</h2>

    <p><strong>Nome:</strong> ${name}</p>

    <p><strong>Email:</strong> ${email}</p>

    <p><strong>Assunto:</strong> ${subject || 'Sem assunto'}</p>

    <p><strong>Mensagem:</strong><br/>
    ${message.replace(/\n/g, '<br/>')}
    </p>
  `,
    })

    res.json({ success: true })
  } catch (error) {
    console.error('Erro ao enviar email:', error)
    const errorMessage = process.env.NODE_ENV === 'production'
      ? 'Não foi possível enviar o email agora. Tente novamente mais tarde.'
      : error.message || 'Erro desconhecido ao enviar email.'

    res.status(500).json({ error: errorMessage })
  }
})

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')))
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'))
  })
}

app.listen(port, () => {
  console.log(`Servidor de email rodando em http://localhost:${port}`)
})
