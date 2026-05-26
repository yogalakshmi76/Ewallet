export function AddMoney({ amount, setAmount, addMoney, error }) {
  return (
    <div className="card mb-3 shadow">
      <div className="card-body">
        <h5>Add Money</h5>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className={`form-control mb-2 ${error ? "is-invalid" : ""}`}
          placeholder="Enter amount"
        />
        {error && <div className="invalid-feedback">{error}</div>}
        <button onClick={addMoney} className="btn btn-success w-100">
          Add Money
        </button>
      </div>
    </div>
  );
}
