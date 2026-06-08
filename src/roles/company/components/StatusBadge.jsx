export function StatusBadge({ status }) {
  const styles = {
    Active: "bg-green-100 text-green-800",
    "In Maintenance": "bg-yellow-100 text-yellow-800",
    Suspended: "bg-red-100 text-red-800",
    Completed: "bg-blue-100 text-blue-800",
    Cancelled: "bg-gray-100 text-gray-800",
  };

  const className = styles[status] || "bg-gray-100 text-gray-800";

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${className}`}>
      {status}
    </span>
  );
}
