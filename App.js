import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet } from 'react-native';

export default function App() {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');

  const [emi, setEmi] = useState('');
  const [totalInterest, setTotalInterest] = useState('');
  const [totalAmount, setTotalAmount] = useState('');

  useEffect(() => {
    if (amount && rate && tenure) {
      const principal = parseFloat(amount);
      const annualRate = parseFloat(rate);
      const months = parseFloat(tenure);

      const monthlyRate = annualRate / 12 / 100;
      const emiCalc =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

      const total = emiCalc * months;
      const interest = total - principal;

      setEmi(emiCalc.toFixed(2));
      setTotalAmount(total.toFixed(2));
      setTotalInterest(interest.toFixed(2));
    } else {
      setEmi('');
      setTotalAmount('');
      setTotalInterest('');
    }
  }, [amount, rate, tenure]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>SmartEMI Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="Loan Amount"
        placeholderTextColor="#999"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />
      <TextInput
        style={styles.input}
        placeholder="Interest Rate (%)"
        placeholderTextColor="#999"
        keyboardType="numeric"
        value={rate}
        onChangeText={setRate}
      />
      <TextInput
        style={styles.input}
        placeholder="Tenure (months)"
        placeholderTextColor="#999"
        keyboardType="numeric"
        value={tenure}
        onChangeText={setTenure}
      />

      <View style={styles.resultBox}>
        <View style={styles.resultRow}>
          <Text style={styles.label}>Monthly EMI:</Text>
          <Text style={styles.value}>₹{emi}</Text>
        </View>
        <View style={styles.resultRow}>
          <Text style={styles.label}>Total Interest:</Text>
          <Text style={styles.value}>₹{totalInterest}</Text>
        </View>
        <View style={styles.resultRow}>
          <Text style={styles.label}>Total Amount:</Text>
          <Text style={styles.value}>₹{totalAmount}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 30,
    backgroundColor: '#E6F0FA', // soft light blue background
    flexGrow: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#0A3D62', // deep navy blue
  },
  input: {
    backgroundColor: '#FFFFFF', // white inputs
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    marginBottom: 20,
    color: '#333333', // dark text
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // for android shadow
  },
  resultBox: {
    backgroundColor: '#FFFFFF', // white box for results
    padding: 25,
    borderRadius: 12,
    marginTop: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  label: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0A3D62', // navy blue
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0A3D62',
  },
});
