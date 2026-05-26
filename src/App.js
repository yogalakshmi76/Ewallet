import './App.css';

import { useState ,useEffect} from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import Header from "./components/Header";
import { BalanceCard } from "./components/BalanceCard";
import { AddMoney } from "./components/AddMoney";
import { PaymentForm } from "./components/PaymentForm";
import { Transactions } from "./components/Transactions";

import { getBalance, addMoneyAPI } from "./services/walletService";
import { makePayment, getTransactions } from "./services/paymentService";

export default function App() {
  const [user] = useState({ name: "Ram", currency: "INR" });
  const [balance, setBalance] = useState(0);

  const [merchant, setMerchant] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("INR");

  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({});
  const [addError, setAddError] = useState("");

  // 🔥 LOAD DATA
  const loadData = async () => {
    try {
      const res = await getBalance(1);
      setBalance(res.data.balance);

      const tx = await getTransactions(1);
      setTransactions(tx.data);
    } catch (err) {
      setMessage("Error loading data");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // 🔥 VALIDATION
  const validatePayment = () => {
    let newErrors = {};

    if (!merchant) newErrors.merchant = "⚠️ Merchant is required";
    if (!amount || amount <= 0) newErrors.amount = "⚠️ Enter valid amount";
    if (amount > balance) newErrors.amount = "❌ Insufficient balance";
    if (currency !== user.currency) newErrors.currency = "⚠️ Invalid currency";

    setErrors(newErrors);

    const firstError = Object.values(newErrors)[0];
    if (firstError) setMessage(firstError);

    return Object.keys(newErrors).length === 0;
  };

  // 🔥 PAYMENT
  const handlePayment = async () => {
    if (!validatePayment()) return;

    try {
      await makePayment({
        userId: 1,
        merchant,
        amount: Number(amount),
        currency,
      });

      setMessage("Payment successful");
      setErrors({});
      setMerchant("");
      setAmount("");

      loadData(); // refresh
    } catch (err) {
      setMessage("Payment failed");
    }
  };

  // 🔥 ADD MONEY
  const addMoney = async () => {
    if (!amount || amount <= 0) {
      setAddError("Enter valid amount");
      return;
    }

    try {
      await addMoneyAPI({ 
        userId: 1,
        amount: Number(amount)
        });

      setMessage("Money added");
      setAddError("");
      setAmount("");

      loadData();
    } catch (err) {
      setMessage("Error adding money");
    }
  };

  return (
    <div className="container mt-4">
      <Header />

      {message && <div className="alert alert-info">{message}</div>}

      <div className="row">
        <div className="col-md-6">
          <BalanceCard user={user} balance={balance} />

          <AddMoney
            amount={amount}
            setAmount={setAmount}
            addMoney={addMoney}
            error={addError}
          />
        </div>

        <div className="col-md-6">
          <PaymentForm
            merchant={merchant}
            setMerchant={setMerchant}
            amount={amount}
            setAmount={setAmount}
            currency={currency}
            setCurrency={setCurrency}
            handlePayment={handlePayment}
            errors={errors}
          />
        </div>
      </div>

      <Transactions transactions={transactions} />
    </div>
  );
}