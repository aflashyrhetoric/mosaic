import { Hono } from 'hono'

const mosaic = new Hono()

mosaic.post('/get-worksheet', async (c) => {
  const body = await c.req.json()
  return c.json({ result: 'something' })
})

export default mosaic