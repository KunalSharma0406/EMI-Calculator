import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, StatusBar, ScrollView } from 'react-native';
import Constants from 'expo-constants';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

export default function EMIToLoan() {
  const [emi, setEmi] = useState('');
  const [rate, setRate] = useState('');
  const [months, setMonths] = useState('');

  const calculateLoan = () => {
    const E = parseFloat(emi);
    const R = parseFloat(rate) / 12 / 100;
    const N = parseFloat(months);
    if (!E || !R || !N) return '0.00';
    const P = E * (Math.pow(1 + R, N) - 1) / (R * Math.pow(1 + R, N));
    return P.toFixed(2);
  };

  const loanAmount = calculateLoan();

  return (
    <View style={styles.container}>
      {/* ✅ Fix for visible status bar */}
      <View style={styles.statusBarBackground} />
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <Text style={styles.title}>EMI to Loan Eligibility</Text>

        <TextInput
          placeholder="Enter EMI Amount"
          placeholderTextColor="#888"
          keyboardType="numeric"
          style={styles.input}
          onChangeText={setEmi}
          value={emi}
        />
        <TextInput
          placeholder="Interest Rate (%)"
          placeholderTextColor="#888"
          keyboardType="numeric"
          style={styles.input}
          onChangeText={setRate}
          value={rate}
        />
        <TextInput
          placeholder="Tenure in Months"
          placeholderTextColor="#888"
          keyboardType="numeric"
          style={styles.input}
          onChangeText={setMonths}
          value={months}
        />

        <Text style={styles.result}>Eligible Loan Amount: ₹{loanAmount}</Text>
      </ScrollView>

      {/* ✅ Banner Ad at bottom */}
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
    backgroundColor: '#f7f9fc',
    paddingHorizontal: 20,
  },
  statusBarBackground: {
    height: Constants.statusBarHeight,
    backgroundColor: '#f7f9fc',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  result: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
    color: '#0096FF',
  },
  adContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
});
