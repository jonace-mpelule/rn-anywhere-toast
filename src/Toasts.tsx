import { CheckCircle, TriangleAlert, Info } from 'lucide-react-native';
import React from 'react';
import { Dimensions, Text, View } from 'react-native';
import {
	DEFAULT_CONFIG,
	type Toast,
	type ToastConfig,
	type ToastRenderProps,
	type ToastType,
} from './types';

export interface ToastProps {
	toast?: Toast;
	message?: React.ReactNode;
	type?: ToastType;
	dismiss?: () => void;
	config?: ToastConfig;
}

export const ToastComponent: React.FC<ToastProps> = ({
	toast,
	message,
	type,
	dismiss = () => {},
	config,
}) => {
	const dimensions = Dimensions.get('screen');
	const resolvedType = type || toast?.type || 'info';
	const resolvedMessage = message ?? toast?.message;
	const resolvedToast =
		toast ||
		({
			id: 'preview',
			message: resolvedMessage,
			type: resolvedType,
		} as Toast);
	const typeConfig = config?.[resolvedType] || DEFAULT_CONFIG[resolvedType] || DEFAULT_CONFIG.default;
	const defaultConfig = DEFAULT_CONFIG[resolvedType] || DEFAULT_CONFIG.default;
	const renderProps: ToastRenderProps = {
		toast: resolvedToast,
		message: resolvedMessage,
		type: resolvedType,
		dismiss,
		config,
		typeConfig,
	};
	const renderToast = typeConfig?.renderToast || config?.renderToast;

	if (renderToast) {
		return <>{renderToast(renderProps)}</>;
	}

	const backgroundColor = typeConfig?.backgroundColor || defaultConfig?.backgroundColor;
	const textColor = typeConfig?.textColor || defaultConfig?.textColor;
	const iconColor = typeConfig?.iconColor || defaultConfig?.iconColor;

	const Icon = () => {
		if (typeConfig?.hideIcon) return null;
		if (typeof typeConfig?.icon === 'function') return <>{typeConfig.icon(renderProps)}</>;
		if (typeConfig?.icon) return <>{typeConfig.icon}</>;

		switch (resolvedType) {
			case 'success':
				return <CheckCircle color={iconColor} size={24} />;
			case 'error':
				return <TriangleAlert color={iconColor} size={24} />;
			case 'info':
				return <Info color={iconColor} size={24} />;
			case 'warning':
				return <TriangleAlert color={iconColor} size={24} />;
			default:
				return null;
		}
	};

	return (
		<View
			style={[
				{
					backgroundColor,
					width: dimensions.width - 32,
					flexDirection: 'row',
					alignItems: 'center',
					gap: 12,
					borderRadius: 9999,
					padding: 12,
					paddingHorizontal: 16,
					marginTop: 16,
					marginHorizontal: 16,
				},
				typeConfig?.containerStyle,
			]}
		>
			<Icon />
			<View style={{ width: '90%' }}>
				<Text style={[{ color: textColor }, typeConfig?.textStyle]}>
					{resolvedMessage}
				</Text>
			</View>
		</View>
	);
};
