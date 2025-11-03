import axios from 'axios';
import moment from 'moment';
import { getAccessToken } from './accessToken.js';
import dotenv from 'dotenv';
dotenv.config();

export async function initiateSTKPush(phone, amount) {
  const token = await getAccessToken();
  const timestamp = moment().format('YYYYMMDDHHmmss');
  const password = Buffer.from(`${process.env.SHORTCODE}${process.env.PASSKEY}${timestamp}`).toString('base64');

  const data = {
    BusinessShortCode: process.env.SHORTCODE,
    Password: password,
    Timestamp: timestamp,
    TransactionType: 'CustomerPayBillOnline',
    Amount: amount,
    PartyA: phone,
    PartyB: process.env.SHORTCODE,
    PhoneNumber: phone,
    CallBackURL: `${process.env.BASE_URL}/api/mpesa/callback`,
    AccountReference: 'Vacant Houses',
    TransactionDesc: 'Booking Service Fee'
  };

  const response = await axios.post(
    'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
    data,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return response.data;
}
