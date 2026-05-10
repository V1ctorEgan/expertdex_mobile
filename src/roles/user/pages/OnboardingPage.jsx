import { useNavigate } from "react-router-dom";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";
import { branding } from "../../../constants/branding.js";
import { CheckCircle2, MapPinned, ShieldCheck } from "lucide-react";

const highlights = [
  {
    title: "Verified haulage partners",
    body: "Book Lagos & Port Harcourt lanes with fleets vetted for documentation and safety.",
    icon: ShieldCheck,
  },
  {
    title: "Live milestones",
    body: "Pickup, corridor clears, and PODs surface as they happen—no guessing on ETAs.",
    icon: MapPinned,
  },
  {
    title: "Settlement you can audit",
    body: "Every linehaul ties back to a shipment ID with NGN-ready payment rails.",
    icon: CheckCircle2,
  },
];

export function OnboardingPage() {
  const navigate = useNavigate();

  return (
    <PageScaffold
      title="Built for Nigerian freight"
      subtitle={`${branding.appName} keeps your operations tight—from first truck request to final payout.`}
    >
      <div className="space-y-4">
        {highlights.map(({ title, body, icon: Icon }) => (
          <SurfaceCard key={title} className="flex gap-4" padding="p-4">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: "color-mix(in srgb, var(--color-primary) 12%, white)",
                color: "var(--color-primary)",
              }}
            >
              <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
            </div>
            <div>
              <p className="font-bold text-[var(--color-text-primary)]">{title}</p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--color-text-secondary)]">
                {body}
              </p>
            </div>
          </SurfaceCard>
        ))}
      </div>
      <PrimaryButton
        type="button"
        className="mt-4"
        onClick={() => navigate(USER_ROUTE_PATHS.OTP_VERIFICATION)}
      >
        Continue
      </PrimaryButton>
    </PageScaffold>
  );
}
