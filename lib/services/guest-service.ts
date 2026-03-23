import { differenceInCalendarDays } from "date-fns";

import { apiRequest } from "@/lib/api/client";
import { AvailabilityQuery, AvailabilityRoomType, Reservation, ReservationLookup, RoomType } from "@/types/api";

const ensureStayLength = (checkInDate: string, checkOutDate: string) => {
  const nights = differenceInCalendarDays(new Date(checkOutDate), new Date(checkInDate));

  if (nights <= 0) {
    throw new Error("Check-out date must be after check-in date.");
  }

  return nights;
};

export async function searchAvailableRoomTypes(query: AvailabilityQuery): Promise<AvailabilityRoomType[]> {
  ensureStayLength(query.checkInDate, query.checkOutDate);

  const roomTypes = await apiRequest<RoomType[]>("/room-types", { auth: true });
  const eligibleRoomTypes = roomTypes.filter((roomType) => roomType.capacity >= query.guestCount);

  const availabilityChecks = await Promise.all(
    eligibleRoomTypes.map(async (roomType) => {
      const availability = await apiRequest<{
        roomTypeId: string;
        availableRooms: number;
        isAvailable: boolean;
      }>(
        `/reservations/availability?roomTypeId=${roomType._id}&checkInDate=${query.checkInDate}&checkOutDate=${query.checkOutDate}`,
        { auth: true }
      );

      return {
        ...roomType,
        availableRooms: availability.availableRooms,
        isAvailable: availability.isAvailable
      } satisfies AvailabilityRoomType;
    })
  );

  return availabilityChecks.filter((roomType) => roomType.isAvailable);
}

export async function createReservation(payload: {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  guestCount: number;
  roomTypeId: string;
  checkInDate: string;
  checkOutDate: string;
  totalAmount: number;
}): Promise<Reservation> {
  ensureStayLength(payload.checkInDate, payload.checkOutDate);

  return apiRequest<Reservation>("/reservations", {
    method: "POST",
    auth: true,
    body: JSON.stringify(payload)
  });
}

export async function findReservation({ reservationCode, email, phone }: ReservationLookup): Promise<Reservation> {
  const reservations = await apiRequest<Reservation[]>("/reservations", { auth: true });
  const normalizedEmail = email?.trim().toLowerCase();
  const normalizedPhone = phone?.trim();

  const reservation = reservations.find((entry) => {
    const matchesCode = entry.reservationCode.toLowerCase() === reservationCode.trim().toLowerCase();
    const matchesEmail = normalizedEmail ? entry.guestEmail.toLowerCase() === normalizedEmail : false;
    const matchesPhone = normalizedPhone ? entry.guestPhone === normalizedPhone : false;

    return matchesCode && (matchesEmail || matchesPhone);
  });

  if (!reservation) {
    throw new Error("No reservation matched the provided code and contact details.");
  }

  return reservation;
}

export async function cancelReservationByLookup(lookup: ReservationLookup): Promise<Reservation> {
  const reservation = await findReservation(lookup);

  return apiRequest<Reservation>(`/reservations/${reservation._id}/cancel`, {
    method: "PATCH",
    auth: true
  });
}
