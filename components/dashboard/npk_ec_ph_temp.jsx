import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import CircularProgress from 'react-native-circular-progress-indicator';
import { db, database } from '../../config/FirebaseConfig';
import box_dimentions from '../../constants/box_dimentions';
import Colors from '../../constants/Colors';
import irrigation_block from '../../constants/irrigation_block';
import { onValue, ref } from 'firebase/database';

function NPK_element_block(props) {
  const [latestDocId, setLatestDocId] = useState(null);
  const [latestDocData, setLatestDocData] = useState(null);
  const [error, setError] = useState(null);
  const [sensorstatus, setSensorstatus] = useState('unknown');

  // Convert epoch timestamp to IST format
  const convertEpochToIST_ddmmyyyy_12hr = (epochSeconds) => {
    if (!epochSeconds || isNaN(epochSeconds)) return 'Invalid Timestamp';
    const utcDate = new Date(epochSeconds * 1000);
    const istOffset = 0; // IST offset in ms
    const istDate = new Date(utcDate.getTime() + istOffset);

    const day = String(istDate.getDate()).padStart(2, '0');
    const month = String(istDate.getMonth() + 1).padStart(2, '0');
    const year = istDate.getFullYear();
    let hours = istDate.getHours();
    const minutes = String(istDate.getMinutes()).padStart(2, '0');
    const seconds = String(istDate.getSeconds()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    const hourStr = String(hours).padStart(2, '0');

    return `${day}/${month}/${year}, ${hourStr}:${minutes}:${seconds} ${ampm}`;
  };

  // Fetch latest document from Firestore
  useEffect(() => {
        const sensorRef = ref(database, 'weatherApi/weatherdata/sensorState');
    const usu = onValue(sensorRef, (snap) => setSensorstatus(snap.val()));

    const docRef = collection(db, 'SensorData');
    const q = query(docRef, orderBy('__name__', 'desc'), limit(1));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        if (!querySnapshot.empty) {
          const latestDoc = querySnapshot.docs[0];
          const docId = Number(latestDoc.id);
          setLatestDocId(convertEpochToIST_ddmmyyyy_12hr(docId));
          setLatestDocData(latestDoc.data());
          setError(null);
        } else {
          setError('No data found');
        }
      },
      (error) => {
        console.error('Error in real-time listener:', error);
        setError('Failed to fetch soil data');
      }
    );

    return () => {unsubscribe();
      usu()
    };
  }, []);

  // Dynamic color for pH based on ranges
  const getStrokeColor = (pH) => {
    const pHValue = parseFloat(pH);
    if (isNaN(pHValue)) return '#000000'; // Fallback for invalid pH
if (pHValue <= 0.5) return '#ff0000'; // Very Strong Acid
if (pHValue <= 0.5) return '#ff0000'; // Very Strong Acid
  if (pHValue <= 1.0) return '#ff2400';
  if (pHValue <= 1.5) return '#ff4800';
  if (pHValue <= 2.0) return '#ff6c00';
  if (pHValue <= 2.5) return '#ff9000';
  if (pHValue <= 3.0) return '#ffb400';
  if (pHValue <= 3.5) return '#ffd800';
  if (pHValue <= 4.0) return '#fffc00';
  if (pHValue <= 4.5) return '#d4ff00';
  if (pHValue <= 5.0) return '#aaff00';
  if (pHValue <= 5.5) return '#80ff00';
  if (pHValue <= 6.0) return '#55ff00';
  if (pHValue <= 6.5) return '#2aff00';
  if (pHValue <= 7.0) return '#00ff00'; // Neutral
  if (pHValue <= 7.5) return '#00ff2a';
  if (pHValue <= 8.0) return '#00ff55';
  if (pHValue <= 8.5) return '#00ff80';
  if (pHValue <= 9.0) return '#00ffaa';
  if (pHValue <= 9.5) return '#00ffd4';
  if (pHValue <= 10.0) return '#00ffff';
  if (pHValue <= 10.5) return '#00d4ff';
  if (pHValue <= 11.0) return '#00aaff';
  if (pHValue <= 11.5) return '#0080ff';
  if (pHValue <= 12.0) return '#0055ff';
  if (pHValue <= 12.5) return '#002aff';
  if (pHValue <= 13.0) return '#2400ff';
  if (pHValue <= 13.5) return '#4800ff';
    return '#bf00ff'; // Strong Base
  };

  // Helper function to format numbers to one decimal place
  const formatToOneDecimal = (value) => {
    return parseFloat(value || 0).toFixed(1);
  };

  // Debug: Log formatToOneDecimal to verify it’s a function

  return (
    <View style={[npk_box.dimentions, box_dimentions.box_center, Colors.flex_wrap, Colors.flex_row, Colors.betw]}>
      {error ? (
        <View style={{ padding: 20 }}>
          <Text style={{ fontSize: 16, color: 'red' }}>{error}</Text>
          <Button title="Retry" onPress={() => setError(null)} />
        </View>
      ) : latestDocData ? (
        <>
          <View>
            <Text style={Colors.headerFont}>Soil Data: {latestDocId}</Text>
          </View>

          {/* NPK block */}
          <View style={[Colors.flex_row, Colors.spaceBetween, npk_box.margin]}>
            <View>
              <CircularProgress
                value={parseFloat(formatToOneDecimal(latestDocData.Nitrogen))}
                radius={48}
                duration={1000}
                progressValueColor={'black'}
                activeStrokeWidth={8}
                inActiveStrokeWidth={10}
                activeStrokeColor="#2145c4"
                inActiveStrokeOpacity={0.8}
                maxValue={100}
                title={'kg/ha'}
                titleColor={'dark-grey'}
                titleStyle={{ fontWeight: 'bold' }}
              />
              <Text style={npk_box.npx_text}>Nitrogen ({formatToOneDecimal(latestDocData.Nitrogen)})</Text>
            </View>

            <View>
              <CircularProgress
                value={parseFloat(formatToOneDecimal(latestDocData.Potassium))}
                radius={48}
                duration={2000}
                progressValueColor={'blue'}
                activeStrokeWidth={8}
                activeStrokeColor="#2145c4"
                inActiveStrokeColor="skyblue"
                inActiveStrokeWidth={10}
                inActiveStrokeOpacity={0.8}
                maxValue={100}
                title={'kg/ha'}
                titleColor={'dark-grey'}
                titleStyle={{ fontWeight: 'bold' }}
              />
              <Text style={npk_box.npx_text}>Potassium ({formatToOneDecimal(latestDocData.Potassium)})</Text>
            </View>

            <View>
              <CircularProgress
                value={parseFloat(formatToOneDecimal(latestDocData.Phosphorus))}
                radius={48}
                duration={2000}
                progressValueColor={'blue'}
                activeStrokeWidth={8}
                inActiveStrokeWidth={10}
                inActiveStrokeOpacity={0.8}
                activeStrokeColor="#2145c4"
                maxValue={300}
                title={'kg/ha'}
                titleColor={'dark-grey'}
                titleStyle={{ fontWeight: 'bold' }}
              />
              <Text style={npk_box.npx_text}>Phosphorus ({formatToOneDecimal(latestDocData.Phosphorus)})</Text>
            </View>
          </View>

          {/* EC, pH, Temperature */}
          <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-evenly', gap: 25 }}>
            <View>
              <CircularProgress
                value={parseFloat(formatToOneDecimal(latestDocData.pH))}
                title="pH"
                maxValue={14}
                titleColor="blue"
                titleStyle={{ fontSize: 14, fontWeight: 'bold' }}
                radius={48}
                duration={1480}
                activeStrokeColor={getStrokeColor(latestDocData.pH)}
                activeStrokeWidth={10}
                inActiveStrokeWidth={12}
                inActiveStrokeColor="#000000"
                progressValueColor={'dark-grey'}
                progressValueStyle={{ fontSize: 25, fontWeight: 'bold' }}
              />
              <Text style={npk_box.npx_text}>pH ({formatToOneDecimal(latestDocData.pH)})</Text>
            </View>

            <View style={[Colors.flex_row, npk_box.center]}>
              <View style={{ display: 'flex', flexDirection: 'row', gap: 20, justifyContent: 'center' }}>
                <View style={[Colors.flex, Colors.flex_column, Colors.spaceBetween]}>
                  <Text style={irrigation_block.headerFont}>Temperature</Text>
                  <Text style={irrigation_block.headerFont}>E-Conductivity</Text>
                  <Text style={irrigation_block.headerFont}>Sensor State</Text>
                </View>

                <View style={[Colors.flex, Colors.flex_column, Colors.spaceBetween]}>
                  <Text style={irrigation_block.headerFont}>:</Text>
                  <Text style={irrigation_block.headerFont}>:</Text>
                  <Text style={irrigation_block.headerFont}>:</Text>
                </View>

                <View style={[Colors.flex, Colors.flex_column, Colors.spaceBetween]}>
                  <Text style={irrigation_block.headerFont}>{formatToOneDecimal(latestDocData.Temperature)} °C</Text>
                  <Text style={irrigation_block.headerFont}>{formatToOneDecimal(latestDocData.Electrical_Conductivity)} mS/cm</Text>
                  <Text style={irrigation_block.headerFont}>{sensorstatus || "offline"}</Text>
                </View>
              </View>
            </View>
          </View>
        </>
      ) : (
        <Text style={{ padding: 20, fontSize: 16 }}>Loading latest soil data...</Text>
      )}
    </View>
  );
}

export default NPK_element_block;

const npk_box = StyleSheet.create({
  dimentions: {
    borderRadius: 20,
    borderWidth: 2,
    paddingBottom: 10,
  },
  margin: {
    margin: 10,
    gap: 10,
  },
  npx_text: {
    textAlign: 'center',
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0f0f0f',
  },
  center: {
    justifyContent: 'space-evenly',
  },
});