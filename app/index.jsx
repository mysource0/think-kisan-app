import { useRouter } from 'expo-router';
import { StyleSheet, Text, View, TouchableOpacity, ImageBackground, StatusBar, ActivityIndicator } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import Colors from '../constants/Colors';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { db, auth } from '../config/FirebaseConfig';
import { useContext } from 'react';
import { UserDetailsContext } from '../context/UserDetailsContext';

export default function Index() {
  const router = useRouter();
  const image = require('../assets/images/kisan.png');
  const { setUserdetails } = useContext(UserDetailsContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user && user.email) {
        try {
          const result = await getDoc(doc(db, 'users', user.email.toLowerCase()));
          if (result.exists()) {
            setUserdetails(result.data());
            router.replace('/(tabs)/home');
          } else {
            console.error('User data not found');
          }
        } catch (error) {
          console.error('Error fetching user data:', error.message);
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color={Colors.White} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" hidden={true}/>
      <SafeAreaView style={styles.container} edges={['left', 'right']}>
        <ImageBackground source={image} resizeMode="cover" style={styles.image}>
          <View style={[styles.center, styles.viewPadding]}>
            <TouchableOpacity
              onPress={() => router.replace('/auth/signUp')}
              accessible
              accessibilityLabel="Get started button"
            >
              <Text style={[styles.button, styles.position]}>Get Started</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.replace('/auth/signIn')}
              accessible
              accessibilityLabel="Sign in button"
            >
              <Text style={[styles.button2, styles.position]}>Already have an account?</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  image: {
    flex: 1,
    justifyContent: 'center',
  },
  button: {
    padding: 10,
    backgroundColor: 'green',
    color: Colors.White,
    textAlign: 'center',
    width: 200,
    borderRadius: 10,
  },
  button2: {
    padding: 10,
    backgroundColor: 'blue',
    color: Colors.White,
    textAlign: 'center',
    width: 200,
    borderRadius: 10,
  },
  position: {
    marginTop: 8,
  },
  center: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 50,
  },
  viewPadding: {
    paddingBottom: 20,
  },
});