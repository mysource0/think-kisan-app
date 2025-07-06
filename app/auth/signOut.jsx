import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { useContext, useState } from 'react';
import { Alert, TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { auth } from '../../config/FirebaseConfig';
import { UserDetailsContext } from '../../context/UserDetailsContext';
import Colors from '../../constants/Colors';

const SignOutButton = () => {
  const router = useRouter();
  const { setUserdetails } = useContext(UserDetailsContext);
  const [loading, setLoading] = useState(false);

  const handleSignOut = () => {
    setLoading(true);
    signOut(auth)
      .then(() => {
        setLoading(false);
        Alert.alert('Success', 'Signed out successfully', [
          { text: 'OK', onPress: () => router.replace('/') },
        ]);
      })
      .catch((error) => {
        setLoading(false);
        Alert.alert('Error', `Failed to sign out: ${error.message}`);
      });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={handleSignOut}
        disabled={loading}
        style={[styles.button, { opacity: loading ? 0.6 : 1 }]}
        accessible
        accessibilityLabel="Sign out button"
      >
        <Text style={styles.buttonText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignOutButton;

const styles = StyleSheet.create({
  container: {
    width: 100,
    marginLeft: '35%',
    marginRight: 'auto',
  },
  button: {
    backgroundColor: 'blue', // Match app theme
    padding: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.White,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});