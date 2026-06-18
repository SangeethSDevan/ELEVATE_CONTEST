const express = require("express")
const { DB } = require("../db/memoryDb")
const { default: z } = require("zod")

const router = express.Router()

const bookingSchema = z.object({
    movieId: z.number(),
    showId: z.number(),
    seats: z.number()
})
let boooking_id = 1001;

router.post("/:userId", (req, res) => {
    const userId = req.params.userId
    if (!userId) {
        return res.status(400).json({
            success: false,
            message: "UserId not-found!"
        })
    }
    const body = req.body
    const response = bookingSchema.safeParse(body)
    if (!response.success) {
        return res.status(404).json({
            success: false,
            message: "Invalid body inputs!"
        })
    }
    const movie = DB.MOVIES.find((movie) => movie.id == response.data.movieId)
    if (!movie) {
        return res.status(404).json({
            success: false,
            message: "movie not-found!"
        })
    }
    const show = movie.shows.find((show) => show.showId == response.data.showId)
    if (!show) {
        return res.status(404).json({
            success: false,
            message: "show not-found!"
        })
    }
    if (show.availableSeats < response.data.seats) {
        return res.status(400).json({
            success: false,
            message: "No available seats now!"
        })
    }
    show.availableSeats -= response.data.seats
    const booking_obj = {
        id: boooking_id++,
        movieId: movie.id,
        showId: show.id,
        seatCount: response.data.seats,
        totalAmount: response.data.seats * show.pricePerSeat
    }
    const booking = DB.BOOKINGS.find((booking) => booking.userId == userId)
    if (!booking) {
        DB.BOOKINGS.push({
            userId: userId,
            bookings: [booking_obj]
        })
    } else {
        booking.bookings.push(booking_obj)
    }
    return res.status(200).json({
        success: true,
        message: "Booking successful",
        bookingId: booking_obj.id,
        movieTitle: movie.title,
        showTime: show.time,
        seats: response.data.seats,
        totalAmount: booking_obj.totalAmount
    })
})
    .get("/:userId", (req, res) => {
        const userId = req.params.userId
        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "UserId not-found!"
            })
        }
        const booking = DB.BOOKINGS.find((booking) => booking.userId == userId)
        return res.status(200).json({
            success: true,
            data: booking ? booking.bookings : []
        })
    })
    .get("/:userId/:bookingId", (req, res) => {
        const { userId, bookingId } = req.params
        if (!userId || !bookingId) {
            return res.status(400).json({ success: false, message: "userId or bookingId not-found!" })
        }
        const userBookings = DB.BOOKINGS.find((b) => b.userId == userId)
        if (!userBookings) {
            return res.status(404).json({ success: false, message: "No bookings for this user" })
        }
        const booking = userBookings.bookings.find((bk) => bk.id == bookingId)
        if (!booking) {
            return res.status(404).json({ success: false, message: "booking not-found!" })
        }
        return res.status(200).json({ success: true, data: booking })
    })
module.exports = router