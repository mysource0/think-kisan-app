import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../constants/Colors';

const FieldSet = ({ label, children }) => {
  return (
    
    <View style={styles.fieldSet}>
      <Text style={styles.legend}>{label}</Text>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  fieldSet: {
    margin: 10,
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#aaa',
    position: 'relative',
    width:'85%'
  },
  legend: {
    position: 'absolute',
    top: -12,
    left: 10,
    backgroundColor: '#fff',
    paddingHorizontal: 4,
    borderRadius:5,
    backgroundColor:Colors.LightGreen,
    fontSize: 14,
    color: 'dark-grey',
    fontWeight:'300'
  },
});

export default FieldSet;
