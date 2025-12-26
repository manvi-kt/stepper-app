import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import ScreenLayout from '../components/screenLayout';
import StepHeader from '../components/stepHeader';
import { RootStackParamList } from '../types/navigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { setCurrentStep, setField } from '../store/formSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Step3'>;

const Step3: React.FC<Props> = ({ navigation}) => {
  const dispatch = useDispatch();
  const { addons, billing } = useSelector((state: RootState) => state.form.data);
  const isYearly = billing === 'yearly';

  function toggleAddon(addon: string) {
    const newAddons = addons.includes(addon)
      ? addons.filter(a => a !== addon)
      : [...addons, addon];
    dispatch(setField({ field: 'addons', value: newAddons }));
  }

  const addonOptions = [
    { name: 'Online service', monthly: 1, desc: 'Access to multiplayer games' },
    { name: 'Larger storage', monthly: 2, desc: 'Extra 1TB of cloud save' },
    { name: 'Customizable profile', monthly: 2, desc: 'Custom theme on your profile' },
  ];


  function goNext() {
    dispatch(setCurrentStep(4));
    navigation.navigate('Step4');
  }

  function goBack() {
    dispatch(setCurrentStep(2));
    navigation.goBack();
  }

  return (
    <ScreenLayout
      header={<StepHeader navigation={navigation} />}
      onBack={goBack}
      onNext={goNext}  >
      <Text style={styles.heading}>Pick add-ons</Text>
      <Text style={styles.subText}>
        Add-ons help enhance your gaming experience.
      </Text>

      {addonOptions.map(a => {
        const selected = addons.includes(a.name);
        const price = isYearly ? a.monthly * 10 : a.monthly;
        const priceText = isYearly ? `+$${price}/yr` : `+$${price}/mo`;

        return (
          <TouchableOpacity
            key={a.name}
            onPress={() => toggleAddon(a.name)}
            style={[
              styles.addonButton,
              selected && styles.addonButtonSelected,
            ]}  >
            <View style={styles.addonContent}>
              <View style={styles.checkboxContainer}>
                <View
                  style={[
                    styles.checkbox,
                    selected && styles.checkboxSelected,
                  ]}
                />
                {selected && <Text style={styles.tickMark}>✓</Text>}
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.addonText}>{a.name}</Text>
                <Text style={styles.addonDesc}>{a.desc}</Text>
              </View>
              <Text style={styles.addonPrice}>{priceText}</Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScreenLayout>
  );
}

export default Step3;

const styles = StyleSheet.create({
  heading: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#000', 
    marginBottom: 8 
  },
  subText: { 
    fontSize: 14, 
    color: '#666', 
    marginBottom: 20 
  },
  addonButton: {
    borderWidth: 1,
    borderColor: '#D6D9E6',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  addonButtonSelected: {
    borderColor: '#483EFF',
    backgroundColor: '#F8F9FF',
  },
  addonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  checkboxContainer: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#D6D9E6',
    backgroundColor: 'transparent',
  },
  checkboxSelected: {
    borderColor: '#483EFF',
    backgroundColor: '#483EFF',
  },
  tickMark: {
    position: 'absolute',
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    lineHeight: 20,
  },
  textContainer: { flex: 1 },
  addonText: { 
    fontSize: 16, 
    color: '#333', 
    fontWeight: '600' 
  },
  addonDesc: { 
    fontSize: 12, 
    color: '#666', 
    marginTop: 2 
  },
  addonPrice: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#483EFF' 
  },
});
