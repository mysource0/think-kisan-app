import React from 'react';

import Ionicons from '@expo/vector-icons/Ionicons';
import Octicons from '@expo/vector-icons/Octicons';
import { Text, View, TouchableOpacity, Alert } from 'react-native';
import { StyleSheet } from 'react-native';
import Colors from '../constants/Colors';
import { StatusBar } from 'react-native';


function Header(props) {
    return (
            <View style={[styles.header_style]}>
                        <StatusBar
                            backgroundColor={Colors.statusBarColor}
                            barStyle={'dark-content'}
                            hidden={false}
                        />

                <TouchableOpacity style={[styles.menu_bar]}
                   onPress={() => Alert.alert('Will Update Soon')}
                >
                    <Ionicons name="menu" size={28} color="black" />
                </TouchableOpacity>  

                <Text style={[styles.header_font]}>{props.name}</Text> 
                
                <TouchableOpacity style={[styles.search_icon]}
                onPress={() => Alert.alert('Will Update Soon')}
                >
                    
                    <Octicons name="search" size={26} color="black" />
                </TouchableOpacity>
            </View>
    );
}

export default Header;
const styles = StyleSheet.create({
    header_style : {
        backgroundColor: Colors.LightGreen,
        padding: 16,
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-around',
        alignItems:'center',
        flexWrap:'wrap',
        borderRadius:5,
        gap:"10%"
    },
    header_font : {
        fontSize:24,
        fontWeight:'bold',
        alignSelf:'center',
        color:'#0f0f0f'
    },
    search_icon:{
        alignSelf:'center'
    }


})