export function Transactions({ transactions }) {
  return (
    <div className="mt-4">
      <h4>Transactions</h4>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Merchant</th>
            <th>Amount</th>
            <th>Fee</th>
            <th>Status</th> {/* ✅ */}
          </tr>
        </thead>
        <tbody>
          {transactions.map((t, index) => (
            <tr key={index}>
              <td>{t.merchant || "-"}</td>
              <td>₹{t.amount}</td>
              <td>₹0</td>
              <td>
                {t.status === "SUCCESS" ? "✅ Success" : "❌ Failed"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

