/* ==========================================================
   Vacant Houses — Configuration File
   Handles: Daraja API setup, environment configuration,
   API credentials, and constants
   Author: Mashud
   ========================================================== */

export const CONFIG = {
  // -----------------------------------------------
  // GENERAL SETTINGS
  // -----------------------------------------------
  APP_NAME: "Vacant Houses",
  ENVIRONMENT: "sandbox", // change to 'production' when live
  BASE_URL: "https://sandbox.safaricom.co.ke", // Daraja sandbox base URL
  CALLBACK_BASE: "https://your-deployed-backend.vercel.app/api", // backend endpoint for callbacks

  // -----------------------------------------------
  // DARAJA CREDENTIALS
  // -----------------------------------------------
  DARAJA: {
    CONSUMER_KEY: "YOUR_CONSUMER_KEY_HERE",
    CONSUMER_SECRET: "YOUR_CONSUMER_SECRET_HERE",
    SHORT_CODE: "174379", // your test or paybill/till number
    PASS_KEY:
      "YOUR_MPESA_PASSKEY_HERE", // get this from your Daraja portal under M-Pesa Express (Lipa na M-Pesa)
  },

  // -----------------------------------------------
  // CALLBACK ENDPOINTS (these must exist in backend)
  // -----------------------------------------------
  ENDPOINTS: {
    TOKEN: "/mpesa/token",
    STK_PUSH: "/mpesa/stkpush",
    CALLBACK: "/mpesa/callback",
  },
};
