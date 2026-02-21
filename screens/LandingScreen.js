import React, { useEffect, useRef } from 'react';
import { View, Image, StyleSheet, Animated, StatusBar } from 'react-native';
import Constants from 'expo-constants';

const LandingScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        navigation.replace('Main');
      }, 1000);
    });
  }, []);

  return (
    <View style={styles.container}>
      {/* ✅ Fix for edge-to-edge layout */}
      <View style={styles.statusBarBackground} />
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <Animated.View style={{ opacity: fadeAnim }}>
        <Image
          source={require('../assets/icon.png')}
          style={styles.logo}
        />
      </Animated.View>
    </View>
  );
};

export default LandingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBarBackground: {
    height: Constants.statusBarHeight,
    backgroundColor: '#f2f2f2',
    width: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
});
