import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function Toast() {
    return (
        <View style={styles.container}>
            <Text>Toast Component</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        backgroundColor: 'grey',
        borderRadius: 5,
    },
});
