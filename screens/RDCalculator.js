import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, StatusBar } from "react-native";
import Constants from "expo-constants";
import { BannerAd, BannerAdSize } from "react-native-google-mobile-ads";

export default function RDScreen() {
const [monthlyDeposit, setMonthlyDeposit] = useState("");
const [rate, setRate] = useState("");
const [months, setMonths] = useState("");

const calculateRD = () => {
const P = parseFloat(monthlyDeposit);
const annualRate = parseFloat(rate);
const N = parseFloat(months);

```
if (!P || !annualRate || !N) {
  return { maturity: "0.00", interest: "0.00" };
}

// Correct RD formula
const i = annualRate / 12 / 100; // monthly rate
const factor = (Math.pow(1 + i, N) - 1) / i;
const maturity = (P * factor).toFixed(2);
const totalDeposited = (P * N).toFixed(2);
const interest = (maturity - totalDeposited).toFixed(2);

return { maturity, interest };
```

};

const { maturity, interest } = calculateRD();

return ( <View style={styles.container}> <View style={styles.statusBarBackground} /> <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

```
  <Text style={styles.title}>📆 Recurring Deposit Calculator</Text>

  <TextInput
    style={styles.input}
    placeholder="Monthly deposit amount (e.g. 5000)"
    placeholderTextColor="#888"
    keyboardType="numeric"
    value={monthlyDeposit}
    onChangeText={setMonthlyDeposit}
  />
  <TextInput
    style={styles.input}
    placeholder="Annual interest rate (e.g. 7)"
    placeholderTextColor="#888"
    keyboardType="numeric"
    value={rate}
    onChangeText={setRate}
  />
  <TextInput
    style={styles.input}
    placeholder="Tenure in months (e.g. 36)"
    placeholderTextColor="#888"
    keyboardType="numeric"
    value={months}
    onChangeText={setMonths}
  />

  <Text style={styles.result}>💰 Maturity Amount: ₹{maturity}</Text>
  <Text style={styles.result}>📈 Interest Earned: ₹{interest}</Text>

  {/* AdMob Banner */}
  <View style={styles.adContainer}>
    <BannerAd
      unitId="ca-app-pub-9598065234550726/4924343366"
      size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
      requestOptions={{ requestNonPersonalizedAdsOnly: true }}
      onAdFailedToLoad={(err) => console.log("Ad failed:", err)}
    />
  </View>
</View>
)


}

const styles = StyleSheet.create({
container: {
flex: 1,
padding: 20,
backgroundColor: "#f7f9fc",
paddingBottom: 80,
},
statusBarBackground: {
height: Constants.statusBarHeight,
backgroundColor: "#f7f9fc",
},
title: {
fontSize: 24,
fontWeight: "bold",
textAlign: "center",
marginBottom: 25,
color: "#007AFF",
},
input: {
borderWidth: 1,
borderColor: "#ccc",
borderRadius: 10,
padding: 14,
marginBottom: 16,
fontSize: 16,
backgroundColor: "#fff",
},
result: {
fontSize: 18,
fontWeight: "600",
marginTop: 10,
color: "#007AFF",
},
adContainer: {
position: "absolute",
bottom: 0,
width: "100%",
backgroundColor: "#fff",
alignItems: "center",
},
});
