import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Colors from '../../constants/Colors';
import AntDesign from '@expo/vector-icons/AntDesign';
import irrigation_block from '../../constants/irrigation_block';
import { onValue, ref } from 'firebase/database';
import { database } from '../../config/FirebaseConfig';



function Battery(props) {

    const [Transmiter, setTransmitter] = useState(0);
    const [receiver, setReceiver]      = useState(0);
    const [irrigation, setIrrigation]  = useState(0);
    useEffect(()=>{
        const txBatterypercentage = ref(database, 'Device1/Battery/tx_Battery/tx_percent');
        const txpercentage = onValue(txBatterypercentage, (snapshot)=>{
            setTransmitter(snapshot.val());
        })
        const rxBattery = ref(database, 'Device1/Battery/receiver_battery/receiver_percentage');
           const rxbatterypercent =  onValue(rxBattery, (snapshot)=>{
            setReceiver(snapshot.val())
        })
        const relayBattery = ref(database, 'Device1/Battery/relay/relay_percentage');
           const relaybatterypercent =  onValue(relayBattery, (snapshot)=>{
            setIrrigation(snapshot.val())
        })
             return () => [txpercentage(), rxbatterypercent(), relaybatterypercent()]; 
    }, [])


    return (
        <View style={[Colors.mini_card, Colors.flex, Colors.flex_center]}>
            <View style={Colors.header_background}>
                <Text style={Colors.headerFont}>Device </Text><AntDesign name="wifi" size={20} color="black" />
            </View>
            <View style={{flexDirection:'column'}}>
                               <View style={{display:'flex',flexDirection:'row',gap:6, justifyContent:'center'}}>
                                   <View  style={[Colors.flex, Colors.flex_column, Colors.spaceBetween]}>
                                       <Text  style={irrigation_block.headerFont}> Transmiter</Text>
                                       <Text  style={irrigation_block.headerFont}> Receiver</Text>
                                       <Text  style={irrigation_block.headerFont}> Irrigation</Text>
                                   </View>
                                   <View  style={[Colors.flex,  Colors.flex_column,Colors.spaceBetween]}> 
                                       <Text  style={irrigation_block.headerFont}>:</Text>
                                       <Text  style={irrigation_block.headerFont}>:</Text>
                                       <Text  style={irrigation_block.headerFont}>:</Text>
                                   </View>
                                   <View  style={[Colors.flex,  Colors.flex_column, Colors.spaceBetween]}>
                                       <Text  style={irrigation_block.headerFont}>{Transmiter}%</Text>
                                       <Text  style={irrigation_block.headerFont}>{receiver}%</Text>
                                       <Text  style={irrigation_block.headerFont}>{irrigation}%</Text>
                                   </View>
                               </View>
            </View>
        </View>
    );
}

export default Battery;

