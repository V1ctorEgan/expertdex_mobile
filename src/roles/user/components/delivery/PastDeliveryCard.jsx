import { DeliveryCard } from "./DeliveryCard.jsx";
import { getVehicleImageByType } from "../../../../constants/vehicleData.js";

export function PastDeliveryCard({ delivery, onClick, onDelete }) {
  return (
    <div className="relative">
      <DeliveryCard onClick={onClick}>
        <div className="flex min-w-0 items-center gap-4">
          <img 
            src={getVehicleImageByType(delivery.vehicleType)} 
            alt={delivery.vehicleType} 
            className="h-14 w-14 rounded-2xl object-cover border border-[#002A98]/20 flex-shrink-0" 
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900">{delivery.title}</p>
            <p className="mt-1 text-xs text-slate-500">{delivery.location}</p>
          </div>
        </div>
      </DeliveryCard>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onDelete(delivery.id);
        }}
        className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
        aria-label="Delete delivery"
      >
        🗑
      </button>
    </div>
  );
}
// import { DeliveryCard } from "./DeliveryCard.jsx";

// export function PastDeliveryCard({ delivery, onClick, onDelete }) {
//   return (
//     <div className="relative">
//       <DeliveryCard onClick={onClick}>
//         <div className="flex min-w-0 items-center gap-4">
//           <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#002A98]/10 text-2xl text-[#002A98]">📦</div>
//           <div className="min-w-0">
//             <p className="text-sm font-semibold text-slate-900">{delivery.title}</p>
//             <p className="mt-1 text-xs text-slate-500">{delivery.location}</p>
//           </div>
//         </div>
//       </DeliveryCard>
//       <button
//         type="button"
//         onClick={(event) => {
//           event.stopPropagation();
//           onDelete(delivery.id);
//         }}
//         className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
//         aria-label="Delete delivery"
//       >
//         🗑
//       </button>
//     </div>
//   );
// }
