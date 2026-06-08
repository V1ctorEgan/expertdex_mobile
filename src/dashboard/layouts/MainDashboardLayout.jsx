import { MobileContainer } from "../../components/common/MobileContainer.jsx";

export function MainDashboardLayout({ children }) {
  return (
    /*
      Root is fixed to the full viewport — no scrolling possible at all.
      Children (the map + overlays) sit inside and are themselves fixed/absolute.
    */
    <div
      className="fixed inset-0 overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--color-background) 0%, #e8edf5 100%)" }}
    >
      <MobileContainer className="h-full" padded={false}>
        <div className="relative mx-auto h-full w-full max-w-md overflow-hidden shadow-[0_0_0_1px_rgba(13,71,161,0.06),0_24px_48px_-24px_rgba(13,71,161,0.18)]">
          <main className="h-full ">{children}</main>
        </div>
      </MobileContainer>
    </div>
  );
}
