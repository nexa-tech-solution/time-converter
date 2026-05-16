export type Timezone = {
  id: string;
  city: string;
  country: string;
  flag: string;
};

export const TIMEZONES: Timezone[] = [
  { id: "Pacific/Honolulu", city: "Honolulu", country: "USA", flag: "🇺🇸" },
  { id: "America/Anchorage", city: "Anchorage", country: "USA", flag: "🇺🇸" },
  { id: "America/Los_Angeles", city: "Los Angeles", country: "USA", flag: "🇺🇸" },
  { id: "America/Denver", city: "Denver", country: "USA", flag: "🇺🇸" },
  { id: "America/Chicago", city: "Chicago", country: "USA", flag: "🇺🇸" },
  { id: "America/New_York", city: "New York", country: "USA", flag: "🇺🇸" },
  { id: "America/Toronto", city: "Toronto", country: "Canada", flag: "🇨🇦" },
  { id: "America/Vancouver", city: "Vancouver", country: "Canada", flag: "🇨🇦" },
  { id: "America/Mexico_City", city: "Mexico City", country: "Mexico", flag: "🇲🇽" },
  { id: "America/Bogota", city: "Bogotá", country: "Colombia", flag: "🇨🇴" },
  { id: "America/Lima", city: "Lima", country: "Peru", flag: "🇵🇪" },
  { id: "America/Santiago", city: "Santiago", country: "Chile", flag: "🇨🇱" },
  { id: "America/Sao_Paulo", city: "São Paulo", country: "Brazil", flag: "🇧🇷" },
  { id: "America/Argentina/Buenos_Aires", city: "Buenos Aires", country: "Argentina", flag: "🇦🇷" },
  { id: "Atlantic/Reykjavik", city: "Reykjavík", country: "Iceland", flag: "🇮🇸" },
  { id: "Europe/London", city: "London", country: "United Kingdom", flag: "🇬🇧" },
  { id: "Europe/Dublin", city: "Dublin", country: "Ireland", flag: "🇮🇪" },
  { id: "Europe/Lisbon", city: "Lisbon", country: "Portugal", flag: "🇵🇹" },
  { id: "Europe/Paris", city: "Paris", country: "France", flag: "🇫🇷" },
  { id: "Europe/Madrid", city: "Madrid", country: "Spain", flag: "🇪🇸" },
  { id: "Europe/Berlin", city: "Berlin", country: "Germany", flag: "🇩🇪" },
  { id: "Europe/Amsterdam", city: "Amsterdam", country: "Netherlands", flag: "🇳🇱" },
  { id: "Europe/Brussels", city: "Brussels", country: "Belgium", flag: "🇧🇪" },
  { id: "Europe/Zurich", city: "Zurich", country: "Switzerland", flag: "🇨🇭" },
  { id: "Europe/Rome", city: "Rome", country: "Italy", flag: "🇮🇹" },
  { id: "Europe/Vienna", city: "Vienna", country: "Austria", flag: "🇦🇹" },
  { id: "Europe/Stockholm", city: "Stockholm", country: "Sweden", flag: "🇸🇪" },
  { id: "Europe/Oslo", city: "Oslo", country: "Norway", flag: "🇳🇴" },
  { id: "Europe/Helsinki", city: "Helsinki", country: "Finland", flag: "🇫🇮" },
  { id: "Europe/Warsaw", city: "Warsaw", country: "Poland", flag: "🇵🇱" },
  { id: "Europe/Athens", city: "Athens", country: "Greece", flag: "🇬🇷" },
  { id: "Europe/Istanbul", city: "Istanbul", country: "Turkey", flag: "🇹🇷" },
  { id: "Europe/Moscow", city: "Moscow", country: "Russia", flag: "🇷🇺" },
  { id: "Africa/Casablanca", city: "Casablanca", country: "Morocco", flag: "🇲🇦" },
  { id: "Africa/Lagos", city: "Lagos", country: "Nigeria", flag: "🇳🇬" },
  { id: "Africa/Cairo", city: "Cairo", country: "Egypt", flag: "🇪🇬" },
  { id: "Africa/Johannesburg", city: "Johannesburg", country: "South Africa", flag: "🇿🇦" },
  { id: "Africa/Nairobi", city: "Nairobi", country: "Kenya", flag: "🇰🇪" },
  { id: "Asia/Jerusalem", city: "Jerusalem", country: "Israel", flag: "🇮🇱" },
  { id: "Asia/Riyadh", city: "Riyadh", country: "Saudi Arabia", flag: "🇸🇦" },
  { id: "Asia/Dubai", city: "Dubai", country: "UAE", flag: "🇦🇪" },
  { id: "Asia/Tehran", city: "Tehran", country: "Iran", flag: "🇮🇷" },
  { id: "Asia/Karachi", city: "Karachi", country: "Pakistan", flag: "🇵🇰" },
  { id: "Asia/Kolkata", city: "Mumbai", country: "India", flag: "🇮🇳" },
  { id: "Asia/Kathmandu", city: "Kathmandu", country: "Nepal", flag: "🇳🇵" },
  { id: "Asia/Dhaka", city: "Dhaka", country: "Bangladesh", flag: "🇧🇩" },
  { id: "Asia/Bangkok", city: "Bangkok", country: "Thailand", flag: "🇹🇭" },
  { id: "Asia/Ho_Chi_Minh", city: "Ho Chi Minh City", country: "Vietnam", flag: "🇻🇳" },
  { id: "Asia/Jakarta", city: "Jakarta", country: "Indonesia", flag: "🇮🇩" },
  { id: "Asia/Singapore", city: "Singapore", country: "Singapore", flag: "🇸🇬" },
  { id: "Asia/Kuala_Lumpur", city: "Kuala Lumpur", country: "Malaysia", flag: "🇲🇾" },
  { id: "Asia/Manila", city: "Manila", country: "Philippines", flag: "🇵🇭" },
  { id: "Asia/Hong_Kong", city: "Hong Kong", country: "Hong Kong", flag: "🇭🇰" },
  { id: "Asia/Taipei", city: "Taipei", country: "Taiwan", flag: "🇹🇼" },
  { id: "Asia/Shanghai", city: "Shanghai", country: "China", flag: "🇨🇳" },
  { id: "Asia/Seoul", city: "Seoul", country: "South Korea", flag: "🇰🇷" },
  { id: "Asia/Tokyo", city: "Tokyo", country: "Japan", flag: "🇯🇵" },
  { id: "Australia/Perth", city: "Perth", country: "Australia", flag: "🇦🇺" },
  { id: "Australia/Adelaide", city: "Adelaide", country: "Australia", flag: "🇦🇺" },
  { id: "Australia/Sydney", city: "Sydney", country: "Australia", flag: "🇦🇺" },
  { id: "Australia/Brisbane", city: "Brisbane", country: "Australia", flag: "🇦🇺" },
  { id: "Pacific/Auckland", city: "Auckland", country: "New Zealand", flag: "🇳🇿" },
  { id: "Pacific/Fiji", city: "Suva", country: "Fiji", flag: "🇫🇯" },
];

const TIMEZONE_ALIASES: Record<string, string> = {
  "Asia/Saigon": "Asia/Ho_Chi_Minh",
};

export function findTimezone(id: string): Timezone | undefined {
  const normalizedId = TIMEZONE_ALIASES[id] ?? id;
  return TIMEZONES.find((t) => t.id === normalizedId);
}
