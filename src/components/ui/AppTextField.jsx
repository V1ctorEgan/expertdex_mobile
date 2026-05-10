import { Input } from "../common/Input.jsx";

export function AppTextField({ hint, ...rest }) {
  return <Input hint={hint} {...rest} />;
}
