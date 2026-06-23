import { useNavigate } from "react-router-dom";

export function PaymentSuccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-6">
      <div className="max-w-sm w-full text-center rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4">
          <div className="mx-auto h-16 w-16 rounded-full bg-green-100 flex items-center justify-center text-green-700">
            ✓
          </div>
        </div>
        <h2 className="text-xl font-bold">Payment Successful</h2>
        <div className="mt-2 text-sm text-slate-600">Amount: ₦60,000</div>
        <div className="mt-6">
          <button
            className="w-full rounded-2xl bg-[#002A98] py-3 text-white font-semibold"
            onClick={() => {
              localStorage.setItem("findhaul:just-paid", "true");
              navigate("/user/dashboard");
            }}
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentSuccess;