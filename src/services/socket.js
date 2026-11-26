import { io } from 'socket.io-client';

const BACKEND_URL = typeof window !== 'undefined' 
  ? `${window.location.protocol}//${window.location.hostname}:5050` 
  : 'http://localhost:5050';

let socket = null;

export const getSocket = () => {
  if (!socket && typeof window !== 'undefined') {
    socket = io(BACKEND_URL, {
      transports: ['websocket', 'polling'],
      autoConnect: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });

    socket.on('connect', () => {
      console.log('⚡ Connected to RideNXT Real-time Backend via WebSocket:', socket.id);
    });

    socket.on('disconnect', (reason) => {
      console.log('⚠️ Disconnected from RideNXT Backend:', reason);
    });

    socket.on('connect_error', (err) => {
      console.warn('⚠️ Real-time server connection error (is backend running on port 5000?):', err.message);
    });
  }
  return socket;
};

// Driver actions
export const registerDriverSocket = (driverId) => {
  const s = getSocket();
  if (s) s.emit('driver:register', { driverId });
};

export const updateDriverLocation = (driverId, lat, lng, speed = 35) => {
  const s = getSocket();
  if (s) s.emit('driver:location_update', { driverId, lat, lng, speed });
};

export const driverAcceptRide = (rideId, driverId) => {
  const s = getSocket();
  if (s) s.emit('driver:accept_ride', { rideId, driverId });
};

export const driverArrivedPickup = (rideId) => {
  const s = getSocket();
  if (s) s.emit('driver:arrived_pickup', { rideId });
};

export const driverVerifyOtp = (rideId, enteredOtp) => {
  const s = getSocket();
  if (s) s.emit('driver:verify_start_otp', { rideId, enteredOtp });
};

export const driverCompleteTrip = (rideId) => {
  const s = getSocket();
  if (s) s.emit('driver:complete_trip', { rideId });
};
