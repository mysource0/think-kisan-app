import React, { useState, useContext } from 'react';
import { SafeAreaView, ScrollView, StatusBar, TextInput, TouchableOpacity, Pressable, View, Text, Image, ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Alert } from 'react-native';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
import { auth, db } from '../../config/FirebaseConfig';
import { UserDetailsContext } from '../../context/UserDetailsContext';
import Colors from '../../constants/Colors';
import dataFormats from '../../constants/dataFormats';

function SignUp() {
  const router = useRouter();
  const { setUserdetails } = useContext(UserDetailsContext);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phonenumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const validateInputs = () => {
    if (!fullName.trim()) return 'Please enter your full name';
    if (!email.match(/^[\w.-]+@[\w.-]+\.\w{2,}$/)) return 'Please enter a valid email';
    if (!phonenumber.match(/^\d{10}$/)) return 'Please enter a valid 10-digit phone number';
    if (password.length < 6) return 'Password must be at least 6 characters';
    if (password !== confirmPassword) return 'Passwords do not match';
    return null;
  };

  const SaveUser = async (user) => {
    const data = {
      name: fullName,
      email: email.toLowerCase(),
      phonenumber: phonenumber,
      member: false,
      uid: user?.uid,
      sensorid: []
    };
    try {
      await setDoc(doc(db, 'users', email), data);
      setUserdetails(data);
    } catch (error) {
      throw new Error('Failed to save user data: ' + error.message);
    }
  };

  const CreateNewAccount = () => {
    setLoading(true);
    const validationError = validateInputs();
    if (validationError) {
      setLoading(false);
      Alert.alert('Error', validationError);
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then(async (resp) => {
        const user = resp.user;
        try {
          await SaveUser(user);
          setLoading(false);
          Alert.alert('Success', 'Account Created Successfully', [
            { text: 'OK', onPress: () => router.replace('/auth/signIn') }
          ]);
        } catch (error) {
          setLoading(false);
          Alert.alert('Error', error.message);
        }
      })
      .catch((e) => {
        setLoading(false);
        if (e.code === 'auth/email-already-in-use') {
          Alert.alert('Error', 'This email is already registered');
        } else {
          Alert.alert('Error', e.message);
        }
      });
  };

  return (
    <SafeAreaView style={{backgroundColor:"lightgreen", height:'100%'}}>
      <ScrollView contentContainerStyle={styles.container}>
        <StatusBar backgroundColor={Colors.StatusBar} hidden={false} barStyle="light-content" />
        <View>
          <Pressable
            disabled={loading}
            onPress={() => router.replace('/')}
            style={styles.backRow}
          >
            <AntDesign name="left" size={24} style={[styles.backButton, loading && { opacity: 0.6 }]} />
            <Text style={styles.backText}>Back</Text>
          </Pressable>
        </View>
        <Image style={styles.logo} source={require('./../../assets/images/think_kisan_logo.png')} />
        <Text style={{fontSize:20, alignSelf:'center', fontWeight:'500'}}>Create Your Account</Text>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} >
          <TextInput
            autoCorrect={false}
            placeholder="Name"
            value={fullName}
            onChangeText={setFullName}
            style={dataFormats.inputFields}
            accessible
            accessibilityLabel="Full name input"
          />
          <TextInput
            autoCorrect={false}
            placeholder="Phone Number"
            keyboardType="phone-pad"
            value={phonenumber}
            onChangeText={setPhoneNumber}
            style={dataFormats.inputFields}
            accessible
            accessibilityLabel="Phone number input"
          />
          <TextInput
            autoCorrect={false}
            placeholder="Email"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={text => setEmail(text.toLowerCase())}
            style={dataFormats.inputFields}
            accessible
            accessibilityLabel="Email input"
          />
          <TextInput
            autoCorrect={false}
            placeholder="Enter Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={dataFormats.inputFields}
            accessible
            accessibilityLabel="Password input"
          />
          <TextInput
            autoCorrect={false}
            placeholder="Confirm Password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            style={dataFormats.inputFields}
            accessible
            accessibilityLabel="Confirm password input"
          />
          <View style={styles.center}>
            <TouchableOpacity
              onPress={CreateNewAccount}
              disabled={loading}
              style={[styles.createButton, loading && { opacity: 0.6 }]}
            >
              {loading ? (
                <ActivityIndicator color={Colors.White} size="small" />
              ) : (
                <Text style={styles.createText}>Create</Text>
              )}
            </TouchableOpacity>
          </View>
          <View style={styles.flexRow}>
            <Text>Already have an account? </Text>
            <Pressable onPress={() => router.push('auth/signIn')} disabled={loading}>
              <Text style={[styles.textButton, loading && { opacity: 0.6 }]}>Sign In</Text>
            </Pressable>
          </View>
          <View style={{padding:100}}></View>
        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingBottom: 40,
  },
  logo: {
    alignSelf: 'center',
    height: 200,
    width: 200,
    marginTop: 20,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,

    marginTop:20,
  },
  backButton: {
    marginRight: 4,
    color: 'blue',
  },
  backText: {
    fontWeight: 'bold',
  },
  createButton: {
    backgroundColor: 'green',
    width: '40%',
    height: 35,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  createText: {
    color: Colors.White,
    fontWeight: 'bold',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  textButton: {
    color: 'blue',
    fontWeight: 'bold',
    marginLeft: 5,
  },
});

export default SignUp;