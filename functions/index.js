const {setGlobalOptions} = require("firebase-functions");
const {onRequest} = require("firebase-functions/https");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
setGlobalOptions({maxInstances: 10});

const app = express();
app.use(cors({origin: true}));
app.use(express.json());

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey ?
  require("stripe")(stripeSecretKey) :
  null;

app.get("/", (request, response) => {
  response.status(200).json({status: "ok"});
});

app.post("/api/create-payment-intent", async (request, response) => {
  if (!stripe) {
    return response.status(500).json({
      error: "Stripe is not configured. Set STRIPE_SECRET_KEY.",
    });
  }

  const amount = Number(request.body && request.body.amount);
  if (!Number.isInteger(amount) || amount <= 0) {
    return response.status(400).json({
      error: "Amount must be a positive integer in cents.",
    });
  }

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
      automatic_payment_methods: {enabled: true},
    });
    console.log(paymentIntent)

    return response.status(200).json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error("Stripe payment intent creation failed:", error);
    return response.status(500).json({
      error: "Unable to create payment intent.",
    });
  }
});

app.use((error, request, response, next) => {
  console.error(error);
  return response.status(500).json({error: "Internal server error."});
});

exports.api = onRequest({secrets: ["STRIPE_SECRET_KEY"]}, app);

