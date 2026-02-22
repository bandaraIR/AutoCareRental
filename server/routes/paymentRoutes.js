const express = require('express');
const Stripe = require('stripe');
const Booking = require('../models/Booking');
const Car = require('../models/Car');

const router = express.Router();

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;

const getFrontendBaseUrl = () => process.env.FRONTEND_BASE_URL || 'http://localhost:3000';

const computeTotal = (vehicle, booking) => {
    const start = new Date(booking.pickupDate);
    const end = new Date(booking.returnDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    const rate = Number(vehicle.pricePerDay);

    let extraFee = 0;
    if (booking.pickupLocation?.toLowerCase().includes('airport')) {
        extraFee += 2500;
    }
    if (booking.returnLocation?.toLowerCase().includes('airport')) {
        extraFee += 2500;
    }

    return (diffDays * rate) + extraFee;
};

// @route   POST /api/payments/create-checkout-session
// @desc    Create Stripe Checkout session and pending booking
router.post('/create-checkout-session', async (req, res) => {
    if (!stripe) {
        return res.status(500).json({ success: false, message: 'Stripe is not configured.' });
    }

    try {
        const {
            vehicleId,
            pickupDate,
            returnDate,
            pickupLocation,
            returnLocation,
            pickupTime,
            returnTime,
            guestDetails,
            userId
        } = req.body;

        const vehicle = await Car.findById(vehicleId);
        if (!vehicle) {
            return res.status(404).json({ success: false, message: 'Vehicle not found.' });
        }

        const start = new Date(pickupDate);
        const end = new Date(returnDate);
        const conflictingBooking = await Booking.findOne({
            vehicleId: vehicleId,
            status: { $ne: 'cancelled' },
            $or: [
                { pickupDate: { $lte: end }, returnDate: { $gte: start } }
            ]
        });

        if (conflictingBooking) {
            return res.status(400).json({
                success: false,
                message: 'Vehicle is no longer available for these dates.'
            });
        }

        const totalPrice = computeTotal(vehicle, {
            pickupDate,
            returnDate,
            pickupLocation,
            returnLocation
        });

        const booking = new Booking({
            vehicleId,
            userId: userId || null,
            pickupDate,
            returnDate,
            pickupLocation,
            returnLocation,
            pickupTime,
            returnTime,
            totalPrice,
            guestDetails,
            status: 'pending',
            paymentStatus: 'pending'
        });

        await booking.save();

        const descriptionParts = [];
        if (pickupLocation) descriptionParts.push(`Pickup: ${pickupLocation}`);
        if (returnLocation) descriptionParts.push(`Return: ${returnLocation}`);

        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'lkr',
                        product_data: {
                            name: `${vehicle.brand} ${vehicle.model} Rental`,
                            description: descriptionParts.join(' | ')
                        },
                        unit_amount: Math.round(totalPrice * 100)
                    },
                    quantity: 1
                }
            ],
            success_url: `${getFrontendBaseUrl()}/payment-success?bookingId=${booking._id}`,
            cancel_url: `${getFrontendBaseUrl()}/payment-cancel?bookingId=${booking._id}`,
            client_reference_id: booking._id.toString(),
            metadata: {
                bookingId: booking._id.toString()
            }
        });

        booking.checkoutSessionId = session.id;
        await booking.save();

        res.json({ success: true, url: session.url });
    } catch (error) {
        console.error('Stripe session error:', error);
        res.status(500).json({ success: false, message: 'Failed to create payment session.' });
    }
});

// @route   POST /api/payments/webhook
// @desc    Stripe webhook handler
router.post('/webhook', async (req, res) => {
    if (!stripe || !stripeWebhookSecret) {
        return res.status(500).send('Stripe webhook not configured.');
    }

    const signature = req.headers['stripe-signature'];
    let event;

    try {
        event = stripe.webhooks.constructEvent(req.body, signature, stripeWebhookSecret);
    } catch (err) {
        console.error('Stripe webhook signature error:', err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    try {
        if (event.type === 'checkout.session.completed') {
            const session = event.data.object;
            const bookingId = session.metadata?.bookingId || session.client_reference_id;

            if (bookingId) {
                await Booking.findByIdAndUpdate(bookingId, {
                    status: 'confirmed',
                    paymentStatus: 'paid',
                    paymentIntentId: session.payment_intent,
                    checkoutSessionId: session.id,
                    paidAt: new Date()
                });
            }
        }

        if (event.type === 'checkout.session.expired') {
            const session = event.data.object;
            const bookingId = session.metadata?.bookingId || session.client_reference_id;

            if (bookingId) {
                await Booking.findByIdAndUpdate(bookingId, {
                    status: 'cancelled',
                    paymentStatus: 'failed',
                    checkoutSessionId: session.id
                });
            }
        }

        res.json({ received: true });
    } catch (err) {
        console.error('Stripe webhook handling error:', err);
        res.status(500).json({ received: false });
    }
});

module.exports = router;
