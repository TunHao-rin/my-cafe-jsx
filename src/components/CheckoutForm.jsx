import { useRef, useState } from "react";
import SuccessMessage from "./SuccessMessage.jsx";
import TextField from "./TextField.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { themeClasses } from "../context/themeClasses.js";

function getErrors(customer) {
  const errors = {};
  if (!customer.name.trim()) errors.name = "Please enter your name";
  if (!/^\d+$/.test(customer.phone)) errors.phone = "Phone must be digits only";
  if (!customer.address.street.trim()) errors.street = "Please enter your street";
  if (!customer.address.city.trim()) errors.city = "Please enter your city";
  return errors;
}

export default function CheckoutForm({
  customer, coupon, status, total, canOrder, lastOrder,
  onCustomerChange, onAddressChange, onCouponChange, onSubmit, onCancel, onNewOrder,
}) {
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const streetRef = useRef(null);
  const cityRef = useRef(null);
  const { theme } = useTheme();
  const c = themeClasses[theme];

  if (status === "success") {
    return <SuccessMessage order={lastOrder} onNewOrder={onNewOrder} />;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = getErrors(customer);
    setErrors(errs);
    if (errs.name) {
      nameRef.current.focus();
      return;
    }
    if (errs.phone) {
      phoneRef.current.focus();
      return;
    }
    if (errs.street) {
      streetRef.current.focus();
      return;
    }
    if (errs.city) {
      cityRef.current.focus();
      return;
    }
    onSubmit(e);
  }

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
      <TextField label="Full name" value={customer.name} ref={nameRef} error={errors.name}
        onChange={(v) => onCustomerChange("name", v)} />
      <TextField label="Phone (digits only)" value={customer.phone} ref={phoneRef} error={errors.phone}
        onChange={(v) => onCustomerChange("phone", v)} />
      <TextField label="Street" value={customer.address.street} ref={streetRef} error={errors.street}
        onChange={(v) => onAddressChange("street", v)} />
      <TextField label="City" value={customer.address.city} ref={cityRef} error={errors.city}
        onChange={(v) => onAddressChange("city", v)} />
      <TextField label="Note (optional)" value={customer.note}
        onChange={(v) => onCustomerChange("note", v)} />
      <TextField label="Coupon code (try REACT10)" value={coupon}
        onChange={onCouponChange} />
      <button
        className="w-full cursor-pointer rounded-lg bg-[#357ca0] p-3.5 text-white disabled:cursor-not-allowed disabled:opacity-50"
        disabled={!canOrder || status === "placing"}
      >
        Place order · ${total.toFixed(2)}
      </button>
      {status === "placing" && (
        <div className="flex items-center gap-2">
          <span>Placing your order…</span>
          <button
            type="button"
            className={`cursor-pointer rounded-lg px-3.5 py-2.5 ${c.ghost}`}
            onClick={onCancel}
          >
            Cancel order
          </button>
        </div>
      )}
    </form>
  );
}
