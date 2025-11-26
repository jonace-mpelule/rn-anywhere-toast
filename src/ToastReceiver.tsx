/** biome-ignore-all lint/correctness/useExhaustiveDependencies: <explanation> */
/** biome-ignore-all lint/correctness/noNestedComponentDefinitions: <explanation> */
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { type Toast, useToast } from './ToastContext';
import { Toasts } from './Toasts';

export const ToastReceiver: React.FC = () => {
	const { registerReceiver, unregisterReceiver } = useToast();
	const [toasts, setToasts] = useState<Toast[]>([]);
	const receiverRef = useRef<((toast: Toast) => void) | null>(null);

	receiverRef.current = (toast: Toast) => {
		setToasts((prev) => [...prev, toast]);
	};

	useEffect(() => {
		registerReceiver(receiverRef);
		return () => unregisterReceiver();
	}, []);

	const removeToast = (id: string) => {
		setToasts((prev) => prev.filter((t) => t.id !== id));
	};

	const AnimatedToastWrapper: React.FC<{ toast: Toast }> = ({ toast }) => {
		const translateY = useSharedValue(-50);
		const translateX = useSharedValue(0);
		const opacity = useSharedValue(0);

		useEffect(() => {
			translateY.value = withSpring(0);
			opacity.value = withTiming(1);
		}, []);

		useEffect(() => {
			const timer = setTimeout(() => dismiss(), 3000);
			return () => clearTimeout(timer);
		}, []);

		const dismiss = () => {
			translateY.value = withTiming(-50);
			opacity.value = withTiming(0, undefined, () => runOnJS(removeToast)(toast.id));
		};

		const animatedStyle = useAnimatedStyle(() => ({
			transform: [{ translateY: translateY.value }, { translateX: translateX.value }],
			opacity: opacity.value,
		}));

		const panGesture = Gesture.Pan().onUpdate((e) => {
			if (e.translationX > 50 || e.translationX < -50) {
				dismiss();
			}
		});

		return (
			<GestureDetector gesture={panGesture}>
				<Animated.View style={animatedStyle}>
					{toast.type === 'error' && Toasts.error(toast.message)}

				</Animated.View>
			</GestureDetector>
		);
	};

	return (
		<View
			style={{
				position: 'absolute',
				top: 50,
				left: 0,
				right: 0,
				alignItems: 'center',
				zIndex: 999,
			}}
			pointerEvents="box-none"
		>
			{toasts.map((t) => (
				<AnimatedToastWrapper key={t.id} toast={t} />
			))}
		</View>
	);
};
