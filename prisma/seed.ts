import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'

// En Prisma 5, el constructor va buit perquè agafa la URL del schema.prisma
const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('Ignite365', 10)

  const mireia = await prisma.user.upsert({
    where: { email: 'mireia.roig@igniteseriousplay.com' },
    update: {},
    create: {
      email: 'mireia.roig@igniteseriousplay.com',
      name: 'Mireia',
      password: hashedPassword,
      role: 'ADMIN',
      themeColor: 'blue',
    },
  })

  console.log('✅ Seed acabat: Usuari Mireia creat correctament.')
}

main()
  .catch((e) => {
    console.error('❌ Error al seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })