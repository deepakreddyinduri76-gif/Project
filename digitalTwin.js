/* ==========================================================================
   AI ERP COPILOT — DIGITAL TWIN & BUSINESS SIMULATOR
   ========================================================================== */

export class DigitalTwinSimulator {
  constructor() {}

  runSimulation(params) {
    const { inflation = 3.5, headcountGrowth = 10, supplyDelay = 14, materialCostDelta = 5 } = params;

    const baseEbitda = 42.5; // $M
    const baseRunway = 18; // Months
    const baseStockoutRisk = 4.2; // %

    // Calculate simulation impact
    const simulatedEbitda = (baseEbitda * (1 - (inflation * 0.02) - (materialCostDelta * 0.015))).toFixed(2);
    const simulatedRunway = (baseRunway * (1 - (headcountGrowth * 0.015))).toFixed(1);
    const simulatedStockoutRisk = (baseStockoutRisk + (supplyDelay * 0.45)).toFixed(1);

    const monthlyProjection = [];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    let currentBaseline = 3.5;
    let currentSimulated = 3.5;

    months.forEach((m, idx) => {
      currentBaseline += 0.2 + Math.sin(idx) * 0.1;
      currentSimulated += 0.2 * (1 - inflation * 0.02) + Math.cos(idx) * 0.15;
      monthlyProjection.push({
        month: m,
        baseline: Number(currentBaseline.toFixed(2)),
        simulated: Number(currentSimulated.toFixed(2))
      });
    });

    return {
      ebitda: { baseline: `$${baseEbitda}M`, simulated: `$${simulatedEbitda}M`, delta: `${(simulatedEbitda - baseEbitda).toFixed(2)}M` },
      runway: { baseline: `${baseRunway} Mos`, simulated: `${simulatedRunway} Mos`, delta: `${(simulatedRunway - baseRunway).toFixed(1)} Mos` },
      stockoutRisk: { baseline: `${baseStockoutRisk}%`, simulated: `${simulatedStockoutRisk}%`, delta: `+${(simulatedStockoutRisk - baseStockoutRisk).toFixed(1)}%` },
      monthlyProjection
    };
  }
}

export const digitalTwinSimulator = new DigitalTwinSimulator();
