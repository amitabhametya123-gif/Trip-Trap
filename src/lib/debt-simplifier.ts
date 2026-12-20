import { ExpenseItem, Settlement } from "./mock-data";

/**
 * Calculates net balance for every member and simplifies debts
 * into the minimum number of transactions using a greedy algorithm.
 */
export function calculateMinimalSettlements(
  expenses: ExpenseItem[],
  upiDirectory: Record<string, string> = {
    Amitabha: "amitabha@okhdfcbank",
    Priya: "priya@okaxis",
    Rohan: "rohan@ybl",
    Aarav: "aarav@paytm",
    Sneha: "sneha@okicici",
  }
): Settlement[] {
  const balances: Record<string, number> = {};

  // Initialize
  for (const exp of expenses) {
    if (!balances[exp.paidBy]) balances[exp.paidBy] = 0;
    for (const member of exp.splitWith) {
      if (!balances[member]) balances[member] = 0;
    }
  }

  // Tally expenses
  for (const exp of expenses) {
    const splitAmount = exp.amount / exp.splitWith.length;
    balances[exp.paidBy] += exp.amount;
    for (const debtor of exp.splitWith) {
      balances[debtor] -= splitAmount;
    }
  }

  // Separate debtors and creditors
  const debtors: { name: string; amount: number }[] = [];
  const creditors: { name: string; amount: number }[] = [];

  for (const [name, balance] of Object.entries(balances)) {
    const rounded = Math.round(balance * 100) / 100;
    if (rounded < -0.01) {
      debtors.push({ name, amount: -rounded });
    } else if (rounded > 0.01) {
      creditors.push({ name, amount: rounded });
    }
  }

  // Sort descending by amount
  debtors.sort((a, b) => b.amount - a.amount);
  creditors.sort((a, b) => b.amount - a.amount);

  const settlements: Settlement[] = [];
  let dIndex = 0;
  let cIndex = 0;

  while (dIndex < debtors.length && cIndex < creditors.length) {
    const debtor = debtors[dIndex];
    const creditor = creditors[cIndex];

    const settledAmount = Math.min(debtor.amount, creditor.amount);
    const roundedAmount = Math.round(settledAmount);

    if (roundedAmount > 0) {
      settlements.push({
        from: debtor.name,
        to: creditor.name,
        amount: roundedAmount,
        toUpiId: upiDirectory[creditor.name] || `${creditor.name.toLowerCase()}@upi`,
      });
    }

    debtor.amount -= settledAmount;
    creditor.amount -= settledAmount;

    if (debtor.amount < 0.01) dIndex++;
    if (creditor.amount < 0.01) cIndex++;
  }

  return settlements;
}

/**
 * Generates dynamic UPI Intent string and QR code image URL
 */
export function generateUpiPayload(
  payeeUpi: string,
  payeeName: string,
  amount: number,
  tripCode: string
) {
  const note = `TripTrap ${tripCode} settlement`;
  const upiUrl = `upi://pay?pa=${encodeURIComponent(payeeUpi)}&pn=${encodeURIComponent(
    payeeName
  )}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;

  // Use reliable public QR code generator API
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
    upiUrl
  )}`;

  return { upiUrl, qrCodeUrl };
}
