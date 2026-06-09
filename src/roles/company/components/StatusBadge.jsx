import { StatusPill } from "../../../components/ui/StatusPill.jsx";

export function StatusBadge({ status }) {
  const getTone = () => {
    switch (status) {
      case "Active":
        return "success";
      case "In Maintenance":
        return "warning";
      case "Suspended":
        return "neutral";
      case "Completed":
        return "success";
      case "Pending":
        return "neutral";
      case "Cancelled":
        return "warning";
      default:
        return "neutral";
    }
  };

  return <StatusPill tone={getTone()}>{status}</StatusPill>;
}
