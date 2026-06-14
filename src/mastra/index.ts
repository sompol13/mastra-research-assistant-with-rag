import { Mastra } from '@mastra/core'
import { LibSQLVector } from '@mastra/libsql'
import { researchAgent } from './agents/researchAgent'

const libSqlVector = new LibSQLVector({
  id: 'research-vectors',
  url: 'file:/Users/IF658094/vector-db/research-assistant/vector.db',
})

export const mastra = new Mastra({
  agents: { researchAgent },
  vectors: { libSqlVector },
})
