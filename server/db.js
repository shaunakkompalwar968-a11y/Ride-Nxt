import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'data', 'ridenxt.db.json');

// Ensure data folder exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initial seed data if database file does not exist
const defaultData = {
  users: [
    {
      id: 'usr-default',
      name: 'Rohan Deshmukh',
      phone: '+91 98224 81234',
      walletBalance: 250,
      rating: 4.95,
      createdAt: '2026-11-01T10:00:00.000Z',
    }
  ],
  drivers: [
    {
      id: 'drv-01',
      name: 'Sachin Shinde',
      phone: '+91 98224 81234',
      rating: 4.92,
      totalTrips: 2140,
      vehicleType: 'bike',
      vehicleModel: 'Bajaj Pulsar 150',
      vehicleNumber: 'MH 26 BD 4521',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      isOnline: true,
      currentLat: 19.1558,
      currentLng: 77.3120,
      walletBalance: 1240,
      approved: true,
      socketId: null,
    },
    {
      id: 'drv-02',
      name: 'Amol Gaikwad',
      phone: '+91 94231 67890',
      rating: 4.88,
      totalTrips: 3890,
      vehicleType: 'auto',
      vehicleModel: 'Bajaj RE Compact Auto',
      vehicleNumber: 'MH 26 EA 7812',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      isOnline: true,
      currentLat: 19.1605,
      currentLng: 77.3200,
      walletBalance: 2100,
      approved: true,
      socketId: null,
    }
  ],
  rides: [],
  walletTransactions: [
    {
      id: 'TXN-901',
      userId: 'usr-default',
      type: 'CREDIT',
      amount: 250,
      method: 'UPI',
      status: 'SUCCESS',
      date: '2026-11-15T09:00:00.000Z',
    }
  ],
  supportTickets: []
};

class Database {
  constructor() {
    this.data = defaultData;
    this.load();
  }

  load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(raw);
      } else {
        this.save();
      }
    } catch (err) {
      console.error('Error loading database, using default data:', err);
      this.data = defaultData;
    }
  }

  save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error saving database:', err);
    }
  }

  // Users
  getUserByPhone(phone) {
    const clean = phone.replace(/[^0-9]/g, '');
    return this.data.users.find(u => u.phone.replace(/[^0-9]/g, '').endsWith(clean.slice(-10)));
  }

  createUser(userData) {
    const newUser = {
      id: `usr-${Date.now()}`,
      walletBalance: 150, // Welcome signup bonus
      rating: 5.0,
      createdAt: new Date().toISOString(),
      ...userData,
    };
    this.data.users.push(newUser);
    this.save();
    return newUser;
  }

  updateWallet(userId, amount, type = 'CREDIT') {
    const user = this.data.users.find(u => u.id === userId);
    if (!user) return null;
    if (type === 'CREDIT') {
      user.walletBalance += amount;
    } else {
      user.walletBalance = Math.max(0, user.walletBalance - amount);
    }
    this.data.walletTransactions.push({
      id: `TXN-${Date.now()}`,
      userId,
      type,
      amount,
      status: 'SUCCESS',
      date: new Date().toISOString(),
    });
    this.save();
    return user.walletBalance;
  }

  // Drivers
  getDrivers() {
    return this.data.drivers;
  }

  getDriverById(id) {
    return this.data.drivers.find(d => d.id === id);
  }

  registerDriver(driverData) {
    const newDriver = {
      id: `drv-${Date.now()}`,
      rating: 5.0,
      totalTrips: 0,
      isOnline: true,
      walletBalance: 0,
      approved: true,
      currentLat: 19.1558,
      currentLng: 77.3150,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      ...driverData,
    };
    this.data.drivers.push(newDriver);
    this.save();
    return newDriver;
  }

  updateDriverStatus(id, isOnline) {
    const driver = this.getDriverById(id);
    if (driver) {
      driver.isOnline = isOnline;
      this.save();
    }
    return driver;
  }

  // Rides
  createRide(rideData) {
    this.data.rides.unshift(rideData);
    this.save();
    return rideData;
  }

  getRideById(id) {
    return this.data.rides.find(r => r.id === id);
  }

  updateRideStatus(id, status, updates = {}) {
    const ride = this.getRideById(id);
    if (ride) {
      ride.status = status;
      Object.assign(ride, updates);
      this.save();
    }
    return ride;
  }

  // Support
  createTicket(ticket) {
    const newTicket = {
      id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'Open',
      ...ticket,
    };
    this.data.supportTickets.unshift(newTicket);
    this.save();
    return newTicket;
  }
}

export const db = new Database();
