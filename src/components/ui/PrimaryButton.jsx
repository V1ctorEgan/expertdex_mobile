import { Button } from "../common/Button.jsx";

export function PrimaryButton({ className = "", ...rest }) {
  return <Button variant="primary" className={className} {...rest} />;
}
