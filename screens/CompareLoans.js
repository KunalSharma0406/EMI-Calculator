import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, StatusBar, ScrollView } from 'react-native';
import Constants from 'expo-constants';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

export default function CompareLoans() {
  const [loan1, setLoan1] = useState({ amount: '', rate: '', months: '' });
  const [loan2, setLoan2] = useState({ amount: '', rate: '', months: '' });

  const calculateDetails = ({ amount, rate, months }) => {
    const P = parseFloat(amount);
    const R = parseFloat(rate) / 12 / 100;
    const N = parseInt(months);
    if (!P || !R || !N) return { emi: '0.00', interest: '0.00', total: '0.00' };
    const emi = P * R * Math.pow(1 + R, N) / (Math.pow(1 + R, N) - 1);
    const total = emi * N;
    const interest = total - P;
    return {
      emi: emi.toFixed(2),
      interest: interest.toFixed(2),
      total: total.toFixed(2),
    };
  };

  const details1 = calculateDetails(loan1);
  const details2 = calculateDetails(loan2);

  return (
    <View style={styles.container}>
      <View style={styles.statusBarBackground} />
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <Text style={styles.title}>Compare Loans</Text>
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.subTitle}>Loan 1</Text>
            <TextInput
              placeholder="Enter Loan Amount"
              placeholderTextColor="#888"
              keyboardType="numeric"
              style={styles.input}
              onChangeText={(v) => setLoan1({ ...loan1, amount: v })}
              value={loan1.amount}
            />
            <TextInput
              placeholder="Interest Rate (%)"
              placeholderTextColor="#888"
              keyboardType="numeric"
              style={styles.input}
              onChangeText={(v) => setLoan1({ ...loan1, rate: v })}
              value={loan1.rate}
            />
            <TextInput
              placeholder="Tenure in Months"
              placeholderTextColor="#888"
              keyboardType="numeric"
              style={styles.input}
              onChangeText={(v) => setLoan1({ ...loan1, months: v })}
              value={loan1.months}
            />
            <Text style={styles.result}>EMI: ₹{details1.emi}</Text>
            <Text style={styles.result}>Interest: ₹{details1.interest}</Text>
            <Text style={styles.result}>Total: ₹{details1.total}</Text>
          </View>

          <View style={styles.column}>
            <Text style={styles.subTitle}>Loan 2</Text>
            <TextInput
              placeholder="Enter Loan Amount"
              placeholderTextColor="#888"
              keyboardType="numeric"
              style={styles.input}
              onChangeText={(v) => setLoan2({ ...loan2, amount: v })}
              value={loan2.amount}
            />
            <TextInput
              placeholder="Interest Rate (%)"
              keyboardType="numeric"
              placeholderTextColor="#888"
              style={styles.input}
              onChangeText={(v) => setLoan2({ ...loan2, rate: v })}
              value={loan2.rate}
            />
            <TextInput
              placeholder="Tenure in Months"
              placeholderTextColor="#888"
              keyboardType="numeric"
              style={styles.input}
              onChangeText={(v) => setLoan2({ ...loan2, months: v })}
              value={loan2.months}
            />
            <Text style={styles.result}>EMI: ₹{details2.emi}</Text>
            <Text style={styles.result}>Interest: ₹{details2.interest}</Text>
            <Text style={styles.result}>Total: ₹{details2.total}</Text>
          </View>
        </View>
      </ScrollView>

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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    width: '48%',
  },
  subTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  result: {
    color: '#0096FF',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  adContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
});
