import React, { useContext, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View, Text, StatusBar, TextInput, KeyboardAvoidingView, TouchableHighlight, ToastAndroid, Alert, ActivityIndicator, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import AntDesign from '@expo/vector-icons/AntDesign';
import Colors from '../../constants/Colors';
import dataFormats from '../../constants/dataFormats';
import { auth, db } from '../../config/FirebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { UserDetailsContext } from '../../context/UserDetailsContext';

function SignIn() {
  const router = useRouter();
  const [hidePassword, setHidePassword] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUserdetails } = useContext(UserDetailsContext);

  const validateInputs = () => {
    if (!email.match(/^[\w.-]+@[\w.-]+\.\w{2,}$/)) {
      ToastAndroid.show('Please enter a valid email', ToastAndroid.SHORT);
      return false;
    }
    if (password.length < 6) {
      ToastAndroid.show('Password must be at least 6 characters', ToastAndroid.SHORT);
      return false;
    }
    return true;
  };

  const getUserDetails = async () => {
    const result = await getDoc(doc(db, 'users', email.toLowerCase()));
    if (result.exists()) {
      setUserdetails(result.data());
    } else {
      throw new Error('User data not found');
    }
  };

  const onClickSignIn = () => {
    if (!validateInputs()) return;

    setLoading(true);
    signInWithEmailAndPassword(auth, email.toLowerCase(), password)
      .then(async (response) => {
        try {
          await getUserDetails();
          setLoading(false);
          router.replace('/(tabs)/home'); // Replace with your main app route
          ToastAndroid.show('Signed in successfully', ToastAndroid.SHORT);
        } catch (error) {
          setLoading(false);
          ToastAndroid.show(error.message, ToastAndroid.SHORT);
        }
      })
      .catch((e) => {
        setLoading(false);
        if (e.code === 'auth/user-not-found') {
          ToastAndroid.show('No account found with this email', ToastAndroid.SHORT);
        } else if (e.code === 'auth/wrong-password') {
          ToastAndroid.show('Incorrect password', ToastAndroid.SHORT);
        } else {
          ToastAndroid.show(e.message, ToastAndroid.SHORT);
        }
      });
  };

  return (
    <SafeAreaView style={{backgroundColor: "lightgreen", height:'100%'}}>
      <ScrollView style={styles.container}>
        <StatusBar backgroundColor={Colors.StatusBar} barStyle="light-content" />
        <Pressable
          onPress={() => router.replace('/')}
          style={styles.backRow}
          disabled={loading}
        >
          <AntDesign name="left" size={24} style={[styles.backButton, loading && { opacity: 0.6 }]} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <View style={styles.content}>
          <Image style={styles.logo} source={require('./../../assets/images/think_kisan_logo.png')} />
          <Text style={styles.title}>User Login</Text>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={100}>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Email"
                autoCapitalize="none"
                keyboardType="email-address"
                onChangeText={text => setEmail(text.toLowerCase())}
                style={dataFormats.inputFields}
                accessible
                accessibilityLabel="Email input"
              />
              <View style={styles.passwordContainer}>
                <TextInput
                  placeholder="Password"
                  autoCapitalize="none"
                  secureTextEntry={hidePassword}
                  keyboardType={hidePassword ? undefined : 'visible-password'}
                  onChangeText={text => setPassword(text)}
                  style={[dataFormats.inputFields, { flex: 1 }]}
                  accessible
                  accessibilityLabel="Password input"
                />
                <Pressable onPress={() => setHidePassword(!hidePassword)} style={styles.eyeIcon}>
                  <AntDesign name={hidePassword ? 'eye' : 'eyeo'} size={24} color="black" />
                </Pressable>
              </View>
            </View>
          </KeyboardAvoidingView>
          <View style={styles.center}>
            <TouchableHighlight
              onPress={onClickSignIn}
              disabled={loading}
              style={[styles.createButton, loading && { opacity: 0.6 }]}
            >
              {loading ? (
                <ActivityIndicator size="large" color="white" />
              ) : (
                <Text style={styles.buttonText}>Login</Text>
              )}
            </TouchableHighlight>
          </View>
          <View style={styles.flexRow}>
            <Text>Don't have an account? </Text>
            <Pressable onPress={() => router.push('auth/signUp')} disabled={loading}>
              <Text style={[styles.textButton, loading && { opacity: 0.6 }]}>Sign Up</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
    marginTop: 10,
  },
  backButton: {
    marginRight: 4,
    color: 'blue',
  },
  backText: {
    fontWeight: 'bold',
  },
  content: {
    alignItems: 'center',
  },
  logo: {
    marginTop: 50,
    height: 200,
    width: 200,
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
    marginBottom: 20,
  },
  inputContainer: {
    width: '100%',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eyeIcon: {
    position: 'absolute',
    right: 10,
  },
  createButton: {
    marginTop: 10,
    backgroundColor: 'green',
    width: '40%',
    height: 35,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    width:100,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    flexWrap: 'wrap',
    gap: 3,
  },
  textButton: {
    color: 'blue',
    fontWeight: 'bold',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SignIn;