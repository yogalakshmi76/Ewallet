export function PaymentForm({ merchant, setMerchant, amount, setAmount, currency, setCurrency, handlePayment, errors }) {
  return (
    <div className="card mb-3 shadow">
      <div className="card-body">
        <h5>Make Payment</h5>

        <input
          value={merchant}
          onChange={(e) => setMerchant(e.target.value)}
          placeholder="Merchant"
          className={`form-control mb-2 ${errors.merchant ? "is-invalid" : ""}`}
        />
        {errors.merchant && <div className="invalid-feedback">{errors.merchant}</div>}

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          placeholder="Amount"
          className={`form-control mb-2 ${errors.amount ? "is-invalid" : ""}`}
        />
        {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}

        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className={`form-select mb-2 ${errors.currency ? "is-invalid" : ""}`}
        >
          <option value="INR">INR</option>
          <option value="USD">USD</option>
        </select>
        {errors.currency && <div className="invalid-feedback">{errors.currency}</div>}

        <button onClick={handlePayment} className="btn btn-primary w-100">
          Pay
        </button>
      </div>
    </div>
  );
}
