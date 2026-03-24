import { Hono } from 'hono'
import mosaic from './routes/mosaic'

const app = new Hono()

app.get('/mosaic/get-worksheet', (c) => {
  return c.text('Hello Hono!')
})

app.route('/mosaic', mosaic)

export default app
