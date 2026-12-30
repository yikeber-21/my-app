export async function createPaymentIntent(amount) {
  const baseUrl =
    process.env.REACT_APP_PAYMENT_API_URL ||
    "http://127.0.0.1:5000";

  const response = await fetch(`${baseUrl}/api/create-payment-intent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ amount }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Unable to create payment intent.");
  }

  return data.clientSecret;
}
