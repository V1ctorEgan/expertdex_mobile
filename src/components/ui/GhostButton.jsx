import { Button } from "../common/Button.jsx";

export function GhostButton({ className = "", ...rest }) {
  return <Button variant="outline" className={className} {...rest} />;
}
