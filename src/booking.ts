export const businessPhone = import.meta.env.VITE_MOTUS_WHATSAPP_NUMBER || '';
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const bookingEnabled = Boolean(url && key?.startsWith('sb_publishable_'));

export interface BookingRequest {
  service: string;
  car: string;
  issue: string;
  customer_name: string;
  phone: string;
  location: string;
  requested_date: string | null;
  time_slot: string;
}

export async function saveBooking(requestId: string, booking: BookingRequest) {
  if (!bookingEnabled) {
    throw new Error('Online booking is currently unavailable. Please try again later.');
  }
  const response = await fetch(new URL('/rest/v1/rpc/submit_booking', url), {
    method: 'POST',
    headers: { apikey: key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ request_id: requestId, ...booking }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error('We couldn’t confirm your booking. Please try again.');
}
