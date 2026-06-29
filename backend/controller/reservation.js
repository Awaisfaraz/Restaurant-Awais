// backend/controller/reservation.js
const Reservation = require("../models/reservation");
const Order = require("../models/order");
// const nodemailer = require('nodemailer'); // Comment this out

// Comment out the email transporter
// const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS
//   }
// });

// ============ RESERVATION CONTROLLERS ============

// Create new reservation
exports.createReservation = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      date,
      time,
      guests,
      specialRequest,
    } = req.body;

    // Validate required fields
    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !date ||
      !time ||
      !guests
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be filled",
      });
    }

    // Check if table is available
    const existingReservation = await Reservation.findOne({ date, time });
    if (existingReservation) {
      const count = await Reservation.countDocuments({ date, time });
      if (count >= 10) {
        return res.status(400).json({
          success: false,
          message:
            "Sorry, no tables available for this time slot. Please choose another time.",
        });
      }
    }

    // Create reservation
    const reservation = new Reservation({
      firstName,
      lastName,
      email,
      phone,
      date,
      time,
      guests,
      specialRequest: specialRequest || "",
      status: "pending",
    });

    await reservation.save();

    // ====== EMAIL DISABLED - Comment out all email code ======
    /*
    // Send email to restaurant
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Table Reservation from ${firstName} ${lastName}`,
      html: `...`
    });

    // Send confirmation to customer
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Table Reservation Confirmed - Awais Kitchen',
      html: `...`
    });
    */
    // ====== EMAIL DISABLED END ======

    res.status(200).json({
      success: true,
      message: "Table reserved successfully! Reservation saved in database.",
      reservationId: reservation._id,
    });
  } catch (error) {
    console.error("Reservation error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create reservation. Please try again.",
    });
  }
};

// Get all reservations
exports.getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch reservations",
    });
  }
};

// Get single reservation
exports.getReservationById = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }
    res.status(200).json({
      success: true,
      data: reservation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch reservation",
    });
  }
};

// Update reservation status
exports.updateReservation = async (req, res) => {
  try {
    const { status } = req.body;
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    );

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }

    res.status(200).json({
      success: true,
      data: reservation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update reservation",
    });
  }
};

// Delete reservation
exports.deleteReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id);
    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Reservation cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to cancel reservation",
    });
  }
};

// ============ ORDER CONTROLLERS ============

// Create new order
exports.createOrder = async (req, res) => {
  try {
    const { name, email, phone, address, items, totalAmount, notes } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !address || !items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be filled",
      });
    }

    // Validate items
    for (const item of items) {
      if (!item.id || !item.name || !item.price || !item.quantity) {
        return res.status(400).json({
          success: false,
          message: "Invalid order items",
        });
      }
    }

    // Create order
    const order = new Order({
      name,
      email,
      phone,
      address,
      items,
      totalAmount,
      notes: notes || "",
      status: "pending",
    });

    await order.save();

    // ====== EMAIL DISABLED - Comment out all email code ======
    /*
    // Send email to restaurant
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Order from ${name}`,
      html: `...`
    });

    // Send confirmation to customer
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Order Confirmation - Awais Kitchen',
      html: `...`
    });
    */
    // ====== EMAIL DISABLED END ======

    res.status(200).json({
      success: true,
      message: "Order placed successfully! Order saved in database.",
      orderId: order._id,
    });
  } catch (error) {
    console.error("Order error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to place order. Please try again.",
    });
  }
};

// Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
    });
  }
};

// Get single order
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }
    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch order",
    });
  }
};

// Update order status
exports.updateOrder = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update order",
    });
  }
};

// Delete order
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to cancel order",
    });
  }
};

// ============ DASHBOARD CONTROLLERS ============

// Get dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const totalReservations = await Reservation.countDocuments();
    const totalOrders = await Order.countDocuments();
    const pendingReservations = await Reservation.countDocuments({
      status: "pending",
    });
    const pendingOrders = await Order.countDocuments({ status: "pending" });
    const confirmedReservations = await Reservation.countDocuments({
      status: "confirmed",
    });
    const completedReservations = await Reservation.countDocuments({
      status: "completed",
    });

    const recentReservations = await Reservation.find()
      .sort({ createdAt: -1 })
      .limit(5);
    const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5);

    res.status(200).json({
      success: true,
      data: {
        stats: {
          totalReservations,
          totalOrders,
          pendingReservations,
          pendingOrders,
          confirmedReservations,
          completedReservations,
        },
        recentReservations,
        recentOrders,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard data",
    });
  }
};
