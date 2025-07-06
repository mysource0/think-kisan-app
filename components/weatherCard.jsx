import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import * as Location from 'expo-location';
import { ref, set } from 'firebase/database';
import { database } from '../config/FirebaseConfig';


// Replace this with your WeatherAPI.com key
const WEATHER_API_KEY = '76142871663349e9a2e92755251906';

const WeatherScreen = () => {
  const [weather, setWeather] = useState(null);
  const [locationName, setLocationName] = useState('');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

useEffect(() => {
  (async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        setLoading(false);
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = loc.coords;

      const placemarks = await Location.reverseGeocodeAsync({ latitude, longitude });
      const city = placemarks[0]?.city || placemarks[0]?.name || 'Unknown';
      setLocationName(city);

      const response = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=${WEATHER_API_KEY}&q=${latitude},${longitude}`
      );
      const data = await response.json();
      setWeather(data);

      // 🔥 Write to Firebase
      const {
        current: { temp_c, wind_kph, humidity, condition },
      } = data;

      set(ref(database, 'Device1/weatherdata/temperature'), temp_c);
      set(ref(database, 'Device1/weatherdata/wind'), wind_kph);
      set(ref(database, 'Device1/weatherdata/humidity'), humidity);
      set(ref(database, 'Device1/weatherdata/icon'), `https:${condition.icon}`);

    } catch (error) {
      console.error('Error fetching weather:', error);
      setErrorMsg('Could not fetch weather data');
    } finally {
      setLoading(false);
    }
  })();
}, []);


  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 40 }} />;
  if (errorMsg) return <Text style={styles.error}>{errorMsg}</Text>;
  if (!weather) return null;

  const {
    current: {
      temp_c,
      feelslike_c,
      humidity,
      wind_kph,
      condition,
      uv,
      pressure_mb,
      vis_km,
      cloud,
      is_day,
    },
    location: { localtime },
  } = weather;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.city}>{locationName}</Text>
      <Text style={styles.time}>Local Time: {localtime}</Text>
      <Image
        source={{ uri: `https:${condition.icon}` }}
        style={styles.icon}
      />
      <Text style={styles.temp}>{temp_c}°C</Text>
      <Text style={styles.condition}>{condition.text}</Text>

      <View style={styles.infoBox}>
        <InfoRow label="Feels Like" value={`${feelslike_c}°C`} />
        <InfoRow label="Humidity" value={`${humidity}%`} />
        <InfoRow label="Wind Speed" value={`${wind_kph} km/h`} />
        <InfoRow label="UV Index" value={uv} />
        <InfoRow label="Pressure" value={`${pressure_mb} mb`} />
        <InfoRow label="Visibility" value={`${vis_km} km`} />
        <InfoRow label="Cloud" value={`${cloud}%`} />
        <InfoRow label="Daytime" value={is_day ? 'Yes' : 'No'} />
      </View>
    </ScrollView>
  );
};

const InfoRow = ({ label, value }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}:</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

export default WeatherScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#eef6fd',
    flex: 1,
    borderRadius:15,
  },
  city: {
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 6,
  },
  time: {
    fontSize: 16,
    textAlign: 'center',
    color: '#444',
    marginBottom: 16,
  },
  icon: {
    width: 100,
    height: 100,
    alignSelf: 'center',
  },
  temp: {
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
  },
  condition: {
    fontSize: 20,
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    elevation: 2,
    shadowColor: '#ccc',
    marginTop: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
  },
  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 30,
  },
});
