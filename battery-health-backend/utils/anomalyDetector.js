// Basic anomaly rules. Expandable to ML models.

exports.check = (doc) => {
  const issues = [];
  // Example thresholds (tune for real systems)
  if (doc.voltage < 2.8) issues.push({ type: 'LOW_VOLTAGE', value: doc.voltage, message: 'Voltage below 2.8V' });
  if (doc.voltage > 4.3) issues.push({ type: 'HIGH_VOLTAGE', value: doc.voltage, message: 'Voltage above 4.3V' });
  if (doc.temperature > 60) issues.push({ type: 'HIGH_TEMPERATURE', value: doc.temperature, message: 'Temperature above 60°C' });
  if (doc.temperature < -20) issues.push({ type: 'LOW_TEMPERATURE', value: doc.temperature, message: 'Temperature below -20°C' });
  // Rapid drop detection could use previous samples; left as extension.
  return issues;
};
