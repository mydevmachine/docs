import type { APIRoute } from 'astro'
import { getSortedDocs, markdownUrlFor } from '../lib/nav'

export const prerender = true

export const GET: APIRoute = async () => {
  const docs = await getSortedDocs()
  const lines = [
    '# devmachine',
    '',
    '> devmachine is everything you need to run your own datacenter on any machine you own, with a development environment built in: one workspace per project, each with its own tools, logins and coding agent. Fully customizable through packages.',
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
