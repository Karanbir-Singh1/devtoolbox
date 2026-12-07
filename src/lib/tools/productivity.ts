// Pure browser-side Productivity Tool processing engines

export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

const CHARSETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?/|~",
};

const AMBIGUOUS_RE = /[0O1lI]/g;

function secureRandomIndex(max: number): number {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  while (true) {
    crypto.getRandomValues(buf);
    if (buf[0] < limit) {
      return buf[0] % max;
    }
  }
}

export function generateSecurePassword(options: PasswordOptions): {
  password: string;
  poolSize: number;
  entropyBits: number;
} {
  const groups: string[] = [];
  const filterAmbiguous = (s: string) =>
    options.excludeAmbiguous ? s.replace(AMBIGUOUS_RE, "") : s;

  if (options.uppercase) groups.push(filterAmbiguous(CHARSETS.uppercase));
  if (options.lowercase) groups.push(filterAmbiguous(CHARSETS.lowercase));
  if (options.numbers) groups.push(filterAmbiguous(CHARSETS.numbers));
  if (options.symbols) groups.push(filterAmbiguous(CHARSETS.symbols));

  const validGroups = groups.filter((g) => g.length > 0);
  const fullPool = validGroups.join("");

  if (!fullPool) {
    throw new Error("Select at least one character set.");
  }

  const length = Math.max(8, Math.min(128, options.length));
  const chars: string[] = [];

  // Guarantee at least one character from each selected group
  for (const group of validGroups) {
    if (chars.length < length) {
      chars.push(group[secureRandomIndex(group.length)]);
    }
  }

  while (chars.length < length) {
    chars.push(fullPool[secureRandomIndex(fullPool.length)]);
  }

  // Fisher-Yates shuffle using CSPRNG
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = secureRandomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  const entropyBits = Math.round(length * Math.log2(fullPool.length));

  return {
    password: chars.join(""),
    poolSize: fullPool.length,
    entropyBits,
  };
}

export function calculateCalendarSpan(
  startIso: string,
  endIso: string,
  inclusive = false
): {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  weeks: number;
  remainingDays: number;
  businessDays: number;
} {
  const [sy, sm, sd] = startIso.split("-").map(Number);
  const [ey, em, ed] = endIso.split("-").map(Number);

  const startDate = new Date(Date.UTC(sy, sm - 1, sd));
  const endDate = new Date(Date.UTC(ey, em - 1, ed));

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    throw new Error("Please select valid calendar dates.");
  }
  if (endDate < startDate) {
    throw new Error("End date must be on or after the start date.");
  }

  const effectiveEnd = new Date(endDate.getTime());
  if (inclusive) {
    effectiveEnd.setUTCDate(effectiveEnd.getUTCDate() + 1);
  }

  let years = effectiveEnd.getUTCFullYear() - startDate.getUTCFullYear();
  let months = effectiveEnd.getUTCMonth() - startDate.getUTCMonth();
  let days = effectiveEnd.getUTCDate() - startDate.getUTCDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(
      Date.UTC(effectiveEnd.getUTCFullYear(), effectiveEnd.getUTCMonth(), 0)
    ).getUTCDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.round(
    (effectiveEnd.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  const weeks = Math.floor(totalDays / 7);
  const remainingDays = totalDays % 7;

  // Count Monday-Friday weekdays across the span
  let businessDays = 0;
  const fullWeeks = Math.floor(totalDays / 7);
  businessDays += fullWeeks * 5;
  const cursor = new Date(startDate.getTime());
  cursor.setUTCDate(cursor.getUTCDate() + fullWeeks * 7);
  while (cursor < effectiveEnd) {
    const dayOfWeek = cursor.getUTCDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      businessDays += 1;
    }
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return {
    years,
    months,
    days,
    totalDays,
    weeks,
    remainingDays,
    businessDays,
  };
}

export type UnitCategoryId =
  | "length"
  | "weight"
  | "temperature"
  | "data"
  | "time"
  | "speed"
  | "area";

export interface UnitDefinition {
  id: string;
  label: string;
  symbol: string;
  factorToBase?: number; // Linear factor to category base unit
}

export const UNIT_CATEGORIES: Record<
  UnitCategoryId,
  { label: string; units: UnitDefinition[] }
> = {
  length: {
    label: "Length",
    units: [
      { id: "m", label: "Meters", symbol: "m", factorToBase: 1 },
      { id: "km", label: "Kilometers", symbol: "km", factorToBase: 1000 },
      { id: "cm", label: "Centimeters", symbol: "cm", factorToBase: 0.01 },
      { id: "mm", label: "Millimeters", symbol: "mm", factorToBase: 0.001 },
      { id: "mi", label: "Miles", symbol: "mi", factorToBase: 1609.344 },
      { id: "yd", label: "Yards", symbol: "yd", factorToBase: 0.9144 },
      { id: "ft", label: "Feet", symbol: "ft", factorToBase: 0.3048 },
      { id: "in", label: "Inches", symbol: "in", factorToBase: 0.0254 },
    ],
  },
  weight: {
    label: "Weight / Mass",
    units: [
      { id: "kg", label: "Kilograms", symbol: "kg", factorToBase: 1 },
      { id: "g", label: "Grams", symbol: "g", factorToBase: 0.001 },
      { id: "mg", label: "Milligrams", symbol: "mg", factorToBase: 0.000001 },
      { id: "lb", label: "Pounds", symbol: "lb", factorToBase: 0.45359237 },
      { id: "oz", label: "Ounces", symbol: "oz", factorToBase: 0.028349523125 },
      { id: "t", label: "Metric Tonnes", symbol: "t", factorToBase: 1000 },
    ],
  },
  temperature: {
    label: "Temperature",
    units: [
      { id: "c", label: "Celsius", symbol: "°C" },
      { id: "f", label: "Fahrenheit", symbol: "°F" },
      { id: "k", label: "Kelvin", symbol: "K" },
    ],
  },
  data: {
    label: "Data Storage",
    units: [
      { id: "b", label: "Bytes", symbol: "B", factorToBase: 1 },
      { id: "kb", label: "Kilobytes (SI)", symbol: "KB", factorToBase: 1e3 },
      { id: "mb", label: "Megabytes (SI)", symbol: "MB", factorToBase: 1e6 },
      { id: "gb", label: "Gigabytes (SI)", symbol: "GB", factorToBase: 1e9 },
      { id: "tb", label: "Terabytes (SI)", symbol: "TB", factorToBase: 1e12 },
      { id: "kib", label: "Kibibytes (IEC)", symbol: "KiB", factorToBase: 1024 },
      { id: "mib", label: "Mebibytes (IEC)", symbol: "MiB", factorToBase: 1024 ** 2 },
      { id: "gib", label: "Gibibytes (IEC)", symbol: "GiB", factorToBase: 1024 ** 3 },
    ],
  },
  time: {
    label: "Time",
    units: [
      { id: "ms", label: "Milliseconds", symbol: "ms", factorToBase: 0.001 },
      { id: "s", label: "Seconds", symbol: "s", factorToBase: 1 },
      { id: "min", label: "Minutes", symbol: "min", factorToBase: 60 },
      { id: "hr", label: "Hours", symbol: "hr", factorToBase: 3600 },
      { id: "day", label: "Days", symbol: "d", factorToBase: 86400 },
      { id: "wk", label: "Weeks", symbol: "wk", factorToBase: 604800 },
    ],
  },
  speed: {
    label: "Speed",
    units: [
      { id: "mps", label: "Meters / second", symbol: "m/s", factorToBase: 1 },
      { id: "kph", label: "Kilometers / hour", symbol: "km/h", factorToBase: 1 / 3.6 },
      { id: "mph", label: "Miles / hour", symbol: "mph", factorToBase: 0.44704 },
      { id: "kn", label: "Knots", symbol: "kn", factorToBase: 0.514444 },
    ],
  },
  area: {
    label: "Area",
    units: [
      { id: "sqm", label: "Square Meters", symbol: "m²", factorToBase: 1 },
      { id: "sqkm", label: "Square Kilometers", symbol: "km²", factorToBase: 1e6 },
      { id: "sqft", label: "Square Feet", symbol: "ft²", factorToBase: 0.09290304 },
      { id: "acre", label: "Acres", symbol: "ac", factorToBase: 4046.8564224 },
      { id: "ha", label: "Hectares", symbol: "ha", factorToBase: 10000 },
    ],
  },
};

export function convertUnitValue(
  category: UnitCategoryId,
  value: number,
  fromUnitId: string,
  toUnitId: string
): number {
  if (category === "temperature") {
    let celsius = value;
    if (fromUnitId === "f") celsius = (value - 32) * (5 / 9);
    else if (fromUnitId === "k") celsius = value - 273.15;

    if (toUnitId === "c") return celsius;
    if (toUnitId === "f") return celsius * (9 / 5) + 32;
    return celsius + 273.15;
  }

  const units = UNIT_CATEGORIES[category].units;
  const fromUnit = units.find((u) => u.id === fromUnitId);
  const toUnit = units.find((u) => u.id === toUnitId);
  if (!fromUnit?.factorToBase || !toUnit?.factorToBase) {
    throw new Error("Unsupported unit conversion.");
  }

  const baseValue = value * fromUnit.factorToBase;
  return baseValue / toUnit.factorToBase;
}
