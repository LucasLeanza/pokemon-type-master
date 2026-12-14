// ============================================
// MIGRAR DATOS DE MONGODB LOCAL A ATLAS
// ============================================
/**
 * Copia la colección 'pokemons' de tu MongoDB local a Atlas,
 * sin volver a pedirle todo a la PokeAPI.
 *
 * Uso:
 *   SOURCE_URI="mongodb://localhost:27017/pokemon-learning" \
 *   TARGET_URI="mongodb+srv://..." \
 *   node scripts/migrateToAtlas.js
 */
const mongoose = require('mongoose')

const { SOURCE_URI, TARGET_URI } = process.env
const COLLECTION = 'pokemons'
const BATCH_SIZE = 200

async function migrate() {
  if (!SOURCE_URI || !TARGET_URI) {
    console.error('❌ Definí SOURCE_URI (local) y TARGET_URI (Atlas)')
    process.exit(1)
  }

  const source = await mongoose.createConnection(SOURCE_URI).asPromise()
  const target = await mongoose.createConnection(TARGET_URI).asPromise()
  console.log(`✅ Conectado a origen (${source.name}) y destino (${target.name})`)

  const docs = await source.db.collection(COLLECTION).find({}).toArray()
  console.log(`📦 ${docs.length} documentos encontrados en local`)

  const targetCol = target.db.collection(COLLECTION)
  for (let i = 0; i < docs.length; i += BATCH_SIZE) {
    const batch = docs.slice(i, i + BATCH_SIZE).map(doc => ({
      replaceOne: { filter: { _id: doc._id }, replacement: doc, upsert: true }
    }))
    await targetCol.bulkWrite(batch)
    console.log(`💾 ${Math.min(i + BATCH_SIZE, docs.length)}/${docs.length}`)
  }

  // Recrear índices definidos en el modelo
  const Pokemon = target.model('Pokemon', require('../models/Pokemon').schema)
  await Pokemon.syncIndexes()

  console.log(`✅ Migración completa: ${await targetCol.countDocuments()} pokémon en Atlas`)
  await source.close()
  await target.close()
}

migrate().catch(err => {
  console.error('❌ Error en la migración:', err.message)
  process.exit(1)
})
