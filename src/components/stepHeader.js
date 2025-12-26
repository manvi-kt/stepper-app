import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentStep } from '../store/formSlice';



export default function StepHeader({ navigation }) {
  const dispatch = useDispatch();  
  const currentStep = useSelector((state) => state.form.currentStep)

  return (
    <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 20 }}>
      {[1, 2, 3, 4].map(step => {
        const isSelected = step === currentStep;
        return (
            <TouchableOpacity
            key={step}
            disabled={step > currentStep}
            onPress={() => {
              navigation.navigate('Step' + step, {}); 
              dispatch(setCurrentStep(step));  
            }}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: '#4A3AFF',
              marginHorizontal: 6,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: isSelected ? '#fff' : 'transparent',
            }} >
            <Text style={{
              color: isSelected ? '#000000' : '#ffffff', 
              fontWeight: 'bold',
              fontSize: 16,
            }}>
              {step}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
