import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
export function Toast() {
  return /*#__PURE__*/React.createElement(View, {
    style: styles.container
  }, /*#__PURE__*/React.createElement(Text, null, "Toast Component"));
}
const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: 'grey',
    borderRadius: 5
  }
});
//# sourceMappingURL=index.js.map