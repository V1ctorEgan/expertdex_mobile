// import React from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { setPaymentMethod } from '../store/paymentSlice';
// import { completeOnboardingProcess } from '../../onboarding/store/onboardingSlice';
// import Button from '../../../shared/components/ui/Button';

// const ConfirmOrderPage = () => {
//   const dispatch = useDispatch();
  
//   // Data from your onboardingSlice
//   const { formData, isLoading } = useSelector((state) => state.onboarding);
//   // Data from paymentSlice
//   const { selectedMethod, totalAmount } = useSelector((state) => state.payments);

//   const handlePayment = () => {
//     // Here we use the thunk from your provided onboardingSlice
//     // to finalize the user's data alongside the payment
//     dispatch(completeOnboardingProcess({
//       ...formData,
//       paymentMethod: selectedMethod,
//       amount: totalAmount
//     }));
//   };

//   return (
//     <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto">
//       {/* Header */}
//       <header className="p-6 flex items-center gap-4">
//         <button className="text-xl">←</button>
//         <h1 className="text-xl font-bold text-gray-900">Confirm Order</h1>
//       </header>

//       <main className="flex-1 px-6">
//         {/* Order Summary Card */}
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Orders Summary</h2>
//           <button className="text-blue-500 text-xs font-bold">SEE DETAILS &gt;</button>
//         </div>
        
//         <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm flex justify-between items-center mb-8">
//           <span className="font-bold text-gray-800">TOTAL TO PAY</span>
//           <span className="font-bold text-blue-600 text-xl">${totalAmount}</span>
//         </div>

//         {/* Payment Methods */}
//         <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Choose a Payment Method</h2>
        
//         <div className="space-y-3 mb-8">
//           {/* USSD / Transfer */}
//           <label className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${selectedMethod === 'transfer' ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-200'}`}>
//             <div className="flex items-center gap-4">
//               <input 
//                 type="radio" 
//                 name="payment" 
//                 checked={selectedMethod === 'transfer'} 
//                 onChange={() => dispatch(setPaymentMethod('transfer'))}
//                 className="w-5 h-5 accent-blue-600"
//               />
//               <span className="text-sm font-medium text-gray-700">Pay with USSD or BankTransfer</span>
//             </div>
//             <span className="text-xl">🏛️</span>
//           </label>

//           {/* Bank Cards */}
//           <label className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${selectedMethod === 'cards' ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-200'}`}>
//             <div className="flex items-center gap-4">
//               <input 
//                 type="radio" 
//                 name="payment" 
//                 checked={selectedMethod === 'cards'} 
//                 onChange={() => dispatch(setPaymentMethod('cards'))}
//                 className="w-5 h-5 accent-blue-600"
//               />
//               <span className="text-sm font-medium text-gray-700">Pay with Bank Cards</span>
//             </div>
//             <div className="flex gap-1">
//               <img src="/assets/icons/mastercard.png" alt="MC" className="h-4" />
//               <img src="/assets/icons/visa.png" alt="Visa" className="h-4" />
//             </div>
//           </label>
//         </div>

//         {/* Action Button */}
//         <Button 
//           onClick={handlePayment} 
//           disabled={isLoading}
//           className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg w-full mb-6"
//         >
//           {isLoading ? 'PROCESSING...' : `PAY NOW: $${totalAmount}`}
//         </Button>

//         {/* Legal Text */}
//         <p className="text-[10px] text-center text-gray-500 leading-relaxed px-4">
//           By tapping "PAY NOW" I accept the <span className="text-blue-500">General Terms & Conditions</span> and <span className="text-blue-500">Privacy and Cookie Notice</span>.
//         </p>
        
//         <p className="text-[10px] text-center text-gray-400 mt-6 px-6">
//           Please note: we will never ask you for your password, PIN, CVV or full card details over the phone or via email.
//         </p>
//       </main>

//       <footer className="p-6 text-center">
//         <p className="text-sm text-gray-600 font-medium">
//           Need help? <span className="text-blue-500 cursor-pointer">Contact us</span>
//         </p>
//       </footer>
//     </div>
//   );
// };

// export default ConfirmOrderPage;