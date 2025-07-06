import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  useWindowDimensions,
} from 'react-native';

const CustomSlider = ({ min = 0, max = 100, step = 1, initialValue = min, onChange, onSlide, disabled = false }) => {
  const { width: screenWidth } = useWindowDimensions();
  const trackPadding = 50;
  const trackWidth = screenWidth - trackPadding * 2;

  const [value, setValue] = useState(initialValue);
  const [displayValue, setDisplayValue] = useState(initialValue);
  const animatedValue = useRef(new Animated.Value(0)).current;
  const initialPosRef = useRef(0);

  // Compute the value from the thumb's position
  const computeValue = useCallback(
    (pos) => {
      const ratio = Math.min(1, Math.max(0, pos / trackWidth));
      const raw = min + ratio * (max - min);
      const stepped = Math.round(raw / step) * step;
      return stepped;
    },
    [min, max, step, trackWidth]
  );

  // Initialize animatedValue based on initialValue
  useEffect(() => {
    const pos = (initialValue - min) / (max - min) * trackWidth;
    animatedValue.setValue(pos);
    setValue(initialValue);
    setDisplayValue(initialValue);
  }, [initialValue, min, max, trackWidth]);

  // Update displayValue during sliding
  useEffect(() => {
    const listener = animatedValue.addListener(({ value: pos }) => {
      const currentVal = computeValue(pos);
      setDisplayValue(currentVal);
    });
    return () => animatedValue.removeListener(listener);
  }, [computeValue]);

  // PanResponder for thumb drag
  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled, // Prevent interaction if disabled
      onPanResponderGrant: () => {
        if (!disabled) {
          initialPosRef.current = animatedValue._value;
          animatedValue.setOffset(animatedValue._value);
        }
      },
      onPanResponderMove: (evt, gestureState) => {
        if (!disabled) {
          const { dx } = gestureState;
          animatedValue.setValue(dx);
          const currentPos = initialPosRef.current + dx;
          const clampedPos = Math.min(trackWidth, Math.max(0, currentPos));
          const currentValue = computeValue(clampedPos);
          onSlide?.(currentValue);
        }
      },
      onPanResponderRelease: (evt, gestureState) => {
        if (!disabled) {
          animatedValue.flattenOffset();
          const pos = Math.min(trackWidth, Math.max(0, animatedValue._value));
          const newVal = computeValue(pos);
          const newPos = (newVal - min) / (max - min) * trackWidth;
          Animated.spring(animatedValue, {
            toValue: newPos,
            useNativeDriver: false,
            bounciness: 8,
          }).start();
          setValue(newVal);
          onChange?.(newVal);
        }
      },
    })
  ).current;

  // Interpolate fill width from animatedValue
  const fillWidth = animatedValue.interpolate({
    inputRange: [0, trackWidth],
    outputRange: [0, trackWidth],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.wrapper}>
      <Text style={styles.valueLabel}>{displayValue}</Text>
      <View style={[styles.trackContainer, { paddingHorizontal: trackPadding }, disabled && styles.disabled]}>
        <View style={styles.track} />
        <Animated.View style={[styles.fill, { width: fillWidth }]} />
        <Animated.View
          style={[
            styles.thumb,
            {
              transform: [
                {
                  translateX: animatedValue.interpolate({
                    inputRange: [0, trackWidth],
                    outputRange: [0, trackWidth],
                    extrapolate: 'clamp',
                  }),
                },
              ],
            },
            disabled && styles.disabledThumb,
          ]}
          {...pan.panHandlers}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 20,
  },
  valueLabel: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  trackContainer: {
    height: 40,
    justifyContent: 'center',
  },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ddd',
  },
  fill: {
    position: 'absolute',
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4CAF50',
    top: 17,
  },
  thumb: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#1e90ff',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    top: 6,
  },
  disabled: {
    opacity: 0.5,
  },
  disabledThumb: {
    backgroundColor: '#aaa',
  },
});

export default React.memo(CustomSlider);