import { Router } from 'express'
import { authMiddleware, AuthRequest } from '../middleware/auth'
import { prisma } from '../prismaClient'

const router = Router()

router.use(authMiddleware)

router.get('/', async (req: AuthRequest, res) => {
  const bookings = await prisma.booking.findMany({
    where: { userId: req.userId },
    include: { car: true },
    orderBy: { createdAt: 'desc' },
  })
  res.json(bookings)
})

router.post('/', async (req: AuthRequest, res) => {
  const { carId, fromDate, toDate, location, totalPrice, days } = req.body
  if (!carId || !fromDate || !toDate || !location) {
    res.status(400).json({ error: 'Missing required fields' })
    return
  }
  const booking = await prisma.booking.create({
    data: {
      userId: req.userId!,
      carId: Number(carId),
      fromDate: new Date(fromDate),
      toDate: new Date(toDate),
      location,
      totalPrice: Number(totalPrice),
      days: Number(days),
      status: 'confirmed',
    },
    include: { car: true },
  })
  res.json(booking)
})

router.put('/:id/cancel', async (req: AuthRequest, res) => {
  const booking = await prisma.booking.findFirst({ where: { id: Number(req.params.id), userId: req.userId } })
  if (!booking) {
    res.status(404).json({ error: 'Booking not found' })
    return
  }
  const updated = await prisma.booking.update({
    where: { id: booking.id },
    data: { status: 'cancelled' },
    include: { car: true },
  })
  res.json(updated)
})

export default router
