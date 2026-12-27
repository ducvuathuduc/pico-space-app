// PicoSpace Gallery core utility — pure, unit-tested.
// Battery pack configuration: series adds volts, parallel adds amp-hours.
export const seriesVoltage = (cellCount, cellVoltage) => cellCount * cellVoltage;
export const parallelCapacityAh = (stringCount, stringCapacityAh) => stringCount * stringCapacityAh;
export const packEnergyWh = (voltage, capacityAh) => voltage * capacityAh;
export const packSummary = (seriesCells, parallelStrings, cellVoltage, cellCapacityAh) => {
  const voltage = seriesVoltage(seriesCells, cellVoltage);
  const capacityAh = parallelCapacityAh(parallelStrings, cellCapacityAh);
  return { voltage, capacityAh, energyWh: packEnergyWh(voltage, capacityAh), totalCells: seriesCells * parallelStrings };
};
