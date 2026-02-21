import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, StatusBar, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import Constants from 'expo-constants';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

export default function FDCalculator() {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [maturity, setMaturity] = useState(null);
  const [interest, setInterest] = useState(null);

  const calculateFD = () => {
    const P = parseFloat(amount);
    const R = parseFloat(rate) / 100;
    const T = parseFloat(years);
    if (!P || !R || !T) {
      setMaturity(null);
      setInterest(null);
      return;
    }

    // ✅ Quarterly compounding formula: A = P * (1 + R/4)^(4*T)
    const n = 4;
    const A = P * Math.pow(1 + R / n, n * T);
    const totalInterest = A - P;

    setMaturity(A.toFixed(2));
    setInterest(totalInterest.toFixed(2));
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.statusBarBackground} />
        <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

        <Text style={styles.title}>🏦 Fixed Deposit (FD) Calculator</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter deposit amount (e.g. 100000)"
          placeholderTextColor="#888"
          keyboardType="numeric"
          onChangeText={setAmount}
          value={amount}
        />

        <TextInput
          style={styles.input}
          placeholder="Interest rate per annum (e.g. 7)"
          placeholderTextColor="#888"
          keyboardType="numeric"
          onChangeText={setRate}
          value={rate}
        />

        <TextInput
          style={styles.input}
          placeholder="Time period in years (e.g. 5)"
          placeholderTextColor="#888"
          keyboardType="numeric"
          onChangeText={setYears}
          value={years}
        />

        <Text onPress={calculateFD} style={styles.calculateButton}>
          Calculate
        </Text>

        {maturity && (
          <View style={styles.resultBox}>
            <Text style={styles.result}>💰 Maturity Amount: ₹{maturity}</Text>
            <Text style={styles.result}>📈 Total Interest: ₹{interest}</Text>
          </View>
        )}
      </ScrollView>

      {/* ✅ Ad Banner same as EMI screen */}
      <View style={styles.adContainer}>
        <BannerAd
          unitId="ca-app-pub-9598065234550726/4924343366"
          size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
          requestOptions={{ requestNonPersonalizedAdsOnly: true }}
          onAdFailedToLoad={(error) => console.log('Ad failed to load:', error)}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f7f9fc',
    flexGrow: 1,
    paddingBottom: 100,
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
  calculateButton: {
    backgroundColor: '#007AFF',
    color: '#fff',
    textAlign: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
  },
  resultBox: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginTop: 25,
    borderColor: '#ccc',
    borderWidth: 1,
  },
  result: {
    fontSize: 18,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 8,
  },
  adContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
});
