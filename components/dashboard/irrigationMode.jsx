import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ToggleSwitch from 'toggle-switch-react-native';
import { ref, onValue, set } from 'firebase/database';
import { database } from '../../config/FirebaseConfig';
import Colors from '../../constants/Colors';
import irrigation_block from '../../constants/irrigation_block';

export default function IrrigationMode() {
  // UI state
  const [manualValue, setManualValue] = useState(false);
  const [automaticValue, setAutomaticValue] = useState(false);

  // Firebase values
  const [moistureLive, setMoistureLive] = useState(null);
  const [autoMoisture, setAutoMoisture] = useState(null);
  const [relayStatus, setRelayStatus] = useState('off');
  const [relayAutomatic, setRelayAutomatic] = useState('off');

  // Read initial values from Firebase on mount
  useEffect(() => {
    const moistureRef = ref(database, 'Device1/moisture_realtime/moisture_realtime');
    const autoMoistureRef = ref(database, 'Device1/moisture_set_tobe');
    const relayStatusRef = ref(database, 'Device1/relay_status');
    const relayAutomaticRef = ref(database, 'Device1/relay_automatic');

    const unsubscribeMoisture = onValue(moistureRef, snapshot => {
      setMoistureLive(snapshot.val());
    });
    const unsubscribeAutoMoisture = onValue(autoMoistureRef, snapshot => {
      setAutoMoisture(snapshot.val());
    });
    const unsubscribeRelayStatus = onValue(relayStatusRef, snapshot => {
      const status = snapshot.val(); // 'on' or 'off'
      setRelayStatus(status);
      setManualValue(status === 'on');
    });
    const unsubscribeRelayAuto = onValue(relayAutomaticRef, snapshot => {
      const isAuto = snapshot.val(); // 'on' or 'off'
      setRelayAutomatic(isAuto);
      setAutomaticValue(isAuto === 'on');
    });

    return () => {
      unsubscribeMoisture();
      unsubscribeAutoMoisture();
      unsubscribeRelayStatus();
      unsubscribeRelayAuto();
    };
  }, []);

  // Handle manual toggle: turn off auto, update relay_status
  const handleManualToggle = async (isOn) => {
    // disable automatic mode
    setAutomaticValue(false);
    await set(ref(database, 'Device1/relay_automatic'), 'off');

    setManualValue(isOn);
    const newStatus = isOn ? 'on' : 'off';
    await set(ref(database, 'Device1/relay_status'), newStatus);
  };

  // Handle automatic toggle: update relay_automatic
  const handleAutomaticToggle = async (isOn) => {
    setAutomaticValue(isOn);
    const newAuto = isOn ? 'on' : 'off';
    await set(ref(database, 'Device1/relay_automatic'), newAuto);
  };

  // Automatic control logic: runs when auto mode or moisture values change
  useEffect(() => {
    if (automaticValue && moistureLive !== null && autoMoisture !== null) {
      const relayStatusRef = ref(database, 'Device1/relay_status');
      const shouldTurnOn = moistureLive < autoMoisture;
      const statusString = shouldTurnOn ? 'on' : 'off';

      setRelayStatus(statusString);
      set(ref(database, 'Device1/relay_status'), statusString);

    }
  }, [automaticValue, moistureLive, autoMoisture]);

  return (
    <View style={[Colors.mini_card, Colors.flex, Colors.flex_center, irrigation_block.box]}>
      <View style={[Colors.flex, Colors.flex_row, Colors.header_background]}>
        <Text style={Colors.headerFont}>Motor</Text>
      </View>
      <View style={styles.toggleContainer}>
        <ToggleSwitch
          isOn={manualValue}
        style={styles.label1}
          label="Manual"
          onColor="green"
          offColor="grey"
          labelStyle={styles.label}
          size="medium"
          onToggle={handleManualToggle}
        />
        <ToggleSwitch

          isOn={automaticValue}
          label="Automatic"
          onColor="green"
          offColor="grey"
          labelStyle={styles.label}
          size="medium"
          onToggle={handleAutomaticToggle}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  toggleContainer: {
    flexDirection: 'column',
    gap: 10,
    paddingTop: 10,
    alignItems: 'flex-start',
  },
  label: {
    color: 'black',
    fontWeight: '900',
    fontSize: 15,
  },
    label1: {
    display:'flex',
    flexDirection:'row',
    gap:20,
  },


});
