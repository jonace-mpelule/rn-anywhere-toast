import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { Pressable, Text, View, type ColorValue, type StyleProp, type ViewStyle } from 'react-native';

import { PRIMARY_BLUE } from '@/constants/theme';

type LiquidGlassButtonProps = {
  title: string;
  onPress?: () => void;
  tintColor?: string;
  textColor?: ColorValue;
  style?: StyleProp<ViewStyle>;
};

export function LiquidGlassButton({
  title,
  onPress,
  tintColor = 'rgba(0, 122, 255, 0.24)',
  textColor = PRIMARY_BLUE,
  style,
}: LiquidGlassButtonProps) {
  const content = (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          minHeight: 54,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 18,
          paddingVertical: 14,
          opacity: pressed ? 0.72 : 1,
        },
      ]}>
      <Text style={{ color: textColor, fontSize: 16, fontWeight: '800', textAlign: 'center' }}>
        {title}
      </Text>
    </Pressable>
  );

  if (isLiquidGlassAvailable()) {
    return (
      <GlassView
        isInteractive
        tintColor={tintColor}
        glassEffectStyle="regular"
        style={[
          {
            borderRadius: 18,
            overflow: 'hidden',
          },
          style,
        ]}>
        {content}
      </GlassView>
    );
  }

  return (
    <View
      style={[
        {
          borderRadius: 18,
          overflow: 'hidden',
          backgroundColor: tintColor,
          borderWidth: 1,
          borderColor: 'rgba(0, 122, 255, 0.28)',
        },
        style,
      ]}>
      {content}
    </View>
  );
}
