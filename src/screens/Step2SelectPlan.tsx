import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Switch, Alert } from 'react-native';
import StepHeader from '../components/stepHeader';
import ScreenLayout from '../components/screenLayout';
import { RootStackParamList } from '../types/navigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { setCurrentStep, setField } from '../store/formSlice';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';


type Props = NativeStackScreenProps<RootStackParamList, 'Step2'>;

const Step2: React.FC<Props> = ({ navigation}) => {
  const dispatch = useDispatch();
  const { plan} = useSelector((state: RootState) => state.form.data);
  const [yearly, setYearly] = useState(false);

  const basePlans = [
    { name: 'Arcade', monthly: 9 },
    { name: 'Advanced', monthly: 12 },
    { name: 'Pro', monthly: 15 },
  ];

  function goNext() {
    if (!plan) {
      Alert.alert('Error', 'Please select a plan');
      return;
    }
    dispatch(setCurrentStep(3));
    navigation.navigate('Step3');
  }

  function goBack() {
    navigation.goBack();
  }

  return (
    <ScreenLayout
      header={<StepHeader navigation={navigation} />}
      onNext={goNext}
      onBack={goBack} >
      <Text style={styles.heading}>Select your plan</Text>
      <Text style={styles.subText}>
        You have the option of monthly or yearly billing.
      </Text>

      {basePlans.map(p => {
        const selected = plan === p.name;
        const priceText = yearly
          ? `$${p.monthly * 10}/yr`
          : `$${p.monthly}/mo`;

        return (
          <TouchableOpacity
            key={p.name}
            onPress={() => dispatch(setField({ field: 'plan', value: p.name }))}
            style={[
              styles.planCard,
              { borderColor: selected ? '#4A3AFF' : '#ccc' },
            ]}>
            <Text style={styles.planName}>{p.name}</Text>
            <Text style={styles.planPrice}>{priceText}</Text>
          </TouchableOpacity>
        );
      })}

      <View style={styles.switchContainer}>
        <Text style={[styles.switchText, !yearly && styles.switchTextActive]}>
          Monthly
        </Text>

        <Switch
          value={yearly}
          onValueChange={(value) => {
            setYearly(value);
            dispatch(setField({ field: 'billing', value: value ? 'yearly' : 'monthly' }))   
          }}
            trackColor={{ false: '#D1D5DB', true: '#4A3AFF' }}
          thumbColor="#ffffff"
        />

        <Text style={[styles.switchText, yearly && styles.switchTextActive]}>
          Yearly
        </Text>
      </View>
    </ScreenLayout>
  );
}
export default Step2;

const styles = StyleSheet.create({
  heading: { fontSize: 24, fontWeight: 'bold', color: '#000', marginBottom: 8 },
  subText: { fontSize: 14, color: '#666', marginBottom: 20 },
  planCard: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    marginBottom: 10,
  },
  planName: { fontWeight: 'bold', fontSize: 16 },
  planPrice: { color: '#666', marginTop: 4 },
  switchContainer: {
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  switchText: { color: '#333', fontWeight: '600' },
  switchTextActive: { color: '#000' },
});
