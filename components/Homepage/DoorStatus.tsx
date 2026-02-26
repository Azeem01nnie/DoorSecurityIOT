import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FONT_BOLD, FONT_REGULAR, GRAY_500, GREEN } from './constants';

const DoorClosedSvg = require('../../assets/images/DoorClosed.svg');
const DoorOpenedSvg = require('../../assets/images/DoorOpened.svg');

interface DoorStatusProps {
  status?: 'open' | 'closed';
  sinceTime?: string;
  date?: string;
}

export function DoorStatus({
  status = 'closed',
  sinceTime = '3:14 PM',
  date = 'Today, February 14, 2026',
}: DoorStatusProps): React.JSX.Element {
  const isClosed = status === 'closed';
  const DoorSrc = isClosed ? DoorClosedSvg : DoorOpenedSvg;

  const DoorIcon = (
    <Image source={DoorSrc} style={styles.doorImage} contentFit="contain" />
  );

  return (
    <View style={styles.doorSection}>
      {DoorIcon}
      <Text
        style={[
          styles.doorStatus,
          { color: isClosed ? GREEN : '#DD0F00' },
        ]}
      >
        {isClosed ? 'Closed' : 'Open'}
      </Text>
      <Text style={styles.doorTime}>Since {sinceTime},</Text>
      <Text style={styles.doorDate}>{date}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  doorSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  doorImage: {
    width: 200,
    height: 240,
    marginBottom: 0,
  },
  doorStatus: {
    fontSize: 32,
    fontFamily: FONT_BOLD,
  },
  doorTime: {
    fontSize: 14,
    fontFamily: FONT_REGULAR,
    color: GRAY_500,
    marginTop: 4,
  },
  doorDate: {
    fontSize: 14,
    fontFamily: FONT_REGULAR,
    color: GRAY_500,
  },
});
