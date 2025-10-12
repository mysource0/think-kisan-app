import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const WeatherCard = () => {
  return (
            <View style={{height:650, width:"90%", alignSelf:'center', borderRadius:25}}>
              <WebView 
                source={{ uri: 'https://mysource0.github.io/think-kisan-prototype1/weatherCard.html' }}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                startInLoadingState={true}
                style={styles.webview}
                onError={(e) => console.log('WebView error:', e.nativeEvent)}
                onLoad={() => console.log('WebView loaded')}
              />
            </View>
  );
};

export default WeatherCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});
