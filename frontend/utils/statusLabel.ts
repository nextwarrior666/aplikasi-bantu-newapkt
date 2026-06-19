export function statusLabel(status: string) {
  if (status === "NULL_RATING") return "⚠ NULL";
  if (status === "VALID") return "✅ VALID";
  return status;
}