export interface CountryInfo {
  name: string;
  code: string; // ISO alpha-2
  numeric: string; // ISO 3166-1 numeric (3-digit string matching world-atlas)
  flag: string;
}

export const COUNTRIES: CountryInfo[] = [
  { name: 'Afghanistan', code: 'AF', numeric: '004', flag: '🇦🇫' },
  { name: 'Albania', code: 'AL', numeric: '008', flag: '🇦🇱' },
  { name: 'Algeria', code: 'DZ', numeric: '012', flag: '🇩🇿' },
  { name: 'Argentina', code: 'AR', numeric: '032', flag: '🇦🇷' },
  { name: 'Australia', code: 'AU', numeric: '036', flag: '🇦🇺' },
  { name: 'Austria', code: 'AT', numeric: '040', flag: '🇦🇹' },
  { name: 'Bangladesh', code: 'BD', numeric: '050', flag: '🇧🇩' },
  { name: 'Belgium', code: 'BE', numeric: '056', flag: '🇧🇪' },
  { name: 'Bolivia', code: 'BO', numeric: '068', flag: '🇧🇴' },
  { name: 'Brazil', code: 'BR', numeric: '076', flag: '🇧🇷' },
  { name: 'Cambodia', code: 'KH', numeric: '116', flag: '🇰🇭' },
  { name: 'Cameroon', code: 'CM', numeric: '120', flag: '🇨🇲' },
  { name: 'Canada', code: 'CA', numeric: '124', flag: '🇨🇦' },
  { name: 'Chile', code: 'CL', numeric: '152', flag: '🇨🇱' },
  { name: 'China', code: 'CN', numeric: '156', flag: '🇨🇳' },
  { name: 'Colombia', code: 'CO', numeric: '170', flag: '🇨🇴' },
  { name: 'Costa Rica', code: 'CR', numeric: '188', flag: '🇨🇷' },
  { name: 'Croatia', code: 'HR', numeric: '191', flag: '🇭🇷' },
  { name: 'Czechia', code: 'CZ', numeric: '203', flag: '🇨🇿' },
  { name: 'Denmark', code: 'DK', numeric: '208', flag: '🇩🇰' },
  { name: 'Dominican Republic', code: 'DO', numeric: '214', flag: '🇩🇴' },
  { name: 'Ecuador', code: 'EC', numeric: '218', flag: '🇪🇨' },
  { name: 'Egypt', code: 'EG', numeric: '818', flag: '🇪🇬' },
  { name: 'Ethiopia', code: 'ET', numeric: '231', flag: '🇪🇹' },
  { name: 'Finland', code: 'FI', numeric: '246', flag: '🇫🇮' },
  { name: 'France', code: 'FR', numeric: '250', flag: '🇫🇷' },
  { name: 'Germany', code: 'DE', numeric: '276', flag: '🇩🇪' },
  { name: 'Ghana', code: 'GH', numeric: '288', flag: '🇬🇭' },
  { name: 'Greece', code: 'GR', numeric: '300', flag: '🇬🇷' },
  { name: 'Guatemala', code: 'GT', numeric: '320', flag: '🇬🇹' },
  { name: 'Hungary', code: 'HU', numeric: '348', flag: '🇭🇺' },
  { name: 'Iceland', code: 'IS', numeric: '352', flag: '🇮🇸' },
  { name: 'India', code: 'IN', numeric: '356', flag: '🇮🇳' },
  { name: 'Indonesia', code: 'ID', numeric: '360', flag: '🇮🇩' },
  { name: 'Ireland', code: 'IE', numeric: '372', flag: '🇮🇪' },
  { name: 'Israel', code: 'IL', numeric: '376', flag: '🇮🇱' },
  { name: 'Italy', code: 'IT', numeric: '380', flag: '🇮🇹' },
  { name: 'Jamaica', code: 'JM', numeric: '388', flag: '🇯🇲' },
  { name: 'Japan', code: 'JP', numeric: '392', flag: '🇯🇵' },
  { name: 'Jordan', code: 'JO', numeric: '400', flag: '🇯🇴' },
  { name: 'Kenya', code: 'KE', numeric: '404', flag: '🇰🇪' },
  { name: 'Malaysia', code: 'MY', numeric: '458', flag: '🇲🇾' },
  { name: 'Mexico', code: 'MX', numeric: '484', flag: '🇲🇽' },
  { name: 'Morocco', code: 'MA', numeric: '504', flag: '🇲🇦' },
  { name: 'Myanmar', code: 'MM', numeric: '104', flag: '🇲🇲' },
  { name: 'Nepal', code: 'NP', numeric: '524', flag: '🇳🇵' },
  { name: 'Netherlands', code: 'NL', numeric: '528', flag: '🇳🇱' },
  { name: 'New Zealand', code: 'NZ', numeric: '554', flag: '🇳🇿' },
  { name: 'Nigeria', code: 'NG', numeric: '566', flag: '🇳🇬' },
  { name: 'Norway', code: 'NO', numeric: '578', flag: '🇳🇴' },
  { name: 'Pakistan', code: 'PK', numeric: '586', flag: '🇵🇰' },
  { name: 'Peru', code: 'PE', numeric: '604', flag: '🇵🇪' },
  { name: 'Philippines', code: 'PH', numeric: '608', flag: '🇵🇭' },
  { name: 'Poland', code: 'PL', numeric: '616', flag: '🇵🇱' },
  { name: 'Portugal', code: 'PT', numeric: '620', flag: '🇵🇹' },
  { name: 'Qatar', code: 'QA', numeric: '634', flag: '🇶🇦' },
  { name: 'Romania', code: 'RO', numeric: '642', flag: '🇷🇴' },
  { name: 'Rwanda', code: 'RW', numeric: '646', flag: '🇷🇼' },
  { name: 'Saudi Arabia', code: 'SA', numeric: '682', flag: '🇸🇦' },
  { name: 'Senegal', code: 'SN', numeric: '686', flag: '🇸🇳' },
  { name: 'Singapore', code: 'SG', numeric: '702', flag: '🇸🇬' },
  { name: 'South Africa', code: 'ZA', numeric: '710', flag: '🇿🇦' },
  { name: 'South Korea', code: 'KR', numeric: '410', flag: '🇰🇷' },
  { name: 'Spain', code: 'ES', numeric: '724', flag: '🇪🇸' },
  { name: 'Sri Lanka', code: 'LK', numeric: '144', flag: '🇱🇰' },
  { name: 'Sweden', code: 'SE', numeric: '752', flag: '🇸🇪' },
  { name: 'Switzerland', code: 'CH', numeric: '756', flag: '🇨🇭' },
  { name: 'Taiwan', code: 'TW', numeric: '158', flag: '🇹🇼' },
  { name: 'Tanzania', code: 'TZ', numeric: '834', flag: '🇹🇿' },
  { name: 'Thailand', code: 'TH', numeric: '764', flag: '🇹🇭' },
  { name: 'Turkey', code: 'TR', numeric: '792', flag: '🇹🇷' },
  { name: 'Uganda', code: 'UG', numeric: '800', flag: '🇺🇬' },
  { name: 'Ukraine', code: 'UA', numeric: '804', flag: '🇺🇦' },
  { name: 'United Arab Emirates', code: 'AE', numeric: '784', flag: '🇦🇪' },
  { name: 'United Kingdom', code: 'GB', numeric: '826', flag: '🇬🇧' },
  { name: 'United States', code: 'US', numeric: '840', flag: '🇺🇸' },
  { name: 'Vietnam', code: 'VN', numeric: '704', flag: '🇻🇳' },
  { name: 'Zambia', code: 'ZM', numeric: '894', flag: '🇿🇲' },
  { name: 'Zimbabwe', code: 'ZW', numeric: '716', flag: '🇿🇼' },
];

export function findCountryByNameOrCode(input: string): CountryInfo | undefined {
  const normalized = input.trim().toLowerCase();
  return COUNTRIES.find(
    (c) =>
      c.name.toLowerCase() === normalized ||
      c.code.toLowerCase() === normalized ||
      c.numeric === normalized
  );
}
