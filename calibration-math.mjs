/**
 * MIT PostScript Point-to-Millimeter Calibration Reference (72 pt/inch / 25.4 mm/inch)
 */
export const PT_PER_MM = 72 / 25.4;
export const mmToPt = (mm) => Number((mm * PT_PER_MM).toFixed(4));
export const MIN_LINE_WIDTH_MM = { thermal203Dpi: 0.38, thermal300Dpi: 0.25, ecoTankPiezo: 0.20 };
