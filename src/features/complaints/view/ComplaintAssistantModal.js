import React from 'react';
import { Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { FileText } from 'lucide-react-native';

import {
  ACCOUNT_OPTIONS,
  COMPLAINT_STEPS,
  COMPLAINT_SUBJECTS,
} from '../model/complaintFlowModel';
import styles from './complaintAssistantStyles';

const ComplaintAssistantModal = ({ controller }) => {
  const {
    isOpen,
    step,
    transactionId,
    referenceId,
    canContinueWithTransactionId,
    closeFlow,
    resetFlow,
    setReferenceId,
    setTransactionId,
    selectSubject,
    selectAccountOption,
    continueTxnOrderFailed,
    chooseTxnOrderFailed24h,
    continueAddMoney,
    chooseWalletAccount24h,
  } = controller;

  const renderMessageCard = (message) => (
    <View style={styles.complaintMessageCard}>
      <Text style={styles.complaintMessageText}>{message}</Text>
    </View>
  );

  const renderSubjectPicker = () => (
    <>
      <Text style={styles.complaintIntroTitle}>WELCOME MESSAGE</Text>
      <Text style={styles.complaintIntroText}>Welcome to complaints support. Please choose your subject.</Text>
      <Text style={styles.complaintSubHeading}>CHOOSE YOUR SUBJECT</Text>
      <View style={styles.complaintOptionStack}>
        {COMPLAINT_SUBJECTS.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            style={styles.complaintOptionButton}
            activeOpacity={0.85}
            onPress={() => selectSubject(item.key)}
          >
            <Text style={styles.complaintOptionIndex}>{index + 1}.</Text>
            <Text style={styles.complaintOptionText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );

  const renderAccountOptions = () => (
    <>
      <Text style={styles.complaintSubHeading}>ACCOUNT RELATED INFORMATION</Text>
      <View style={styles.complaintOptionStack}>
        {ACCOUNT_OPTIONS.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            style={styles.complaintOptionButton}
            activeOpacity={0.85}
            onPress={() => selectAccountOption(item.key)}
          >
            <Text style={styles.complaintOptionIndex}>{index + 1}.</Text>
            <Text style={styles.complaintOptionText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );

  const renderBody = () => {
    if (step === COMPLAINT_STEPS.SUBJECT) {
      return renderSubjectPicker();
    }

    if (step === COMPLAINT_STEPS.ACCOUNT_OPTIONS) {
      return renderAccountOptions();
    }

    if (step === COMPLAINT_STEPS.SUBJECT_GENERIC) {
      return (
        <>
          {renderMessageCard('Support team will guide you soon. Please check application inbox after 3 hours.')}
          {renderMessageCard('For urgent help, please contact support helpline from profile > help center.')}
        </>
      );
    }

    if (step === COMPLAINT_STEPS.OLD_COMPLAINT) {
      return (
        <>
          <Text style={styles.complaintSubHeading}>OLD COMPLAINT</Text>
          <TextInput
            style={styles.complaintInput}
            placeholder="Enter old complaint / ticket ID"
            placeholderTextColor="#7B8C82"
            value={referenceId}
            onChangeText={setReferenceId}
            autoCapitalize="characters"
          />
          {renderMessageCard('Old complaint status will be shared in application inbox after verification.')}
        </>
      );
    }

    if (step === COMPLAINT_STEPS.STORE_INFO) {
      return (
        <>
          <Text style={styles.complaintSubHeading}>Where's your store?</Text>
          {renderMessageCard('Store location details are available in profile > saved addresses.')}
          {renderMessageCard('If store pin is wrong, raise support request with exact map location and landmark.')}
        </>
      );
    }

    if (step === COMPLAINT_STEPS.TXN_ORDER_FAILED_ID) {
      return (
        <>
          <Text style={styles.complaintSubHeading}>TRANSACTION DONE BUT ORDER FAILED</Text>
          <Text style={styles.complaintLabel}>SEND YOUR TRANSACTION ID</Text>
          <TextInput
            style={styles.complaintInput}
            placeholder="ID"
            placeholderTextColor="#7B8C82"
            value={transactionId}
            onChangeText={setTransactionId}
            autoCapitalize="characters"
          />
          <TouchableOpacity
            style={[styles.complaintPrimaryButton, !canContinueWithTransactionId && styles.complaintPrimaryButtonDisabled]}
            activeOpacity={0.9}
            disabled={!canContinueWithTransactionId}
            onPress={continueTxnOrderFailed}
          >
            <Text style={styles.complaintPrimaryButtonText}>Continue</Text>
          </TouchableOpacity>
        </>
      );
    }

    if (step === COMPLAINT_STEPS.TXN_ORDER_FAILED_24H) {
      return (
        <>
          <Text style={styles.complaintSubHeading}>IS 24 HOURS COMPLETED?</Text>
          <View style={styles.complaintInlineActions}>
            <TouchableOpacity
              style={styles.complaintChoiceButton}
              activeOpacity={0.9}
              onPress={() => chooseTxnOrderFailed24h(true)}
            >
              <Text style={styles.complaintChoiceText}>YES</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.complaintChoiceButton}
              activeOpacity={0.9}
              onPress={() => chooseTxnOrderFailed24h(false)}
            >
              <Text style={styles.complaintChoiceText}>NO</Text>
            </TouchableOpacity>
          </View>
        </>
      );
    }

    if (step === COMPLAINT_STEPS.TXN_ORDER_FAILED_YES) {
      return (
        <>
          {renderMessageCard('Accounts team will update you soon. Please check the application inbox after 3 hours.')}
          {renderMessageCard('Your amount has been received. Your order has been created. You can see in cart.')}
          {renderMessageCard('We have not received your money. Contact your bank or contact your UPI support team.')}
        </>
      );
    }

    if (step === COMPLAINT_STEPS.TXN_ORDER_FAILED_NO) {
      return renderMessageCard('Please wait for 24 hours. Contact your bank or contact your UPI support team.');
    }

    if (step === COMPLAINT_STEPS.WRONG_AMOUNT) {
      return (
        <>
          <Text style={styles.complaintSubHeading}>WRONG AMOUNT DEDUCTED FROM WALLET</Text>
          {renderMessageCard('Accounts team will update you soon. Please check the application inbox after 3 hours.')}
          {renderMessageCard('No incorrect amount has been deducted. Please check your transaction history properly.')}
          {renderMessageCard('Sorry for the inconvenience caused. Technical error has been corrected, please have a look.')}
        </>
      );
    }

    if (step === COMPLAINT_STEPS.ADD_MONEY_ID) {
      return (
        <>
          <Text style={styles.complaintSubHeading}>ADD MONEY IN WALLET BUT NOT REFLECTING</Text>
          <Text style={styles.complaintLabel}>SEND YOUR TRANSACTION ID</Text>
          <TextInput
            style={styles.complaintInput}
            placeholder="ID"
            placeholderTextColor="#7B8C82"
            value={transactionId}
            onChangeText={setTransactionId}
            autoCapitalize="characters"
          />
          <TouchableOpacity
            style={[styles.complaintPrimaryButton, !canContinueWithTransactionId && styles.complaintPrimaryButtonDisabled]}
            activeOpacity={0.9}
            disabled={!canContinueWithTransactionId}
            onPress={continueAddMoney}
          >
            <Text style={styles.complaintPrimaryButtonText}>Check Status</Text>
          </TouchableOpacity>
        </>
      );
    }

    if (step === COMPLAINT_STEPS.ADD_MONEY_RESPONSE) {
      return (
        <>
          {renderMessageCard('Accounts team will update you soon. Please check your application inbox and wallet after 3 hours.')}
          {renderMessageCard('Your amount has been received. You can see in the wallet.')}
          {renderMessageCard('We have not received your money. Contact your bank or contact your UPI support team.')}
        </>
      );
    }

    if (step === COMPLAINT_STEPS.WALLET_ACCOUNT_24H) {
      return (
        <>
          <Text style={styles.complaintSubHeading}>MONEY DEDUCTED FROM WALLET BUT NOT REFLECTING IN ACCOUNT</Text>
          <Text style={styles.complaintLabel}>IS 24 HOURS COMPLETED?</Text>
          <View style={styles.complaintInlineActions}>
            <TouchableOpacity
              style={styles.complaintChoiceButton}
              activeOpacity={0.9}
              onPress={() => chooseWalletAccount24h(true)}
            >
              <Text style={styles.complaintChoiceText}>YES</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.complaintChoiceButton}
              activeOpacity={0.9}
              onPress={() => chooseWalletAccount24h(false)}
            >
              <Text style={styles.complaintChoiceText}>NO</Text>
            </TouchableOpacity>
          </View>
        </>
      );
    }

    if (step === COMPLAINT_STEPS.WALLET_ACCOUNT_NO) {
      return renderMessageCard('Please wait for 24 hours, then recheck your account statement and app inbox.');
    }

    if (step === COMPLAINT_STEPS.WALLET_ACCOUNT_YES) {
      return (
        <>
          {renderMessageCard('Accounts team will update you soon. Please check the application inbox after 3 hours.')}
          {renderMessageCard('Sorry for the inconvenience caused. We will deliver your amount to you in 5 hours.')}
          <TextInput
            style={styles.complaintInput}
            placeholder="Optional bank transaction ID"
            placeholderTextColor="#7B8C82"
            value={referenceId}
            onChangeText={setReferenceId}
            autoCapitalize="characters"
          />
          {renderMessageCard(
            `The amount has been sent by us to the account number, please view the transaction. Otherwise contact your bank. Transaction Id is ${referenceId.trim() || '.....'}.`
          )}
        </>
      );
    }

    return renderMessageCard('Please choose a complaint subject to continue.');
  };

  return (
    <Modal visible={isOpen} animationType="slide" transparent={true} onRequestClose={closeFlow}>
      <View style={styles.complaintOverlay}>
        <View style={styles.complaintSheet}>
          <View style={styles.complaintSheetHeader}>
            <View style={styles.complaintSheetTitleWrap}>
              <FileText size={16} color="#16693C" />
              <Text style={styles.complaintSheetTitle}>Complaint Assistant</Text>
            </View>
            <TouchableOpacity style={styles.complaintCloseButton} activeOpacity={0.85} onPress={closeFlow}>
              <Text style={styles.complaintCloseText}>Close</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.complaintBodyScroll}
            contentContainerStyle={styles.complaintBodyContent}
            showsVerticalScrollIndicator={false}
          >
            {renderBody()}

            <View style={styles.complaintFooterActions}>
              {step !== COMPLAINT_STEPS.SUBJECT && (
                <TouchableOpacity style={styles.complaintSecondaryButton} activeOpacity={0.9} onPress={resetFlow}>
                  <Text style={styles.complaintSecondaryButtonText}>Back To Subjects</Text>
                </TouchableOpacity>
              )}
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default ComplaintAssistantModal;
