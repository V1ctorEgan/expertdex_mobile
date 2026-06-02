import { MobileContainer } from "../../../components/common/MobileContainer.jsx";
import { Button } from "../../../components/common/Button.jsx";

const requests = [
  { id: 1, title: "Warehouse transfer", status: "Pending", due: "Today" },
  { id: 2, title: "Port pickup", status: "In progress", due: "2h" },
  { id: 3, title: "Return delivery", status: "Scheduled", due: "Tomorrow" },
];

export function CompanyRequests() {
  return (
    <div className="min-h-screen bg-(--color-background)">
      <MobileContainer>
        <div className="mx-auto max-w-md space-y-6 py-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-(--color-text-primary)">Requests</h1>
            <p className="text-sm text-(--color-text-secondary)">Review and manage active company shipment requests.</p>
          </div>

          <div className="space-y-3 rounded-4xl border border-(--color-border) bg-white p-4 shadow-sm">
            {requests.map((request) => (
              <div key={request.id} className="rounded-3xl border border-(--color-border) p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-(--color-text-primary)">{request.title}</p>
                    <p className="text-sm text-(--color-text-secondary)">Due {request.due}</p>
                  </div>
                  <span className="rounded-full bg-(--color-surface) px-3 py-1 text-xs font-semibold text-(--color-text-secondary)">{request.status}</span>
                </div>
                <Button type="button" className="mt-4 w-full">View details</Button>
              </div>
            ))}
          </div>
        </div>
      </MobileContainer>
    </div>
  );
}
