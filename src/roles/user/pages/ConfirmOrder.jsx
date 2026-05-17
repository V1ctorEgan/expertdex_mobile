import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { Input } from "../../../components/common/Input.jsx";

export function ConfirmOrder() {
  const navigate = useNavigate();
  const [amount] = useState("60,000");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  useEffect(() => {
    const veh = localStorage.getItem("findhaul:selected-vehicle");
    if (veh) console.log("Order vehicle", JSON.parse(veh));
  }, []);

  const handleBankIHavePaid = () => {
    console.log("Bank transfer reported paid");
    navigate("/payment-success");
  };

  const handlePayNow = () => {
    console.log("Card pay", { cardName, cardNumber, expiry, cvv });
    navigate("/payment-success");
  };

  return (
    <PageScaffold>
      <div className="p-6">
        <button onClick={() => history.back()} className="mb-4 text-slate-600">Back</button>
        <h1 className="text-2xl font-bold mb-4">Confirm Order</h1>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-600">Order Summary</div>
              <div className="text-lg font-bold">Total</div>
            </div>
            <div className="text-2xl font-bold text-slate-900">{amount}</div>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-semibold">Pay with USSD or Bank Transfer</h2>
          <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-sm">Account Number</div>
            <div className="font-mono font-semibold mt-1">9018122353</div>
            <div className="text-sm mt-2">Bank Name</div>
            <div className="mt-1">Wema Bank</div>
            <div className="text-sm mt-2">Account Name</div>
            <div className="mt-1">Findhaul Logistics</div>
            <p className="mt-3 text-xs text-slate-500">Copy the details above to your bank app and make payment, return back to this page and click the button "I have paid" to proceed.</p>
            <div className="mt-4">
              <Button className="w-full" onClick={handleBankIHavePaid}>I have paid</Button>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-semibold">Pay with Bank Cards</h2>
          <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <Input label="Card holder name" value={cardName} onChange={(e) => setCardName(e.target.value)} />
            <Input label="Card number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} />
            <div className="grid grid-cols-2 gap-3">
              <Input label="Expiry date" value={expiry} onChange={(e) => setExpiry(e.target.value)} />
              <Input label="CVV" value={cvv} onChange={(e) => setCvv(e.target.value)} />
            </div>
            <div className="mt-2">
              <Button className="w-full" onClick={handlePayNow}>PAY NOW: {amount}</Button>
            </div>
          </div>
        </div>
      </div>
    </PageScaffold>
  );
}

export default ConfirmOrder;
