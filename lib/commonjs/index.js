"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Toast = Toast;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function Toast() {
  return /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.container
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, "Toast Component"));
}
const styles = _reactNative.StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: 'grey',
    borderRadius: 5
  }
});
//# sourceMappingURL=index.js.map