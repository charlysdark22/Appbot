import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Crear usuario admin
  const hashedPassword = await bcrypt.hash('admin123', 12)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@appbot.com' },
    update: {},
    create: {
      email: 'admin@appbot.com',
      password: hashedPassword,
      name: 'Administrador',
      role: 'ADMIN',
    },
  })

  // Crear algunos items de menú para cafetería
  const cafeItems = [
    {
      name: 'Café Americano',
      description: 'Café negro tradicional',
      price: 2.50,
      category: 'BEVERAGE',
      type: 'CAFETERIA',
    },
    {
      name: 'Croissant',
      description: 'Croissant recién horneado',
      price: 3.00,
      category: 'SNACK',
      type: 'CAFETERIA',
    },
    {
      name: 'Tarta de Manzana',
      description: 'Tarta casera de manzana',
      price: 4.50,
      category: 'DESSERT',
      type: 'CAFETERIA',
    },
  ]

  // Crear algunos items de menú para restaurante
  const restaurantItems = [
    {
      name: 'Paella Marinera',
      description: 'Paella tradicional con mariscos frescos',
      price: 18.00,
      category: 'MAIN_COURSE',
      type: 'RESTAURANT',
    },
    {
      name: 'Ensalada César',
      description: 'Ensalada con pollo, crutones y aderezo césar',
      price: 12.00,
      category: 'APPETIZER',
      type: 'RESTAURANT',
    },
    {
      name: 'Tiramisú',
      description: 'Postre italiano con café y mascarpone',
      price: 6.00,
      category: 'DESSERT',
      type: 'RESTAURANT',
    },
  ]

  for (const item of [...cafeItems, ...restaurantItems]) {
    await prisma.menuItem.upsert({
      where: { id: `${item.name.toLowerCase().replace(/\s+/g, '-')}` },
      update: {},
      create: {
        id: `${item.name.toLowerCase().replace(/\s+/g, '-')}`,
        ...item,
      },
    })
  }

  console.log('Base de datos inicializada con datos de ejemplo')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })