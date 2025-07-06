import React, { useState, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

import Colors from '../../constants/Colors';
import Header from '../../components/header';
import Battery from '../../components/dashboard/battery';

// 🔜 Uncomment these as needed
import Weather from '../../components/dashboard/weather';
import NPK_element_block from '../../components/dashboard/npk_ec_ph_temp';
import DropdownComponent from '../../components/deviceList';
import IrrigationBlock from '../../components/dashboard/IrrigationBlock';
import IrrigationMode from '../../components/dashboard/irrigationMode';
import Graph from '../../components/graphs';

function Home() {
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    // Simulate network/data fetching
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchData().then(() => {
      setRefreshing(false);
    });
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Header name="Control Panel" />
        
        {/* 🔽 Uncomment if you want the device dropdown */}
        <DropdownComponent />

        <View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            <Battery />
            <Weather />
          </View>

          <View>
            <NPK_element_block />
          </View>

          <View style={[Colors.flex, Colors.flex_row]}>
            <IrrigationBlock />
            <IrrigationMode />
          </View>

          <View>
            <Graph />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.statusBarColor,
  },
  scrollView: {
    paddingBottom: 20, // optional: spacing at bottom
  },
});
