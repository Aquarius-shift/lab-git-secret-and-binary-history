import {test, expect} from 'vitest'
import {execFileSync, spawnSync} from 'node:child_process'

const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trim()
if (git('rev-parse','--is-shallow-repository') === 'true' || Number(git('rev-list','--count','HEAD')) < 2)
  throw Error('Incomplete exercise history. Follow the clone instructions in the README.')

test('#101 credential review', () => {
  const marker = ['KUMBHA','DEMO','SECRET','9f8a7b6c5d4e'].join('_')
  const scan = spawnSync('git', ['grep','-l','-F',marker,'HEAD'])
  expect.soft(scan.status).toBe(1)
  expect(git('log','--all','--format=%H','-S'+marker)).toBe('')
})

test('#102 release footprint and attachment retention', () => {
  const large = git('ls-tree','-rl','HEAD').split('\n').filter(line => Number(line.split(/\s+/)[3]) > 500000)
  expect.soft(large).toEqual([])
  const inventory = git('rev-list','--objects','--all')
  expect(inventory).not.toMatch(/ (?:dev\.sqlite3|assets\/(?:design-source\.psd|personal-photo\.jpg))$/m)
})

test('#103 local files stay out of releases', () => {
  const paths = ['.env','check.sqlite3','draft.psd','node_modules/example/index.js']
  expect(git('check-ignore','--no-index','--',...paths).split(/\r?\n/)).toEqual(paths)
})
