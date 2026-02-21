import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📱 SmartEMI Calculator</Text>

      <ScrollView contentContainerStyle={styles.menuContainer} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('RepaymentSchedule')}>
          <Text style={styles.buttonText}>📋 Repayment Schedule</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('CompareLoans')}>
          <Text style={styles.buttonText}>⚖️ Compare Loan Amounts</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('EmiToLoan')}>
          <Text style={styles.buttonText}>💰 EMI to Loan Eligibility</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('StandardEmiCalculator')}>
          <Text style={styles.buttonText}>📊 Standard EMI Calculator</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 30 // reduced padding since ad space is removed
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#007AFF',
    textAlign: 'center',
    marginBottom: 30
  },
  menuContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 20
  },
  button: {
    width: '100%',
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center'
  }
});
