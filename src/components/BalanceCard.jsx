export function BalanceCard({ user, balance }) {
  return (
    <div className="card mb-3 shadow">
      <div className="card-body">
        <h5 className="card-title">User: {user.name}</h5>
        <p className="card-text">Currency: {user.currency}</p>
        <h4 className="text-success">Balance: ₹{balance}</h4>
      </div>
    </div>
  );
}