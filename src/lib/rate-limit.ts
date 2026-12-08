/**
 * Giới hạn tần suất gọi API theo IP, dùng bộ đếm trong bộ nhớ (sliding window).
 *
 * GIỚI HẠN: bộ đếm nằm trong bộ nhớ của từng tiến trình Node. Nó KHÔNG dùng chung
 * giữa nhiều server instance (nhiều container, serverless, nhiều worker) và bị
 * reset khi server khởi động lại. Chỉ phù hợp cho bản dev/MVP một instance.
 * Khi triển khai nhiều instance, hãy thay bằng kho dùng chung (ví dụ Redis).
 */
type Bucket = number[];

const buckets = new Map<string, Bucket>();

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { ok: true } | { ok: false; retryAfterSec: number } {
  const now = Date.now();
  const recent = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    buckets.set(key, recent);
    const retryAfterSec = Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000));
    return { ok: false, retryAfterSec };
  }
  recent.push(now);
  buckets.set(key, recent);

  // Dọn các key cũ để Map không phình mãi.
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (v.every((t) => now - t >= windowMs)) buckets.delete(k);
    }
  }
  return { ok: true };
}

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  return ip;
}
