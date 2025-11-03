async function payServiceFee() {
  const phone = document.getElementById('payer-phone').value;
  const name = document.getElementById('payer-name').value;

  const res = await fetch('https://yourdomain.com/api/mpesa/stkpush', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, amount: 257 })
  });

  const data = await res.json();
  alert('Check your phone for STK Push prompt!');
}
