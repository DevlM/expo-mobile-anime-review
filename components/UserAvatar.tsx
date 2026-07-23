// components/UserAvatar.tsx
import React from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';

interface AvatarProps {
  url?: string;
  size?: number;
  fallbackText?: string;
}

export function UserAvatar({
  url,
  size = 40,
  fallbackText = '?',
}: AvatarProps) {
  return (
    <View
      style={[
        styles.container,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      {url ? (
        <Image
          source={{ uri: url }}
          style={{ width: size, height: size, borderRadius: size / 2 }}
        />
      ) : (
        <Text style={[styles.text, { fontSize: size * 0.4 }]}>
          {fallbackText.substring(0, 2).toUpperCase()}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e1e2e6',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  text: {
    color: '#555',
    fontWeight: 'bold',
  },
});
