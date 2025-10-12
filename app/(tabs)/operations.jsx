import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { onValue, ref, set } from 'firebase/database';
import { database } from '../../config/FirebaseConfig';
import Header from '../../components/header';
import IrrigationBlock from '../../components/dashboard/IrrigationBlock';
import IrrigationMode from '../../components/dashboard/irrigationMode';
import Colors from '../../constants/Colors';
import Customslider from '../../components/customslider';
import WeatherCard from '../../components/weatherCard';
import { WebView } from 'react-native-webview';

function Operations() {
  const [moistureValue, setMoistureValue] = useState(0);        // Final value
  const [previewValue, setPreviewValue] = useState(0);          // While sliding
  const [isSliderEnabled, setIsSliderEnabled] = useState(false); // Relay flag

  // Fetch initial Firebase values
  useEffect(() => {
    const moistureRef = ref(database, 'Device1/moisture_set_tobe');
    const relayRef = ref(database, 'Device1/relay_automatic');

    const unsubscribeMoisture = onValue(moistureRef, (snapshot) => {
      const val = snapshot.val();
      if (typeof val === 'number') {
        setMoistureValue(val);
        setPreviewValue(val); // Set slider to correct position on load
      }
    });

    const unsubscribeRelay = onValue(relayRef, (snapshot) => {
      const val = snapshot.val();
      setIsSliderEnabled(val === true); // Enable only if true
    });

    return () => {
      unsubscribeMoisture();
      unsubscribeRelay();
    };
  }, []);

  // Save new value to Firebase on sliding complete
  const handleChange = (value) => {
    setMoistureValue(value);
    set(ref(database, 'Device1/moisture_set_tobe'), value);
  };

  // Update preview while sliding
  const handleSlide = (value) => {
    setPreviewValue(value);
  };

  return (
    <SafeAreaView style={{ backgroundColor: Colors.statusBarColor, height: '100%' }}>
      <ScrollView>
        <Header name="Irrigation" />
        <View style={styles.flex}>
          <IrrigationBlock />
          <IrrigationMode />
        </View>

        {/* Moisture Slider */}
        <View style={styles.container}>
          <Text style={styles.label}>Soil Moisture Set: {previewValue}%</Text>
          <Customslider
            min={0}
            max={100}
            step={1}
            initialValue={moistureValue}
            onSlide={handleSlide}
            onChange={handleChange}
          />


        </View>
        <View style={{

            margin:5,
            marginTop:30,
            borderRadius:10,
        }}>
            <WeatherCard/>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

export default Operations;

const styles = StyleSheet.create({
  flex: {
    flexDirection: 'row',
  },
  container: {
    width: '90%',
    padding: 10,
    backgroundColor: '#f0f4f0',
    borderRadius: 15,
    elevation: 3,
    alignSelf: 'center',
    marginTop: 30,
    
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
    color: '#333',
  },
  warning: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 14,
    color: 'red',
  },
});
