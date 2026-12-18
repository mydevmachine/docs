import type { APIRoute } from 'astro'
import { getSortedDocs, markdownUrlFor } from '../lib/nav'

export const prerender = true

export const GET: APIRoute = async () => {
  const docs = await getSortedDocs()
  const lines = [
    '# devmachine',
    '',
    '> devmachine is everything you need to run your own datacenter on any machine you own, with a development environment built in: one workspace per project, each with its own tools, logins and coding agent. One configuration builds every machine and rebuilds a dead one in minutes (`devmachine machines replace`, then `sync`). Use it from the Mac app, the CLI (every command prints JSON), or your own client on its HTTP API. Fully customizable through packages.',
    '',
    '## Docs',
    '',
    ...docs.map((entry) => `- [${entry.data.title}](https://mydevmachine.sh${markdownUrlFor(entry)}): ${entry.data.summary}`),
    '',
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
