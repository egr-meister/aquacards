// Small horizontal progress strip. No circles, no rings.

import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function ProgressStrip({ percent, trackColor, fillColor, height }) {
  const safePercent = Math.max(0, Math.min(100, Number(percent) || 0));
  return (
    <View
      style={[
        styles.track,
        { backgroundColor: trackColor || '#E6E2D6', height: height || 8 },
      ]}
    >
      <View
        style={[
          styles.fill,
          {
            width: `${safePercent}%`,
            backgroundColor: fillColor || '#3E8E8C',
            height: height || 8,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    borderRadius: 6,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 6,
  },
});
