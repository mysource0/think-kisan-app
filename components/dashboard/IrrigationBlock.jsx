import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Colors from '../../constants/Colors';
import { onValue, ref } from 'firebase/database';
import { database } from '../../config/FirebaseConfig';

function IrrigationBlock(props) {
    const [moistureLive, setMoisturelive] = useState();
    const [autoMoisture, setAutoMoisture] = useState();
    const [relaystatus, setRelaystatus]   = useState();
    useEffect(()=>{
        const useref = ref(database, 'Device1/moisture_realtime/moisture_realtime');
        const liveMoisture = onValue(useref, (snapshot)=>{
            setMoisturelive(snapshot.val());
        })
        const autoref = ref(database, 'Device1/moisture_set_tobe');
        const autoM = onValue(autoref, (snapshot)=>{
            setAutoMoisture(snapshot.val());
        })
        const relayref = ref(database, 'Device1/relay_status');
        const relay = onValue(relayref, (snapshot)=>{
            setRelaystatus(snapshot.val());
        })
    })
    return (
        <View  style={[Colors.mini_card, Colors.flex, Colors.flex_center, irrigation_block.box]}>
            <View style={[Colors.flex, Colors.flex_row, Colors.header_background]}>
                <Text  style={Colors.headerFont}>Irrigation : </Text><Text   style={Colors.headerFont}>{relaystatus}</Text>
            </View>
            
                <View style={{display:'flex',flexDirection:'row',gap:8, justifyContent:'center'}}>
                    <View  style={[Colors.flex, Colors.flex_column, Colors.spaceBetween]}>
                        <Text  style={irrigation_block.headerFont}> Moisture Live</Text>
                        <Text  style={irrigation_block.headerFont}> Moisture Limit</Text>
                        <Text  style={irrigation_block.headerFont}> Motor Live</Text>
                    </View>
                    <View  style={[Colors.flex,  Colors.flex_column,Colors.spaceBetween]}> 
                        <Text  style={irrigation_block.headerFont}>:</Text>
                        <Text  style={irrigation_block.headerFont}>:</Text>
                        <Text  style={irrigation_block.headerFont}>:</Text>
                    </View>
                    <View  style={[Colors.flex,  Colors.flex_column, Colors.spaceBetween]}>
                        <Text  style={irrigation_block.headerFont}>{moistureLive}</Text>
                        <Text  style={irrigation_block.headerFont}>{autoMoisture}</Text>
                        <Text  style={irrigation_block.headerFont}>{relaystatus}</Text>
                    </View>
                </View>
            
        </View>
    );
}

export default IrrigationBlock;

const irrigation_block = StyleSheet.create({
    box : {
        width:'50%',
        borderColor:'black',
        borderRadius:15,
        borderWidth:2,
        margin:10,
    },
        headerFont: {
        fontWeight:'bold',
        fontSize:16,
    },
})