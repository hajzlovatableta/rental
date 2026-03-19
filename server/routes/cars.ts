import { Router } from 'express'
import { prisma } from '../prismaClient'

const router = Router()

router.get('/', async (_req, res) => {
  const cars = await prisma.car.findMany({ orderBy: { id: 'asc' } })
  res.json(cars)
})

export default router
