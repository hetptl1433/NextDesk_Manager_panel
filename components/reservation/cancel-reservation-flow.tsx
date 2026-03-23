"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Input } from "@/components/ui/input";
import { LoadingState } from "@/components/ui/loading-state";
import { Modal } from "@/components/ui/modal";
import { cancelReservationByLookup, findReservation } from "@/lib/services/guest-service";
import { formatCurrency, formatDisplayDate } from "@/lib/utils/format";
import { Reservation } from "@/types/api";

export function CancelReservationFlow() {
  const searchParams = useSearchParams();
  const [reservationCode, setReservationCode] = useState(searchParams.get("reservationCode") ?? "");
  const [email, setEmail] = useState(searchParams.get("email") ?? "");
  const [phone, setPhone] = useState("");
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!reservationCode || (!email && !phone)) {
      return;
    }

    const loadReservation = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const foundReservation = await findReservation({ reservationCode, email, phone });
        setReservation(foundReservation);
      } catch (loadError) {
        setReservation(null);
        setError(loadError instanceof Error ? loadError.message : "Unable to find reservation.");
      } finally {
        setIsLoading(false);
      }
    };

    void loadReservation();
  }, [reservationCode, email, phone]);

  const handleLookup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const foundReservation = await findReservation({ reservationCode, email, phone });
      setReservation(foundReservation);
    } catch (lookupError) {
      setReservation(null);
      setError(lookupError instanceof Error ? lookupError.message : "Unable to find reservation.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!reservation) {
      return;
    }

    setIsCancelling(true);

    try {
      const updatedReservation = await cancelReservationByLookup({
        reservationCode: reservation.reservationCode,
        email: reservation.guestEmail
      });
      setReservation(updatedReservation);
      setIsModalOpen(false);
    } catch (cancelError) {
      setError(cancelError instanceof Error ? cancelError.message : "Unable to cancel reservation.");
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
        <Card className="h-fit">
          <form className="space-y-5" onSubmit={handleLookup}>
            <Input label="Reservation code" name="reservationCode" value={reservationCode} onChange={(event) => setReservationCode(event.target.value)} />
            <Input label="Email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
            <Input label="Phone" name="phone" value={phone} onChange={(event) => setPhone(event.target.value)} helperText="Use email or phone. One of them is required." />
            <Button type="submit" size="lg" className="w-full">
              Load Reservation
            </Button>
          </form>
        </Card>

        <div className="space-y-6">
          {isLoading ? <LoadingState title="Loading reservation" description="We are pulling the latest status before any cancellation action." /> : null}
          {!isLoading && error ? (
            <ErrorState
              description={`${error} The current backend supports cancellation by reservation id, so this guest flow first resolves a reservation through the service layer before calling the cancel endpoint.`}
            />
          ) : null}
          {!isLoading && !reservation && !error ? (
            <EmptyState title="No reservation selected" description="Look up a reservation to review details and open the cancellation confirmation." />
          ) : null}
          {!isLoading && reservation ? (
            <Card className="space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-brand">Reservation status</p>
                  <h2 className="mt-2 text-2xl font-semibold text-zinc-950">{reservation.reservationCode}</h2>
                </div>
                <Badge tone={reservation.reservationStatus === "cancelled" ? "danger" : "success"}>
                  {reservation.reservationStatus.replace("_", " ")}
                </Badge>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-mist p-5 text-sm text-steel">
                  <p className="font-medium text-zinc-950">{reservation.guestName}</p>
                  <p className="mt-2">{reservation.guestEmail}</p>
                  <p>{reservation.guestPhone}</p>
                </div>
                <div className="rounded-3xl bg-mist p-5 text-sm text-steel">
                  <p className="font-medium text-zinc-950">{reservation.roomTypeId?.name ?? "Room type pending"}</p>
                  <p className="mt-2">
                    {formatDisplayDate(reservation.checkInDate)} to {formatDisplayDate(reservation.checkOutDate)}
                  </p>
                  <p>{formatCurrency(reservation.totalAmount)}</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  type="button"
                  variant="danger"
                  onClick={() => setIsModalOpen(true)}
                  disabled={reservation.reservationStatus === "cancelled"}
                >
                  {reservation.reservationStatus === "cancelled" ? "Already Cancelled" : "Cancel Reservation"}
                </Button>
              </div>
            </Card>
          ) : null}
        </div>
      </div>

      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Confirm cancellation"
        description="This updates the reservation status to cancelled using the current backend reservation endpoint."
      >
        <div className="space-y-5">
          <p className="text-sm leading-7 text-steel">
            Are you sure you want to cancel this reservation? This action is intended to mirror the current backend
            cancellation flow and show the updated status immediately.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
              Keep Reservation
            </Button>
            <Button type="button" variant="danger" onClick={handleCancel} disabled={isCancelling}>
              {isCancelling ? "Cancelling..." : "Yes, Cancel It"}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
