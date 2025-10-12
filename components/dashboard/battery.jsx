import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Colors from '../../constants/Colors';
import irrigation_block from '../../constants/irrigation_block';
import { onValue, ref } from 'firebase/database';
import { database } from '../../config/FirebaseConfig';


function Battery(props) {

    const [Transmiter, setTransmitter] = useState(0);
    const [receiver, setReceiver]      = useState(0);
    const [irrigation, setIrrigation]  = useState(0);
    const [wifistatus, setwifistatus]  = useState();
    useEffect(()=>{
        const txBatterypercentage = ref(database, 'tx_Battery/tx_percent');
        const txpercentage = onValue(txBatterypercentage, (snapshot)=>{
            
            setTransmitter(snapshot.val());
        })
        const wifiref = ref(database, "Device1/wifi_status/status");
        const wifi_indicator = onValue(wifiref, (snapshot)=>{
            snapshot.val() == "ON" ? setwifistatus("🌐") : setwifistatus("🚫");
        })
        const rxBattery = ref(database, 'receiver_battery/receiver_percentage');
           const rxbatterypercent =  onValue(rxBattery, (snapshot)=>{
            setReceiver(snapshot.val())
        })
        const relayBattery = ref(database, 'relay/relay_percentage');
           const relaybatterypercent =  onValue(relayBattery, (snapshot)=>{
            setIrrigation(snapshot.val())
        })
             return () => [txpercentage(), rxbatterypercent(), relaybatterypercent(), wifi_indicator()]; 
    }, [])


    return (
        <View style={[Colors.mini_card, Colors.flex, Colors.flex_center]}>
            <View style={Colors.header_background}>
                <Text style={Colors.headerFont}>Device {wifistatus}</Text>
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

