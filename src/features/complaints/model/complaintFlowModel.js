export const COMPLAINT_STEPS = {
  SUBJECT: 'subject',
  ACCOUNT_OPTIONS: 'account-options',
  SUBJECT_GENERIC: 'subject-generic',
  OLD_COMPLAINT: 'old-complaint',
  STORE_INFO: 'store-info',
  TXN_ORDER_FAILED_ID: 'txn-order-failed-id',
  TXN_ORDER_FAILED_24H: 'txn-order-failed-24h',
  TXN_ORDER_FAILED_YES: 'txn-order-failed-yes',
  TXN_ORDER_FAILED_NO: 'txn-order-failed-no',
  WRONG_AMOUNT: 'wrong-amount',
  ADD_MONEY_ID: 'add-money-id',
  ADD_MONEY_RESPONSE: 'add-money-response',
  WALLET_ACCOUNT_24H: 'wallet-account-24h',
  WALLET_ACCOUNT_YES: 'wallet-account-yes',
  WALLET_ACCOUNT_NO: 'wallet-account-no',
};

export const COMPLAINT_SUBJECTS = [
  { id: 'subject-1', key: 'account', label: 'ACCOUNT RELATED INFORMATION' },
  { id: 'subject-2', key: 'product', label: 'PRODUCT RELATED INFORMATION' },
  { id: 'subject-3', key: 'transport', label: 'TRANSPORT RELATED INFORMATION' },
  { id: 'subject-4', key: 'order', label: 'ORDER RELATED INFORMATION' },
  { id: 'subject-5', key: 'old', label: 'OLD COMPLAINT' },
  { id: 'subject-6', key: 'store', label: "Where's your store?" },
];

export const ACCOUNT_OPTIONS = [
  { id: 'acc-1', key: 'txn-order-failed', label: 'TRANSACTION DONE BUT ORDER FAILED' },
  { id: 'acc-2', key: 'wrong-amount', label: 'WRONG AMOUNT DEDUCTED FROM WALLET' },
  { id: 'acc-3', key: 'add-money', label: 'ADD MONEY IN WALLET BUT NOT REFLECTING' },
  {
    id: 'acc-4',
    key: 'wallet-not-in-account',
    label: 'MONEY DEDUCTED FROM WALLET BUT NOT REFLECTING IN ACCOUNT',
  },
];

export const getStepForSubject = (subjectKey) => {
  if (subjectKey === 'account') {
    return COMPLAINT_STEPS.ACCOUNT_OPTIONS;
  }

  if (subjectKey === 'old') {
    return COMPLAINT_STEPS.OLD_COMPLAINT;
  }

  if (subjectKey === 'store') {
    return COMPLAINT_STEPS.STORE_INFO;
  }

  return COMPLAINT_STEPS.SUBJECT_GENERIC;
};

export const getStepForAccountOption = (optionKey) => {
  if (optionKey === 'txn-order-failed') {
    return COMPLAINT_STEPS.TXN_ORDER_FAILED_ID;
  }

  if (optionKey === 'wrong-amount') {
    return COMPLAINT_STEPS.WRONG_AMOUNT;
  }

  if (optionKey === 'add-money') {
    return COMPLAINT_STEPS.ADD_MONEY_ID;
  }

  return COMPLAINT_STEPS.WALLET_ACCOUNT_24H;
};
