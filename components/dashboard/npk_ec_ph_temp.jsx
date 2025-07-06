import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import CircularProgress from 'react-native-circular-progress-indicator';
import { db } from '../../config/FirebaseConfig';
import box_dimentions from '../../constants/box_dimentions';
import Colors from '../../constants/Colors';
import irrigation_block from '../../constants/irrigation_block';

function NPK_element_block(props) {
    const [latestDocId, setLatestDocId] = useState();
    const [latestDocData, setLatestDocData] = useState();
useEffect(() => {
  const docRef = collection(db, 'SensorData');
  const q = query(docRef, orderBy('__name__', 'desc'), limit(1));

  const unsubscribe = onSnapshot(q, (querySnapshot) => {
    if (!querySnapshot.empty) {
      const latestDoc = querySnapshot.docs[0];


const convertEpochToIST_ddmmyyyy_12hr = (epochSeconds) => {
  const utcDate = new Date(epochSeconds * 1000);
  const istOffset = 5.5 * 60 * 60 * 1000; // IST offset in ms
  const istDate = new Date(utcDate.getTime() + istOffset);

  const day = String(istDate.getDate()).padStart(2, '0');
  const month = String(istDate.getMonth() + 1).padStart(2, '0');
  const year = istDate.getFullYear();

  let hours = istDate.getHours();
  const minutes = String(istDate.getMinutes()).padStart(2, '0');
  const seconds = String(istDate.getSeconds()).padStart(2, '0');

  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12; // Convert 0 => 12 for 12AM

  const hourStr = String(hours).padStart(2, '0');

  return `${day}/${month}/${year}, ${hourStr}:${minutes}:${seconds} ${ampm}`;
};



      setLatestDocId(convertEpochToIST_ddmmyyyy_12hr(Number(latestDoc.id)));
      setLatestDocData(latestDoc.data());
    } else {
      console.log("No data found");
    }
  }, (error) => {
    console.error("Error in real-time listener:", error);
  });

  return () => unsubscribe(); 
}, []);

    





      const [value, setValue] = useState(0);
      useEffect(() => {
            let interval = setInterval(() => {
                setValue(prev => {
                    if (prev >= 14) {
                    clearInterval(interval);
                    return 14;
                    }
                    return prev + 1;
                });
            }, 300); // Adjust speed
             return () => clearInterval(interval);
        }, []);

  // Dynamically pick color based on value
const getStrokeColor = (pH) => {
   switch (pH) {
    case 0: return '#ff0000'; // Red - Strong Acid
    case 1: return '#ff4800'; // Reddish Orange
    case 2: return '#ff8000'; // Orange
    case 3: return '#ffbf00'; // Yellow Orange
    case 4: return '#ffff00'; // Yellow
    case 5: return '#bfff00'; // Yellow-Green
    case 6: return '#80ff00'; // Lime Green
    case 7: return '#00ff00'; // Green (Neutral)
    case 8: return '#00ff80'; // Green-Cyan
    case 9: return '#00ffff'; // Cyan
    case 10: return '#0080ff'; // Light Blue
    case 11: return '#0048ff'; // Blue
    case 12: return '#4800ff'; // Indigo
    case 13: return '#8000ff'; // Violet
    case 14: return '#bf00ff'; // Purple - Strong Base
    default: return '#000000'; // Fallback: black
  }
};

   return (
  <View style={[npk_box.dimentions, box_dimentions.box_center, Colors.flex_wrap, Colors.flex_row, Colors.betw]}>
    {latestDocData ? (
      <>
        <View>
          <Text style={Colors.headerFont}>Soil Data : {latestDocId || null}</Text>
        </View>

        {/* NPK block */}
        <View style={[Colors.flex_row, Colors.spaceBetween, npk_box.margin]}>
          <View>
            <CircularProgress
              value={latestDocData.Nitrogen || 0}
              radius={48}
              duration={1000}
              progressValueColor={'black'}
              activeStrokeWidth={8}
              inActiveStrokeWidth={10}
              activeStrokeColor="#2145c4"
              inActiveStrokeOpacity={0.8}
              maxValue={100}
              title={'KM/H'}
              titleColor={'dark-grey'}
              titleStyle={{ fontWeight: 'bold' }}
            />
            <Text style={npk_box.npx_text}>Nitrogen</Text>
          </View>

          <View>
            <CircularProgress
              value={latestDocData.Potassium || 0}
              radius={48}
              duration={2000}
              progressValueColor={'blue'}
              activeStrokeWidth={8}
              activeStrokeColor="#2145c4"
              inActiveStrokeColor="skyblue"
              inActiveStrokeWidth={10}
              inActiveStrokeOpacity={0.8}
              maxValue={100}
              title={'KM/H'}
              titleColor={'dark-grey'}
              titleStyle={{ fontWeight: 'bold' }}
            />
            <Text style={npk_box.npx_text}>Potassium</Text>
          </View>

          <View>
            <CircularProgress
              value={latestDocData.Phosphorus || 0}
              radius={48}
              duration={2000}
              progressValueColor={'blue'}
              activeStrokeWidth={8}
              inActiveStrokeWidth={10}
              inActiveStrokeOpacity={0.8}
              activeStrokeColor="#2145c4"
              maxValue={300}
              title={'KM/H'}
              titleColor={'dark-grey'}
              titleStyle={{ fontWeight: 'bold' }}
            />
            <Text style={npk_box.npx_text}>Phosphorus</Text>
          </View>
        </View>

        {/* EC, PH, Temperature */}
        <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-evenly', gap: 50 }}>
          <View>
            <CircularProgress
              value={latestDocData.pH || 0}
              title="Ph"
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
                <Text style={irrigation_block.headerFont}>{latestDocData.Temperature || 0}%</Text>
                <Text style={irrigation_block.headerFont}>{latestDocData.Electrical_Conductivity || 0}%</Text>
                <Text style={irrigation_block.headerFont}>off</Text>
              </View>
            </View>
          </View>
        </View>
      </>
    ) : (
      <Text style={{ padding: 20, fontSize: 16 }}>Loading latest soil data... {'\n'} Please Close and Reopen the App</Text>
    )}
  </View>
);

}

export default NPK_element_block;

const npk_box = StyleSheet.create({
    dimentions: {
        borderRadius:35,
        borderWidth:2,
        borderRadius:20,
        paddingBottom:10

    },
    neg_margin : {
        marginTop:'-4%'
    },
    center : {
        justifyContent:'space-evenly',

    },
    margin : {
        margin:10,
        gap: 10,
    },
    npx_text  : {
        textAlign:'center',
        fontSize:15,
        fontWeight:'bold',
        color:'#0f0f0f'
    },
    ec_temp : {
        fontSize:19,
        fontWeight:'bold',
        color:'#0f0f0f'
    },


});