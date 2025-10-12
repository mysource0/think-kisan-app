import { useContext } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/header';

import FieldSet from '../../components/fieldset_legend';
import Colors from '../../constants/Colors';

import { UserDetailsContext } from '../../context/UserDetailsContext';
import SignOutButton from './../auth/signOut';




function Profile() {
  const { userDetails } = useContext(UserDetailsContext);
 

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Header name="Profile" />
        <View style={styles.content}>
          <Image
            source={require('./../../assets/images/think_kisan_logo.png')}
            style={styles.image}
          />

          <FieldSet label="Bio Data">
            <View style={styles.row}>
              <View style={styles.labelColumn}>
                <Text style={styles.label}>Name</Text>
                <Text style={styles.label}>Email</Text>
                <Text style={styles.label}>Mobile</Text>
              </View>
              <View style={styles.separatorColumn}>
                <Text style={styles.label}>:</Text>
                <Text style={styles.label}>:</Text>
                <Text style={styles.label}>:</Text>
              </View>
              <View style={styles.valueColumn}>
                <Text style={styles.value}>{userDetails.name}</Text>
                <Text style={styles.valueEmail}>{userDetails.email}</Text>
                <Text style={styles.value}>{userDetails.phonenumber}</Text>
              </View>
            </View>
          </FieldSet>
          <FieldSet label="Device Detials">

            <Text style={{fontWeight:'500'}}>Name  : Device 1</Text>
            <Text>Available Features : </Text>
            <Text>                      Transmitter</Text>
            <Text>                      Receiver</Text>
            <Text>                      Relay</Text>
          </FieldSet>
          <FieldSet label="Field Detials">
            <Text></Text>
            <Text></Text>
            <Text></Text>
            <Text></Text>
          </FieldSet>
        </View>
        <SignOutButton/>
      </ScrollView>
    </SafeAreaView>
  );
}

export default Profile;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.statusBarColor,
  },
  content: {
    alignItems: 'center',
    padding: 16,
  },
  image: {
    width: 180,
    height: 180,
    marginVertical: 20,
    borderRadius: 90,
  },
  row: {
    flexDirection: 'row',
    gap: 2,
    paddingVertical: 8,
    flexWrap: 'wrap',
  },
  labelColumn: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  separatorColumn: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  valueColumn: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingLeft: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color:'dark-grey',
    marginVertical: 4,
    color:'#123b03'
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color:'dark-grey',
    marginVertical: 4,
    flexWrap: 'wrap',
  },
  valueEmail: {
    fontSize: 14,
    fontWeight: 'bold',
    color:'black',
    marginVertical: 4,
    flexWrap: 'wrap',
    lineHeight: 20,
  },
});
