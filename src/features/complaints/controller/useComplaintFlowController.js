import { useState } from 'react';

import {
  COMPLAINT_STEPS,
  getStepForAccountOption,
  getStepForSubject,
} from '../model/complaintFlowModel';

const getInitialState = () => ({
  step: COMPLAINT_STEPS.SUBJECT,
  selectedSubject: '',
  selectedAccountOption: '',
  transactionId: '',
  referenceId: '',
});

const useComplaintFlowController = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState(getInitialState);

  const resetFlow = () => {
    setState(getInitialState());
  };

  const closeFlow = () => {
    setIsOpen(false);
    resetFlow();
  };

  const openFlow = () => {
    resetFlow();
    setIsOpen(true);
  };

  const setStep = (step) => {
    setState((prev) => ({ ...prev, step }));
  };

  const setTransactionId = (transactionId) => {
    setState((prev) => ({ ...prev, transactionId }));
  };

  const setReferenceId = (referenceId) => {
    setState((prev) => ({ ...prev, referenceId }));
  };

  const selectSubject = (subjectKey) => {
    setState((prev) => ({
      ...prev,
      selectedSubject: subjectKey,
      step: getStepForSubject(subjectKey),
    }));
  };

  const selectAccountOption = (optionKey) => {
    setState((prev) => ({
      ...prev,
      selectedAccountOption: optionKey,
      transactionId: '',
      step: getStepForAccountOption(optionKey),
    }));
  };

  const continueTxnOrderFailed = () => {
    if (!state.transactionId.trim()) {
      return;
    }
    setStep(COMPLAINT_STEPS.TXN_ORDER_FAILED_24H);
  };

  const continueAddMoney = () => {
    if (!state.transactionId.trim()) {
      return;
    }
    setStep(COMPLAINT_STEPS.ADD_MONEY_RESPONSE);
  };

  const chooseTxnOrderFailed24h = (isCompleted) => {
    setStep(isCompleted ? COMPLAINT_STEPS.TXN_ORDER_FAILED_YES : COMPLAINT_STEPS.TXN_ORDER_FAILED_NO);
  };

  const chooseWalletAccount24h = (isCompleted) => {
    setStep(isCompleted ? COMPLAINT_STEPS.WALLET_ACCOUNT_YES : COMPLAINT_STEPS.WALLET_ACCOUNT_NO);
  };

  return {
    isOpen,
    ...state,
    canContinueWithTransactionId: Boolean(state.transactionId.trim()),
    openFlow,
    closeFlow,
    resetFlow,
    setStep,
    setTransactionId,
    setReferenceId,
    selectSubject,
    selectAccountOption,
    continueTxnOrderFailed,
    continueAddMoney,
    chooseTxnOrderFailed24h,
    chooseWalletAccount24h,
  };
};

export default useComplaintFlowController;
