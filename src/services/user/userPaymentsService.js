import { userPaymentLedger } from "../../data/user/paymentLedger.js";

/**
 * Future: GET /api/user/payments/ledger
 */
export async function fetchUserPaymentLedger() {
  return userPaymentLedger;
}
