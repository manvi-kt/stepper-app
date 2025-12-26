import React from 'react';
import { Text, TextInput, Alert, StyleSheet } from 'react-native';
import ScreenLayout from '../components/screenLayout';
import StepHeader from '../components/stepHeader';
import { RootStackParamList } from '../types/navigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { setCurrentStep, setField } from '../store/formSlice';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';

type Props = NativeStackScreenProps<RootStackParamList, 'Step1'>;

const Step1: React.FC<Props> = ({ navigation }) => {
  const dispatch = useDispatch();
  const { name, email, phone } = useSelector((state: RootState) => state.form.data);

  function goNext() {
    if (!name || !email || !phone) {
      Alert.alert('Error', 'All fields are required');
      return;
    }
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }
    dispatch(setCurrentStep(2));
    navigation.navigate('Step2');
  }

  return (
    <ScreenLayout
      header={<StepHeader navigation={navigation} />}
      onNext={goNext}
      showBack={false} >
      <Text style={styles.heading}>Personal Info</Text>
      <Text style={styles.subText}>
        Please provide your name, email address, and phone number
      </Text>

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={(text) => dispatch(setField({ field: 'name', value: text }))}
        placeholder="e.g. Stephen King"
      />

      <Text style={styles.label}>Email Address</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={(text) => dispatch(setField({ field: 'email', value: text }))}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholder="e.g. stephenking@lorem.com"
      />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={(text) => dispatch(setField({ field: 'phone', value: text }))}
        keyboardType="phone-pad"
        placeholder="e.g. +1 234 567 890"
      />
    </ScreenLayout>
  );
}

export default Step1;

const styles = StyleSheet.create({
  heading: { fontSize: 22, fontWeight: 'bold', color: '#000', marginBottom: 6 },
  subText: { color: '#666', marginBottom: 20 },
  label: { fontWeight: '600', marginBottom: 6, color: '#333' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
});
