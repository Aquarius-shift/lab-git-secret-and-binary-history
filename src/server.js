import {createServer} from 'node:http'
import {pathToFileURL} from 'node:url'

export function statusServer() {
  return createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'application/json'})
    res.end(JSON.stringify({service: 'Paper Harbor', ready: true}))
  })
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  statusServer().listen(3101, '127.0.0.1', () => console.log('http://127.0.0.1:3101'))
}
