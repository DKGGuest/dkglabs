export const GOOGLE_SHEET_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzH_X1oor2NiEjRahboBTaMcAsIk0pvmJLrMQUJbyS4tmj1IpRG09n7ycpvwVqw0MB-/exec";

export function formatPhoneForSheet(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return "";
  const digits = trimmed.replace(/\D/g, "").slice(0, 13);
  if (!digits) return trimmed.replace(/^\+/, "");
  return digits.startsWith("0") ? "'" + digits : digits;
}

export async function submitToGoogleSheet(sheetName, payload) {
  const phoneKeys = new Set(["phone", "number", "mobile"]);
  const safePayload = Object.fromEntries(
    Object.entries(payload).map(([key, val]) => {
      if (phoneKeys.has(key)) {
        return [key, formatPhoneForSheet(val)];
      }
      if (typeof val === "string" && (val.startsWith("+") || val.startsWith("="))) {
        return [key, "'" + val];
      }
      return [key, val];
    })
  );

  return fetch(GOOGLE_SHEET_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      sheetName,
      source: typeof window !== "undefined" ? window.location.pathname : "",
      ...safePayload,
    }),
  });
}

/**
 * Deletes a student row from the connected Google Sheet (defaults to "CLP Registrations").
 * Matches by rowIndex (1-based sheet row >= 2), email, or formatted phone number.
 */
export async function deleteStudentFromGoogleSheet({
  email = "",
  phone = "",
  rowIndex = null,
  sheetName = "CLP Registrations",
} = {}) {
  return fetch(GOOGLE_SHEET_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action: "delete",
      sheetName,
      email: String(email).trim(),
      phone: formatPhoneForSheet(phone),
      rowIndex,
    }),
  });
}
