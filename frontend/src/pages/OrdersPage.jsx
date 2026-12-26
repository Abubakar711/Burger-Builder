import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ArrowRight, ClipboardList, RefreshCw } from "lucide-react";
import { apiRequest, getStoredAuth } from "../helper/helper";

const ingredientLabels = [
  { key: "salad", label: "Fresh greens" },
  { key: "zinger", label: "Crispy zinger" },
  { key: "cheese", label: "Melted cheese" },
  { key: "meat", label: "Grilled meat" },
];

const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

const OrdersPage = () => {
  const auth = getStoredAuth();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!auth?.token) {
      return;
    }

    let isCurrent = true;
    apiRequest("/orders", { token: auth.token })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("The order history response was not in the expected format.");
        }
        if (isCurrent) {
          setOrders(data);
        }
      })
      .catch((requestError) => {
        if (isCurrent) {
          setError(requestError.message);
        }
      })
      .finally(() => {
        if (isCurrent) {
          setIsLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [auth?.token, refreshKey]);

  const refreshOrders = () => {
    setIsLoading(true);
    setError("");
    setRefreshKey((current) => current + 1);
  };

  if (!auth?.token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main className="mx-auto min-h-[calc(100vh-73px)] max-w-5xl px-5 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Your account</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">Order history</h1>
          <p className="mt-2 text-base-content/65">All the burgers you’ve built, in one place.</p>
        </div>
        <button
          type="button"
          onClick={refreshOrders}
          disabled={isLoading}
          className="btn btn-outline btn-sm"
        >
          <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {isLoading ? (
        <div className="grid min-h-72 place-items-center">
          <span className="loading loading-spinner loading-lg text-primary" aria-label="Loading orders" />
        </div>
      ) : error ? (
        <div role="alert" className="mt-8 rounded-2xl border border-error/30 bg-error/5 p-6">
          <h2 className="font-bold text-error">We couldn’t load your orders.</h2>
          <p className="mt-1 text-sm">{error}</p>
          <button type="button" onClick={refreshOrders} className="btn btn-error btn-sm mt-4">
            Try again
          </button>
        </div>
      ) : orders.length === 0 ? (
        <section className="mt-10 rounded-3xl border border-dashed border-base-300 bg-base-100 px-6 py-16 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
            <ClipboardList size={26} />
          </span>
          <h2 className="mt-5 text-xl font-black">No orders yet</h2>
          <p className="mt-2 text-sm text-base-content/65">Your first custom burger is waiting to be built.</p>
          <Link to="/" className="btn btn-primary mt-6">
            Build a burger <ArrowRight size={17} />
          </Link>
        </section>
      ) : (
        <div className="mt-8 space-y-5">
          {orders.map((order) => (
            <article key={order._id} className="rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-base-300 pb-5">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-primary">Burger order</p>
                  <h2 className="mt-1 text-xl font-black">
                    {order.createdAt ? new Date(order.createdAt).toLocaleDateString(undefined, { dateStyle: "medium" }) : "Recent order"}
                  </h2>
                  <p className="mt-1 text-sm text-base-content/60">
                    {order.createdAt ? new Date(order.createdAt).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }) : "Date unavailable"}
                  </p>
                </div>
                <span className="badge badge-primary badge-lg">{formatPrice(order.totalPrice)}</span>
              </div>

              <div className="grid gap-6 pt-5 sm:grid-cols-2">
                <div>
                  <h3 className="mb-3 font-bold">Ingredients</h3>
                  <ul className="space-y-2 text-sm text-base-content/70">
                    {ingredientLabels.map(({ key, label }) => (
                      <li key={key} className="flex justify-between gap-4">
                        <span>{label}</span><span className="font-semibold">{order.ingredients?.[key] || 0}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 font-bold">Delivery</h3>
                  <p className="text-sm font-medium">{order.deliveryMethod}</p>
                  <p className="mt-1 break-words text-sm text-base-content/70">{order.customer?.name} · {order.customer?.email}</p>
                  <p className="mt-1 break-words text-sm text-base-content/70">
                    {[order.customer?.address?.street, order.customer?.address?.zipCode, order.customer?.address?.country]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default OrdersPage;
