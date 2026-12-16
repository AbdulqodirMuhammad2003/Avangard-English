/**
 * Cloudflare R2 (S3 bilan mos ombor) uchun vaqtinchalik imzolangan havolalar.
 * SDK kerak emas: AWS Signature V4 imzosi shu yerda hisoblanadi, kalitlar
 * brauzerga chiqmaydi. Faqat serverda va skriptlarda ishlatiladi.
 *
 * Muhit o'zgaruvchilari (.env.local va Vercel):
 *   R2_ENDPOINT           https://<account id>.r2.cloudflarestorage.com
 *   R2_ACCESS_KEY_ID
 *   R2_SECRET_ACCESS_KEY
 * Bucket nomi — lib/media.ts dagi MEDIA_BUCKET.
 */
import { createHash, createHmac } from "node:crypto";
import { MEDIA_BUCKET } from "./media";

const sha256 = (data: string) => createHash("sha256").update(data).digest("hex");
const hmac = (key: string | Buffer, data: string) => createHmac("sha256", key).update(data).digest();
/** RFC 3986: encodeURIComponent qoldirib ketadigan !'()* ham kodlanadi. */
const encode = (s: string) =>
  encodeURIComponent(s).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

export function presignS3(o: {
  method: "GET" | "PUT" | "HEAD";
  origin: string;
  path: string;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
  expiresIn: number;
  now?: Date;
}): string {
  const { host } = new URL(o.origin);
  const time = (o.now ?? new Date()).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const day = time.slice(0, 8);
  const scope = `${day}/${o.region}/s3/aws4_request`;
  const path = `/${o.path.split("/").map(encode).join("/")}`;
  // Parametrlar alifbo tartibida turishi shart.
  const query = [
    ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
    ["X-Amz-Credential", `${o.accessKeyId}/${scope}`],
    ["X-Amz-Date", time],
    ["X-Amz-Expires", String(o.expiresIn)],
    ["X-Amz-SignedHeaders", "host"],
  ]
    .map(([k, v]) => `${k}=${encode(v)}`)
    .join("&");
  const request = [o.method, path, query, `host:${host}`, "", "host", "UNSIGNED-PAYLOAD"].join("\n");
  const toSign = ["AWS4-HMAC-SHA256", time, scope, sha256(request)].join("\n");
  const key = [day, o.region, "s3", "aws4_request"].reduce<string | Buffer>(hmac, `AWS4${o.secretAccessKey}`);
  return `https://${host}${path}?${query}&X-Amz-Signature=${createHmac("sha256", key).update(toSign).digest("hex")}`;
}

/** Fayl uchun R2 havolasi; R2 kalitlari kiritilmagan bo'lsa — null. */
export function r2Url(method: "GET" | "PUT" | "HEAD", objectPath: string, expiresIn: number): string | null {
  const origin = process.env.R2_ENDPOINT?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  if (!origin || !accessKeyId || !secretAccessKey) return null;
  return presignS3({
    method,
    origin,
    path: `${MEDIA_BUCKET}/${objectPath}`,
    region: "auto",
    accessKeyId,
    secretAccessKey,
    expiresIn,
  });
}
