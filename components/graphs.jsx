import React from 'react';
import { StyleSheet, Text, View, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

function Graph({
  deviceId = 'Device1',
  dataPath = 'Moisture/weekly',
  title = 'Weekly Report',
  labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  data = [20, 35, 15, 40, 25, 30, 45],
}) {
  const chartData = {
    labels,
    datasets: [
      {
        data: data.map((val) => Math.max(0, Math.min(100, Number(val) || 0))),
      },
    ],
  };

  const chartConfig = {
    backgroundGradientFrom: '#0f2027',
    backgroundGradientTo: '#203a43',
    fillShadowGradient: '#00ffcc',
    fillShadowGradientOpacity: 1,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 255, 180, ${opacity})`, // Vibrant neon green for bars
    labelColor: (opacity = 1) => `rgba(255, 255, 255, 1)`, // Pure white for maximum brightness
    style: {
      borderRadius: 12,
    },
    propsForBackgroundLines: {
      stroke: '#00ced1',
      strokeDasharray: '5, 5',
    },
    propsForLabels: {
      fontWeight: '600',
      dx: -10, // Shift labels slightly left (effectiveness depends on library support)
    },
  };

  return (
    <View style={styles.container}>
      <Text
        style={styles.title}
        accessible
        accessibilityLabel={`Graph titled ${title}`}
      >
        {title}
      </Text>

      <BarChart
        data={chartData}
        width={screenWidth * 0.95}
        height={250}
        chartConfig={chartConfig}
        fromZero
        showValuesOnTopOfBars
        style={styles.chart}
        withInnerLines
        yAxisSuffix="%"
        verticalLabelRotation={0}
        accessibilityLabel={`Bar chart showing ${title} with values ${chartData.datasets[0].data.join(', ')}`}
      />
    </View>
  );
}

export default Graph;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 16,
    backgroundColor: '#0f2027',
    borderRadius: 16,
    marginHorizontal: 10,
    marginTop: 20,
    elevation: 5,
    shadowColor: '#00ffe5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00ffcc',
    marginBottom: 8,
  },
  chart: {
    borderRadius: 12,
  },
});