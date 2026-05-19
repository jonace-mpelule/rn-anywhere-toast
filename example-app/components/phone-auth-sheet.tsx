import { router } from 'expo-router';
import { Text, TextInput, View } from 'react-native';

import { LiquidGlassButton } from '@/components/liquid-glass-button';
import { PRIMARY_BLUE } from '@/constants/theme';

type PhoneAuthSheetProps = {
  title: string;
  description: string;
  toastButtonTitle: string;
  onShowToast: () => void;
};

export function PhoneAuthSheet({
  title,
  description,
  toastButtonTitle,
  onShowToast,
}: PhoneAuthSheetProps) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 20,
        gap: 18,
      }}>
      <View style={{ gap: 8 }}>
        <Text style={{ color: '#111827', fontSize: 28, fontWeight: '800' }}>{title}</Text>
        <Text style={{ color: '#4B5563', fontSize: 16, lineHeight: 22 }}>{description}</Text>
      </View>

      <View style={{ gap: 12 }}>
        <View style={{ gap: 6 }}>
          <Text style={{ color: '#374151', fontSize: 13, fontWeight: '700' }}>Phone number</Text>
          <View
            style={{
              minHeight: 56,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: 'rgba(0, 122, 255, 0.22)',
              backgroundColor: 'rgba(0, 122, 255, 0.06)',
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 14,
              gap: 10,
            }}>
            <Text style={{ color: PRIMARY_BLUE, fontSize: 16, fontWeight: '800' }}>+265</Text>
            <View style={{ width: 1, height: 24, backgroundColor: 'rgba(0, 122, 255, 0.22)' }} />
            <TextInput
              value="99 123 4567"
              editable={false}
              keyboardType="phone-pad"
              style={{ flex: 1, color: '#111827', fontSize: 16, fontWeight: '700' }}
              placeholder="Phone number"
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        <View style={{ gap: 6 }}>
          <Text style={{ color: '#374151', fontSize: 13, fontWeight: '700' }}>Verification code</Text>
          <TextInput
            value="123456"
            editable={false}
            keyboardType="number-pad"
            style={{
              minHeight: 56,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB',
              backgroundColor: '#F9FAFB',
              color: '#111827',
              fontSize: 20,
              fontWeight: '800',
              letterSpacing: 4,
              paddingHorizontal: 14,
            }}
          />
        </View>
      </View>

      <View
        style={{
          borderRadius: 16,
          backgroundColor: 'rgba(0, 122, 255, 0.08)',
          padding: 14,
          gap: 4,
        }}>
        <Text style={{ color: PRIMARY_BLUE, fontSize: 13, fontWeight: '800' }}>Mock auth state</Text>
        <Text style={{ color: '#4B5563', fontSize: 13, lineHeight: 18 }}>
          No SMS is sent. These controls are only here to make the sheet feel like a real phone login
          flow while testing toast layering.
        </Text>
      </View>

      <View style={{ marginTop: 'auto', gap: 12 }}>
        <LiquidGlassButton title={toastButtonTitle} onPress={onShowToast} />
        <LiquidGlassButton title="Continue" onPress={onShowToast} />
        <LiquidGlassButton title="Close" onPress={() => router.back()} />
      </View>
    </View>
  );
}
