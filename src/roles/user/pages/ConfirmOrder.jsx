import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { Input } from "../../../components/common/Input.jsx";

export function ConfirmOrder() {
  const navigate = useNavigate();
  const [amount] = useState("60,000");
  const [paymentMethod, setPaymentMethod] = useState("bank-transfer");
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
      <div className="">
        <button onClick={() => navigate(-1)} className="mb-4 text-[#002A98]">‹ Back</button>
        <h1 className="text-2xl font-bold mb-4">Confirm Order</h1>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-600">Order Summary</div>
              <div className="text-lg font-semibold">See details</div>
            </div>
            <div className="text-2xl font-bold text-slate-900">{amount}</div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Choose a payment method</div>
          <div className="space-y-3">
            {/* <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <input
                type="radio"
                name="paymentMethod"
                value="bank-transfer"
                checked={paymentMethod === "bank-transfer"}
                onChange={() => setPaymentMethod("bank-transfer")}
                className="h-4 w-4 text-[#002A98]"
              />
              <span className="text-sm font-semibold text-slate-900">Pay with USSD or Bank Transfer</span>
            </label> */}
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={paymentMethod === "card"}
                onChange={() => setPaymentMethod("card")}
                className="h-4 w-4 text-[#002A98]"
              />
              <span className="text-sm font-semibold text-slate-900">Pay with Bank Cards</span>
            </label>
          </div>
        </div>

        {paymentMethod === "bank-transfer" ? (
          // <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          //   <div className="text-sm font-semibold text-slate-900">Payment Details</div>
          //   <div className="mt-3 space-y-3 text-sm text-slate-700">
          //     <div>
          //       <div className="text-slate-500">Account Number</div>
          //       <div className="font-mono font-semibold">9018122353</div>
          //     </div>
          //     <div>
          //       <div className="text-slate-500">Bank Name</div>
          //       <div>Wema Bank</div>
          //     </div>
          //     <div>
          //       <div className="text-slate-500">Account Name</div>
          //       <div>Findhaul Logistics</div>
          //     </div>
          //   </div>
          //   <p className="mt-4 text-xs leading-5 text-slate-500">Copy the details above to your bank app and make payment, return back to this page and click the button "I have paid" to proceed.</p>
          //   <div className="mt-4">
          //     <Button className="w-full" onClick={handleBankIHavePaid}>I have paid</Button>
          //   </div>
          // </div>
          ''

        ) : (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-4">
            <div className="text-sm font-semibold text-slate-900">Card Details</div>
            <Input label="Card holder name" value={cardName} onChange={(e) => setCardName(e.target.value)} />
            <Input label="Card number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} />
            <div className="grid grid-cols-2 gap-3">
              <Input label="Expiry date" value={expiry} onChange={(e) => setExpiry(e.target.value)} />
              <Input label="CVV" value={cvv} onChange={(e) => setCvv(e.target.value)} />
            </div>
            <Button className="w-full" onClick={handlePayNow}>PAY NOW: {amount}</Button>
          </div>
        )}

        <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-500 shadow-sm">
          <p>By tapping “PAY NOW” I accept the General Terms & Conditions and Privacy and Cookie Notice.</p>
          <p>Please note: we will never ask you for your password, PIN, CVV or full card details over the phone or via email.</p>
          <p className="font-semibold text-slate-700">Need help? Contact us</p>
        </div>
      </div>
    </PageScaffold>
  );
}

export default ConfirmOrder;
