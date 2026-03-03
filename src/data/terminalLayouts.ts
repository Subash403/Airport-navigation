import { TerminalLayout } from '@/types/airport';

// ── T1: Regional Hub — Linear corridor layout ──
function t1Layout(): TerminalLayout {
  return {
    terminalId: 'T1',
    locations: [
      { id: 'entrance', name: 'Main Entrance', type: 'entrance', x: 390, y: 540, width: 85, height: 40 },
      { id: 'checkin', name: 'Check-in Hall', type: 'checkin', x: 380, y: 440, width: 105, height: 40 },
      { id: 'security', name: 'Security Check', type: 'security', x: 390, y: 340, width: 85, height: 40 },
      { id: 'gate-1', name: 'Gate A1', type: 'boarding-gate', x: 140, y: 80, width: 75, height: 42 },
      { id: 'gate-2', name: 'Gate A2', type: 'boarding-gate', x: 380, y: 80, width: 75, height: 42 },
      { id: 'gate-3', name: 'Gate A3', type: 'boarding-gate', x: 620, y: 80, width: 75, height: 42 },
      { id: 'shop-1', name: 'News & Books', type: 'shop', x: 130, y: 240, width: 70, height: 35 },
      { id: 'shop-2', name: 'Travel Gear', type: 'shop', x: 250, y: 240, width: 70, height: 35 },
      { id: 'shop-3', name: 'Snack Bar', type: 'shop', x: 530, y: 240, width: 70, height: 35 },
      { id: 'shop-4', name: 'Gift Shop', type: 'shop', x: 650, y: 240, width: 70, height: 35 },
      { id: 'shop-5', name: 'Coffee House', type: 'shop', x: 390, y: 240, width: 70, height: 35 },
      { id: 'food-court', name: 'Food Court', type: 'food-court', x: 640, y: 400, width: 95, height: 48 },
      { id: 'restroom-1', name: 'Restrooms', type: 'restroom', x: 130, y: 400, width: 70, height: 35 },
    ],
    paths: [
      { from: 'entrance', to: 'checkin' },
      { from: 'checkin', to: 'security' },
      { from: 'security', to: 'gate-1', waypoints: [{ x: 432, y: 320 }, { x: 177, y: 320 }, { x: 177, y: 122 }] },
      { from: 'security', to: 'gate-2', waypoints: [{ x: 432, y: 320 }, { x: 417, y: 122 }] },
      { from: 'security', to: 'gate-3', waypoints: [{ x: 432, y: 320 }, { x: 657, y: 320 }, { x: 657, y: 122 }] },
      { from: 'security', to: 'shop-1', waypoints: [{ x: 432, y: 300 }, { x: 165, y: 275 }] },
      { from: 'security', to: 'shop-2', waypoints: [{ x: 432, y: 300 }, { x: 285, y: 275 }] },
      { from: 'security', to: 'shop-3', waypoints: [{ x: 432, y: 300 }, { x: 565, y: 275 }] },
      { from: 'security', to: 'shop-4', waypoints: [{ x: 432, y: 300 }, { x: 685, y: 275 }] },
      { from: 'security', to: 'shop-5' },
      { from: 'checkin', to: 'food-court', waypoints: [{ x: 500, y: 460 }, { x: 687, y: 424 }] },
      { from: 'checkin', to: 'restroom-1', waypoints: [{ x: 350, y: 460 }, { x: 165, y: 417 }] },
    ],
  };
}

// ── T2: Express — Compact Y-shaped layout ──
function t2Layout(): TerminalLayout {
  return {
    terminalId: 'T2',
    locations: [
      { id: 'entrance', name: 'Express Entry', type: 'entrance', x: 380, y: 550, width: 80, height: 38 },
      { id: 'checkin', name: 'Quick Check-in', type: 'checkin', x: 370, y: 450, width: 100, height: 38 },
      { id: 'security', name: 'Fast Security', type: 'security', x: 380, y: 350, width: 80, height: 38 },
      { id: 'gate-1', name: 'Gate B1', type: 'boarding-gate', x: 120, y: 100, width: 80, height: 42 },
      { id: 'gate-2', name: 'Gate B2', type: 'boarding-gate', x: 380, y: 70, width: 80, height: 42 },
      { id: 'gate-3', name: 'Gate B3', type: 'boarding-gate', x: 640, y: 100, width: 80, height: 42 },
      { id: 'shop-1', name: 'Waiting Area', type: 'shop', x: 150, y: 270, width: 65, height: 32 },
      { id: 'shop-2', name: 'Electronics', type: 'shop', x: 270, y: 220, width: 65, height: 32 },
      { id: 'shop-3', name: 'Fashion', type: 'shop', x: 500, y: 220, width: 65, height: 32 },
      { id: 'shop-4', name: 'Pharmacy', type: 'shop', x: 620, y: 270, width: 65, height: 32 },
      { id: 'shop-5', name: 'Cafe', type: 'shop', x: 380, y: 250, width: 65, height: 32 },
      { id: 'food-court', name: 'Quick Bites', type: 'food-court', x: 620, y: 420, width: 90, height: 45 },
      { id: 'restroom-1', name: 'Restrooms', type: 'restroom', x: 130, y: 420, width: 65, height: 32 },
    ],
    paths: [
      { from: 'entrance', to: 'checkin' },
      { from: 'checkin', to: 'security' },
      { from: 'security', to: 'gate-1', waypoints: [{ x: 420, y: 300 }, { x: 200, y: 250 }, { x: 160, y: 142 }] },
      { from: 'security', to: 'gate-2', waypoints: [{ x: 420, y: 300 }, { x: 420, y: 112 }] },
      { from: 'security', to: 'gate-3', waypoints: [{ x: 420, y: 300 }, { x: 640, y: 250 }, { x: 680, y: 142 }] },
      { from: 'security', to: 'shop-1', waypoints: [{ x: 420, y: 300 }, { x: 182, y: 286 }] },
      { from: 'security', to: 'shop-2', waypoints: [{ x: 420, y: 300 }, { x: 302, y: 252 }] },
      { from: 'security', to: 'shop-3', waypoints: [{ x: 420, y: 300 }, { x: 532, y: 252 }] },
      { from: 'security', to: 'shop-4', waypoints: [{ x: 420, y: 300 }, { x: 652, y: 286 }] },
      { from: 'security', to: 'shop-5' },
      { from: 'checkin', to: 'food-court', waypoints: [{ x: 500, y: 470 }, { x: 665, y: 442 }] },
      { from: 'checkin', to: 'restroom-1', waypoints: [{ x: 340, y: 470 }, { x: 162, y: 436 }] },
    ],
  };
}

// ── T3: Commuter — Circular hub layout ──
function t3Layout(): TerminalLayout {
  return {
    terminalId: 'T3',
    locations: [
      { id: 'entrance', name: 'South Entrance', type: 'entrance', x: 380, y: 540, width: 80, height: 38 },
      { id: 'checkin', name: 'Check-in Kiosks', type: 'checkin', x: 370, y: 430, width: 100, height: 38 },
      { id: 'security', name: 'Security Zone', type: 'security', x: 380, y: 320, width: 80, height: 38 },
      { id: 'gate-1', name: 'Gate C1', type: 'boarding-gate', x: 200, y: 120, width: 75, height: 42 },
      { id: 'gate-2', name: 'Gate C2', type: 'boarding-gate', x: 380, y: 80, width: 75, height: 42 },
      { id: 'gate-3', name: 'Gate C3', type: 'boarding-gate', x: 560, y: 120, width: 75, height: 42 },
      { id: 'shop-1', name: 'Bookworm', type: 'shop', x: 140, y: 250, width: 65, height: 32 },
      { id: 'shop-2', name: 'Tech Zone', type: 'shop', x: 260, y: 210, width: 65, height: 32 },
      { id: 'shop-3', name: 'Apparel', type: 'shop', x: 510, y: 210, width: 65, height: 32 },
      { id: 'shop-4', name: 'Souvenir Corner', type: 'shop', x: 630, y: 250, width: 65, height: 32 },
      { id: 'shop-5', name: 'Quick Pharmacy', type: 'shop', x: 380, y: 230, width: 65, height: 32 },
      { id: 'food-court', name: 'Diner Hub', type: 'food-court', x: 630, y: 370, width: 90, height: 45 },
      { id: 'restroom-1', name: 'Restrooms', type: 'restroom', x: 130, y: 370, width: 65, height: 32 },
    ],
    paths: [
      { from: 'entrance', to: 'checkin' },
      { from: 'checkin', to: 'security' },
      { from: 'security', to: 'gate-1', waypoints: [{ x: 420, y: 280 }, { x: 237, y: 200 }, { x: 237, y: 162 }] },
      { from: 'security', to: 'gate-2', waypoints: [{ x: 420, y: 280 }, { x: 417, y: 122 }] },
      { from: 'security', to: 'gate-3', waypoints: [{ x: 420, y: 280 }, { x: 597, y: 200 }, { x: 597, y: 162 }] },
      { from: 'security', to: 'shop-1', waypoints: [{ x: 420, y: 280 }, { x: 172, y: 266 }] },
      { from: 'security', to: 'shop-2', waypoints: [{ x: 420, y: 280 }, { x: 292, y: 242 }] },
      { from: 'security', to: 'shop-3', waypoints: [{ x: 420, y: 280 }, { x: 542, y: 242 }] },
      { from: 'security', to: 'shop-4', waypoints: [{ x: 420, y: 280 }, { x: 662, y: 266 }] },
      { from: 'security', to: 'shop-5' },
      { from: 'checkin', to: 'food-court', waypoints: [{ x: 500, y: 450 }, { x: 675, y: 392 }] },
      { from: 'checkin', to: 'restroom-1', waypoints: [{ x: 340, y: 450 }, { x: 162, y: 386 }] },
    ],
  };
}

// ── T4: Charter — Wide U-shaped layout ──
function t4Layout(): TerminalLayout {
  return {
    terminalId: 'T4',
    locations: [
      { id: 'entrance', name: 'Charter Entrance', type: 'entrance', x: 380, y: 550, width: 80, height: 38 },
      { id: 'checkin', name: 'VIP Check-in', type: 'checkin', x: 370, y: 460, width: 100, height: 38 },
      { id: 'security', name: 'Private Security', type: 'security', x: 380, y: 360, width: 80, height: 38 },
      { id: 'gate-1', name: 'Gate D1', type: 'boarding-gate', x: 120, y: 90, width: 80, height: 45 },
      { id: 'gate-2', name: 'Gate D2', type: 'boarding-gate', x: 380, y: 90, width: 80, height: 45 },
      { id: 'gate-3', name: 'Gate D3', type: 'boarding-gate', x: 640, y: 90, width: 80, height: 45 },
      { id: 'shop-1', name: 'Luxury Store', type: 'shop', x: 120, y: 240, width: 70, height: 35 },
      { id: 'shop-2', name: 'Watch Gallery', type: 'shop', x: 120, y: 310, width: 70, height: 35 },
      { id: 'shop-3', name: 'Art Gallery', type: 'shop', x: 650, y: 240, width: 70, height: 35 },
      { id: 'shop-4', name: 'Fine Wines', type: 'shop', x: 650, y: 310, width: 70, height: 35 },
      { id: 'shop-5', name: 'Cigar Lounge', type: 'shop', x: 380, y: 260, width: 70, height: 35 },
      { id: 'food-court', name: 'Bistro', type: 'food-court', x: 640, y: 430, width: 90, height: 45 },
      { id: 'restroom-1', name: 'Restrooms', type: 'restroom', x: 120, y: 430, width: 65, height: 35 },
    ],
    paths: [
      { from: 'entrance', to: 'checkin' },
      { from: 'checkin', to: 'security' },
      { from: 'security', to: 'gate-1', waypoints: [{ x: 420, y: 320 }, { x: 160, y: 200 }, { x: 160, y: 135 }] },
      { from: 'security', to: 'gate-2', waypoints: [{ x: 420, y: 320 }, { x: 420, y: 135 }] },
      { from: 'security', to: 'gate-3', waypoints: [{ x: 420, y: 320 }, { x: 680, y: 200 }, { x: 680, y: 135 }] },
      { from: 'security', to: 'shop-1', waypoints: [{ x: 420, y: 320 }, { x: 155, y: 257 }] },
      { from: 'security', to: 'shop-2', waypoints: [{ x: 420, y: 320 }, { x: 155, y: 327 }] },
      { from: 'security', to: 'shop-3', waypoints: [{ x: 420, y: 320 }, { x: 685, y: 257 }] },
      { from: 'security', to: 'shop-4', waypoints: [{ x: 420, y: 320 }, { x: 685, y: 327 }] },
      { from: 'security', to: 'shop-5' },
      { from: 'checkin', to: 'food-court', waypoints: [{ x: 500, y: 479 }, { x: 685, y: 452 }] },
      { from: 'checkin', to: 'restroom-1', waypoints: [{ x: 340, y: 479 }, { x: 152, y: 447 }] },
    ],
  };
}

// ── T5: Long Haul — Large L-shaped international terminal ──
function t5Layout(): TerminalLayout {
  return {
    terminalId: 'T5',
    locations: [
      { id: 'entrance', name: 'Grand Entrance', type: 'entrance', x: 390, y: 560, width: 85, height: 40 },
      { id: 'checkin', name: 'Check-in Counters', type: 'checkin', x: 380, y: 480, width: 105, height: 38 },
      { id: 'immigration', name: 'Immigration Hall', type: 'immigration', x: 380, y: 400, width: 100, height: 38 },
      { id: 'security', name: 'Security Screening', type: 'security', x: 390, y: 320, width: 85, height: 38 },
      { id: 'gate-1', name: 'Gate E1', type: 'boarding-gate', x: 130, y: 70, width: 80, height: 45 },
      { id: 'gate-2', name: 'Gate E2', type: 'boarding-gate', x: 380, y: 70, width: 80, height: 45 },
      { id: 'gate-3', name: 'Gate E3', type: 'boarding-gate', x: 630, y: 70, width: 80, height: 45 },
      { id: 'df-1', name: 'Perfume Palace', type: 'dutyfree', x: 110, y: 210, width: 70, height: 35 },
      { id: 'df-2', name: 'Spirits World', type: 'dutyfree', x: 230, y: 210, width: 70, height: 35 },
      { id: 'df-3', name: 'Beauty Bar', type: 'dutyfree', x: 380, y: 210, width: 70, height: 35 },
      { id: 'df-4', name: 'Confectionery', type: 'dutyfree', x: 530, y: 210, width: 70, height: 35 },
      { id: 'df-5', name: 'Designer Bags', type: 'dutyfree', x: 660, y: 210, width: 70, height: 35 },
      { id: 'lounge', name: 'First Class Lounge', type: 'lounge', x: 650, y: 360, width: 90, height: 42 },
      { id: 'currency', name: 'Forex Center', type: 'currency-exchange', x: 110, y: 360, width: 90, height: 35 },
      { id: 'restroom-1', name: 'Restrooms', type: 'restroom', x: 110, y: 480, width: 70, height: 35 },
    ],
    paths: [
      { from: 'entrance', to: 'checkin' },
      { from: 'checkin', to: 'immigration' },
      { from: 'immigration', to: 'security' },
      { from: 'security', to: 'gate-1', waypoints: [{ x: 432, y: 280 }, { x: 170, y: 280 }, { x: 170, y: 115 }] },
      { from: 'security', to: 'gate-2', waypoints: [{ x: 432, y: 280 }, { x: 420, y: 115 }] },
      { from: 'security', to: 'gate-3', waypoints: [{ x: 432, y: 280 }, { x: 670, y: 280 }, { x: 670, y: 115 }] },
      { from: 'security', to: 'df-1', waypoints: [{ x: 432, y: 270 }, { x: 145, y: 245 }] },
      { from: 'security', to: 'df-2', waypoints: [{ x: 432, y: 270 }, { x: 265, y: 245 }] },
      { from: 'security', to: 'df-3' },
      { from: 'security', to: 'df-4', waypoints: [{ x: 432, y: 270 }, { x: 565, y: 245 }] },
      { from: 'security', to: 'df-5', waypoints: [{ x: 432, y: 270 }, { x: 695, y: 245 }] },
      { from: 'immigration', to: 'lounge', waypoints: [{ x: 510, y: 419 }, { x: 695, y: 381 }] },
      { from: 'immigration', to: 'currency', waypoints: [{ x: 350, y: 419 }, { x: 155, y: 377 }] },
      { from: 'checkin', to: 'restroom-1', waypoints: [{ x: 350, y: 499 }, { x: 145, y: 497 }] },
    ],
  };
}

// ── T6: Premium — Compact hexagonal international ──
function t6Layout(): TerminalLayout {
  return {
    terminalId: 'T6',
    locations: [
      { id: 'entrance', name: 'Premium Entry', type: 'entrance', x: 380, y: 555, width: 80, height: 38 },
      { id: 'checkin', name: 'Priority Check-in', type: 'checkin', x: 370, y: 470, width: 100, height: 38 },
      { id: 'immigration', name: 'Fast Track Immigration', type: 'immigration', x: 380, y: 390, width: 90, height: 38 },
      { id: 'security', name: 'Premium Security', type: 'security', x: 385, y: 310, width: 80, height: 38 },
      { id: 'gate-1', name: 'Gate F1', type: 'boarding-gate', x: 180, y: 80, width: 75, height: 42 },
      { id: 'gate-2', name: 'Gate F2', type: 'boarding-gate', x: 380, y: 60, width: 75, height: 42 },
      { id: 'gate-3', name: 'Gate F3', type: 'boarding-gate', x: 580, y: 80, width: 75, height: 42 },
      { id: 'df-1', name: 'Haute Couture', type: 'dutyfree', x: 130, y: 220, width: 68, height: 33 },
      { id: 'df-2', name: 'Fine Spirits', type: 'dutyfree', x: 250, y: 200, width: 68, height: 33 },
      { id: 'df-3', name: 'Luxury Cosmetics', type: 'dutyfree', x: 380, y: 200, width: 68, height: 33 },
      { id: 'df-4', name: 'Swiss Chocolates', type: 'dutyfree', x: 510, y: 200, width: 68, height: 33 },
      { id: 'df-5', name: 'Jewelry House', type: 'dutyfree', x: 640, y: 220, width: 68, height: 33 },
      { id: 'lounge', name: 'Platinum Lounge', type: 'lounge', x: 650, y: 350, width: 85, height: 40 },
      { id: 'currency', name: 'Currency Exchange', type: 'currency-exchange', x: 120, y: 350, width: 85, height: 35 },
      { id: 'restroom-1', name: 'Restrooms', type: 'restroom', x: 120, y: 470, width: 65, height: 32 },
    ],
    paths: [
      { from: 'entrance', to: 'checkin' },
      { from: 'checkin', to: 'immigration' },
      { from: 'immigration', to: 'security' },
      { from: 'security', to: 'gate-1', waypoints: [{ x: 425, y: 270 }, { x: 217, y: 200 }, { x: 217, y: 122 }] },
      { from: 'security', to: 'gate-2', waypoints: [{ x: 425, y: 270 }, { x: 417, y: 102 }] },
      { from: 'security', to: 'gate-3', waypoints: [{ x: 425, y: 270 }, { x: 617, y: 200 }, { x: 617, y: 122 }] },
      { from: 'security', to: 'df-1', waypoints: [{ x: 425, y: 260 }, { x: 164, y: 253 }] },
      { from: 'security', to: 'df-2', waypoints: [{ x: 425, y: 260 }, { x: 284, y: 233 }] },
      { from: 'security', to: 'df-3' },
      { from: 'security', to: 'df-4', waypoints: [{ x: 425, y: 260 }, { x: 544, y: 233 }] },
      { from: 'security', to: 'df-5', waypoints: [{ x: 425, y: 260 }, { x: 674, y: 253 }] },
      { from: 'immigration', to: 'lounge', waypoints: [{ x: 510, y: 409 }, { x: 692, y: 370 }] },
      { from: 'immigration', to: 'currency', waypoints: [{ x: 340, y: 409 }, { x: 162, y: 367 }] },
      { from: 'checkin', to: 'restroom-1', waypoints: [{ x: 340, y: 489 }, { x: 152, y: 486 }] },
    ],
  };
}

// ── T7: Alliance — Wide international with spread gates ──
function t7Layout(): TerminalLayout {
  return {
    terminalId: 'T7',
    locations: [
      { id: 'entrance', name: 'Alliance Entry', type: 'entrance', x: 380, y: 555, width: 80, height: 38 },
      { id: 'checkin', name: 'Multi-Airline Check-in', type: 'checkin', x: 360, y: 465, width: 110, height: 38 },
      { id: 'immigration', name: 'Immigration Control', type: 'immigration', x: 375, y: 385, width: 95, height: 38 },
      { id: 'security', name: 'Security Checkpoint', type: 'security', x: 385, y: 305, width: 80, height: 38 },
      { id: 'gate-1', name: 'Gate G1', type: 'boarding-gate', x: 100, y: 80, width: 85, height: 45 },
      { id: 'gate-2', name: 'Gate G2', type: 'boarding-gate', x: 375, y: 70, width: 85, height: 45 },
      { id: 'gate-3', name: 'Gate G3', type: 'boarding-gate', x: 650, y: 80, width: 85, height: 45 },
      { id: 'df-1', name: 'World Perfumes', type: 'dutyfree', x: 100, y: 210, width: 70, height: 34 },
      { id: 'df-2', name: 'Global Spirits', type: 'dutyfree', x: 230, y: 210, width: 70, height: 34 },
      { id: 'df-3', name: 'Skin Care Lab', type: 'dutyfree', x: 375, y: 210, width: 70, height: 34 },
      { id: 'df-4', name: 'Gourmet Treats', type: 'dutyfree', x: 520, y: 210, width: 70, height: 34 },
      { id: 'df-5', name: 'Luxury Watches', type: 'dutyfree', x: 660, y: 210, width: 70, height: 34 },
      { id: 'lounge', name: 'Star Alliance Lounge', type: 'lounge', x: 650, y: 340, width: 90, height: 42 },
      { id: 'currency', name: 'Money Exchange', type: 'currency-exchange', x: 100, y: 340, width: 90, height: 35 },
      { id: 'restroom-1', name: 'Restrooms', type: 'restroom', x: 100, y: 465, width: 65, height: 32 },
    ],
    paths: [
      { from: 'entrance', to: 'checkin' },
      { from: 'checkin', to: 'immigration' },
      { from: 'immigration', to: 'security' },
      { from: 'security', to: 'gate-1', waypoints: [{ x: 425, y: 270 }, { x: 142, y: 200 }, { x: 142, y: 125 }] },
      { from: 'security', to: 'gate-2', waypoints: [{ x: 425, y: 270 }, { x: 417, y: 115 }] },
      { from: 'security', to: 'gate-3', waypoints: [{ x: 425, y: 270 }, { x: 692, y: 200 }, { x: 692, y: 125 }] },
      { from: 'security', to: 'df-1', waypoints: [{ x: 425, y: 260 }, { x: 135, y: 244 }] },
      { from: 'security', to: 'df-2', waypoints: [{ x: 425, y: 260 }, { x: 265, y: 244 }] },
      { from: 'security', to: 'df-3' },
      { from: 'security', to: 'df-4', waypoints: [{ x: 425, y: 260 }, { x: 555, y: 244 }] },
      { from: 'security', to: 'df-5', waypoints: [{ x: 425, y: 260 }, { x: 695, y: 244 }] },
      { from: 'immigration', to: 'lounge', waypoints: [{ x: 510, y: 404 }, { x: 695, y: 361 }] },
      { from: 'immigration', to: 'currency', waypoints: [{ x: 340, y: 404 }, { x: 145, y: 357 }] },
      { from: 'checkin', to: 'restroom-1', waypoints: [{ x: 330, y: 484 }, { x: 132, y: 481 }] },
    ],
  };
}

// ── T8: Cargo+Pax — Mixed-use with offset gates ──
function t8Layout(): TerminalLayout {
  return {
    terminalId: 'T8',
    locations: [
      { id: 'entrance', name: 'Cargo-Pax Entry', type: 'entrance', x: 380, y: 555, width: 80, height: 38 },
      { id: 'checkin', name: 'Dual Check-in', type: 'checkin', x: 370, y: 470, width: 100, height: 38 },
      { id: 'immigration', name: 'Customs & Immigration', type: 'immigration', x: 375, y: 385, width: 95, height: 38 },
      { id: 'security', name: 'Enhanced Security', type: 'security', x: 385, y: 300, width: 80, height: 38 },
      { id: 'gate-1', name: 'Gate H1', type: 'boarding-gate', x: 150, y: 100, width: 80, height: 42 },
      { id: 'gate-2', name: 'Gate H2', type: 'boarding-gate', x: 400, y: 80, width: 80, height: 42 },
      { id: 'gate-3', name: 'Gate H3', type: 'boarding-gate', x: 620, y: 100, width: 80, height: 42 },
      { id: 'df-1', name: 'Exotic Fragrances', type: 'dutyfree', x: 130, y: 220, width: 68, height: 33 },
      { id: 'df-2', name: 'Rare Wines', type: 'dutyfree', x: 260, y: 200, width: 68, height: 33 },
      { id: 'df-3', name: 'Organic Beauty', type: 'dutyfree', x: 390, y: 200, width: 68, height: 33 },
      { id: 'df-4', name: 'Artisan Chocolate', type: 'dutyfree', x: 520, y: 200, width: 68, height: 33 },
      { id: 'df-5', name: 'Heritage Crafts', type: 'dutyfree', x: 650, y: 220, width: 68, height: 33 },
      { id: 'lounge', name: 'Executive Lounge', type: 'lounge', x: 650, y: 350, width: 85, height: 40 },
      { id: 'currency', name: 'Forex Booth', type: 'currency-exchange', x: 120, y: 350, width: 85, height: 35 },
      { id: 'restroom-1', name: 'Restrooms', type: 'restroom', x: 120, y: 470, width: 65, height: 32 },
    ],
    paths: [
      { from: 'entrance', to: 'checkin' },
      { from: 'checkin', to: 'immigration' },
      { from: 'immigration', to: 'security' },
      { from: 'security', to: 'gate-1', waypoints: [{ x: 425, y: 260 }, { x: 190, y: 200 }, { x: 190, y: 142 }] },
      { from: 'security', to: 'gate-2', waypoints: [{ x: 425, y: 260 }, { x: 440, y: 122 }] },
      { from: 'security', to: 'gate-3', waypoints: [{ x: 425, y: 260 }, { x: 660, y: 200 }, { x: 660, y: 142 }] },
      { from: 'security', to: 'df-1', waypoints: [{ x: 425, y: 260 }, { x: 164, y: 253 }] },
      { from: 'security', to: 'df-2', waypoints: [{ x: 425, y: 250 }, { x: 294, y: 233 }] },
      { from: 'security', to: 'df-3' },
      { from: 'security', to: 'df-4', waypoints: [{ x: 425, y: 250 }, { x: 554, y: 233 }] },
      { from: 'security', to: 'df-5', waypoints: [{ x: 425, y: 260 }, { x: 684, y: 253 }] },
      { from: 'immigration', to: 'lounge', waypoints: [{ x: 510, y: 404 }, { x: 692, y: 370 }] },
      { from: 'immigration', to: 'currency', waypoints: [{ x: 340, y: 404 }, { x: 162, y: 367 }] },
      { from: 'checkin', to: 'restroom-1', waypoints: [{ x: 340, y: 489 }, { x: 152, y: 486 }] },
    ],
  };
}

export const terminalLayouts: Record<string, TerminalLayout> = {
  T1: t1Layout(),
  T2: t2Layout(),
  T3: t3Layout(),
  T4: t4Layout(),
  T5: t5Layout(),
  T6: t6Layout(),
  T7: t7Layout(),
  T8: t8Layout(),
};
