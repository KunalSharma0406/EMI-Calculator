import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, StatusBar } from 'react-native';
import Constants from 'expo-constants';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads'; // ✅ import here

export default function StandardEMICalculator() {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [months, setMonths] = useState('');

  const calculateEMI = () => {
    const P = parseFloat(amount);
    const R = parseFloat(rate) / 12 / 100;
    const N = parseFloat(months);
    if (!P || !R || !N) return '0.00';
    const emi = P * R * Math.pow(1 + R, N) / (Math.pow(1 + R, N) - 1);
    return emi.toFixed(2);
  };

  const totalEMI = calculateEMI();
  const totalAmount = (parseFloat(totalEMI) * months || 0).toFixed(2);
  const totalInterest = (totalAmount - amount || 0).toFixed(2);

  return (
    <View style={styles.container}>
      <View style={styles.statusBarBackground} />
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <Text style={styles.title}>📊 Standard EMI Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter loan amount (e.g. 500000)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        onChangeText={setAmount}
        value={amount}
      />
      <TextInput
        style={styles.input}
        placeholder="Interest rate per annum (e.g. 8)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        onChangeText={setRate}
        value={rate}
      />
      <TextInput
        style={styles.input}
        placeholder="Loan tenure in months (e.g. 60)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        onChangeText={setMonths}
        value={months}
      />

      <Text style={styles.result}>💳 EMI: ₹{totalEMI}</Text>
      <Text style={styles.result}>📈 Total Interest: ₹{totalInterest}</Text>
      <Text style={styles.result}>💰 Total Amount: ₹{totalAmount}</Text>

      {/* ✅ Ad Banner at bottom */}
      <View style={styles.adContainer}>
        <BannerAd
          unitId="ca-app-pub-9598065234550726/4924343366"
          size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
          requestOptions={{ requestNonPersonalizedAdsOnly: true }}
          onAdFailedToLoad={(error) => console.log('Ad failed to load:', error)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f7f9fc',
    paddingBottom: 80, // 🧠 Space for ad
  },
  statusBarBackground: {
    height: Constants.statusBarHeight,
    backgroundColor: '#f7f9fc',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#007AFF',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  result: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
    color: '#007AFF',
  },
  adContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
});
