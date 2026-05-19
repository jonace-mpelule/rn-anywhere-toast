import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { useToast } from 'rn-anywhere-toast';

import { LiquidGlassButton } from '@/components/liquid-glass-button';

export default function PackageDemoScreen() {
  const { showToast } = useToast();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{
        padding: 20,
        gap: 16,
      }}>
      <View style={{ gap: 8 }}>
        <Text style={{ fontSize: 28, fontWeight: '800', color: '#111827' }}>
          Package implementation
        </Text>
        <Text style={{ fontSize: 16, lineHeight: 22, color: '#4B5563' }}>
          This screen uses rn-anywhere-toast. The modal route mounts ToastReceiver so the toast is
          rendered inside the native modal layer.
        </Text>
      </View>

      <LiquidGlassButton
        title="Show package toast on screen"
        onPress={() =>
          showToast({
            type: 'success',
            message: 'This package toast is rendered by the root provider.',
          })
        }
        tintColor="rgba(0, 122, 255, 0.24)"
        textColor="#007AFF"
      />

      <LiquidGlassButton
        title="Open modal and test toast"
        onPress={() => router.push('/package-modal')}
        tintColor="rgba(0, 122, 255, 0.24)"
        textColor="#007AFF"
      />
    </ScrollView>
  );
}
