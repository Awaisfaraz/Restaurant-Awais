import React, { useState, useEffect } from "react";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const Reservation = ({ defaultTab = "reservation" }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Update active tab when defaultTab prop changes
  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  // Reservation State
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("2");
  const [specialRequest, setSpecialRequest] = useState("");

  // Order State
  const [orderName, setOrderName] = useState("");
  const [orderEmail, setOrderEmail] = useState("");
  const [orderPhone, setOrderPhone] = useState("");
  const [orderAddress, setOrderAddress] = useState("");
  const [orderItems, setOrderItems] = useState([]);
  const [orderNotes, setOrderNotes] = useState("");

  // Menu items for ordering
  const [menuItems] = useState([
    { id: 1, name: "ROASTED LAMB RUMP", price: 45, category: "Dinner" },
    { id: 2, name: "CITRUS CURED SALMON", price: 38, category: "Dinner" },
    { id: 3, name: "PAN SEARED SEA BASS", price: 42, category: "Breakfast" },
    { id: 4, name: "STUFFED STRAWBERRY", price: 28, category: "Dinner" },
    { id: 5, name: "BEEF BURGER MEAL", price: 32, category: "Lunch" },
    { id: 6, name: "MUSSELS SOUP", price: 25, category: "Dinner" },
    { id: 7, name: "ITALIAN SPAGHETTI", price: 35, category: "Dinner" },
    { id: 8, name: "GRILLED FISH", price: 40, category: "Dinner" },
  ]);

  // Handle Reservation
  const handleReservation = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      console.log(
        "Sending reservation to:",
        `${API_URL}/api/v1/reservation/send`,
      );

      const { data } = await axios.post(
        `${API_URL}/api/v1/reservation/send`,
        {
          firstName,
          lastName,
          email,
          phone,
          date,
          time,
          guests: parseInt(guests),
          specialRequest: specialRequest || "",
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 10000,
        },
      );

      toast.success(data.message || "Table reserved successfully!");

      // Reset form
      setFirstName("");
      setLastName("");
      setPhone("");
      setEmail("");
      setTime("");
      setDate("");
      setGuests("2");
      setSpecialRequest("");

      setIsLoading(false);
      navigate("/success");
    } catch (error) {
      setIsLoading(false);
      console.error("Reservation error:", error);

      if (error.response) {
        toast.error(
          error.response.data?.message ||
            "Reservation failed. Please try again.",
        );
      } else if (error.request) {
        toast.error(
          "Cannot connect to server. Please make sure backend is running.",
        );
      } else {
        toast.error("An unexpected error occurred. Please try again.");
      }
    }
  };

  // Handle Order
  const handleOrder = async (e) => {
    e.preventDefault();

    if (orderItems.length === 0) {
      toast.error("Please add at least one item to your order");
      return;
    }

    setIsLoading(true);
    const totalAmount = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    try {
      const { data } = await axios.post(
        `${API_URL}/api/v1/reservation/order/send`,
        {
          name: orderName,
          email: orderEmail,
          phone: orderPhone,
          address: orderAddress,
          items: orderItems,
          totalAmount,
          notes: orderNotes || "",
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 10000,
        },
      );

      toast.success(data.message || "Order placed successfully!");

      // Reset form
      setOrderName("");
      setOrderEmail("");
      setOrderPhone("");
      setOrderAddress("");
      setOrderItems([]);
      setOrderNotes("");

      setIsLoading(false);
      navigate("/success");
    } catch (error) {
      setIsLoading(false);
      console.error("Order error:", error);

      if (error.response) {
        toast.error(
          error.response.data?.message || "Order failed. Please try again.",
        );
      } else if (error.request) {
        toast.error(
          "Cannot connect to server. Please make sure backend is running.",
        );
      } else {
        toast.error("An unexpected error occurred. Please try again.");
      }
    }
  };

  // Add item to order
  const addItemToOrder = (item) => {
    const existingItem = orderItems.find((i) => i.id === item.id);
    if (existingItem) {
      setOrderItems(
        orderItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
        ),
      );
    } else {
      setOrderItems([...orderItems, { ...item, quantity: 1 }]);
    }
    toast.success(`${item.name} added to order!`);
  };

  // Remove item from order
  const removeItemFromOrder = (itemId) => {
    setOrderItems(orderItems.filter((item) => item.id !== itemId));
  };

  // Update item quantity
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeItemFromOrder(itemId);
      return;
    }
    setOrderItems(
      orderItems.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item,
      ),
    );
  };

  const totalAmount = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <section className="reservation" id="reservation">
      <div className="container">
        <motion.div
          className="banner"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}>
          <img src="/reservation.png" alt="reservation" />
        </motion.div>

        <motion.div
          className="banner"
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}>
          <div className="reservation_form_box">
            <span className="section-tag">RESERVATION & ORDER</span>
            <h1>
              Book Your <span className="highlight">Table</span> or{" "}
              <span className="highlight">Order</span> Now
            </h1>

            {/* Tab Buttons */}
            <div className="tab-buttons">
              <button
                className={activeTab === "reservation" ? "active" : ""}
                onClick={() => setActiveTab("reservation")}
                disabled={isLoading}>
                📅 Reserve Table
              </button>
              <button
                className={activeTab === "order" ? "active" : ""}
                onClick={() => setActiveTab("order")}
                disabled={isLoading}>
                🍔 Place Order
              </button>
            </div>

            {/* Rest of the component remains the same... */}
            {/* Reservation Form */}
            {activeTab === "reservation" && (
              <form onSubmit={handleReservation}>
                <div>
                  <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                  <input
                    type="number"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <input
                    type="number"
                    placeholder="Number of Guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    min="1"
                    max="20"
                    required
                    disabled={isLoading}
                  />
                  <input
                    type="text"
                    placeholder="Special Request"
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                <button type="submit" disabled={isLoading}>
                  {isLoading ? "PROCESSING..." : "RESERVE NOW"}
                  {!isLoading && (
                    <span>
                      <HiOutlineArrowNarrowRight />
                    </span>
                  )}
                </button>
              </form>
            )}

            {/* Order Form */}
            {activeTab === "order" && (
              <div className="order-section">
                <div className="order-menu-items">
                  <h3>Select Items</h3>
                  <div className="menu-items-grid">
                    {menuItems.map((item) => (
                      <div key={item.id} className="menu-item-card">
                        <div className="item-info">
                          <h4>{item.name}</h4>
                          <span className="item-price">${item.price}</span>
                          <span className="item-category">{item.category}</span>
                        </div>
                        <button
                          onClick={() => addItemToOrder(item)}
                          className="add-item-btn"
                          disabled={isLoading}>
                          +
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {orderItems.length > 0 && (
                  <div className="order-summary">
                    <h3>Your Order</h3>
                    {orderItems.map((item) => (
                      <div key={item.id} className="order-item">
                        <span>{item.name}</span>
                        <div className="quantity-controls">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            disabled={isLoading}>
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            disabled={isLoading}>
                            +
                          </button>
                        </div>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                        <button
                          onClick={() => removeItemFromOrder(item.id)}
                          className="remove-item"
                          disabled={isLoading}>
                          ✕
                        </button>
                      </div>
                    ))}
                    <div className="order-total">
                      <strong>Total: ${totalAmount.toFixed(2)}</strong>
                    </div>
                  </div>
                )}

                <form onSubmit={handleOrder}>
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={orderName}
                      onChange={(e) => setOrderName(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={orderEmail}
                      onChange={(e) => setOrderEmail(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      placeholder="Phone"
                      value={orderPhone}
                      onChange={(e) => setOrderPhone(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                    <input
                      type="text"
                      placeholder="Delivery Address"
                      value={orderAddress}
                      onChange={(e) => setOrderAddress(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Order Notes (Optional)"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      style={{ width: "100%" }}
                      disabled={isLoading}
                    />
                  </div>
                  <button type="submit" disabled={isLoading}>
                    {isLoading ? "PROCESSING..." : "PLACE ORDER"}
                    {!isLoading && (
                      <span>
                        <HiOutlineArrowNarrowRight />
                      </span>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reservation;
