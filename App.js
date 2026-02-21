import React, { useEffect } from 'react';
import { View, StatusBar } from 'react-native';
import Constants from 'expo-constants';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import mobileAds from 'react-native-google-mobile-ads'; // ✅ AdMob initializer

// Existing Screens
import LandingScreen from './screens/LandingScreen';
import StandardEMICalculator from './screens/StandardEMICalculator';
import CompareLoans from './screens/CompareLoans';
import RepaymentSchedule from './screens/RepaymentSchedule';
import EMIToLoan from './screens/EMIToLoan';

// ✅ New Screens
import FDCalculator from './screens/FDCalculator';
import RDCalculator from './screens/RDCalculator';
import SIPCalculator from './screens/SIPCalculator';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const DrawerNavigator = () => (
  <Drawer.Navigator
    initialRouteName="StandardEMICalculator"
    screenOptions={{
      headerStyle: { backgroundColor: '#ffffff' },
      headerTintColor: '#000',
      drawerStyle: { backgroundColor: '#f2f2f2' },
      drawerLabelStyle: { color: '#000' },
    }}
  >
    <Drawer.Screen
      name="StandardEMICalculator"
      component={StandardEMICalculator}
      options={{ title: 'Standard EMI Calculator' }}
    />
    <Drawer.Screen
      name="CompareLoans"
      component={CompareLoans}
      options={{ title: 'Compare Loans' }}
    />
    <Drawer.Screen
      name="RepaymentSchedule"
      component={RepaymentSchedule}
      options={{ title: 'Repayment Schedule' }}
    />
    <Drawer.Screen
      name="EMIToLoan"
      component={EMIToLoan}
      options={{ title: 'EMI to Loan Eligibility' }}
    />

    {/* ✅ Newly Added Calculators */}
    <Drawer.Screen
      name="FDCalculator"
      component={FDCalculator}
      options={{ title: 'FD Calculator' }}
    />
    <Drawer.Screen
      name="RDCalculator"
      component={RDCalculator}
      options={{ title: 'RD Calculator' }}
    />
    <Drawer.Screen
      name="SIPCalculator"
      component={SIPCalculator}
      options={{ title: 'SIP Calculator' }}
    />
  </Drawer.Navigator>
);

export default function App() {
  useEffect(() => {
    mobileAds()
      .initialize()
      .then(() => {
        console.log('✅ AdMob initialized');
      });
  }, []);

  return (
    <>
      <View style={{ height: Constants.statusBarHeight, backgroundColor: '#f2f2f2' }} />
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Landing" component={LandingScreen} />
          <Stack.Screen name="Main" component={DrawerNavigator} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
