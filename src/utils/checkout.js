export const getCheckoutBreakdown = (subtotal) => {
  const safeSubtotal = Number.isFinite(Number(subtotal)) ? Number(subtotal) : 0;

  const deliveryFee = safeSubtotal >= 5000 || safeSubtotal === 0 ? 0 : 89;
  const platformFee = safeSubtotal === 0 ? 0 : 29;
  const discount = safeSubtotal >= 12000 ? Math.round(safeSubtotal * 0.03) : 0;
  const tax = Math.round((safeSubtotal - discount) * 0.05);
  const totalPayable = safeSubtotal + deliveryFee + platformFee + tax - discount;

  return {
    subtotal: safeSubtotal,
    deliveryFee,
    platformFee,
    discount,
    tax,
    totalPayable,
  };
};

export const formatCurrency = (amount) => {
  const value = Number(amount);
  if (Number.isNaN(value)) {
    return 'Rs. 0';
  }

  return `Rs. ${value.toLocaleString('en-IN')}`;
};
