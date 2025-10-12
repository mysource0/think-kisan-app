import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import Colors from '../../constants/Colors';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import battery_style from '../../constants/battery_style';
import irrigation_block from '../../constants/irrigation_block';
import { onValue, ref } from 'firebase/database';
import { database } from '../../config/FirebaseConfig';

function Weather() {
  const [temperature, setTemperature] = useState(null);
  const [humidity, setHumidity] = useState(null);
  const [wind, setWind] = useState(null);
  const [iconUrl, setIconUrl] = useState(null);

  useEffect(() => {
    const tempRef = ref(database, 'weatherApi/weatherdata/temperature');
    const humRef = ref(database, 'weatherApi/weatherdata/humidity');
    const windRef = ref(database, 'weatherApi/weatherdata/wind');
    const iconRef = ref(database, 'weatherApi/weatherdata/icon');

    const unsub1 = onValue(tempRef, (snap) => setTemperature(snap.val()));
    const unsub2 = onValue(humRef, (snap) => setHumidity(snap.val()));
    const unsub3 = onValue(windRef, (snap) => setWind(snap.val()));
    const unsub4 = onValue(iconRef, (snap) => setIconUrl(snap.val()));

    return () => {
      unsub1();
      unsub2();
      unsub3();
      unsub4();
    };
  }, []);

  return (
    <View style={[Colors.mini_card, Colors.flex, Colors.flex_center]}>
      <View style={Colors.header_background}>
        <Text style={Colors.headerFont}>Weather </Text>
        {iconUrl ? (
          <Image source={{ uri: iconUrl }} style={{ width: 24, height: 24, marginLeft: 5 }} />
        ) : (
          <MaterialCommunityIcons name="weather-cloudy" size={24} color="black" />
        )}
      </View>

      <View style={{ flexDirection: 'column' }}>
        <View style={{ display: 'flex', flexDirection: 'row', gap: 6, justifyContent: 'center' }}>
          <View style={[Colors.flex, Colors.flex_column, Colors.spaceBetween]}>
            <Text style={irrigation_block.headerFont}> Temperature</Text>
            <Text style={irrigation_block.headerFont}> Wind</Text>
            <Text style={irrigation_block.headerFont}> Humidity</Text>
          </View>

          <View style={[Colors.flex, Colors.flex_column, Colors.spaceBetween]}>
            <Text style={irrigation_block.headerFont}>:</Text>
            <Text style={irrigation_block.headerFont}>:</Text>
            <Text style={irrigation_block.headerFont}>:</Text>
          </View>

          <View style={[Colors.flex, Colors.flex_column, Colors.spaceBetween]}>
            <Text style={irrigation_block.headerFont}>
              {temperature !== null ? `${temperature}°C` : '--'}
            </Text>
            <Text style={irrigation_block.headerFont}>
              {wind !== null ? `${wind} km/h` : '--'}
            </Text>
            <Text style={irrigation_block.headerFont}>
              {humidity !== null ? `${humidity}%` : '--'}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export default Weather;
