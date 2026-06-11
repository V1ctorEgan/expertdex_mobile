import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../../components/ui/PageScaffold.jsx";
import { UpcomingDeliveryCard } from "../../components/delivery/UpcomingDeliveryCard.jsx";
import { PastDeliveryCard } from "../../components/delivery/PastDeliveryCard.jsx";
import { EmptyDeliveryState } from "../../components/delivery/EmptyDeliveryState.jsx";
import { USER_ROUTE_PATHS } from "../../../../constants/appRoutes.js";

const upcomingDeliveries = [
  {
    id: "up-001",
    title: "Upcoming Delivery",
    date: "Jan 23, 2026 · 09:00 AM",
    pickupLocation: "Market Square Shop, Choba, Rivers State",
    dropoffLocation: "Final Fantasy, Eneka, Rivers State",
    vehicleType: "Small Pickup",
    status: "Upcoming",
  },
  {
    id: "up-002",
    title: "Upcoming Delivery",
    date: "Feb 01, 2026 · 10:30 AM",
    pickupLocation: "Riverside Market, Port Harcourt",
    dropoffLocation: "Warehouse B, Eleme, Rivers State",
    vehicleType: "Medium Truck",
    status: "Upcoming",
  },
];

const pastDeliveries = [
  {
    id: "past-001",
    title: "Pipe Tools",
    location: "Eneka, Rivers State",
  },
  {
    id: "past-002",
    title: "Lathe Machine",
    location: "Eneka, Rivers State",
  },
  {
    id: "past-003",
    title: "Final Fantasy",
    location: "Eneka, Rivers State",
  },
];

export function Delivery() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [deleteCandidate, setDeleteCandidate] = useState(null);

  const deliveries = useMemo(
    () => (activeTab === "upcoming" ? upcomingDeliveries : pastDeliveries),
    [activeTab]
  );

  return (
    <PageScaffold title="Deliveries">
      <div className="space-y-4 pb-24">
        {/* <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#002A98]"
        >
          ‹ Back
        </button> */}

        <div className="flex border rounded-full border-black/10">
          <button
            type="button"
            onClick={() => setActiveTab("upcoming")}
            className={`flex-1 rounded-full py-3 text-sm font-semibold transition ${
              activeTab === "upcoming"
                ? "bg-[#002A98] text-white"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            Upcoming
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("past")}
            className={`flex-1 rounded-full py-3 text-sm font-semibold transition ${
              activeTab === "past"
                ? "bg-[#002A98] text-white"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            Past
          </button>
        </div>

        {activeTab === "upcoming" ? (
          <div className="space-y-3">
            {upcomingDeliveries.map((delivery) => (
              <UpcomingDeliveryCard
                key={delivery.id}
                delivery={delivery}
                onClick={() => navigate(USER_ROUTE_PATHS.DELIVERY_UPCOMING(delivery.id))}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {pastDeliveries.map((delivery) => (
              <PastDeliveryCard
                key={delivery.id}
                delivery={delivery}
                onClick={() => navigate(USER_ROUTE_PATHS.DELIVERY_PAST(delivery.id))}
                onDelete={(id) => setDeleteCandidate(id)}
              />
            ))}
          </div>
        )}

        {deliveries.length === 0 && <EmptyDeliveryState />}
      </div>

      {deleteCandidate && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/30 px-4 py-6 sm:items-center">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
            <p className="text-lg font-semibold text-slate-900">Delete this delivery history?</p>
            <p className="mt-3 text-sm text-slate-500">
              This record will be removed from your past deliveries list.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setDeleteCandidate(null)}
                className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  console.log("Delivery deleted", deleteCandidate);
                  setDeleteCandidate(null);
                }}
                className="flex-1 rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </PageScaffold>
  );
}
