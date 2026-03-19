import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth'
import bookingRoutes from './routes/bookings'
import carRoutes from './routes/cars'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/cars', carRoutes)

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
