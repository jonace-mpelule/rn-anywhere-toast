import type { ReactNode } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastData {
    [key: string]: unknown;
}

export interface Toast {
    id: string;
    message: ReactNode;
    type: ToastType;
    duration?: number;
    data?: ToastData;
}

export interface ShowToastOptions {
    id?: string;
    message: ReactNode;
    type?: ToastType;
    duration?: number;
    data?: ToastData;
}

export interface ToastRenderProps {
    toast: Toast;
    message: ReactNode;
    type: ToastType;
    dismiss: () => void;
    config?: ToastConfig;
    typeConfig?: ToastStyleConfig;
}

export interface ToastConfig {
    duration?: number;
    topOffset?: number;
    overlayStyle?: StyleProp<ViewStyle>;
    toastWrapperStyle?: StyleProp<ViewStyle>;
    renderToast?: (props: ToastRenderProps) => ReactNode;
    success?: ToastStyleConfig;
    error?: ToastStyleConfig;
    info?: ToastStyleConfig;
    warning?: ToastStyleConfig;
    default?: ToastStyleConfig;
}

export interface ToastStyleConfig {
    backgroundColor?: string;
    textColor?: string;
    iconColor?: string;
    icon?: ReactNode | ((props: ToastRenderProps) => ReactNode);
    hideIcon?: boolean;
    duration?: number;
    containerStyle?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    renderToast?: (props: ToastRenderProps) => ReactNode;
}

export const DEFAULT_CONFIG: ToastConfig = {
    duration: 3000,
    topOffset: 50,
    success: {
        backgroundColor: '#E6F4EA',
        textColor: '#1E4620',
        iconColor: '#1E4620',
    },
    error: {
        backgroundColor: '#FFDEDE',
        textColor: '#5C1D1D',
        iconColor: '#5C1D1D',
    },
    info: {
        backgroundColor: '#E8F0FE',
        textColor: '#174EA6',
        iconColor: '#174EA6',
    },
    warning: {
        backgroundColor: '#FEF7E0',
        textColor: '#B06000',
        iconColor: '#B06000',
    },
    default: {
        backgroundColor: '#333333',
        textColor: '#FFFFFF',
        iconColor: '#FFFFFF',
    },
};
