export type RoomType = {
  _id: string;
  propertyId: string;
  name: string;
  bedType: string;
  capacity: number;
  basePrice: number;
  amenities: string[];
};

export type AvailabilityQuery = {
  checkInDate: string;
  checkOutDate: string;
  guestCount: number;
};

export type AvailabilityRoomType = RoomType & {
  availableRooms: number;
  isAvailable: boolean;
};

export type PopulatedRoomType = {
  _id: string;
  name: string;
  bedType: string;
  capacity: number;
  basePrice?: number;
};

export type Reservation = {
  _id: string;
  propertyId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomTypeId: PopulatedRoomType | null;
  roomId?: {
    _id: string;
    roomNumber: string;
    floor: number;
  } | null;
  checkInDate: string;
  checkOutDate: string;
  guestCount: number;
  totalAmount: number;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  reservationStatus: "confirmed" | "checked_in" | "checked_out" | "cancelled";
  reservationCode: string;
};

export type ReservationLookup = {
  reservationCode: string;
  email?: string;
  phone?: string;
};
