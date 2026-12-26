import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { ArrowDown, ArrowUp, Check, ChefHat, Clock3, PackageCheck } from "lucide-react";
import { apiRequest, getStoredAuth } from "../helper/helper";

const ingredientOptions = [
  { key: "salad", label: "Fresh greens", description: "Crisp garden salad", unitPrice: 0.5, color: "bg-emerald-500" },
  { key: "zinger", label: "Crispy zinger", description: "Golden, crunchy chicken", unitPrice: 1.75, color: "bg-amber-500" },
  { key: "cheese", label: "Melted cheese", description: "A creamy cheddar layer", unitPrice: 0.75, color: "bg-yellow-400" },
  { key: "meat", label: "Grilled meat", description: "Juicy seasoned patty", unitPrice: 1.5, color: "bg-rose-700" },
];
const initialIngredients = { salad: 0, zinger: 0, cheese: 0, meat: 0 };

const HomePage = () => {
  const [ingredients, setIngredients] = useState(initialIngredients);
  const [customer, setCustomer] = useState(() => {
    const auth = getStoredAuth();
    return {
      name: auth?.name || "",
      email: auth?.email || "",
      street: "",
      zipCode: "",
      country: "",
    };
  });
  const [deliveryMethod, setDeliveryMethod] = useState("Standard delivery");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const auth = getStoredAuth();
  const itemCount = Object.values(ingredients).reduce((total, count) => total + count, 0);
  const subtotal = ingredientOptions.reduce(
    (total, ingredient) => total + ingredients[ingredient.key] * ingredient.unitPrice,
    0,
  );
  const deliveryFee = deliveryMethod === "Express delivery" ? 5 : 2.5;
  const totalPrice = Number((subtotal + deliveryFee).toFixed(2));

  const updateIngredient = (key, change) => {
    setIngredients((current) => ({
      ...current,
      [key]: Math.max(0, Math.min(5, current[key] + change)),
    }));
  };

  const updateCustomer = (event) => {
    setCustomer((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!auth?.token) {
      toast.error("Log in or create an account before placing your order.");
      navigate("/login");
      return;
    }
    if (itemCount === 0) {
      toast.error("Add at least one ingredient to your burger.");
      return;
    }

    setIsSubmitting(true);
    try {
      await apiRequest("/order", {
        method: "POST",
        token: auth.token,
        body: JSON.stringify({
          ingredients,
          totalPrice,
          customer: {
            name: customer.name.trim(),
            email: customer.email.trim(),
            address: {
              street: customer.street.trim(),
              zipCode: customer.zipCode.trim(),
              country: customer.country.trim(),
            },
          },
          deliveryMethod,
        }),
      });
      toast.success("Order placed! Your burger is on its way.");
      setIngredients(initialIngredients);
      navigate("/orders");
    } catch (requestError) {
      toast.error(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:pt-14">
      <section className="relative overflow-hidden rounded-[2rem] bg-neutral px-7 py-10 text-neutral-content sm:px-12 sm:py-14">
        <div className="absolute -right-12 -top-20 size-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative max-w-2xl">
          <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            <ChefHat size={17} /> Made your way
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            Big flavor.<br />Your rules.
          </h1>
          <p className="mt-5 max-w-xl text-base text-neutral-content/75 sm:text-lg">
            Stack your favorite ingredients, choose your delivery, and we’ll take care of the rest.
          </p>
        </div>
      </section>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">Step 1</p>
              <h2 className="mt-1 text-2xl font-black">Build your burger</h2>
            </div>
            <span className="badge badge-primary badge-lg">{itemCount} ingredient{itemCount === 1 ? "" : "s"}</span>
          </div>

          <div className="my-7 rounded-2xl bg-base-200/70 px-5 py-6">
            <div className="mx-auto flex min-h-36 w-full max-w-xs flex-col items-center justify-end gap-1.5">
              <div className="h-5 w-[90%] max-w-56 rounded-t-[3rem] rounded-b-lg bg-amber-300 shadow-inner" />
              {itemCount === 0 ? (
                <div className="py-2 text-center text-sm text-base-content/55">Your burger is ready for its first layer.</div>
              ) : (
                ingredientOptions.flatMap((ingredient) =>
                  Array.from({ length: ingredients[ingredient.key] }, (_, index) => (
                    <div
                      key={`${ingredient.key}-${index}`}
                      className={`h-3 w-full max-w-[15rem] rounded-full ${ingredient.color} shadow-sm`}
                      aria-label={ingredient.label}
                    />
                  )),
                )
              )}
              <div className="h-4 w-full max-w-60 rounded-b-[2rem] rounded-t-lg bg-amber-400 shadow-inner" />
            </div>
            <p className="mt-4 text-center text-sm font-medium text-base-content/60">
              {itemCount ? "Looking delicious already." : "Choose your ingredients below."}
            </p>
          </div>

          <div className="divide-y divide-base-300">
            {ingredientOptions.map((ingredient) => (
              <div key={ingredient.key} className="flex items-center justify-between gap-4 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className={`size-3 shrink-0 rounded-full ${ingredient.color}`} />
                  <div>
                    <h3 className="font-bold">{ingredient.label}</h3>
                    <p className="text-sm text-base-content/60">{ingredient.description} · ${ingredient.unitPrice.toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateIngredient(ingredient.key, -1)}
                    disabled={ingredients[ingredient.key] === 0}
                    className="btn btn-circle btn-sm btn-ghost border border-base-300"
                    aria-label={`Remove ${ingredient.label}`}
                  >
                    <ArrowDown size={16} />
                  </button>
                  <span className="w-5 text-center font-bold">{ingredients[ingredient.key]}</span>
                  <button
                    type="button"
                    onClick={() => updateIngredient(ingredient.key, 1)}
                    disabled={ingredients[ingredient.key] === 5}
                    className="btn btn-circle btn-sm btn-ghost border border-base-300"
                    aria-label={`Add ${ingredient.label}`}
                  >
                    <ArrowUp size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">Step 2</p>
            <h2 className="mt-1 text-2xl font-black">Delivery details</h2>
            <p className="mt-2 text-sm text-base-content/60">Tell us where to bring your freshly built burger.</p>
          </div>

          {!auth?.token && (
            <div className="mb-5 rounded-2xl bg-primary/10 p-4 text-sm">
              <p className="font-bold">Log in to place your order.</p>
              <p className="mt-1 text-base-content/70">
                <Link to="/login" className="font-bold text-primary hover:underline">Log in</Link>
                {" "}or{" "}
                <Link to="/signup" className="font-bold text-primary hover:underline">create an account</Link>
                {" "}to continue.
              </p>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="form-control sm:col-span-2">
              <span className="label-text mb-2 font-semibold">Full name</span>
              <input name="name" value={customer.name} onChange={updateCustomer} className="input input-bordered w-full" autoComplete="name" required />
            </label>
            <label className="form-control sm:col-span-2">
              <span className="label-text mb-2 font-semibold">Email</span>
              <input name="email" type="email" value={customer.email} onChange={updateCustomer} className="input input-bordered w-full" autoComplete="email" required />
            </label>
            <label className="form-control sm:col-span-2">
              <span className="label-text mb-2 font-semibold">Street address</span>
              <input name="street" value={customer.street} onChange={updateCustomer} className="input input-bordered w-full" autoComplete="street-address" required />
            </label>
            <label className="form-control">
              <span className="label-text mb-2 font-semibold">ZIP / postal code</span>
              <input name="zipCode" value={customer.zipCode} onChange={updateCustomer} className="input input-bordered w-full" autoComplete="postal-code" required />
            </label>
            <label className="form-control">
              <span className="label-text mb-2 font-semibold">Country</span>
              <input name="country" value={customer.country} onChange={updateCustomer} className="input input-bordered w-full" autoComplete="country-name" required />
            </label>
          </div>

          <fieldset className="mt-6">
            <legend className="mb-3 font-semibold">Delivery speed</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { name: "Standard delivery", price: "$2.50" },
                { name: "Express delivery", price: "$5.00" },
              ].map(({ name, price }) => (
                <label key={name} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 ${deliveryMethod === name ? "border-primary bg-primary/5" : "border-base-300"}`}>
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value={name}
                    checked={deliveryMethod === name}
                    onChange={(event) => setDeliveryMethod(event.target.value)}
                    className="radio radio-primary radio-sm"
                  />
                  {name === "Standard delivery"
                    ? <Clock3 size={18} className="text-primary" />
                    : <PackageCheck size={18} className="text-primary" />}
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">{name.replace(" delivery", "")}</span>
                    <span className="block text-xs text-base-content/60">{price}</span>
                  </span>
                  {deliveryMethod === name && <Check size={16} className="text-primary" />}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-7 space-y-2 border-t border-base-300 pt-5 text-sm">
            <div className="flex justify-between text-base-content/70">
              <span>Burger subtotal</span><span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base-content/70">
              <span>Delivery</span><span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-2 text-lg font-black">
              <span>Total</span><span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
          <button type="submit" disabled={isSubmitting || itemCount === 0} className="btn btn-primary mt-5 w-full">
            {isSubmitting && <span className="loading loading-spinner loading-sm" />}
            {isSubmitting ? "Placing your order..." : "Place my order"}
          </button>
          <p className="mt-3 text-center text-xs text-base-content/55">Each ingredient is limited to 5 servings per burger.</p>
        </form>
      </div>
    </main>
  );
};

export default HomePage;
