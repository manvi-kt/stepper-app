import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import ScreenLayout from '../components/screenLayout';
import StepHeader from '../components/stepHeader';

import { RootStackParamList } from '../types/navigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { resetForm, setCurrentStep } from '../store/formSlice';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';

type Props = NativeStackScreenProps<RootStackParamList, 'Step4'>;

const PLAN_PRICES: Record<string, number> = {
  Arcade: 9,
  Advanced: 12,
  Pro: 15,
};

const ADDON_PRICES_MONTHLY: Record<string, number> = {
  'Online service': 1,
  'Larger storage': 2,
  'Customizable profile': 2,
};


const Step4: React.FC<Props> = ({ navigation }) => {
  
  const dispatch = useDispatch();
  const { data } = useSelector((state: RootState) => state.form);


  const billing = data.billing ?? 'monthly';
  const isYearly = billing === 'yearly';
  const planBase = PLAN_PRICES[data.plan] || 0;
  const planPrice = isYearly ? planBase * 10 : planBase;


  const addonsPrice = useMemo(() => {
    return (data.addons || []).reduce((sum, addon) => {
      const base = ADDON_PRICES_MONTHLY[addon] || 0;
      return sum + (isYearly ? base * 10 : base);
    }, 0);
  }, [data.addons, isYearly]);

  const total = planPrice + addonsPrice;

  function confirm() {
    Alert.alert(
      'Success',
      'Your order is confirmed!',
      [
        {
          text: 'OK',
          onPress: () => {
            setTimeout(() => {
              dispatch(resetForm());
              dispatch(setCurrentStep(1));
              navigation.reset({
                index: 0,
                routes: [{ name: 'Step1' }],
              });
            }, 300); 
          },
        },
      ],
      { cancelable: false }
    );
  }
  
  

  function goBack() {
    dispatch(setCurrentStep(3));
    navigation.goBack();
  }

  return (
    <ScreenLayout 
      header={<StepHeader navigation={navigation} />}
      onBack={goBack}
      isConfirmStep={true}
      onNext={confirm}>
      <Text style={styles.heading}>Finishing up</Text>
      <Text style={styles.subText}>
        Double check everything looks OK before confirming.
      </Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={styles.planName}>
              {data.plan} ({isYearly ? 'Yearly' : 'Monthly'})
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Step2', data)}>
              <Text style={styles.changeText}>Change</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.price}>
            ${planPrice}/{isYearly ? 'yr' : 'mo'}
          </Text>
        </View>

        {(data.addons || []).length > 0 && <View style={styles.divider} />}

        {(data.addons || []).map((a: string) => {
          const base = ADDON_PRICES_MONTHLY[a] || 0;
          const price = isYearly ? base * 10 : base;
          return (
            <View key={a} style={styles.row}>
              <Text style={styles.addonName}>{a}</Text>
              <Text style={styles.addonPrice}>
                +${price}/{isYearly ? 'yr' : 'mo'}
              </Text>
            </View>
          );
        })}
      </View>

      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>
          Total (per {isYearly ? 'year' : 'month'})
        </Text>
        <Text style={styles.totalPrice}>
          ${total}/{isYearly ? 'yr' : 'mo'}
        </Text>
      </View>

    </ScreenLayout>
  );
}

export default Step4;

const styles = StyleSheet.create({
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  subText: { fontSize: 14, color: '#666', marginBottom: 20 },
  card: {
    backgroundColor: '#F2F2F2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  planName: { fontSize: 16, fontWeight: '600', color: '#000' },
  changeText: { color: '#4A3AFF', fontSize: 14, marginTop: 4 },
  price: { fontSize: 16, fontWeight: '600', color: '#000' },
  divider: { height: 1, backgroundColor: '#CCC', marginVertical: 8 },
  addonName: { fontSize: 14, color: '#333' },
  addonPrice: { fontSize: 14, fontWeight: '600', color: '#4A3AFF' },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  totalText: { fontSize: 16, fontWeight: '600', color: '#9699AB' },
  totalPrice: { fontSize: 24, fontWeight: 'bold', color: '#483EFF' },
  confirmButton: {
    backgroundColor: '#483EFF',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
