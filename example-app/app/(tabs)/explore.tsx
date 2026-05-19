import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { LiquidGlassButton } from '@/components/liquid-glass-button';
import { useNormalToast } from '@/components/normal-toast';

export default function NormalDemoScreen() {
  const { showNormalToast } = useNormalToast();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{
        padding: 20,
        gap: 16,
      }}>
      <View style={{ gap: 8 }}>
        <Text style={{ fontSize: 28, fontWeight: '800', color: '#111827' }}>
          Normal root overlay
        </Text>
        <Text style={{ fontSize: 16, lineHeight: 22, color: '#4B5563' }}>
          This screen uses a normal absolute overlay mounted at the app root. It works on screens,
          but it cannot rise above a native modal layer.
        </Text>
      </View>

      <LiquidGlassButton
        title="Show normal toast on screen"
        onPress={() => showNormalToast('This normal toast appears on the regular screen.')}
        tintColor="rgba(0, 122, 255, 0.24)"
        textColor="#007AFF"
      />

      <LiquidGlassButton
        title="Open modal and test toast"
        onPress={() => router.push('/normal-modal')}
        tintColor="rgba(0, 122, 255, 0.24)"
        textColor="#007AFF"
      />
    </ScrollView>
  );
}
