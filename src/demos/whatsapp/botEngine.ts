export type BotStep =
  | 'greeting'
  | 'name'
  | 'service'
  | 'date'
  | 'time'
  | 'pickup'
  | 'destination'
  | 'group_size'
  | 'vehicle_suggestion'
  | 'hire_vehicle_size'
  | 'hire_duration'
  | 'hire_quote'
  | 'quote'
  | 'confirm'
  | 'done';

export interface BookingSession {
  step: BotStep;
  name: string;
  service: string;
  date: string;
  time: string;
  pickup: string;
  destination: string;
  groupSize: number;
}

export interface QuickReply {
  label: string;
  value: string;
}

export interface BotMessage {
  id: string;
  from: 'bot' | 'user';
  text: string;
  timestamp: Date;
  quickReplies?: QuickReply[];
}

// Knowledge base — intercepts questions about Capricorn Tours at any step
export function checkFAQ(input: string): string | null {
  const lower = input.toLowerCase().trim();

  // Skip known quick-reply values so they aren't intercepted
  const knownValues = [
    'Book a Trip', 'View Fleet', 'Contact', 'confirm', 'change',
    'confirm_vehicle', 'more_info', 'Airport Transfer', 'Peninsula Day Tour',
    'Winelands Tour', 'City Tour', 'Corporate Event', 'Vehicle Hire', 'Custom Trip',
    'Half Day', 'Full Day', 'Multi-Day',
  ];
  if (knownValues.some(v => input === v)) return null;

  // Company overview
  if (
    (lower.includes('what') && (lower.includes('capricorn') || lower.includes('you do') || lower.includes('company') || lower.includes('business'))) ||
    lower === 'about' || lower.startsWith('who are')
  ) {
    return `*About Capricorn Tours* 🚌\n\nWe are a Cape Town-based ground transport and tour operator. We specialise in:\n\n✈️ Airport transfers\n🏝️ Peninsula & Cape Point day tours\n🍷 Winelands tours (Franschhoek, Stellenbosch)\n🏢 Corporate & event transport\n🎒 Custom private charters\n🚗 Self-drive vehicle hire\n\nModern, fully licensed fleet — 1-pax VIP vehicles up to 52-seat coaches. Professional drivers. Available 24/7. 🙌\n\nAnything else you'd like to know?`;
  }

  // Services
  if (lower.includes('service') || lower.includes('what do you offer') || lower.includes('what can you do') || lower.includes('do you do')) {
    return `*Our Services* 🚌\n\n✈️ *Airport Transfers* — Cape Town International & all hotels\n🏝️ *Peninsula Day Tour* — Cape Point, Boulders Beach, Chapman's Peak\n🍷 *Winelands Tours* — Franschhoek & Stellenbosch\n🌆 *City Tours* — Table Mountain, Bo-Kaap, V&A Waterfront\n🏢 *Corporate & Event Transport* — conferences, functions, team builds\n🚗 *Vehicle Hire (Self-Drive)* — film crews, events, overflow\n🎒 *Custom Private Charters* — any route, any time\n\nAll trips include professional, licensed drivers. 🙌`;
  }

  // Fleet / vehicles
  if (lower.includes('fleet') || lower.includes('vehicle') || (lower.includes('what') && lower.includes('car')) || lower.includes('minibus') || lower.includes('coach') || lower.includes('bus')) {
    return `*Our Fleet* 🚌\n\n🚗 *BMW X3 M50* — VIP, 1–3 pax\n🚐 *Hyundai Staria* — 9 seats, small groups\n🚌 *Toyota Quantum 14-seater* — most popular transfer\n🚌 *Mercedes Sprinter 22* — mid-size groups & tours\n🚎 *Higer Coach 32-seater* — larger groups\n🚌 *Yutong Coach 38-seater* — school & tour groups\n🚍 *Irizar i6s 52-seater* — major events & charters\n\nAll air-conditioned, fully insured, PDP-licensed drivers. ✅`;
  }

  // Pricing
  if (lower.includes('price') || lower.includes('cost') || lower.includes('how much') || lower.includes('rate') || lower.includes('charge') || lower.includes('fee') || lower.includes('afford')) {
    return `*Approximate Pricing* 💰\n\n✈️ Airport Transfer: from *R850* (solo) to *R3,200+* (groups)\n🏝️ Peninsula Day Tour: *R1,800 – R4,500*\n🍷 Winelands Tour: *R1,800 – R4,500*\n🏢 Corporate / Hourly: from *R850/hour*\n🚗 Self-Drive Hire: from *R1,200* (half day)\n\nExact pricing depends on group size and vehicle. Start a booking below for an instant quote! 😊`;
  }

  // Contact
  if (lower.includes('contact') || lower.includes('phone') || lower.includes('call') || lower.includes('email') || lower.includes('whatsapp number') || lower.includes('reach you')) {
    return `📞 *Contact Capricorn Tours*\n\nMain: *081 741 6700*\nOffice: 066 267 8877\nEmergency: 060 974 0733\n\n📧 capricorn.tours1@gmail.com\n\nAvailable 24/7 for urgent bookings and emergencies! 🙌\n\nOr use this chat for an instant quote. 😊`;
  }

  // Areas covered
  if (lower.includes('where') || lower.includes('area') || lower.includes('location') || lower.includes('based') || lower.includes('cover') || lower.includes('operate') || lower.includes('go to') || lower.includes('travel to')) {
    return `📍 *Areas We Serve*\n\nBased in *Cape Town*, we operate across:\n\n🏙️ Cape Town CBD & City Bowl\n🌊 V&A Waterfront, Sea Point, Green Point\n✈️ Cape Town International Airport\n🏔️ Table Mountain & Signal Hill\n🦭 Cape Point & Boulders Beach\n🍷 Franschhoek, Stellenbosch, Paarl\n🏖️ False Bay & Simon's Town\n🌿 Constantia & Southern Suburbs\n\nLonger routes (Hermanus, Garden Route) — call *081 741 6700*. 🙌`;
  }

  // Availability / hours
  if ((lower.includes('hour') || lower.includes('open') || lower.includes('available') || lower.includes('24/7') || lower.includes('night') || lower.includes('early morning'))) {
    return `⏰ *Availability*\n\nCapricorn Tours operates *24/7* — including:\n\n🌙 Late-night airport arrivals\n🌅 Early morning departures (4am pickups available)\n📅 Weekends & public holidays\n🎄 Festive season\n\nFor urgent bookings, call *081 741 6700* directly. 📞\n\nThis bot is also available around the clock. 🤖`;
  }

  // About / experience / history
  if (lower.includes('about') || lower.includes('experience') || lower.includes('how long') || lower.includes('licensed') || lower.includes('registered') || lower.includes('trust')) {
    return `*About Capricorn Tours* 🌟\n\nA Cape Town-owned and operated transport company. We pride ourselves on:\n\n✅ Professional drivers with PDP certification\n✅ Modern, well-maintained fleet\n✅ 24/7 availability including public holidays\n✅ Transparent pricing — no surprises\n✅ Personal service, not an anonymous app\n\nFrom solo airport runs to full corporate event fleets — we handle it all. 🙌`;
  }

  return null;
}

export function getBotGreeting(): string {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return `${greeting}! 👋 Welcome to *Capricorn Tours*.\n\nI'm your booking assistant. I can help you arrange safe, reliable transport across Cape Town and surrounds.\n\nWhat would you like to do?`;
}

export function getQuickRepliesForStep(step: BotStep, session: Partial<BookingSession>): QuickReply[] {
  switch (step) {
    case 'greeting':
      return [
        { label: '📅 Book a Trip', value: 'Book a Trip' },
        { label: '🚌 View Our Fleet', value: 'View Fleet' },
        { label: '📞 Contact Us', value: 'Contact' },
      ];
    case 'service':
      return [
        { label: '✈️ Airport Transfer', value: 'Airport Transfer' },
        { label: '🏝️ Peninsula Day Tour', value: 'Peninsula Day Tour' },
        { label: '🍷 Winelands Tour', value: 'Winelands Tour' },
        { label: '🌆 City Tour', value: 'City Tour' },
        { label: '🏢 Corporate / Event', value: 'Corporate Event' },
        { label: '🚗 Hire a Vehicle (Self-Drive)', value: 'Vehicle Hire' },
        { label: '🎒 Custom Trip', value: 'Custom Trip' },
      ];
    case 'hire_vehicle_size':
      return [
        { label: '🚗 Small (1–8 pax)', value: 'Small Vehicle (Staria 9-seater)' },
        { label: '🚌 Medium (9–14 pax)', value: 'Medium Vehicle (Quantum 14-seater)' },
        { label: '🚌 Large (15–22 pax)', value: 'Large Vehicle (Sprinter 22-seater)' },
        { label: '🚎 Coach (22–52 pax)', value: 'Coach (22–52 seater)' },
      ];
    case 'hire_duration':
      return [
        { label: '⏰ Half Day (4 hrs) — from R1,200', value: 'Half Day' },
        { label: '☀️ Full Day (8 hrs) — from R2,000', value: 'Full Day' },
        { label: '📅 Multi-Day — from R1,800/day', value: 'Multi-Day' },
      ];
    case 'date':
      const today = new Date();
      const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
      const dayAfter = new Date(today); dayAfter.setDate(today.getDate() + 2);
      return [
        { label: 'Today', value: today.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long' }) },
        { label: 'Tomorrow', value: tomorrow.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long' }) },
        { label: dayAfter.toLocaleDateString('en-ZA', { weekday: 'long' }), value: dayAfter.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long' }) },
      ];
    case 'time':
      return [
        { label: '🌅 Morning (6–10am)', value: '08:00' },
        { label: '☀️ Late morning (10–12)', value: '10:00' },
        { label: '🌞 Afternoon (12–3pm)', value: '13:00' },
        { label: '🌆 Late afternoon (3–6)', value: '15:00' },
        { label: '🌙 Evening (6pm+)', value: '18:00' },
      ];
    case 'pickup':
      if (session.service === 'Airport Transfer') {
        return [
          { label: '✈️ Cape Town International', value: 'Cape Town International Airport' },
          { label: '🏨 V&A Waterfront Hotels', value: 'V&A Waterfront Hotel Zone' },
          { label: '🏙️ Cape Town City Centre', value: 'Cape Town City Centre' },
          { label: '🌊 Sea Point / Green Point', value: 'Sea Point / Green Point' },
        ];
      }
      return [
        { label: '🏨 V&A Waterfront', value: 'V&A Waterfront' },
        { label: '🌊 Sea Point', value: 'Sea Point' },
        { label: '🏙️ City Centre / CBD', value: 'Cape Town City Centre' },
        { label: '🏡 Southern Suburbs', value: 'Southern Suburbs' },
        { label: '✈️ Airport', value: 'Cape Town International Airport' },
      ];
    case 'destination':
      if (session.service === 'Airport Transfer') {
        return [
          { label: '✈️ Cape Town International', value: 'Cape Town International Airport' },
          { label: '🏨 V&A Waterfront Hotels', value: 'V&A Waterfront Hotel Zone' },
          { label: '🏙️ City Centre', value: 'Cape Town City Centre' },
          { label: '🌊 Sea Point / Camps Bay', value: 'Sea Point / Camps Bay' },
          { label: '🏡 Southern Suburbs', value: 'Southern Suburbs' },
        ];
      }
      return [
        { label: '🦭 Cape Point', value: 'Cape Point Nature Reserve' },
        { label: '🍷 Franschhoek', value: 'Franschhoek Wine Valley' },
        { label: '🍷 Stellenbosch', value: 'Stellenbosch' },
        { label: '🏔️ Table Mountain', value: 'Table Mountain' },
        { label: '🏖️ Boulders Beach', value: "Boulders Beach, Simon's Town" },
      ];
    case 'group_size':
      return [
        { label: '1 person', value: '1' },
        { label: '2–4 people', value: '3' },
        { label: '5–8 people', value: '6' },
        { label: '9–13 people', value: '11' },
        { label: '14–21 people', value: '16' },
        { label: '22–38 people', value: '25' },
        { label: '39+ people', value: '45' },
      ];
    case 'vehicle_suggestion':
      return [
        { label: '✅ Sounds great!', value: 'confirm_vehicle' },
        { label: '❓ Tell me more', value: 'more_info' },
      ];
    case 'quote':
      return [
        { label: '✅ Confirm Booking', value: 'confirm' },
        { label: '✏️ Change Details', value: 'change' },
      ];
    default:
      return [];
  }
}

export function getBotResponseForStep(step: BotStep, userInput: string, _session: BookingSession): { message: string; nextStep: BotStep } {
  switch (step) {
    case 'greeting':
      if (userInput.toLowerCase().includes('fleet') || userInput === 'View Fleet') {
        return {
          message: `Here's our fleet 🚌:\n\n🚗 *BMW X3 M50* — VIP, 1–3 pax\n🚐 *Hyundai Staria* — 9 seats\n🚌 *Toyota Quantum* — 14 seats\n🚌 *Mercedes Sprinter* — 22 seats\n🚎 *Higer Coach* — 32 seats\n🚎 *Yutong Coach* — 38 seats\n🚍 *Irizar i6s* — 52 seats\n\nAll vehicles are fully licensed, air-conditioned, and operated by professional drivers.\n\nReady to book?`,
          nextStep: 'service',
        };
      }
      if (userInput === 'Contact') {
        return {
          message: `📞 *Capricorn Tours Contact Details*\n\nMain Office: *081 741 6700*\nWork Office: 066 267 8877\nEmergency: 060 974 0733\n\nEmail: capricorn.tours1@gmail.com\n\nWe're here 24/7 for emergencies! 🙌\n\nAnything else I can help with?`,
          nextStep: 'service',
        };
      }
      return { message: `Lekker! Let's get you sorted. 🙌\n\nWhat type of service are you looking for?`, nextStep: 'service' };

    case 'service':
      if (userInput === 'Vehicle Hire') {
        return {
          message: `Vehicle hire — no problem! 🚗\n\nWe offer self-drive hire for film crews, events, and overflow needs.\n\nWhat size vehicle do you need?`,
          nextStep: 'hire_vehicle_size',
        };
      }
      return {
        message: `*${userInput}* — great choice! 👍\n\nWhat date do you need transport?\n\n_(Tap a button below or type a specific date, e.g. *15 April*)_`,
        nextStep: 'date',
      };

    case 'hire_vehicle_size':
      return {
        message: `*${userInput}* — noted! 🚌\n\nHow long do you need it for?`,
        nextStep: 'hire_duration',
      };

    case 'hire_duration': {
      const prices: Record<string, string> = {
        'Half Day': 'R1,200 – R1,800',
        'Full Day': 'R2,000 – R2,800',
        'Multi-Day': 'R1,800/day',
      };
      const price = prices[userInput] || 'R2,000';
      return {
        message: `Lekker! Here's your vehicle hire quote:\n\n🚗 *Self-Drive Vehicle Hire*\n📅 Duration: *${userInput}*\n💰 Rate: *${price}*\n\nIncludes: fuel-efficient vehicle, valid SA driver's licence required, delivery available in Cape Town.\n\nShall I confirm this hire request?`,
        nextStep: 'confirm',
      };
    }

    case 'date':
      return {
        message: `Got it — *${userInput}* ✅\n\nWhat time do you need pickup?`,
        nextStep: 'time',
      };

    case 'time':
      const timeLabel = userInput.includes(':') ? userInput : userInput;
      return {
        message: `Pickup at *${timeLabel}* — noted! ⏰\n\nWhere are we picking you up from?`,
        nextStep: 'pickup',
      };

    case 'pickup':
      return {
        message: `Pickup from *${userInput}* 📍\n\nAnd where are you heading?`,
        nextStep: 'destination',
      };

    case 'destination':
      return {
        message: `Great! Heading to *${userInput}* 🏁\n\nHow many passengers will be travelling?`,
        nextStep: 'group_size',
      };

    case 'group_size':
      return {
        message: '',  // Handled separately with vehicle suggestion
        nextStep: 'vehicle_suggestion',
      };

    case 'vehicle_suggestion':
      if (userInput === 'confirm_vehicle' || userInput.toLowerCase().includes('great') || userInput.toLowerCase().includes('good')) {
        return {
          message: `Perfect! Let me put together your quote... 💼`,
          nextStep: 'quote',
        };
      }
      return {
        message: `No problem! Here's a full summary before we confirm.\n\nLet me prepare your quote.`,
        nextStep: 'quote',
      };

    case 'quote':
      if (userInput === 'confirm' || userInput.toLowerCase().includes('confirm')) {
        return { message: '', nextStep: 'confirm' };
      }
      return {
        message: `No problem — feel free to call us on *081 741 6700* to discuss any changes.\n\nWould you still like to confirm this booking?`,
        nextStep: 'quote',
      };

    default:
      return { message: `Got it!`, nextStep: step };
  }
}
