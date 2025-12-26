import React, { ReactNode } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

type VoidFunction = () => void;

interface BottomActionsProps {
  onNext?: VoidFunction;
  onBack?: VoidFunction;
  showBack?: boolean;
  isConfirmStep?: boolean;
  children?: ReactNode;
}

const BottomActions: React.FC<BottomActionsProps> = ({
  onNext,
  onBack,
  showBack = true,
  isConfirmStep = false,
  children,
}) => {
  return (
    <View style={styles.wrapper}>

      <View style={styles.backgroundCard} />

      <View style={styles.container}>

        {showBack && onBack ? (
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>Go Back</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.sideSpacer} />
        )}

        <View style={styles.center}>{children}</View>

        {onNext ? (
          <TouchableOpacity
            style={[
              styles.actionBtn,
              isConfirmStep ? styles.confirmBtn : styles.nextBtn,
            ]}
            onPress={onNext}
            activeOpacity={0.8} >
            <Text style={styles.actionText}>
              {isConfirmStep ? 'Confirm' : 'Next Step'}
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.sideSpacer} />
        )}
      </View>
    </View>
  );
};

export default BottomActions;

const styles = StyleSheet.create({
    wrapper: {
      position: 'absolute',
      bottom: 24,
      left: 0,
      right: 0,
      height: 80,
      justifyContent: 'center',
    },
  
    backgroundCard: {
      position: 'absolute',
      left: 20,
      right: 20,
      top: 0,
      bottom: 0,
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      shadowColor: '#000',
      shadowOpacity: 0.12,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: -2 },
      elevation: 8,
    },
  
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 32,
    },
  
    sideSpacer: {
      width: 120, 
    },
  
    center: {
      flex: 1,
      alignItems: 'center',
    },
  
    backBtn: {
      width: 120,
      height: 48,
      justifyContent: 'center',
    },
  
    backText: {
      color: '#8A8A8A',
      fontWeight: '600',
      fontSize: 16,
    },
  
    actionBtn: {
      width: 140,
      height: 48,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
  
    nextBtn: {
      backgroundColor: '#4A3AFF',
    },
  
    confirmBtn: {
      backgroundColor: '#483EFF',
    },
  
    actionText: {
      color: '#FFFFFF',
      fontWeight: '600',
      fontSize: 16,
    },
  });
  
