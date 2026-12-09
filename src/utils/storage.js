export function getStorage(key, defaultValue) {
  try {
    const value = localStorage.getItem(key);

    return value
      ? JSON.parse(value)
      : defaultValue;

  } catch {
    return defaultValue;
  }
}

export function setStorage(key, value) {
  localStorage.setItem(
    key,
    JSON.stringify(value)
  );
}

export function removeStorage(key) {
  localStorage.removeItem(key);
}

export async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(
    salt + password
  );

  const hash = await crypto.subtle.digest(
    "SHA-256",
    data
  );

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}