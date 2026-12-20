import crypto from "crypto";

const AUTH_SECRET =
  process.env.AUTH_SECRET || "triptrap-dev-captcha-secret-2026";

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;

  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;

  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateRandomCode(length = 6): string {
  let result = "";
  for (let i = 0; i < length; i++) {
    const idx = crypto.randomInt(0, CAPTCHA_CHARS.length);
    result += CAPTCHA_CHARS[idx];
  }
  return result;
}

function buildCaptchaSvg(code: string): string {
  const width = 180;
  const height = 56;
  const colors = ["#0369a1", "#1d4ed8", "#0f766e", "#b45309", "#be123c"];

  const noiseLines = Array.from({ length: 6 })
    .map(() => {
      const x1 = crypto.randomInt(0, width);
      const y1 = crypto.randomInt(0, height);
      const x2 = crypto.randomInt(0, width);
      const y2 = crypto.randomInt(0, height);
      const stroke = colors[crypto.randomInt(0, colors.length)];
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-opacity="0.28" stroke-width="1.5" />`;
    })
    .join("");

  const noiseDots = Array.from({ length: 24 })
    .map(() => {
      const cx = crypto.randomInt(4, width - 4);
      const cy = crypto.randomInt(4, height - 4);
      const fill = colors[crypto.randomInt(0, colors.length)];
      return `<circle cx="${cx}" cy="${cy}" r="1.2" fill="${fill}" fill-opacity="0.35" />`;
    })
    .join("");

  const charElements = code
    .split("")
    .map((char, idx) => {
      const x = 18 + idx * 25 + crypto.randomInt(-2, 3);
      const y = 36 + crypto.randomInt(-4, 5);
      const rotate = crypto.randomInt(-18, 19);
      const fill = colors[crypto.randomInt(0, colors.length)];
      return `<text x="${x}" y="${y}" fill="${fill}" font-family="monospace, sans-serif" font-size="25" font-weight="900" transform="rotate(${rotate} ${x} ${y})">${char}</text>`;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" rx="12" fill="#f1f5f9"/>
    ${noiseLines}
    ${noiseDots}
    ${charElements}
  </svg>`;

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export function createCaptchaChallenge(): {
  svgDataUrl: string;
  captchaToken: string;
} {
  const code = generateRandomCode(6);
  const exp = Date.now() + 10 * 60 * 1000; // 10 minutes
  const answerHash = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(code.toUpperCase())
    .digest("hex");

  const payload = Buffer.from(JSON.stringify({ answerHash, exp })).toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(payload)
    .digest("base64url");

  return {
    svgDataUrl: buildCaptchaSvg(code),
    captchaToken: `${payload}.${sig}`,
  };
}

export function verifyCaptchaToken(
  token: string,
  userAnswer: string
): boolean {
  if (!token || !userAnswer) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;

  const expectedSig = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedSigBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedSigBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedSigBuf)
  ) {
    return false;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { answerHash: string; exp: number };
    if (!decoded.answerHash || Date.now() > decoded.exp) {
      return false;
    }

    const userHash = crypto
      .createHmac("sha256", AUTH_SECRET)
      .update(userAnswer.trim().toUpperCase())
      .digest("hex");

    const a = Buffer.from(decoded.answerHash, "hex");
    const b = Buffer.from(userHash, "hex");
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

