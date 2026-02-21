import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, StatusBar } from 'react-native';
import Constants from 'expo-constants';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

export default function SIPScreen() {
  const [monthlyInvestment, setMonthlyInvestment] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');

  const calculateSIP = () => {
    const P = parseFloat(monthlyInvestment);
    const R = parseFloat(rate) / 100 / 12;
    const N = parseFloat(years) * 12;
    if (!P || !R || !N) return { maturityAmount: '0.00', investedAmount: '0.00', gain: '0.00' };

    const maturityAmount = (P * (Math.pow(1 + R, N) - 1) / R * (1 + R)).toFixed(2);
    const investedAmount = (P * N).toFixed(2);
    const gain = (maturityAmount - investedAmount).toFixed(2);

    return { maturityAmount, investedAmount, gain };
  };

  const { maturityAmount, investedAmount, gain } = calculateSIP();

  return (
    <View style={styles.container}>
      <View style={styles.statusBarBackground} />
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <Text style={styles.title}>📈 SIP Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="Monthly investment amount (e.g. 2000)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        onChangeText={setMonthlyInvestment}
        value={monthlyInvestment}
      />
      <TextInput
        style={styles.input}
        placeholder="Expected annual return (e.g. 12)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        onChangeText={setRate}
        value={rate}
      />
      <TextInput
        style={styles.input}
        placeholder="Investment duration in years (e.g. 10)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        onChangeText={setYears}
        value={years}
      />

      <Text style={styles.result}>💰 Maturity Amount: ₹{maturityAmount}</Text>
      <Text style={styles.result}>💵 Invested Amount: ₹{investedAmount}</Text>
      <Text style={styles.result}>📊 Total Gain: ₹{gain}</Text>

      {/* ✅ Ad Banner */}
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
    paddingBottom: 80,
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
