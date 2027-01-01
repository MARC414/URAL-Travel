import React, { useCallback, useEffect, useRef, useState, useMemo, useId } from 'react';
import {
  Plane,
  Globe,
  Search,
  ArrowRightLeft,
  Calendar,
  Users,
  CheckCircle2,
  Clock,
  Luggage,
  ShieldCheck,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Info,
  Filter,
  ArrowUpDown,
  MapPin,
  RefreshCw,
  Utensils,
  AlertCircle,
  ArrowRight,
  Bell,
  Mic,
  MicOff,
  TrendingDown,
} from 'lucide-react';
import { AFFILIATE_LINKS, goCityPlacementUrl, resolvePartnerUrl } from './AffiliatePartners';

// SpeechRecognition API type declarations (browser API, not in lib.dom by default)
declare const SpeechRecognition: any;
declare const webkitSpeechRecognition: any;
import { buildFlightSearchCode, buildWhiteLabelUrl, preferredCurrencyForOrigin } from '../utils/flightSearch';

const MARKER_ID = '675992';

// Partner-search currency preferences do not require local exchange rates.

const currencySymbols: Record<string, string> = {
  BDT: '৳',
  USD: '$',
  EUR: '€',
  GBP: '£',
  SAR: '﷼',
  AED: 'د.إ',
};

const BANGLADESH_AIRPORT_CODES = new Set(['DAC', 'CGP', 'ZYL', 'CXB', 'RJH', 'SPD', 'JSR', 'BZL']);

const AIRPORTS_DIRECTORY = [
  // Bangladesh
  { code: 'DAC', city: 'Dhaka', name: 'Hazrat Shahjalal International Airport', country: 'Bangladesh', flag: '🇧🇩' },
  { code: 'CGP', city: 'Chattogram', name: 'Shah Amanat International Airport', country: 'Bangladesh', flag: '🇧🇩' },
  { code: 'ZYL', city: 'Sylhet', name: 'Osmani International Airport', country: 'Bangladesh', flag: '🇧🇩' },
  { code: 'CXB', city: "Cox's Bazar", name: "Cox's Bazar Airport", country: 'Bangladesh', flag: '🇧🇩' },
  // South & Southeast Asia
  { code: 'KTM', city: 'Kathmandu', name: 'Tribhuvan International Airport', country: 'Nepal', flag: '🇳🇵' },
  { code: 'ISB', city: 'Islamabad', name: 'Islamabad International Airport', country: 'Pakistan', flag: '🇵🇰' },
  { code: 'BKK', city: 'Bangkok', name: 'Suvarnabhumi International Airport', country: 'Thailand', flag: '🇹🇭' },
  { code: 'DMK', city: 'Bangkok (Don Mueang)', name: 'Don Mueang International Airport', country: 'Thailand', flag: '🇹🇭' },
  { code: 'HKT', city: 'Phuket', name: 'Phuket International Airport', country: 'Thailand', flag: '🇹🇭' },
  { code: 'CNX', city: 'Chiang Mai', name: 'Chiang Mai International Airport', country: 'Thailand', flag: '🇹🇭' },
  { code: 'KUL', city: 'Kuala Lumpur', name: 'Kuala Lumpur International Airport', country: 'Malaysia', flag: '🇲🇾' },
  { code: 'PEN', city: 'Penang', name: 'Penang International Airport', country: 'Malaysia', flag: '🇲🇾' },
  { code: 'LGK', city: 'Langkawi', name: 'Langkawi International Airport', country: 'Malaysia', flag: '🇲🇾' },
  { code: 'SIN', city: 'Singapore', name: 'Changi International Airport', country: 'Singapore', flag: '🇸🇬' },
  { code: 'MLE', city: 'Malé', name: 'Velana International Airport', country: 'Maldives', flag: '🇲🇻' },
  { code: 'CMB', city: 'Colombo', name: 'Bandaranaike International Airport', country: 'Sri Lanka', flag: '🇱🇰' },
  { code: 'CCU', city: 'Kolkata', name: 'Netaji Subhas Chandra Bose Intl', country: 'India', flag: '🇮🇳' },
  { code: 'DEL', city: 'New Delhi', name: 'Indira Gandhi International Airport', country: 'India', flag: '🇮🇳' },
  { code: 'BOM', city: 'Mumbai', name: 'Chhatrapati Shivaji Maharaj Intl', country: 'India', flag: '🇮🇳' },
  { code: 'MAA', city: 'Chennai', name: 'Chennai International Airport', country: 'India', flag: '🇮🇳' },
  { code: 'BLR', city: 'Bengaluru', name: 'Kempegowda International Airport', country: 'India', flag: '🇮🇳' },
  { code: 'CGK', city: 'Jakarta', name: 'Soekarno-Hatta International Airport', country: 'Indonesia', flag: '🇮🇩' },
  { code: 'DPS', city: 'Bali (Denpasar)', name: 'I Gusti Ngurah Rai International Airport', country: 'Indonesia', flag: '🇮🇩' },
  { code: 'HAN', city: 'Hanoi', name: 'Noi Bai International Airport', country: 'Vietnam', flag: '🇻🇳' },
  { code: 'SGN', city: 'Ho Chi Minh City', name: 'Tan Son Nhat International Airport', country: 'Vietnam', flag: '🇻🇳' },
  { code: 'MNL', city: 'Manila', name: 'Ninoy Aquino International Airport', country: 'Philippines', flag: '🇵🇭' },
  // Middle East & Umrah Hubs
  { code: 'JED', city: 'Jeddah (Makkah Gateway)', name: 'King Abdulaziz International Airport', country: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'MED', city: 'Madinah', name: 'Prince Mohammad Bin Abdulaziz Airport', country: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'RUH', city: 'Riyadh', name: 'King Khalid International Airport', country: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'DMM', city: 'Dammam', name: 'King Fahd International Airport', country: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'DXB', city: 'Dubai', name: 'Dubai International Airport', country: 'United Arab Emirates', flag: '🇦🇪' },
  { code: 'AUH', city: 'Abu Dhabi', name: 'Zayed International Airport', country: 'United Arab Emirates', flag: '🇦🇪' },
  { code: 'SHJ', city: 'Sharjah', name: 'Sharjah International Airport', country: 'United Arab Emirates', flag: '🇦🇪' },
  { code: 'DOH', city: 'Doha', name: 'Hamad International Airport', country: 'Qatar', flag: '🇶🇦' },
  { code: 'MCT', city: 'Muscat', name: 'Muscat International Airport', country: 'Oman', flag: '🇴🇲' },
  { code: 'KWI', city: 'Kuwait City', name: 'Kuwait International Airport', country: 'Kuwait', flag: '🇰🇼' },
  { code: 'BAH', city: 'Bahrain (Manama)', name: 'Bahrain International Airport', country: 'Bahrain', flag: '🇧🇭' },
  { code: 'CAI', city: 'Cairo', name: 'Cairo International Airport', country: 'Egypt', flag: '🇪🇬' },
  // Europe & UK
  { code: 'LHR', city: 'London (Heathrow)', name: 'Heathrow Airport', country: 'United Kingdom', flag: '🇬🇧' },
  { code: 'LGW', city: 'London (Gatwick)', name: 'Gatwick Airport', country: 'United Kingdom', flag: '🇬🇧' },
  { code: 'MAN', city: 'Manchester', name: 'Manchester Airport', country: 'United Kingdom', flag: '🇬🇧' },
  { code: 'IST', city: 'Istanbul', name: 'Istanbul Airport', country: 'Turkey', flag: '🇹🇷' },
  { code: 'SAW', city: 'Istanbul (Sabiha Gökçen)', name: 'Sabiha Gökçen International Airport', country: 'Turkey', flag: '🇹🇷' },
  { code: 'CDG', city: 'Paris', name: 'Charles de Gaulle Airport', country: 'France', flag: '🇫🇷' },
  { code: 'FCO', city: 'Rome', name: 'Leonardo da Vinci–Fiumicino Airport', country: 'Italy', flag: '🇮🇹' },
  { code: 'MXP', city: 'Milan', name: 'Milan Malpensa Airport', country: 'Italy', flag: '🇮🇹' },
  { code: 'FRA', city: 'Frankfurt', name: 'Frankfurt Airport', country: 'Germany', flag: '🇩🇪' },
  { code: 'MUC', city: 'Munich', name: 'Munich Airport', country: 'Germany', flag: '🇩🇪' },
  { code: 'AMS', city: 'Amsterdam', name: 'Amsterdam Airport Schiphol', country: 'Netherlands', flag: '🇳🇱' },
  { code: 'MAD', city: 'Madrid', name: 'Adolfo Suárez Madrid–Barajas Airport', country: 'Spain', flag: '🇪🇸' },
  { code: 'BCN', city: 'Barcelona', name: 'Josep Tarradellas Barcelona–El Prat', country: 'Spain', flag: '🇪🇸' },
  { code: 'ZRH', city: 'Zurich', name: 'Zurich Airport', country: 'Switzerland', flag: '🇨🇭' },
  { code: 'VIE', city: 'Vienna', name: 'Vienna International Airport', country: 'Austria', flag: '🇦🇹' },
  { code: 'ATH', city: 'Athens', name: 'Athens International Airport', country: 'Greece', flag: '🇬🇷' },
  { code: 'LIS', city: 'Lisbon', name: 'Humberto Delgado Airport', country: 'Portugal', flag: '🇵🇹' },
  { code: 'DUB', city: 'Dublin', name: 'Dublin Airport', country: 'Ireland', flag: '🇮🇪' },
  // USA & Canada
  { code: 'JFK', city: 'New York (JFK)', name: 'John F. Kennedy International Airport', country: 'United States', flag: '🇺🇸' },
  { code: 'EWR', city: 'New York / Newark (EWR)', name: 'Newark Liberty International Airport', country: 'United States', flag: '🇺🇸' },
  { code: 'LAX', city: 'Los Angeles', name: 'Los Angeles International Airport', country: 'United States', flag: '🇺🇸' },
  { code: 'SFO', city: 'San Francisco', name: 'San Francisco International Airport', country: 'United States', flag: '🇺🇸' },
  { code: 'ORD', city: 'Chicago', name: "O'Hare International Airport", country: 'United States', flag: '🇺🇸' },
  { code: 'IAD', city: 'Washington, D.C.', name: 'Washington Dulles International Airport', country: 'United States', flag: '🇺🇸' },
  { code: 'DFW', city: 'Dallas', name: 'Dallas/Fort Worth International Airport', country: 'United States', flag: '🇺🇸' },
  { code: 'MIA', city: 'Miami', name: 'Miami International Airport', country: 'United States', flag: '🇺🇸' },
  { code: 'BOS', city: 'Boston', name: 'Logan International Airport', country: 'United States', flag: '🇺🇸' },
  { code: 'YYZ', city: 'Toronto', name: 'Toronto Pearson International Airport', country: 'Canada', flag: '🇨🇦' },
  { code: 'YVR', city: 'Vancouver', name: 'Vancouver International Airport', country: 'Canada', flag: '🇨🇦' },
  { code: 'YUL', city: 'Montreal', name: 'Montréal–Trudeau International Airport', country: 'Canada', flag: '🇨🇦' },
  // East Asia & Oceania
  { code: 'CAN', city: 'Guangzhou', name: 'Baiyun International Airport', country: 'China', flag: '🇨🇳' },
  { code: 'KMG', city: 'Kunming', name: 'Changshui International Airport', country: 'China', flag: '🇨🇳' },
  { code: 'PVG', city: 'Shanghai', name: 'Shanghai Pudong International Airport', country: 'China', flag: '🇨🇳' },
  { code: 'PEK', city: 'Beijing', name: 'Beijing Capital International Airport', country: 'China', flag: '🇨🇳' },
  { code: 'HKG', city: 'Hong Kong', name: 'Hong Kong International Airport', country: 'Hong Kong', flag: '🇭🇰' },
  { code: 'NRT', city: 'Tokyo (Narita)', name: 'Narita International Airport', country: 'Japan', flag: '🇯🇵' },
  { code: 'HND', city: 'Tokyo (Haneda)', name: 'Tokyo Haneda Airport', country: 'Japan', flag: '🇯🇵' },
  { code: 'ICN', city: 'Seoul', name: 'Incheon International Airport', country: 'South Korea', flag: '🇰🇷' },
  { code: 'SYD', city: 'Sydney', name: 'Kingsford Smith Airport', country: 'Australia', flag: '🇦🇺' },
  { code: 'MEL', city: 'Melbourne', name: 'Melbourne Airport', country: 'Australia', flag: '🇦🇺' },
];

const HOME_SUGGESTED_AIRPORTS = ['LHR', 'MAN', 'DAC', 'KTM', 'JED', 'MED', 'DXB'].flatMap((code) => {
  const airport = AIRPORTS_DIRECTORY.find((entry) => entry.code === code);
  return airport ? [airport] : [];
});

const ROUTE_DATABASE = {
  KTM: {
    visaNote: 'Free 30-Day Visa on Arrival at Kathmandu Airport for Bangladeshi citizens (1st visit/year)',
    visaBadge: 'Free Visa on Arrival',
    bestWindow: 'Book 3–6 weeks ahead for lowest Himalayan fares',
    terminalTip: 'Depart from DAC Terminal 1/2 · Arrive KTM International Terminal (15 mins to Thamel)',
    flights: [
      {
        id: 'ktm-bg-371',
        airline: 'Biman Bangladesh Airlines',
        airlineCode: 'BG',
        flightNo: 'BG 371',
        returnFlightNo: 'BG 372',
        aircraft: 'Boeing 737-800',
        departTime: '10:35',
        arriveTime: '12:05',
        returnDepartTime: '13:05',
        returnArriveTime: '14:50',
        durationMinutes: 90,
        durationText: '1h 30m',
        stops: 0,
        stopText: 'Direct Flight',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: 'Date change with low fee',
        baseRoundtripBdt: 29800,
        badge: 'Best Overall Value',
        badgeType: 'emerald',
        reliability: '94% On-Time',
      },
      {
        id: 'ktm-h9-556',
        airline: 'Himalaya Airlines',
        airlineCode: 'H9',
        flightNo: 'H9 556',
        returnFlightNo: 'H9 555',
        aircraft: 'Airbus A320-214',
        departTime: '13:20',
        arriveTime: '14:50',
        returnDepartTime: '11:10',
        returnArriveTime: '12:50',
        durationMinutes: 90,
        durationText: '1h 30m',
        stops: 0,
        stopText: 'Direct Flight',
        cabinBag: '7 kg Cabin',
        checkedBag: '20 kg Checked',
        mealIncluded: true,
        refundable: 'Standard economy rules',
        baseRoundtripBdt: 31200,
        badge: 'Popular Direct',
        badgeType: 'blue',
        reliability: '91% On-Time',
      },
      {
        id: 'ktm-6e-118',
        airline: 'IndiGo',
        airlineCode: '6E',
        flightNo: '6E 1182',
        returnFlightNo: '6E 1185',
        aircraft: 'Airbus A320neo',
        departTime: '08:10',
        arriveTime: '14:25',
        returnDepartTime: '15:30',
        returnArriveTime: '21:15',
        durationMinutes: 375,
        durationText: '6h 15m',
        stops: 1,
        stopText: '1 Stop via Kolkata (CCU)',
        cabinBag: '7 kg Cabin',
        checkedBag: '20 kg Checked',
        mealIncluded: false,
        refundable: 'Promo saver fare',
        baseRoundtripBdt: 27400,
        badge: 'Lowest Price',
        badgeType: 'amber',
        reliability: '95% On-Time',
      },
      {
        id: 'ktm-bs-211',
        airline: 'US-Bangla Airlines',
        airlineCode: 'BS',
        flightNo: 'BS 211',
        returnFlightNo: 'BS 212',
        aircraft: 'Boeing 737-800',
        departTime: '15:45',
        arriveTime: '17:15',
        returnDepartTime: '18:10',
        returnArriveTime: '19:55',
        durationMinutes: 90,
        durationText: '1h 30m',
        stops: 0,
        stopText: 'Direct Flight',
        cabinBag: '7 kg Cabin',
        checkedBag: '20 kg Checked',
        mealIncluded: true,
        refundable: 'Flexible reschedule',
        baseRoundtripBdt: 32900,
        badge: 'Afternoon Direct',
        badgeType: 'slate',
        reliability: '92% On-Time',
      },
    ],
  },
  BKK: {
    visaNote: 'Thailand e-Visa required before travel (typically approved in 5–10 working days)',
    visaBadge: 'Thailand e-Visa Required',
    bestWindow: 'Book 30–45 days ahead; Tuesday & Wednesday departures save ~BDT 4,500',
    terminalTip: 'BKK flights land at Suvarnabhumi · SL 225 lands at Don Mueang (DMK)',
    flights: [
      {
        id: 'bkk-sl-225',
        airline: 'Thai Lion Air',
        airlineCode: 'SL',
        flightNo: 'SL 225',
        returnFlightNo: 'SL 224',
        aircraft: 'Boeing 737-800',
        departTime: '02:15',
        arriveTime: '05:45',
        returnDepartTime: '23:35',
        returnArriveTime: '01:15',
        durationMinutes: 150,
        durationText: '2h 30m',
        stops: 0,
        stopText: 'Direct (Don Mueang DMK)',
        cabinBag: '7 kg Cabin',
        checkedBag: '20 kg Checked',
        mealIncluded: false,
        refundable: 'Low-cost saver fare',
        baseRoundtripBdt: 31800,
        badge: 'Cheapest Direct',
        badgeType: 'amber',
        reliability: '89% On-Time',
      },
      {
        id: 'bkk-bg-388',
        airline: 'Biman Bangladesh Airlines',
        airlineCode: 'BG',
        flightNo: 'BG 388',
        returnFlightNo: 'BG 389',
        aircraft: 'Boeing 737-800',
        departTime: '11:30',
        arriveTime: '15:00',
        returnDepartTime: '16:15',
        returnArriveTime: '17:50',
        durationMinutes: 150,
        durationText: '2h 30m',
        stops: 0,
        stopText: 'Direct Flight (BKK)',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: 'Date change available',
        baseRoundtripBdt: 35600,
        badge: 'Best Value + 30kg Bag',
        badgeType: 'emerald',
        reliability: '93% On-Time',
      },
      {
        id: 'bkk-bs-217',
        airline: 'US-Bangla Airlines',
        airlineCode: 'BS',
        flightNo: 'BS 217',
        returnFlightNo: 'BS 218',
        aircraft: 'Boeing 737-800',
        departTime: '10:10',
        arriveTime: '13:40',
        returnDepartTime: '14:40',
        returnArriveTime: '16:15',
        durationMinutes: 150,
        durationText: '2h 30m',
        stops: 0,
        stopText: 'Direct Flight (BKK)',
        cabinBag: '7 kg Cabin',
        checkedBag: '20 kg Checked',
        mealIncluded: true,
        refundable: 'Standard economy rules',
        baseRoundtripBdt: 34400,
        badge: 'Morning Direct',
        badgeType: 'blue',
        reliability: '91% On-Time',
      },
      {
        id: 'bkk-tg-322',
        airline: 'Thai Airways',
        airlineCode: 'TG',
        flightNo: 'TG 322',
        returnFlightNo: 'TG 321',
        aircraft: 'Airbus A350-900',
        departTime: '13:35',
        arriveTime: '17:05',
        returnDepartTime: '10:55',
        returnArriveTime: '12:30',
        durationMinutes: 150,
        durationText: '2h 30m',
        stops: 0,
        stopText: 'Direct Flight (BKK)',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: 'Full-Service Flexible',
        baseRoundtripBdt: 42800,
        badge: 'Premium Full-Service',
        badgeType: 'slate',
        reliability: '97% On-Time',
      },
    ],
  },
  KUL: {
    visaNote: 'Malaysia Digital e-Visa required online before the flight. malaysiavisa.imi.gov.my publishes 2–7 working days, excluding weekends and holidays; apply at least 14 days ahead (checked 6 Nov 2026)',
    visaBadge: 'Online Malaysia e-Visa',
    bestWindow: 'Book 4–8 weeks ahead; KLIA1 & KLIA2 have 5 daily direct flights from Dhaka',
    terminalTip: 'AirAsia lands at KLIA2 · Malaysia Airlines, Biman & Batik land at KLIA Terminal 1',
    flights: [
      {
        id: 'kul-ak-71',
        airline: 'AirAsia',
        airlineCode: 'AK',
        flightNo: 'AK 71',
        returnFlightNo: 'AK 70',
        aircraft: 'Airbus A320neo',
        departTime: '00:25',
        arriveTime: '06:15',
        returnDepartTime: '21:50',
        returnArriveTime: '23:45',
        durationMinutes: 230,
        durationText: '3h 50m',
        stops: 0,
        stopText: 'Direct Flight (KLIA2)',
        cabinBag: '7 kg Cabin',
        checkedBag: '20 kg Checked',
        mealIncluded: false,
        refundable: 'Value pack included',
        baseRoundtripBdt: 36200,
        badge: 'Lowest Direct Fare',
        badgeType: 'amber',
        reliability: '93% On-Time',
      },
      {
        id: 'kul-od-163',
        airline: 'Batik Air Malaysia',
        airlineCode: 'OD',
        flightNo: 'OD 163',
        returnFlightNo: 'OD 162',
        aircraft: 'Boeing 737 MAX 8',
        departTime: '22:15',
        arriveTime: '04:10',
        returnDepartTime: '19:15',
        returnArriveTime: '21:15',
        durationMinutes: 235,
        durationText: '3h 55m',
        stops: 0,
        stopText: 'Direct Flight (KLIA1)',
        cabinBag: '7 kg Cabin',
        checkedBag: '20 kg Checked',
        mealIncluded: true,
        refundable: 'Date change permitted',
        baseRoundtripBdt: 37900,
        badge: 'Best Value Direct',
        badgeType: 'emerald',
        reliability: '91% On-Time',
      },
      {
        id: 'kul-bg-386',
        airline: 'Biman Bangladesh Airlines',
        airlineCode: 'BG',
        flightNo: 'BG 386',
        returnFlightNo: 'BG 387',
        aircraft: 'Boeing 787-8 Dreamliner',
        departTime: '19:15',
        arriveTime: '01:10',
        returnDepartTime: '02:30',
        returnArriveTime: '04:25',
        durationMinutes: 235,
        durationText: '3h 55m',
        stops: 0,
        stopText: 'Direct Dreamliner',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: 'Flexible economy',
        baseRoundtripBdt: 40800,
        badge: '30kg Baggage + Widebody',
        badgeType: 'blue',
        reliability: '92% On-Time',
      },
      {
        id: 'kul-mh-197',
        airline: 'Malaysia Airlines',
        airlineCode: 'MH',
        flightNo: 'MH 197',
        returnFlightNo: 'MH 196',
        aircraft: 'Airbus A330-300',
        departTime: '12:15',
        arriveTime: '18:05',
        returnDepartTime: '09:25',
        returnArriveTime: '11:15',
        durationMinutes: 230,
        durationText: '3h 50m',
        stops: 0,
        stopText: 'Direct Flight (KLIA1)',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: 'Full-Service Carrier',
        baseRoundtripBdt: 45200,
        badge: 'Top Daytime Flight',
        badgeType: 'slate',
        reliability: '96% On-Time',
      },
    ],
  },
  DXB: {
    visaNote: 'UAE Tourist e-Visa required prior to travel (3–5 working days via airline or agency)',
    visaBadge: 'UAE e-Visa Required',
    bestWindow: 'Book 6–8 weeks ahead; direct flights take 4h 45m from Dhaka to Dubai DXB',
    terminalTip: 'Emirates arrives at DXB Terminal 3 · flydubai & Biman arrive at Terminal 1/2',
    flights: [
      {
        id: 'dxb-fz-524',
        airline: 'flydubai',
        airlineCode: 'FZ',
        flightNo: 'FZ 524',
        returnFlightNo: 'FZ 523',
        aircraft: 'Boeing 737 MAX 8',
        departTime: '21:40',
        arriveTime: '01:05',
        returnDepartTime: '13:15',
        returnArriveTime: '20:10',
        durationMinutes: 285,
        durationText: '4h 45m',
        stops: 0,
        stopText: 'Direct Flight (DXB)',
        cabinBag: '7 kg Cabin',
        checkedBag: '20 kg Checked',
        mealIncluded: true,
        refundable: 'Value economy fare',
        baseRoundtripBdt: 56900,
        badge: 'Cheapest Direct',
        badgeType: 'amber',
        reliability: '92% On-Time',
      },
      {
        id: 'dxb-bg-347',
        airline: 'Biman Bangladesh Airlines',
        airlineCode: 'BG',
        flightNo: 'BG 347',
        returnFlightNo: 'BG 348',
        aircraft: 'Boeing 787-9 Dreamliner',
        departTime: '18:15',
        arriveTime: '21:35',
        returnDepartTime: '23:15',
        returnArriveTime: '06:05',
        durationMinutes: 280,
        durationText: '4h 40m',
        stops: 0,
        stopText: 'Direct Dreamliner',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: 'Date change available',
        baseRoundtripBdt: 59800,
        badge: 'Best Overall Value',
        badgeType: 'emerald',
        reliability: '91% On-Time',
      },
      {
        id: 'dxb-bs-341',
        airline: 'US-Bangla Airlines',
        airlineCode: 'BS',
        flightNo: 'BS 341',
        returnFlightNo: 'BS 342',
        aircraft: 'Airbus A330-300',
        departTime: '19:30',
        arriveTime: '22:55',
        returnDepartTime: '00:25',
        returnArriveTime: '07:15',
        durationMinutes: 285,
        durationText: '4h 45m',
        stops: 0,
        stopText: 'Direct Widebody',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: 'Standard economy rules',
        baseRoundtripBdt: 58400,
        badge: 'Popular Evening Slot',
        badgeType: 'blue',
        reliability: '90% On-Time',
      },
      {
        id: 'dxb-ek-585',
        airline: 'Emirates',
        airlineCode: 'EK',
        flightNo: 'EK 585',
        returnFlightNo: 'EK 584',
        aircraft: 'Boeing 777-300ER',
        departTime: '01:40',
        arriveTime: '04:55',
        returnDepartTime: '16:45',
        returnArriveTime: '23:30',
        durationMinutes: 275,
        durationText: '4h 35m',
        stops: 0,
        stopText: 'Direct Terminal 3',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: 'World-Class Full Service',
        baseRoundtripBdt: 73500,
        badge: '5-Star Flag Carrier',
        badgeType: 'slate',
        reliability: '98% On-Time',
      },
    ],
  },
  SIN: {
    visaNote: 'Singapore e-Visa via an Authorised Visa Agent in Dhaka or a local contact (ICA: 3 working days; Dhaka: at least 5)',
    visaBadge: 'Singapore e-Visa',
    bestWindow: 'Book 35–60 days before travel for best Changi Airport rates',
    terminalTip: 'All direct flights land at Singapore Changi Airport (MRT straight to city)',
    flights: [
      {
        id: 'sin-bs-307',
        airline: 'US-Bangla Airlines',
        airlineCode: 'BS',
        flightNo: 'BS 307',
        returnFlightNo: 'BS 308',
        aircraft: 'Boeing 737-800',
        departTime: '22:50',
        arriveTime: '05:00',
        returnDepartTime: '06:10',
        returnArriveTime: '08:20',
        durationMinutes: 250,
        durationText: '4h 10m',
        stops: 0,
        stopText: 'Direct Flight',
        cabinBag: '7 kg Cabin',
        checkedBag: '20 kg Checked',
        mealIncluded: true,
        refundable: 'Standard economy',
        baseRoundtripBdt: 41200,
        badge: 'Cheapest Direct',
        badgeType: 'amber',
        reliability: '91% On-Time',
      },
      {
        id: 'sin-bg-584',
        airline: 'Biman Bangladesh Airlines',
        airlineCode: 'BG',
        flightNo: 'BG 584',
        returnFlightNo: 'BG 585',
        aircraft: 'Boeing 787-8 Dreamliner',
        departTime: '08:30',
        arriveTime: '14:40',
        returnDepartTime: '15:55',
        returnArriveTime: '18:05',
        durationMinutes: 250,
        durationText: '4h 10m',
        stops: 0,
        stopText: 'Direct Dreamliner',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: 'Flexible date change',
        baseRoundtripBdt: 44600,
        badge: 'Best Morning Direct',
        badgeType: 'emerald',
        reliability: '94% On-Time',
      },
      {
        id: 'sin-sq-447',
        airline: 'Singapore Airlines',
        airlineCode: 'SQ',
        flightNo: 'SQ 447',
        returnFlightNo: 'SQ 446',
        aircraft: 'Airbus A350-900',
        departTime: '23:55',
        arriveTime: '06:05',
        returnDepartTime: '20:35',
        returnArriveTime: '22:40',
        durationMinutes: 250,
        durationText: '4h 10m',
        stops: 0,
        stopText: 'Direct Changi T3',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: '5-Star Full Service',
        baseRoundtripBdt: 56800,
        badge: '5-Star Flag Carrier',
        badgeType: 'slate',
        reliability: '99% On-Time',
      },
    ],
  },
  MLE: {
    visaNote: 'Free 30-Day Maldives Tourist Visa on Arrival (requires IMUGA online form within 96h of flight)',
    visaBadge: 'Free Visa on Arrival',
    bestWindow: 'Book 4–6 weeks ahead; US-Bangla flies direct to Malé',
    terminalTip: 'Lands at Velana International Airport (MLE) with direct speedboat access to Maafushi & Hulhumalé',
    flights: [
      {
        id: 'mle-bs-337',
        airline: 'US-Bangla Airlines',
        airlineCode: 'BS',
        flightNo: 'BS 337',
        returnFlightNo: 'BS 338',
        aircraft: 'Boeing 737-800',
        departTime: '09:10',
        arriveTime: '12:35',
        returnDepartTime: '13:35',
        returnArriveTime: '18:45',
        durationMinutes: 265,
        durationText: '4h 25m',
        stops: 0,
        stopText: 'Direct Flight',
        cabinBag: '7 kg Cabin',
        checkedBag: '20 kg Checked',
        mealIncluded: true,
        refundable: 'Date change available',
        baseRoundtripBdt: 52500,
        badge: 'Only Non-Stop Direct',
        badgeType: 'emerald',
        reliability: '93% On-Time',
      },
      {
        id: 'mle-ul-190',
        airline: 'SriLankan Airlines',
        airlineCode: 'UL',
        flightNo: 'UL 190',
        returnFlightNo: 'UL 189',
        aircraft: 'Airbus A320 / A330',
        departTime: '13:05',
        arriveTime: '19:40',
        returnDepartTime: '07:20',
        returnArriveTime: '12:05',
        durationMinutes: 455,
        durationText: '7h 35m',
        stops: 1,
        stopText: '1 Short Stop via Colombo (CMB)',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: 'Full-Service Carrier',
        baseRoundtripBdt: 47900,
        badge: 'Lowest Fare + 30kg Bag',
        badgeType: 'amber',
        reliability: '92% On-Time',
      },
    ],
  },
  CAN: {
    visaNote: 'China Tourist (L) or Business (M) Visa required via Chinese Visa Application Center in Dhaka',
    visaBadge: 'China Visa Required',
    bestWindow: 'Book 30–50 days ahead, especially around Canton Fair months (April & October)',
    terminalTip: 'Direct flights land at Guangzhou Baiyun International Airport (CAN) Terminal 2',
    flights: [
      {
        id: 'can-bs-325',
        airline: 'US-Bangla Airlines',
        airlineCode: 'BS',
        flightNo: 'BS 325',
        returnFlightNo: 'BS 326',
        aircraft: 'Boeing 737-800',
        departTime: '22:10',
        arriveTime: '03:50',
        returnDepartTime: '05:00',
        returnArriveTime: '06:55',
        durationMinutes: 220,
        durationText: '3h 40m',
        stops: 0,
        stopText: 'Direct Flight',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked',
        mealIncluded: true,
        refundable: 'Business friendly rules',
        baseRoundtripBdt: 46500,
        badge: 'Best Value Direct',
        badgeType: 'emerald',
        reliability: '92% On-Time',
      },
      {
        id: 'can-cz-392',
        airline: 'China Southern Airlines',
        airlineCode: 'CZ',
        flightNo: 'CZ 392',
        returnFlightNo: 'CZ 391',
        aircraft: 'Airbus A330-300',
        departTime: '23:30',
        arriveTime: '05:15',
        returnDepartTime: '19:40',
        returnArriveTime: '21:50',
        durationMinutes: 225,
        durationText: '3h 45m',
        stops: 0,
        stopText: 'Direct Widebody (CAN T2)',
        cabinBag: '7 kg Cabin',
        checkedBag: '46 kg (2x23kg) Checked',
        mealIncluded: true,
        refundable: 'Full-Service Carrier',
        baseRoundtripBdt: 52900,
        badge: '46kg Baggage Allowance',
        badgeType: 'blue',
        reliability: '96% On-Time',
      },
    ],
  },
  JED: {
    visaNote: 'Saudi Umrah e-Visa or 96-Hour Stopover Visa required; includes 5L Zamzam water allowance on return',
    visaBadge: 'Umrah / Saudi e-Visa',
    bestWindow: 'Book 4–8 weeks ahead; Open-Jaw (Land JED, Return MED) saves Haramain transfer time',
    terminalTip: 'Saudia & Biman land at Jeddah Terminal 1 / Hajj Terminal · 45 mins to Makkah Haram',
    flights: [
      {
        id: 'jed-sv-803',
        airline: 'Saudia (Saudi Arabian Airlines)',
        airlineCode: 'SV',
        flightNo: 'SV 803',
        returnFlightNo: 'SV 802',
        aircraft: 'Boeing 777-300ER',
        departTime: '18:55',
        arriveTime: '23:15',
        returnDepartTime: '01:45',
        returnArriveTime: '11:30',
        durationMinutes: 440,
        durationText: '7h 20m',
        stops: 0,
        stopText: 'Direct Flight (JED T1)',
        cabinBag: '7 kg Cabin',
        checkedBag: '46 kg (2x23kg) + 5L Zamzam',
        mealIncluded: true,
        refundable: 'Umrah flexible rules',
        baseRoundtripBdt: 86500,
        badge: 'Top Direct Umrah Carrier',
        badgeType: 'emerald',
        reliability: '96% On-Time',
      },
      {
        id: 'jed-bg-335',
        airline: 'Biman Bangladesh Airlines',
        airlineCode: 'BG',
        flightNo: 'BG 335',
        returnFlightNo: 'BG 336',
        aircraft: 'Boeing 787-9 Dreamliner',
        departTime: '17:30',
        arriveTime: '21:45',
        returnDepartTime: '23:45',
        returnArriveTime: '09:35',
        durationMinutes: 435,
        durationText: '7h 15m',
        stops: 0,
        stopText: 'Direct Dreamliner',
        cabinBag: '7 kg Cabin',
        checkedBag: '40 kg Checked + 5L Zamzam',
        mealIncluded: true,
        refundable: 'Date change permitted',
        baseRoundtripBdt: 83900,
        badge: 'Best Direct Value',
        badgeType: 'blue',
        reliability: '92% On-Time',
      },
      {
        id: 'jed-ov-498',
        airline: 'SalamAir / Gulf Transit',
        airlineCode: 'OV',
        flightNo: 'OV 498',
        returnFlightNo: 'OV 497',
        aircraft: 'Airbus A321neo',
        departTime: '09:20',
        arriveTime: '16:40',
        returnDepartTime: '18:10',
        returnArriveTime: '05:30',
        durationMinutes: 560,
        durationText: '9h 20m',
        stops: 1,
        stopText: '1 Short Stop via Muscat (MCT)',
        cabinBag: '7 kg Cabin',
        checkedBag: '30 kg Checked + 5L Zamzam',
        mealIncluded: false,
        refundable: 'Budget Umrah Saver',
        baseRoundtripBdt: 68500,
        badge: 'Lowest Umrah Fare',
        badgeType: 'amber',
        reliability: '91% On-Time',
      },
    ],
  },
  MED: {
    visaNote: 'Saudi Umrah e-Visa required; landing directly in Madinah avoids long bus rides after arrival',
    visaBadge: 'Direct Madinah Entry',
    bestWindow: 'Book 4–8 weeks ahead; combine with Haramain High-Speed Train to Makkah',
    terminalTip: 'Lands at Prince Mohammad Bin Abdulaziz Airport (MED) · 20 mins to Masjid an-Nabawi',
    flights: [
      {
        id: 'med-sv-809',
        airline: 'Saudia (Saudi Arabian Airlines)',
        airlineCode: 'SV',
        flightNo: 'SV 809',
        returnFlightNo: 'SV 808',
        aircraft: 'Boeing 777-300ER',
        departTime: '12:15',
        arriveTime: '16:25',
        returnDepartTime: '22:15',
        returnArriveTime: '08:05',
        durationMinutes: 430,
        durationText: '7h 10m',
        stops: 0,
        stopText: 'Direct Flight (MED)',
        cabinBag: '7 kg Cabin',
        checkedBag: '46 kg (2x23kg) + 5L Zamzam',
        mealIncluded: true,
        refundable: 'Full-Service Umrah',
        baseRoundtripBdt: 89200,
        badge: 'Direct to Madinah',
        badgeType: 'emerald',
        reliability: '96% On-Time',
      },
      {
        id: 'med-bg-337',
        airline: 'Biman Bangladesh Airlines',
        airlineCode: 'BG',
        flightNo: 'BG 337',
        returnFlightNo: 'BG 338',
        aircraft: 'Boeing 787-8 Dreamliner',
        departTime: '14:10',
        arriveTime: '18:25',
        returnDepartTime: '20:15',
        returnArriveTime: '06:00',
        durationMinutes: 435,
        durationText: '7h 15m',
        stops: 0,
        stopText: 'Direct Dreamliner',
        cabinBag: '7 kg Cabin',
        checkedBag: '40 kg Checked + 5L Zamzam',
        mealIncluded: true,
        refundable: 'Flexible economy',
        baseRoundtripBdt: 86800,
        badge: 'Popular Family Choice',
        badgeType: 'blue',
        reliability: '92% On-Time',
      },
    ],
  },
};

function getFutureDateIso(daysAhead) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function formatReadableDate(isoDate) {
  if (!isoDate) return '';
  try {
    const [y, m, d] = isoDate.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return isoDate;
  }
}

function generateDynamicRouteData(originInfo, destInfo) {
  const origCode = (originInfo?.code || 'DAC').toUpperCase();
  const destCode = (destInfo?.code || 'KTM').toUpperCase();
  const origCity = originInfo?.city || origCode;
  const destCity = destInfo?.city || destCode;
  const destCountry = destInfo?.country || 'International';

  return {
    isGlobalLiveOnly: true,
    visaNote: `Check ${destCountry} entry, visa and passport-validity rules for your nationality before flying`,
    visaBadge: `${destCountry} Global Route`,
    bestWindow: `Compare live airlines, 1-stop connections, and multi-city fares for ${origCity} (${origCode}) → ${destCity} (${destCode})`,
    terminalTip: 'Check current schedules, terminals and fares in the provider results',
    flights: [] as any[],
  };
}

const TYPO_AND_ALIAS_MAP = {
  JEDAH: 'JED',
  JEDDA: 'JED',
  JEDDAH: 'JED',
  MAKKAH: 'JED',
  MECCA: 'JED',
  UMRAH: 'JED',
  MEDINA: 'MED',
  MADINA: 'MED',
  MADINAH: 'MED',
  KATMANDU: 'KTM',
  KATHMANDU: 'KTM',
  NEPAL: 'KTM',
  DACCA: 'DAC',
  DHAKA: 'DAC',
  CALCUTTA: 'CCU',
  KOLKATA: 'CCU',
  MALDIVES: 'MLE',
  MALE: 'MLE',
  MAAFUSHI: 'MLE',
  DUBAI: 'DXB',
  UAE: 'DXB',
  BANKOK: 'BKK',
  BANGKOK: 'BKK',
  THAILAND: 'BKK',
  MALAYSIA: 'KUL',
  KUALALUMPUR: 'KUL',
  SINGAPOR: 'SIN',
  SINGAPORE: 'SIN',
  LONDON: 'LHR',
  UK: 'LHR',
  BRITAIN: 'LHR',
  NEWYORK: 'JFK',
  USA: 'JFK',
  ISTANBUL: 'IST',
  TURKEY: 'IST',
  TURKIYE: 'IST',
  TORONTO: 'YYZ',
  CANADA: 'YYZ',
  SYDNEY: 'SYD',
  AUSTRALIA: 'SYD',
  PARIS: 'CDG',
  FRANCE: 'CDG',
  ROME: 'FCO',
  ITALY: 'FCO',
  DOHA: 'DOH',
  QATAR: 'DOH',
  RIYADH: 'RUH',
  SAUDI: 'JED',
};

function isWithinOneEdit(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  const lenA = a.length;
  const lenB = b.length;
  if (Math.abs(lenA - lenB) > 1 || lenA < 4 || lenB < 4) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < lenA && j < lenB) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (lenA > lenB) i++;
      else if (lenB > lenA) j++;
      else {
        i++;
        j++;
      }
    }
  }
  if (i < lenA || j < lenB) edits++;
  return edits <= 1;
}

type AirportSelection = { code: string; city: string; name: string; country: string; flag: string };

function findAirportInfo(codeOrQuery: string | null | undefined): AirportSelection | null {
  if (!codeOrQuery || !codeOrQuery.trim()) return null;
  const q = codeOrQuery.trim().toUpperCase();
  const compactQ = q.replace(/[^A-Z]/g, '');

  if (TYPO_AND_ALIAS_MAP[compactQ]) {
    const mappedCode = TYPO_AND_ALIAS_MAP[compactQ];
    const aliasMatch = AIRPORTS_DIRECTORY.find((a) => a.code === mappedCode);
    if (aliasMatch) return aliasMatch;
  }

  const exactCode = AIRPORTS_DIRECTORY.find((a) => a.code === q);
  if (exactCode) return exactCode;

  const partial = AIRPORTS_DIRECTORY.find(
    (a) =>
      a.city.toUpperCase().includes(q) ||
      a.country.toUpperCase().includes(q) ||
      a.name.toUpperCase().includes(q)
  );
  if (partial) return partial;

  const fuzzy = AIRPORTS_DIRECTORY.find((a) => {
    const cityWords = a.city.toUpperCase().split(/[^A-Z]+/);
    const countryWords = a.country.toUpperCase().split(/[^A-Z]+/);
    return (
      cityWords.some((w) => isWithinOneEdit(compactQ, w)) ||
      countryWords.some((w) => isWithinOneEdit(compactQ, w))
    );
  });
  if (fuzzy) return fuzzy;

  return null;
}

/** Keep the active option inside the popup without moving the page. */
function keepAirportOptionVisible(option: HTMLButtonElement | null) {
  const list = option?.parentElement;
  if (!option || !list) return;
  const top = option.offsetTop;
  const bottom = top + option.offsetHeight;
  if (top < list.scrollTop) list.scrollTop = top;
  else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
}

export default function TravelpayoutsWidget({
  defaultOrigin,
  defaultDestination,
  showQuickRoutes = true,
  showInlineResults = false,
  compactSubmit = false,
  internationalAirportSuggestions = false,
  lang = 'en',
  onOpenPriceAlert,
}: {
  /** Omit for the legacy Dhaka default; `null` starts the form unselected. */
  defaultOrigin?: string | null;
  /** Omit for the legacy Kathmandu default; `null` starts the form unselected. */
  defaultDestination?: string | null;
  showQuickRoutes?: boolean;
  showInlineResults?: boolean;
  /** When true, the submit button shows only "Search Flights" (no arrow, no route/currency summary). Used on the homepage. */
  compactSubmit?: boolean;
  /** Use the international homepage shortlist instead of the legacy empty-field defaults. */
  internationalAirportSuggestions?: boolean;
  lang?: 'en' | 'bn';
  onOpenPriceAlert?: (dest?: string) => void;
}) {
  const isBn = lang === 'bn';
  // Omitted props keep the legacy Dhaka/Kathmandu defaults; an explicit null
  // (or blank string) selects nothing so a form can start unselected.
  const resolvedDefaultOrigin = defaultOrigin === undefined ? 'DAC' : defaultOrigin;
  const resolvedDefaultDestination = defaultDestination === undefined ? 'KTM' : defaultDestination;
  const instanceId = useId();
  const originInputId = `${instanceId}-origin-input`;
  const destInputId = `ural-global-dest-input`;
  const departDateId = `${instanceId}-depart-date`;
  const returnDateId = `${instanceId}-return-date`;

  const [originInfo, setOriginInfo] = useState<AirportSelection | null>(() => findAirportInfo(resolvedDefaultOrigin));
  const [destInfo, setDestInfo] = useState<AirportSelection | null>(() => findAirportInfo(resolvedDefaultDestination));

  const [originQuery, setOriginQuery] = useState('');
  const [destQuery, setDestQuery] = useState('');
  const [globalQuickQuery, setGlobalQuickQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<'origin' | 'dest' | 'global' | null>(null);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const highlightedAirport = useRef<HTMLButtonElement | null>(null);
  const registerHighlightedAirport = useCallback((option: HTMLButtonElement | null) => {
    highlightedAirport.current = option;
    keepAirportOptionVisible(option);
  }, []);
  const [swapRotation, setSwapRotation] = useState(0);
  const [listeningField, setListeningField] = useState(null); // 'origin' | 'dest' | null
  const [voiceFeedback, setVoiceFeedback] = useState<{ type: 'listening' | 'success' | 'error'; text: string } | null>(null);
  const recognitionRef = useRef<any>(null);
  const [originRemoteSuggestions, setOriginRemoteSuggestions] = useState<{ code: string; city: string; name: string; country: string; flag: string }[]>([]);
  const [destRemoteSuggestions, setDestRemoteSuggestions] = useState<{ code: string; city: string; name: string; country: string; flag: string }[]>([]);
  const [globalRemoteSuggestions, setGlobalRemoteSuggestions] = useState<{ code: string; city: string; name: string; country: string; flag: string }[]>([]);

  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');
  const [cabinClass, setCabinClass] = useState<'economy' | 'business'>('economy');
  const [passengers, setPassengers] = useState(1);
  const [currency, setCurrency] = useState<"BDT" | "USD" | "EUR" | "GBP" | "SAR" | "AED">(() =>
    preferredCurrencyForOrigin(resolvedDefaultOrigin || '')
  );
  // Once the visitor picks a currency, the route must stop overriding it.
  const currencyChosenRef = useRef(false);

  const [departDate, setDepartDate] = useState(() => getFutureDateIso(14));
  const [returnDate, setReturnDate] = useState(() => getFutureDateIso(21));

  const [isSearching, setIsSearching] = useState(false);
  const [searchCount, setSearchCount] = useState(0);
  const [lastSearchedAt, setLastSearchedAt] = useState('Ready');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'direct' | 'baggage30'
  const [sortBy, setSortBy] = useState('cheapest'); // 'cheapest' | 'fastest' | 'earliest'
  const [expandedFlightId, setExpandedFlightId] = useState<string | null>(null);
  const [selectedBookingFlight, setSelectedBookingFlight] = useState<any>(null);

  // Committed query state that updates when user clicks "Search Flights" or picks a Quick Route
  interface CommittedQuery {
    origin: AirportSelection;
    destination: AirportSelection;
    departDate: string;
    returnDate: string;
    tripType: 'roundtrip' | 'oneway';
    cabinClass: 'economy' | 'business';
    passengers: number;
  }

  const [committedQuery, setCommittedQuery] = useState<CommittedQuery | null>(() => {
    const origin = findAirportInfo(resolvedDefaultOrigin);
    const destination = findAirportInfo(resolvedDefaultDestination);
    if (!origin || !destination) return null;
    return {
      origin,
      destination,
      departDate: getFutureDateIso(14),
      returnDate: getFutureDateIso(21),
      tripType: 'roundtrip',
      cabinClass: 'economy',
      passengers: 1,
    };
  });

  const resultsContainerRef = useRef<HTMLDivElement | null>(null);
  const formWrapperRef = useRef<HTMLDivElement | null>(null);

  // Sync if parent prop changes (e.g. navigating between Nepal, Thailand, Malaysia, Dubai flight pages or Home Global Search)
  useEffect(() => {
    const nextOrigin = findAirportInfo(resolvedDefaultOrigin);
    const nextDest = findAirportInfo(resolvedDefaultDestination);
    setOriginInfo(nextOrigin);
    setDestInfo(nextDest);
    setCommittedQuery((prev) => {
      if (!nextOrigin || !nextDest) return null;
      return {
        origin: nextOrigin,
        destination: nextDest,
        departDate: prev?.departDate ?? getFutureDateIso(14),
        returnDate: prev?.returnDate ?? getFutureDateIso(21),
        tripType: prev?.tripType ?? 'roundtrip',
        cabinClass: prev?.cabinClass ?? 'economy',
        passengers: prev?.passengers ?? 1,
      };
    });
    setExpandedFlightId(null);
    setSelectedBookingFlight(null);
  }, [resolvedDefaultOrigin, resolvedDefaultDestination]);

  // Currency follows the departure country until the visitor picks one explicitly:
  // Dhaka keeps BDT, any other origin starts from the Page's USD default.
  useEffect(() => {
    if (currencyChosenRef.current) return;
    setCurrency(preferredCurrencyForOrigin(originInfo?.code || ''));
  }, [originInfo?.code]);

  // Close autocomplete dropdown on outside click & clean up speech recognition on unmount
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (formWrapperRef.current && (recognitionRef.current as any)?.contains?.(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const resolveSpokenPlace = async (spokenText) => {
    const cleaned = (spokenText || '').replace(/[.,!?]/g, '').trim();
    if (!cleaned) return null;
    const localMatch = findAirportInfo(cleaned);
    const isKnownDirectoryMatch =
      localMatch !== null && AIRPORTS_DIRECTORY.some((a) => a.code === localMatch.code);
    if (isKnownDirectoryMatch) return localMatch;

    try {
      const res = await fetch(
        `https://autocomplete.travelpayouts.com/places2?term=${encodeURIComponent(cleaned)}&locale=en&types[]=city&types[]=airport`
      );
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const top = data[0];
          const providerCode = String(top.code || localMatch?.code || '').trim().toUpperCase();
          if (!/^[A-Z]{3}$/.test(providerCode)) return null;
          return {
            code: providerCode,
            city: top.name || top.city_name || cleaned,
            name: top.main_airport_name || `${top.name || cleaned} (${top.code})`,
            country: top.country_name || 'International',
            flag: '✈️',
          };
        }
      }
    } catch {
      // Fallback to localMatch
    }
    return localMatch;
  };

  const applySpokenTranscript = async (transcriptText, targetField = 'dest') => {
    const transcript = (transcriptText || '').trim();
    if (!transcript) {
      setVoiceFeedback(null);
      return;
    }

    const routeParts = transcript
      .replace(/^from\s+/i, '')
      .split(/\s+(?:to|towards|for|থেকে)\s+/i)
      .map((s) => s.trim())
      .filter(Boolean);

    if (routeParts.length >= 2) {
      const [spokenOrig, spokenDest] = routeParts;
      const [resolvedOrig, resolvedDest] = await Promise.all([
        resolveSpokenPlace(spokenOrig),
        resolveSpokenPlace(spokenDest),
      ]);
      if (resolvedOrig && resolvedDest) {
        setOriginInfo(resolvedOrig);
        setDestInfo(resolvedDest);
        setOriginQuery('');
        setDestQuery('');
        setVoiceFeedback({
          type: 'success',
          text: `Voice route matched: ${resolvedOrig.city} (${resolvedOrig.code}) → ${resolvedDest.city} (${resolvedDest.code})`,
        });
        setTimeout(() => setVoiceFeedback(null), 5000);
        return;
      }
    }

    const resolvedPlace = await resolveSpokenPlace(transcript);
    if (resolvedPlace) {
      if (targetField === 'origin') {
        setOriginInfo(resolvedPlace);
        setOriginQuery('');
        setVoiceFeedback({
          type: 'success',
          text: `Departure set by voice: ${resolvedPlace.city} (${resolvedPlace.code})`,
        });
      } else {
        setDestInfo(resolvedPlace);
        setDestQuery('');
        setVoiceFeedback({
          type: 'success',
          text: `Destination set by voice: ${resolvedPlace.city} (${resolvedPlace.code})`,
        });
      }
      setTimeout(() => setVoiceFeedback(null), 4500);
    }
  };

  const handleVoiceDictation = (targetField, e) => {
    if (e) e.stopPropagation();

    if (listeningField === targetField && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      setListeningField(null);
      setVoiceFeedback(null);
      return;
    }

    const SpeechRecognitionApi =
      typeof window !== 'undefined' &&
      ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);

    if (!SpeechRecognitionApi) {
      setVoiceFeedback({
        type: 'error',
        text: isBn
          ? 'আপনার ব্রাউজারে সরাসরি মাইক্রোফোন এপিআই নেই—নিচের যেকোনো ভয়েস রুট সিলেক্ট করুন:'
          : 'Browser microphone API unavailable — pick a quick voice phrase below or type:',
      });
      return;
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // ignore
      }
    }

    const recognition = new SpeechRecognitionApi();
    recognitionRef.current = recognition;
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    setListeningField(targetField);
    setActiveDropdown(null);
    setVoiceFeedback({
      type: 'listening',
      text: isBn
        ? '🎙️ শুনছি... শহরের নাম বলুন অথবা "Dhaka to Jeddah" বলুন'
        : targetField === 'origin'
        ? '🎙️ Listening... Speak departure city or say "Dhaka to Jeddah"'
        : '🎙️ Listening... Speak destination city or say "Dhaka to Bangkok"',
    });

    recognition.onresult = async (event) => {
      const resultsList = event?.results;
      if (!resultsList || !resultsList.length) return;
      const latestResult = resultsList[resultsList.length - 1];
      const transcript = latestResult?.[0]?.transcript?.trim() || '';

      if (!latestResult.isFinal) {
        if (transcript) {
          setVoiceFeedback({
            type: 'listening',
            text: `🎙️ Hearing: "${transcript}"...`,
          });
        }
        return;
      }

      setListeningField(null);
      await applySpokenTranscript(transcript, targetField);
    };

    recognition.onerror = () => {
      setListeningField(null);
      setVoiceFeedback({
        type: 'error',
        text: isBn
          ? 'মাইক্রোফোন অনুমতি প্রয়োজন অথবা নিচের ভয়েস রুট বাটনটি ব্যবহার করুন:'
          : 'Microphone permission blocked in preview — click a voice command below or allow mic access:',
      });
    };

    recognition.onend = () => {
      setListeningField(null);
    };

    try {
      recognition.start();
    } catch {
      setListeningField(null);
    }
  };

  // Fetch live airport/city suggestions from Travelpayouts Places2 API when user types
  useEffect(() => {
    const isOrig = activeDropdown === 'origin';
    const isDest = activeDropdown === 'dest';
    const isGlobal = activeDropdown === 'global';
    const term = isOrig
      ? originQuery.trim()
      : isDest
      ? destQuery.trim()
      : isGlobal
      ? globalQuickQuery.trim()
      : '';
    if (!term || term.length < 2) {
      if (isOrig) setOriginRemoteSuggestions([]);
      if (isDest) setDestRemoteSuggestions([]);
      if (isGlobal) setGlobalRemoteSuggestions([]);
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://autocomplete.travelpayouts.com/places2?term=${encodeURIComponent(term)}&locale=en&types[]=city&types[]=airport`
        );
        if (!res.ok || cancelled) return;
        const data = await res.json();
        if (cancelled || !Array.isArray(data)) return;
        const mapped = data.map((item) => ({
          code: String(item.code || '').trim().toUpperCase(),
          city: item.name || item.city_name || item.code,
          name: item.main_airport_name || `${item.name} (${item.code})`,
          country: item.country_name || 'International',
          flag: '✈️',
        })).filter((item) => /^[A-Z]{3}$/.test(item.code)).slice(0, 8);
        if (isOrig) setOriginRemoteSuggestions(mapped);
        if (isDest) setDestRemoteSuggestions(mapped);
        if (isGlobal) setGlobalRemoteSuggestions(mapped);
      } catch {
        // Fallback to built-in directory silently
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [originQuery, destQuery, globalQuickQuery, activeDropdown]);

  const excludedDestinationCode = internationalAirportSuggestions ? originInfo?.code : undefined;
  const isDepartureAirportCode = (query: string) => query.trim().toUpperCase() === excludedDestinationCode;
  const suggestedAirportsLabel = isBn ? 'প্রস্তাবিত বিমানবন্দর' : 'Suggested airports';
  const showOriginShortlist = internationalAirportSuggestions && !originQuery.trim();
  const showDestShortlist = internationalAirportSuggestions && !destQuery.trim();

  const getFilteredAirports = (queryStr, field = 'dest') => {
    const q = (queryStr || '').trim().toLowerCase();
    const excludedCode = field === 'dest' ? excludedDestinationCode : undefined;
    // An explicitly repeated IATA code must not turn into a partial name match.
    if (field === 'dest' && isDepartureAirportCode(q)) return [];
    if (!q && internationalAirportSuggestions && field !== 'global') {
      return HOME_SUGGESTED_AIRPORTS.filter((airport) => airport.code !== excludedCode);
    }
    const compactUpper = q.toUpperCase().replace(/[^A-Z]/g, '');
    const aliasCode = TYPO_AND_ALIAS_MAP[compactUpper];

    const remoteList =
      field === 'origin'
        ? originRemoteSuggestions
        : field === 'global'
        ? globalRemoteSuggestions
        : destRemoteSuggestions;
    const localMatches = q
      ? AIRPORTS_DIRECTORY.filter((a) => {
          if (aliasCode && a.code === aliasCode) return true;
          if (
            a.code.toLowerCase().includes(q) ||
            a.city.toLowerCase().includes(q) ||
            a.country.toLowerCase().includes(q) ||
            a.name.toLowerCase().includes(q)
          ) {
            return true;
          }
          const cityWords = a.city.toUpperCase().split(/[^A-Z]+/);
          return cityWords.some((w) => isWithinOneEdit(compactUpper, w));
        })
      : AIRPORTS_DIRECTORY.slice(0, 14);

    const seen = new Set(localMatches.map((a) => a.code));
    const merged = [...localMatches];
    for (const rem of remoteList) {
      if (!seen.has(rem.code)) {
        seen.add(rem.code);
        merged.push(rem);
      }
    }
    return merged.filter((airport) => airport.code !== excludedCode).slice(0, 10);
  };

  const resolveTypedPlaceIfAny = (currentInfo, typedText, field = 'dest') => {
    if (!typedText || !typedText.trim()) return currentInfo;
    if (field === 'dest' && isDepartureAirportCode(typedText)) return null;
    const match = getFilteredAirports(typedText, field)[0] ?? findAirportInfo(typedText);
    return field === 'dest' && match?.code === excludedDestinationCode ? null : match;
  };

  const executeSearch = ({
    nextOrigin = originInfo,
    nextDest = destInfo,
    nextDepart = departDate,
    nextReturn = returnDate,
    nextTripType = tripType,
    nextCabin = cabinClass,
    nextPax = passengers,
    scrollToResults = true,
  } = {}) => {
    const finalOrigin = resolveTypedPlaceIfAny(nextOrigin, originQuery, 'origin');
    const finalDest = resolveTypedPlaceIfAny(nextDest, destQuery, 'dest');

    if (!finalOrigin || !finalDest) {
      document.getElementById(finalOrigin ? destInputId : originInputId)?.focus();
      return;
    }

    setOriginInfo(finalOrigin);
    setDestInfo(finalDest);
    setOriginQuery('');
    setDestQuery('');
    setActiveDropdown(null);
    setIsSearching(true);
    setSelectedBookingFlight(null);

    setTimeout(() => {
      setCommittedQuery({
        origin: finalOrigin,
        destination: finalDest,
        departDate: nextDepart,
        returnDate: nextReturn,
        tripType: nextTripType,
        cabinClass: nextCabin,
        passengers: nextPax,
      });
      setIsSearching(false);
      setSearchCount((c) => c + 1);
      setLastSearchedAt(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );

      if (scrollToResults && resultsContainerRef.current) {
        resultsContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 320);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (activeDropdown === 'origin' && originQuery.trim()) {
      const resolvedOrigin = resolveTypedPlaceIfAny(originInfo, originQuery, 'origin');
      setOriginInfo(resolvedOrigin);
      setOriginQuery('');
      setActiveDropdown(null);
      return;
    }
    if (activeDropdown === 'dest' && destQuery.trim()) {
      const resolvedDest = resolveTypedPlaceIfAny(destInfo, destQuery, 'dest');
      setDestInfo(resolvedDest);
      setDestQuery('');
      setActiveDropdown(null);
      return;
    }
    setActiveDropdown(null);
    if (showInlineResults) {
      executeSearch({ scrollToResults: true });
    } else if (liveFormSearchCode) {
      window.open(liveFormUralWlUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSwapLocations = () => {
    const prevO = originInfo;
    const prevD = destInfo;
    setOriginInfo(prevD);
    setDestInfo(prevO);
    setOriginQuery('');
    setDestQuery('');
    setSwapRotation((r) => r + 180);
  };

  const handleInputKeyDown = (e, field) => {
    const queryStr = field === 'origin' ? originQuery : destQuery;
    const suggestions = getFilteredAirports(queryStr, field);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveDropdown(field);
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setHighlightIndex((prev) =>
        suggestions.length ? (prev + step + suggestions.length) % suggestions.length : 0
      );
      if (internationalAirportSuggestions && suggestions.length) {
        const input = e.currentTarget;
        // The popup itself may extend below a small screen. Only arrow keys
        // should move the page to reveal a row; don't jump on focus or typing.
        window.requestAnimationFrame(() => {
          if (document.activeElement === input) {
            highlightedAirport.current?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
          }
        });
      }
    } else if (e.key === 'Escape') {
      setActiveDropdown(null);
    } else if (e.key === 'Enter' && activeDropdown === field) {
      if (!suggestions.length && !(field === 'dest' && isDepartureAirportCode(queryStr))) return;
      e.preventDefault();
      const picked = suggestions[highlightIndex] ?? suggestions[0] ?? null;
      if (field === 'origin') {
        setOriginInfo(picked);
        setOriginQuery('');
      } else {
        setDestInfo(picked);
        setDestQuery('');
      }
      setActiveDropdown(null);
      setHighlightIndex(0);
    }
  };

  // Compute dynamic flight results based on committedQuery
  const routeMeta = useMemo(() => {
    return generateDynamicRouteData(committedQuery?.origin ?? null, committedQuery?.destination ?? null);
  }, [committedQuery]);

  // Hosted search is the price source. The old hand-typed route table has no
  // supplier quote/date and must not enter the results, including preview mode.
  const computedFlights: any[] = [];

  const cheapestFlight = useMemo(() => {
    if (!computedFlights.length) return null;
    return [...computedFlights].sort((a, b) => a.perPersonBdt - b.perPersonBdt)[0];
  }, [computedFlights]);

  const fastestDirectFlight = useMemo(() => {
    const directs = computedFlights.filter((f) => f.stops === 0);
    if (!directs.length) return computedFlights[0] || null;
    return [...directs].sort((a, b) => a.durationMinutes - b.durationMinutes)[0];
  }, [computedFlights]);

  const searchCode = useMemo(() => {
    if (!committedQuery) return '';
    return buildFlightSearchCode({
      origin: committedQuery.origin.code,
      destination: committedQuery.destination.code,
      departureDate: committedQuery.departDate,
      returnDate: committedQuery.returnDate,
      tripType: committedQuery.tripType,
      cabinClass: committedQuery.cabinClass,
      adults: committedQuery.passengers,
    });
  }, [committedQuery]);

  // Placement attribution handed over by an article CTA (`/flights?fsrc=post_…`).
  // Read once from the URL: the widget must not invent an id when a reader
  // arrives directly, and must not change it mid-session.
  const placementSubId = useMemo(() => {
    if (typeof window === "undefined") return "";
    return new URLSearchParams(window.location.search).get("fsrc") ?? "";
  }, []);

  const aviasalesPartnerUrl = useMemo(() => {
    return `https://www.aviasales.com/search/${searchCode}?marker=${MARKER_ID}&currency=${currency}`;
  }, [searchCode, currency]);

  const uralBrandedWlUrl = useMemo(() => {
    return buildWhiteLabelUrl({ flightSearch: searchCode, currency, locale: lang, subId: placementSubId });
  }, [searchCode, currency, lang, placementSubId]);

  const effectiveOrigin = useMemo(() => {
    if (activeDropdown === 'origin' && originQuery.trim()) {
      const matches = getFilteredAirports(originQuery, 'origin');
      return matches.length > 0 ? matches[0] : findAirportInfo(originQuery);
    }
    return originInfo;
  }, [activeDropdown, originQuery, originInfo, originRemoteSuggestions]);

  const effectiveDest = useMemo(() => {
    if (activeDropdown === 'dest' && destQuery.trim()) {
      return resolveTypedPlaceIfAny(destInfo, destQuery, 'dest');
    }
    return destInfo;
  }, [activeDropdown, destQuery, destInfo, destRemoteSuggestions, excludedDestinationCode]);

  // A null selection renders an empty field with localized guidance. It must
  // never fabricate an airport, reuse the first directory entry, or crash.
  const describeAirport = (airport: AirportSelection | null): string =>
    airport ? `${airport.flag || ''} ${airport.city} (${airport.code})`.trim() : '';
  const originFieldHint = isBn
    ? 'যাত্রা শুরু করতে ছাড়ার বিমানবন্দর বেছে নিন'
    : 'Select a departure airport';
  const destFieldHint = activeDropdown === 'dest' && isDepartureAirportCode(destQuery)
    ? (isBn ? 'গন্তব্যের জন্য আলাদা বিমানবন্দর বেছে নিন।' : 'Choose a different destination airport.')
    : (isBn ? 'গন্তব্য বিমানবন্দর বেছে নিন' : 'Select a destination airport');
  const destCityLabel = effectiveDest?.city || (isBn ? 'গন্তব্য' : 'your destination');

  const liveFormSearchCode = useMemo(() => {
    return buildFlightSearchCode({
      origin: effectiveOrigin?.code || '',
      destination: effectiveDest?.code || '',
      departureDate: departDate,
      returnDate,
      tripType,
      cabinClass,
      adults: passengers,
    });
  }, [effectiveOrigin?.code, effectiveDest?.code, departDate, returnDate, tripType, cabinClass, passengers]);

  const liveFormUralWlUrl = useMemo(() => {
    return buildWhiteLabelUrl({ flightSearch: liveFormSearchCode, currency, locale: lang, subId: placementSubId });
  }, [liveFormSearchCode, currency, lang, placementSubId]);

  // F06 leaves the homepage unselected. The hosted provider still accepts a bare
  // handoff, so the primary action opens a global search instead of becoming a
  // dead link. No route code, airport or fare is invented here.
  const genericWlUrl = useMemo(() => {
    return buildWhiteLabelUrl({ currency, locale: lang, subId: placementSubId });
  }, [currency, lang, placementSubId]);

  // These are partner display preferences, not conversion quotes.
  const searchCurrencies = Object.entries(currencySymbols).map(([code, symbol]) => ({
    code, label: `${symbol} ${code}`,
  }));

  // Dormant legacy result markup remains BDT-only; hosted search owns live fares.
  const formatMoney = (bdtAmount: number) => `৳${bdtAmount.toLocaleString()} BDT`;

  const formatSecondaryMoney = (bdtAmount, usdAmount) => {
    if (currency === 'BDT') {
      if (!Number.isFinite(usdAmount)) return isBn ? 'USD রূপান্তর পাওয়া যায়নি' : 'USD conversion unavailable';
      return `≈ $${usdAmount.toLocaleString()} USD`;
    }
    return `≈ ৳${bdtAmount.toLocaleString()} BDT`;
  };

  return (
    <div ref={formWrapperRef} className="w-full space-y-5 sm:space-y-6">
      {/* Keep the branded frame around the search controls only; insights below are peer cards. */}
      <div className="overflow-visible rounded-panel border border-slate-800/90 bg-gradient-to-b from-brand-navy to-[#081322] p-1.5 shadow-xl sm:p-3">
        <div className="w-full overflow-visible rounded-panel border border-slate-200/90 bg-white text-slate-900 shadow-[0_14px_34px_-10px_rgba(11,25,44,0.16)]">
      {/* ONE CARD, ONE JOB: UNIFIED SKYSCANNER-GRADE WHITE-LABEL FLIGHT SEARCH BAR */}
      <form
        onSubmit={handleFormSubmit}
        className={`p-4 sm:p-6 bg-white ${showInlineResults ? 'border-b border-slate-200 rounded-t-panel' : 'rounded-panel'}`}
      >
        {/* ROW 1: Segmented Control Track (Trip Type, Cabin, Passengers) + Multi-Currency Switcher */}
        {/* A native submit control enables Enter while the visible anchor keeps new-tab link behavior. */}
        <button type="submit" hidden>{isBn ? 'ফ্লাইট খুঁজুন' : 'Search Flights'}</button>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Segmented Trip-Type Control with CSS-only sliding pill + gold dot */}
            <div
              role="group"
              aria-label={isBn ? 'ট্রিপের ধরন' : 'Trip type'}
              className="relative grid grid-cols-2 items-center bg-slate-100 p-1 rounded-panel border border-slate-200/70 min-w-[216px]"
            >
              <span
                aria-hidden="true"
                style={{
                  transform: tripType === 'roundtrip' ? 'translateX(0%)' : 'translateX(100%)',
                  transitionProperty: 'transform',
                }}
                className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-card bg-white shadow-xs duration-200 ease-out"
              />
              <button
                type="button"
                aria-current={tripType === 'roundtrip' ? 'true' : undefined}
                onClick={() => setTripType('roundtrip')}
                className={`relative z-10 px-3.5 py-1.5 rounded-card text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C] ${
                  tripType === 'roundtrip'
                    ? 'text-brand-navy'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                    tripType === 'roundtrip' ? 'bg-[#F6B73C] opacity-100' : 'opacity-0'
                  }`}
                />
                <span>{isBn ? 'রাউন্ড-ট্রিপ' : 'Round-Trip'}</span>
              </button>
              <button
                type="button"
                aria-current={tripType === 'oneway' ? 'true' : undefined}
                onClick={() => setTripType('oneway')}
                className={`relative z-10 px-3.5 py-1.5 rounded-card text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C] ${
                  tripType === 'oneway'
                    ? 'text-brand-navy'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                    tripType === 'oneway' ? 'bg-[#F6B73C] opacity-100' : 'opacity-0'
                  }`}
                />
                <span>{isBn ? 'ওয়ান-ওয়ে' : 'One-Way'}</span>
              </button>
            </div>

            {/* Segmented Cabin Class Control with CSS-only sliding pill */}
            <div
              role="group"
              aria-label={isBn ? 'কেবিন ক্লাস' : 'Cabin class'}
              className="relative grid grid-cols-2 items-center bg-slate-100 p-1 rounded-panel border border-slate-200/70 min-w-[184px]"
            >
              <span
                aria-hidden="true"
                style={{
                  transform: cabinClass === 'economy' ? 'translateX(0%)' : 'translateX(100%)',
                  transitionProperty: 'transform',
                }}
                className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-card bg-white shadow-xs duration-200 ease-out"
              />
              <button
                type="button"
                aria-current={cabinClass === 'economy' ? 'true' : undefined}
                onClick={() => setCabinClass('economy')}
                className={`relative z-10 px-3 py-1.5 rounded-card text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C] ${
                  cabinClass === 'economy'
                    ? 'text-brand-navy font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isBn ? 'ইকোনমি' : 'Economy'}
              </button>
              <button
                type="button"
                aria-current={cabinClass === 'business' ? 'true' : undefined}
                onClick={() => setCabinClass('business')}
                className={`relative z-10 px-3 py-1.5 rounded-card text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C] ${
                  cabinClass === 'business'
                    ? 'text-brand-navy font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isBn ? 'বিজনেস' : 'Business'}
              </button>
            </div>

            {/* Passengers Counter */}
            <div className="inline-flex items-center gap-2 bg-slate-100/90 border border-slate-200/80 px-3 py-1.5 rounded-panel">
              <Users size={14} className="text-brand-navy" />
              <button
                type="button"
                onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                className="w-6 h-6 rounded-control bg-white border border-slate-200 text-slate-700 hover:bg-brand-navy hover:text-white font-bold text-xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C]"
                aria-label={isBn ? 'প্রাপ্তবয়স্কের সংখ্যা কমান' : 'Decrease adults'}
              >
                -
              </button>
              <span className="text-xs font-bold font-mono text-slate-900 min-w-[62px] text-center tabular-nums">
                {passengers}{' '}
                {isBn
                  ? 'জন প্রাপ্তবয়স্ক'
                  : passengers === 1
                  ? 'Adult'
                  : 'Adults'}
              </span>
              <button
                type="button"
                onClick={() => setPassengers((p) => Math.min(9, p + 1))}
                className="w-6 h-6 rounded-control bg-white border border-slate-200 text-slate-700 hover:bg-brand-navy hover:text-white font-bold text-xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C]"
                aria-label={isBn ? 'প্রাপ্তবয়স্কের সংখ্যা বাড়ান' : 'Increase adults'}
              >
                +
              </button>
            </div>

            {/* Dedicated Voice Search Pill Button in Control Bar */}
            <button
              type="button"
              onClick={(e) => handleVoiceDictation('dest', e)}
              aria-label={
                listeningField
                  ? 'Stop voice search dictation'
                  : 'Dictate departure and destination route by voice'
              }
              aria-pressed={Boolean(listeningField)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-panel text-xs font-bold border transition-[color,background-color,border-color,box-shadow,transform,opacity] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C] ${
                listeningField
                  ? 'bg-rose-500 text-white border-rose-500 ring-4 ring-rose-500/20 animate-pulse'
                  : 'bg-amber-50/90 hover:bg-[#F6B73C]/25 text-brand-navy border-[#F6B73C]/50'
              }`}
            >
              {listeningField ? <MicOff size={13} /> : <Mic size={13} className="text-brand-navy" />}
              <span>{listeningField ? (isBn ? 'শুনছি...' : 'Listening...') : isBn ? 'ভয়েস সার্চ' : 'Voice Search'}</span>
            </button>
          </div>

          {/* Global Multi-Currency Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 hidden xl:inline">
              {isBn ? 'মুদ্রা:' : 'Currency:'}
            </span>
            <div className="inline-flex flex-wrap items-center bg-slate-100 p-1 rounded-panel border border-slate-200/70 text-xs font-semibold">
              {searchCurrencies.map((curr) => (
                <button
                  key={curr.code}
                  type="button"
                  onClick={() => {
                    currencyChosenRef.current = true;
                    setCurrency(curr.code as 'BDT' | 'USD' | 'EUR' | 'GBP' | 'SAR' | 'AED');
                  }}
                  className={`px-2.5 py-1 rounded-card transition-[color,background-color,border-color,box-shadow,transform,opacity] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C] ${
                    currency === curr.code
                      ? 'bg-brand-navy text-[#F6B73C] font-bold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {curr.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ROW 2: FULL-WIDTH ROUTE/DATE STRIP WITH PRIMARY CTA BELOW IT */}
        <div className="space-y-4 sm:space-y-5">
          {/* Unified Inset Field Strip (From ↔ To + Departure + Return) */}
          <div className="grid grid-cols-1 md:grid-cols-12 rounded-panel border border-slate-200 bg-white shadow-[0_2px_12px_-3px_rgba(11,25,44,0.07)] divide-y md:divide-y-0 md:divide-x divide-slate-200/90 overflow-visible">
            {/* FROM CELL */}
            <div className="md:col-span-4 relative">
              <div
                onClick={() => {
                  setActiveDropdown('origin');
                  setHighlightIndex(0);
                }}
                className={`min-h-[68px] w-full px-4 py-2.5 cursor-text transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-200 ease-out flex flex-col justify-between rounded-t-panel md:rounded-l-panel md:rounded-tr-none focus-within:scale-[1.015] focus-within:-translate-y-[1px] focus-within:bg-white focus-within:shadow-[0_0_0_2px_#F6B73C,0_12px_28px_-6px_rgba(246,183,60,0.32)] focus-within:z-20 ${
                  activeDropdown === 'origin'
                    ? 'scale-[1.015] -translate-y-[1px] bg-white shadow-[0_0_0_2px_#F6B73C,0_12px_28px_-6px_rgba(246,183,60,0.32)] z-20'
                    : 'hover:bg-slate-50/80'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <label
                    htmlFor={originInputId}
                    className="text-xs font-semibold text-slate-500 cursor-pointer"
                  >
                    {isBn ? 'কোথা থেকে · From' : 'From · Origin'}
                  </label>
                  <span className="text-xs font-mono font-bold bg-brand-navy/10 text-brand-navy px-1.5 py-0.5 rounded-chip">
                    {effectiveOrigin?.code || '—'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <input
                    id={originInputId}
                    type="text"
                    role="combobox"
                    aria-expanded={activeDropdown === 'origin'}
                    aria-autocomplete="list"
                    value={
                      activeDropdown === 'origin'
                        ? originQuery
                        : describeAirport(originInfo)
                    }
                    placeholder={
                      isBn
                        ? 'যাত্রার শহর বা বিমানবন্দর (যেমন: Dhaka, DAC)...'
                        : 'Origin city or IATA (e.g. Dhaka, DAC, LHR)...'
                    }
                    onFocus={() => {
                      setActiveDropdown('origin');
                      setOriginQuery('');
                      setHighlightIndex(0);
                    }}
                    onChange={(e) => {
                      setOriginQuery(e.target.value);
                      setHighlightIndex(0);
                    }}
                    onKeyDown={(e) => handleInputKeyDown(e, 'origin')}
                    className="w-full bg-transparent text-sm sm:text-[15px] font-extrabold text-slate-900 placeholder:text-slate-400 placeholder:font-normal focus:outline-none truncate"
                  />
                  <button
                    type="button"
                    onClick={(e) => handleVoiceDictation('origin', e)}
                    aria-label={
                      listeningField === 'origin'
                        ? 'Stop voice input for departure city'
                        : 'Dictate departure city by voice'
                    }
                    aria-pressed={listeningField === 'origin'}
                    title={
                      isBn
                        ? 'ভয়েস দিয়ে যাত্রার শহর বলুন'
                        : 'Speak departure city (or say "Dhaka to Jeddah")'
                    }
                    className={`w-7 h-7 shrink-0 rounded-card flex items-center justify-center transition-[color,background-color,border-color,box-shadow,transform,opacity] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C] ${
                      listeningField === 'origin'
                        ? 'bg-rose-500 text-white ring-4 ring-rose-500/25 animate-pulse'
                        : 'bg-slate-100 hover:bg-brand-navy text-brand-navy hover:text-[#F6B73C]'
                    }`}
                  >
                    {listeningField === 'origin' ? <MicOff size={13} /> : <Mic size={13} />}
                  </button>
                </div>

                <div className="text-xs text-slate-500 truncate">
                  {effectiveOrigin ? effectiveOrigin.name : originFieldHint}
                </div>
              </div>

              {/* Origin Autocomplete Popover */}
              {activeDropdown === 'origin' && (
                <div
                  role="listbox"
                  className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-panel shadow-2xl z-50 max-h-72 overflow-y-auto py-1.5"
                >
                  <div className={`px-3.5 py-2 text-xs font-mono font-bold border-b border-slate-100 bg-slate-50/70 ${showOriginShortlist ? 'text-slate-600' : 'text-slate-400'}`}>
                    {showOriginShortlist ? suggestedAirportsLabel : isBn
                      ? 'যাত্রার বিমানবন্দর নির্বাচন করুন (যেকোনো শহর টাইপ করুন)'
                      : 'Select Departure Airport · Typo-Tolerant Global Search'}
                  </div>
                  {getFilteredAirports(originQuery, 'origin').map((airport, idx) => (
                    <button
                      key={`orig-${airport.code}-${airport.city}`}
                      ref={internationalAirportSuggestions && idx === highlightIndex ? registerHighlightedAirport : undefined}
                      type="button"
                      role="option"
                      aria-selected={idx === highlightIndex}
                      onClick={() => {
                        setOriginInfo(airport);
                        setOriginQuery('');
                        setActiveDropdown(null);
                      }}
                      className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer border-b border-slate-50 last:border-0 ${
                        idx === highlightIndex ? 'bg-amber-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <span>{airport.flag}</span>
                          <span>{airport.city}</span>
                          <span className="text-slate-400 font-normal">· {airport.country}</span>
                        </div>
                        <div className="text-xs text-slate-500 truncate">{airport.name}</div>
                      </div>
                      <span className="text-xs font-mono font-bold text-brand-navy bg-slate-100 px-2 py-0.5 rounded-chip shrink-0">
                        {airport.code}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* SWAP + TO CELL */}
            <div className="md:col-span-4 relative">
              {/* 44px Hit-Area Circular Swap Button with Fluid Spring Rotation */}
              <button
                type="button"
                onClick={handleSwapLocations}
                aria-label={
                  isBn
                    ? 'যাত্রার স্থান এবং গন্তব্য অদলবদল করুন'
                    : 'Swap departure and destination airports'
                }
                title={isBn ? 'স্থান অদলবদল করুন' : 'Swap Origin and Destination'}
                className="hidden md:flex absolute -left-[22px] top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white border border-slate-300 shadow-md items-center justify-center text-brand-navy hover:bg-brand-navy hover:text-[#F6B73C] hover:border-brand-navy active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C] transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-200 cursor-pointer"
              >
                <ArrowRightLeft
                  size={15}
                  style={{
                    transform: `rotate(${swapRotation}deg)`,
                  }}
                  className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
              </button>

              <div
                onClick={() => {
                  setActiveDropdown('dest');
                  setHighlightIndex(0);
                }}
                className={`min-h-[68px] w-full px-4 md:pl-7 py-2.5 cursor-text transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-200 ease-out flex flex-col justify-between focus-within:scale-[1.015] focus-within:-translate-y-[1px] focus-within:bg-white focus-within:shadow-[0_0_0_2px_#F6B73C,0_12px_28px_-6px_rgba(246,183,60,0.32)] focus-within:z-20 ${
                  activeDropdown === 'dest'
                    ? 'scale-[1.015] -translate-y-[1px] bg-white shadow-[0_0_0_2px_#F6B73C,0_12px_28px_-6px_rgba(246,183,60,0.32)] z-20'
                    : 'hover:bg-slate-50/80'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <label
                    htmlFor={destInputId}
                    className="text-xs font-semibold text-slate-500 cursor-pointer"
                  >
                    {isBn ? 'গন্তব্য · To' : 'To · Destination'}
                  </label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSwapLocations();
                      }}
                      aria-label="Swap departure and destination airports"
                      className="md:hidden inline-flex items-center gap-1 text-xs font-bold text-brand-navy bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded-control cursor-pointer"
                    >
                      <ArrowRightLeft
                        size={11}
                        style={{ transform: `rotate(${swapRotation}deg)` }}
                        className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                      <span>{isBn ? 'অদলবদল' : 'Swap'}</span>
                    </button>
                    <span className="text-xs font-mono font-bold bg-[#F6B73C]/30 text-brand-navy px-1.5 py-0.5 rounded-chip">
                      {effectiveDest?.code || '—'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <input
                    id={destInputId}
                    type="text"
                    role="combobox"
                    aria-expanded={activeDropdown === 'dest'}
                    aria-autocomplete="list"
                    value={
                      activeDropdown === 'dest'
                        ? destQuery
                        : describeAirport(destInfo)
                    }
                    placeholder={
                      isBn
                        ? 'যেকোনো শহর, দেশ বা কোড (Jeddah, LHR, JFK)...'
                        : 'City, country, or IATA (Jeddah, LHR, JFK)...'
                    }
                    onFocus={() => {
                      setActiveDropdown('dest');
                      setDestQuery('');
                      setHighlightIndex(0);
                    }}
                    onChange={(e) => {
                      setDestQuery(e.target.value);
                      setHighlightIndex(0);
                    }}
                    onKeyDown={(e) => handleInputKeyDown(e, 'dest')}
                    className="w-full bg-transparent text-sm sm:text-[15px] font-extrabold text-slate-900 placeholder:text-slate-400 placeholder:font-normal focus:outline-none truncate"
                  />
                  <button
                    type="button"
                    onClick={(e) => handleVoiceDictation('dest', e)}
                    aria-label={
                      listeningField === 'dest'
                        ? 'Stop voice input for destination'
                        : 'Dictate destination city by voice'
                    }
                    aria-pressed={listeningField === 'dest'}
                    title={
                      isBn
                        ? 'ভয়েস দিয়ে গন্তব্য শহর বলুন'
                        : 'Speak destination city (or say "Dhaka to Jeddah")'
                    }
                    className={`w-7 h-7 shrink-0 rounded-card flex items-center justify-center transition-[color,background-color,border-color,box-shadow,transform,opacity] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C] ${
                      listeningField === 'dest'
                        ? 'bg-rose-500 text-white ring-4 ring-rose-500/25 animate-pulse'
                        : 'bg-slate-100 hover:bg-brand-navy text-brand-navy hover:text-[#F6B73C]'
                    }`}
                  >
                    {listeningField === 'dest' ? <MicOff size={13} /> : <Mic size={13} />}
                  </button>
                </div>

                <div className="text-xs text-slate-500 truncate">
                  {effectiveDest ? effectiveDest.name : destFieldHint}
                </div>
              </div>

              {/* Destination Autocomplete Popover */}
              {activeDropdown === 'dest' && (
                <div
                  role="listbox"
                  className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-panel shadow-2xl z-50 max-h-72 overflow-y-auto py-1.5"
                >
                  <div className={`px-3.5 py-2 text-xs font-mono font-bold border-b border-slate-100 bg-slate-50/70 ${showDestShortlist ? 'text-slate-600' : 'text-slate-400'}`}>
                    {showDestShortlist ? suggestedAirportsLabel : isBn
                      ? 'গন্তব্য শহর বা বিমানবন্দর নির্বাচন করুন'
                      : 'Select Global Destination · City, Country, or IATA'}
                  </div>
                  {getFilteredAirports(destQuery, 'dest').map((airport, idx) => (
                    <button
                      key={`dest-${airport.code}-${airport.city}`}
                      ref={internationalAirportSuggestions && idx === highlightIndex ? registerHighlightedAirport : undefined}
                      type="button"
                      role="option"
                      aria-selected={idx === highlightIndex}
                      onClick={() => {
                        setDestInfo(airport);
                        setDestQuery('');
                        setActiveDropdown(null);
                      }}
                      className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer border-b border-slate-50 last:border-0 ${
                        idx === highlightIndex ? 'bg-amber-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <span>{airport.flag}</span>
                          <span>{airport.city}</span>
                          <span className="text-slate-400 font-normal">· {airport.country}</span>
                        </div>
                        <div className="text-xs text-slate-500 truncate">{airport.name}</div>
                      </div>
                      <span className="text-xs font-mono font-bold text-brand-navy bg-slate-100 px-2 py-0.5 rounded-chip shrink-0">
                        {airport.code}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* DEPARTURE & RETURN DATES */}
            <div className="md:col-span-4 grid grid-cols-2 divide-x divide-slate-200/90">
              <div className="min-h-[68px] px-3.5 py-2.5 flex flex-col justify-between transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-200 ease-out hover:bg-slate-50/80 focus-within:scale-[1.015] focus-within:-translate-y-[1px] focus-within:bg-white focus-within:shadow-[0_0_0_2px_#F6B73C,0_12px_28px_-6px_rgba(246,183,60,0.32)] focus-within:z-20">
                <label
                  htmlFor={departDateId}
                  className="text-xs font-semibold text-slate-500 cursor-pointer"
                >
                  {isBn ? 'যাত্রা · Depart' : 'Departure'}
                </label>
                <input
                  id={departDateId}
                  type="date"
                  required
                  min={getFutureDateIso(0)}
                  value={departDate}
                  onChange={(e) => {
                    const nextDep = e.target.value;
                    setDepartDate(nextDep);
                    if (returnDate && nextDep > returnDate) {
                      setReturnDate(nextDep);
                    }
                  }}
                  className="w-full bg-transparent text-xs sm:text-sm font-extrabold text-slate-900 focus:outline-none cursor-pointer"
                />
                <span className="text-xs text-slate-500 truncate">
                  {formatReadableDate(departDate)}
                </span>
              </div>

              {tripType === 'roundtrip' ? (
                <div className="min-h-[68px] px-3.5 py-2.5 flex flex-col justify-between transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-200 ease-out rounded-b-panel md:rounded-r-panel md:rounded-bl-none hover:bg-slate-50/80 focus-within:scale-[1.015] focus-within:-translate-y-[1px] focus-within:bg-white focus-within:shadow-[0_0_0_2px_#F6B73C,0_12px_28px_-6px_rgba(246,183,60,0.32)] focus-within:z-20">
                  <label
                    htmlFor={returnDateId}
                    className="text-xs font-semibold text-slate-500 cursor-pointer"
                  >
                    {isBn ? 'ফেরা · Return' : 'Return'}
                  </label>
                  <input
                    id={returnDateId}
                    type="date"
                    required
                    value={returnDate}
                    min={departDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-extrabold text-slate-900 focus:outline-none cursor-pointer"
                  />
                  <span className="text-xs text-slate-500 truncate">
                    {formatReadableDate(returnDate)}
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setTripType('roundtrip')}
                  className="min-h-[68px] w-full bg-slate-50/50 hover:bg-slate-100/80 px-3.5 py-2.5 text-left flex flex-col justify-between transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-200 cursor-pointer rounded-b-panel md:rounded-r-panel md:rounded-bl-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C]"
                >
                  <span className="text-xs font-semibold text-slate-400">
                    {isBn ? 'ফেরা · Return' : 'Return'}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-brand-navy">
                    {isBn ? '+ রিটার্ন যোগ করুন' : '+ Add Return'}
                  </span>
                  <span className="text-xs text-slate-500 truncate">
                    {isBn ? 'ওয়ান-ওয়ে নির্বাচিত' : 'One-way fare'}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Primary action spans the complete width of the search card. */}
            <a
              href={liveFormSearchCode ? liveFormUralWlUrl : genericWlUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              aria-disabled={false}
              data-testid="search-flights-submit-btn"
              onClick={(event) => {
                // An incomplete route still has a valid generic handoff; only real
                // form errors (e.g. an invalid date) may cancel it.
                if (!event.currentTarget.closest('form')?.reportValidity()) {
                  event.preventDefault();
                  return;
                }
                if (originQuery.trim()) {
                  setOriginInfo(effectiveOrigin);
                  setOriginQuery('');
                }
                if (destQuery.trim()) {
                  setDestInfo(effectiveDest);
                  setDestQuery('');
                }
                setActiveDropdown(null);
              }}
              className="group flex min-h-[58px] w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-panel bg-[#F6B73C] px-5 py-3 text-center text-brand-navy shadow-[0_8px_20px_-7px_rgba(246,183,60,0.75)] transition-colors hover:bg-[#f5ad24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 sm:min-h-[62px] sm:flex-row sm:gap-3"
            >
              <div className="flex items-center gap-1.5 font-black text-base tracking-tight">
                <Search size={17} className="shrink-0 stroke-[2.5]" />
                <span>{isBn ? 'ফ্লাইট খুঁজুন' : 'Search Flights'}</span>
{!compactSubmit && (
                  <ArrowRight
                    size={16}
                    className="shrink-0 stroke-[2.5] group-hover:translate-x-0.5 transition-transform"
                  />
                )}
              </div>
{!compactSubmit && (
                <span className="text-xs font-mono font-bold text-brand-navy/80">
                  {effectiveOrigin?.code || '—'} → {effectiveDest?.code || '—'} · {currency}
                </span>
              )}
            </a>
            <p className="text-xs leading-relaxed text-slate-600" role={!liveFormSearchCode ? 'status' : undefined}>
              {!liveFormSearchCode
                ? isBn
                  ? 'রুট অনুযায়ী খোঁজার জন্য আলাদা দুটি বিমানবন্দর ও তারিখ বেছে নিন, অথবা বর্তমান অবস্থায় বিশ্বব্যাপী ফ্লাইট সার্চ খুলুন। রাউন্ড-ট্রিপের জন্য ফেরার তারিখও দিন।'
                  : 'Pick two different airports and dates for a route-specific search, or open the global flight search as it is. A round-trip needs a return date.'
                : isBn
                  ? 'flights.uraltravel.co.uk নতুন ট্যাবে খুলবে। শিশু ও ইনফ্যান্ট থাকলে সার্চ সাইটে যোগ করুন।'
                  : 'Opens flights.uraltravel.co.uk in a new tab. Add children and infants on the flight site.'}
            </p>
        </div>

        {/* LIVE VOICE DICTATION STATUS FEEDBACK PILL + QUICK VOICE ROUTE PRESETS */}
        {voiceFeedback && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-3 px-3.5 py-2.5 rounded-panel text-xs font-semibold flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border transition-[color,background-color,border-color,box-shadow,transform,opacity] ${
              voiceFeedback.type === 'listening'
                ? 'bg-amber-50 border-[#F6B73C] text-brand-navy'
                : voiceFeedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50/80 border-amber-300 text-slate-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <Mic
                size={14}
                className={
                  voiceFeedback.type === 'listening'
                    ? 'text-rose-500 animate-pulse shrink-0'
                    : 'text-brand-navy shrink-0'
                }
              />
              <span>{voiceFeedback.text}</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {['Dhaka to Jeddah', 'Dhaka to Bangkok', 'Dhaka to Kathmandu', 'Dhaka to London'].map(
                (samplePhrase) => (
                  <button
                    key={samplePhrase}
                    type="button"
                    onClick={() => applySpokenTranscript(samplePhrase, 'dest')}
                    className="px-2.5 py-1 rounded-card bg-white hover:bg-brand-navy text-brand-navy hover:text-[#F6B73C] border border-slate-200 text-xs font-mono font-bold transition-colors cursor-pointer"
                  >
                    “{samplePhrase}”
                  </button>
                )
              )}
              <button
                type="button"
                onClick={() => setVoiceFeedback(null)}
                className="ml-1 text-xs font-mono underline opacity-75 hover:opacity-100 cursor-pointer"
              >
                {isBn ? 'বন্ধ করুন' : 'Dismiss'}
              </button>
            </div>
          </div>
        )}

      </form>

      {/* 3. OPTIONAL INLINE RESULTS SECTION (Disabled by default so search opens strictly in a new tab) */}
      {showInlineResults && committedQuery && (
      <div ref={resultsContainerRef} className="p-4 sm:p-6 bg-slate-50/70 space-y-5">
        {/* Loading state feedback when user clicks Search Flights */}
        {isSearching && (
          <div className="bg-white border border-emerald-200 rounded-panel p-6 text-center space-y-3 shadow-xs">
            <div className="w-9 h-9 rounded-full border-3 border-[#07C369] border-t-transparent animate-spin mx-auto" />
            <div className="text-sm font-bold text-slate-900">
              Searching live airline schedules for {originInfo?.city} ({originInfo?.code}) →{' '}
              {destInfo?.city} ({destInfo?.code})...
            </div>
            <p className="text-xs text-slate-500">
              Checking direct & connecting fares, baggage allowances, and visa rules for{' '}
              {formatReadableDate(departDate)}
            </p>
          </div>
        )}

        {/* Active Query Overview Banner */}
        <div
          className={`bg-white border rounded-panel p-4 shadow-2xs transition-[color,background-color,border-color,box-shadow,transform,opacity] ${
            searchCount > 0 ? 'border-emerald-500/50 ring-2 ring-emerald-500/10' : 'border-slate-200'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 size={14} className="text-[#07C369]" />
                  {searchCount > 0
                    ? (isBn ? 'সার্চের তথ্য আপডেট হয়েছে' : 'Search details updated')
                    : (isBn ? 'Provider-এ সার্চের জন্য প্রস্তুত' : 'Ready to search on the provider')}
                </span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-xs text-slate-600 font-medium">
                  {committedQuery.tripType === 'roundtrip' ? 'Round-Trip' : 'One-Way'} ·{' '}
                  {committedQuery.passengers}{' '}
                  {committedQuery.passengers === 1 ? 'Passenger' : 'Passengers'} ·{' '}
                  {committedQuery.cabinClass === 'business' ? 'Business Class' : 'Economy'}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 flex flex-wrap items-center gap-2">
                <span>
                  {committedQuery.origin.city} ({committedQuery.origin.code})
                </span>
                <span className="text-[#07C369]">→</span>
                <span>
                  {committedQuery.destination.city} ({committedQuery.destination.code})
                </span>
                <span className="text-xs font-normal text-slate-500">
                  ({formatReadableDate(committedQuery.departDate)}
                  {committedQuery.tripType === 'roundtrip'
                    ? ` – ${formatReadableDate(committedQuery.returnDate)}`
                    : ''}
                  )
                </span>
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={uralBrandedWlUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-brand-navy hover:bg-slate-800 px-3.5 py-2 rounded-card transition-colors cursor-pointer shadow-2xs"
              >
                <span>{isBn ? 'লাইভ ফ্লাইট সার্চ খুলুন' : 'Open Live Flight Search'}</span>
                <ExternalLink size={13} className="text-[#F6B73C]" />
              </a>
              <a
                href={aviasalesPartnerUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy bg-[#F6B73C]/25 hover:bg-[#F6B73C]/40 px-3 py-2 rounded-card transition-colors cursor-pointer"
              >
                <span>Compare on Aviasales Global</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* 3 Quick Highlight Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3.5">
            {cheapestFlight ? (
              <div className="bg-slate-50 rounded-card p-3 border border-slate-200/60">
                <div className="text-xs font-medium text-slate-500">
                  Lowest Fare Found ({committedQuery.tripType === 'roundtrip' ? 'Round-Trip' : 'One-Way'})
                </div>
                <div className="text-base font-black text-slate-900 mt-0.5 tabular-nums">
                  {formatMoney(cheapestFlight.perPersonBdt)}{' '}
                  <span className="text-xs font-normal text-slate-500">/ person</span>
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {cheapestFlight.airline} · {cheapestFlight.stopText}
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 rounded-card p-3 border border-slate-200/60">
                <div className="text-xs font-medium text-slate-500">
                  {isBn ? 'আপনার সার্চ রুট' : 'Your search route'}
                </div>
                <div className="text-sm font-black text-brand-navy mt-0.5">
                  {committedQuery.origin.code} → {committedQuery.destination.code} ({currency})
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {isBn ? 'Provider-এর results-এ বর্তমান availability দেখুন' : 'Check current availability in provider results'}
                </div>
              </div>
            )}

            {fastestDirectFlight ? (
              <div className="bg-slate-50 rounded-card p-3 border border-slate-200/60">
                <div className="text-xs font-medium text-slate-500">
                  Fastest Flight Option
                </div>
                <div className="text-base font-black text-slate-900 mt-0.5 tabular-nums">
                  {fastestDirectFlight.durationText} ({fastestDirectFlight.stopText})
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {fastestDirectFlight.airline} · Includes {fastestDirectFlight.checkedBag}
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 rounded-card p-3 border border-slate-200/60">
                <div className="text-xs font-medium text-slate-500">
                  Routing & Cabin Options
                </div>
                <div className="text-sm font-black text-slate-900 mt-0.5">
                  Non-Stop, 1-Stop & Multi-Airline
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {committedQuery.cabinClass === 'business' ? 'Business Class' : 'Economy'} · {committedQuery.passengers} {committedQuery.passengers === 1 ? 'Traveler' : 'Travelers'}
                </div>
              </div>
            )}

            <div className="bg-amber-50/70 rounded-card p-3 border border-amber-200/70">
              <div className="text-xs font-semibold text-amber-900">
                Visa & Entry Intelligence
              </div>
              <div className="text-xs font-bold text-slate-900 mt-0.5">
                {routeMeta.visaBadge}
              </div>
              <div className="text-xs text-slate-600 mt-0.5 line-clamp-2">
                {routeMeta.visaNote}
              </div>
            </div>
          </div>
        </div>

        {/* GLOBAL ROUTE LIVE DISPATCH CARD (When route is outside curated Dhaka benchmark table) */}
        {routeMeta.isGlobalLiveOnly && (
          <div className="bg-white border-2 border-brand-navy/15 rounded-panel p-5 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold bg-brand-navy text-[#F6B73C] px-2.5 py-1 rounded-control">
                  <span>Global Live Flight Search Ready · {committedQuery.origin.code} → {committedQuery.destination.code}</span>
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Compare Live {committedQuery.origin.city} ({committedQuery.origin.code}) to {committedQuery.destination.city} ({committedQuery.destination.code}) Fares in {currency}
                </h4>
                <p className="text-xs text-slate-600 max-w-2xl">
                  {isBn
                    ? 'আপনার বেছে নেওয়া রুট, তারিখ, কেবিন ও প্রাপ্তবয়স্কের সংখ্যা নিয়ে URAL-এর ফ্লাইট সার্চ সাইট খুলুন। ফলাফলে ভাড়া ও প্রাপ্যতা যাচাই করুন।'
                    : 'Open URAL’s flight site with your selected route, dates, cabin and adult count. Check fares and availability in the results.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={uralBrandedWlUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="bg-[#07C369] hover:bg-[#06ad5d] text-white font-bold text-xs px-4 py-3 rounded-panel flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span>{isBn ? 'ফুল-স্ক্রিন ফ্লাইট সার্চ' : 'Full-Screen Flight Search'}</span>
                  <ExternalLink size={14} />
                </a>
                <a
                  href={aviasalesPartnerUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="bg-brand-navy hover:bg-slate-800 text-[#F6B73C] font-bold text-xs px-4 py-3 rounded-panel flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span>Aviasales Global ({currency})</span>
                  <ExternalLink size={14} />
                </a>
                <a
                  href={resolvePartnerUrl(AFFILIATE_LINKS.kiwi)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs px-3.5 py-3 rounded-panel flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Kiwi.com Multi-City</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Filter & Sort Controls (Only shown when curated benchmark flights exist) */}
        {computedFlights.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Interactive Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-card w-fit">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-control text-xs font-semibold transition-colors cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Flights ({routeMeta.flights.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('direct')}
              className={`px-3 py-1.5 rounded-control text-xs font-semibold transition-colors cursor-pointer ${
                filterMode === 'direct'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Direct Only ({routeMeta.flights.filter((f) => f.stops === 0).length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('baggage30')}
              className={`px-3 py-1.5 rounded-control text-xs font-semibold transition-colors cursor-pointer ${
                filterMode === 'baggage30'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              30kg+ Baggage
            </button>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <ArrowUpDown size={13} /> Sort by:
            </span>
            <div className="inline-flex items-center bg-slate-200/70 p-1 rounded-card">
              {[
                { id: 'cheapest', label: 'Cheapest First' },
                { id: 'fastest', label: 'Fastest' },
                { id: 'earliest', label: 'Earliest' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSortBy(s.id)}
                  className={`px-2.5 py-1 rounded-control text-xs font-semibold transition-colors cursor-pointer ${
                    sortBy === s.id
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        )}

        {/* Flight Cards List */}
        <div className="space-y-3">
          {computedFlights.map((flight: any) => {
            const isExpanded = expandedFlightId === flight.id;
            const isBookingSelected = selectedBookingFlight?.id === flight.id;

            return (
              <div
                key={flight.id}
                className="bg-white border border-slate-200 hover:border-slate-300 rounded-panel p-4 sm:p-5 shadow-2xs transition-[color,background-color,border-color,box-shadow,transform,opacity]"
              >
                {/* Top Metadata Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-brand-navy">{flight.badge}</span>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <span className="text-slate-600 font-medium">{flight.aircraft}</span>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <span className="text-emerald-700 font-medium">{flight.reliability}</span>
                  </div>
                  <div className="text-slate-500 font-mono text-xs">
                    Flight {flight.flightNo}
                    {committedQuery.tripType === 'roundtrip' ? ` / ${flight.returnFlightNo}` : ''}
                  </div>
                </div>

                {/* Main Schedule + Price Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  {/* Airline Info */}
                  <div className="lg:col-span-3 flex items-center gap-3">
                    <div className="w-11 h-11 rounded-panel bg-brand-navy text-[#F6B73C] font-mono font-black text-sm flex items-center justify-center shrink-0">
                      {flight.airlineCode}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{flight.airline}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {committedQuery.cabinClass === 'business' ? 'Business Class' : 'Economy Class'}
                      </div>
                    </div>
                  </div>

                  {/* Flight Timeline (Outbound & Return if Round-trip) */}
                  <div className="lg:col-span-6 space-y-3">
                    {/* Outbound Leg */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-left min-w-[72px]">
                        <div className="text-base sm:text-lg font-black text-slate-900 tabular-nums">
                          {flight.departTime}
                        </div>
                        <div className="text-xs font-mono font-bold text-slate-500">
                          {committedQuery.origin.code} · Outbound
                        </div>
                      </div>

                      <div className="flex-1 flex flex-col items-center px-2">
                        <span className="text-xs font-semibold text-slate-500">
                          {flight.durationText}
                        </span>
                        <div className="w-full flex items-center gap-1 my-1">
                          <div className="h-[2px] flex-1 bg-slate-300" />
                          <Plane size={14} className="text-[#07C369] shrink-0" />
                          <div className="h-[2px] flex-1 bg-slate-300" />
                        </div>
                        <span
                          className={`text-xs font-semibold ${
                            flight.stops === 0 ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {flight.stopText}
                        </span>
                      </div>

                      <div className="text-right min-w-[72px]">
                        <div className="text-base sm:text-lg font-black text-slate-900 tabular-nums">
                          {flight.arriveTime}
                        </div>
                        <div className="text-xs font-mono font-bold text-slate-500">
                          {committedQuery.destination.code} · Arrival
                        </div>
                      </div>
                    </div>

                    {/* Return Leg (shown when Round-Trip is active) */}
                    {committedQuery.tripType === 'roundtrip' && (
                      <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-slate-100">
                        <div className="text-left min-w-[72px]">
                          <div className="text-sm font-bold text-slate-800 tabular-nums">
                            {flight.returnDepartTime}
                          </div>
                          <div className="text-xs font-mono text-slate-500">
                            {committedQuery.destination.code} · Return
                          </div>
                        </div>

                        <div className="flex-1 flex flex-col items-center px-2">
                          <span className="text-xs text-slate-400">
                            Return ({formatReadableDate(committedQuery.returnDate)})
                          </span>
                          <div className="w-full flex items-center gap-1 my-0.5">
                            <div className="h-[1px] flex-1 bg-slate-200" />
                            <span className="text-xs font-mono text-slate-500">
                              {flight.returnFlightNo}
                            </span>
                            <div className="h-[1px] flex-1 bg-slate-200" />
                          </div>
                        </div>

                        <div className="text-right min-w-[72px]">
                          <div className="text-sm font-bold text-slate-800 tabular-nums">
                            {flight.returnArriveTime}
                          </div>
                          <div className="text-xs font-mono text-slate-500">
                            {committedQuery.origin.code} · Arrival
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Price & Primary CTA */}
                  <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-100 lg:pl-4">
                    <div className="text-left lg:text-right">
                      <div className="text-xl font-black text-brand-navy tabular-nums">
                        {formatMoney(flight.totalBdt)}
                      </div>
                      <div className="text-xs text-slate-500 tabular-nums">
                        {formatSecondaryMoney(flight.totalBdt, flight.totalUsd)} ·{' '}
                        {committedQuery.passengers > 1
                          ? `Total for ${committedQuery.passengers} adults`
                          : committedQuery.tripType === 'roundtrip'
                          ? 'Round-trip incl. taxes'
                          : 'One-way incl. taxes'}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedFlightId(isExpanded ? null : flight.id)
                        }
                        className="px-3 py-2 rounded-card border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <span>Details</span>
                        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedBookingFlight(
                            isBookingSelected ? null : flight
                          )
                        }
                        className="bg-[#07C369] hover:bg-[#06ad5d] text-white px-4 py-2 rounded-card text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                      >
                        <span>Select Flight</span>
                        <ExternalLink size={13} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Included Baggage & Perks Footer */}
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Luggage size={13} className="text-slate-400" />
                      {flight.cabinBag} + <strong>{flight.checkedBag}</strong>
                    </span>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Utensils size={13} className="text-slate-400" />
                      {flight.mealIncluded ? 'Complimentary Meal' : 'Meals Available on Board'}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <span>{flight.refundable}</span>
                  </div>
                </div>

                {/* Expandable Flight Details Drawer */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-slate-200 bg-slate-50 rounded-card p-3.5 text-xs space-y-2">
                    <div className="font-bold text-slate-900">
                      Complete Flight & Baggage Information
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-slate-600">
                      <div>
                        <span className="font-semibold text-slate-800 block">Route & Terminal:</span>
                        {routeMeta.terminalTip}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-800 block">Baggage Policy:</span>
                        {flight.checkedBag} check-in + {flight.cabinBag} hand carry per passenger.
                      </div>
                      <div>
                        <span className="font-semibold text-slate-800 block">Fare Breakdown:</span>
                        Base fare: {formatMoney(Math.round(flight.totalBdt * 0.82))} + Taxes & Carrier Fees:{' '}
                        {formatMoney(Math.round(flight.totalBdt * 0.18))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Inline Partner Booking Panel when user clicks "Select Flight" */}
                {isBookingSelected && (
                  <div className="mt-3 pt-3.5 border-t border-emerald-200 bg-emerald-50/70 rounded-panel p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                        <CheckCircle2 size={15} className="text-[#07C369]" />
                        <span>
                          Ready to Book: {flight.airline} ({flight.flightNo}) ·{' '}
                          {formatMoney(flight.totalBdt)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        Proceed to official Travelpayouts / Aviasales partner checkout for{' '}
                        <strong>
                          {committedQuery.origin.code} → {committedQuery.destination.code}
                        </strong>{' '}
                        on <strong>{formatReadableDate(committedQuery.departDate)}</strong> (Partner ID #{MARKER_ID}).
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto">
                      <a
                        href={uralBrandedWlUrl}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="w-full sm:w-auto bg-[#07C369] hover:bg-[#06ad5d] text-white font-bold text-xs px-4 py-2.5 rounded-card flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                      >
                        <span>{isBn ? 'টিকিট সার্চ ও বুকিং' : 'Search & Book Live Fares'}</span>
                        <ExternalLink size={13} />
                      </a>
                      <a
                        href={aviasalesPartnerUrl}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="w-full sm:w-auto bg-brand-navy hover:bg-slate-800 text-[#F6B73C] font-bold text-xs px-4 py-2.5 rounded-card flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                      >
                        <span>Continue on Aviasales</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Hosted Page-type search opens in a top-level tab. */}
        <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500 border-t border-slate-200/80">
          <div>
            <strong>Booking Tip:</strong> {routeMeta.bestWindow}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={uralBrandedWlUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="text-emerald-700 hover:underline font-semibold inline-flex items-center gap-1"
            >
              <span>{isBn ? 'URAL ফ্লাইট সার্চ খুলুন' : 'Open URAL flight search'}</span>
              <ExternalLink size={11} />
            </a>
          </div>
        </div>

      </div>
      )}
        </div>
      </div>

      {showQuickRoutes && (
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-5">
          <section
            aria-labelledby={`${instanceId}-price-trend-title`}
            className="relative overflow-hidden rounded-panel border border-amber-200/80 bg-gradient-to-br from-white via-white to-amber-50/70 p-5 shadow-sm sm:p-6 lg:col-span-3"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#F6B73C]/10 blur-2xl"
            />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-panel bg-emerald-50 text-emerald-700">
                    <TrendingDown size={17} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    {isBn ? 'নিজের তারিখের বিকল্প তুলনা করুন' : 'Compare your travel-date options'}
                  </span>
                </div>
                <h3
                  id={`${instanceId}-price-trend-title`}
                  className="mt-3 font-serif text-xl font-black tracking-tight text-slate-900 sm:text-2xl"
                >
                  {isBn ? 'তারিখ বদলে বর্তমান ভাড়া দেখুন' : 'Check current fares across dates'}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                  {isBn
                    ? 'আপনার রুট ও তারিখ নিয়ে provider-এর সার্চ খুলুন। সেখানে কাছাকাছি তারিখ, baggage ও মোট checkout price তুলনা করুন।'
                    : 'Open the provider’s search with your route and dates. Compare nearby dates, baggage and complete checkout prices there.'}
                </p>
              </div>
              <span className="inline-flex min-h-8 shrink-0 items-center gap-1.5 self-start rounded-full border border-slate-200 bg-white/85 px-3 py-1 font-mono text-xs font-bold text-brand-navy">
                {effectiveOrigin?.code || '—'}
                <ArrowRight size={12} aria-hidden="true" />
                {effectiveDest?.code || '—'}
                <span className="ml-1 border-l border-slate-200 pl-2 text-slate-500">{currency}</span>
              </span>
            </div>

            <a
              href={liveFormUralWlUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              data-flight-date-comparison
              className="relative mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-panel border border-brand-navy/15 bg-white px-4 py-3 text-sm font-bold text-brand-navy shadow-sm transition-colors hover:border-brand-navy/30 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C] focus-visible:ring-offset-2 sm:w-auto sm:min-w-[240px]"
            >
              <TrendingDown size={16} className="text-emerald-700" aria-hidden="true" />
              <span>{isBn ? 'Provider-এ তারিখ ও ভাড়া তুলনা করুন' : 'Compare dates and fares on the provider'}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </section>

          <section
            aria-labelledby={`${instanceId}-airline-coverage-title`}
            className="relative overflow-hidden rounded-panel bg-brand-navy p-5 text-white shadow-sm sm:p-6 lg:col-span-2"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full border-[24px] border-white/[0.04]"
            />
            <div className="relative">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                <Globe size={15} className="text-[#F6B73C]" aria-hidden="true" />
                <span>{isBn ? 'বিস্তৃত ফ্লাইট তুলনা' : 'Global flight comparison'}</span>
              </div>
              <h3
                id={`${instanceId}-airline-coverage-title`}
                className="mt-4 text-lg font-bold leading-snug text-white"
              >
                <span className="mb-1 block font-mono text-4xl font-black leading-none tracking-tight text-[#F6B73C] sm:text-5xl">
                  {isBn ? '৭২০+' : '720+'}
                </span>
                <span>
                  {isBn
                    ? 'এয়ারলাইন্স ও ট্রাভেল এজেন্সি সরাসরি তুলনা'
                    : 'Global Airlines & OTAs Compared Live'}
                </span>
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                {isBn
                  ? 'আপনার নির্বাচিত রুটের জন্য ফ্লাইট অপশন তুলনা করুন।'
                  : 'Compare flight options for the route you selected above.'}
              </p>

              <div className="mt-5 space-y-3 border-t border-white/15 pt-4">
                {onOpenPriceAlert && (
                  <button
                    type="button"
                    onClick={() => onOpenPriceAlert(effectiveDest?.city)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-card text-xs font-semibold text-white transition-colors hover:text-[#F6B73C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C]"
                  >
                    <Bell size={14} className="text-[#F6B73C]" aria-hidden="true" />
                    <span>{isBn ? 'ভাড়া কমার অ্যালার্ট' : 'Track Fare Drops'}</span>
                  </button>
                )}
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
                  <a
                    href={resolvePartnerUrl(AFFILIATE_LINKS.klookHotels)}
                    data-affiliate-placement="flight_widget_hotel_collection"
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex min-h-8 items-center gap-1 text-slate-200 transition-colors hover:text-white"
                  >
                    <span>
                      {isBn ? "Klook হোটেল তালিকা" : "Klook hotel collection"}
                    </span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                  <a
                    href={resolvePartnerUrl(AFFILIATE_LINKS.klook)}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex min-h-8 items-center gap-1 text-slate-200 transition-colors hover:text-white"
                  >
                    <span>
                      {isBn
                        ? `${destCityLabel} ট্যুর (Klook)`
                        : `${destCityLabel} Tours (Klook)`}
                    </span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                  <a
                    href={goCityPlacementUrl("widget_offer_row")}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex min-h-8 items-center gap-1 text-slate-200 transition-colors hover:text-white"
                  >
                    <span>
                      {isBn
                        ? 'অল-ইনক্লুসিভ সিটি পাস (Go City)'
                        : 'All-Inclusive City Pass (Go City)'}
                    </span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                  <a
                    href={resolvePartnerUrl(AFFILIATE_LINKS.kiwi)}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex min-h-8 items-center gap-1 text-slate-200 transition-colors hover:text-white"
                  >
                    <span>
                      {isBn
                        ? 'মাল্টি-সিটি / ওপেন-জ (Kiwi.com)'
                        : 'Multi-City / Open-Jaw (Kiwi.com)'}
                    </span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                </div>
                <p className="text-xs leading-relaxed text-slate-400">
                  {isBn
                    ? "Klook-এর হোটেল লিংক সাধারণ তালিকা খোলে—লাইভ কোট নয়; গন্তব্য, তারিখ ও অতিথি আবার দিন। যোগ্য বুকিংয়ে URAL কমিশন পেতে পারে।"
                    : "Klook opens a general hotel collection—not a live quote. Re-enter destination, dates and guests. URAL may earn commission on qualifying bookings."}
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
