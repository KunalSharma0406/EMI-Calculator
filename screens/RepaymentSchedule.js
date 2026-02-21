import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, StatusBar } from 'react-native';
import Constants from 'expo-constants';

export default function RepaymentSchedule() {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [months, setMonths] = useState('');
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    const P = parseFloat(amount);
    const R = parseFloat(rate) / 12 / 100;
    const N = parseInt(months);

    if (!P || !R || !N) {
      setSchedule([]);
      return;
    }

    const emi = P * R * Math.pow(1 + R, N) / (Math.pow(1 + R, N) - 1);
    let balance = P;
    let fullSchedule = [];

    for (let i = 1; i <= N; i++) {
      const interest = balance * R;
      let principal = emi - interest;

      // If this is the last payment or the balance is less than EMI
      if (principal > balance) {
        principal = balance;
      }

      const actualEmi = principal + interest;
      balance -= principal;

      fullSchedule.push({
        month: i,
        emi: actualEmi.toFixed(2),
        principal: principal.toFixed(2),
        interest: interest.toFixed(2),
        balance: balance > 0 ? balance.toFixed(2) : '0.00'
      });

      if (balance <= 0) break;
    }

    setSchedule(fullSchedule);
  }, [amount, rate, months]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* ✅ Status bar fix */}
      <View style={styles.statusBarBackground} />
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <Text style={styles.title}>Repayment Schedule</Text>

      <TextInput
        placeholder="Enter Loan Amount"
        placeholderTextColor="#888"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setAmount}
        value={amount}
      />
      <TextInput
        placeholder="Annual Interest Rate (%)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setRate}
        value={rate}
      />
      <TextInput
        placeholder="Loan Tenure (in months)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setMonths}
        value={months}
      />

      {schedule.length > 0 && (
        <View style={styles.headerRow}>
          <Text style={styles.header}>Month</Text>
          <Text style={styles.header}>EMI</Text>
          <Text style={styles.header}>Principal</Text>
          <Text style={styles.header}>Interest</Text>
          <Text style={styles.header}>Balance</Text>
        </View>
      )}

      {schedule.map((item) => (
        <View key={item.month} style={styles.row}>
          <Text style={styles.cell}>{item.month}</Text>
          <Text style={styles.cell}>₹{item.emi}</Text>
          <Text style={styles.cell}>₹{item.principal}</Text>
          <Text style={styles.cell}>₹{item.interest}</Text>
          <Text style={styles.cell}>₹{item.balance}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    paddingTop: 0,
  },
  statusBarBackground: {
    height: Constants.statusBarHeight,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    paddingBottom: 5,
    marginBottom: 5,
  },
  header: {
    flex: 1,
    fontWeight: 'bold',
    fontSize: 12,
    color: '#000',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 4,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
  },
  cell: {
    flex: 1,
    fontSize: 12,
    color: '#333',
  },
});
