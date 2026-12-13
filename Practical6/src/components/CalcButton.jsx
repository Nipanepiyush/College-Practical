import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function CalcButton({
  label,
  icon,
  onPress,
  size = 74,
  variant = 'digit', // 'digit' | 'ac' | 'operator' | 'equals'
}) {
  const backgroundColor = variant === 'equals' ? '#22D366' : '#222A2D';

  const textColorMap = {
    digit: '#FFFFFF',
    ac: '#EAB308',
    operator: '#22D366',
    equals: '#FFFFFF',
  };

  const fontSize =
    variant === 'operator' || variant === 'equals'
      ? Math.round(size * 0.42)
      : variant === 'ac'
      ? Math.round(size * 0.32)
      : Math.round(size * 0.36);

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {icon ? (
        icon
      ) : (
        <Text
          style={[
            styles.label,
            {
              color: textColorMap[variant] || '#FFFFFF',
              fontSize,
            },
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontWeight: '400',
  },
});
