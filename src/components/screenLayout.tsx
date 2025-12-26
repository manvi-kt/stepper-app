import React, { ReactNode } from 'react';
import { View, StyleSheet, ImageBackground } from 'react-native';
import BottomActions from './bottomActions';
import { SafeAreaView } from 'react-native-safe-area-context';


interface ScreenLayoutProps {
    header: ReactNode;
    children: ReactNode;
    onNext?: () => void;
    onBack?: () => void;
    isConfirmStep?: boolean;
    showBack?: boolean;
  }
  
  const ScreenLayout: React.FC<ScreenLayoutProps> = ({
    header,
    children,
    onNext,
    onBack,
    isConfirmStep = false,
    showBack = true,
  }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('../assets/pattern.jpg')}
        style={styles.topBg}
        resizeMode="cover"
      />

      <View style={styles.bottomBg} />

      <View style={styles.headerOverlay}>
        {header}
      </View>

      <View style={styles.card}>
        {children}
      </View>

      <BottomActions
        onNext={onNext}
        onBack={onBack}
        showBack={showBack}
        isConfirmStep={isConfirmStep} 
      />
      
    </SafeAreaView >
  );
}

export default ScreenLayout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  topBg: {
    height: '50%',
  },

  bottomBg: {
    flex: 1,
    backgroundColor: '#EAF2FF',
  },

  headerOverlay: {
    position: 'absolute',
    top: 120,           
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 20,         
    elevation: 20,    
  },

  card: {
    position: 'absolute',
    top: '22%',
    left: 20,
    right: 20,

    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,

    zIndex: 10,
    elevation: 10,

    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
});
