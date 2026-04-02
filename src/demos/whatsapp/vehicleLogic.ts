export interface VehicleSuggestion {
  name: string;
  emoji: string;
  capacity: string;
  priceRange: string;
  priceMin: number;
  description: string;
}

export function suggestVehicle(groupSize: number): VehicleSuggestion {
  if (groupSize === 1) {
    return {
      name: 'BMW X3 M50 (VIP)',
      emoji: '🚗',
      capacity: '1–3 passengers',
      priceRange: 'R850 – R1,200',
      priceMin: 850,
      description: 'Premium VIP experience. Ideal for executives, special occasions, or solo travellers who want comfort.',
    };
  } else if (groupSize <= 3) {
    return {
      name: 'BMW X3 M50 (VIP)',
      emoji: '🚗',
      capacity: '1–3 passengers',
      priceRange: 'R950 – R1,400',
      priceMin: 950,
      description: 'Premium VIP comfort for small groups. Air-conditioned, professional driver.',
    };
  } else if (groupSize <= 8) {
    return {
      name: 'Hyundai Staria (9-Seater)',
      emoji: '🚐',
      capacity: 'Up to 9 passengers',
      priceRange: 'R1,200 – R1,800',
      priceMin: 1200,
      description: 'Modern, spacious MPV. Perfect for small groups, family trips, or small corporate transfers.',
    };
  } else if (groupSize <= 13) {
    return {
      name: 'Toyota Quantum (14-Seater)',
      emoji: '🚌',
      capacity: 'Up to 14 passengers',
      priceRange: 'R1,800 – R2,600',
      priceMin: 1800,
      description: 'Our most popular vehicle for medium groups. Comfortable, reliable, and great value.',
    };
  } else if (groupSize <= 21) {
    return {
      name: 'Mercedes Sprinter (22-Seater)',
      emoji: '🚌',
      capacity: 'Up to 22 passengers',
      priceRange: 'R2,800 – R4,000',
      priceMin: 2800,
      description: 'European comfort and style for larger groups. Air-conditioned, ample luggage space.',
    };
  } else if (groupSize <= 32) {
    return {
      name: '32-Seater Higer Coach',
      emoji: '🚎',
      capacity: 'Up to 32 passengers',
      priceRange: 'R4,500 – R6,500',
      priceMin: 4500,
      description: 'Mid-size coach ideal for large groups, school outings, and corporate events.',
    };
  } else if (groupSize <= 38) {
    return {
      name: '38-Seater Yutong Coach',
      emoji: '🚎',
      capacity: 'Up to 38 passengers',
      priceRange: 'R5,500 – R7,500',
      priceMin: 5500,
      description: 'Full-size coach with reclining seats. Great for long trips and large tour groups.',
    };
  } else {
    return {
      name: 'Irizar i6s (52-Seater)',
      emoji: '🚍',
      capacity: 'Up to 52 passengers',
      priceRange: 'R7,000 – R10,000',
      priceMin: 7000,
      description: 'Our flagship coach. Premium seating, full A/C, luggage hold. Perfect for large inbound groups.',
    };
  }
}

export function generateBookingRef(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = 'CT-';
  for (let i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
  return ref;
}
