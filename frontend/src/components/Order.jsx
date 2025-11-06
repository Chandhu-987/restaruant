import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../styles/order.css";

function Order() {
  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
  const navigate = useNavigate();
  const requireAuth = (process.env.REACT_APP_REQUIRE_AUTH || "true").toLowerCase() !== "false";

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [customerName, setCustomerName] = useState("");
  const [items, setItems] = useState([
    { name: "", price: "", qty: 1 },
  ]);
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("date_desc");

  // Reservations state
  const [reservations, setReservations] = useState([]);
  const [rLoading, setRLoading] = useState(false);
  const [rError, setRError] = useState("");
  const [rName, setRName] = useState("");
  const [rType, setRType] = useState("table");
  const [rParty, setRParty] = useState(2);
  const [rDateTime, setRDateTime] = useState("");
  const [rNotes, setRNotes] = useState("");

  const authHeaders = () => {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const fetchReservations = async () => {
    try {
      setRLoading(true);
      setRError("");
      const res = await axios.get(`${API_URL}/api/reservations`, { headers: authHeaders() });
      setReservations(res.data || []);
    } catch (err) {
      setRError(err?.response?.data?.message || err.message || "Failed to load reservations");
    } finally {
      setRLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`${API_URL}/api/orders`, { headers: authHeaders() });
      setOrders(res.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const tok = localStorage.getItem("token");
    if (requireAuth && !tok) {
      navigate("/login", { replace: true, state: { from: { pathname: "/order" } } });
      return;
    }
    fetchOrders();
    fetchReservations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requireAuth]);

  // Create reservation
  const submitReservation = async (e) => {
    e.preventDefault();
    try {
      setRError("");
      const body = {
        customerName: (rName || "").trim(),
        type: rType,
        partySize: Math.max(1, Number(rParty) || 1),
        dateTime: rDateTime,
        notes: rNotes,
      };
      if (!body.customerName || !body.dateTime) {
        setRError("Please provide name and date/time");
        return;
      }
      await axios.post(`${API_URL}/api/reservations`, body, { headers: authHeaders() });
      setRName("");
      setRType("table");
      setRParty(2);
      setRDateTime("");
      setRNotes("");
      fetchReservations();
    } catch (err) {
      setRError(err?.response?.data?.message || err.message || "Failed to create reservation");
    }
  };

  // Update reservation status
  const updateReservationStatus = async (id, status) => {
    try {
      setRError("");
      await axios.patch(`${API_URL}/api/reservations/${id}/status`, { status }, { headers: authHeaders() });
      fetchReservations();
    } catch (err) {
      setRError(err?.response?.data?.message || err.message || "Failed to update reservation");
    }
  };

  // Delete reservation
  const deleteReservation = async (id) => {
    try {
      setRError("");
      await axios.delete(`${API_URL}/api/reservations/${id}`, { headers: authHeaders() });
      fetchReservations();
    } catch (err) {
      setRError(err?.response?.data?.message || err.message || "Failed to delete reservation");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      const sanitized = items
        .filter((it) => (it.name || "").trim() !== "")
        .map((it) => ({ name: it.name.trim(), price: Math.max(0, Number(it.price) || 0), qty: Math.max(1, Number(it.qty) || 1) }));
      if (!customerName.trim() || sanitized.length === 0) {
        setError("Please provide customer name and at least one item");
        return;
      }
      await axios.post(`${API_URL}/api/orders`, { customerName: customerName.trim(), items: sanitized }, { headers: authHeaders() });
      setCustomerName("");
      setItems([{ name: "", price: "", qty: 1 }]);
      fetchOrders();
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to create order");
    }
  };

  const addItem = () => setItems((prev) => [...prev, { name: "", price: "", qty: 1 }]);
  const removeItem = (idx) => setItems((prev) => prev.filter((_, i) => i !== idx));
  const updateItem = (idx, key, value) =>
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, [key]: value } : it)));

  const mutateStatus = async (id, status) => {
    try {
      setError("");
      await axios.patch(`${API_URL}/api/orders/${id}/status`, { status }, { headers: authHeaders() });
      fetchOrders();
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to update status");
    }
  };

  const deleteOrder = async (id) => {
    try {
      setError("");
      await axios.delete(`${API_URL}/api/orders/${id}`, { headers: authHeaders() });
      fetchOrders();
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to delete order");
    }
  };

  const formTotal = items.reduce((sum, it) => sum + (Number(it.price) || 0) * (Number(it.qty) || 0), 0);

  const displayedOrders = (() => {
    let rows = Array.isArray(orders) ? [...orders] : [];
    if (filterStatus !== "all") rows = rows.filter((o) => o.status === filterStatus);
    switch (sortBy) {
      case "date_asc":
        rows.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case "total_desc":
        rows.sort((a, b) => (Number(b.total || 0) - Number(a.total || 0)));
        break;
      case "total_asc":
        rows.sort((a, b) => (Number(a.total || 0) - Number(b.total || 0)));
        break;
      case "name_asc":
        rows.sort((a, b) => (a.customerName || "").localeCompare(b.customerName || ""));
        break;
      case "date_desc":
      default:
        rows.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }
    return rows;
  })();

  return (
    <>
      <Navbar />
      <div className="order-page" style={{ padding: 24, maxWidth: 1000, margin: "0 auto" }}>
        <h1 style={{ textAlign: "center", marginBottom: 8 }}>Order & Reservations</h1>
        <p className="muted" style={{ textAlign: "center", marginBottom: 24 }}>
          Place orders, manage reservations, and track status in one view.
        </p>

        <div className="grid">
          <section className="card" style={{ padding: 16 }}>
            <h2 style={{ marginTop: 0 }}>Create Order</h2>
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
              <div style={{ display: "grid", gap: 8 }}>
                <label>
                  Customer Name
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. John Doe"
                    style={{ width: "100%", padding: 8, marginTop: 4 }}
                    required
                  />
                </label>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                {items.map((it, idx) => (
                  <div key={idx} style={{ display: "grid", gap: 8, gridTemplateColumns: "2fr 1fr 1fr auto", alignItems: "end" }}>
                    <label style={{ display: "grid" }}>
                      Item Name
                      <input
                        type="text"
                        value={it.name}
                        onChange={(e) => updateItem(idx, "name", e.target.value)}
                        placeholder="e.g. Margherita Pizza"
                        style={{ width: "100%", padding: 8, marginTop: 4 }}
                        required
                      />
                    </label>
                    <label style={{ display: "grid" }}>
                      Price
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={it.price}
                        onChange={(e) => updateItem(idx, "price", e.target.value)}
                        placeholder="e.g. 12.99"
                        style={{ width: "100%", padding: 8, marginTop: 4 }}
                        required
                      />
                    </label>
                    <label style={{ display: "grid" }}>
                      Qty
                      <input
                        type="number"
                        min="1"
                        value={it.qty}
                        onChange={(e) => updateItem(idx, "qty", e.target.value)}
                        style={{ width: "100%", padding: 8, marginTop: 4 }}
                        required
                      />
                    </label>
                    <div>
                      <button type="button" onClick={() => removeItem(idx)} style={{ padding: "8px 10px", cursor: "pointer" }} disabled={items.length === 1}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
                <div>
                  <button type="button" onClick={addItem} style={{ padding: "8px 12px", cursor: "pointer" }}>
                    + Add Item
                  </button>
                </div>
              </div>

              <div className="row">
                <div style={{ fontWeight: 600 }}>Form Total: ${formTotal.toFixed(2)}</div>
                <div className="muted" style={{ fontSize: 12 }}>
                  Ensure price ≥ 0 and quantity ≥ 1 for each item.
                </div>
              </div>

              <div>
                <button type="submit" style={{ padding: "8px 14px", cursor: "pointer" }}>
                  Submit Order
                </button>
              </div>
            </form>
            {error && (
              <p style={{ color: "crimson", marginTop: 12 }}>
                {error}
              </p>
            )}
          </section>

          <section className="card" style={{ padding: 16 }}>
            <h2 style={{ marginTop: 0 }}>Create Reservation</h2>
            <form onSubmit={submitReservation} style={{ display: "grid", gap: 12 }}>
              <div style={{ display: "grid", gap: 8 }}>
                <label>
                  Customer Name
                  <input type="text" value={rName} onChange={(e) => setRName(e.target.value)} placeholder="e.g. John Doe" style={{ width: "100%", padding: 8, marginTop: 4 }} required />
                </label>
              </div>
              <div style={{ display: "grid", gap: 8, gridTemplateColumns: "1fr 1fr 1fr" }}>
                <label style={{ display: "grid" }}>
                  Type
                  <select value={rType} onChange={(e) => setRType(e.target.value)} style={{ padding: 8, marginTop: 4 }}>
                    <option value="table">Table</option>
                    <option value="suite">Suite</option>
                  </select>
                </label>
                <label style={{ display: "grid" }}>
                  Party Size
                  <input type="number" min="1" value={rParty} onChange={(e) => setRParty(e.target.value)} style={{ width: "100%", padding: 8, marginTop: 4 }} required />
                </label>
                <label style={{ display: "grid" }}>
                  Date & Time
                  <input type="datetime-local" value={rDateTime} onChange={(e) => setRDateTime(e.target.value)} style={{ width: "100%", padding: 8, marginTop: 4 }} required />
                </label>
              </div>
              <label style={{ display: "grid" }}>
                Notes
                <input type="text" value={rNotes} onChange={(e) => setRNotes(e.target.value)} placeholder="Optional notes" style={{ width: "100%", padding: 8, marginTop: 4 }} />
              </label>
              <div>
                <button type="submit" style={{ padding: "8px 14px", cursor: "pointer" }}>Submit Reservation</button>
              </div>
            </form>
            {rError && (
              <p style={{ color: "crimson", marginTop: 12 }}>
                {rError}
              </p>
            )}
          </section>

          <section className="card" style={{ padding: 16 }}>
            <div style={{ display: "grid", gap: 8 }}>
              <div className="row">
                <h2 style={{ marginTop: 0, marginBottom: 0 }}>Recent Orders</h2>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    Status
                    <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                      <option value="all">All</option>
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    Sort
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                      <option value="date_desc">Newest</option>
                      <option value="date_asc">Oldest</option>
                      <option value="total_desc">Total: High → Low</option>
                      <option value="total_asc">Total: Low → High</option>
                      <option value="name_asc">Customer Name</option>
                    </select>
                  </label>
                  <button onClick={fetchOrders} style={{ padding: "6px 10px", cursor: "pointer" }} disabled={loading}>
                    {loading ? "Refreshing..." : "Refresh"}
                  </button>
                </div>
              </div>
            </div>
            {loading && <p className="muted">Loading orders...</p>}
            {!loading && orders.length === 0 && <p className="muted">No orders yet.</p>}
            {!loading && displayedOrders.length > 0 && (
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
                {displayedOrders.map((o) => (
                  <li key={o._id} className="card" style={{ padding: 12 }}>
                    <div className="row">
                      <div>
                        <strong>{o.customerName}</strong>
                        <div className="muted" style={{ fontSize: 12 }}>
                          {new Date(o.createdAt).toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <span style={{ marginRight: 12 }}>Total: ${Number(o.total || 0).toFixed(2)}</span>
                        <span className="pill">{o.status}</span>
                      </div>
                    </div>
                    {Array.isArray(o.items) && o.items.length > 0 && (
                      <ul style={{ marginTop: 8, paddingLeft: 16 }}>
                        {o.items.map((it, idx) => (
                          <li key={idx}>
                            {it.name} — ${Number(it.price || 0).toFixed(2)} × {it.qty}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="row" style={{ marginTop: 10 }}>
                      {o.status !== "confirmed" && (
                        <button onClick={() => mutateStatus(o._id, "confirmed")} style={{ padding: "6px 10px", cursor: "pointer" }}>
                          Confirm
                        </button>
                      )}
                      {o.status !== "delivered" && (
                        <button onClick={() => mutateStatus(o._id, "delivered")} style={{ padding: "6px 10px", cursor: "pointer" }}>
                          Deliver
                        </button>
                      )}
                      {o.status !== "cancelled" && (
                        <button onClick={() => mutateStatus(o._id, "cancelled")} style={{ padding: "6px 10px", cursor: "pointer" }}>
                          Cancel
                        </button>
                      )}
                      <button onClick={() => deleteOrder(o._id)} className="danger" style={{ padding: "6px 10px", cursor: "pointer" }}>
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card" style={{ padding: 16 }}>
            <div className="row">
              <h2 style={{ marginTop: 0 }}>Recent Reservations</h2>
              <button onClick={fetchReservations} style={{ padding: "6px 10px", cursor: "pointer" }} disabled={rLoading}>
                {rLoading ? "Refreshing..." : "Refresh"}
              </button>
            </div>
            {rLoading && <p className="muted">Loading reservations...</p>}
            {!rLoading && reservations.length === 0 && <p className="muted">No reservations yet.</p>}
            {!rLoading && reservations.length > 0 && (
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
                {reservations.map((r) => (
                  <li key={r._id} className="card" style={{ padding: 12 }}>
                    <div className="row">
                      <div>
                        <strong>{r.customerName}</strong> — {r.type} for {r.partySize}
                        <div className="muted" style={{ fontSize: 12 }}>
                          {new Date(r.dateTime).toLocaleString()} | Created: {new Date(r.createdAt).toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <span className="pill">{r.status}</span>
                      </div>
                    </div>
                    {r.notes && <div style={{ marginTop: 6 }} className="muted">Notes: {r.notes}</div>}
                    <div className="row" style={{ marginTop: 10 }}>
                      {r.status !== "reserved" && (
                        <button onClick={() => updateReservationStatus(r._id, "reserved")} style={{ padding: "6px 10px", cursor: "pointer" }}>Reserve</button>
                      )}
                      {r.status !== "completed" && (
                        <button onClick={() => updateReservationStatus(r._id, "completed")} style={{ padding: "6px 10px", cursor: "pointer" }}>Complete</button>
                      )}
                      {r.status !== "cancelled" && (
                        <button onClick={() => updateReservationStatus(r._id, "cancelled")} style={{ padding: "6px 10px", cursor: "pointer" }}>Cancel</button>
                      )}
                      <button onClick={() => deleteReservation(r._id)} className="danger" style={{ padding: "6px 10px", cursor: "pointer" }}>Delete</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Order;
