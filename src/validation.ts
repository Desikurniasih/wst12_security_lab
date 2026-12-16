
/**
 * Validasi nama produk.
 * Nama harus berupa string, tidak kosong,
 * dan maksimal 60 karakter.
 */
export function validateProductName(value: unknown): string | null {
  if (typeof value !== "string") return null;

  const name = value.trim();

  if (name.length === 0 || name.length > 60) {
    return null;
  }

  return name;
}

/**
 * Validasi harga produk.
 * Harga harus berupa bilangan bulat positif
 * dan tidak lebih dari 1 miliar.
 */
export function validatePrice(value: unknown): number | null {
  if (typeof value !== "number") return null;

  if (
    !Number.isFinite(value) ||
    !Number.isInteger(value) ||
    value <= 0 ||
    value > 1_000_000_000
  ) {
    return null;
  }

  return value;
}
