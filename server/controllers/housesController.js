/* ==========================================================
   Vacant Houses — Houses Controller
   Manages house listings and booking payments via Daraja API
   ========================================================== */

import House from "../models/House.js";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

/* ----------------------------
   ADD NEW HOUSE (Admin)
---------------------------- */
export const addHouse = async (req, res) => {
  try {
    const { area, plotName, price, imageUrl, description } = req.body;

    if (!area || !plotName || !price || !imageUrl)
      return res.status(400).json({ message: "All required fields must be filled." });

    const newHouse = await House.create({
      area,
      plotName,
      price,
      imageUrl,
      description,
    });

    res.status(201).json({ message: "House added successfully.", data: newHouse });
  } catch (error) {
    console.error("Add house error:", error.message);
    res.status(500).json({ message: "Failed to add house." });
  }
};

/* ----------------------------
   GET ALL HOUSES
---------------------------- */
export const getAllHouses = async (req, res) => {
  try {
    const houses = await House.find().sort({ createdAt: -1 });
    res.json(houses);
  } catch (error) {
    console.error("Fetch houses error:", error.message);
    res.status(500).json({ message: "Could not fetch houses." });
  }
};

/* ----------------------------
   GET HOUSES BY AREA
---------------------------- */
export const getHousesByArea = async (req, res) => {
  try {
    const { area } = req.params;
    const houses = await House.find({ area: { $regex: new RegExp(area, "i") } });
    res.json(houses);
  } catch (error) {
    console.error("Fetch by area error:", error.message);
    res.status(500).json({ message: "Failed to fetch area houses." });
  }
};

/* ----------------------------
   BOOK HOUSE (STK PUSH)
---------------------------- */
export const bookHouse = async (req, res) => {
  try {
    const { phoneNumber, amount, plotName } = req.body;

    if (!phoneNumber || !amount)
      return res.status(400).json({ message: "Phone number and amount are required." });

    // Step 1: Generate Access Token from Daraja
    const tokenResponse = await axios.get(
      "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
      {
        auth: {
          username: process.env.DARAJA_CONSUMER_KEY,
          password: process.env.DARAJA_CONSUMER_SECRET,
        },
      }
    );
    const accessToken = tokenResponse.data.access_token;

    // Step 2: Initiate STK Push
    const timestamp = new Date()
      .toISOString()
      .replace(/[^0-9]/g, "")
      .slice(0, 14); // yyyyMMddHHmmss

    const password = Buffer.from(
      process.env.DARAJA_SHORTCODE + process.env.DARAJA_PASSKEY + timestamp
    ).toString("base64");

    const stkResponse = await axios.post(
      "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
      {
        BusinessShortCode: process.env.DARAJA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: 257, // fixed service fee
        PartyA: phoneNumber,
        PartyB: process.env.DARAJA_SHORTCODE,
        PhoneNumber: phoneNumber,
        CallBackURL: `${process.env.BASE_URL}/api/houses/stkCallback`,
        AccountReference: plotName || "Vacant Houses Booking",
        TransactionDesc: "Vacant Houses Service Fee",
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    res.json({
      message: "STK Push initiated. Enter your M-Pesa PIN to complete payment.",
      MerchantRequestID: stkResponse.data.MerchantRequestID,
      CheckoutRequestID: stkResponse.data.CheckoutRequestID,
    });
  } catch (error) {
    console.error("STK Push error:", error.response?.data || error.message);
    res.status(500).json({ message: "Failed to initiate payment." });
  }
};

/* ----------------------------
   CALLBACK FROM DARAJA
---------------------------- */
export const stkCallback = async (req, res) => {
  try {
    const data = req.body;
    console.log("Daraja Callback:", JSON.stringify(data, null, 2));

    // Check for payment success
    const resultCode = data?.Body?.stkCallback?.ResultCode;
    if (resultCode === 0) {
      const metadata = data.Body.stkCallback.CallbackMetadata.Item;
      const amount = metadata.find((m) => m.Name === "Amount")?.Value;
      const phone = metadata.find((m) => m.Name === "PhoneNumber")?.Value;

      console.log(`✅ Payment success for ${phone}: KES ${amount}`);
      // Optionally save booking record to DB here
    } else {
      console.log("❌ Payment failed or cancelled.");
    }

    res.json({ message: "Callback received." });
  } catch (error) {
    console.error("Callback error:", error.message);
    res.status(500).json({ message: "Error processing callback." });
  }
};
