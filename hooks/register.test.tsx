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
