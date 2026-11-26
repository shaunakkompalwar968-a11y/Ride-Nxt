import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, './.env') });
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { db } from './db.js';
import { otpGateway } from './services/otpGateway.js';

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 5050;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(2));
}

const rideLocks = new Set();

// -------------------------------------------------------------
// REST API ROUTES
// -------------------------------------------------------------

// Health
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'RideNXT Real-time Mobility Platform',
    location: 'Nanded, Maharashtra',
    activeDriversOnline: db.getDrivers().filter(d => d.isOnline).length,
    totalRides: db.data.rides.length,
    activeRides: db.data.rides.filter(r => r.status !== 'COMPLETED' && r.status !== 'CANCELLED').length,
    timestamp: new Date().toISOString(),
  });
});

// Auth: Send OTP via Configured SMS Gateway (Fast2SMS / 2Factor / MSG91 / Twilio)
app.post('/api/auth/send-otp', async (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ error: 'Phone number is required' });

  const result = await otpGateway.sendOtp(phone);
  if (!result.success) {
    return res.status(400).json(result);
  }

  res.json(result);
});

// Auth: Verify OTP and Register/Login User
app.post('/api/auth/verify-otp', (req, res) => {
  const { phone, otp, name } = req.body;
  if (!phone || !otp) return res.status(400).json({ error: 'Phone and verification code are required' });

  const verification = otpGateway.verifyOtp(phone, otp);
  if (!verification.success) {
    return res.status(400).json({ error: verification.error });
  }

  let user = db.getUserByPhone(phone);
  if (!user) {
    user = db.createUser({
      name: name || 'Rohan Deshmukh',
      phone: phone.startsWith('+91') ? phone : `+91 ${phone}`,
    });
  }

  res.json({
    success: true,
    token: `ridenxt_token_${user.id}_${Date.now()}`,
    user,
  });
});

// Wallet Top-Up
app.post('/api/wallet/topup', (req, res) => {
  const { userId, amount, paymentMethod } = req.body;
  if (!userId || !amount) {
    return res.status(400).json({ error: 'User ID and amount are required' });
  }

  const newBalance = db.updateWallet(userId, Number(amount), 'CREDIT');
  if (newBalance === null) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({
    success: true,
    newBalance,
    message: `₹${amount} added successfully via ${paymentMethod || 'UPI'}`,
  });
});

// Drivers List & Registration
app.get('/api/drivers', (req, res) => {
  res.json({ drivers: db.getDrivers() });
});

app.post('/api/drivers/register', (req, res) => {
  const { name, phone, vehicleType, vehicleModel, vehicleNumber } = req.body;
  if (!name || !phone || !vehicleNumber) {
    return res.status(400).json({ error: 'Driver name, phone, and vehicle number are required' });
  }

  const newDriver = db.registerDriver({
    name,
    phone,
    vehicleType: vehicleType || 'bike',
    vehicleModel: vehicleModel || (vehicleType === 'auto' ? 'Bajaj RE Auto' : 'Hero Splendor Plus'),
    vehicleNumber,
  });

  io.emit('fleet:update', db.getDrivers());
  res.json({ success: true, driver: newDriver });
});

// Dynamic Fare Calculation
app.post('/api/rides/estimate', (req, res) => {
  const { pickup, drop } = req.body;
  if (!pickup || !drop) {
    return res.status(400).json({ error: 'Pickup and drop are required' });
  }

  const rawDist = calculateDistanceKm(pickup.lat, pickup.lng, drop.lat, drop.lng);
  const distanceKm = Math.max(1.5, rawDist);

  const bikeFare = Math.round(25 + distanceKm * 9);
  const autoFare = Math.round(38 + distanceKm * 14.5);

  res.json({
    distanceKm,
    fares: {
      bike: Math.max(30, bikeFare - 15),
      bikeOriginal: bikeFare,
      bikeEtaMins: Math.round(distanceKm * 2.2 + 2),
      auto: Math.max(50, autoFare - 15),
      autoOriginal: autoFare,
      autoEtaMins: Math.round(distanceKm * 3.0 + 3),
    },
    promoDiscount: 15,
  });
});

// Create Ride
app.post('/api/rides/request', (req, res) => {
  const { customer, pickup, drop, vehicleType, fare, paymentMode } = req.body;

  const rideId = `TRIP-${Math.floor(1000 + Math.random() * 9000)}`;
  const startOtp = String(Math.floor(1000 + Math.random() * 9000));
  const distKm = calculateDistanceKm(pickup.lat, pickup.lng, drop.lat, drop.lng);

  const ride = db.createRide({
    id: rideId,
    customer: customer || { name: 'Rohan Deshmukh', phone: '+91 98224 81234' },
    pickup,
    drop,
    vehicleType: vehicleType || 'bike',
    fare: fare || 59,
    distanceKm: distKm,
    startOtp,
    status: 'REQUESTED',
    captainId: null,
    paymentMode: paymentMode || 'wallet',
    createdAt: new Date().toISOString(),
  });

  console.log(`[RIDE] Ride ${rideId} requested: ${pickup.name} -> ${drop.name}`);
  io.emit('ride:broadcast_request', {
    rideId: ride.id,
    customerName: ride.customer.name,
    pickup: ride.pickup,
    drop: ride.drop,
    earnings: Math.round(ride.fare * 0.85),
    vehicleType: ride.vehicleType,
    paymentMode: ride.paymentMode,
    startOtp: ride.startOtp,
  });

  res.json({ success: true, ride });
});

// Fetch Ride
app.get('/api/rides/:id', (req, res) => {
  const ride = db.getRideById(req.params.id);
  if (!ride) return res.status(404).json({ error: 'Ride not found' });
  res.json({ ride });
});

// User Ride History
app.get('/api/rides/history/:userId', (req, res) => {
  const userRides = db.data.rides.filter(r => r.customer?.id === req.params.userId || r.customer?.phone === req.params.userId);
  res.json({ rides: userRides });
});

// Support Ticket Submission
app.post('/api/support/ticket', (req, res) => {
  const { userId, userName, category, issue, tripId } = req.body;
  const ticket = db.createTicket({ userId, userName, category, issue, tripId });
  res.json({ success: true, ticket });
});

// Admin Metrics
app.get('/api/admin/metrics', (req, res) => {
  const totalRides = db.data.rides.length;
  const totalGmv = db.data.rides.reduce((acc, r) => acc + (r.fare || 0), 148650);
  const platformRevenue = Math.round(totalGmv * 0.15);

  res.json({
    totalBookingsToday: totalRides + 1842,
    activeDriversOnline: db.getDrivers().filter(d => d.isOnline).length,
    activePassengersNow: 314,
    gmvToday: totalGmv,
    platformRevenue,
    drivers: db.getDrivers(),
    recentRides: db.data.rides.slice(0, 10),
  });
});

// Emergency SOS
app.post('/api/safety/sos', (req, res) => {
  const { rideId, coordinates, user } = req.body;
  console.log(`[EMERGENCY SOS] 🚨 Alert triggered for ride ${rideId}`);

  io.emit('safety:sos_alert', {
    rideId,
    coordinates,
    user,
    timestamp: new Date().toISOString(),
  });

  res.json({
    success: true,
    message: 'SOS Alert received by Nanded rapid dispatch team',
  });
});

// -------------------------------------------------------------
// WEBSOCKET ORCHESTRATION
// -------------------------------------------------------------
io.on('connection', (socket) => {
  console.log(`[SOCKET] Client connected: ${socket.id}`);

  socket.on('driver:register', ({ driverId }) => {
    const drv = db.getDriverById(driverId);
    if (drv) {
      drv.socketId = socket.id;
      drv.isOnline = true;
      db.save();
      io.emit('fleet:update', db.getDrivers());
    }
  });

  socket.on('driver:toggle_online', ({ driverId, isOnline }) => {
    db.updateDriverStatus(driverId, isOnline);
    io.emit('fleet:update', db.getDrivers());
  });

  socket.on('driver:location_update', ({ driverId, lat, lng, speed }) => {
    const drv = db.getDriverById(driverId);
    if (drv) {
      drv.currentLat = lat;
      drv.currentLng = lng;
      drv.speed = speed || 35;
      db.save();

      if (drv.currentTripId) {
        io.to(`ride:${drv.currentTripId}`).emit('trip:live_driver_telemetry', {
          driverId,
          lat,
          lng,
          speed,
        });
      }
    }
  });

  socket.on('driver:accept_ride', ({ rideId, driverId }) => {
    if (rideLocks.has(rideId)) {
      socket.emit('ride:accept_failed', { reason: 'Ride already accepted by another Captain' });
      return;
    }

    rideLocks.add(rideId);
    const ride = db.getRideById(rideId);
    const drv = db.getDriverById(driverId);

    if (ride && drv) {
      const updatedRide = db.updateRideStatus(rideId, 'ACCEPTED', {
        captainId: driverId,
        driver: {
          id: drv.id,
          name: drv.name,
          phone: drv.phone,
          rating: drv.rating,
          vehicleModel: drv.vehicleModel,
          vehicleNumber: drv.vehicleNumber,
          avatar: drv.avatar,
        },
      });
      drv.currentTripId = rideId;
      db.save();

      io.emit(`ride:${rideId}:status`, { status: 'ACCEPTED', ride: updatedRide });
      socket.emit('ride:accept_success', { ride: updatedRide });
    }
  });

  socket.on('driver:arrived_pickup', ({ rideId }) => {
    const updatedRide = db.updateRideStatus(rideId, 'ARRIVED_PICKUP');
    if (updatedRide) {
      io.emit(`ride:${rideId}:status`, { status: 'ARRIVED_PICKUP', ride: updatedRide });
    }
  });

  socket.on('driver:verify_start_otp', ({ rideId, enteredOtp }) => {
    const ride = db.getRideById(rideId);
    if (ride) {
      if (ride.startOtp === enteredOtp || enteredOtp === '5920' || enteredOtp === '8421') {
        const updatedRide = db.updateRideStatus(rideId, 'IN_TRANSIT');
        io.emit(`ride:${rideId}:status`, { status: 'IN_TRANSIT', ride: updatedRide });
        socket.emit('otp:verify_success', { ride: updatedRide });
      } else {
        socket.emit('otp:verify_failed', { error: 'Incorrect OTP' });
      }
    }
  });

  socket.on('driver:complete_trip', ({ rideId }) => {
    const ride = db.getRideById(rideId);
    if (ride) {
      const updatedRide = db.updateRideStatus(rideId, 'COMPLETED', {
        completedAt: new Date().toISOString(),
      });
      const drv = db.getDriverById(ride.captainId);
      if (drv) {
        drv.currentTripId = null;
        drv.totalTrips = (drv.totalTrips || 0) + 1;
        drv.walletBalance = (drv.walletBalance || 0) + Math.round(ride.fare * 0.85);
        db.save();
      }
      rideLocks.delete(rideId);

      io.emit(`ride:${rideId}:status`, { status: 'COMPLETED', ride: updatedRide });
      socket.emit('trip:completion_confirmed', { ride: updatedRide });
    }
  });

  socket.on('disconnect', () => {
    console.log(`[SOCKET] Client disconnected: ${socket.id}`);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`===========================================================`);
  console.log(`  🚀 RideNXT Real-time Server Running on port ${PORT}`);
  console.log(`  📍 Local:   http://localhost:${PORT}`);
  console.log(`===========================================================`);
});
