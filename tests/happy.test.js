import {test, expect} from 'vitest'
import {statusServer} from '../src/server.js'

test('the status endpoint is ready', async () => {
  const server = statusServer()
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  try {
    const response = await fetch('http://127.0.0.1:' + server.address().port)
    expect(await response.json()).toEqual({service: 'Paper Harbor', ready: true})
  } finally { server.close() }
})
