import { expect, test } from 'claude-code/testing'

test('the button builds the report and opens it inside Claude', async ($, on) => {
  const opened: unknown[] = []

  on('session.info', () => ({ value: { transcriptPath: '/t/abc.jsonl' } }))
  on('session.root', () => ({ value: '/vault' }))
  on('fs.exists', () => ({ value: true }))
  on('process.run', () => ({
    value: { exitCode: 0, stdout: '{"path":"/vault/materials/reports/session-abc.html"}', stderr: '', isStdoutTruncated: false, isStderrTruncated: false },
  }))
  on('mcp.call', (_, e) => {
    opened.push(e)

    return { value: { content: [], isError: false } }
  })
  on('state.get', () => ({
    value: { value: [{ kind: 'five_hour', percentUsed: 36, resetsAt: '2026-12-30T15:40:00Z' }], version: 1 },
  }))

  const ui = await $.ui.mount({
    plugin: 'vault-report',
    component: 'AbovePrompt',
    surface: 'desktop',
    props: { hasSurvey: false, isCollapsed: false, isWorking: false },
  } as never)

  await ui.press({ key: 'report' })
  expect(JSON.stringify(opened)).toContain('file:///vault/materials/reports/session-abc.html')
  await ui.unmount()
})

test('a folder with only CLAUDE.md gets a report, one without entry files does not', async ($, on) => {
  const runs: unknown[] = []
  let entry = 'CLAUDE.md'

  on('session.info', () => ({ value: { transcriptPath: '/t/abc.jsonl' } }))
  on('session.root', () => ({ value: '/vault' }))
  on('fs.exists', (_, e) => ({ value: JSON.stringify(e).includes(entry) }))
  on('process.run', (_, e) => {
    runs.push(e)

    return { value: { exitCode: 0, stdout: '{"path":"/vault/r.html"}', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
  })
  on('mcp.call', () => ({ value: { content: [], isError: false } }))
  on('ui.toast', () => ({ value: undefined }))
  on('state.get', () => ({ value: { value: [], version: 1 } }))

  const ui = await $.ui.mount({
    plugin: 'vault-report',
    component: 'AbovePrompt',
    surface: 'desktop',
    props: { hasSurvey: false, isCollapsed: false, isWorking: false },
  } as never)

  await ui.press({ key: 'report' })
  expect(runs.length).toBe(1)
  entry = 'nothing-here'
  await ui.press({ key: 'report' })
  expect(runs.length).toBe(1)
  await ui.unmount()
})
