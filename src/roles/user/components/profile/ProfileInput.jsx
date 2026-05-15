import { AppTextField } from "../../../../components/ui/AppTextField";

export function ProfileInput({ className = "", ...props }) {
  return <AppTextField className={className} {...props} />;
}
