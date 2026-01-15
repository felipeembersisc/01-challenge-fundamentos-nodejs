import fs from 'node:fs'
import { parse } from 'csv-parse'

const fileUrl = new URL('../docs/tasks.csv', import.meta.url)

const readStreamFile = fs.createReadStream(fileUrl)

const parser = parse({ columns: true })

readStreamFile.pipe(parser)

for await (const record of parser) {
  fetch('http://localhost:3333/tasks', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: record.title,
      description: record.description
    }),
  }).then(response => {
    return response
  }).then(data => {
    console.log(data)
  })
}
