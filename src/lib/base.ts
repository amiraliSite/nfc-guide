export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${BASE}${path}`;

export async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const USER_HASHES = [
  // amirali
  "7cf05a41eb69ebebcb71e33abae6ca5b5b4872cf3f9cdf105b20e6dc60d80921",
  // امیرعلی
  "d2f1227ad0d5ff2584546f8faf424f7c2c5430e65273c1e7b8e14ce98b9d1a08",
];

export const PASS_HASH =
  "f8f57d14961dcfa36842da97c0fda2ca79ba525b2fc6d33311f44a56368bca18";

export const AUTH_KEY = "nfc_auth_v1";
export const PROGRESS_KEY = "nfc_progress_v1";
