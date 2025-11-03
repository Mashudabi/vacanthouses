/* ==========================================================
   Vacant Houses — M-Pesa Controller
   Handles all M-Pesa Daraja API functions
   ========================================================== */

import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

/* -------------------------------------------
   1. Generate Access Token
------------------------------------------- */
export const generateAccessToken = async () => {
  try {
    const response = await axios.get(
      "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
      {
        auth: {
          username: process.env.DARAJA_CONSUMER_KEY,
          password: process.env.DARAJA_CONSUMER_SECRET,
        },
      }
    );
    return response.data.access_token;
  } catch (error) {
    console.error("Token generation error:", error.response?.data || error.message);
    throw new Error("Failed to generate Daraja token");
  }
};

/* -------------------------------------------
   2. Initiate STK Push (Customer Payment)
------------------------------------------- */
export const initiateSTKPush = async (req, res) => {
  try {
    const { phoneNumber, amount, accountReference, description } = req.body;

    if (!phoneNumber || !amount)
      return res.status(400).json({ message: "Phone number and amount are required." });

    const token = await generateAccessToken();

    const timestamp = new Date()
      .toISOString()
      .replace(/[^0-9]/g, "")
      .slice(0, 14); // YYYYMMDDHHMMSS

    const password = Buffer.from(
      process.env.DARAJA_SHORTCODE + process.env.DARAJA_PASSKEY + timestamp
    ).toString("base64");

    const payload = {
      BusinessShortCode: process.env.DARAJA_SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: amount,
      PartyA: phoneNumber,
      PartyB: process.env.DARAJA_SHORTCODE,
      PhoneNumber: phoneNumber,
      CallBackURL: `${process.env.BASE_URL}/api/mpesa/callback`,
      AccountReference: accountReference || "Vacant Houses Payment",
      TransactionDesc: description || "Vacant Houses Service Fee",
    };

    const response = await axios.post(
      "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
      payload,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    res.status(200).json({
      message: "STK Push sent. Enter your M-Pesa PIN to complete payment.",
      data: response.data,
    });
  } catch (error) {
    console.error("STK Push error:", error.response?.data || error.message);
    res.status(500).json({ message: "Failed to initiate STK Push." });
  }
};

/* -------------------------------------------
   3. Handle STK Callback
------------------------------------------- */
export const stkCallback = async (req, res) => {
  try {
    const data = req.body;
    console.log("📥 M-Pesa Callback Received:", JSON.stringify(data, null, 2));

    const resultCode = data?.Body?.stkCallback?.ResultCode;
    const metadata = data?.Body?.stkCallback?.CallbackMetadata?.Item;

    if (resultCode === 0) {
      const amount = metadata.find((m) => m.Name === "Amount")?.Value;
      const phone = metadata.find((m) => m.Name === "PhoneNumber")?.Value;
      const mpesaReceipt = metadata.find((m) => m.Name === "MpesaReceiptNumber")?.Value;
      const transactionDate = metadata.find((m) => m.Name === "TransactionDate")?.Value;

      console.log(`✅ Payment successful for ${phone}: KES ${amount}, Receipt: ${mpesaReceipt}`);

      // TODO: You can save this to DB (e.g., Booking model)
      // Example:
      // await Booking.create({ phone, amount, mpesaReceipt, transactionDate });

      res.json({ ResultCode: 0, ResultDesc: "Accepted" });
    } else {
      console.log("❌ Payment failed or cancelled.");
      res.json({ ResultCode: 1, ResultDesc: "Rejected" });
    }
  } catch (error) {
    console.error("Callback error:", error.message);
    res.status(500).json({ message: "Error processing callback." });
  }
};

/* -------------------------------------------
   4. Query Transaction Status
------------------------------------------- */
export const queryTransactionStatus = async (req, res) => {
  try {
    const { CheckoutRequestID } = req.body;
    if (!CheckoutRequestID)
      return res.status(400).json({ message: "CheckoutRequestID is required." });

    const token = await generateAccessToken();

    const timestamp = new Date()
      .toISOString()
      .replace(/[^0-9]/g, "")
      .slice(0, 14);

    const password = Buffer.from(
      process.env.DARAJA_SHORTCODE + process.env.DARAJA_PASSKEY + timestamp
    ).toString("base64");

    const response = await axios.post(
      "https://sandbox.safaricom.co.ke/mpesa/stkpushquery/v1/query",
      {
        BusinessShortCode: process.env.DARAJA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        CheckoutRequestID,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    res.json({
      message: "Transaction status retrieved successfully.",
      data: response.data,
    });
  } catch (error) {
    console.error("Query transaction error:", error.response?.data || error.message);
    res.status(500).json({ message: "Failed to query transaction status." });
  }
};
