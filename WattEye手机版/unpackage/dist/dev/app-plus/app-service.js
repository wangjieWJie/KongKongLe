(this["webpackJsonp"] = this["webpackJsonp"] || []).push([["app-service"],[
/* 0 */
/*!*********************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/main.js ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nvar _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 2));\n__webpack_require__(/*! uni-pages */ 6);\n__webpack_require__(/*! @dcloudio/uni-stat/dist/uni-stat-public.es.js */ 39);\nvar _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 61));\nvar _App = _interopRequireDefault(__webpack_require__(/*! ./App */ 62));\nfunction ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }\nfunction _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { (0, _defineProperty2.default)(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }\n_vue.default.config.productionTip = false;\n_App.default.mpType = 'app';\nvar app = new _vue.default(_objectSpread({}, _App.default));\napp.$mount();//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vbWFpbi5qcyJdLCJuYW1lcyI6WyJWdWUiLCJjb25maWciLCJwcm9kdWN0aW9uVGlwIiwiQXBwIiwibXBUeXBlIiwiYXBwIiwiJG1vdW50Il0sIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFBbUI7QUFBdUQ7QUFDMUU7QUFBdUI7QUFBQTtBQUV2QkEsWUFBRyxDQUFDQyxNQUFNLENBQUNDLGFBQWEsR0FBRyxLQUFLO0FBRWhDQyxZQUFHLENBQUNDLE1BQU0sR0FBRyxLQUFLO0FBRWxCLElBQU1DLEdBQUcsR0FBRyxJQUFJTCxZQUFHLG1CQUNmRyxZQUFHLEVBQ0w7QUFDRkUsR0FBRyxDQUFDQyxNQUFNLEVBQUUiLCJmaWxlIjoiMC5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCAndW5pLXBhZ2VzJztpbXBvcnQgJ0BkY2xvdWRpby91bmktc3RhdC9kaXN0L3VuaS1zdGF0LXB1YmxpYy5lcy5qcyc7aW1wb3J0IFZ1ZSBmcm9tICd2dWUnXG5pbXBvcnQgQXBwIGZyb20gJy4vQXBwJ1xuXG5WdWUuY29uZmlnLnByb2R1Y3Rpb25UaXAgPSBmYWxzZVxuXG5BcHAubXBUeXBlID0gJ2FwcCdcblxuY29uc3QgYXBwID0gbmV3IFZ1ZSh7XG5cdC4uLkFwcFxufSlcbmFwcC4kbW91bnQoKSJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///0\n");

/***/ }),
/* 1 */
/*!**********************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/interopRequireDefault.js ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    "default": obj
  };
}
module.exports = _interopRequireDefault, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 2 */
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/defineProperty.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var toPropertyKey = __webpack_require__(/*! ./toPropertyKey.js */ 3);
function _defineProperty(obj, key, value) {
  key = toPropertyKey(key);
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    obj[key] = value;
  }
  return obj;
}
module.exports = _defineProperty, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 3 */
/*!**************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/toPropertyKey.js ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ./typeof.js */ 4)["default"];
var toPrimitive = __webpack_require__(/*! ./toPrimitive.js */ 5);
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}
module.exports = toPropertyKey, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 4 */
/*!*******************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/typeof.js ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _typeof(o) {
  "@babel/helpers - typeof";

  return (module.exports = _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports), _typeof(o);
}
module.exports = _typeof, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 5 */
/*!************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/toPrimitive.js ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ./typeof.js */ 4)["default"];
function toPrimitive(t, r) {
  if ("object" != _typeof(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
module.exports = toPrimitive, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 6 */
/*!************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages.json ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

if (typeof Promise !== 'undefined' && !Promise.prototype.finally) {
  Promise.prototype.finally = function (callback) {
    var promise = this.constructor;
    return this.then(function (value) {
      return promise.resolve(callback()).then(function () {
        return value;
      });
    }, function (reason) {
      return promise.resolve(callback()).then(function () {
        throw reason;
      });
    });
  };
}
if (typeof uni !== 'undefined' && uni && uni.requireGlobal) {
  var global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
if (uni.restoreGlobal) {
  uni.restoreGlobal(weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
__definePage('pages/index/index', function () {
  return Vue.extend(__webpack_require__(/*! pages/index/index.vue?mpType=page */ 7).default);
});
__definePage('pages/records/list', function () {
  return Vue.extend(__webpack_require__(/*! pages/records/list.vue?mpType=page */ 24).default);
});
__definePage('pages/records/detail', function () {
  return Vue.extend(__webpack_require__(/*! pages/records/detail.vue?mpType=page */ 29).default);
});
__definePage('pages/settings/settings', function () {
  return Vue.extend(__webpack_require__(/*! pages/settings/settings.vue?mpType=page */ 34).default);
});

/***/ }),
/* 7 */
/*!***********************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?mpType=page ***!
  \***********************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.vue?vue&type=template&id=2be84a3c&mpType=page */ 8);\n/* harmony import */ var _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./index.vue?vue&type=script&lang=js&mpType=page */ 10);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 23);\n\nvar renderjs\n\n\n\n\n/* normalize component */\n\nvar component = Object(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  null,\n  null,\n  false,\n  _index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ncomponent.options.__file = \"pages/index/index.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBNkg7QUFDN0g7QUFDb0U7QUFDTDs7O0FBRy9EO0FBQ2dOO0FBQ2hOLGdCQUFnQiw0TUFBVTtBQUMxQixFQUFFLHNGQUFNO0FBQ1IsRUFBRSwyRkFBTTtBQUNSLEVBQUUsb0dBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsK0ZBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ2UsZ0YiLCJmaWxlIjoiNy5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IHJlbmRlciwgc3RhdGljUmVuZGVyRm5zLCByZWN5Y2xhYmxlUmVuZGVyLCBjb21wb25lbnRzIH0gZnJvbSBcIi4vaW5kZXgudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTJiZTg0YTNjJm1wVHlwZT1wYWdlXCJcbnZhciByZW5kZXJqc1xuaW1wb3J0IHNjcmlwdCBmcm9tIFwiLi9pbmRleC52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmbXBUeXBlPXBhZ2VcIlxuZXhwb3J0ICogZnJvbSBcIi4vaW5kZXgudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJm1wVHlwZT1wYWdlXCJcblxuXG4vKiBub3JtYWxpemUgY29tcG9uZW50ICovXG5pbXBvcnQgbm9ybWFsaXplciBmcm9tIFwiIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9ydW50aW1lL2NvbXBvbmVudE5vcm1hbGl6ZXIuanNcIlxudmFyIGNvbXBvbmVudCA9IG5vcm1hbGl6ZXIoXG4gIHNjcmlwdCxcbiAgcmVuZGVyLFxuICBzdGF0aWNSZW5kZXJGbnMsXG4gIGZhbHNlLFxuICBudWxsLFxuICBudWxsLFxuICBudWxsLFxuICBmYWxzZSxcbiAgY29tcG9uZW50cyxcbiAgcmVuZGVyanNcbilcblxuY29tcG9uZW50Lm9wdGlvbnMuX19maWxlID0gXCJwYWdlcy9pbmRleC9pbmRleC52dWVcIlxuZXhwb3J0IGRlZmF1bHQgY29tcG9uZW50LmV4cG9ydHMiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///7\n");

/***/ }),
/* 8 */
/*!*****************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?vue&type=template&id=2be84a3c&mpType=page ***!
  \*****************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./index.vue?vue&type=template&id=2be84a3c&mpType=page */ 9);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 9 */
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?vue&type=template&id=2be84a3c&mpType=page ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "view",
    { staticClass: _vm._$s(0, "sc", "page"), attrs: { _i: 0 } },
    [
      _c("view", { staticClass: _vm._$s(1, "sc", "hdr"), attrs: { _i: 1 } }, [
        _c(
          "view",
          { staticClass: _vm._$s(2, "sc", "hdr-l"), attrs: { _i: 2 } },
          [
            _c(
              "view",
              { staticClass: _vm._$s(3, "sc", "logo-wrap"), attrs: { _i: 3 } },
              [
                _c("text", {
                  staticClass: _vm._$s(4, "sc", "logo-txt"),
                  attrs: { _i: 4 },
                }),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(5, "sc", "hdr-t"), attrs: { _i: 5 } },
              [
                _c("text", {
                  staticClass: _vm._$s(6, "sc", "brand"),
                  attrs: { _i: 6 },
                }),
                _c("text", {
                  staticClass: _vm._$s(7, "sc", "brand-sub"),
                  attrs: { _i: 7 },
                }),
              ]
            ),
          ]
        ),
        _c(
          "view",
          {
            staticClass: _vm._$s(8, "sc", "hdr-r"),
            attrs: { _i: 8 },
            on: { click: _vm.onStateTap },
          },
          [
            _c("view", {
              class: _vm._$s(9, "c", [
                "dot",
                _vm.connected ? "dot-on" : "dot-off",
              ]),
              attrs: { _i: 9 },
            }),
            _c(
              "text",
              {
                class: _vm._$s(10, "c", [
                  "state",
                  _vm.connected ? "state-on" : "",
                ]),
                attrs: { _i: 10 },
              },
              [_vm._v(_vm._$s(10, "t0-0", _vm._s(_vm.stateText)))]
            ),
          ]
        ),
      ]),
      _vm._$s(11, "i", !_vm.connected)
        ? _c(
            "view",
            { staticClass: _vm._$s(11, "sc", "card"), attrs: { _i: 11 } },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s(12, "sc", "card-hd"),
                  attrs: { _i: 12 },
                },
                [
                  _c("text", {
                    staticClass: _vm._$s(13, "sc", "card-title"),
                    attrs: { _i: 13 },
                  }),
                  _c("text", {
                    staticClass: _vm._$s(14, "sc", "card-note"),
                    attrs: { _i: 14 },
                  }),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s(15, "sc", "btn-row"),
                  attrs: { _i: 15 },
                },
                [
                  _c(
                    "view",
                    {
                      staticClass: _vm._$s(16, "sc", "btn btn-primary"),
                      attrs: { _i: 16 },
                      on: { click: _vm.doScan },
                    },
                    [
                      _vm._v(
                        _vm._$s(
                          16,
                          "t0-0",
                          _vm._s(_vm.scanning ? "重新扫描" : "扫描插座")
                        )
                      ),
                    ]
                  ),
                  _vm._$s(17, "i", _vm.scanning)
                    ? _c("view", {
                        staticClass: _vm._$s(17, "sc", "btn"),
                        attrs: { _i: 17 },
                        on: { click: _vm.doStopScan },
                      })
                    : _vm._e(),
                ]
              ),
              _vm._$s(18, "i", _vm.scanning && !_vm.devices.length)
                ? _c("view", {
                    staticClass: _vm._$s(18, "sc", "empty"),
                    attrs: { _i: 18 },
                  })
                : _vm._e(),
              _vm._$s(19, "i", !_vm.scanning && !_vm.devices.length)
                ? _c("view", {
                    staticClass: _vm._$s(19, "sc", "empty"),
                    attrs: { _i: 19 },
                  })
                : _vm._e(),
              _vm._l(
                _vm._$s(20, "f", { forItems: _vm.devices }),
                function (d, $10, $20, $30) {
                  return _c(
                    "view",
                    {
                      key: _vm._$s(20, "f", { forIndex: $20, key: d.deviceId }),
                      staticClass: _vm._$s("20-" + $30, "sc", "dev"),
                      attrs: { _i: "20-" + $30 },
                      on: {
                        click: function ($event) {
                          return _vm.doConnect(d)
                        },
                      },
                    },
                    [
                      _c(
                        "view",
                        {
                          staticClass: _vm._$s("21-" + $30, "sc", "dev-l"),
                          attrs: { _i: "21-" + $30 },
                        },
                        [
                          _c(
                            "text",
                            {
                              staticClass: _vm._$s(
                                "22-" + $30,
                                "sc",
                                "dev-name"
                              ),
                              attrs: { _i: "22-" + $30 },
                            },
                            [
                              _vm._v(
                                _vm._$s(
                                  "22-" + $30,
                                  "t0-0",
                                  _vm._s(d.name || d.localName || "未命名设备")
                                )
                              ),
                            ]
                          ),
                          _c(
                            "text",
                            {
                              staticClass: _vm._$s(
                                "23-" + $30,
                                "sc",
                                "dev-mac"
                              ),
                              attrs: { _i: "23-" + $30 },
                            },
                            [
                              _vm._v(
                                _vm._$s("23-" + $30, "t0-0", _vm._s(d.deviceId))
                              ),
                            ]
                          ),
                        ]
                      ),
                      _c(
                        "text",
                        {
                          staticClass: _vm._$s("24-" + $30, "sc", "dev-rssi"),
                          attrs: { _i: "24-" + $30 },
                        },
                        [_vm._v(_vm._$s("24-" + $30, "t0-0", _vm._s(d.RSSI)))]
                      ),
                    ]
                  )
                }
              ),
            ],
            2
          )
        : _vm._e(),
      _vm._$s(25, "i", _vm.connected)
        ? [
            _c(
              "view",
              { staticClass: _vm._$s(26, "sc", "metrics"), attrs: { _i: 26 } },
              [
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(27, "sc", "m m-main"),
                    attrs: { _i: 27 },
                  },
                  [
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(28, "sc", "m-line"),
                        attrs: { _i: 28 },
                      },
                      [
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(29, "sc", "m-v"),
                            attrs: { _i: 29 },
                          },
                          [
                            _vm._v(
                              _vm._$s(29, "t0-0", _vm._s(_vm.fmt(_vm.power, 1)))
                            ),
                          ]
                        ),
                        _c("text", {
                          staticClass: _vm._$s(30, "sc", "m-u"),
                          attrs: { _i: 30 },
                        }),
                      ]
                    ),
                    _c("text", {
                      staticClass: _vm._$s(31, "sc", "m-l"),
                      attrs: { _i: 31 },
                    }),
                  ]
                ),
                _c(
                  "view",
                  { staticClass: _vm._$s(32, "sc", "m"), attrs: { _i: 32 } },
                  [
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(33, "sc", "m-line"),
                        attrs: { _i: 33 },
                      },
                      [
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(34, "sc", "m-v-s"),
                            attrs: { _i: 34 },
                          },
                          [
                            _vm._v(
                              _vm._$s(34, "t0-0", _vm._s(_vm.fmt(_vm.volt, 1)))
                            ),
                          ]
                        ),
                        _c("text", {
                          staticClass: _vm._$s(35, "sc", "m-u-s"),
                          attrs: { _i: 35 },
                        }),
                      ]
                    ),
                    _c("text", {
                      staticClass: _vm._$s(36, "sc", "m-l"),
                      attrs: { _i: 36 },
                    }),
                  ]
                ),
                _c(
                  "view",
                  { staticClass: _vm._$s(37, "sc", "m"), attrs: { _i: 37 } },
                  [
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(38, "sc", "m-line"),
                        attrs: { _i: 38 },
                      },
                      [
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(39, "sc", "m-v-s"),
                            attrs: { _i: 39 },
                          },
                          [
                            _vm._v(
                              _vm._$s(39, "t0-0", _vm._s(_vm.fmt(_vm.amp, 3)))
                            ),
                          ]
                        ),
                        _c("text", {
                          staticClass: _vm._$s(40, "sc", "m-u-s"),
                          attrs: { _i: 40 },
                        }),
                      ]
                    ),
                    _c("text", {
                      staticClass: _vm._$s(41, "sc", "m-l"),
                      attrs: { _i: 41 },
                    }),
                  ]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(42, "sc", "card"), attrs: { _i: 42 } },
              [
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(43, "sc", "card-hd"),
                    attrs: { _i: 43 },
                  },
                  [
                    _c("text", {
                      staticClass: _vm._$s(44, "sc", "card-title"),
                      attrs: { _i: 44 },
                    }),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(45, "sc", "tabs"),
                        attrs: { _i: 45 },
                      },
                      [
                        _c("text", {
                          class: _vm._$s(46, "c", [
                            "tab",
                            _vm.series === "power" ? "tab-sel" : "",
                          ]),
                          attrs: { _i: 46 },
                          on: {
                            click: function ($event) {
                              return _vm.setSeries("power")
                            },
                          },
                        }),
                        _c("text", {
                          class: _vm._$s(47, "c", [
                            "tab",
                            _vm.series === "current" ? "tab-sel" : "",
                          ]),
                          attrs: { _i: 47 },
                          on: {
                            click: function ($event) {
                              return _vm.setSeries("current")
                            },
                          },
                        }),
                      ]
                    ),
                  ]
                ),
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(48, "sc", "chips chips-sm"),
                    attrs: { _i: 48 },
                  },
                  _vm._l(
                    _vm._$s(49, "f", { forItems: _vm.spanOpts }),
                    function (o, $11, $21, $31) {
                      return _c(
                        "text",
                        {
                          key: _vm._$s(49, "f", { forIndex: $21, key: o.v }),
                          class: _vm._$s("49-" + $31, "c", [
                            "chip",
                            "chip-xs",
                            _vm.span === o.v ? "chip-sel" : "",
                          ]),
                          attrs: { _i: "49-" + $31 },
                          on: {
                            click: function ($event) {
                              return _vm.setSpan(o.v)
                            },
                          },
                        },
                        [_vm._v(_vm._$s("49-" + $31, "t0-0", _vm._s(o.t)))]
                      )
                    }
                  ),
                  0
                ),
                _c("canvas", {
                  staticClass: _vm._$s(50, "sc", "chart"),
                  style: _vm._$s(50, "s", {
                    width: _vm.chartW + "px",
                    height: _vm.chartH + "px",
                  }),
                  attrs: { id: "chart", _i: 50 },
                  on: {
                    touchstart: _vm.onTouchStart,
                    touchmove: function ($event) {
                      $event.stopPropagation()
                      $event.preventDefault()
                      return _vm.onTouchMove($event)
                    },
                    touchend: _vm.onTouchEnd,
                  },
                }),
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(51, "sc", "axis-note"),
                    attrs: { _i: 51 },
                  },
                  [
                    _c("text", [
                      _vm._v(_vm._$s(52, "t0-0", _vm._s(_vm.windowLabel))),
                    ]),
                    _c(
                      "text",
                      {
                        class: _vm._$s(53, "c", [
                          "rate",
                          _vm.failCount > 0 ? "rate-warn" : "",
                        ]),
                        attrs: { _i: 53 },
                      },
                      [
                        _vm._v(
                          _vm._$s(53, "t0-0", _vm._s(_vm.okCount)) +
                            _vm._$s(53, "t0-1", _vm._s(_vm.failCount))
                        ),
                      ]
                    ),
                  ]
                ),
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(54, "sc", "cap-note"),
                    attrs: { _i: 54 },
                  },
                  [
                    _vm._$s(55, "i", !_vm.follow)
                      ? _c("text", {
                          staticClass: _vm._$s(55, "sc", "back-latest"),
                          attrs: { _i: 55 },
                          on: { click: _vm.backToLatest },
                        })
                      : _vm._e(),
                    _c("text", {
                      staticClass: _vm._$s(56, "sc", "nav-btn"),
                      attrs: { _i: 56 },
                      on: {
                        click: function ($event) {
                          return _vm.nudge(-1)
                        },
                      },
                    }),
                    _c("text", {
                      staticClass: _vm._$s(57, "sc", "nav-btn"),
                      attrs: { _i: 57 },
                      on: {
                        click: function ($event) {
                          return _vm.nudge(1)
                        },
                      },
                    }),
                    _c("text", [
                      _vm._v(
                        _vm._$s(58, "t0-0", _vm._s(_vm.samples.length)) +
                          _vm._$s(58, "t0-1", _vm._s(_vm.maxKeep))
                      ),
                    ]),
                  ]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(59, "sc", "card"), attrs: { _i: 59 } },
              [
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(60, "sc", "card-hd"),
                    attrs: { _i: 60 },
                  },
                  [
                    _c("text", {
                      staticClass: _vm._$s(61, "sc", "card-title"),
                      attrs: { _i: 61 },
                    }),
                    _c("text", {
                      staticClass: _vm._$s(62, "sc", "card-note"),
                      attrs: { _i: 62 },
                      on: { click: _vm.resetSession },
                    }),
                  ]
                ),
                _c(
                  "view",
                  { staticClass: _vm._$s(63, "sc", "cmp"), attrs: { _i: 63 } },
                  [
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(64, "sc", "cmp-col"),
                        attrs: { _i: 64 },
                      },
                      [
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(65, "sc", "cmp-line"),
                            attrs: { _i: 65 },
                          },
                          [
                            _c(
                              "text",
                              {
                                staticClass: _vm._$s(66, "sc", "cmp-v"),
                                attrs: { _i: 66 },
                              },
                              [
                                _vm._v(
                                  _vm._$s(66, "t0-0", _vm._s(_vm.devEnergy.v))
                                ),
                              ]
                            ),
                            _c(
                              "text",
                              {
                                staticClass: _vm._$s(67, "sc", "cmp-u"),
                                attrs: { _i: 67 },
                              },
                              [
                                _vm._v(
                                  _vm._$s(67, "t0-0", _vm._s(_vm.devEnergy.u))
                                ),
                              ]
                            ),
                          ]
                        ),
                        _c("text", {
                          staticClass: _vm._$s(68, "sc", "cmp-l"),
                          attrs: { _i: 68 },
                        }),
                      ]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(69, "sc", "cmp-col"),
                        attrs: { _i: 69 },
                      },
                      [
                        _c(
                          "view",
                          {
                            staticClass: _vm._$s(70, "sc", "cmp-line"),
                            attrs: { _i: 70 },
                          },
                          [
                            _c(
                              "text",
                              {
                                staticClass: _vm._$s(71, "sc", "cmp-v cmp-v2"),
                                attrs: { _i: 71 },
                              },
                              [
                                _vm._v(
                                  _vm._$s(71, "t0-0", _vm._s(_vm.calcEnergy.v))
                                ),
                              ]
                            ),
                            _c(
                              "text",
                              {
                                staticClass: _vm._$s(72, "sc", "cmp-u"),
                                attrs: { _i: 72 },
                              },
                              [
                                _vm._v(
                                  _vm._$s(72, "t0-0", _vm._s(_vm.calcEnergy.u))
                                ),
                              ]
                            ),
                          ]
                        ),
                        _c("text", {
                          staticClass: _vm._$s(73, "sc", "cmp-l"),
                          attrs: { _i: 73 },
                        }),
                      ]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(74, "sc", "cmp-col"),
                        attrs: { _i: 74 },
                      },
                      [
                        _c(
                          "text",
                          {
                            class: _vm._$s(75, "c", [
                              "cmp-v",
                              "cmp-diff",
                              _vm.diffAbs > 10 ? "warn" : "",
                            ]),
                            attrs: { _i: 75 },
                          },
                          [
                            _vm._v(
                              _vm._$s(
                                75,
                                "t0-0",
                                _vm._s(_vm.fmt(_vm.diffPct, 1))
                              )
                            ),
                          ]
                        ),
                        _c("text", {
                          staticClass: _vm._$s(76, "sc", "cmp-l"),
                          attrs: { _i: 76 },
                        }),
                      ]
                    ),
                  ]
                ),
                _c("view", {
                  staticClass: _vm._$s(77, "sc", "hint"),
                  attrs: { _i: 77 },
                }),
                _c(
                  "view",
                  { staticClass: _vm._$s(78, "sc", "hint"), attrs: { _i: 78 } },
                  [
                    _vm._v(
                      _vm._$s(78, "t0-0", _vm._s(_vm.energyText(_vm.calcKwh))) +
                        _vm._$s(
                          78,
                          "t0-1",
                          _vm._s(_vm.fmt(_vm.calcKwh * _vm.price, 2))
                        ) +
                        _vm._$s(78, "t0-2", _vm._s(_vm.fmt(_vm.devMoney, 2)))
                    ),
                  ]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(79, "sc", "card"), attrs: { _i: 79 } },
              [
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(80, "sc", "card-hd"),
                    attrs: { _i: 80 },
                  },
                  [
                    _c("text", {
                      staticClass: _vm._$s(81, "sc", "card-title"),
                      attrs: { _i: 81 },
                    }),
                    _c(
                      "text",
                      {
                        staticClass: _vm._$s(82, "sc", "card-note"),
                        attrs: { _i: 82 },
                      },
                      [_vm._v(_vm._$s(82, "t0-0", _vm._s(_vm.samples.length)))]
                    ),
                  ]
                ),
                _c(
                  "view",
                  { staticClass: _vm._$s(83, "sc", "grid"), attrs: { _i: 83 } },
                  [
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(84, "sc", "g-item"),
                        attrs: { _i: 84 },
                      },
                      [
                        _c("text", {
                          staticClass: _vm._$s(85, "sc", "g-l"),
                          attrs: { _i: 85 },
                        }),
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(86, "sc", "g-v"),
                            attrs: { _i: 86 },
                          },
                          [_vm._v(_vm._$s(86, "t0-0", _vm._s(_vm.durText)))]
                        ),
                      ]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(87, "sc", "g-item"),
                        attrs: { _i: 87 },
                      },
                      [
                        _c("text", {
                          staticClass: _vm._$s(88, "sc", "g-l"),
                          attrs: { _i: 88 },
                        }),
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(89, "sc", "g-v"),
                            attrs: { _i: 89 },
                          },
                          [
                            _vm._v(
                              _vm._$s(
                                89,
                                "t0-0",
                                _vm._s(_vm.fmt(_vm.devMoney, 2))
                              )
                            ),
                          ]
                        ),
                      ]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(90, "sc", "g-item"),
                        attrs: { _i: 90 },
                      },
                      [
                        _c("text", {
                          staticClass: _vm._$s(91, "sc", "g-l"),
                          attrs: { _i: 91 },
                        }),
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(92, "sc", "g-v"),
                            attrs: { _i: 92 },
                          },
                          [
                            _vm._v(
                              _vm._$s(92, "t0-0", _vm._s(_vm.fmt(_vm.price, 2)))
                            ),
                          ]
                        ),
                      ]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(93, "sc", "g-item"),
                        attrs: { _i: 93 },
                      },
                      [
                        _c("text", {
                          staticClass: _vm._$s(94, "sc", "g-l"),
                          attrs: { _i: 94 },
                        }),
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(95, "sc", "g-v"),
                            attrs: { _i: 95 },
                          },
                          [
                            _vm._v(
                              _vm._$s(
                                95,
                                "t0-0",
                                _vm._s(_vm.fmt(_vm.alarmW, 0))
                              )
                            ),
                          ]
                        ),
                      ]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(96, "sc", "g-item"),
                        attrs: { _i: 96 },
                      },
                      [
                        _c("text", {
                          staticClass: _vm._$s(97, "sc", "g-l"),
                          attrs: { _i: 97 },
                        }),
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(98, "sc", "g-v"),
                            attrs: { _i: 98 },
                          },
                          [
                            _vm._v(
                              _vm._$s(
                                98,
                                "t0-0",
                                _vm._s(_vm.fmt(_vm.pfDev, 2))
                              ) +
                                _vm._$s(
                                  98,
                                  "t0-1",
                                  _vm._s(_vm.fmt(_vm.pfLocal, 2))
                                )
                            ),
                          ]
                        ),
                      ]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(99, "sc", "g-item"),
                        attrs: { _i: 99 },
                      },
                      [
                        _c("text", {
                          staticClass: _vm._$s(100, "sc", "g-l"),
                          attrs: { _i: 100 },
                        }),
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(101, "sc", "g-v"),
                            attrs: { _i: 101 },
                          },
                          [
                            _vm._v(
                              _vm._$s(
                                101,
                                "t0-0",
                                _vm._s(_vm.fmt(_vm.devKwh * 0.785, 3))
                              )
                            ),
                          ]
                        ),
                      ]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(102, "sc", "g-item"),
                        attrs: { _i: 102 },
                      },
                      [
                        _c("text", {
                          staticClass: _vm._$s(103, "sc", "g-l"),
                          attrs: { _i: 103 },
                        }),
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(104, "sc", "g-v"),
                            attrs: { _i: 104 },
                          },
                          [_vm._v(_vm._$s(104, "t0-0", _vm._s(_vm.interval)))]
                        ),
                      ]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(105, "sc", "g-item"),
                        attrs: { _i: 105 },
                      },
                      [
                        _c("text", {
                          staticClass: _vm._$s(106, "sc", "g-l"),
                          attrs: { _i: 106 },
                        }),
                        _c(
                          "text",
                          {
                            class: _vm._$s(107, "c", [
                              "g-v",
                              _vm.chkOk ? "ok" : "bad",
                            ]),
                            attrs: { _i: 107 },
                          },
                          [
                            _vm._v(
                              _vm._$s(
                                107,
                                "t0-0",
                                _vm._s(_vm.chkOk ? "通过" : "未取到")
                              )
                            ),
                          ]
                        ),
                      ]
                    ),
                  ]
                ),
                _c("view", {
                  staticClass: _vm._$s(108, "sc", "hint"),
                  attrs: { _i: 108 },
                }),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(109, "sc", "card"), attrs: { _i: 109 } },
              [
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(110, "sc", "card-hd"),
                    attrs: { _i: 110 },
                  },
                  [
                    _c("text", {
                      staticClass: _vm._$s(111, "sc", "card-title"),
                      attrs: { _i: 111 },
                    }),
                  ]
                ),
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(112, "sc", "chips"),
                    attrs: { _i: 112 },
                  },
                  _vm._l(
                    _vm._$s(113, "f", { forItems: _vm.intervalOpts }),
                    function (s, $12, $22, $32) {
                      return _c(
                        "text",
                        {
                          key: _vm._$s(113, "f", { forIndex: $22, key: s }),
                          class: _vm._$s("113-" + $32, "c", [
                            "chip",
                            _vm.interval === s ? "chip-sel" : "",
                          ]),
                          attrs: { _i: "113-" + $32 },
                          on: {
                            click: function ($event) {
                              return _vm.setIntervalSec(s)
                            },
                          },
                        },
                        [_vm._v(_vm._$s("113-" + $32, "t0-0", _vm._s(s)))]
                      )
                    }
                  ),
                  0
                ),
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(114, "sc", "btn-row"),
                    attrs: { _i: 114 },
                  },
                  [
                    _c(
                      "view",
                      {
                        class: _vm._$s(115, "c", [
                          "btn",
                          _vm.running ? "btn-danger" : "btn-primary",
                        ]),
                        attrs: { _i: 115 },
                        on: { click: _vm.toggleRun },
                      },
                      [
                        _vm._v(
                          _vm._$s(
                            115,
                            "t0-0",
                            _vm._s(_vm.running ? "暂停采样" : "开始采样")
                          )
                        ),
                      ]
                    ),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(116, "sc", "btn"),
                        attrs: { _i: 116 },
                        on: { click: _vm.toggleKeepOn },
                      },
                      [
                        _vm._v(
                          _vm._$s(
                            116,
                            "t0-0",
                            _vm._s(_vm.keepOn ? "常亮：开" : "常亮：关")
                          )
                        ),
                      ]
                    ),
                  ]
                ),
                _c("view", {
                  staticClass: _vm._$s(117, "sc", "hint"),
                  attrs: { _i: 117 },
                }),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(118, "sc", "card"), attrs: { _i: 118 } },
              [
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(119, "sc", "card-hd"),
                    attrs: { _i: 119 },
                  },
                  [
                    _c("text", {
                      staticClass: _vm._$s(120, "sc", "card-title"),
                      attrs: { _i: 120 },
                    }),
                    _c(
                      "text",
                      {
                        class: _vm._$s(121, "c", [
                          "card-note",
                          _vm.recState === "open" ? "rec-live" : "",
                        ]),
                        attrs: { _i: 121 },
                      },
                      [_vm._v(_vm._$s(121, "t0-0", _vm._s(_vm.recStateText)))]
                    ),
                  ]
                ),
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(122, "sc", "rec-box"),
                    attrs: { _i: 122 },
                    on: { click: _vm.askRename },
                  },
                  [
                    _c(
                      "text",
                      {
                        staticClass: _vm._$s(123, "sc", "rec-name"),
                        attrs: { _i: 123 },
                      },
                      [
                        _vm._v(
                          _vm._$s(
                            123,
                            "t0-0",
                            _vm._s(_vm.recName || "尚未开始")
                          )
                        ),
                      ]
                    ),
                    _c(
                      "text",
                      {
                        staticClass: _vm._$s(124, "sc", "rec-meta"),
                        attrs: { _i: 124 },
                      },
                      [
                        _vm._v(
                          _vm._$s(124, "t0-0", _vm._s(_vm.recN)) +
                            _vm._$s(124, "t0-1", _vm._s(_vm.recSizeText))
                        ),
                      ]
                    ),
                  ]
                ),
                _vm._$s(125, "i", _vm.recErr)
                  ? _c(
                      "view",
                      {
                        staticClass: _vm._$s(125, "sc", "rec-err"),
                        attrs: { _i: 125 },
                        on: { click: _vm.retryRec },
                      },
                      [
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(126, "sc", "rec-err-t"),
                            attrs: { _i: 126 },
                          },
                          [_vm._v(_vm._$s(126, "t0-0", _vm._s(_vm.recErr)))]
                        ),
                      ]
                    )
                  : _vm._e(),
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(127, "sc", "btn-row"),
                    attrs: { _i: 127 },
                  },
                  [
                    _c("view", {
                      staticClass: _vm._$s(128, "sc", "btn btn-primary"),
                      attrs: { _i: 128 },
                      on: { click: _vm.askRename },
                    }),
                    _c("view", {
                      staticClass: _vm._$s(129, "sc", "btn"),
                      attrs: { _i: 129 },
                      on: { click: _vm.finishRec },
                    }),
                  ]
                ),
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(130, "sc", "btn-row"),
                    attrs: { _i: 130 },
                  },
                  [
                    _c("view", {
                      staticClass: _vm._$s(131, "sc", "btn"),
                      attrs: { _i: 131 },
                      on: { click: _vm.exportCurrent },
                    }),
                    _c("view", {
                      staticClass: _vm._$s(132, "sc", "btn"),
                      attrs: { _i: 132 },
                      on: { click: _vm.openRecords },
                    }),
                  ]
                ),
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(133, "sc", "btn-row"),
                    attrs: { _i: 133 },
                  },
                  [
                    _c("view", {
                      staticClass: _vm._$s(134, "sc", "btn"),
                      attrs: { _i: 134 },
                      on: { click: _vm.doDisconnect },
                    }),
                    _c(
                      "view",
                      {
                        staticClass: _vm._$s(135, "sc", "btn"),
                        attrs: { _i: 135 },
                        on: { click: _vm.toggleDiag },
                      },
                      [
                        _vm._v(
                          _vm._$s(
                            135,
                            "t0-0",
                            _vm._s(_vm.diag ? "诊断模式：开" : "诊断模式：关")
                          )
                        ),
                      ]
                    ),
                  ]
                ),
                _vm._$s(136, "i", _vm.diag && _vm.rawHex)
                  ? _c(
                      "view",
                      {
                        staticClass: _vm._$s(136, "sc", "raw-box"),
                        attrs: { _i: 136 },
                      },
                      [
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s(137, "sc", "raw-t"),
                            attrs: { _i: 137 },
                          },
                          [_vm._v(_vm._$s(137, "t0-0", _vm._s(_vm.rawHex)))]
                        ),
                      ]
                    )
                  : _vm._e(),
                _c("view", {
                  staticClass: _vm._$s(138, "sc", "hint"),
                  attrs: { _i: 138 },
                }),
                _vm._$s(139, "i", _vm.recMode)
                  ? _c(
                      "view",
                      {
                        staticClass: _vm._$s(139, "sc", "hint"),
                        attrs: { _i: 139 },
                      },
                      [_vm._v(_vm._$s(139, "t0-0", _vm._s(_vm.recMode)))]
                    )
                  : _vm._e(),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(140, "sc", "card"), attrs: { _i: 140 } },
              [
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(141, "sc", "card-hd"),
                    attrs: { _i: 141 },
                  },
                  [
                    _c("text", {
                      staticClass: _vm._$s(142, "sc", "card-title"),
                      attrs: { _i: 142 },
                    }),
                    _vm._$s(143, "i", _vm.ackText)
                      ? _c(
                          "text",
                          {
                            staticClass: _vm._$s(143, "sc", "card-note"),
                            attrs: { _i: 143 },
                          },
                          [_vm._v(_vm._$s(143, "t0-0", _vm._s(_vm.ackText)))]
                        )
                      : _vm._e(),
                  ]
                ),
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(144, "sc", "btn-row btn-row-wrap"),
                    attrs: { _i: 144 },
                  },
                  [
                    _c("view", {
                      staticClass: _vm._$s(145, "sc", "btn btn-sm"),
                      attrs: { _i: 145 },
                      on: {
                        click: function ($event) {
                          return _vm.doClear("energy")
                        },
                      },
                    }),
                    _c("view", {
                      staticClass: _vm._$s(146, "sc", "btn btn-sm"),
                      attrs: { _i: 146 },
                      on: {
                        click: function ($event) {
                          return _vm.doClear("time")
                        },
                      },
                    }),
                    _c("view", {
                      staticClass: _vm._$s(147, "sc", "btn btn-sm"),
                      attrs: { _i: 147 },
                      on: {
                        click: function ($event) {
                          return _vm.doClear("money")
                        },
                      },
                    }),
                    _c("view", {
                      staticClass: _vm._$s(148, "sc", "btn btn-sm btn-danger"),
                      attrs: { _i: 148 },
                      on: {
                        click: function ($event) {
                          return _vm.doClear("all")
                        },
                      },
                    }),
                  ]
                ),
                _c("view", {
                  staticClass: _vm._$s(149, "sc", "hint"),
                  attrs: { _i: 149 },
                }),
              ]
            ),
          ]
        : _vm._e(),
      _c(
        "view",
        { staticClass: _vm._$s(150, "sc", "foot"), attrs: { _i: 150 } },
        [
          _c("text", {
            staticClass: _vm._$s(151, "sc", "foot-t"),
            attrs: { _i: 151 },
            on: { click: _vm.openRecords },
          }),
          _c("text", {
            staticClass: _vm._$s(152, "sc", "foot-sep"),
            attrs: { _i: 152 },
          }),
          _c("text", {
            staticClass: _vm._$s(153, "sc", "foot-t"),
            attrs: { _i: 153 },
            on: { click: _vm.goSettings },
          }),
        ]
      ),
    ],
    2
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 10 */
/*!***********************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?vue&type=script&lang=js&mpType=page ***!
  \***********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./index.vue?vue&type=script&lang=js&mpType=page */ 11);\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQWd1QixDQUFnQixrc0JBQUcsRUFBQyIsImZpbGUiOiIxMC5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb2QgZnJvbSBcIi0hLi4vLi4vLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyL2luZGV4LmpzPz9yZWYtLTctMSEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvd2VicGFjay11bmktYXBwLWxvYWRlci91c2luZy1jb21wb25lbnRzLmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9pbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vaW5kZXgudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJm1wVHlwZT1wYWdlXCI7IGV4cG9ydCBkZWZhdWx0IG1vZDsgZXhwb3J0ICogZnJvbSBcIi0hLi4vLi4vLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyL2luZGV4LmpzPz9yZWYtLTctMSEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvd2VicGFjay11bmktYXBwLWxvYWRlci91c2luZy1jb21wb25lbnRzLmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9pbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vaW5kZXgudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJm1wVHlwZT1wYWdlXCIiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///10\n");

/***/ }),
/* 11 */
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?vue&type=script&lang=js&mpType=page ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("/* WEBPACK VAR INJECTION */(function(__f__) {\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nvar _typeof = __webpack_require__(/*! @babel/runtime/helpers/typeof */ 4);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 12));\nvar _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 14));\nvar _protocol = __webpack_require__(/*! ../../common/protocol.js */ 15);\nvar Ble = _interopRequireWildcard(__webpack_require__(/*! ../../common/ble.js */ 16));\nvar Recorder = _interopRequireWildcard(__webpack_require__(/*! ../../common/recorder.js */ 17));\nvar Files = _interopRequireWildcard(__webpack_require__(/*! ../../common/files.js */ 20));\nvar _fmt = __webpack_require__(/*! ../../common/fmt.js */ 22);\nfunction _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== \"function\") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }\nfunction _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || _typeof(obj) !== \"object\" && typeof obj !== \"function\") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== \"default\" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n\n/**\r\n * 内存里保留的采样点数上限。每个点 {t,p,a} 约 80 字节，6000 点约 0.5 MB。\r\n * 超过后把「较老的那一半」每两点合成一点：内存不会涨，但能记录的时间一直在延长\r\n * （1 秒采样时，前 100 分钟保持 1 秒精度，之后逐级变成 2 秒、4 秒…）。\r\n * 累计电量 calcKwh 是边采边加的，抽稀不影响它。\r\n */\nvar MAX_KEEP = 6000;\nvar CARBON_FACTOR = 0.785;\n\n/** 给文件操作套个上限，防止 plus.io 回调不来时把整条采样链拖死 */\nfunction withTimeout(p, ms) {\n  return Promise.race([p, new Promise(function (resolve, reject) {\n    setTimeout(function () {\n      return reject(new Error('文件操作超时'));\n    }, ms);\n  })]);\n}\nfunction errMsg(e) {\n  if (!e) return '未知错误';\n  if (typeof e === 'string') return e;\n  return e.message || e.errMsg || e.code || '未知错误';\n}\nfunction lowerBound(arr, t) {\n  var lo = 0;\n  var hi = arr.length;\n  while (lo < hi) {\n    var mid = lo + hi >> 1;\n    if (arr[mid].t < t) lo = mid + 1;else hi = mid;\n  }\n  return lo;\n}\nvar _default = {\n  data: function data() {\n    return {\n      connected: false,\n      connecting: false,\n      scanning: false,\n      stateText: '未连接',\n      devices: [],\n      deviceId: '',\n      key: 0x67,\n      power: 0,\n      volt: 0,\n      amp: 0,\n      pfDev: 0,\n      pfLocal: 0,\n      alarmW: 0,\n      price: 0,\n      devKwh: 0,\n      devMin: 0,\n      devMoney: 0,\n      chkOk: false,\n      samples: [],\n      maxKeep: MAX_KEEP,\n      calcKwh: 0,\n      lastT: 0,\n      lastP: 0,\n      startTs: 0,\n      devStart: 0,\n      askedExit: false,\n      // 记录（文件型）\n      recName: '',\n      recN: 0,\n      recBytes: 0,\n      recState: 'idle',\n      recErr: '',\n      recMode: '',\n      diag: false,\n      rawHex: '',\n      span: 120,\n      spanOpts: [{\n        v: 60,\n        t: '1分'\n      }, {\n        v: 120,\n        t: '2分'\n      }, {\n        v: 300,\n        t: '5分'\n      }, {\n        v: 600,\n        t: '10分'\n      }, {\n        v: 1800,\n        t: '30分'\n      }, {\n        v: 3600,\n        t: '1时'\n      }, {\n        v: 0,\n        t: '全部'\n      }],\n      follow: true,\n      edgeTs: 0,\n      dragging: false,\n      dragX: 0,\n      dragEdge: 0,\n      interval: 1,\n      intervalOpts: [0.5, 1, 2, 3, 5, 10, 30, 60],\n      running: false,\n      keepOn: false,\n      series: 'power',\n      chartW: 320,\n      chartH: 210,\n      okCount: 0,\n      failCount: 0,\n      ackText: '',\n      buf: [],\n      wait: null,\n      timer: null,\n      busy: false\n    };\n  },\n  computed: {\n    firstTs: function firstTs() {\n      var s = this.samples;\n      return s.length ? s[0].t : 0;\n    },\n    lastTs: function lastTs() {\n      var s = this.samples;\n      return s.length ? s[s.length - 1].t : 0;\n    },\n    spanMs: function spanMs() {\n      return this.span * 1000;\n    },\n    /** 曲线右边界（时间戳）。follow=true 时始终贴着最新一点 */windowEnd: function windowEnd() {\n      var last = this.lastTs;\n      if (!last) return 0;\n      if (this.follow || this.span === 0) return last;\n      var e = this.edgeTs || last;\n      if (e > last) e = last;\n      var min = this.firstTs + this.spanMs;\n      if (e < min) e = min;\n      return e;\n    },\n    /** 曲线左边界 */windowStart: function windowStart() {\n      if (this.span === 0) return this.firstTs;\n      if (this.lastTs - this.firstTs <= this.spanMs) return this.firstTs;\n      return this.windowEnd - this.spanMs;\n    },\n    viewPoints: function viewPoints() {\n      var s = this.samples;\n      if (!s.length) return [];\n      var a = this.windowStart;\n      var b = this.windowEnd;\n      var out = [];\n      for (var i = lowerBound(s, a); i < s.length; i++) {\n        if (s[i].t > b) break;\n        out.push(s[i]);\n      }\n      return out;\n    },\n    peak: function peak() {\n      var _this = this;\n      var m = 0;\n      this.viewPoints.forEach(function (s) {\n        var v = _this.series === 'power' ? s.p : s.a;\n        if (v > m) m = v;\n      });\n      return m;\n    },\n    windowLabel: function windowLabel() {\n      if (!this.samples.length) return '等待数据';\n      var unit = this.series === 'power' ? ' W' : ' A';\n      return (0, _fmt.hhmmss)(this.windowStart) + ' → ' + (0, _fmt.hhmmss)(this.windowEnd) + ' · 峰值 ' + this.fmt(this.peak, 1) + unit;\n    },\n    devEnergy: function devEnergy() {\n      return (0, _fmt.energyParts)(this.devDeltaKwh);\n    },\n    /** 设备表是终身累计值，能比的只有「本次开始到现在涨了多少」 */devDeltaKwh: function devDeltaKwh() {\n      if (!this.devKwh) return 0;\n      return this.devKwh - this.devStart;\n    },\n    calcEnergy: function calcEnergy() {\n      return (0, _fmt.energyParts)(this.calcKwh);\n    },\n    diffAbs: function diffAbs() {\n      var d = this.devDeltaKwh;\n      if (!d) return 0;\n      return Math.abs(this.calcKwh - d) / d * 100;\n    },\n    diffPct: function diffPct() {\n      var d = this.devDeltaKwh;\n      if (!d) return 0;\n      return (this.calcKwh - d) / d * 100;\n    },\n    durText: function durText() {\n      var d = Math.floor(this.devMin / 1440);\n      var h = Math.floor(this.devMin % 1440 / 60);\n      var m = this.devMin % 60;\n      return (d > 0 ? d + '天 ' : '') + h + '时' + m + '分';\n    },\n    recStateText: function recStateText() {\n      if (this.recState === 'open') return '记录中';\n      if (this.recState === 'closed') return '已结束';\n      return '未开始';\n    },\n    recSizeText: function recSizeText() {\n      var b = this.recBytes;\n      if (!b) return '';\n      if (b < 1024) return '· ' + b + ' B';\n      if (b < 1024 * 1024) return '· ' + (b / 1024).toFixed(1) + ' KB';\n      return '· ' + (b / 1048576).toFixed(2) + ' MB';\n    }\n  },\n  onLoad: function onLoad() {\n    var _this2 = this;\n    var info = uni.getSystemInfoSync();\n    this.chartW = Math.max(240, info.windowWidth - 48);\n    this.chartH = 210;\n    this._onAppHide = function () {\n      return _this2.flushRec();\n    };\n    uni.$on('app-hide', this._onAppHide);\n    // 设备主动掉线时立刻停采，否则会一直往 CSV 里写失败行\n    this._onLink = function (res) {\n      return _this2.onLinkChange(res);\n    };\n    if (uni.onBLEConnectionStateChange) uni.onBLEConnectionStateChange(this._onLink);\n    this.initRecorder();\n    setTimeout(function () {\n      return _this2.drawChart();\n    }, 300);\n  },\n  onShow: function onShow() {\n    uni.setNavigationBarTitle({\n      title: '电瞳 | 王杰出品，必属精品'\n    });\n    if (this._sess) this.refreshRecStat();\n  },\n  /** 数据是边采边落盘的，返回键直接退，不再拦人 */onBackPress: function onBackPress() {\n    this.flushRec();\n    return false;\n  },\n  onUnload: function onUnload() {\n    if (this._onAppHide) uni.$off('app-hide', this._onAppHide);\n    if (this._onLink && uni.offBLEConnectionStateChange) uni.offBLEConnectionStateChange(this._onLink);\n    this.stopLoop();\n    this.flushRec();\n    Ble.disconnect();\n    if (this.keepOn) uni.setKeepScreenOn({\n      keepScreenOn: false\n    });\n  },\n  /** 连接状态变化：掉线就停采、记一笔事件，记录文件保持 open，重连接着往后写 */onLinkChange: function onLinkChange(res) {\n    if (!this.deviceId || !res) return;\n    if (String(res.deviceId || '').toUpperCase() !== String(this.deviceId).toUpperCase()) return;\n    if (res.connected) return;\n    if (this._manual) return;\n    if (!this.connected) return;\n    this.stopLoop();\n    this.connected = false;\n    this.connecting = false;\n    this.stateText = '已断开';\n    if (this._sess) {\n      this._sess.event('link_lost', '设备主动断开');\n      this._sess.flush();\n      this.refreshRecStat();\n    }\n    this.toast('设备已断开，记录文件保留，重连后接着写');\n  },\n  methods: {\n    fmt: function fmt(v, n) {\n      var x = Number(v);\n      if (!isFinite(x)) return '--';\n      return x.toFixed(n);\n    },\n    energyText: function energyText(kwh) {\n      return (0, _fmt.energyText)(kwh);\n    },\n    onStateTap: function onStateTap() {\n      if (this.connected) this.doDisconnect();\n    },\n    doScan: function doScan() {\n      var _this3 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {\n        return _regenerator.default.wrap(function _callee$(_context) {\n          while (1) {\n            switch (_context.prev = _context.next) {\n              case 0:\n                _this3.devices = [];\n                _this3.scanning = true;\n                _context.prev = 2;\n                _context.next = 5;\n                return Ble.initAdapter();\n              case 5:\n                _context.next = 7;\n                return Ble.startScan(function (d) {\n                  if (!_this3.devices.some(function (x) {\n                    return x.deviceId === d.deviceId;\n                  })) {\n                    _this3.devices = _this3.devices.concat([{\n                      deviceId: d.deviceId,\n                      name: d.name || d.localName || '',\n                      RSSI: d.RSSI\n                    }]);\n                  }\n                });\n              case 7:\n                _context.next = 13;\n                break;\n              case 9:\n                _context.prev = 9;\n                _context.t0 = _context[\"catch\"](2);\n                _this3.scanning = false;\n                _this3.toast(_context.t0.message || '扫描失败');\n              case 13:\n              case \"end\":\n                return _context.stop();\n            }\n          }\n        }, _callee, null, [[2, 9]]);\n      }))();\n    },\n    doStopScan: function doStopScan() {\n      var _this4 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2() {\n        return _regenerator.default.wrap(function _callee2$(_context2) {\n          while (1) {\n            switch (_context2.prev = _context2.next) {\n              case 0:\n                _this4.scanning = false;\n                _context2.next = 3;\n                return Ble.stopScan();\n              case 3:\n              case \"end\":\n                return _context2.stop();\n            }\n          }\n        }, _callee2);\n      }))();\n    },\n    doConnect: function doConnect(d) {\n      var _this5 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee3() {\n        return _regenerator.default.wrap(function _callee3$(_context3) {\n          while (1) {\n            switch (_context3.prev = _context3.next) {\n              case 0:\n                if (!_this5.connecting) {\n                  _context3.next = 2;\n                  break;\n                }\n                return _context3.abrupt(\"return\");\n              case 2:\n                _this5.connecting = true;\n                _this5.stateText = '连接中…';\n                _context3.prev = 4;\n                _context3.next = 7;\n                return Ble.initAdapter();\n              case 7:\n                _this5.key = (0, _protocol.macToKey)(d.deviceId);\n                _context3.next = 10;\n                return Ble.connect(d.deviceId, function (bytes) {\n                  return _this5.onBytes(bytes);\n                });\n              case 10:\n                _this5.deviceId = d.deviceId;\n                _this5.connected = true;\n                _this5.scanning = false;\n                _this5.stateText = '已连接';\n                _this5.buf = [];\n                _this5.resetSession();\n                _this5._recTries = 0;\n                _this5._pending = null;\n                _this5.ensureRec();\n                _context3.next = 21;\n                return _this5.readOnce();\n              case 21:\n                _this5.toggleRun(true);\n                _context3.next = 28;\n                break;\n              case 24:\n                _context3.prev = 24;\n                _context3.t0 = _context3[\"catch\"](4);\n                _this5.stateText = '未连接';\n                _this5.toast(_context3.t0.message || '连接失败');\n              case 28:\n                _context3.prev = 28;\n                _this5.connecting = false;\n                return _context3.finish(28);\n              case 31:\n              case \"end\":\n                return _context3.stop();\n            }\n          }\n        }, _callee3, null, [[4, 24, 28, 31]]);\n      }))();\n    },\n    doDisconnect: function doDisconnect() {\n      var _this6 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee4() {\n        return _regenerator.default.wrap(function _callee4$(_context4) {\n          while (1) {\n            switch (_context4.prev = _context4.next) {\n              case 0:\n                _this6.stopLoop();\n                _this6._manual = true;\n                _context4.next = 4;\n                return Ble.disconnect();\n              case 4:\n                Ble.closeAdapter();\n                _this6.connected = false;\n                _this6.stateText = '未连接';\n                _this6.devices = [];\n                if (!_this6._sess) {\n                  _context4.next = 15;\n                  break;\n                }\n                _context4.next = 11;\n                return _this6._sess.event('disconnect', '手动断开');\n              case 11:\n                _context4.next = 13;\n                return _this6._sess.flush();\n              case 13:\n                _context4.next = 15;\n                return _this6.refreshRecStat();\n              case 15:\n                setTimeout(function () {\n                  _this6._manual = false;\n                }, 800);\n              case 16:\n              case \"end\":\n                return _context4.stop();\n            }\n          }\n        }, _callee4);\n      }))();\n    },\n    toast: function toast(msg) {\n      uni.showToast({\n        title: String(msg).slice(0, 40),\n        icon: 'none',\n        duration: 2200\n      });\n    },\n    // ---------- 收发 ----------\n    onBytes: function onBytes(bytes) {\n      var _this7 = this;\n      this.buf = this.buf.concat(bytes);\n      if (this.buf.length > 1024) this.buf = this.buf.slice(-256);\n      var r = (0, _protocol.parseStream)(this.buf, this.key);\n      this.buf = Array.from(r.rest);\n      if (!r.frames.length && this.buf.length > 60) this.buf = this.buf.slice(-8);\n      r.frames.forEach(function (f) {\n        return _this7.onFrame(f);\n      });\n    },\n    onFrame: function onFrame(f) {\n      var w = this.wait;\n      if (w && f.len === w.expect) {\n        this.wait = null;\n        if (w.timer) clearTimeout(w.timer);\n        w.resolve(f.payload);\n      }\n    },\n    request: function request(payload, expect, timeout) {\n      var _this8 = this;\n      return new Promise(function (resolve) {\n        var token = {};\n        var bytes = (0, _protocol.buildFrame)(payload, _this8.key);\n        if (_this8.wait && _this8.wait.timer) clearTimeout(_this8.wait.timer);\n        _this8.wait = {\n          expect: expect,\n          resolve: resolve,\n          token: token,\n          timer: setTimeout(function () {\n            if (_this8.wait && _this8.wait.token === token) {\n              _this8.wait = null;\n              resolve(null);\n            }\n          }, timeout)\n        };\n        Ble.write(Array.from(bytes)).catch(function () {\n          if (_this8.wait && _this8.wait.token === token) {\n            _this8.wait = null;\n            resolve(null);\n          }\n        });\n      });\n    },\n    readOnce: function readOnce() {\n      var _this9 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee5() {\n        var payload, d;\n        return _regenerator.default.wrap(function _callee5$(_context5) {\n          while (1) {\n            switch (_context5.prev = _context5.next) {\n              case 0:\n                if (!_this9.busy) {\n                  _context5.next = 2;\n                  break;\n                }\n                return _context5.abrupt(\"return\", false);\n              case 2:\n                _this9.busy = true;\n                _context5.prev = 3;\n                _context5.next = 6;\n                return _this9.request((0, _protocol.readPayload)(), 32, 1600);\n              case 6:\n                payload = _context5.sent;\n                d = (0, _protocol.decodeData)(payload);\n                if (d) {\n                  _context5.next = 12;\n                  break;\n                }\n                _this9.failCount += 1;\n                // 失败帧也留一行 ok=0，曲线断在哪一段事后能看出来\n                _this9.recPush({\n                  ts: Date.now(),\n                  ok: false,\n                  power: _this9.lastP,\n                  volt: _this9.volt,\n                  amp: _this9.amp,\n                  pfDev: _this9.pfDev,\n                  pfCalc: _this9.pfLocal,\n                  devKwh: _this9.devKwh,\n                  devMin: _this9.devMin,\n                  moneyCalc: null,\n                  moneyRaw: _this9.devMoney,\n                  raw: null\n                });\n                return _context5.abrupt(\"return\", false);\n              case 12:\n                _this9.applyData(d);\n                _this9.okCount += 1;\n                return _context5.abrupt(\"return\", true);\n              case 15:\n                _context5.prev = 15;\n                _this9.busy = false;\n                return _context5.finish(15);\n              case 18:\n              case \"end\":\n                return _context5.stop();\n            }\n          }\n        }, _callee5, null, [[3,, 15, 18]]);\n      }))();\n    },\n    applyData: function applyData(d) {\n      this.power = d.power;\n      this.volt = d.volt;\n      this.amp = d.amp;\n      this.pfDev = d.pfDev;\n      this.pfLocal = d.pfLocal;\n      this.alarmW = d.alarmW;\n      this.price = d.price;\n      this.devKwh = d.devKwh;\n      this.devMin = d.devMin;\n      this.devMoney = d.devMoney;\n      this.chkOk = d.chkOk;\n      if (this.diag) this.rawHex = this.hexOf(d.raw);\n      var now = Date.now();\n      if (this.lastT > 0 && now > this.lastT) {\n        var dt = (now - this.lastT) / 1000;\n        if (dt < 120) {\n          this.calcKwh += (this.lastP + d.power) / 2 * dt / 3600 / 1000;\n        }\n      }\n      this.lastT = now;\n      this.lastP = d.power;\n      if (this.startTs === 0) {\n        this.startTs = now;\n        this.devStart = d.devKwh;\n      }\n      this.samples.push({\n        t: now,\n        p: d.power,\n        a: d.amp\n      });\n      this.thinSamples();\n\n      // 落盘：这一行同时带上设备字段和自算字段，事后不用再猜哪个是哪个\n      this.recPush({\n        ts: now,\n        ok: d.chkOk,\n        power: d.power,\n        volt: d.volt,\n        amp: d.amp,\n        pfDev: d.pfDev,\n        pfCalc: d.pfCalc,\n        devKwh: d.devKwh,\n        devMin: d.devMin,\n        moneyCalc: this.price ? d.devKwh * this.price : null,\n        moneyRaw: d.devMoney,\n        raw: this.diag ? d.raw : null\n      });\n      this.drawChart();\n    },\n    /** 写一行，吞掉异常：采样不能因为写文件失败就停 */recPush: function recPush(o) {\n      if (!this._sess) {\n        // 还没建好文件（连接时那次失败了，或还在建）：留一个点，建好后补进去，同时再催一次\n        if (!this._pending) this._pending = o;\n        this.ensureRec();\n        return;\n      }\n      try {\n        var p = this._sess.push(o);\n        if (p && p.catch) p.catch(function () {});\n        this.recN = this._sess.n;\n      } catch (e) {}\n    },\n    /**\r\n     * 内存保护：超过 MAX_KEEP 就把较老的一半每两点合一点。\r\n     * 内存恒定，能记的时长翻倍延长，只是老数据分辨率变粗。\r\n     */\n    thinSamples: function thinSamples() {\n      if (this.samples.length <= MAX_KEEP) return;\n      var half = Math.floor(this.samples.length / 2);\n      var kept = [];\n      for (var i = 0; i < half; i += 2) {\n        var a = this.samples[i];\n        var b = this.samples[i + 1] || a;\n        kept.push({\n          t: b.t,\n          p: (a.p + b.p) / 2,\n          a: (a.a + b.a) / 2\n        });\n      }\n      this.samples = kept.concat(this.samples.slice(half));\n    },\n    // ---------- 循环 ----------\n    toggleRun: function toggleRun(force) {\n      var want = typeof force === 'boolean' ? force : !this.running;\n      if (want === this.running) return;\n      this.running = want;\n      if (want) this.tick();else this.stopLoop();\n    },\n    stopLoop: function stopLoop() {\n      this.running = false;\n      if (this.timer) {\n        clearTimeout(this.timer);\n        this.timer = null;\n      }\n    },\n    tick: function tick() {\n      var _this10 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee6() {\n        var t0, cost, wait;\n        return _regenerator.default.wrap(function _callee6$(_context6) {\n          while (1) {\n            switch (_context6.prev = _context6.next) {\n              case 0:\n                if (!(!_this10.running || !_this10.connected)) {\n                  _context6.next = 2;\n                  break;\n                }\n                return _context6.abrupt(\"return\");\n              case 2:\n                t0 = Date.now();\n                _context6.next = 5;\n                return _this10.readOnce();\n              case 5:\n                if (_this10.running) {\n                  _context6.next = 7;\n                  break;\n                }\n                return _context6.abrupt(\"return\");\n              case 7:\n                cost = Date.now() - t0;\n                wait = Math.max(60, Math.round(_this10.interval * 1000) - cost);\n                _this10.timer = setTimeout(function () {\n                  return _this10.tick();\n                }, wait);\n              case 10:\n              case \"end\":\n                return _context6.stop();\n            }\n          }\n        }, _callee6);\n      }))();\n    },\n    setIntervalSec: function setIntervalSec(s) {\n      this.interval = s;\n      this.drawChart();\n    },\n    setSeries: function setSeries(s) {\n      this.series = s;\n      this.drawChart();\n    },\n    setSpan: function setSpan(v) {\n      this.span = v;\n      this.follow = true;\n      this.edgeTs = 0;\n      this.drawChart();\n    },\n    backToLatest: function backToLatest() {\n      this.follow = true;\n      this.edgeTs = 0;\n      this.drawChart();\n    },\n    /** 左右翻页，触摸拖不动时的备用操作 */nudge: function nudge(dir) {\n      if (this.span === 0 || !this.samples.length) return;\n      var step = this.spanMs / 2;\n      var min = this.firstTs + this.spanMs;\n      var max = this.lastTs;\n      var e = (this.follow ? this.lastTs : this.edgeTs || this.lastTs) + dir * step;\n      if (e < min) e = min;\n      if (e > max) e = max;\n      this.follow = false;\n      this.edgeTs = e;\n      this.drawChart();\n    },\n    // ---------- 曲线拖动 ----------\n    onTouchStart: function onTouchStart(e) {\n      if (!this.samples.length || this.span === 0) return;\n      var t = e.touches && e.touches[0] || null;\n      if (!t) return;\n      this.dragging = true;\n      this.dragX = t.x;\n      this.dragEdge = this.windowEnd;\n    },\n    onTouchMove: function onTouchMove(e) {\n      if (!this.dragging) return;\n      var t = e.touches && e.touches[0] || null;\n      if (!t) return;\n      var cw = this.chartW - 52;\n      var dt = (this.dragX - t.x) / cw * this.spanMs;\n      var ne = this.dragEdge + dt;\n      var min = this.firstTs + this.spanMs;\n      var max = this.lastTs;\n      if (ne < min) ne = min;\n      if (ne > max) ne = max;\n      this.follow = false;\n      this.edgeTs = ne;\n      this.drawChart();\n    },\n    onTouchEnd: function onTouchEnd() {\n      this.dragging = false;\n    },\n    resetSession: function resetSession() {\n      this.samples = [];\n      this.calcKwh = 0;\n      this.lastT = 0;\n      this.lastP = 0;\n      this.okCount = 0;\n      this.failCount = 0;\n      this.startTs = 0;\n      this.devStart = 0;\n      this.askedExit = false;\n      this.follow = true;\n      this.edgeTs = 0;\n      if (this._sess) this._sess.event('reset', '重置积分');\n      this.drawChart();\n    },\n    // ---------- 记录文件 ----------\n    initRecorder: function initRecorder() {\n      var _this11 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee7() {\n        var st;\n        return _regenerator.default.wrap(function _callee7$(_context7) {\n          while (1) {\n            switch (_context7.prev = _context7.next) {\n              case 0:\n                _context7.prev = 0;\n                _context7.next = 3;\n                return Recorder.init();\n              case 3:\n                st = _context7.sent;\n                _this11.recMode = st.mode === 'file' ? '应用私有目录' : '内置存储（无文件权限）';\n                if (st.resumed) {\n                  _this11._resume = st.resumed;\n                  uni.showModal({\n                    title: '发现未结束的记录',\n                    content: '「' + st.resumed.name + '」上次没正常结束，已有 ' + st.resumed.n + ' 个点。接着往里写吗？',\n                    confirmText: '接着写',\n                    cancelText: '另起一条',\n                    success: function success(r) {\n                      if (!r.confirm) {\n                        Recorder.finishRecord(st.resumed.name);\n                        _this11._resume = null;\n                      }\n                    }\n                  });\n                }\n                _context7.next = 11;\n                break;\n              case 8:\n                _context7.prev = 8;\n                _context7.t0 = _context7[\"catch\"](0);\n                _this11.recMode = '内置存储（文件层异常）';\n              case 11:\n              case \"end\":\n                return _context7.stop();\n            }\n          }\n        }, _callee7, null, [[0, 8]]);\n      }))();\n    },\n    openRec: function openRec() {\n      return this.ensureRec();\n    },\n    /**\r\n     * 保证有一份正在写的记录。可重复调用：\r\n     * 连上时先叫一次，万一那次失败，后面每个采样点都会再叫一次，自己补回来。\r\n     */\n    ensureRec: function ensureRec() {\n      var _this12 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee8() {\n        var s, p;\n        return _regenerator.default.wrap(function _callee8$(_context8) {\n          while (1) {\n            switch (_context8.prev = _context8.next) {\n              case 0:\n                if (!_this12._sess) {\n                  _context8.next = 2;\n                  break;\n                }\n                return _context8.abrupt(\"return\", _this12._sess);\n              case 2:\n                if (!_this12._opening) {\n                  _context8.next = 4;\n                  break;\n                }\n                return _context8.abrupt(\"return\", null);\n              case 4:\n                if (!((_this12._recTries || 0) >= 3)) {\n                  _context8.next = 6;\n                  break;\n                }\n                return _context8.abrupt(\"return\", null);\n              case 6:\n                _this12._opening = true;\n                _this12._recTries = (_this12._recTries || 0) + 1;\n                _context8.prev = 8;\n                _context8.prev = 9;\n                _context8.next = 12;\n                return withTimeout(Recorder.init(), 3000);\n              case 12:\n                if (!_this12.recMode) _this12.recMode = Recorder.mode() === 'file' ? '应用私有目录' : '内置存储（无文件权限）';\n                _context8.next = 17;\n                break;\n              case 15:\n                _context8.prev = 15;\n                _context8.t0 = _context8[\"catch\"](9);\n              case 17:\n                if (!_this12._resume) {\n                  _context8.next = 24;\n                  break;\n                }\n                _context8.next = 20;\n                return withTimeout(Recorder.resume(_this12._resume, {\n                  mac: _this12.deviceId,\n                  interval: _this12.interval\n                }), 5000);\n              case 20:\n                s = _context8.sent;\n                _this12._resume = null;\n                _context8.next = 27;\n                break;\n              case 24:\n                _context8.next = 26;\n                return withTimeout(Recorder.begin({\n                  mac: _this12.deviceId,\n                  interval: _this12.interval\n                }), 5000);\n              case 26:\n                s = _context8.sent;\n              case 27:\n                if (s) {\n                  _context8.next = 29;\n                  break;\n                }\n                throw new Error('没拿到记录句柄');\n              case 29:\n                _this12._sess = s;\n                _this12._recTries = 0;\n                _this12.recName = s.name;\n                _this12.recState = 'open';\n                _this12.recN = s.n || 0;\n                _this12.recErr = s._err || '';\n                if (s._err) _this12.toast(s._err);\n                __f__(\"log\", '[rec] 开始记录 ' + s.name, \" at pages/index/index.vue:930\");\n                // 建记录期间来的第一个点补进去，别丢\n                p = _this12._pending;\n                _this12._pending = null;\n                if (p) _this12.recPush(p);\n                _this12.refreshRecStat();\n                return _context8.abrupt(\"return\", s);\n              case 44:\n                _context8.prev = 44;\n                _context8.t1 = _context8[\"catch\"](8);\n                _this12.recErr = errMsg(_context8.t1);\n                __f__(\"log\", '[rec] 建记录失败：' + _this12.recErr, \" at pages/index/index.vue:939\");\n                _this12.toast('记录文件建不起来：' + _this12.recErr);\n                return _context8.abrupt(\"return\", null);\n              case 50:\n                _context8.prev = 50;\n                _this12._opening = false;\n                return _context8.finish(50);\n              case 53:\n              case \"end\":\n                return _context8.stop();\n            }\n          }\n        }, _callee8, null, [[8, 44, 50, 53], [9, 15]]);\n      }))();\n    },\n    /** 卡片上的「重试」 */retryRec: function retryRec() {\n      this.recErr = '';\n      this._sess = null;\n      this._recTries = 0;\n      this.ensureRec();\n    },\n    refreshRecStat: function refreshRecStat() {\n      var _this13 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee9() {\n        return _regenerator.default.wrap(function _callee9$(_context9) {\n          while (1) {\n            switch (_context9.prev = _context9.next) {\n              case 0:\n                if (_this13._sess) {\n                  _context9.next = 2;\n                  break;\n                }\n                return _context9.abrupt(\"return\");\n              case 2:\n                _this13.recN = _this13._sess.n;\n                _context9.prev = 3;\n                _context9.next = 6;\n                return Files.size(_this13._sess.file);\n              case 6:\n                _this13.recBytes = _context9.sent;\n                _context9.next = 11;\n                break;\n              case 9:\n                _context9.prev = 9;\n                _context9.t0 = _context9[\"catch\"](3);\n              case 11:\n              case \"end\":\n                return _context9.stop();\n            }\n          }\n        }, _callee9, null, [[3, 9]]);\n      }))();\n    },\n    flushRec: function flushRec() {\n      if (this._sess) this._sess.flush();\n    },\n    /** 改名：只动文件名，数据一行不改，所以曲线不会断 */askRename: function askRename() {\n      var _this14 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee11() {\n        var s;\n        return _regenerator.default.wrap(function _callee11$(_context11) {\n          while (1) {\n            switch (_context11.prev = _context11.next) {\n              case 0:\n                if (_this14._sess) {\n                  _context11.next = 8;\n                  break;\n                }\n                if (_this14.connected) {\n                  _context11.next = 3;\n                  break;\n                }\n                return _context11.abrupt(\"return\", _this14.toast('连上设备后才会开始记录'));\n              case 3:\n                _context11.next = 5;\n                return _this14.ensureRec();\n              case 5:\n                s = _context11.sent;\n                if (s) {\n                  _context11.next = 8;\n                  break;\n                }\n                return _context11.abrupt(\"return\", _this14.toast(_this14.recErr || '记录文件还没建起来'));\n              case 8:\n                uni.showModal({\n                  title: '记录改名',\n                  editable: true,\n                  content: _this14._sess.name,\n                  placeholderText: '例如 电动车充电器',\n                  confirmText: '改名',\n                  success: function () {\n                    var _success = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee10(res) {\n                      var want, n;\n                      return _regenerator.default.wrap(function _callee10$(_context10) {\n                        while (1) {\n                          switch (_context10.prev = _context10.next) {\n                            case 0:\n                              if (res.confirm) {\n                                _context10.next = 2;\n                                break;\n                              }\n                              return _context10.abrupt(\"return\");\n                            case 2:\n                              want = String(res.content || '').trim();\n                              if (!(!want || want === _this14._sess.name)) {\n                                _context10.next = 5;\n                                break;\n                              }\n                              return _context10.abrupt(\"return\");\n                            case 5:\n                              _context10.prev = 5;\n                              _context10.next = 8;\n                              return _this14._sess.rename(want);\n                            case 8:\n                              n = _context10.sent;\n                              _this14.recName = n;\n                              _this14.toast('已改名为「' + n + '」，数据没动');\n                              _context10.next = 16;\n                              break;\n                            case 13:\n                              _context10.prev = 13;\n                              _context10.t0 = _context10[\"catch\"](5);\n                              _this14.toast('改名失败：' + (_context10.t0 && _context10.t0.message ? _context10.t0.message : _context10.t0));\n                            case 16:\n                            case \"end\":\n                              return _context10.stop();\n                          }\n                        }\n                      }, _callee10, null, [[5, 13]]);\n                    }));\n                    function success(_x) {\n                      return _success.apply(this, arguments);\n                    }\n                    return success;\n                  }()\n                });\n              case 9:\n              case \"end\":\n                return _context11.stop();\n            }\n          }\n        }, _callee11);\n      }))();\n    },\n    /** 结束：写收尾行，然后立刻开一条新的接着采，中间不断档 */finishRec: function finishRec() {\n      var _this15 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee13() {\n        var s0, s;\n        return _regenerator.default.wrap(function _callee13$(_context13) {\n          while (1) {\n            switch (_context13.prev = _context13.next) {\n              case 0:\n                if (_this15._sess) {\n                  _context13.next = 8;\n                  break;\n                }\n                if (_this15.connected) {\n                  _context13.next = 3;\n                  break;\n                }\n                return _context13.abrupt(\"return\", _this15.toast('连上设备后才会开始记录'));\n              case 3:\n                _context13.next = 5;\n                return _this15.ensureRec();\n              case 5:\n                s0 = _context13.sent;\n                if (s0) {\n                  _context13.next = 8;\n                  break;\n                }\n                return _context13.abrupt(\"return\", _this15.toast(_this15.recErr || '记录文件还没建起来'));\n              case 8:\n                s = _this15._sess;\n                uni.showModal({\n                  title: '结束本次记录',\n                  content: '「' + s.name + '」共 ' + s.n + ' 个点。结束后不再往里写，后续数据另起一份。',\n                  confirmText: '结束',\n                  success: function () {\n                    var _success2 = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee12(res) {\n                      var r;\n                      return _regenerator.default.wrap(function _callee12$(_context12) {\n                        while (1) {\n                          switch (_context12.prev = _context12.next) {\n                            case 0:\n                              if (res.confirm) {\n                                _context12.next = 2;\n                                break;\n                              }\n                              return _context12.abrupt(\"return\");\n                            case 2:\n                              _context12.prev = 2;\n                              _context12.next = 5;\n                              return s.finish('user');\n                            case 5:\n                              r = _context12.sent;\n                              _this15._sess = null;\n                              _this15.recState = 'closed';\n                              _this15.recBytes = 0;\n                              if (r && r.dropped) _this15.toast('这段只有 ' + r.n + ' 个点，太短，没留');\n                              if (!_this15.connected) {\n                                _context12.next = 14;\n                                break;\n                              }\n                              _context12.next = 13;\n                              return _this15.ensureRec();\n                            case 13:\n                              if (!(r && r.dropped)) _this15.toast('已结束，新记录：' + _this15.recName);\n                            case 14:\n                              _context12.next = 19;\n                              break;\n                            case 16:\n                              _context12.prev = 16;\n                              _context12.t0 = _context12[\"catch\"](2);\n                              _this15.toast('结束失败：' + (_context12.t0 && _context12.t0.message ? _context12.t0.message : _context12.t0));\n                            case 19:\n                            case \"end\":\n                              return _context12.stop();\n                          }\n                        }\n                      }, _callee12, null, [[2, 16]]);\n                    }));\n                    function success(_x2) {\n                      return _success2.apply(this, arguments);\n                    }\n                    return success;\n                  }()\n                });\n              case 10:\n              case \"end\":\n                return _context13.stop();\n            }\n          }\n        }, _callee13);\n      }))();\n    },\n    /** 导出当前这份到手机「下载/电瞳/」，数据线一插就能考走 */exportCurrent: function exportCurrent() {\n      var _this16 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee14() {\n        var s, path;\n        return _regenerator.default.wrap(function _callee14$(_context14) {\n          while (1) {\n            switch (_context14.prev = _context14.next) {\n              case 0:\n                if (_this16._sess) {\n                  _context14.next = 8;\n                  break;\n                }\n                if (_this16.connected) {\n                  _context14.next = 3;\n                  break;\n                }\n                return _context14.abrupt(\"return\", _this16.toast('还没有记录文件'));\n              case 3:\n                _context14.next = 5;\n                return _this16.ensureRec();\n              case 5:\n                s = _context14.sent;\n                if (s) {\n                  _context14.next = 8;\n                  break;\n                }\n                return _context14.abrupt(\"return\", _this16.toast(_this16.recErr || '还没有记录文件'));\n              case 8:\n                _context14.next = 10;\n                return _this16._sess.flush();\n              case 10:\n                _context14.prev = 10;\n                _context14.next = 13;\n                return Recorder.exportOne(_this16._sess.name);\n              case 13:\n                path = _context14.sent;\n                uni.showModal({\n                  title: '已导出',\n                  content: path || '已复制到下载目录',\n                  showCancel: false\n                });\n                _context14.next = 20;\n                break;\n              case 17:\n                _context14.prev = 17;\n                _context14.t0 = _context14[\"catch\"](10);\n                _this16.toast('导出失败：' + (_context14.t0 && _context14.t0.message ? _context14.t0.message : _context14.t0) + '，可在「记录」里分享');\n              case 20:\n              case \"end\":\n                return _context14.stop();\n            }\n          }\n        }, _callee14, null, [[10, 17]]);\n      }))();\n    },\n    toggleDiag: function toggleDiag() {\n      this.diag = !this.diag;\n      if (!this.diag) this.rawHex = '';\n      this.toast(this.diag ? '诊断模式开：CSV 会多存一列原始帧' : '诊断模式关');\n    },\n    hexOf: function hexOf(bytes) {\n      if (!bytes || !bytes.length) return '';\n      var out = [];\n      for (var i = 0; i < bytes.length; i++) {\n        out.push((bytes[i] < 16 ? '0' : '') + bytes[i].toString(16));\n      }\n      return out.join(' ');\n    },\n    toggleKeepOn: function toggleKeepOn() {\n      this.keepOn = !this.keepOn;\n      uni.setKeepScreenOn({\n        keepScreenOn: this.keepOn\n      });\n    },\n    // ---------- 清零 ----------\n    doClear: function doClear(kind) {\n      var _this17 = this;\n      var names = {\n        energy: '电量',\n        time: '累计时长',\n        money: '累计金额',\n        all: '全部（电量+时长+金额）'\n      };\n      uni.showModal({\n        title: '确认清零',\n        content: '将清空插座上的' + names[kind] + '记录，操作不可撤销。',\n        success: function () {\n          var _success3 = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee15(res) {\n            var wasRunning, ack, a;\n            return _regenerator.default.wrap(function _callee15$(_context15) {\n              while (1) {\n                switch (_context15.prev = _context15.next) {\n                  case 0:\n                    if (res.confirm) {\n                      _context15.next = 2;\n                      break;\n                    }\n                    return _context15.abrupt(\"return\");\n                  case 2:\n                    wasRunning = _this17.running;\n                    _this17.stopLoop();\n                    _context15.prev = 4;\n                    _context15.next = 7;\n                    return _this17.request((0, _protocol.clearPayload)(kind), 16, 1800);\n                  case 7:\n                    ack = _context15.sent;\n                    a = (0, _protocol.decodeAck)(ack);\n                    if (a) {\n                      _context15.next = 14;\n                      break;\n                    }\n                    _this17.ackText = '无应答';\n                    _this17.toast('设备没有应答');\n                    _context15.next = 18;\n                    break;\n                  case 14:\n                    _this17.ackText = '应答 OK';\n                    _this17.toast('已清零，设备剩余时长 ' + a.minutes + ' 分、金额 ' + a.money.toFixed(2) + ' 元');\n                    _context15.next = 18;\n                    return _this17.readOnce();\n                  case 18:\n                    _context15.next = 23;\n                    break;\n                  case 20:\n                    _context15.prev = 20;\n                    _context15.t0 = _context15[\"catch\"](4);\n                    _this17.toast(_context15.t0.message || '清零失败');\n                  case 23:\n                    _context15.prev = 23;\n                    if (wasRunning) _this17.toggleRun(true);\n                    return _context15.finish(23);\n                  case 26:\n                  case \"end\":\n                    return _context15.stop();\n                }\n              }\n            }, _callee15, null, [[4, 20, 23, 26]]);\n          }));\n          function success(_x3) {\n            return _success3.apply(this, arguments);\n          }\n          return success;\n        }()\n      });\n    },\n    openRecords: function openRecords() {\n      uni.navigateTo({\n        url: '/pages/records/list'\n      });\n    },\n    goSettings: function goSettings() {\n      uni.navigateTo({\n        url: '/pages/settings/settings'\n      });\n    },\n    // ---------- 画图 ----------\n    niceCeil: function niceCeil(v) {\n      if (v <= 0) return 1;\n      var exp = Math.floor(Math.log10(v));\n      var base = Math.pow(10, exp);\n      var n = v / base;\n      var m;\n      if (n <= 1) m = 1;else if (n <= 2) m = 2;else if (n <= 5) m = 5;else m = 10;\n      return m * base;\n    },\n    drawChart: function drawChart() {\n      var _this18 = this;\n      if (!this.connected) return;\n      var w = this.chartW;\n      var h = this.chartH;\n      var padL = 40;\n      var padR = 12;\n      var padT = 14;\n      var padB = 22;\n      var cw = w - padL - padR;\n      var ch = h - padT - padB;\n      var ctx = uni.createCanvasContext('chart', this);\n      ctx.setFillStyle('#0c1119');\n      ctx.fillRect(0, 0, w, h);\n      var pts = this.viewPoints;\n      var max = 0;\n      pts.forEach(function (s) {\n        var v = _this18.series === 'power' ? s.p : s.a;\n        if (v > max) max = v;\n      });\n      max = this.niceCeil(max > 0 ? max * 1.15 : 1);\n\n      // 网格\n      for (var i = 0; i <= 4; i++) {\n        var y = padT + ch * i / 4;\n        ctx.beginPath();\n        ctx.setStrokeStyle(i === 4 ? '#243044' : '#161d29');\n        ctx.setLineWidth(1);\n        ctx.moveTo(padL, y);\n        ctx.lineTo(padL + cw, y);\n        ctx.stroke();\n        ctx.setFillStyle('#54637a');\n        ctx.setFontSize(9);\n        var label = max * (1 - i / 4);\n        ctx.fillText(label >= 100 ? label.toFixed(0) : label.toFixed(label < 10 ? 2 : 1), 4, y + 3);\n      }\n      if (pts.length > 1) {\n        var color = this.series === 'power' ? '#25e0b0' : '#4da3ff';\n        var t0 = this.windowStart;\n        var t1 = this.windowEnd;\n        var span = Math.max(1000, t1 - t0);\n        var X = function X(t) {\n          return padL + cw * (t - t0) / span;\n        };\n\n        // 点太多就抽稀画，画布上超过 700 个点肉眼看不出差别\n        var list = pts;\n        if (list.length > 700) {\n          var step = (list.length - 1) / 699;\n          list = [];\n          for (var _i = 0; _i < 700; _i++) {\n            list.push(pts[Math.round(_i * step)]);\n          }\n        }\n\n        // 面积填充\n        ctx.beginPath();\n        ctx.moveTo(padL, padT + ch);\n        list.forEach(function (s) {\n          var v = _this18.series === 'power' ? s.p : s.a;\n          ctx.lineTo(X(s.t), padT + ch * (1 - v / max));\n        });\n        ctx.lineTo(padL + cw, padT + ch);\n        ctx.closePath();\n        ctx.setFillStyle(this.series === 'power' ? 'rgba(37,224,176,0.12)' : 'rgba(77,163,255,0.12)');\n        ctx.fill();\n\n        // 折线\n        ctx.beginPath();\n        list.forEach(function (s, i) {\n          var v = _this18.series === 'power' ? s.p : s.a;\n          var y = padT + ch * (1 - v / max);\n          if (i === 0) ctx.moveTo(X(s.t), y);else ctx.lineTo(X(s.t), y);\n        });\n        ctx.setStrokeStyle(color);\n        ctx.setLineWidth(2);\n        ctx.stroke();\n\n        // 最新一点\n        if (this.follow) {\n          var last = list[list.length - 1];\n          var lv = this.series === 'power' ? last.p : last.a;\n          ctx.beginPath();\n          ctx.arc(X(last.t), padT + ch * (1 - lv / max), 3.5, 0, Math.PI * 2);\n          ctx.setFillStyle(color);\n          ctx.fill();\n        }\n\n        // 时间轴：左、中、右\n        ctx.setFillStyle('#54637a');\n        ctx.setFontSize(9);\n        ctx.fillText((0, _fmt.hhmmss)(t0), padL, h - 6);\n        var midTxt = (0, _fmt.hhmmss)(t0 + span / 2);\n        ctx.fillText(midTxt, padL + cw / 2 - midTxt.length * 2.5, h - 6);\n        var endTxt = (0, _fmt.hhmmss)(t1);\n        ctx.fillText(endTxt, w - padR - endTxt.length * 5, h - 6);\n      } else {\n        ctx.setFillStyle('#3d4a5e');\n        ctx.setFontSize(12);\n        ctx.fillText('等待数据…', padL + cw / 2 - 30, padT + ch / 2);\n      }\n      ctx.draw();\n    }\n  }\n};\nexports.default = _default;\n/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/lib/format-log.js */ 65)[\"default\"]))//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vcGFnZXMvaW5kZXgvaW5kZXgudnVlIl0sIm5hbWVzIjpbInAiLCJzZXRUaW1lb3V0IiwiaGkiLCJkYXRhIiwiY29ubmVjdGVkIiwiY29ubmVjdGluZyIsInNjYW5uaW5nIiwic3RhdGVUZXh0IiwiZGV2aWNlcyIsImRldmljZUlkIiwia2V5IiwicG93ZXIiLCJ2b2x0IiwiYW1wIiwicGZEZXYiLCJwZkxvY2FsIiwiYWxhcm1XIiwicHJpY2UiLCJkZXZLd2giLCJkZXZNaW4iLCJkZXZNb25leSIsImNoa09rIiwic2FtcGxlcyIsIm1heEtlZXAiLCJjYWxjS3doIiwibGFzdFQiLCJsYXN0UCIsInN0YXJ0VHMiLCJkZXZTdGFydCIsImFza2VkRXhpdCIsInJlY05hbWUiLCJyZWNOIiwicmVjQnl0ZXMiLCJyZWNTdGF0ZSIsInJlY0VyciIsInJlY01vZGUiLCJkaWFnIiwicmF3SGV4Iiwic3BhbiIsInNwYW5PcHRzIiwidiIsInQiLCJmb2xsb3ciLCJlZGdlVHMiLCJkcmFnZ2luZyIsImRyYWdYIiwiZHJhZ0VkZ2UiLCJpbnRlcnZhbCIsImludGVydmFsT3B0cyIsInJ1bm5pbmciLCJrZWVwT24iLCJzZXJpZXMiLCJjaGFydFciLCJjaGFydEgiLCJva0NvdW50IiwiZmFpbENvdW50IiwiYWNrVGV4dCIsImJ1ZiIsIndhaXQiLCJ0aW1lciIsImJ1c3kiLCJjb21wdXRlZCIsImZpcnN0VHMiLCJsYXN0VHMiLCJzcGFuTXMiLCJ3aW5kb3dFbmQiLCJ3aW5kb3dTdGFydCIsInZpZXdQb2ludHMiLCJvdXQiLCJwZWFrIiwid2luZG93TGFiZWwiLCJkZXZFbmVyZ3kiLCJkZXZEZWx0YUt3aCIsImNhbGNFbmVyZ3kiLCJkaWZmQWJzIiwiZGlmZlBjdCIsImR1clRleHQiLCJyZWNTdGF0ZVRleHQiLCJyZWNTaXplVGV4dCIsIm9uTG9hZCIsInVuaSIsIm9uU2hvdyIsInRpdGxlIiwib25CYWNrUHJlc3MiLCJvblVubG9hZCIsIkJsZSIsImtlZXBTY3JlZW5PbiIsIm9uTGlua0NoYW5nZSIsIm1ldGhvZHMiLCJmbXQiLCJlbmVyZ3lUZXh0Iiwib25TdGF0ZVRhcCIsImRvU2NhbiIsIm5hbWUiLCJSU1NJIiwiZG9TdG9wU2NhbiIsImRvQ29ubmVjdCIsImRvRGlzY29ubmVjdCIsInRvYXN0IiwiaWNvbiIsImR1cmF0aW9uIiwib25CeXRlcyIsInIiLCJvbkZyYW1lIiwidyIsInJlcXVlc3QiLCJleHBlY3QiLCJyZXNvbHZlIiwidG9rZW4iLCJyZWFkT25jZSIsInBheWxvYWQiLCJkIiwidHMiLCJvayIsInBmQ2FsYyIsIm1vbmV5Q2FsYyIsIm1vbmV5UmF3IiwicmF3IiwiYXBwbHlEYXRhIiwiYSIsInJlY1B1c2giLCJ0aGluU2FtcGxlcyIsImtlcHQiLCJ0b2dnbGVSdW4iLCJzdG9wTG9vcCIsImNsZWFyVGltZW91dCIsInRpY2siLCJ0MCIsImNvc3QiLCJzZXRJbnRlcnZhbFNlYyIsInNldFNlcmllcyIsInNldFNwYW4iLCJiYWNrVG9MYXRlc3QiLCJudWRnZSIsIm9uVG91Y2hTdGFydCIsIm9uVG91Y2hNb3ZlIiwib25Ub3VjaEVuZCIsInJlc2V0U2Vzc2lvbiIsImluaXRSZWNvcmRlciIsIlJlY29yZGVyIiwic3QiLCJjb250ZW50IiwiY29uZmlybVRleHQiLCJjYW5jZWxUZXh0Iiwic3VjY2VzcyIsIm9wZW5SZWMiLCJlbnN1cmVSZWMiLCJ3aXRoVGltZW91dCIsIm1hYyIsInMiLCJyZXRyeVJlYyIsInJlZnJlc2hSZWNTdGF0IiwiRmlsZXMiLCJmbHVzaFJlYyIsImFza1JlbmFtZSIsImVkaXRhYmxlIiwicGxhY2Vob2xkZXJUZXh0IiwicmVzIiwid2FudCIsIm4iLCJmaW5pc2hSZWMiLCJzMCIsImV4cG9ydEN1cnJlbnQiLCJwYXRoIiwic2hvd0NhbmNlbCIsInRvZ2dsZURpYWciLCJoZXhPZiIsInRvZ2dsZUtlZXBPbiIsImRvQ2xlYXIiLCJlbmVyZ3kiLCJ0aW1lIiwibW9uZXkiLCJhbGwiLCJ3YXNSdW5uaW5nIiwiYWNrIiwib3BlblJlY29yZHMiLCJ1cmwiLCJnb1NldHRpbmdzIiwibmljZUNlaWwiLCJtIiwiZHJhd0NoYXJ0IiwiY3R4IiwicHRzIiwibWF4IiwibGlzdCJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7OztBQXVQQTtBQUlBO0FBQ0E7QUFDQTtBQUNBO0FBQUE7QUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7RUFDQSxxQkFDQUEsR0FDQTtJQUNBQztNQUFBO0lBQUE7RUFDQSxHQUNBO0FBQ0E7QUFFQTtFQUNBO0VBQ0E7RUFDQTtBQUNBO0FBRUE7RUFDQTtFQUNBO0VBQ0E7SUFDQTtJQUNBLHNDQUNBQztFQUNBO0VBQ0E7QUFDQTtBQUFBLGVBRUE7RUFDQUM7SUFDQTtNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUVBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUVBQztNQUNBQztNQUNBQztNQUNBQztNQUNBQztNQUVBQztNQUNBQztNQUNBQztNQUVBO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BRUFDO01BQ0FDLFdBQ0E7UUFBQUM7UUFBQUM7TUFBQSxHQUNBO1FBQUFEO1FBQUFDO01BQUEsR0FDQTtRQUFBRDtRQUFBQztNQUFBLEdBQ0E7UUFBQUQ7UUFBQUM7TUFBQSxHQUNBO1FBQUFEO1FBQUFDO01BQUEsR0FDQTtRQUFBRDtRQUFBQztNQUFBLEdBQ0E7UUFBQUQ7UUFBQUM7TUFBQSxFQUNBO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BRUFDO01BQ0FDO01BQ0FDO01BQ0FDO01BRUFDO01BQ0FDO01BQ0FDO01BRUFDO01BQ0FDO01BQ0FDO01BRUFDO01BQ0FDO01BQ0FDO01BQ0FDO0lBQ0E7RUFDQTtFQUVBQztJQUNBQztNQUNBO01BQ0E7SUFDQTtJQUNBQztNQUNBO01BQ0E7SUFDQTtJQUNBQztNQUNBO0lBQ0E7SUFDQSx1Q0FDQUM7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO0lBQ0E7SUFDQSxZQUNBQztNQUNBO01BQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO1FBQ0E7UUFDQUM7TUFDQTtNQUNBO0lBQ0E7SUFDQUM7TUFBQTtNQUNBO01BQ0E7UUFDQTtRQUNBO01BQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTtNQUNBLHVGQUNBO0lBQ0E7SUFDQUM7TUFDQTtJQUNBO0lBQ0EsbUNBQ0FDO01BQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7SUFDQTtJQUNBQztNQUNBO01BQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTtNQUNBO0lBQ0E7SUFDQUM7TUFDQTtNQUNBO01BQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTtNQUNBO0lBQ0E7SUFDQUM7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO0lBQ0E7RUFDQTtFQUVBQztJQUFBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7TUFBQTtJQUFBO0lBQ0FDO0lBQ0E7SUFDQTtNQUFBO0lBQUE7SUFDQTtJQUNBO0lBQ0EvRTtNQUFBO0lBQUE7RUFDQTtFQUVBZ0Y7SUFDQUQ7TUFBQUU7SUFBQTtJQUNBO0VBQ0E7RUFFQSw0QkFDQUM7SUFDQTtJQUNBO0VBQ0E7RUFFQUM7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBQztJQUNBO01BQUFDO0lBQUE7RUFDQTtFQUVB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O01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUVBQztNQUNBQTtNQUVBO01BQ0E7TUFDQUM7UUFDQTtRQUNBO01BQ0E7TUFDQUM7O01BRUE7TUFDQTtRQUNBO1FBQ0FGO1FBQ0FBO1FBQ0FBO1FBQ0FBO1FBQ0FBO1FBQ0FBO1FBRUFBO1FBQ0FBO1FBQ0E7UUFDQUE7TUFDQTtNQUVBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtVQUFBO1FBQUE7O1FBRUE7UUFDQTtRQUNBO1VBQ0E7VUFDQUc7VUFDQTtZQUFBQTtVQUFBO1FBQ0E7O1FBRUE7UUFDQUg7UUFDQUE7UUFDQUc7VUFDQTtVQUNBSDtRQUNBO1FBQ0FBO1FBQ0FBO1FBQ0FBO1FBQ0FBOztRQUVBO1FBQ0FBO1FBQ0FHO1VBQ0E7VUFDQTtVQUNBLHdDQUNBSDtRQUNBO1FBQ0FBO1FBQ0FBO1FBQ0FBOztRQUVBO1FBQ0E7VUFDQTtVQUNBO1VBQ0FBO1VBQ0FBO1VBQ0FBO1VBQ0FBO1FBQ0E7O1FBRUE7UUFDQUE7UUFDQUE7UUFDQUE7UUFDQTtRQUNBQTtRQUNBO1FBQ0FBO01BQ0E7UUFDQUE7UUFDQUE7UUFDQUE7TUFDQTtNQUVBQTtJQUNBO0VBQ0E7QUFDQTtBQUFBLDJCIiwiZmlsZSI6IjExLmpzIiwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxyXG48dmlldyBjbGFzcz1cInBhZ2VcIj5cclxuXHJcblx0PCEtLSDpobbmoI8gLS0+XHJcblx0PHZpZXcgY2xhc3M9XCJoZHJcIj5cclxuXHRcdDx2aWV3IGNsYXNzPVwiaGRyLWxcIj5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJsb2dvLXdyYXBcIj48dGV4dCBjbGFzcz1cImxvZ28tdHh0XCI+556zPC90ZXh0Pjwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJoZHItdFwiPlxyXG5cdFx0XHRcdDx0ZXh0IGNsYXNzPVwiYnJhbmRcIj7nlLXnnrM8L3RleHQ+XHJcblx0XHRcdFx0PHRleHQgY2xhc3M9XCJicmFuZC1zdWJcIj7njovmnbDlh7rlk4HvvIzlv4XlsZ7nsr7lk4E8L3RleHQ+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdDwvdmlldz5cclxuXHRcdDx2aWV3IGNsYXNzPVwiaGRyLXJcIiBAdGFwPVwib25TdGF0ZVRhcFwiPlxyXG5cdFx0XHQ8dmlldyA6Y2xhc3M9XCJbJ2RvdCcsIGNvbm5lY3RlZCA/ICdkb3Qtb24nIDogJ2RvdC1vZmYnXVwiPjwvdmlldz5cclxuXHRcdFx0PHRleHQgOmNsYXNzPVwiWydzdGF0ZScsIGNvbm5lY3RlZCA/ICdzdGF0ZS1vbicgOiAnJ11cIj57eyBzdGF0ZVRleHQgfX08L3RleHQ+XHJcblx0XHQ8L3ZpZXc+XHJcblx0PC92aWV3PlxyXG5cclxuXHQ8IS0tIOacqui/nuaOpe+8muaJq+aPj+mdouadvyAtLT5cclxuXHQ8dmlldyB2LWlmPVwiIWNvbm5lY3RlZFwiIGNsYXNzPVwiY2FyZFwiPlxyXG5cdFx0PHZpZXcgY2xhc3M9XCJjYXJkLWhkXCI+XHJcblx0XHRcdDx0ZXh0IGNsYXNzPVwiY2FyZC10aXRsZVwiPui/nuaOpeiuvuWkhzwvdGV4dD5cclxuXHRcdFx0PHRleHQgY2xhc3M9XCJjYXJkLW5vdGVcIj7or7flhYjmiZPlvIDmiYvmnLrok53niZk8L3RleHQ+XHJcblx0XHQ8L3ZpZXc+XHJcblx0XHQ8dmlldyBjbGFzcz1cImJ0bi1yb3dcIj5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBAdGFwPVwiZG9TY2FuXCI+e3sgc2Nhbm5pbmcgPyAn6YeN5paw5omr5o+PJyA6ICfmiavmj4/mj5LluqcnIH19PC92aWV3PlxyXG5cdFx0XHQ8dmlldyB2LWlmPVwic2Nhbm5pbmdcIiBjbGFzcz1cImJ0blwiIEB0YXA9XCJkb1N0b3BTY2FuXCI+5YGc5q2iPC92aWV3PlxyXG5cdFx0PC92aWV3PlxyXG5cdFx0PHZpZXcgdi1pZj1cInNjYW5uaW5nICYmICFkZXZpY2VzLmxlbmd0aFwiIGNsYXNzPVwiZW1wdHlcIj7mraPlnKjmkJzntKLlkI3np7Dku6UgWVVOTSDlvIDlpLTnmoTorr7lpIfigKY8L3ZpZXc+XHJcblx0XHQ8dmlldyB2LWlmPVwiIXNjYW5uaW5nICYmICFkZXZpY2VzLmxlbmd0aFwiIGNsYXNzPVwiZW1wdHlcIj7ngrnjgIzmiavmj4/mj5LluqfjgI3vvIzorr7lpIflub/mkq3lkI3kuIDoiKzku6UgWVVOTSDlvIDlpLQ8L3ZpZXc+XHJcblx0XHQ8dmlldyB2LWZvcj1cImQgaW4gZGV2aWNlc1wiIDprZXk9XCJkLmRldmljZUlkXCIgY2xhc3M9XCJkZXZcIiBob3Zlci1jbGFzcz1cImRldi1ob3ZlclwiIEB0YXA9XCJkb0Nvbm5lY3QoZClcIj5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJkZXYtbFwiPlxyXG5cdFx0XHRcdDx0ZXh0IGNsYXNzPVwiZGV2LW5hbWVcIj57eyBkLm5hbWUgfHwgZC5sb2NhbE5hbWUgfHwgJ+acquWRveWQjeiuvuWkhycgfX08L3RleHQ+XHJcblx0XHRcdFx0PHRleHQgY2xhc3M9XCJkZXYtbWFjXCI+e3sgZC5kZXZpY2VJZCB9fTwvdGV4dD5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8dGV4dCBjbGFzcz1cImRldi1yc3NpXCI+e3sgZC5SU1NJIH19IGRCbTwvdGV4dD5cclxuXHRcdDwvdmlldz5cclxuXHQ8L3ZpZXc+XHJcblxyXG5cdDxibG9jayB2LWlmPVwiY29ubmVjdGVkXCI+XHJcblxyXG5cdFx0PCEtLSDkuLvmlbDlgLwgLS0+XHJcblx0XHQ8dmlldyBjbGFzcz1cIm1ldHJpY3NcIj5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJtIG0tbWFpblwiPlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwibS1saW5lXCI+PHRleHQgY2xhc3M9XCJtLXZcIj57eyBmbXQocG93ZXIsIDEpIH19PC90ZXh0Pjx0ZXh0IGNsYXNzPVwibS11XCI+VzwvdGV4dD48L3ZpZXc+XHJcblx0XHRcdFx0PHRleHQgY2xhc3M9XCJtLWxcIj7lrp7ml7blip/njoc8L3RleHQ+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJtXCI+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJtLWxpbmVcIj48dGV4dCBjbGFzcz1cIm0tdi1zXCI+e3sgZm10KHZvbHQsIDEpIH19PC90ZXh0Pjx0ZXh0IGNsYXNzPVwibS11LXNcIj5WPC90ZXh0Pjwvdmlldz5cclxuXHRcdFx0XHQ8dGV4dCBjbGFzcz1cIm0tbFwiPueUteWOizwvdGV4dD5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cIm1cIj5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cIm0tbGluZVwiPjx0ZXh0IGNsYXNzPVwibS12LXNcIj57eyBmbXQoYW1wLCAzKSB9fTwvdGV4dD48dGV4dCBjbGFzcz1cIm0tdS1zXCI+QTwvdGV4dD48L3ZpZXc+XHJcblx0XHRcdFx0PHRleHQgY2xhc3M9XCJtLWxcIj7nlLXmtYE8L3RleHQ+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdDwvdmlldz5cclxuXHJcblx0XHQ8IS0tIOabsue6vyAtLT5cclxuXHRcdDx2aWV3IGNsYXNzPVwiY2FyZFwiPlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImNhcmQtaGRcIj5cclxuXHRcdFx0XHQ8dGV4dCBjbGFzcz1cImNhcmQtdGl0bGVcIj7lrp7ml7bmm7Lnur88L3RleHQ+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJ0YWJzXCI+XHJcblx0XHRcdFx0XHQ8dGV4dCA6Y2xhc3M9XCJbJ3RhYicsIHNlcmllcyA9PT0gJ3Bvd2VyJyA/ICd0YWItc2VsJyA6ICcnXVwiIEB0YXA9XCJzZXRTZXJpZXMoJ3Bvd2VyJylcIj7lip/njoc8L3RleHQ+XHJcblx0XHRcdFx0XHQ8dGV4dCA6Y2xhc3M9XCJbJ3RhYicsIHNlcmllcyA9PT0gJ2N1cnJlbnQnID8gJ3RhYi1zZWwnIDogJyddXCIgQHRhcD1cInNldFNlcmllcygnY3VycmVudCcpXCI+55S15rWBPC90ZXh0PlxyXG5cdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImNoaXBzIGNoaXBzLXNtXCI+XHJcblx0XHRcdFx0PHRleHQgdi1mb3I9XCJvIGluIHNwYW5PcHRzXCIgOmtleT1cIm8udlwiIDpjbGFzcz1cIlsnY2hpcCcsICdjaGlwLXhzJywgc3BhbiA9PT0gby52ID8gJ2NoaXAtc2VsJyA6ICcnXVwiXHJcblx0XHRcdFx0XHRAdGFwPVwic2V0U3BhbihvLnYpXCI+e3sgby50IH19PC90ZXh0PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdDxjYW52YXMgY2FudmFzLWlkPVwiY2hhcnRcIiBpZD1cImNoYXJ0XCIgY2xhc3M9XCJjaGFydFwiXHJcblx0XHRcdFx0OnN0eWxlPVwieyB3aWR0aDogY2hhcnRXICsgJ3B4JywgaGVpZ2h0OiBjaGFydEggKyAncHgnIH1cIlxyXG5cdFx0XHRcdEB0b3VjaHN0YXJ0PVwib25Ub3VjaFN0YXJ0XCIgQHRvdWNobW92ZS5zdG9wLnByZXZlbnQ9XCJvblRvdWNoTW92ZVwiIEB0b3VjaGVuZD1cIm9uVG91Y2hFbmRcIj48L2NhbnZhcz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJheGlzLW5vdGVcIj5cclxuXHRcdFx0XHQ8dGV4dD57eyB3aW5kb3dMYWJlbCB9fTwvdGV4dD5cclxuXHRcdFx0XHQ8dGV4dCA6Y2xhc3M9XCJbJ3JhdGUnLCBmYWlsQ291bnQgPiAwID8gJ3JhdGUtd2FybicgOiAnJ11cIj7miJDlip8ge3sgb2tDb3VudCB9fSAvIOWksei0pSB7eyBmYWlsQ291bnQgfX08L3RleHQ+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJjYXAtbm90ZVwiPlxyXG5cdFx0XHRcdDx0ZXh0IHYtaWY9XCIhZm9sbG93XCIgY2xhc3M9XCJiYWNrLWxhdGVzdFwiIEB0YXA9XCJiYWNrVG9MYXRlc3RcIj7ihqkg5Zue5Yiw5pyA5pawPC90ZXh0PlxyXG5cdFx0XHRcdDx0ZXh0IGNsYXNzPVwibmF2LWJ0blwiIEB0YXA9XCJudWRnZSgtMSlcIj7il4A8L3RleHQ+XHJcblx0XHRcdFx0PHRleHQgY2xhc3M9XCJuYXYtYnRuXCIgQHRhcD1cIm51ZGdlKDEpXCI+4pa2PC90ZXh0PlxyXG5cdFx0XHRcdDx0ZXh0Pnt7IHNhbXBsZXMubGVuZ3RoIH19IC8ge3sgbWF4S2VlcCB9fSDngrkgwrcg5ouW5Yqo55yL5Y6G5Y+yPC90ZXh0PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHQ8L3ZpZXc+XHJcblxyXG5cdFx0PCEtLSDlj4zntK/orqHlr7nmr5QgLS0+XHJcblx0XHQ8dmlldyBjbGFzcz1cImNhcmRcIj5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJjYXJkLWhkXCI+XHJcblx0XHRcdFx0PHRleHQgY2xhc3M9XCJjYXJkLXRpdGxlXCI+57Sv6K6h55S16YeP5a+55q+UPC90ZXh0PlxyXG5cdFx0XHRcdDx0ZXh0IGNsYXNzPVwiY2FyZC1ub3RlXCIgQHRhcD1cInJlc2V0U2Vzc2lvblwiPumHjee9ruenr+WIhjwvdGV4dD5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImNtcFwiPlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiY21wLWNvbFwiPlxyXG5cdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJjbXAtbGluZVwiPlxyXG5cdFx0XHRcdFx0XHQ8dGV4dCBjbGFzcz1cImNtcC12XCI+e3sgZGV2RW5lcmd5LnYgfX08L3RleHQ+XHJcblx0XHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwiY21wLXVcIj57eyBkZXZFbmVyZ3kudSB9fTwvdGV4dD5cclxuXHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwiY21wLWxcIj7orr7lpIflop7ph488L3RleHQ+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiY21wLWNvbFwiPlxyXG5cdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJjbXAtbGluZVwiPlxyXG5cdFx0XHRcdFx0XHQ8dGV4dCBjbGFzcz1cImNtcC12IGNtcC12MlwiPnt7IGNhbGNFbmVyZ3kudiB9fTwvdGV4dD5cclxuXHRcdFx0XHRcdFx0PHRleHQgY2xhc3M9XCJjbXAtdVwiPnt7IGNhbGNFbmVyZ3kudSB9fTwvdGV4dD5cclxuXHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwiY21wLWxcIj7mm7Lnur/np6/liIY8L3RleHQ+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiY21wLWNvbFwiPlxyXG5cdFx0XHRcdFx0PHRleHQgOmNsYXNzPVwiWydjbXAtdicsICdjbXAtZGlmZicsIGRpZmZBYnMgPiAxMCA/ICd3YXJuJyA6ICcnXVwiPnt7IGZtdChkaWZmUGN0LCAxKSB9fSU8L3RleHQ+XHJcblx0XHRcdFx0XHQ8dGV4dCBjbGFzcz1cImNtcC1sXCI+55u45a+55YGP5beuPC90ZXh0PlxyXG5cdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImhpbnRcIj5cclxuXHRcdFx0XHTorr7lpIfooajmmK/nu4jouqvntK/orqHlgLzvvIzlt6bovrnnrpfnmoTmmK/jgIzmnKzmrKHlvIDlp4vliLDnjrDlnKjmtqjkuoblpJrlsJHjgI3vvIzov5nmoLfmiY3lkozmm7Lnur/np6/liIbmr5TnmoTmmK/lkIzkuIDmrrXml7bpl7TjgILooajlj6rmnIkgMC4wMSBrV2gg5YiG6L6o546H77yM5bCP5Yqf546H6KaB5b6I5LmF5omN6Lez5LiA5qC844CCXHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJoaW50XCI+XHJcblx0XHRcdFx05pys5qyh56ev5YiGIHt7IGVuZXJneVRleHQoY2FsY0t3aCkgfX3vvIzmipjlkIjnlLXotLkge3sgZm10KGNhbGNLd2ggKiBwcmljZSwgMikgfX0g5YWD77yb6K6+5aSH6YeR6aKd77yIYjI377yMOCDkvY3jgIEyLjU1IOWFg+WbnuWNt++8iXt7IGZtdChkZXZNb25leSwgMikgfX0g5YWD77yM5Lik6ICF5Y+j5b6E5LiN5ZCM77yM5LiN6KaB5LqS55u46KaG55uW44CCXHJcblx0XHRcdDwvdmlldz5cclxuXHRcdDwvdmlldz5cclxuXHJcblx0XHQ8IS0tIOaYjue7hiAtLT5cclxuXHRcdDx2aWV3IGNsYXNzPVwiY2FyZFwiPlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImNhcmQtaGRcIj5cclxuXHRcdFx0XHQ8dGV4dCBjbGFzcz1cImNhcmQtdGl0bGVcIj7orr7lpIfmlbDmja48L3RleHQ+XHJcblx0XHRcdFx0PHRleHQgY2xhc3M9XCJjYXJkLW5vdGVcIj57eyBzYW1wbGVzLmxlbmd0aCB9fSDkuKrmoLfmnKw8L3RleHQ+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJncmlkXCI+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJnLWl0ZW1cIj5cclxuXHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwiZy1sXCI+57Sv6K6h5pe26ZW/PC90ZXh0PlxyXG5cdFx0XHRcdFx0PHRleHQgY2xhc3M9XCJnLXZcIj57eyBkdXJUZXh0IH19PC90ZXh0PlxyXG5cdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cImctaXRlbVwiPlxyXG5cdFx0XHRcdFx0PHRleHQgY2xhc3M9XCJnLWxcIj7orr7lpIfph5Hpop0gYjI3PC90ZXh0PlxyXG5cdFx0XHRcdFx0PHRleHQgY2xhc3M9XCJnLXZcIj57eyBmbXQoZGV2TW9uZXksIDIpIH19IOWFgzwvdGV4dD5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJnLWl0ZW1cIj5cclxuXHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwiZy1sXCI+55S16LS55Y2V5Lu3PC90ZXh0PlxyXG5cdFx0XHRcdFx0PHRleHQgY2xhc3M9XCJnLXZcIj57eyBmbXQocHJpY2UsIDIpIH19IOWFgy/luqY8L3RleHQ+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiZy1pdGVtXCI+XHJcblx0XHRcdFx0XHQ8dGV4dCBjbGFzcz1cImctbFwiPuWRiuitpuWKn+eOhzwvdGV4dD5cclxuXHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwiZy12XCI+e3sgZm10KGFsYXJtVywgMCkgfX0gVzwvdGV4dD5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJnLWl0ZW1cIj5cclxuXHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwiZy1sXCI+5Yqf546H5Zug5pWwPC90ZXh0PlxyXG5cdFx0XHRcdFx0PHRleHQgY2xhc3M9XCJnLXZcIj57eyBmbXQocGZEZXYsIDIpIH19IC8ge3sgZm10KHBmTG9jYWwsIDIpIH19PC90ZXh0PlxyXG5cdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cImctaXRlbVwiPlxyXG5cdFx0XHRcdFx0PHRleHQgY2xhc3M9XCJnLWxcIj7norPmjpLmlL7kvLDnrpc8L3RleHQ+XHJcblx0XHRcdFx0XHQ8dGV4dCBjbGFzcz1cImctdlwiPnt7IGZtdChkZXZLd2ggKiAwLjc4NSwgMykgfX0ga2c8L3RleHQ+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiZy1pdGVtXCI+XHJcblx0XHRcdFx0XHQ8dGV4dCBjbGFzcz1cImctbFwiPumHh+agt+mXtOmalDwvdGV4dD5cclxuXHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwiZy12XCI+e3sgaW50ZXJ2YWwgfX0gczwvdGV4dD5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJnLWl0ZW1cIj5cclxuXHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwiZy1sXCI+5bin5qCh6aqMPC90ZXh0PlxyXG5cdFx0XHRcdFx0PHRleHQgOmNsYXNzPVwiWydnLXYnLCBjaGtPayA/ICdvaycgOiAnYmFkJ11cIj57eyBjaGtPayA/ICfpgJrov4cnIDogJ+acquWPluWIsCcgfX08L3RleHQ+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdDx2aWV3IGNsYXNzPVwiaGludFwiPlxyXG5cdFx0XHRcdOW3pui+ueaYr+iuvuWkh+iHquW3seS4iuaKpeeahOWKn+eOh+WboOaVsO+8iGIxN8O3MTAw77yM5a6e5rWLIDAuOTXvvInvvIzlj7PovrnmmK8gQXBwIOaMiSBQw7coVcOXSSkg546w566X55qE77yM5Lik6ICF5bqU5LqS55u45o6l6L+R77yb5beu5b6X5aSa6K+05piO55S15Y6L5oiW55S15rWB6YeH5qC35pyJ6Zeu6aKY77yM6ICM5LiN5piv6K6+5aSH5Z2P5LqG44CCXHJcblx0XHRcdDwvdmlldz5cclxuXHRcdDwvdmlldz5cclxuXHJcblx0XHQ8IS0tIOmHh+agt+aOp+WItiAtLT5cclxuXHRcdDx2aWV3IGNsYXNzPVwiY2FyZFwiPlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImNhcmQtaGRcIj5cclxuXHRcdFx0XHQ8dGV4dCBjbGFzcz1cImNhcmQtdGl0bGVcIj7ph4fmoLforr7nva48L3RleHQ+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJjaGlwc1wiPlxyXG5cdFx0XHRcdDx0ZXh0IHYtZm9yPVwicyBpbiBpbnRlcnZhbE9wdHNcIiA6a2V5PVwic1wiIDpjbGFzcz1cIlsnY2hpcCcsIGludGVydmFsID09PSBzID8gJ2NoaXAtc2VsJyA6ICcnXVwiXHJcblx0XHRcdFx0XHRAdGFwPVwic2V0SW50ZXJ2YWxTZWMocylcIj57eyBzIH19czwvdGV4dD5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImJ0bi1yb3dcIj5cclxuXHRcdFx0XHQ8dmlldyA6Y2xhc3M9XCJbJ2J0bicsIHJ1bm5pbmcgPyAnYnRuLWRhbmdlcicgOiAnYnRuLXByaW1hcnknXVwiIEB0YXA9XCJ0b2dnbGVSdW5cIj5cclxuXHRcdFx0XHRcdHt7IHJ1bm5pbmcgPyAn5pqC5YGc6YeH5qC3JyA6ICflvIDlp4vph4fmoLcnIH19XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiYnRuXCIgQHRhcD1cInRvZ2dsZUtlZXBPblwiPnt7IGtlZXBPbiA/ICfluLjkuq7vvJrlvIAnIDogJ+W4uOS6ru+8muWFsycgfX08L3ZpZXc+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJoaW50XCI+XHJcblx0XHRcdFx05o+S5bqn5pyA5L2O5pSv5oyBIDEwMG1zIOi/nuaOpemXtOmalO+8jDAuNSDnp5Lph4fmoLfmr6vml6DljovlipvvvJvpl7TpmpTotornn63vvIznp6/liIblr7nmr5Totorlh4bvvIzkvYbmiYvmnLrogJfnlLXkvJrnlaXlop7jgIJcclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0PC92aWV3PlxyXG5cclxuXHRcdDwhLS0g5pys5qyh6K6w5b2VIC0tPlxyXG5cdFx0PHZpZXcgY2xhc3M9XCJjYXJkXCI+XHJcblx0XHRcdDx2aWV3IGNsYXNzPVwiY2FyZC1oZFwiPlxyXG5cdFx0XHRcdDx0ZXh0IGNsYXNzPVwiY2FyZC10aXRsZVwiPuacrOasoeiusOW9lTwvdGV4dD5cclxuXHRcdFx0XHQ8dGV4dCA6Y2xhc3M9XCJbJ2NhcmQtbm90ZScsIHJlY1N0YXRlID09PSAnb3BlbicgPyAncmVjLWxpdmUnIDogJyddXCI+e3sgcmVjU3RhdGVUZXh0IH19PC90ZXh0PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdDx2aWV3IGNsYXNzPVwicmVjLWJveFwiIEB0YXA9XCJhc2tSZW5hbWVcIj5cclxuXHRcdFx0XHQ8dGV4dCBjbGFzcz1cInJlYy1uYW1lXCI+e3sgcmVjTmFtZSB8fCAn5bCa5pyq5byA5aeLJyB9fTwvdGV4dD5cclxuXHRcdFx0XHQ8dGV4dCBjbGFzcz1cInJlYy1tZXRhXCI+e3sgcmVjTiB9fSDkuKrngrkge3sgcmVjU2l6ZVRleHQgfX08L3RleHQ+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgdi1pZj1cInJlY0VyclwiIGNsYXNzPVwicmVjLWVyclwiIEB0YXA9XCJyZXRyeVJlY1wiPlxyXG5cdFx0XHRcdDx0ZXh0IGNsYXNzPVwicmVjLWVyci10XCI+6K6w5b2V5rKh5bu66LW35p2l77yae3sgcmVjRXJyIH1977yI54K56L+Z6YeM6YeN6K+V77yJPC90ZXh0PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdDx2aWV3IGNsYXNzPVwiYnRuLXJvd1wiPlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgQHRhcD1cImFza1JlbmFtZVwiPuaUueWQjTwvdmlldz5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cImJ0blwiIEB0YXA9XCJmaW5pc2hSZWNcIj7nu5PmnZ/mnKzmrKE8L3ZpZXc+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJidG4tcm93XCI+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJidG5cIiBAdGFwPVwiZXhwb3J0Q3VycmVudFwiPuWvvOWHuuacrOaWh+S7tjwvdmlldz5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cImJ0blwiIEB0YXA9XCJvcGVuUmVjb3Jkc1wiPuWFqOmDqOiusOW9lTwvdmlldz5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImJ0bi1yb3dcIj5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cImJ0blwiIEB0YXA9XCJkb0Rpc2Nvbm5lY3RcIj7mlq3lvIDov57mjqU8L3ZpZXc+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJidG5cIiBAdGFwPVwidG9nZ2xlRGlhZ1wiPnt7IGRpYWcgPyAn6K+K5pat5qih5byP77ya5byAJyA6ICfor4rmlq3mqKHlvI/vvJrlhbMnIH19PC92aWV3PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdDx2aWV3IHYtaWY9XCJkaWFnICYmIHJhd0hleFwiIGNsYXNzPVwicmF3LWJveFwiPlxyXG5cdFx0XHRcdDx0ZXh0IGNsYXNzPVwicmF3LXRcIj57eyByYXdIZXggfX08L3RleHQ+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJoaW50XCI+XHJcblx0XHRcdFx06L+e5LiK5bCx6Ieq5Yqo5byA5aeL5YaZ5paH5Lu277yM5q+PIDUg5Liq54K55oiWIDEwIOenkuiQveebmO+8m+aUueWQjeWPquaUueaWh+S7tuWQje+8jOaVsOaNruS4gOihjOS4jeWKqO+8m+S4remAlOaWreW8gOaIluadgOaOiSBBcHDvvIzph43ov57lkI7mjqXnnYDlvoDlkIzkuIDku73ph4zlhpnjgIJcclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8dmlldyB2LWlmPVwicmVjTW9kZVwiIGNsYXNzPVwiaGludFwiPuWtmOWCqO+8mnt7IHJlY01vZGUgfX0gwrcg5LiA5p2h5Lya6K+d5LiA5LiqIENTVjwvdmlldz5cclxuXHRcdDwvdmlldz5cclxuXHJcblx0XHQ8IS0tIOa4hembtiAtLT5cclxuXHRcdDx2aWV3IGNsYXNzPVwiY2FyZFwiPlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImNhcmQtaGRcIj5cclxuXHRcdFx0XHQ8dGV4dCBjbGFzcz1cImNhcmQtdGl0bGVcIj7orr7lpIfmuIXpm7Y8L3RleHQ+XHJcblx0XHRcdFx0PHRleHQgdi1pZj1cImFja1RleHRcIiBjbGFzcz1cImNhcmQtbm90ZVwiPnt7IGFja1RleHQgfX08L3RleHQ+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJidG4tcm93IGJ0bi1yb3ctd3JhcFwiPlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiYnRuIGJ0bi1zbVwiIEB0YXA9XCJkb0NsZWFyKCdlbmVyZ3knKVwiPueUtemHj+a4hembtjwvdmlldz5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cImJ0biBidG4tc21cIiBAdGFwPVwiZG9DbGVhcigndGltZScpXCI+5pe26Ze05riF6Zu2PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiYnRuIGJ0bi1zbVwiIEB0YXA9XCJkb0NsZWFyKCdtb25leScpXCI+6YeR6aKd5riF6Zu2PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiYnRuIGJ0bi1zbSBidG4tZGFuZ2VyXCIgQHRhcD1cImRvQ2xlYXIoJ2FsbCcpXCI+5YWo6YOo5riF6Zu2PC92aWV3PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdDx2aWV3IGNsYXNzPVwiaGludFwiPlxyXG5cdFx0XHRcdOWbm+exu+a4hembtuWRveS7pOW3suWujOaVtOmAhuWQke+8jOWKn+iDveeggeWIhuWIq+aYryAwNCDph5Hpop0gLyAwNSDml7bpl7QgLyAwNiDnlLXph48gLyAwNyDlhajpg6jvvIzlj5Hlh7rlkI7orr7lpIfkvJrlm57kuIDluKfluKbmoKHpqoznmoTlupTnrZTjgIJcclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0PC92aWV3PlxyXG5cclxuXHQ8L2Jsb2NrPlxyXG5cclxuXHQ8dmlldyBjbGFzcz1cImZvb3RcIj5cclxuXHRcdFx0PHRleHQgY2xhc3M9XCJmb290LXRcIiBAdGFwPVwib3BlblJlY29yZHNcIj7orrDlvZUg4oC6PC90ZXh0PlxyXG5cdFx0XHQ8dGV4dCBjbGFzcz1cImZvb3Qtc2VwXCI+wrc8L3RleHQ+XHJcblx0XHRcdDx0ZXh0IGNsYXNzPVwiZm9vdC10XCIgQHRhcD1cImdvU2V0dGluZ3NcIj7ljY/orq7or7TmmI4g4oC6PC90ZXh0PlxyXG5cdFx0PC92aWV3PlxyXG5cclxuPC92aWV3PlxyXG48L3RlbXBsYXRlPlxyXG5cclxuPHNjcmlwdD5cclxuaW1wb3J0IHtcclxuXHRtYWNUb0tleSwgYnVpbGRGcmFtZSwgcmVhZFBheWxvYWQsIGNsZWFyUGF5bG9hZCxcclxuXHRwYXJzZVN0cmVhbSwgZGVjb2RlRGF0YSwgZGVjb2RlQWNrXHJcbn0gZnJvbSAnLi4vLi4vY29tbW9uL3Byb3RvY29sLmpzJ1xyXG5pbXBvcnQgKiBhcyBCbGUgZnJvbSAnLi4vLi4vY29tbW9uL2JsZS5qcydcclxuaW1wb3J0ICogYXMgUmVjb3JkZXIgZnJvbSAnLi4vLi4vY29tbW9uL3JlY29yZGVyLmpzJ1xyXG5pbXBvcnQgKiBhcyBGaWxlcyBmcm9tICcuLi8uLi9jb21tb24vZmlsZXMuanMnXHJcbmltcG9ydCB7IGhobW1zcywgZW5lcmd5UGFydHMsIGVuZXJneVRleHQgYXMgZm10RW5lcmd5IH0gZnJvbSAnLi4vLi4vY29tbW9uL2ZtdC5qcydcclxuXHJcbi8qKlxyXG4gKiDlhoXlrZjph4zkv53nlZnnmoTph4fmoLfngrnmlbDkuIrpmZDjgILmr4/kuKrngrkge3QscCxhfSDnuqYgODAg5a2X6IqC77yMNjAwMCDngrnnuqYgMC41IE1C44CCXHJcbiAqIOi2hei/h+WQjuaKiuOAjOi+g+iAgeeahOmCo+S4gOWNiuOAjeavj+S4pOeCueWQiOaIkOS4gOeCue+8muWGheWtmOS4jeS8mua2qO+8jOS9huiDveiusOW9leeahOaXtumXtOS4gOebtOWcqOW7tumVv1xyXG4gKiDvvIgxIOenkumHh+agt+aXtu+8jOWJjSAxMDAg5YiG6ZKf5L+d5oyBIDEg56eS57K+5bqm77yM5LmL5ZCO6YCQ57qn5Y+Y5oiQIDIg56eS44CBNCDnp5LigKbvvInjgIJcclxuICog57Sv6K6h55S16YePIGNhbGNLd2gg5piv6L656YeH6L655Yqg55qE77yM5oq956iA5LiN5b2x5ZON5a6D44CCXHJcbiAqL1xyXG5jb25zdCBNQVhfS0VFUCA9IDYwMDBcclxuY29uc3QgQ0FSQk9OX0ZBQ1RPUiA9IDAuNzg1XHJcblxyXG4vKiog57uZ5paH5Lu25pON5L2c5aWX5Liq5LiK6ZmQ77yM6Ziy5q2iIHBsdXMuaW8g5Zue6LCD5LiN5p2l5pe25oqK5pW05p2h6YeH5qC36ZO+5ouW5q27ICovXHJcbmZ1bmN0aW9uIHdpdGhUaW1lb3V0KHAsIG1zKSB7XHJcblx0cmV0dXJuIFByb21pc2UucmFjZShbXHJcblx0XHRwLFxyXG5cdFx0bmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xyXG5cdFx0XHRzZXRUaW1lb3V0KCgpID0+IHJlamVjdChuZXcgRXJyb3IoJ+aWh+S7tuaTjeS9nOi2heaXticpKSwgbXMpXHJcblx0XHR9KVxyXG5cdF0pXHJcbn1cclxuXHJcbmZ1bmN0aW9uIGVyck1zZyhlKSB7XHJcblx0aWYgKCFlKSByZXR1cm4gJ+acquefpemUmeivrydcclxuXHRpZiAodHlwZW9mIGUgPT09ICdzdHJpbmcnKSByZXR1cm4gZVxyXG5cdHJldHVybiBlLm1lc3NhZ2UgfHwgZS5lcnJNc2cgfHwgZS5jb2RlIHx8ICfmnKrnn6XplJnor68nXHJcbn1cclxuXHJcbmZ1bmN0aW9uIGxvd2VyQm91bmQoYXJyLCB0KSB7XHJcblx0bGV0IGxvID0gMFxyXG5cdGxldCBoaSA9IGFyci5sZW5ndGhcclxuXHR3aGlsZSAobG8gPCBoaSkge1xyXG5cdFx0Y29uc3QgbWlkID0gKGxvICsgaGkpID4+IDFcclxuXHRcdGlmIChhcnJbbWlkXS50IDwgdCkgbG8gPSBtaWQgKyAxXHJcblx0XHRlbHNlIGhpID0gbWlkXHJcblx0fVxyXG5cdHJldHVybiBsb1xyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCB7XHJcblx0ZGF0YSgpIHtcclxuXHRcdHJldHVybiB7XHJcblx0XHRcdGNvbm5lY3RlZDogZmFsc2UsXHJcblx0XHRcdGNvbm5lY3Rpbmc6IGZhbHNlLFxyXG5cdFx0XHRzY2FubmluZzogZmFsc2UsXHJcblx0XHRcdHN0YXRlVGV4dDogJ+acqui/nuaOpScsXHJcblx0XHRcdGRldmljZXM6IFtdLFxyXG5cdFx0XHRkZXZpY2VJZDogJycsXHJcblx0XHRcdGtleTogMHg2NyxcclxuXHJcblx0XHRcdHBvd2VyOiAwLFxyXG5cdFx0XHR2b2x0OiAwLFxyXG5cdFx0XHRhbXA6IDAsXHJcblx0XHRcdHBmRGV2OiAwLFxyXG5cdFx0XHRwZkxvY2FsOiAwLFxyXG5cdFx0XHRhbGFybVc6IDAsXHJcblx0XHRcdHByaWNlOiAwLFxyXG5cdFx0XHRkZXZLd2g6IDAsXHJcblx0XHRcdGRldk1pbjogMCxcclxuXHRcdFx0ZGV2TW9uZXk6IDAsXHJcblx0XHRcdGNoa09rOiBmYWxzZSxcclxuXHJcblx0XHRcdHNhbXBsZXM6IFtdLFxyXG5cdFx0XHRtYXhLZWVwOiBNQVhfS0VFUCxcclxuXHRcdFx0Y2FsY0t3aDogMCxcclxuXHRcdFx0bGFzdFQ6IDAsXHJcblx0XHRcdGxhc3RQOiAwLFxyXG5cclxuXHRcdFx0c3RhcnRUczogMCxcclxuXHRcdFx0ZGV2U3RhcnQ6IDAsXHJcblx0XHRcdGFza2VkRXhpdDogZmFsc2UsXHJcblxyXG5cdFx0XHQvLyDorrDlvZXvvIjmlofku7blnovvvIlcclxuXHRcdFx0cmVjTmFtZTogJycsXHJcblx0XHRcdHJlY046IDAsXHJcblx0XHRcdHJlY0J5dGVzOiAwLFxyXG5cdFx0XHRyZWNTdGF0ZTogJ2lkbGUnLFxyXG5cdFx0XHRyZWNFcnI6ICcnLFxyXG5cdFx0XHRyZWNNb2RlOiAnJyxcclxuXHRcdFx0ZGlhZzogZmFsc2UsXHJcblx0XHRcdHJhd0hleDogJycsXHJcblxyXG5cdFx0XHRzcGFuOiAxMjAsXHJcblx0XHRcdHNwYW5PcHRzOiBbXHJcblx0XHRcdFx0eyB2OiA2MCwgdDogJzHliIYnIH0sXHJcblx0XHRcdFx0eyB2OiAxMjAsIHQ6ICcy5YiGJyB9LFxyXG5cdFx0XHRcdHsgdjogMzAwLCB0OiAnNeWIhicgfSxcclxuXHRcdFx0XHR7IHY6IDYwMCwgdDogJzEw5YiGJyB9LFxyXG5cdFx0XHRcdHsgdjogMTgwMCwgdDogJzMw5YiGJyB9LFxyXG5cdFx0XHRcdHsgdjogMzYwMCwgdDogJzHml7YnIH0sXHJcblx0XHRcdFx0eyB2OiAwLCB0OiAn5YWo6YOoJyB9XHJcblx0XHRcdF0sXHJcblx0XHRcdGZvbGxvdzogdHJ1ZSxcclxuXHRcdFx0ZWRnZVRzOiAwLFxyXG5cdFx0XHRkcmFnZ2luZzogZmFsc2UsXHJcblx0XHRcdGRyYWdYOiAwLFxyXG5cdFx0XHRkcmFnRWRnZTogMCxcclxuXHJcblx0XHRcdGludGVydmFsOiAxLFxyXG5cdFx0XHRpbnRlcnZhbE9wdHM6IFswLjUsIDEsIDIsIDMsIDUsIDEwLCAzMCwgNjBdLFxyXG5cdFx0XHRydW5uaW5nOiBmYWxzZSxcclxuXHRcdFx0a2VlcE9uOiBmYWxzZSxcclxuXHJcblx0XHRcdHNlcmllczogJ3Bvd2VyJyxcclxuXHRcdFx0Y2hhcnRXOiAzMjAsXHJcblx0XHRcdGNoYXJ0SDogMjEwLFxyXG5cclxuXHRcdFx0b2tDb3VudDogMCxcclxuXHRcdFx0ZmFpbENvdW50OiAwLFxyXG5cdFx0XHRhY2tUZXh0OiAnJyxcclxuXHJcblx0XHRcdGJ1ZjogW10sXHJcblx0XHRcdHdhaXQ6IG51bGwsXHJcblx0XHRcdHRpbWVyOiBudWxsLFxyXG5cdFx0XHRidXN5OiBmYWxzZVxyXG5cdFx0fVxyXG5cdH0sXHJcblxyXG5cdGNvbXB1dGVkOiB7XHJcblx0XHRmaXJzdFRzKCkge1xyXG5cdFx0XHRjb25zdCBzID0gdGhpcy5zYW1wbGVzXHJcblx0XHRcdHJldHVybiBzLmxlbmd0aCA/IHNbMF0udCA6IDBcclxuXHRcdH0sXHJcblx0XHRsYXN0VHMoKSB7XHJcblx0XHRcdGNvbnN0IHMgPSB0aGlzLnNhbXBsZXNcclxuXHRcdFx0cmV0dXJuIHMubGVuZ3RoID8gc1tzLmxlbmd0aCAtIDFdLnQgOiAwXHJcblx0XHR9LFxyXG5cdFx0c3Bhbk1zKCkge1xyXG5cdFx0XHRyZXR1cm4gdGhpcy5zcGFuICogMTAwMFxyXG5cdFx0fSxcclxuXHRcdC8qKiDmm7Lnur/lj7PovrnnlYzvvIjml7bpl7TmiLPvvInjgIJmb2xsb3c9dHJ1ZSDml7blp4vnu4jotLTnnYDmnIDmlrDkuIDngrkgKi9cclxuXHRcdHdpbmRvd0VuZCgpIHtcclxuXHRcdFx0Y29uc3QgbGFzdCA9IHRoaXMubGFzdFRzXHJcblx0XHRcdGlmICghbGFzdCkgcmV0dXJuIDBcclxuXHRcdFx0aWYgKHRoaXMuZm9sbG93IHx8IHRoaXMuc3BhbiA9PT0gMCkgcmV0dXJuIGxhc3RcclxuXHRcdFx0bGV0IGUgPSB0aGlzLmVkZ2VUcyB8fCBsYXN0XHJcblx0XHRcdGlmIChlID4gbGFzdCkgZSA9IGxhc3RcclxuXHRcdFx0Y29uc3QgbWluID0gdGhpcy5maXJzdFRzICsgdGhpcy5zcGFuTXNcclxuXHRcdFx0aWYgKGUgPCBtaW4pIGUgPSBtaW5cclxuXHRcdFx0cmV0dXJuIGVcclxuXHRcdH0sXHJcblx0XHQvKiog5puy57q/5bem6L6555WMICovXHJcblx0XHR3aW5kb3dTdGFydCgpIHtcclxuXHRcdFx0aWYgKHRoaXMuc3BhbiA9PT0gMCkgcmV0dXJuIHRoaXMuZmlyc3RUc1xyXG5cdFx0XHRpZiAodGhpcy5sYXN0VHMgLSB0aGlzLmZpcnN0VHMgPD0gdGhpcy5zcGFuTXMpIHJldHVybiB0aGlzLmZpcnN0VHNcclxuXHRcdFx0cmV0dXJuIHRoaXMud2luZG93RW5kIC0gdGhpcy5zcGFuTXNcclxuXHRcdH0sXHJcblx0XHR2aWV3UG9pbnRzKCkge1xyXG5cdFx0XHRjb25zdCBzID0gdGhpcy5zYW1wbGVzXHJcblx0XHRcdGlmICghcy5sZW5ndGgpIHJldHVybiBbXVxyXG5cdFx0XHRjb25zdCBhID0gdGhpcy53aW5kb3dTdGFydFxyXG5cdFx0XHRjb25zdCBiID0gdGhpcy53aW5kb3dFbmRcclxuXHRcdFx0Y29uc3Qgb3V0ID0gW11cclxuXHRcdFx0Zm9yIChsZXQgaSA9IGxvd2VyQm91bmQocywgYSk7IGkgPCBzLmxlbmd0aDsgaSsrKSB7XHJcblx0XHRcdFx0aWYgKHNbaV0udCA+IGIpIGJyZWFrXHJcblx0XHRcdFx0b3V0LnB1c2goc1tpXSlcclxuXHRcdFx0fVxyXG5cdFx0XHRyZXR1cm4gb3V0XHJcblx0XHR9LFxyXG5cdFx0cGVhaygpIHtcclxuXHRcdFx0bGV0IG0gPSAwXHJcblx0XHRcdHRoaXMudmlld1BvaW50cy5mb3JFYWNoKChzKSA9PiB7XHJcblx0XHRcdFx0Y29uc3QgdiA9IHRoaXMuc2VyaWVzID09PSAncG93ZXInID8gcy5wIDogcy5hXHJcblx0XHRcdFx0aWYgKHYgPiBtKSBtID0gdlxyXG5cdFx0XHR9KVxyXG5cdFx0XHRyZXR1cm4gbVxyXG5cdFx0fSxcclxuXHRcdHdpbmRvd0xhYmVsKCkge1xyXG5cdFx0XHRpZiAoIXRoaXMuc2FtcGxlcy5sZW5ndGgpIHJldHVybiAn562J5b6F5pWw5o2uJ1xyXG5cdFx0XHRjb25zdCB1bml0ID0gdGhpcy5zZXJpZXMgPT09ICdwb3dlcicgPyAnIFcnIDogJyBBJ1xyXG5cdFx0XHRyZXR1cm4gaGhtbXNzKHRoaXMud2luZG93U3RhcnQpICsgJyDihpIgJyArIGhobW1zcyh0aGlzLndpbmRvd0VuZCkgK1xyXG5cdFx0XHRcdCcgwrcg5bOw5YC8ICcgKyB0aGlzLmZtdCh0aGlzLnBlYWssIDEpICsgdW5pdFxyXG5cdFx0fSxcclxuXHRcdGRldkVuZXJneSgpIHtcclxuXHRcdFx0cmV0dXJuIGVuZXJneVBhcnRzKHRoaXMuZGV2RGVsdGFLd2gpXHJcblx0XHR9LFxyXG5cdFx0LyoqIOiuvuWkh+ihqOaYr+e7iOi6q+e0r+iuoeWAvO+8jOiDveavlOeahOWPquacieOAjOacrOasoeW8gOWni+WIsOeOsOWcqOa2qOS6huWkmuWwkeOAjSAqL1xyXG5cdFx0ZGV2RGVsdGFLd2goKSB7XHJcblx0XHRcdGlmICghdGhpcy5kZXZLd2gpIHJldHVybiAwXHJcblx0XHRcdHJldHVybiB0aGlzLmRldkt3aCAtIHRoaXMuZGV2U3RhcnRcclxuXHRcdH0sXHJcblx0XHRjYWxjRW5lcmd5KCkge1xyXG5cdFx0XHRyZXR1cm4gZW5lcmd5UGFydHModGhpcy5jYWxjS3doKVxyXG5cdFx0fSxcclxuXHRcdGRpZmZBYnMoKSB7XHJcblx0XHRcdGNvbnN0IGQgPSB0aGlzLmRldkRlbHRhS3doXHJcblx0XHRcdGlmICghZCkgcmV0dXJuIDBcclxuXHRcdFx0cmV0dXJuIE1hdGguYWJzKHRoaXMuY2FsY0t3aCAtIGQpIC8gZCAqIDEwMFxyXG5cdFx0fSxcclxuXHRcdGRpZmZQY3QoKSB7XHJcblx0XHRcdGNvbnN0IGQgPSB0aGlzLmRldkRlbHRhS3doXHJcblx0XHRcdGlmICghZCkgcmV0dXJuIDBcclxuXHRcdFx0cmV0dXJuICh0aGlzLmNhbGNLd2ggLSBkKSAvIGQgKiAxMDBcclxuXHRcdH0sXHJcblx0XHRkdXJUZXh0KCkge1xyXG5cdFx0XHRjb25zdCBkID0gTWF0aC5mbG9vcih0aGlzLmRldk1pbiAvIDE0NDApXHJcblx0XHRcdGNvbnN0IGggPSBNYXRoLmZsb29yKCh0aGlzLmRldk1pbiAlIDE0NDApIC8gNjApXHJcblx0XHRcdGNvbnN0IG0gPSB0aGlzLmRldk1pbiAlIDYwXHJcblx0XHRcdHJldHVybiAoZCA+IDAgPyBkICsgJ+WkqSAnIDogJycpICsgaCArICfml7YnICsgbSArICfliIYnXHJcblx0XHR9LFxyXG5cdFx0cmVjU3RhdGVUZXh0KCkge1xyXG5cdFx0XHRpZiAodGhpcy5yZWNTdGF0ZSA9PT0gJ29wZW4nKSByZXR1cm4gJ+iusOW9leS4rSdcclxuXHRcdFx0aWYgKHRoaXMucmVjU3RhdGUgPT09ICdjbG9zZWQnKSByZXR1cm4gJ+W3sue7k+adnydcclxuXHRcdFx0cmV0dXJuICfmnKrlvIDlp4snXHJcblx0XHR9LFxyXG5cdFx0cmVjU2l6ZVRleHQoKSB7XHJcblx0XHRcdGNvbnN0IGIgPSB0aGlzLnJlY0J5dGVzXHJcblx0XHRcdGlmICghYikgcmV0dXJuICcnXHJcblx0XHRcdGlmIChiIDwgMTAyNCkgcmV0dXJuICfCtyAnICsgYiArICcgQidcclxuXHRcdFx0aWYgKGIgPCAxMDI0ICogMTAyNCkgcmV0dXJuICfCtyAnICsgKGIgLyAxMDI0KS50b0ZpeGVkKDEpICsgJyBLQidcclxuXHRcdFx0cmV0dXJuICfCtyAnICsgKGIgLyAxMDQ4NTc2KS50b0ZpeGVkKDIpICsgJyBNQidcclxuXHRcdH1cclxuXHR9LFxyXG5cclxuXHRvbkxvYWQoKSB7XHJcblx0XHRjb25zdCBpbmZvID0gdW5pLmdldFN5c3RlbUluZm9TeW5jKClcclxuXHRcdHRoaXMuY2hhcnRXID0gTWF0aC5tYXgoMjQwLCBpbmZvLndpbmRvd1dpZHRoIC0gNDgpXHJcblx0XHR0aGlzLmNoYXJ0SCA9IDIxMFxyXG5cdFx0dGhpcy5fb25BcHBIaWRlID0gKCkgPT4gdGhpcy5mbHVzaFJlYygpXHJcblx0XHR1bmkuJG9uKCdhcHAtaGlkZScsIHRoaXMuX29uQXBwSGlkZSlcclxuXHRcdC8vIOiuvuWkh+S4u+WKqOaOiee6v+aXtueri+WIu+WBnOmHh++8jOWQpuWImeS8muS4gOebtOW+gCBDU1Yg6YeM5YaZ5aSx6LSl6KGMXHJcblx0XHR0aGlzLl9vbkxpbmsgPSAocmVzKSA9PiB0aGlzLm9uTGlua0NoYW5nZShyZXMpXHJcblx0XHRpZiAodW5pLm9uQkxFQ29ubmVjdGlvblN0YXRlQ2hhbmdlKSB1bmkub25CTEVDb25uZWN0aW9uU3RhdGVDaGFuZ2UodGhpcy5fb25MaW5rKVxyXG5cdFx0dGhpcy5pbml0UmVjb3JkZXIoKVxyXG5cdFx0c2V0VGltZW91dCgoKSA9PiB0aGlzLmRyYXdDaGFydCgpLCAzMDApXHJcblx0fSxcclxuXHJcblx0b25TaG93KCkge1xyXG5cdFx0dW5pLnNldE5hdmlnYXRpb25CYXJUaXRsZSh7IHRpdGxlOiAn55S1556zIHwg546L5p2w5Ye65ZOB77yM5b+F5bGe57K+5ZOBJyB9KVxyXG5cdFx0aWYgKHRoaXMuX3Nlc3MpIHRoaXMucmVmcmVzaFJlY1N0YXQoKVxyXG5cdH0sXHJcblxyXG5cdC8qKiDmlbDmja7mmK/ovrnph4fovrnokL3nm5jnmoTvvIzov5Tlm57plK7nm7TmjqXpgIDvvIzkuI3lho3mi6bkurogKi9cclxuXHRvbkJhY2tQcmVzcygpIHtcclxuXHRcdHRoaXMuZmx1c2hSZWMoKVxyXG5cdFx0cmV0dXJuIGZhbHNlXHJcblx0fSxcclxuXHJcblx0b25VbmxvYWQoKSB7XHJcblx0XHRpZiAodGhpcy5fb25BcHBIaWRlKSB1bmkuJG9mZignYXBwLWhpZGUnLCB0aGlzLl9vbkFwcEhpZGUpXHJcblx0XHRpZiAodGhpcy5fb25MaW5rICYmIHVuaS5vZmZCTEVDb25uZWN0aW9uU3RhdGVDaGFuZ2UpIHVuaS5vZmZCTEVDb25uZWN0aW9uU3RhdGVDaGFuZ2UodGhpcy5fb25MaW5rKVxyXG5cdFx0dGhpcy5zdG9wTG9vcCgpXHJcblx0XHR0aGlzLmZsdXNoUmVjKClcclxuXHRcdEJsZS5kaXNjb25uZWN0KClcclxuXHRcdGlmICh0aGlzLmtlZXBPbikgdW5pLnNldEtlZXBTY3JlZW5Pbih7IGtlZXBTY3JlZW5PbjogZmFsc2UgfSlcclxuXHR9LFxyXG5cclxuXHQvKiog6L+e5o6l54q25oCB5Y+Y5YyW77ya5o6J57q/5bCx5YGc6YeH44CB6K6w5LiA56yU5LqL5Lu277yM6K6w5b2V5paH5Lu25L+d5oyBIG9wZW7vvIzph43ov57mjqXnnYDlvoDlkI7lhpkgKi9cclxuXHRvbkxpbmtDaGFuZ2UocmVzKSB7XHJcblx0XHRpZiAoIXRoaXMuZGV2aWNlSWQgfHwgIXJlcykgcmV0dXJuXHJcblx0XHRpZiAoU3RyaW5nKHJlcy5kZXZpY2VJZCB8fCAnJykudG9VcHBlckNhc2UoKSAhPT0gU3RyaW5nKHRoaXMuZGV2aWNlSWQpLnRvVXBwZXJDYXNlKCkpIHJldHVyblxyXG5cdFx0aWYgKHJlcy5jb25uZWN0ZWQpIHJldHVyblxyXG5cdFx0aWYgKHRoaXMuX21hbnVhbCkgcmV0dXJuXHJcblx0XHRpZiAoIXRoaXMuY29ubmVjdGVkKSByZXR1cm5cclxuXHRcdHRoaXMuc3RvcExvb3AoKVxyXG5cdFx0dGhpcy5jb25uZWN0ZWQgPSBmYWxzZVxyXG5cdFx0dGhpcy5jb25uZWN0aW5nID0gZmFsc2VcclxuXHRcdHRoaXMuc3RhdGVUZXh0ID0gJ+W3suaWreW8gCdcclxuXHRcdGlmICh0aGlzLl9zZXNzKSB7XHJcblx0XHRcdHRoaXMuX3Nlc3MuZXZlbnQoJ2xpbmtfbG9zdCcsICforr7lpIfkuLvliqjmlq3lvIAnKVxyXG5cdFx0XHR0aGlzLl9zZXNzLmZsdXNoKClcclxuXHRcdFx0dGhpcy5yZWZyZXNoUmVjU3RhdCgpXHJcblx0XHR9XHJcblx0XHR0aGlzLnRvYXN0KCforr7lpIflt7Lmlq3lvIDvvIzorrDlvZXmlofku7bkv53nlZnvvIzph43ov57lkI7mjqXnnYDlhpknKVxyXG5cdH0sXHJcblxyXG5cdG1ldGhvZHM6IHtcclxuXHRcdGZtdCh2LCBuKSB7XHJcblx0XHRcdGNvbnN0IHggPSBOdW1iZXIodilcclxuXHRcdFx0aWYgKCFpc0Zpbml0ZSh4KSkgcmV0dXJuICctLSdcclxuXHRcdFx0cmV0dXJuIHgudG9GaXhlZChuKVxyXG5cdFx0fSxcclxuXHJcblx0XHRlbmVyZ3lUZXh0KGt3aCkge1xyXG5cdFx0XHRyZXR1cm4gZm10RW5lcmd5KGt3aClcclxuXHRcdH0sXHJcblxyXG5cdFx0b25TdGF0ZVRhcCgpIHtcclxuXHRcdFx0aWYgKHRoaXMuY29ubmVjdGVkKSB0aGlzLmRvRGlzY29ubmVjdCgpXHJcblx0XHR9LFxyXG5cclxuXHRcdGFzeW5jIGRvU2NhbigpIHtcclxuXHRcdFx0dGhpcy5kZXZpY2VzID0gW11cclxuXHRcdFx0dGhpcy5zY2FubmluZyA9IHRydWVcclxuXHRcdFx0dHJ5IHtcclxuXHRcdFx0XHRhd2FpdCBCbGUuaW5pdEFkYXB0ZXIoKVxyXG5cdFx0XHRcdGF3YWl0IEJsZS5zdGFydFNjYW4oKGQpID0+IHtcclxuXHRcdFx0XHRcdGlmICghdGhpcy5kZXZpY2VzLnNvbWUoKHgpID0+IHguZGV2aWNlSWQgPT09IGQuZGV2aWNlSWQpKSB7XHJcblx0XHRcdFx0XHRcdHRoaXMuZGV2aWNlcyA9IHRoaXMuZGV2aWNlcy5jb25jYXQoW3tcclxuXHRcdFx0XHRcdFx0XHRkZXZpY2VJZDogZC5kZXZpY2VJZCxcclxuXHRcdFx0XHRcdFx0XHRuYW1lOiBkLm5hbWUgfHwgZC5sb2NhbE5hbWUgfHwgJycsXHJcblx0XHRcdFx0XHRcdFx0UlNTSTogZC5SU1NJXHJcblx0XHRcdFx0XHRcdH1dKVxyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdH0pXHJcblx0XHRcdH0gY2F0Y2ggKGUpIHtcclxuXHRcdFx0XHR0aGlzLnNjYW5uaW5nID0gZmFsc2VcclxuXHRcdFx0XHR0aGlzLnRvYXN0KGUubWVzc2FnZSB8fCAn5omr5o+P5aSx6LSlJylcclxuXHRcdFx0fVxyXG5cdFx0fSxcclxuXHJcblx0XHRhc3luYyBkb1N0b3BTY2FuKCkge1xyXG5cdFx0XHR0aGlzLnNjYW5uaW5nID0gZmFsc2VcclxuXHRcdFx0YXdhaXQgQmxlLnN0b3BTY2FuKClcclxuXHRcdH0sXHJcblxyXG5cdFx0YXN5bmMgZG9Db25uZWN0KGQpIHtcclxuXHRcdFx0aWYgKHRoaXMuY29ubmVjdGluZykgcmV0dXJuXHJcblx0XHRcdHRoaXMuY29ubmVjdGluZyA9IHRydWVcclxuXHRcdFx0dGhpcy5zdGF0ZVRleHQgPSAn6L+e5o6l5Lit4oCmJ1xyXG5cdFx0XHR0cnkge1xyXG5cdFx0XHRcdGF3YWl0IEJsZS5pbml0QWRhcHRlcigpXHJcblx0XHRcdFx0dGhpcy5rZXkgPSBtYWNUb0tleShkLmRldmljZUlkKVxyXG5cdFx0XHRcdGF3YWl0IEJsZS5jb25uZWN0KGQuZGV2aWNlSWQsIChieXRlcykgPT4gdGhpcy5vbkJ5dGVzKGJ5dGVzKSlcclxuXHRcdFx0XHR0aGlzLmRldmljZUlkID0gZC5kZXZpY2VJZFxyXG5cdFx0XHRcdHRoaXMuY29ubmVjdGVkID0gdHJ1ZVxyXG5cdFx0XHRcdHRoaXMuc2Nhbm5pbmcgPSBmYWxzZVxyXG5cdFx0XHRcdHRoaXMuc3RhdGVUZXh0ID0gJ+W3sui/nuaOpSdcclxuXHRcdFx0XHR0aGlzLmJ1ZiA9IFtdXHJcblx0XHRcdFx0dGhpcy5yZXNldFNlc3Npb24oKVxyXG5cdFx0XHRcdHRoaXMuX3JlY1RyaWVzID0gMFxyXG5cdFx0XHRcdHRoaXMuX3BlbmRpbmcgPSBudWxsXHJcblx0XHRcdFx0dGhpcy5lbnN1cmVSZWMoKVxyXG5cdFx0XHRcdGF3YWl0IHRoaXMucmVhZE9uY2UoKVxyXG5cdFx0XHRcdHRoaXMudG9nZ2xlUnVuKHRydWUpXHJcblx0XHRcdH0gY2F0Y2ggKGUpIHtcclxuXHRcdFx0XHR0aGlzLnN0YXRlVGV4dCA9ICfmnKrov57mjqUnXHJcblx0XHRcdFx0dGhpcy50b2FzdChlLm1lc3NhZ2UgfHwgJ+i/nuaOpeWksei0pScpXHJcblx0XHRcdH0gZmluYWxseSB7XHJcblx0XHRcdFx0dGhpcy5jb25uZWN0aW5nID0gZmFsc2VcclxuXHRcdFx0fVxyXG5cdFx0fSxcclxuXHJcblx0XHRhc3luYyBkb0Rpc2Nvbm5lY3QoKSB7XHJcblx0XHRcdHRoaXMuc3RvcExvb3AoKVxyXG5cdFx0XHR0aGlzLl9tYW51YWwgPSB0cnVlXHJcblx0XHRcdGF3YWl0IEJsZS5kaXNjb25uZWN0KClcclxuXHRcdFx0QmxlLmNsb3NlQWRhcHRlcigpXHJcblx0XHRcdHRoaXMuY29ubmVjdGVkID0gZmFsc2VcclxuXHRcdFx0dGhpcy5zdGF0ZVRleHQgPSAn5pyq6L+e5o6lJ1xyXG5cdFx0XHR0aGlzLmRldmljZXMgPSBbXVxyXG5cdFx0XHRpZiAodGhpcy5fc2Vzcykge1xyXG5cdFx0XHRcdGF3YWl0IHRoaXMuX3Nlc3MuZXZlbnQoJ2Rpc2Nvbm5lY3QnLCAn5omL5Yqo5pat5byAJylcclxuXHRcdFx0XHRhd2FpdCB0aGlzLl9zZXNzLmZsdXNoKClcclxuXHRcdFx0XHRhd2FpdCB0aGlzLnJlZnJlc2hSZWNTdGF0KClcclxuXHRcdFx0fVxyXG5cdFx0XHRzZXRUaW1lb3V0KCgpID0+IHsgdGhpcy5fbWFudWFsID0gZmFsc2UgfSwgODAwKVxyXG5cdFx0fSxcclxuXHJcblx0XHR0b2FzdChtc2cpIHtcclxuXHRcdFx0dW5pLnNob3dUb2FzdCh7IHRpdGxlOiBTdHJpbmcobXNnKS5zbGljZSgwLCA0MCksIGljb246ICdub25lJywgZHVyYXRpb246IDIyMDAgfSlcclxuXHRcdH0sXHJcblxyXG5cdFx0Ly8gLS0tLS0tLS0tLSDmlLblj5EgLS0tLS0tLS0tLVxyXG5cdFx0b25CeXRlcyhieXRlcykge1xyXG5cdFx0XHR0aGlzLmJ1ZiA9IHRoaXMuYnVmLmNvbmNhdChieXRlcylcclxuXHRcdFx0aWYgKHRoaXMuYnVmLmxlbmd0aCA+IDEwMjQpIHRoaXMuYnVmID0gdGhpcy5idWYuc2xpY2UoLTI1NilcclxuXHRcdFx0Y29uc3QgciA9IHBhcnNlU3RyZWFtKHRoaXMuYnVmLCB0aGlzLmtleSlcclxuXHRcdFx0dGhpcy5idWYgPSBBcnJheS5mcm9tKHIucmVzdClcclxuXHRcdFx0aWYgKCFyLmZyYW1lcy5sZW5ndGggJiYgdGhpcy5idWYubGVuZ3RoID4gNjApIHRoaXMuYnVmID0gdGhpcy5idWYuc2xpY2UoLTgpXHJcblx0XHRcdHIuZnJhbWVzLmZvckVhY2goKGYpID0+IHRoaXMub25GcmFtZShmKSlcclxuXHRcdH0sXHJcblxyXG5cdFx0b25GcmFtZShmKSB7XHJcblx0XHRcdGNvbnN0IHcgPSB0aGlzLndhaXRcclxuXHRcdFx0aWYgKHcgJiYgZi5sZW4gPT09IHcuZXhwZWN0KSB7XHJcblx0XHRcdFx0dGhpcy53YWl0ID0gbnVsbFxyXG5cdFx0XHRcdGlmICh3LnRpbWVyKSBjbGVhclRpbWVvdXQody50aW1lcilcclxuXHRcdFx0XHR3LnJlc29sdmUoZi5wYXlsb2FkKVxyXG5cdFx0XHR9XHJcblx0XHR9LFxyXG5cclxuXHRcdHJlcXVlc3QocGF5bG9hZCwgZXhwZWN0LCB0aW1lb3V0KSB7XHJcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xyXG5cdFx0XHRcdGNvbnN0IHRva2VuID0ge31cclxuXHRcdFx0XHRjb25zdCBieXRlcyA9IGJ1aWxkRnJhbWUocGF5bG9hZCwgdGhpcy5rZXkpXHJcblx0XHRcdFx0aWYgKHRoaXMud2FpdCAmJiB0aGlzLndhaXQudGltZXIpIGNsZWFyVGltZW91dCh0aGlzLndhaXQudGltZXIpXHJcblx0XHRcdFx0dGhpcy53YWl0ID0ge1xyXG5cdFx0XHRcdFx0ZXhwZWN0LFxyXG5cdFx0XHRcdFx0cmVzb2x2ZSxcclxuXHRcdFx0XHRcdHRva2VuLFxyXG5cdFx0XHRcdFx0dGltZXI6IHNldFRpbWVvdXQoKCkgPT4ge1xyXG5cdFx0XHRcdFx0XHRpZiAodGhpcy53YWl0ICYmIHRoaXMud2FpdC50b2tlbiA9PT0gdG9rZW4pIHtcclxuXHRcdFx0XHRcdFx0XHR0aGlzLndhaXQgPSBudWxsXHJcblx0XHRcdFx0XHRcdFx0cmVzb2x2ZShudWxsKVxyXG5cdFx0XHRcdFx0XHR9XHJcblx0XHRcdFx0XHR9LCB0aW1lb3V0KVxyXG5cdFx0XHRcdH1cclxuXHRcdFx0XHRCbGUud3JpdGUoQXJyYXkuZnJvbShieXRlcykpLmNhdGNoKCgpID0+IHtcclxuXHRcdFx0XHRcdGlmICh0aGlzLndhaXQgJiYgdGhpcy53YWl0LnRva2VuID09PSB0b2tlbikge1xyXG5cdFx0XHRcdFx0XHR0aGlzLndhaXQgPSBudWxsXHJcblx0XHRcdFx0XHRcdHJlc29sdmUobnVsbClcclxuXHRcdFx0XHRcdH1cclxuXHRcdFx0XHR9KVxyXG5cdFx0XHR9KVxyXG5cdFx0fSxcclxuXHJcblx0XHRhc3luYyByZWFkT25jZSgpIHtcclxuXHRcdFx0aWYgKHRoaXMuYnVzeSkgcmV0dXJuIGZhbHNlXHJcblx0XHRcdHRoaXMuYnVzeSA9IHRydWVcclxuXHRcdFx0dHJ5IHtcclxuXHRcdFx0XHRjb25zdCBwYXlsb2FkID0gYXdhaXQgdGhpcy5yZXF1ZXN0KHJlYWRQYXlsb2FkKCksIDMyLCAxNjAwKVxyXG5cdFx0XHRcdGNvbnN0IGQgPSBkZWNvZGVEYXRhKHBheWxvYWQpXHJcblx0XHRcdFx0aWYgKCFkKSB7XHJcblx0XHRcdFx0XHR0aGlzLmZhaWxDb3VudCArPSAxXHJcblx0XHRcdFx0XHQvLyDlpLHotKXluKfkuZ/nlZnkuIDooYwgb2s9MO+8jOabsue6v+aWreWcqOWTquS4gOauteS6i+WQjuiDveeci+WHuuadpVxyXG5cdFx0XHRcdFx0dGhpcy5yZWNQdXNoKHtcclxuXHRcdFx0XHRcdFx0dHM6IERhdGUubm93KCksIG9rOiBmYWxzZSwgcG93ZXI6IHRoaXMubGFzdFAsXHJcblx0XHRcdFx0XHRcdHZvbHQ6IHRoaXMudm9sdCwgYW1wOiB0aGlzLmFtcCwgcGZEZXY6IHRoaXMucGZEZXYsIHBmQ2FsYzogdGhpcy5wZkxvY2FsLFxyXG5cdFx0XHRcdFx0XHRkZXZLd2g6IHRoaXMuZGV2S3doLCBkZXZNaW46IHRoaXMuZGV2TWluLFxyXG5cdFx0XHRcdFx0XHRtb25leUNhbGM6IG51bGwsIG1vbmV5UmF3OiB0aGlzLmRldk1vbmV5LCByYXc6IG51bGxcclxuXHRcdFx0XHRcdH0pXHJcblx0XHRcdFx0XHRyZXR1cm4gZmFsc2VcclxuXHRcdFx0XHR9XHJcblx0XHRcdFx0dGhpcy5hcHBseURhdGEoZClcclxuXHRcdFx0XHR0aGlzLm9rQ291bnQgKz0gMVxyXG5cdFx0XHRcdHJldHVybiB0cnVlXHJcblx0XHRcdH0gZmluYWxseSB7XHJcblx0XHRcdFx0dGhpcy5idXN5ID0gZmFsc2VcclxuXHRcdFx0fVxyXG5cdFx0fSxcclxuXHJcblx0XHRhcHBseURhdGEoZCkge1xyXG5cdFx0XHR0aGlzLnBvd2VyID0gZC5wb3dlclxyXG5cdFx0XHR0aGlzLnZvbHQgPSBkLnZvbHRcclxuXHRcdFx0dGhpcy5hbXAgPSBkLmFtcFxyXG5cdFx0XHR0aGlzLnBmRGV2ID0gZC5wZkRldlxyXG5cdFx0XHR0aGlzLnBmTG9jYWwgPSBkLnBmTG9jYWxcclxuXHRcdFx0dGhpcy5hbGFybVcgPSBkLmFsYXJtV1xyXG5cdFx0XHR0aGlzLnByaWNlID0gZC5wcmljZVxyXG5cdFx0XHR0aGlzLmRldkt3aCA9IGQuZGV2S3doXHJcblx0XHRcdHRoaXMuZGV2TWluID0gZC5kZXZNaW5cclxuXHRcdFx0dGhpcy5kZXZNb25leSA9IGQuZGV2TW9uZXlcclxuXHRcdFx0dGhpcy5jaGtPayA9IGQuY2hrT2tcclxuXHRcdFx0aWYgKHRoaXMuZGlhZykgdGhpcy5yYXdIZXggPSB0aGlzLmhleE9mKGQucmF3KVxyXG5cclxuXHRcdFx0Y29uc3Qgbm93ID0gRGF0ZS5ub3coKVxyXG5cclxuXHRcdFx0aWYgKHRoaXMubGFzdFQgPiAwICYmIG5vdyA+IHRoaXMubGFzdFQpIHtcclxuXHRcdFx0XHRjb25zdCBkdCA9IChub3cgLSB0aGlzLmxhc3RUKSAvIDEwMDBcclxuXHRcdFx0XHRpZiAoZHQgPCAxMjApIHtcclxuXHRcdFx0XHRcdHRoaXMuY2FsY0t3aCArPSAodGhpcy5sYXN0UCArIGQucG93ZXIpIC8gMiAqIGR0IC8gMzYwMCAvIDEwMDBcclxuXHRcdFx0XHR9XHJcblx0XHRcdH1cclxuXHRcdFx0dGhpcy5sYXN0VCA9IG5vd1xyXG5cdFx0XHR0aGlzLmxhc3RQID0gZC5wb3dlclxyXG5cclxuXHRcdFx0aWYgKHRoaXMuc3RhcnRUcyA9PT0gMCkge1xyXG5cdFx0XHRcdHRoaXMuc3RhcnRUcyA9IG5vd1xyXG5cdFx0XHRcdHRoaXMuZGV2U3RhcnQgPSBkLmRldkt3aFxyXG5cdFx0XHR9XHJcblxyXG5cdFx0XHR0aGlzLnNhbXBsZXMucHVzaCh7IHQ6IG5vdywgcDogZC5wb3dlciwgYTogZC5hbXAgfSlcclxuXHRcdFx0dGhpcy50aGluU2FtcGxlcygpXHJcblxyXG5cdFx0XHQvLyDokL3nm5jvvJrov5nkuIDooYzlkIzml7bluKbkuIrorr7lpIflrZfmrrXlkozoh6rnrpflrZfmrrXvvIzkuovlkI7kuI3nlKjlho3njJzlk6rkuKrmmK/lk6rkuKpcclxuXHRcdFx0dGhpcy5yZWNQdXNoKHtcclxuXHRcdFx0XHR0czogbm93LFxyXG5cdFx0XHRcdG9rOiBkLmNoa09rLFxyXG5cdFx0XHRcdHBvd2VyOiBkLnBvd2VyLFxyXG5cdFx0XHRcdHZvbHQ6IGQudm9sdCxcclxuXHRcdFx0XHRhbXA6IGQuYW1wLFxyXG5cdFx0XHRcdHBmRGV2OiBkLnBmRGV2LFxyXG5cdFx0XHRcdHBmQ2FsYzogZC5wZkNhbGMsXHJcblx0XHRcdFx0ZGV2S3doOiBkLmRldkt3aCxcclxuXHRcdFx0XHRkZXZNaW46IGQuZGV2TWluLFxyXG5cdFx0XHRcdG1vbmV5Q2FsYzogdGhpcy5wcmljZSA/IGQuZGV2S3doICogdGhpcy5wcmljZSA6IG51bGwsXHJcblx0XHRcdFx0bW9uZXlSYXc6IGQuZGV2TW9uZXksXHJcblx0XHRcdFx0cmF3OiB0aGlzLmRpYWcgPyBkLnJhdyA6IG51bGxcclxuXHRcdFx0fSlcclxuXHJcblx0XHRcdHRoaXMuZHJhd0NoYXJ0KClcclxuXHRcdH0sXHJcblxyXG5cdFx0LyoqIOWGmeS4gOihjO+8jOWQnuaOieW8guW4uO+8mumHh+agt+S4jeiDveWboOS4uuWGmeaWh+S7tuWksei0peWwseWBnCAqL1xyXG5cdFx0cmVjUHVzaChvKSB7XHJcblx0XHRcdGlmICghdGhpcy5fc2Vzcykge1xyXG5cdFx0XHRcdC8vIOi/mOayoeW7uuWlveaWh+S7tu+8iOi/nuaOpeaXtumCo+asoeWksei0peS6hu+8jOaIlui/mOWcqOW7uu+8ie+8mueVmeS4gOS4queCue+8jOW7uuWlveWQjuihpei/m+WOu++8jOWQjOaXtuWGjeWCrOS4gOasoVxyXG5cdFx0XHRcdGlmICghdGhpcy5fcGVuZGluZykgdGhpcy5fcGVuZGluZyA9IG9cclxuXHRcdFx0XHR0aGlzLmVuc3VyZVJlYygpXHJcblx0XHRcdFx0cmV0dXJuXHJcblx0XHRcdH1cclxuXHRcdFx0dHJ5IHtcclxuXHRcdFx0XHRjb25zdCBwID0gdGhpcy5fc2Vzcy5wdXNoKG8pXHJcblx0XHRcdFx0aWYgKHAgJiYgcC5jYXRjaCkgcC5jYXRjaCgoKSA9PiB7fSlcclxuXHRcdFx0XHR0aGlzLnJlY04gPSB0aGlzLl9zZXNzLm5cclxuXHRcdFx0fSBjYXRjaCAoZSkge31cclxuXHRcdH0sXHJcblxyXG5cdFx0LyoqXHJcblx0XHQgKiDlhoXlrZjkv53miqTvvJrotoXov4cgTUFYX0tFRVAg5bCx5oqK6L6D6ICB55qE5LiA5Y2K5q+P5Lik54K55ZCI5LiA54K544CCXHJcblx0XHQgKiDlhoXlrZjmgZLlrprvvIzog73orrDnmoTml7bplb/nv7vlgI3lu7bplb/vvIzlj6rmmK/ogIHmlbDmja7liIbovqjnjoflj5jnspfjgIJcclxuXHRcdCAqL1xyXG5cdFx0dGhpblNhbXBsZXMoKSB7XHJcblx0XHRcdGlmICh0aGlzLnNhbXBsZXMubGVuZ3RoIDw9IE1BWF9LRUVQKSByZXR1cm5cclxuXHRcdFx0Y29uc3QgaGFsZiA9IE1hdGguZmxvb3IodGhpcy5zYW1wbGVzLmxlbmd0aCAvIDIpXHJcblx0XHRcdGNvbnN0IGtlcHQgPSBbXVxyXG5cdFx0XHRmb3IgKGxldCBpID0gMDsgaSA8IGhhbGY7IGkgKz0gMikge1xyXG5cdFx0XHRcdGNvbnN0IGEgPSB0aGlzLnNhbXBsZXNbaV1cclxuXHRcdFx0XHRjb25zdCBiID0gdGhpcy5zYW1wbGVzW2kgKyAxXSB8fCBhXHJcblx0XHRcdFx0a2VwdC5wdXNoKHsgdDogYi50LCBwOiAoYS5wICsgYi5wKSAvIDIsIGE6IChhLmEgKyBiLmEpIC8gMiB9KVxyXG5cdFx0XHR9XHJcblx0XHRcdHRoaXMuc2FtcGxlcyA9IGtlcHQuY29uY2F0KHRoaXMuc2FtcGxlcy5zbGljZShoYWxmKSlcclxuXHRcdH0sXHJcblxyXG5cdFx0Ly8gLS0tLS0tLS0tLSDlvqrnjq8gLS0tLS0tLS0tLVxyXG5cdFx0dG9nZ2xlUnVuKGZvcmNlKSB7XHJcblx0XHRcdGNvbnN0IHdhbnQgPSB0eXBlb2YgZm9yY2UgPT09ICdib29sZWFuJyA/IGZvcmNlIDogIXRoaXMucnVubmluZ1xyXG5cdFx0XHRpZiAod2FudCA9PT0gdGhpcy5ydW5uaW5nKSByZXR1cm5cclxuXHRcdFx0dGhpcy5ydW5uaW5nID0gd2FudFxyXG5cdFx0XHRpZiAod2FudCkgdGhpcy50aWNrKClcclxuXHRcdFx0ZWxzZSB0aGlzLnN0b3BMb29wKClcclxuXHRcdH0sXHJcblxyXG5cdFx0c3RvcExvb3AoKSB7XHJcblx0XHRcdHRoaXMucnVubmluZyA9IGZhbHNlXHJcblx0XHRcdGlmICh0aGlzLnRpbWVyKSB7XHJcblx0XHRcdFx0Y2xlYXJUaW1lb3V0KHRoaXMudGltZXIpXHJcblx0XHRcdFx0dGhpcy50aW1lciA9IG51bGxcclxuXHRcdFx0fVxyXG5cdFx0fSxcclxuXHJcblx0XHRhc3luYyB0aWNrKCkge1xyXG5cdFx0XHRpZiAoIXRoaXMucnVubmluZyB8fCAhdGhpcy5jb25uZWN0ZWQpIHJldHVyblxyXG5cdFx0XHRjb25zdCB0MCA9IERhdGUubm93KClcclxuXHRcdFx0YXdhaXQgdGhpcy5yZWFkT25jZSgpXHJcblx0XHRcdGlmICghdGhpcy5ydW5uaW5nKSByZXR1cm5cclxuXHRcdFx0Y29uc3QgY29zdCA9IERhdGUubm93KCkgLSB0MFxyXG5cdFx0XHRjb25zdCB3YWl0ID0gTWF0aC5tYXgoNjAsIE1hdGgucm91bmQodGhpcy5pbnRlcnZhbCAqIDEwMDApIC0gY29zdClcclxuXHRcdFx0dGhpcy50aW1lciA9IHNldFRpbWVvdXQoKCkgPT4gdGhpcy50aWNrKCksIHdhaXQpXHJcblx0XHR9LFxyXG5cclxuXHRcdHNldEludGVydmFsU2VjKHMpIHtcclxuXHRcdFx0dGhpcy5pbnRlcnZhbCA9IHNcclxuXHRcdFx0dGhpcy5kcmF3Q2hhcnQoKVxyXG5cdFx0fSxcclxuXHJcblx0XHRzZXRTZXJpZXMocykge1xyXG5cdFx0XHR0aGlzLnNlcmllcyA9IHNcclxuXHRcdFx0dGhpcy5kcmF3Q2hhcnQoKVxyXG5cdFx0fSxcclxuXHJcblx0XHRzZXRTcGFuKHYpIHtcclxuXHRcdFx0dGhpcy5zcGFuID0gdlxyXG5cdFx0XHR0aGlzLmZvbGxvdyA9IHRydWVcclxuXHRcdFx0dGhpcy5lZGdlVHMgPSAwXHJcblx0XHRcdHRoaXMuZHJhd0NoYXJ0KClcclxuXHRcdH0sXHJcblxyXG5cdFx0YmFja1RvTGF0ZXN0KCkge1xyXG5cdFx0XHR0aGlzLmZvbGxvdyA9IHRydWVcclxuXHRcdFx0dGhpcy5lZGdlVHMgPSAwXHJcblx0XHRcdHRoaXMuZHJhd0NoYXJ0KClcclxuXHRcdH0sXHJcblxyXG5cdFx0LyoqIOW3puWPs+e/u+mhte+8jOinpuaRuOaLluS4jeWKqOaXtueahOWkh+eUqOaTjeS9nCAqL1xyXG5cdFx0bnVkZ2UoZGlyKSB7XHJcblx0XHRcdGlmICh0aGlzLnNwYW4gPT09IDAgfHwgIXRoaXMuc2FtcGxlcy5sZW5ndGgpIHJldHVyblxyXG5cdFx0XHRjb25zdCBzdGVwID0gdGhpcy5zcGFuTXMgLyAyXHJcblx0XHRcdGNvbnN0IG1pbiA9IHRoaXMuZmlyc3RUcyArIHRoaXMuc3Bhbk1zXHJcblx0XHRcdGNvbnN0IG1heCA9IHRoaXMubGFzdFRzXHJcblx0XHRcdGxldCBlID0gKHRoaXMuZm9sbG93ID8gdGhpcy5sYXN0VHMgOiAodGhpcy5lZGdlVHMgfHwgdGhpcy5sYXN0VHMpKSArIGRpciAqIHN0ZXBcclxuXHRcdFx0aWYgKGUgPCBtaW4pIGUgPSBtaW5cclxuXHRcdFx0aWYgKGUgPiBtYXgpIGUgPSBtYXhcclxuXHRcdFx0dGhpcy5mb2xsb3cgPSBmYWxzZVxyXG5cdFx0XHR0aGlzLmVkZ2VUcyA9IGVcclxuXHRcdFx0dGhpcy5kcmF3Q2hhcnQoKVxyXG5cdFx0fSxcclxuXHJcblx0XHQvLyAtLS0tLS0tLS0tIOabsue6v+aLluWKqCAtLS0tLS0tLS0tXHJcblx0XHRvblRvdWNoU3RhcnQoZSkge1xyXG5cdFx0XHRpZiAoIXRoaXMuc2FtcGxlcy5sZW5ndGggfHwgdGhpcy5zcGFuID09PSAwKSByZXR1cm5cclxuXHRcdFx0Y29uc3QgdCA9IChlLnRvdWNoZXMgJiYgZS50b3VjaGVzWzBdKSB8fCBudWxsXHJcblx0XHRcdGlmICghdCkgcmV0dXJuXHJcblx0XHRcdHRoaXMuZHJhZ2dpbmcgPSB0cnVlXHJcblx0XHRcdHRoaXMuZHJhZ1ggPSB0LnhcclxuXHRcdFx0dGhpcy5kcmFnRWRnZSA9IHRoaXMud2luZG93RW5kXHJcblx0XHR9LFxyXG5cclxuXHRcdG9uVG91Y2hNb3ZlKGUpIHtcclxuXHRcdFx0aWYgKCF0aGlzLmRyYWdnaW5nKSByZXR1cm5cclxuXHRcdFx0Y29uc3QgdCA9IChlLnRvdWNoZXMgJiYgZS50b3VjaGVzWzBdKSB8fCBudWxsXHJcblx0XHRcdGlmICghdCkgcmV0dXJuXHJcblx0XHRcdGNvbnN0IGN3ID0gdGhpcy5jaGFydFcgLSA1MlxyXG5cdFx0XHRjb25zdCBkdCA9ICh0aGlzLmRyYWdYIC0gdC54KSAvIGN3ICogdGhpcy5zcGFuTXNcclxuXHRcdFx0bGV0IG5lID0gdGhpcy5kcmFnRWRnZSArIGR0XHJcblx0XHRcdGNvbnN0IG1pbiA9IHRoaXMuZmlyc3RUcyArIHRoaXMuc3Bhbk1zXHJcblx0XHRcdGNvbnN0IG1heCA9IHRoaXMubGFzdFRzXHJcblx0XHRcdGlmIChuZSA8IG1pbikgbmUgPSBtaW5cclxuXHRcdFx0aWYgKG5lID4gbWF4KSBuZSA9IG1heFxyXG5cdFx0XHR0aGlzLmZvbGxvdyA9IGZhbHNlXHJcblx0XHRcdHRoaXMuZWRnZVRzID0gbmVcclxuXHRcdFx0dGhpcy5kcmF3Q2hhcnQoKVxyXG5cdFx0fSxcclxuXHJcblx0XHRvblRvdWNoRW5kKCkge1xyXG5cdFx0XHR0aGlzLmRyYWdnaW5nID0gZmFsc2VcclxuXHRcdH0sXHJcblxyXG5cdFx0cmVzZXRTZXNzaW9uKCkge1xyXG5cdFx0XHR0aGlzLnNhbXBsZXMgPSBbXVxyXG5cdFx0XHR0aGlzLmNhbGNLd2ggPSAwXHJcblx0XHRcdHRoaXMubGFzdFQgPSAwXHJcblx0XHRcdHRoaXMubGFzdFAgPSAwXHJcblx0XHRcdHRoaXMub2tDb3VudCA9IDBcclxuXHRcdFx0dGhpcy5mYWlsQ291bnQgPSAwXHJcblx0XHRcdHRoaXMuc3RhcnRUcyA9IDBcclxuXHRcdFx0dGhpcy5kZXZTdGFydCA9IDBcclxuXHRcdFx0dGhpcy5hc2tlZEV4aXQgPSBmYWxzZVxyXG5cdFx0XHR0aGlzLmZvbGxvdyA9IHRydWVcclxuXHRcdFx0dGhpcy5lZGdlVHMgPSAwXHJcblx0XHRcdGlmICh0aGlzLl9zZXNzKSB0aGlzLl9zZXNzLmV2ZW50KCdyZXNldCcsICfph43nva7np6/liIYnKVxyXG5cdFx0XHR0aGlzLmRyYXdDaGFydCgpXHJcblx0XHR9LFxyXG5cclxuXHRcdC8vIC0tLS0tLS0tLS0g6K6w5b2V5paH5Lu2IC0tLS0tLS0tLS1cclxuXHRcdGFzeW5jIGluaXRSZWNvcmRlcigpIHtcclxuXHRcdFx0dHJ5IHtcclxuXHRcdFx0XHRjb25zdCBzdCA9IGF3YWl0IFJlY29yZGVyLmluaXQoKVxyXG5cdFx0XHRcdHRoaXMucmVjTW9kZSA9IHN0Lm1vZGUgPT09ICdmaWxlJyA/ICflupTnlKjnp4HmnInnm67lvZUnIDogJ+WGhee9ruWtmOWCqO+8iOaXoOaWh+S7tuadg+mZkO+8iSdcclxuXHRcdFx0XHRpZiAoc3QucmVzdW1lZCkge1xyXG5cdFx0XHRcdFx0dGhpcy5fcmVzdW1lID0gc3QucmVzdW1lZFxyXG5cdFx0XHRcdFx0dW5pLnNob3dNb2RhbCh7XHJcblx0XHRcdFx0XHRcdHRpdGxlOiAn5Y+R546w5pyq57uT5p2f55qE6K6w5b2VJyxcclxuXHRcdFx0XHRcdFx0Y29udGVudDogJ+OAjCcgKyBzdC5yZXN1bWVkLm5hbWUgKyAn44CN5LiK5qyh5rKh5q2j5bi457uT5p2f77yM5bey5pyJICcgKyBzdC5yZXN1bWVkLm4gKyAnIOS4queCueOAguaOpeedgOW+gOmHjOWGmeWQl++8nycsXHJcblx0XHRcdFx0XHRcdGNvbmZpcm1UZXh0OiAn5o6l552A5YaZJyxcclxuXHRcdFx0XHRcdFx0Y2FuY2VsVGV4dDogJ+WPpui1t+S4gOadoScsXHJcblx0XHRcdFx0XHRcdHN1Y2Nlc3M6IChyKSA9PiB7XHJcblx0XHRcdFx0XHRcdFx0aWYgKCFyLmNvbmZpcm0pIHtcclxuXHRcdFx0XHRcdFx0XHRcdFJlY29yZGVyLmZpbmlzaFJlY29yZChzdC5yZXN1bWVkLm5hbWUpXHJcblx0XHRcdFx0XHRcdFx0XHR0aGlzLl9yZXN1bWUgPSBudWxsXHJcblx0XHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0XHR9XHJcblx0XHRcdFx0XHR9KVxyXG5cdFx0XHRcdH1cclxuXHRcdFx0fSBjYXRjaCAoZSkge1xyXG5cdFx0XHRcdHRoaXMucmVjTW9kZSA9ICflhoXnva7lrZjlgqjvvIjmlofku7blsYLlvILluLjvvIknXHJcblx0XHRcdH1cclxuXHRcdH0sXHJcblxyXG5cdFx0b3BlblJlYygpIHtcclxuXHRcdFx0cmV0dXJuIHRoaXMuZW5zdXJlUmVjKClcclxuXHRcdH0sXHJcblxyXG5cdFx0LyoqXHJcblx0XHQgKiDkv53or4HmnInkuIDku73mraPlnKjlhpnnmoTorrDlvZXjgILlj6/ph43lpI3osIPnlKjvvJpcclxuXHRcdCAqIOi/nuS4iuaXtuWFiOWPq+S4gOasoe+8jOS4h+S4gOmCo+asoeWksei0pe+8jOWQjumdouavj+S4qumHh+agt+eCuemDveS8muWGjeWPq+S4gOasoe+8jOiHquW3seihpeWbnuadpeOAglxyXG5cdFx0ICovXHJcblx0XHRhc3luYyBlbnN1cmVSZWMoKSB7XHJcblx0XHRcdGlmICh0aGlzLl9zZXNzKSByZXR1cm4gdGhpcy5fc2Vzc1xyXG5cdFx0XHRpZiAodGhpcy5fb3BlbmluZykgcmV0dXJuIG51bGxcclxuXHRcdFx0Ly8g6Ieq5Yqo6YeN6K+V5pyA5aSaIDMg5qyh77yM6YG/5YWN5paH5Lu25bGC5b275bqV5Z2P5o6J5pe25Y+N5aSN5bu65Ye65LiA5aCG56m65paH5Lu2XHJcblx0XHRcdGlmICgodGhpcy5fcmVjVHJpZXMgfHwgMCkgPj0gMykgcmV0dXJuIG51bGxcclxuXHRcdFx0dGhpcy5fb3BlbmluZyA9IHRydWVcclxuXHRcdFx0dGhpcy5fcmVjVHJpZXMgPSAodGhpcy5fcmVjVHJpZXMgfHwgMCkgKyAxXHJcblx0XHRcdHRyeSB7XHJcblx0XHRcdFx0Ly8g5YWI562J5paH5Lu257O757uf5bCx57uq77yaaW5pdCDlj6/og73lnKjpobXpnaIgb25Mb2FkIOmHjOi/mOayoei3keWujO+8jOebtOaOpSBiZWdpbiDkvJrmi7/kuI3liLDnm67lvZVcclxuXHRcdFx0XHR0cnkge1xyXG5cdFx0XHRcdFx0YXdhaXQgd2l0aFRpbWVvdXQoUmVjb3JkZXIuaW5pdCgpLCAzMDAwKVxyXG5cdFx0XHRcdFx0aWYgKCF0aGlzLnJlY01vZGUpIHRoaXMucmVjTW9kZSA9IFJlY29yZGVyLm1vZGUoKSA9PT0gJ2ZpbGUnID8gJ+W6lOeUqOengeacieebruW9lScgOiAn5YaF572u5a2Y5YKo77yI5peg5paH5Lu25p2D6ZmQ77yJJ1xyXG5cdFx0XHRcdH0gY2F0Y2ggKGUpIHt9XHJcblx0XHRcdFx0bGV0IHNcclxuXHRcdFx0XHRpZiAodGhpcy5fcmVzdW1lKSB7XHJcblx0XHRcdFx0XHRzID0gYXdhaXQgd2l0aFRpbWVvdXQoUmVjb3JkZXIucmVzdW1lKHRoaXMuX3Jlc3VtZSwgeyBtYWM6IHRoaXMuZGV2aWNlSWQsIGludGVydmFsOiB0aGlzLmludGVydmFsIH0pLCA1MDAwKVxyXG5cdFx0XHRcdFx0dGhpcy5fcmVzdW1lID0gbnVsbFxyXG5cdFx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0XHRzID0gYXdhaXQgd2l0aFRpbWVvdXQoUmVjb3JkZXIuYmVnaW4oeyBtYWM6IHRoaXMuZGV2aWNlSWQsIGludGVydmFsOiB0aGlzLmludGVydmFsIH0pLCA1MDAwKVxyXG5cdFx0XHRcdH1cclxuXHRcdFx0XHRpZiAoIXMpIHRocm93IG5ldyBFcnJvcign5rKh5ou/5Yiw6K6w5b2V5Y+l5p+EJylcclxuXHRcdFx0XHR0aGlzLl9zZXNzID0gc1xyXG5cdFx0XHRcdHRoaXMuX3JlY1RyaWVzID0gMFxyXG5cdFx0XHRcdHRoaXMucmVjTmFtZSA9IHMubmFtZVxyXG5cdFx0XHRcdHRoaXMucmVjU3RhdGUgPSAnb3BlbidcclxuXHRcdFx0XHR0aGlzLnJlY04gPSBzLm4gfHwgMFxyXG5cdFx0XHRcdHRoaXMucmVjRXJyID0gcy5fZXJyIHx8ICcnXHJcblx0XHRcdFx0aWYgKHMuX2VycikgdGhpcy50b2FzdChzLl9lcnIpXHJcblx0XHRcdFx0Y29uc29sZS5sb2coJ1tyZWNdIOW8gOWni+iusOW9lSAnICsgcy5uYW1lKVxyXG5cdFx0XHRcdC8vIOW7uuiusOW9leacn+mXtOadpeeahOesrOS4gOS4queCueihpei/m+WOu++8jOWIq+S4olxyXG5cdFx0XHRcdGNvbnN0IHAgPSB0aGlzLl9wZW5kaW5nXHJcblx0XHRcdFx0dGhpcy5fcGVuZGluZyA9IG51bGxcclxuXHRcdFx0XHRpZiAocCkgdGhpcy5yZWNQdXNoKHApXHJcblx0XHRcdFx0dGhpcy5yZWZyZXNoUmVjU3RhdCgpXHJcblx0XHRcdFx0cmV0dXJuIHNcclxuXHRcdFx0fSBjYXRjaCAoZSkge1xyXG5cdFx0XHRcdHRoaXMucmVjRXJyID0gZXJyTXNnKGUpXHJcblx0XHRcdFx0Y29uc29sZS5sb2coJ1tyZWNdIOW7uuiusOW9leWksei0pe+8micgKyB0aGlzLnJlY0VycilcclxuXHRcdFx0XHR0aGlzLnRvYXN0KCforrDlvZXmlofku7blu7rkuI3otbfmnaXvvJonICsgdGhpcy5yZWNFcnIpXHJcblx0XHRcdFx0cmV0dXJuIG51bGxcclxuXHRcdFx0fSBmaW5hbGx5IHtcclxuXHRcdFx0XHR0aGlzLl9vcGVuaW5nID0gZmFsc2VcclxuXHRcdFx0fVxyXG5cdFx0fSxcclxuXHJcblx0XHQvKiog5Y2h54mH5LiK55qE44CM6YeN6K+V44CNICovXHJcblx0XHRyZXRyeVJlYygpIHtcclxuXHRcdFx0dGhpcy5yZWNFcnIgPSAnJ1xyXG5cdFx0XHR0aGlzLl9zZXNzID0gbnVsbFxyXG5cdFx0XHR0aGlzLl9yZWNUcmllcyA9IDBcclxuXHRcdFx0dGhpcy5lbnN1cmVSZWMoKVxyXG5cdFx0fSxcclxuXHJcblx0XHRhc3luYyByZWZyZXNoUmVjU3RhdCgpIHtcclxuXHRcdFx0aWYgKCF0aGlzLl9zZXNzKSByZXR1cm5cclxuXHRcdFx0dGhpcy5yZWNOID0gdGhpcy5fc2Vzcy5uXHJcblx0XHRcdHRyeSB7XHJcblx0XHRcdFx0dGhpcy5yZWNCeXRlcyA9IGF3YWl0IEZpbGVzLnNpemUodGhpcy5fc2Vzcy5maWxlKVxyXG5cdFx0XHR9IGNhdGNoIChlKSB7fVxyXG5cdFx0fSxcclxuXHJcblx0XHRmbHVzaFJlYygpIHtcclxuXHRcdFx0aWYgKHRoaXMuX3Nlc3MpIHRoaXMuX3Nlc3MuZmx1c2goKVxyXG5cdFx0fSxcclxuXHJcblx0XHQvKiog5pS55ZCN77ya5Y+q5Yqo5paH5Lu25ZCN77yM5pWw5o2u5LiA6KGM5LiN5pS577yM5omA5Lul5puy57q/5LiN5Lya5patICovXHJcblx0XHRhc3luYyBhc2tSZW5hbWUoKSB7XHJcblx0XHRcdGlmICghdGhpcy5fc2Vzcykge1xyXG5cdFx0XHRcdGlmICghdGhpcy5jb25uZWN0ZWQpIHJldHVybiB0aGlzLnRvYXN0KCfov57kuIrorr7lpIflkI7miY3kvJrlvIDlp4vorrDlvZUnKVxyXG5cdFx0XHRcdGNvbnN0IHMgPSBhd2FpdCB0aGlzLmVuc3VyZVJlYygpXHJcblx0XHRcdFx0aWYgKCFzKSByZXR1cm4gdGhpcy50b2FzdCh0aGlzLnJlY0VyciB8fCAn6K6w5b2V5paH5Lu26L+Y5rKh5bu66LW35p2lJylcclxuXHRcdFx0fVxyXG5cdFx0XHR1bmkuc2hvd01vZGFsKHtcclxuXHRcdFx0XHR0aXRsZTogJ+iusOW9leaUueWQjScsXHJcblx0XHRcdFx0ZWRpdGFibGU6IHRydWUsXHJcblx0XHRcdFx0Y29udGVudDogdGhpcy5fc2Vzcy5uYW1lLFxyXG5cdFx0XHRcdHBsYWNlaG9sZGVyVGV4dDogJ+S+i+WmgiDnlLXliqjovablhYXnlLXlmagnLFxyXG5cdFx0XHRcdGNvbmZpcm1UZXh0OiAn5pS55ZCNJyxcclxuXHRcdFx0XHRzdWNjZXNzOiBhc3luYyAocmVzKSA9PiB7XHJcblx0XHRcdFx0XHRpZiAoIXJlcy5jb25maXJtKSByZXR1cm5cclxuXHRcdFx0XHRcdGNvbnN0IHdhbnQgPSBTdHJpbmcocmVzLmNvbnRlbnQgfHwgJycpLnRyaW0oKVxyXG5cdFx0XHRcdFx0aWYgKCF3YW50IHx8IHdhbnQgPT09IHRoaXMuX3Nlc3MubmFtZSkgcmV0dXJuXHJcblx0XHRcdFx0XHR0cnkge1xyXG5cdFx0XHRcdFx0XHRjb25zdCBuID0gYXdhaXQgdGhpcy5fc2Vzcy5yZW5hbWUod2FudClcclxuXHRcdFx0XHRcdFx0dGhpcy5yZWNOYW1lID0gblxyXG5cdFx0XHRcdFx0XHR0aGlzLnRvYXN0KCflt7LmlLnlkI3kuLrjgIwnICsgbiArICfjgI3vvIzmlbDmja7msqHliqgnKVxyXG5cdFx0XHRcdFx0fSBjYXRjaCAoZSkge1xyXG5cdFx0XHRcdFx0XHR0aGlzLnRvYXN0KCfmlLnlkI3lpLHotKXvvJonICsgKGUgJiYgZS5tZXNzYWdlID8gZS5tZXNzYWdlIDogZSkpXHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9KVxyXG5cdFx0fSxcclxuXHJcblx0XHQvKiog57uT5p2f77ya5YaZ5pS25bC+6KGM77yM54S25ZCO56uL5Yi75byA5LiA5p2h5paw55qE5o6l552A6YeH77yM5Lit6Ze05LiN5pat5qGjICovXHJcblx0XHRhc3luYyBmaW5pc2hSZWMoKSB7XHJcblx0XHRcdGlmICghdGhpcy5fc2Vzcykge1xyXG5cdFx0XHRcdGlmICghdGhpcy5jb25uZWN0ZWQpIHJldHVybiB0aGlzLnRvYXN0KCfov57kuIrorr7lpIflkI7miY3kvJrlvIDlp4vorrDlvZUnKVxyXG5cdFx0XHRcdGNvbnN0IHMwID0gYXdhaXQgdGhpcy5lbnN1cmVSZWMoKVxyXG5cdFx0XHRcdGlmICghczApIHJldHVybiB0aGlzLnRvYXN0KHRoaXMucmVjRXJyIHx8ICforrDlvZXmlofku7bov5jmsqHlu7rotbfmnaUnKVxyXG5cdFx0XHR9XHJcblx0XHRcdGNvbnN0IHMgPSB0aGlzLl9zZXNzXHJcblx0XHRcdHVuaS5zaG93TW9kYWwoe1xyXG5cdFx0XHRcdHRpdGxlOiAn57uT5p2f5pys5qyh6K6w5b2VJyxcclxuXHRcdFx0XHRjb250ZW50OiAn44CMJyArIHMubmFtZSArICfjgI3lhbEgJyArIHMubiArICcg5Liq54K544CC57uT5p2f5ZCO5LiN5YaN5b6A6YeM5YaZ77yM5ZCO57ut5pWw5o2u5Y+m6LW35LiA5Lu944CCJyxcclxuXHRcdFx0XHRjb25maXJtVGV4dDogJ+e7k+adnycsXHJcblx0XHRcdFx0c3VjY2VzczogYXN5bmMgKHJlcykgPT4ge1xyXG5cdFx0XHRcdFx0aWYgKCFyZXMuY29uZmlybSkgcmV0dXJuXHJcblx0XHRcdFx0XHR0cnkge1xyXG5cdFx0XHRcdFx0XHRjb25zdCByID0gYXdhaXQgcy5maW5pc2goJ3VzZXInKVxyXG5cdFx0XHRcdFx0XHR0aGlzLl9zZXNzID0gbnVsbFxyXG5cdFx0XHRcdFx0XHR0aGlzLnJlY1N0YXRlID0gJ2Nsb3NlZCdcclxuXHRcdFx0XHRcdFx0dGhpcy5yZWNCeXRlcyA9IDBcclxuXHRcdFx0XHRcdFx0aWYgKHIgJiYgci5kcm9wcGVkKSB0aGlzLnRvYXN0KCfov5nmrrXlj6rmnIkgJyArIHIubiArICcg5Liq54K577yM5aSq55+t77yM5rKh55WZJylcclxuXHRcdFx0XHRcdFx0aWYgKHRoaXMuY29ubmVjdGVkKSB7XHJcblx0XHRcdFx0XHRcdFx0YXdhaXQgdGhpcy5lbnN1cmVSZWMoKVxyXG5cdFx0XHRcdFx0XHRcdGlmICghKHIgJiYgci5kcm9wcGVkKSkgdGhpcy50b2FzdCgn5bey57uT5p2f77yM5paw6K6w5b2V77yaJyArIHRoaXMucmVjTmFtZSlcclxuXHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0fSBjYXRjaCAoZSkge1xyXG5cdFx0XHRcdFx0XHR0aGlzLnRvYXN0KCfnu5PmnZ/lpLHotKXvvJonICsgKGUgJiYgZS5tZXNzYWdlID8gZS5tZXNzYWdlIDogZSkpXHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9KVxyXG5cdFx0fSxcclxuXHJcblx0XHQvKiog5a+85Ye65b2T5YmN6L+Z5Lu95Yiw5omL5py644CM5LiL6L29L+eUteeesy/jgI3vvIzmlbDmja7nur/kuIDmj5LlsLHog73ogIPotbAgKi9cclxuXHRcdGFzeW5jIGV4cG9ydEN1cnJlbnQoKSB7XHJcblx0XHRcdGlmICghdGhpcy5fc2Vzcykge1xyXG5cdFx0XHRcdGlmICghdGhpcy5jb25uZWN0ZWQpIHJldHVybiB0aGlzLnRvYXN0KCfov5jmsqHmnInorrDlvZXmlofku7YnKVxyXG5cdFx0XHRcdGNvbnN0IHMgPSBhd2FpdCB0aGlzLmVuc3VyZVJlYygpXHJcblx0XHRcdFx0aWYgKCFzKSByZXR1cm4gdGhpcy50b2FzdCh0aGlzLnJlY0VyciB8fCAn6L+Y5rKh5pyJ6K6w5b2V5paH5Lu2JylcclxuXHRcdFx0fVxyXG5cdFx0XHRhd2FpdCB0aGlzLl9zZXNzLmZsdXNoKClcclxuXHRcdFx0dHJ5IHtcclxuXHRcdFx0XHRjb25zdCBwYXRoID0gYXdhaXQgUmVjb3JkZXIuZXhwb3J0T25lKHRoaXMuX3Nlc3MubmFtZSlcclxuXHRcdFx0XHR1bmkuc2hvd01vZGFsKHtcclxuXHRcdFx0XHRcdHRpdGxlOiAn5bey5a+85Ye6JyxcclxuXHRcdFx0XHRcdGNvbnRlbnQ6IHBhdGggfHwgJ+W3suWkjeWItuWIsOS4i+i9veebruW9lScsXHJcblx0XHRcdFx0XHRzaG93Q2FuY2VsOiBmYWxzZVxyXG5cdFx0XHRcdH0pXHJcblx0XHRcdH0gY2F0Y2ggKGUpIHtcclxuXHRcdFx0XHR0aGlzLnRvYXN0KCflr7zlh7rlpLHotKXvvJonICsgKGUgJiYgZS5tZXNzYWdlID8gZS5tZXNzYWdlIDogZSkgKyAn77yM5Y+v5Zyo44CM6K6w5b2V44CN6YeM5YiG5LqrJylcclxuXHRcdFx0fVxyXG5cdFx0fSxcclxuXHJcblx0XHR0b2dnbGVEaWFnKCkge1xyXG5cdFx0XHR0aGlzLmRpYWcgPSAhdGhpcy5kaWFnXHJcblx0XHRcdGlmICghdGhpcy5kaWFnKSB0aGlzLnJhd0hleCA9ICcnXHJcblx0XHRcdHRoaXMudG9hc3QodGhpcy5kaWFnID8gJ+iviuaWreaooeW8j+W8gO+8mkNTViDkvJrlpJrlrZjkuIDliJfljp/lp4vluKcnIDogJ+iviuaWreaooeW8j+WFsycpXHJcblx0XHR9LFxyXG5cclxuXHRcdGhleE9mKGJ5dGVzKSB7XHJcblx0XHRcdGlmICghYnl0ZXMgfHwgIWJ5dGVzLmxlbmd0aCkgcmV0dXJuICcnXHJcblx0XHRcdGNvbnN0IG91dCA9IFtdXHJcblx0XHRcdGZvciAobGV0IGkgPSAwOyBpIDwgYnl0ZXMubGVuZ3RoOyBpKyspIG91dC5wdXNoKChieXRlc1tpXSA8IDE2ID8gJzAnIDogJycpICsgYnl0ZXNbaV0udG9TdHJpbmcoMTYpKVxyXG5cdFx0XHRyZXR1cm4gb3V0LmpvaW4oJyAnKVxyXG5cdFx0fSxcclxuXHJcblx0XHR0b2dnbGVLZWVwT24oKSB7XHJcblx0XHRcdHRoaXMua2VlcE9uID0gIXRoaXMua2VlcE9uXHJcblx0XHRcdHVuaS5zZXRLZWVwU2NyZWVuT24oeyBrZWVwU2NyZWVuT246IHRoaXMua2VlcE9uIH0pXHJcblx0XHR9LFxyXG5cclxuXHRcdC8vIC0tLS0tLS0tLS0g5riF6Zu2IC0tLS0tLS0tLS1cclxuXHRcdGRvQ2xlYXIoa2luZCkge1xyXG5cdFx0XHRjb25zdCBuYW1lcyA9IHsgZW5lcmd5OiAn55S16YePJywgdGltZTogJ+e0r+iuoeaXtumVvycsIG1vbmV5OiAn57Sv6K6h6YeR6aKdJywgYWxsOiAn5YWo6YOo77yI55S16YePK+aXtumVvyvph5Hpop3vvIknIH1cclxuXHRcdFx0dW5pLnNob3dNb2RhbCh7XHJcblx0XHRcdFx0dGl0bGU6ICfnoa7orqTmuIXpm7YnLFxyXG5cdFx0XHRcdGNvbnRlbnQ6ICflsIbmuIXnqbrmj5LluqfkuIrnmoQnICsgbmFtZXNba2luZF0gKyAn6K6w5b2V77yM5pON5L2c5LiN5Y+v5pKk6ZSA44CCJyxcclxuXHRcdFx0XHRzdWNjZXNzOiBhc3luYyAocmVzKSA9PiB7XHJcblx0XHRcdFx0XHRpZiAoIXJlcy5jb25maXJtKSByZXR1cm5cclxuXHRcdFx0XHRcdGNvbnN0IHdhc1J1bm5pbmcgPSB0aGlzLnJ1bm5pbmdcclxuXHRcdFx0XHRcdHRoaXMuc3RvcExvb3AoKVxyXG5cdFx0XHRcdFx0dHJ5IHtcclxuXHRcdFx0XHRcdFx0Y29uc3QgYWNrID0gYXdhaXQgdGhpcy5yZXF1ZXN0KGNsZWFyUGF5bG9hZChraW5kKSwgMTYsIDE4MDApXHJcblx0XHRcdFx0XHRcdGNvbnN0IGEgPSBkZWNvZGVBY2soYWNrKVxyXG5cdFx0XHRcdFx0XHRpZiAoIWEpIHtcclxuXHRcdFx0XHRcdFx0XHR0aGlzLmFja1RleHQgPSAn5peg5bqU562UJ1xyXG5cdFx0XHRcdFx0XHRcdHRoaXMudG9hc3QoJ+iuvuWkh+ayoeacieW6lOetlCcpXHJcblx0XHRcdFx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0XHRcdFx0dGhpcy5hY2tUZXh0ID0gJ+W6lOetlCBPSydcclxuXHRcdFx0XHRcdFx0XHR0aGlzLnRvYXN0KCflt7LmuIXpm7bvvIzorr7lpIfliankvZnml7bplb8gJyArIGEubWludXRlcyArICcg5YiG44CB6YeR6aKdICcgKyBhLm1vbmV5LnRvRml4ZWQoMikgKyAnIOWFgycpXHJcblx0XHRcdFx0XHRcdFx0YXdhaXQgdGhpcy5yZWFkT25jZSgpXHJcblx0XHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdH0gY2F0Y2ggKGUpIHtcclxuXHRcdFx0XHRcdFx0dGhpcy50b2FzdChlLm1lc3NhZ2UgfHwgJ+a4hembtuWksei0pScpXHJcblx0XHRcdFx0XHR9IGZpbmFsbHkge1xyXG5cdFx0XHRcdFx0XHRpZiAod2FzUnVubmluZykgdGhpcy50b2dnbGVSdW4odHJ1ZSlcclxuXHRcdFx0XHRcdH1cclxuXHRcdFx0XHR9XHJcblx0XHRcdH0pXHJcblx0XHR9LFxyXG5cclxuXHJcblx0XHRvcGVuUmVjb3JkcygpIHtcclxuXHRcdFx0dW5pLm5hdmlnYXRlVG8oeyB1cmw6ICcvcGFnZXMvcmVjb3Jkcy9saXN0JyB9KVxyXG5cdFx0fSxcclxuXHJcblx0XHRnb1NldHRpbmdzKCkge1xyXG5cdFx0XHR1bmkubmF2aWdhdGVUbyh7IHVybDogJy9wYWdlcy9zZXR0aW5ncy9zZXR0aW5ncycgfSlcclxuXHRcdH0sXHJcblxyXG5cdFx0Ly8gLS0tLS0tLS0tLSDnlLvlm74gLS0tLS0tLS0tLVxyXG5cdFx0bmljZUNlaWwodikge1xyXG5cdFx0XHRpZiAodiA8PSAwKSByZXR1cm4gMVxyXG5cdFx0XHRjb25zdCBleHAgPSBNYXRoLmZsb29yKE1hdGgubG9nMTAodikpXHJcblx0XHRcdGNvbnN0IGJhc2UgPSBNYXRoLnBvdygxMCwgZXhwKVxyXG5cdFx0XHRjb25zdCBuID0gdiAvIGJhc2VcclxuXHRcdFx0bGV0IG1cclxuXHRcdFx0aWYgKG4gPD0gMSkgbSA9IDFcclxuXHRcdFx0ZWxzZSBpZiAobiA8PSAyKSBtID0gMlxyXG5cdFx0XHRlbHNlIGlmIChuIDw9IDUpIG0gPSA1XHJcblx0XHRcdGVsc2UgbSA9IDEwXHJcblx0XHRcdHJldHVybiBtICogYmFzZVxyXG5cdFx0fSxcclxuXHJcblx0XHRkcmF3Q2hhcnQoKSB7XHJcblx0XHRcdGlmICghdGhpcy5jb25uZWN0ZWQpIHJldHVyblxyXG5cdFx0XHRjb25zdCB3ID0gdGhpcy5jaGFydFdcclxuXHRcdFx0Y29uc3QgaCA9IHRoaXMuY2hhcnRIXHJcblx0XHRcdGNvbnN0IHBhZEwgPSA0MFxyXG5cdFx0XHRjb25zdCBwYWRSID0gMTJcclxuXHRcdFx0Y29uc3QgcGFkVCA9IDE0XHJcblx0XHRcdGNvbnN0IHBhZEIgPSAyMlxyXG5cdFx0XHRjb25zdCBjdyA9IHcgLSBwYWRMIC0gcGFkUlxyXG5cdFx0XHRjb25zdCBjaCA9IGggLSBwYWRUIC0gcGFkQlxyXG5cdFx0XHRjb25zdCBjdHggPSB1bmkuY3JlYXRlQ2FudmFzQ29udGV4dCgnY2hhcnQnLCB0aGlzKVxyXG5cclxuXHRcdFx0Y3R4LnNldEZpbGxTdHlsZSgnIzBjMTExOScpXHJcblx0XHRcdGN0eC5maWxsUmVjdCgwLCAwLCB3LCBoKVxyXG5cclxuXHRcdFx0Y29uc3QgcHRzID0gdGhpcy52aWV3UG9pbnRzXHJcblx0XHRcdGxldCBtYXggPSAwXHJcblx0XHRcdHB0cy5mb3JFYWNoKChzKSA9PiB7XHJcblx0XHRcdFx0Y29uc3QgdiA9IHRoaXMuc2VyaWVzID09PSAncG93ZXInID8gcy5wIDogcy5hXHJcblx0XHRcdFx0aWYgKHYgPiBtYXgpIG1heCA9IHZcclxuXHRcdFx0fSlcclxuXHRcdFx0bWF4ID0gdGhpcy5uaWNlQ2VpbChtYXggPiAwID8gbWF4ICogMS4xNSA6IDEpXHJcblxyXG5cdFx0XHQvLyDnvZHmoLxcclxuXHRcdFx0Zm9yIChsZXQgaSA9IDA7IGkgPD0gNDsgaSsrKSB7XHJcblx0XHRcdFx0Y29uc3QgeSA9IHBhZFQgKyBjaCAqIGkgLyA0XHJcblx0XHRcdFx0Y3R4LmJlZ2luUGF0aCgpXHJcblx0XHRcdFx0Y3R4LnNldFN0cm9rZVN0eWxlKGkgPT09IDQgPyAnIzI0MzA0NCcgOiAnIzE2MWQyOScpXHJcblx0XHRcdFx0Y3R4LnNldExpbmVXaWR0aCgxKVxyXG5cdFx0XHRcdGN0eC5tb3ZlVG8ocGFkTCwgeSlcclxuXHRcdFx0XHRjdHgubGluZVRvKHBhZEwgKyBjdywgeSlcclxuXHRcdFx0XHRjdHguc3Ryb2tlKClcclxuXHJcblx0XHRcdFx0Y3R4LnNldEZpbGxTdHlsZSgnIzU0NjM3YScpXHJcblx0XHRcdFx0Y3R4LnNldEZvbnRTaXplKDkpXHJcblx0XHRcdFx0Y29uc3QgbGFiZWwgPSBtYXggKiAoMSAtIGkgLyA0KVxyXG5cdFx0XHRcdGN0eC5maWxsVGV4dChsYWJlbCA+PSAxMDAgPyBsYWJlbC50b0ZpeGVkKDApIDogbGFiZWwudG9GaXhlZChsYWJlbCA8IDEwID8gMiA6IDEpLCA0LCB5ICsgMylcclxuXHRcdFx0fVxyXG5cclxuXHRcdFx0aWYgKHB0cy5sZW5ndGggPiAxKSB7XHJcblx0XHRcdFx0Y29uc3QgY29sb3IgPSB0aGlzLnNlcmllcyA9PT0gJ3Bvd2VyJyA/ICcjMjVlMGIwJyA6ICcjNGRhM2ZmJ1xyXG5cdFx0XHRcdGNvbnN0IHQwID0gdGhpcy53aW5kb3dTdGFydFxyXG5cdFx0XHRcdGNvbnN0IHQxID0gdGhpcy53aW5kb3dFbmRcclxuXHRcdFx0XHRjb25zdCBzcGFuID0gTWF0aC5tYXgoMTAwMCwgdDEgLSB0MClcclxuXHRcdFx0XHRjb25zdCBYID0gKHQpID0+IHBhZEwgKyBjdyAqICh0IC0gdDApIC8gc3BhblxyXG5cclxuXHRcdFx0XHQvLyDngrnlpKrlpJrlsLHmir3nqIDnlLvvvIznlLvluIPkuIrotoXov4cgNzAwIOS4queCueiCieecvOeci+S4jeWHuuW3ruWIq1xyXG5cdFx0XHRcdGxldCBsaXN0ID0gcHRzXHJcblx0XHRcdFx0aWYgKGxpc3QubGVuZ3RoID4gNzAwKSB7XHJcblx0XHRcdFx0XHRjb25zdCBzdGVwID0gKGxpc3QubGVuZ3RoIC0gMSkgLyA2OTlcclxuXHRcdFx0XHRcdGxpc3QgPSBbXVxyXG5cdFx0XHRcdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCA3MDA7IGkrKykgbGlzdC5wdXNoKHB0c1tNYXRoLnJvdW5kKGkgKiBzdGVwKV0pXHJcblx0XHRcdFx0fVxyXG5cclxuXHRcdFx0XHQvLyDpnaLnp6/loavlhYVcclxuXHRcdFx0XHRjdHguYmVnaW5QYXRoKClcclxuXHRcdFx0XHRjdHgubW92ZVRvKHBhZEwsIHBhZFQgKyBjaClcclxuXHRcdFx0XHRsaXN0LmZvckVhY2goKHMpID0+IHtcclxuXHRcdFx0XHRcdGNvbnN0IHYgPSB0aGlzLnNlcmllcyA9PT0gJ3Bvd2VyJyA/IHMucCA6IHMuYVxyXG5cdFx0XHRcdFx0Y3R4LmxpbmVUbyhYKHMudCksIHBhZFQgKyBjaCAqICgxIC0gdiAvIG1heCkpXHJcblx0XHRcdFx0fSlcclxuXHRcdFx0XHRjdHgubGluZVRvKHBhZEwgKyBjdywgcGFkVCArIGNoKVxyXG5cdFx0XHRcdGN0eC5jbG9zZVBhdGgoKVxyXG5cdFx0XHRcdGN0eC5zZXRGaWxsU3R5bGUodGhpcy5zZXJpZXMgPT09ICdwb3dlcicgPyAncmdiYSgzNywyMjQsMTc2LDAuMTIpJyA6ICdyZ2JhKDc3LDE2MywyNTUsMC4xMiknKVxyXG5cdFx0XHRcdGN0eC5maWxsKClcclxuXHJcblx0XHRcdFx0Ly8g5oqY57q/XHJcblx0XHRcdFx0Y3R4LmJlZ2luUGF0aCgpXHJcblx0XHRcdFx0bGlzdC5mb3JFYWNoKChzLCBpKSA9PiB7XHJcblx0XHRcdFx0XHRjb25zdCB2ID0gdGhpcy5zZXJpZXMgPT09ICdwb3dlcicgPyBzLnAgOiBzLmFcclxuXHRcdFx0XHRcdGNvbnN0IHkgPSBwYWRUICsgY2ggKiAoMSAtIHYgLyBtYXgpXHJcblx0XHRcdFx0XHRpZiAoaSA9PT0gMCkgY3R4Lm1vdmVUbyhYKHMudCksIHkpXHJcblx0XHRcdFx0XHRlbHNlIGN0eC5saW5lVG8oWChzLnQpLCB5KVxyXG5cdFx0XHRcdH0pXHJcblx0XHRcdFx0Y3R4LnNldFN0cm9rZVN0eWxlKGNvbG9yKVxyXG5cdFx0XHRcdGN0eC5zZXRMaW5lV2lkdGgoMilcclxuXHRcdFx0XHRjdHguc3Ryb2tlKClcclxuXHJcblx0XHRcdFx0Ly8g5pyA5paw5LiA54K5XHJcblx0XHRcdFx0aWYgKHRoaXMuZm9sbG93KSB7XHJcblx0XHRcdFx0XHRjb25zdCBsYXN0ID0gbGlzdFtsaXN0Lmxlbmd0aCAtIDFdXHJcblx0XHRcdFx0XHRjb25zdCBsdiA9IHRoaXMuc2VyaWVzID09PSAncG93ZXInID8gbGFzdC5wIDogbGFzdC5hXHJcblx0XHRcdFx0XHRjdHguYmVnaW5QYXRoKClcclxuXHRcdFx0XHRcdGN0eC5hcmMoWChsYXN0LnQpLCBwYWRUICsgY2ggKiAoMSAtIGx2IC8gbWF4KSwgMy41LCAwLCBNYXRoLlBJICogMilcclxuXHRcdFx0XHRcdGN0eC5zZXRGaWxsU3R5bGUoY29sb3IpXHJcblx0XHRcdFx0XHRjdHguZmlsbCgpXHJcblx0XHRcdFx0fVxyXG5cclxuXHRcdFx0XHQvLyDml7bpl7TovbTvvJrlt6bjgIHkuK3jgIHlj7NcclxuXHRcdFx0XHRjdHguc2V0RmlsbFN0eWxlKCcjNTQ2MzdhJylcclxuXHRcdFx0XHRjdHguc2V0Rm9udFNpemUoOSlcclxuXHRcdFx0XHRjdHguZmlsbFRleHQoaGhtbXNzKHQwKSwgcGFkTCwgaCAtIDYpXHJcblx0XHRcdFx0Y29uc3QgbWlkVHh0ID0gaGhtbXNzKHQwICsgc3BhbiAvIDIpXHJcblx0XHRcdFx0Y3R4LmZpbGxUZXh0KG1pZFR4dCwgcGFkTCArIGN3IC8gMiAtIG1pZFR4dC5sZW5ndGggKiAyLjUsIGggLSA2KVxyXG5cdFx0XHRcdGNvbnN0IGVuZFR4dCA9IGhobW1zcyh0MSlcclxuXHRcdFx0XHRjdHguZmlsbFRleHQoZW5kVHh0LCB3IC0gcGFkUiAtIGVuZFR4dC5sZW5ndGggKiA1LCBoIC0gNilcclxuXHRcdFx0fSBlbHNlIHtcclxuXHRcdFx0XHRjdHguc2V0RmlsbFN0eWxlKCcjM2Q0YTVlJylcclxuXHRcdFx0XHRjdHguc2V0Rm9udFNpemUoMTIpXHJcblx0XHRcdFx0Y3R4LmZpbGxUZXh0KCfnrYnlvoXmlbDmja7igKYnLCBwYWRMICsgY3cgLyAyIC0gMzAsIHBhZFQgKyBjaCAvIDIpXHJcblx0XHRcdH1cclxuXHJcblx0XHRcdGN0eC5kcmF3KClcclxuXHRcdH1cclxuXHR9XHJcbn1cclxuPC9zY3JpcHQ+XHJcblxyXG48c3R5bGU+XHJcbi5wYWdlIHtcclxuXHRtaW4taGVpZ2h0OiAxMDB2aDtcclxuXHRiYWNrZ3JvdW5kOiAjMDgwYjExO1xyXG5cdHBhZGRpbmc6IDAgMjRycHggNjBycHg7XHJcblx0Ym94LXNpemluZzogYm9yZGVyLWJveDtcclxufVxyXG5cclxuLyog6aG25qCPICovXHJcbi5oZHIge1xyXG5cdGRpc3BsYXk6IGZsZXg7XHJcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHRqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcblx0cGFkZGluZzogMzJycHggOHJweCAyNHJweDtcclxufVxyXG4uaGRyLWwge1xyXG5cdGRpc3BsYXk6IGZsZXg7XHJcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxufVxyXG4ubG9nby13cmFwIHtcclxuXHR3aWR0aDogNjRycHg7XHJcblx0aGVpZ2h0OiA2NHJweDtcclxuXHRib3JkZXItcmFkaXVzOiAxOHJweDtcclxuXHRiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMjVlMGIwLCAjMWE5YmQxKTtcclxuXHRkaXNwbGF5OiBmbGV4O1xyXG5cdGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcblx0anVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcblx0bWFyZ2luLXJpZ2h0OiAxNnJweDtcclxufVxyXG4ubG9nby10eHQge1xyXG5cdGNvbG9yOiAjMDQxMjBlO1xyXG5cdGZvbnQtc2l6ZTogMzRycHg7XHJcblx0Zm9udC13ZWlnaHQ6IGJvbGQ7XHJcbn1cclxuLmhkci10IHtcclxuXHRkaXNwbGF5OiBmbGV4O1xyXG5cdGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbn1cclxuLmJyYW5kIHtcclxuXHRjb2xvcjogI2U5ZjJmZjtcclxuXHRmb250LXNpemU6IDM2cnB4O1xyXG5cdGZvbnQtd2VpZ2h0OiBib2xkO1xyXG5cdGxldHRlci1zcGFjaW5nOiAycnB4O1xyXG59XHJcbi5icmFuZC1zdWIge1xyXG5cdGNvbG9yOiAjNTY2NTdjO1xyXG5cdGZvbnQtc2l6ZTogMjBycHg7XHJcblx0bWFyZ2luLXRvcDogMnJweDtcclxufVxyXG4uaGRyLXIge1xyXG5cdGRpc3BsYXk6IGZsZXg7XHJcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHRiYWNrZ3JvdW5kOiAjMTAxNzI1O1xyXG5cdHBhZGRpbmc6IDEwcnB4IDIwcnB4O1xyXG5cdGJvcmRlci1yYWRpdXM6IDMwcnB4O1xyXG59XHJcbi5kb3Qge1xyXG5cdHdpZHRoOiAxMnJweDtcclxuXHRoZWlnaHQ6IDEycnB4O1xyXG5cdGJvcmRlci1yYWRpdXM6IDZycHg7XHJcblx0bWFyZ2luLXJpZ2h0OiAxMHJweDtcclxufVxyXG4uZG90LW9uIHtcclxuXHRiYWNrZ3JvdW5kOiAjMjVlMGIwO1xyXG59XHJcbi5kb3Qtb2ZmIHtcclxuXHRiYWNrZ3JvdW5kOiAjNGE1NjY2O1xyXG59XHJcbi5zdGF0ZSB7XHJcblx0Y29sb3I6ICM2ZjdmOTY7XHJcblx0Zm9udC1zaXplOiAyMnJweDtcclxufVxyXG4uc3RhdGUtb24ge1xyXG5cdGNvbG9yOiAjMjVlMGIwO1xyXG59XHJcblxyXG4vKiDljaHniYcgKi9cclxuLmNhcmQge1xyXG5cdGJhY2tncm91bmQ6ICMwZTE0MWQ7XHJcblx0Ym9yZGVyLXJhZGl1czogMjRycHg7XHJcblx0cGFkZGluZzogMjRycHg7XHJcblx0bWFyZ2luLWJvdHRvbTogMjBycHg7XHJcblx0Ym9yZGVyOiAxcnB4IHNvbGlkICMxNjFlMmE7XHJcbn1cclxuLmNhcmQtaGQge1xyXG5cdGRpc3BsYXk6IGZsZXg7XHJcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHRqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcblx0bWFyZ2luLWJvdHRvbTogMThycHg7XHJcbn1cclxuLmNhcmQtdGl0bGUge1xyXG5cdGNvbG9yOiAjZGJlNmY1O1xyXG5cdGZvbnQtc2l6ZTogMjhycHg7XHJcblx0Zm9udC13ZWlnaHQ6IGJvbGQ7XHJcbn1cclxuLmNhcmQtbm90ZSB7XHJcblx0Y29sb3I6ICM1NjY1N2M7XHJcblx0Zm9udC1zaXplOiAyMnJweDtcclxufVxyXG5cclxuLyog5Li75pWw5YC8ICovXHJcbi5tZXRyaWNzIHtcclxuXHRkaXNwbGF5OiBmbGV4O1xyXG5cdG1hcmdpbi1ib3R0b206IDIwcnB4O1xyXG59XHJcbi5tIHtcclxuXHRmbGV4OiAxO1xyXG5cdGJhY2tncm91bmQ6ICMwZTE0MWQ7XHJcblx0Ym9yZGVyLXJhZGl1czogMjRycHg7XHJcblx0cGFkZGluZzogMjRycHggMThycHg7XHJcblx0bWFyZ2luLXJpZ2h0OiAxNnJweDtcclxuXHRib3JkZXI6IDFycHggc29saWQgIzE2MWUyYTtcclxufVxyXG4ubTpsYXN0LWNoaWxkIHtcclxuXHRtYXJnaW4tcmlnaHQ6IDA7XHJcbn1cclxuLm0tbWFpbiB7XHJcblx0ZmxleDogMS40O1xyXG5cdGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxMDI0MWYsICMwZTFhMjIpO1xyXG5cdGJvcmRlci1jb2xvcjogIzFiM2IzNTtcclxufVxyXG4ubS1saW5lIHtcclxuXHRkaXNwbGF5OiBmbGV4O1xyXG5cdGFsaWduLWl0ZW1zOiBiYXNlbGluZTtcclxufVxyXG4ubS12IHtcclxuXHRjb2xvcjogIzI1ZTBiMDtcclxuXHRmb250LXNpemU6IDYycnB4O1xyXG5cdGZvbnQtd2VpZ2h0OiBib2xkO1xyXG59XHJcbi5tLXYtcyB7XHJcblx0Y29sb3I6ICNjZmUwZjU7XHJcblx0Zm9udC1zaXplOiA0MHJweDtcclxuXHRmb250LXdlaWdodDogYm9sZDtcclxufVxyXG4ubS11IHtcclxuXHRjb2xvcjogIzFmOWM4MDtcclxuXHRmb250LXNpemU6IDI2cnB4O1xyXG5cdG1hcmdpbi1sZWZ0OiA4cnB4O1xyXG59XHJcbi5tLXUtcyB7XHJcblx0Y29sb3I6ICM1NjY1N2M7XHJcblx0Zm9udC1zaXplOiAyMnJweDtcclxuXHRtYXJnaW4tbGVmdDogNnJweDtcclxufVxyXG4ubS1sIHtcclxuXHRjb2xvcjogIzU2NjU3YztcclxuXHRmb250LXNpemU6IDIycnB4O1xyXG5cdG1hcmdpbi10b3A6IDhycHg7XHJcbn1cclxuXHJcbi8qIOabsue6vyAqL1xyXG4uY2hhcnQge1xyXG5cdGJhY2tncm91bmQ6ICMwYzExMTk7XHJcblx0Ym9yZGVyLXJhZGl1czogMTZycHg7XHJcbn1cclxuLnRhYnMge1xyXG5cdGRpc3BsYXk6IGZsZXg7XHJcblx0YmFja2dyb3VuZDogIzBhMGYxNztcclxuXHRib3JkZXItcmFkaXVzOiAxNnJweDtcclxuXHRwYWRkaW5nOiA0cnB4O1xyXG59XHJcbi50YWIge1xyXG5cdGNvbG9yOiAjNTY2NTdjO1xyXG5cdGZvbnQtc2l6ZTogMjJycHg7XHJcblx0cGFkZGluZzogOHJweCAyMnJweDtcclxuXHRib3JkZXItcmFkaXVzOiAxMnJweDtcclxufVxyXG4udGFiLXNlbCB7XHJcblx0YmFja2dyb3VuZDogIzFhMjQzNDtcclxuXHRjb2xvcjogIzI1ZTBiMDtcclxufVxyXG4uYXhpcy1ub3RlIHtcclxuXHRkaXNwbGF5OiBmbGV4O1xyXG5cdGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuXHRtYXJnaW4tdG9wOiAxMnJweDtcclxuXHRjb2xvcjogIzRjNWE3MDtcclxuXHRmb250LXNpemU6IDIwcnB4O1xyXG59XHJcbi5yYXRlLXdhcm4ge1xyXG5cdGNvbG9yOiAjZTBhMTNhO1xyXG59XHJcbi5jYXAtbm90ZSB7XHJcblx0bWFyZ2luLXRvcDogOHJweDtcclxuXHRjb2xvcjogIzM2NDM1YTtcclxuXHRmb250LXNpemU6IDE5cnB4O1xyXG5cdHRleHQtYWxpZ246IGNlbnRlcjtcclxufVxyXG4uYmFjay1sYXRlc3Qge1xyXG5cdGNvbG9yOiAjMjVlMGIwO1xyXG5cdGZvbnQtc2l6ZTogMTlycHg7XHJcblx0bWFyZ2luLXJpZ2h0OiAxNnJweDtcclxufVxyXG4ubmF2LWJ0biB7XHJcblx0Y29sb3I6ICM2ZjdmOTY7XHJcblx0Zm9udC1zaXplOiAyMnJweDtcclxuXHRiYWNrZ3JvdW5kOiAjMTAxNzI1O1xyXG5cdGJvcmRlci1yYWRpdXM6IDhycHg7XHJcblx0cGFkZGluZzogMnJweCAxNnJweDtcclxuXHRtYXJnaW4tcmlnaHQ6IDEycnB4O1xyXG59XHJcbi5jaGlwcy1zbSB7XHJcblx0bWFyZ2luLWJvdHRvbTogNHJweDtcclxufVxyXG4uY2hpcC14cyB7XHJcblx0Zm9udC1zaXplOiAyMHJweDtcclxuXHRwYWRkaW5nOiA4cnB4IDE4cnB4O1xyXG5cdG1hcmdpbjogMCAxMHJweCAxMHJweCAwO1xyXG5cdGJvcmRlci1yYWRpdXM6IDEycnB4O1xyXG59XHJcbi5jbXAtbGluZSB7XHJcblx0ZGlzcGxheTogZmxleDtcclxuXHRhbGlnbi1pdGVtczogYmFzZWxpbmU7XHJcblx0anVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbn1cclxuLmNtcC11IHtcclxuXHRjb2xvcjogIzU2NjU3YztcclxuXHRmb250LXNpemU6IDIycnB4O1xyXG5cdG1hcmdpbi1sZWZ0OiA2cnB4O1xyXG59XHJcblxyXG4vKiDlr7nmr5QgKi9cclxuLmNtcCB7XHJcblx0ZGlzcGxheTogZmxleDtcclxufVxyXG4uY21wLWNvbCB7XHJcblx0ZmxleDogMTtcclxuXHRkaXNwbGF5OiBmbGV4O1xyXG5cdGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHRwYWRkaW5nOiAxMnJweCAwO1xyXG59XHJcbi5jbXAtdiB7XHJcblx0Y29sb3I6ICNkYmU2ZjU7XHJcblx0Zm9udC1zaXplOiA0MHJweDtcclxuXHRmb250LXdlaWdodDogYm9sZDtcclxufVxyXG4uY21wLXYyIHtcclxuXHRjb2xvcjogIzRkYTNmZjtcclxufVxyXG4uY21wLWRpZmYge1xyXG5cdGNvbG9yOiAjMjVlMGIwO1xyXG59XHJcbi5jbXAtZGlmZi53YXJuIHtcclxuXHRjb2xvcjogI2UwYTEzYTtcclxufVxyXG4uY21wLWwge1xyXG5cdGNvbG9yOiAjNTY2NTdjO1xyXG5cdGZvbnQtc2l6ZTogMjBycHg7XHJcblx0bWFyZ2luLXRvcDogNnJweDtcclxufVxyXG4ud2FybiB7XHJcblx0Y29sb3I6ICNlMGExM2E7XHJcbn1cclxuXHJcbi8qIOaYjue7hiAqL1xyXG4uZ3JpZCB7XHJcblx0ZGlzcGxheTogZmxleDtcclxuXHRmbGV4LXdyYXA6IHdyYXA7XHJcbn1cclxuLmctaXRlbSB7XHJcblx0d2lkdGg6IDUwJTtcclxuXHRkaXNwbGF5OiBmbGV4O1xyXG5cdGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcblx0cGFkZGluZzogMTBycHggMDtcclxufVxyXG4uZy1sIHtcclxuXHRjb2xvcjogIzU2NjU3YztcclxuXHRmb250LXNpemU6IDIycnB4O1xyXG59XHJcbi5nLXYge1xyXG5cdGNvbG9yOiAjY2ZlMGY1O1xyXG5cdGZvbnQtc2l6ZTogMjhycHg7XHJcblx0bWFyZ2luLXRvcDogNHJweDtcclxufVxyXG4uZy12Lm9rIHtcclxuXHRjb2xvcjogIzI1ZTBiMDtcclxufVxyXG4uZy12LmJhZCB7XHJcblx0Y29sb3I6ICNlMDU5M2E7XHJcbn1cclxuXHJcbi8qIOaMiemSriAqL1xyXG4uYnRuLXJvdyB7XHJcblx0ZGlzcGxheTogZmxleDtcclxuXHRtYXJnaW4tdG9wOiAxMnJweDtcclxufVxyXG4uYnRuLXJvdy13cmFwIHtcclxuXHRmbGV4LXdyYXA6IHdyYXA7XHJcbn1cclxuLmJ0biB7XHJcblx0ZmxleDogMTtcclxuXHR0ZXh0LWFsaWduOiBjZW50ZXI7XHJcblx0Y29sb3I6ICNhZWJmZDY7XHJcblx0Zm9udC1zaXplOiAyNnJweDtcclxuXHRiYWNrZ3JvdW5kOiAjMTUxZDJhO1xyXG5cdGJvcmRlci1yYWRpdXM6IDE2cnB4O1xyXG5cdHBhZGRpbmc6IDIycnB4IDA7XHJcblx0bWFyZ2luLXJpZ2h0OiAxNnJweDtcclxufVxyXG4uYnRuOmxhc3QtY2hpbGQge1xyXG5cdG1hcmdpbi1yaWdodDogMDtcclxufVxyXG4uYnRuLXByaW1hcnkge1xyXG5cdGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMyNWUwYjAsICMxN2E4OGIpO1xyXG5cdGNvbG9yOiAjMDQxMjBlO1xyXG5cdGZvbnQtd2VpZ2h0OiBib2xkO1xyXG59XHJcbi5idG4tZGFuZ2VyIHtcclxuXHRiYWNrZ3JvdW5kOiAjMmExNjE4O1xyXG5cdGNvbG9yOiAjZTA1OTNhO1xyXG59XHJcbi5idG4tc20ge1xyXG5cdHBhZGRpbmc6IDE4cnB4IDA7XHJcblx0Zm9udC1zaXplOiAyNHJweDtcclxuXHRtYXJnaW4tYm90dG9tOiAxMnJweDtcclxufVxyXG5cclxuLyog6Ze06ZqUIGNoaXBzICovXHJcbi5jaGlwcyB7XHJcblx0ZGlzcGxheTogZmxleDtcclxuXHRmbGV4LXdyYXA6IHdyYXA7XHJcblx0bWFyZ2luLWJvdHRvbTogNnJweDtcclxufVxyXG4uY2hpcCB7XHJcblx0Y29sb3I6ICM2ZjdmOTY7XHJcblx0Zm9udC1zaXplOiAyNHJweDtcclxuXHRiYWNrZ3JvdW5kOiAjMTAxNzI1O1xyXG5cdGJvcmRlci1yYWRpdXM6IDE0cnB4O1xyXG5cdHBhZGRpbmc6IDEycnB4IDI0cnB4O1xyXG5cdG1hcmdpbjogMCAxNHJweCAxNHJweCAwO1xyXG5cdGJvcmRlcjogMXJweCBzb2xpZCAjMWEyMzMxO1xyXG59XHJcbi5jaGlwLXNlbCB7XHJcblx0YmFja2dyb3VuZDogIzEwMjQxZjtcclxuXHRjb2xvcjogIzI1ZTBiMDtcclxuXHRib3JkZXItY29sb3I6ICMxYjNiMzU7XHJcbn1cclxuXHJcbi8qIOiuvuWkh+WIl+ihqCAqL1xyXG4uZGV2IHtcclxuXHRkaXNwbGF5OiBmbGV4O1xyXG5cdGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcblx0anVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG5cdGJhY2tncm91bmQ6ICMxMDE3MjU7XHJcblx0Ym9yZGVyLXJhZGl1czogMTZycHg7XHJcblx0cGFkZGluZzogMjBycHg7XHJcblx0bWFyZ2luLXRvcDogMTRycHg7XHJcbn1cclxuLmRldi1ob3ZlciB7XHJcblx0YmFja2dyb3VuZDogIzE2MjAyZjtcclxufVxyXG4uZGV2LWwge1xyXG5cdGRpc3BsYXk6IGZsZXg7XHJcblx0ZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxufVxyXG4uZGV2LW5hbWUge1xyXG5cdGNvbG9yOiAjZGJlNmY1O1xyXG5cdGZvbnQtc2l6ZTogMjZycHg7XHJcbn1cclxuLmRldi1tYWMge1xyXG5cdGNvbG9yOiAjNGM1YTcwO1xyXG5cdGZvbnQtc2l6ZTogMjBycHg7XHJcblx0bWFyZ2luLXRvcDogNHJweDtcclxufVxyXG4uZGV2LXJzc2kge1xyXG5cdGNvbG9yOiAjMjVlMGIwO1xyXG5cdGZvbnQtc2l6ZTogMjJycHg7XHJcbn1cclxuXHJcbi5lbXB0eSB7XHJcblx0Y29sb3I6ICM0YzVhNzA7XHJcblx0Zm9udC1zaXplOiAyMnJweDtcclxuXHR0ZXh0LWFsaWduOiBjZW50ZXI7XHJcblx0cGFkZGluZzogMzBycHggMDtcclxufVxyXG5cclxuLmhpbnQge1xyXG5cdGNvbG9yOiAjM2Y0YzVmO1xyXG5cdGZvbnQtc2l6ZTogMjBycHg7XHJcblx0bGluZS1oZWlnaHQ6IDEuNjtcclxuXHRtYXJnaW4tdG9wOiAxMnJweDtcclxufVxyXG5cclxuLnJlYy1ib3gge1xyXG5cdGJhY2tncm91bmQ6ICMxMjFhMjY7XHJcblx0Ym9yZGVyOiAxcHggc29saWQgIzFkMjgzNztcclxuXHRib3JkZXItcmFkaXVzOiAxMHJweDtcclxuXHRwYWRkaW5nOiAxOHJweCAyMHJweDtcclxuXHRtYXJnaW4tYm90dG9tOiAxNnJweDtcclxuXHRkaXNwbGF5OiBmbGV4O1xyXG5cdGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbn1cclxuLnJlYy1uYW1lIHtcclxuXHRjb2xvcjogI2RjZTZmMjtcclxuXHRmb250LXNpemU6IDMwcnB4O1xyXG5cdGZvbnQtd2VpZ2h0OiA2MDA7XHJcblx0d29yZC1icmVhazogYnJlYWstYWxsO1xyXG59XHJcbi5yZWMtbWV0YSB7XHJcblx0Y29sb3I6ICM1NDYzN2E7XHJcblx0Zm9udC1zaXplOiAyMHJweDtcclxuXHRtYXJnaW4tdG9wOiA4cnB4O1xyXG59XHJcbi5yZWMtZXJyIHtcclxuXHRiYWNrZ3JvdW5kOiAjMmExNzE4O1xyXG5cdGJvcmRlcjogMXB4IHNvbGlkICM0YTIyMjQ7XHJcblx0Ym9yZGVyLXJhZGl1czogMTBycHg7XHJcblx0cGFkZGluZzogMTRycHggMThycHg7XHJcblx0bWFyZ2luLWJvdHRvbTogMTZycHg7XHJcbn1cclxuLnJlYy1lcnItdCB7XHJcblx0Y29sb3I6ICNmZjhhODA7XHJcblx0Zm9udC1zaXplOiAyMXJweDtcclxuXHRsaW5lLWhlaWdodDogMS41O1xyXG59XHJcbi5yZWMtbGl2ZSB7XHJcblx0Y29sb3I6ICMyNWUwYjA7XHJcbn1cclxuLnJhdy1ib3gge1xyXG5cdGJhY2tncm91bmQ6ICMwYTEwMTg7XHJcblx0Ym9yZGVyOiAxcHggZGFzaGVkICMyNDMwNDQ7XHJcblx0Ym9yZGVyLXJhZGl1czogOHJweDtcclxuXHRwYWRkaW5nOiAxMnJweDtcclxuXHRtYXJnaW4tdG9wOiAxMnJweDtcclxufVxyXG4ucmF3LXQge1xyXG5cdGNvbG9yOiAjNGRhM2ZmO1xyXG5cdGZvbnQtc2l6ZTogMThycHg7XHJcblx0Zm9udC1mYW1pbHk6IG1vbm9zcGFjZTtcclxuXHRsaW5lLWhlaWdodDogMS43O1xyXG5cdHdvcmQtYnJlYWs6IGJyZWFrLWFsbDtcclxufVxyXG5cclxuLmZvb3Qge1xyXG5cdGRpc3BsYXk6IGZsZXg7XHJcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHRqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuXHRwYWRkaW5nOiAyMHJweCAwIDEwcnB4O1xyXG59XHJcbi5mb290LXQge1xyXG5cdGNvbG9yOiAjM2Y0YzVmO1xyXG5cdGZvbnQtc2l6ZTogMjJycHg7XHJcblx0cGFkZGluZzogMCAxNnJweDtcclxufVxyXG4uZm9vdC1zZXAge1xyXG5cdGNvbG9yOiAjMjMyYzNhO1xyXG5cdGZvbnQtc2l6ZTogMjJycHg7XHJcbn1cclxuPC9zdHlsZT5cclxuIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///11\n");

/***/ }),
/* 12 */
/*!**********************************************************!*\
  !*** ./node_modules/@babel/runtime/regenerator/index.js ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! @babel/runtime/helpers/typeof */ 4);
// TODO(Babel 8): Remove this file.

var runtime = __webpack_require__(/*! ../helpers/regeneratorRuntime */ 13)();
module.exports = runtime;

// Copied from https://github.com/facebook/regenerator/blob/main/packages/runtime/runtime.js#L736=
try {
  regeneratorRuntime = runtime;
} catch (accidentalStrictMode) {
  if ((typeof globalThis === "undefined" ? "undefined" : _typeof(globalThis)) === "object") {
    globalThis.regeneratorRuntime = runtime;
  } else {
    Function("r", "regeneratorRuntime = r")(runtime);
  }
}

/***/ }),
/* 13 */
/*!*******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/regeneratorRuntime.js ***!
  \*******************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ./typeof.js */ 4)["default"];
function _regeneratorRuntime() {
  "use strict";

  /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */
  module.exports = _regeneratorRuntime = function _regeneratorRuntime() {
    return e;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports;
  var t,
    e = {},
    r = Object.prototype,
    n = r.hasOwnProperty,
    o = Object.defineProperty || function (t, e, r) {
      t[e] = r.value;
    },
    i = "function" == typeof Symbol ? Symbol : {},
    a = i.iterator || "@@iterator",
    c = i.asyncIterator || "@@asyncIterator",
    u = i.toStringTag || "@@toStringTag";
  function define(t, e, r) {
    return Object.defineProperty(t, e, {
      value: r,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }), t[e];
  }
  try {
    define({}, "");
  } catch (t) {
    define = function define(t, e, r) {
      return t[e] = r;
    };
  }
  function wrap(t, e, r, n) {
    var i = e && e.prototype instanceof Generator ? e : Generator,
      a = Object.create(i.prototype),
      c = new Context(n || []);
    return o(a, "_invoke", {
      value: makeInvokeMethod(t, r, c)
    }), a;
  }
  function tryCatch(t, e, r) {
    try {
      return {
        type: "normal",
        arg: t.call(e, r)
      };
    } catch (t) {
      return {
        type: "throw",
        arg: t
      };
    }
  }
  e.wrap = wrap;
  var h = "suspendedStart",
    l = "suspendedYield",
    f = "executing",
    s = "completed",
    y = {};
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}
  var p = {};
  define(p, a, function () {
    return this;
  });
  var d = Object.getPrototypeOf,
    v = d && d(d(values([])));
  v && v !== r && n.call(v, a) && (p = v);
  var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p);
  function defineIteratorMethods(t) {
    ["next", "throw", "return"].forEach(function (e) {
      define(t, e, function (t) {
        return this._invoke(e, t);
      });
    });
  }
  function AsyncIterator(t, e) {
    function invoke(r, o, i, a) {
      var c = tryCatch(t[r], t, o);
      if ("throw" !== c.type) {
        var u = c.arg,
          h = u.value;
        return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) {
          invoke("next", t, i, a);
        }, function (t) {
          invoke("throw", t, i, a);
        }) : e.resolve(h).then(function (t) {
          u.value = t, i(u);
        }, function (t) {
          return invoke("throw", t, i, a);
        });
      }
      a(c.arg);
    }
    var r;
    o(this, "_invoke", {
      value: function value(t, n) {
        function callInvokeWithMethodAndArg() {
          return new e(function (e, r) {
            invoke(t, n, e, r);
          });
        }
        return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
      }
    });
  }
  function makeInvokeMethod(e, r, n) {
    var o = h;
    return function (i, a) {
      if (o === f) throw Error("Generator is already running");
      if (o === s) {
        if ("throw" === i) throw a;
        return {
          value: t,
          done: !0
        };
      }
      for (n.method = i, n.arg = a;;) {
        var c = n.delegate;
        if (c) {
          var u = maybeInvokeDelegate(c, n);
          if (u) {
            if (u === y) continue;
            return u;
          }
        }
        if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) {
          if (o === h) throw o = s, n.arg;
          n.dispatchException(n.arg);
        } else "return" === n.method && n.abrupt("return", n.arg);
        o = f;
        var p = tryCatch(e, r, n);
        if ("normal" === p.type) {
          if (o = n.done ? s : l, p.arg === y) continue;
          return {
            value: p.arg,
            done: n.done
          };
        }
        "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg);
      }
    };
  }
  function maybeInvokeDelegate(e, r) {
    var n = r.method,
      o = e.iterator[n];
    if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y;
    var i = tryCatch(o, e.iterator, r.arg);
    if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y;
    var a = i.arg;
    return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y);
  }
  function pushTryEntry(t) {
    var e = {
      tryLoc: t[0]
    };
    1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e);
  }
  function resetTryEntry(t) {
    var e = t.completion || {};
    e.type = "normal", delete e.arg, t.completion = e;
  }
  function Context(t) {
    this.tryEntries = [{
      tryLoc: "root"
    }], t.forEach(pushTryEntry, this), this.reset(!0);
  }
  function values(e) {
    if (e || "" === e) {
      var r = e[a];
      if (r) return r.call(e);
      if ("function" == typeof e.next) return e;
      if (!isNaN(e.length)) {
        var o = -1,
          i = function next() {
            for (; ++o < e.length;) {
              if (n.call(e, o)) return next.value = e[o], next.done = !1, next;
            }
            return next.value = t, next.done = !0, next;
          };
        return i.next = i;
      }
    }
    throw new TypeError(_typeof(e) + " is not iterable");
  }
  return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", {
    value: GeneratorFunctionPrototype,
    configurable: !0
  }), o(GeneratorFunctionPrototype, "constructor", {
    value: GeneratorFunction,
    configurable: !0
  }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) {
    var e = "function" == typeof t && t.constructor;
    return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name));
  }, e.mark = function (t) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t;
  }, e.awrap = function (t) {
    return {
      __await: t
    };
  }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () {
    return this;
  }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) {
    void 0 === i && (i = Promise);
    var a = new AsyncIterator(wrap(t, r, n, o), i);
    return e.isGeneratorFunction(r) ? a : a.next().then(function (t) {
      return t.done ? t.value : a.next();
    });
  }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () {
    return this;
  }), define(g, "toString", function () {
    return "[object Generator]";
  }), e.keys = function (t) {
    var e = Object(t),
      r = [];
    for (var n in e) {
      r.push(n);
    }
    return r.reverse(), function next() {
      for (; r.length;) {
        var t = r.pop();
        if (t in e) return next.value = t, next.done = !1, next;
      }
      return next.done = !0, next;
    };
  }, e.values = values, Context.prototype = {
    constructor: Context,
    reset: function reset(e) {
      if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) {
        "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t);
      }
    },
    stop: function stop() {
      this.done = !0;
      var t = this.tryEntries[0].completion;
      if ("throw" === t.type) throw t.arg;
      return this.rval;
    },
    dispatchException: function dispatchException(e) {
      if (this.done) throw e;
      var r = this;
      function handle(n, o) {
        return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o;
      }
      for (var o = this.tryEntries.length - 1; o >= 0; --o) {
        var i = this.tryEntries[o],
          a = i.completion;
        if ("root" === i.tryLoc) return handle("end");
        if (i.tryLoc <= this.prev) {
          var c = n.call(i, "catchLoc"),
            u = n.call(i, "finallyLoc");
          if (c && u) {
            if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
            if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
          } else if (c) {
            if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
          } else {
            if (!u) throw Error("try statement without catch or finally");
            if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
          }
        }
      }
    },
    abrupt: function abrupt(t, e) {
      for (var r = this.tryEntries.length - 1; r >= 0; --r) {
        var o = this.tryEntries[r];
        if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
          var i = o;
          break;
        }
      }
      i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null);
      var a = i ? i.completion : {};
      return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a);
    },
    complete: function complete(t, e) {
      if ("throw" === t.type) throw t.arg;
      return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y;
    },
    finish: function finish(t) {
      for (var e = this.tryEntries.length - 1; e >= 0; --e) {
        var r = this.tryEntries[e];
        if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y;
      }
    },
    "catch": function _catch(t) {
      for (var e = this.tryEntries.length - 1; e >= 0; --e) {
        var r = this.tryEntries[e];
        if (r.tryLoc === t) {
          var n = r.completion;
          if ("throw" === n.type) {
            var o = n.arg;
            resetTryEntry(r);
          }
          return o;
        }
      }
      throw Error("illegal catch attempt");
    },
    delegateYield: function delegateYield(e, r, n) {
      return this.delegate = {
        iterator: values(e),
        resultName: r,
        nextLoc: n
      }, "next" === this.method && (this.arg = t), y;
    }
  }, e;
}
module.exports = _regeneratorRuntime, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 14 */
/*!*****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/asyncToGenerator.js ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
  try {
    var info = gen[key](arg);
    var value = info.value;
  } catch (error) {
    reject(error);
    return;
  }
  if (info.done) {
    resolve(value);
  } else {
    Promise.resolve(value).then(_next, _throw);
  }
}
function _asyncToGenerator(fn) {
  return function () {
    var self = this,
      args = arguments;
    return new Promise(function (resolve, reject) {
      var gen = fn.apply(self, args);
      function _next(value) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
      }
      function _throw(err) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
      }
      _next(undefined);
    });
  };
}
module.exports = _asyncToGenerator, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 15 */
/*!********************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/common/protocol.js ***!
  \********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.UUID_TX = exports.UUID_SERVICE = exports.UUID_RX = void 0;\nexports.buildFrame = buildFrame;\nexports.clearPayload = clearPayload;\nexports.crc16 = crc16;\nexports.decodeAck = decodeAck;\nexports.decodeData = decodeData;\nexports.macToKey = macToKey;\nexports.parseStream = parseStream;\nexports.readPayload = readPayload;\n/**\n * 电瞳 WattEye —— 控控乐 YM-1S 蓝牙计量插座协议实现\n *\n * 全部常量与算法均来自实测抓包逆推，已用 417 条样本 + 5 条命令逐字节验证。\n *\n * 协议四层：\n *   1. 整帧 XOR key（key = MAC 六字节之和 & 0xFF）\n *   2. 帧结构  EC ED | len(2,大端) | payload | CRC16(2,大端)\n *      CRC16: 反射, init=0x012F, poly=0x3DF3, 只算 payload\n *   3. payload 每字节 XOR 0x8C\n *   4. 32 字节数据帧末字节 = 前 31 字节累加和 & 0xFF\n */\n\nvar UUID_SERVICE = '49535343-FE7D-4AE5-8FA9-9FAFD205E455';\nexports.UUID_SERVICE = UUID_SERVICE;\nvar UUID_TX = '49535343-1E4D-4BD9-BA61-23C647249616'; // 设备→手机 notify\nexports.UUID_TX = UUID_TX;\nvar UUID_RX = '49535343-8841-43F4-A8D4-ECBE34729BB3'; // 手机→设备 write\nexports.UUID_RX = UUID_RX;\nvar PAYLOAD_XOR = 0x8C;\nvar CRC_INIT = 0x012F;\nvar CRC_POLY = 0x3DF3;\n\n/** MAC 字符串 → 帧混淆密钥（六字节累加取低 8 位） */\nfunction macToKey(mac) {\n  if (!mac) return 0x67;\n  var parts = String(mac).split(':');\n  if (parts.length !== 6) return 0x67;\n  var sum = 0;\n  for (var i = 0; i < 6; i++) {\n    var v = parseInt(parts[i], 16);\n    if (isNaN(v)) return 0x67;\n    sum += v;\n  }\n  return sum & 0xFF;\n}\n\n/** CRC16 反射算法，只算 payload */\nfunction crc16(data) {\n  var c = CRC_INIT;\n  for (var i = 0; i < data.length; i++) {\n    c ^= data[i];\n    for (var k = 0; k < 8; k++) {\n      c = c & 1 ? c >> 1 ^ CRC_POLY : c >> 1;\n    }\n  }\n  return c & 0xFFFF;\n}\n\n/** payload(线上形态) → 完整线上字节（已 XOR key），可直接写特征值 */\nfunction buildFrame(payload, key) {\n  var len = payload.length;\n  var body = [0xEC, 0xED, len >> 8 & 0xFF, len & 0xFF];\n  for (var i = 0; i < len; i++) {\n    body.push(payload[i]);\n  }\n  var c = crc16(payload);\n  body.push(c >> 8 & 0xFF, c & 0xFF);\n  var out = new Uint8Array(body.length);\n  for (var _i = 0; _i < body.length; _i++) {\n    out[_i] = body[_i] ^ key;\n  }\n  return out;\n}\n\n/** 读数命令 payload */\nfunction readPayload() {\n  return [0x83, 0x8B, 0x83];\n}\n\n/**\n * 清零命令 payload\n * 解 0x8C 后结构: 00 05 [k] [~k] 0F   (k ⊕ ~k = 0xFF)\n * @param {'money'|'time'|'energy'|'all'} kind\n */\nfunction clearPayload(kind) {\n  var K = {\n    money: 0x04,\n    time: 0x05,\n    energy: 0x06,\n    all: 0x07\n  };\n  var k = K[kind];\n  if (k === undefined) throw new Error('未知清零类型: ' + kind);\n  return [0x8C, 0x89, 0x8C ^ k, 0x8C ^ (k ^ 0xFF), 0x83];\n}\n\n/**\n * 从字节流中切出完整帧\n * @returns {{frames: Array<{payload:number[], len:number}>, rest: Uint8Array}}\n */\nfunction parseStream(buf, key) {\n  var frames = [];\n  var n = buf.length;\n  var i = 0;\n  while (i + 4 <= n) {\n    if ((buf[i] ^ key) === 0xEC && (buf[i + 1] ^ key) === 0xED) {\n      var len = (buf[i + 2] ^ key) << 8 | buf[i + 3] ^ key;\n      if (len > 0 && len < 200) {\n        // 关键：帧还没收完整时必须原样保留帧头，等下一包补齐。\n        // 若继续往后扫，帧头会被丢掉，后面的分包永远凑不成一帧。\n        if (i + len + 6 > n) break;\n        var raw = [];\n        for (var k = 0; k < len + 6; k++) {\n          raw.push(buf[i + k] ^ key);\n        }\n        var payloadRaw = raw.slice(4, 4 + len);\n        var crcGot = raw[4 + len] << 8 | raw[5 + len];\n        if (crcGot === crc16(payloadRaw)) {\n          frames.push({\n            payload: payloadRaw.map(function (b) {\n              return b ^ PAYLOAD_XOR;\n            }),\n            len: len\n          });\n          i += len + 6;\n          continue;\n        }\n      }\n    }\n    i++;\n  }\n  return {\n    frames: frames,\n    rest: buf.slice(i)\n  };\n}\nfunction u16(p, o) {\n  return p[o] << 8 | p[o + 1];\n}\n\n/** 解码 32 字节数据帧 */\nfunction decodeData(p) {\n  if (!p || p.length !== 32) return null;\n  var sum = 0;\n  for (var i = 0; i < 31; i++) {\n    sum += p[i];\n  }\n  var chkOk = (sum & 0xFF) === p[31];\n  var power = u16(p, 11) / 10;\n  var volt = u16(p, 13) / 10;\n  var amp = u16(p, 15) / 1000;\n  // 电量是 16 位：b5 高位、b6 低位。只取 b6 会在 655.35 kWh 处回卷（实测已见 b5 进位）\n  var devKwh = u16(p, 5) / 100;\n  // 时长是 16 位分钟：b9 高位、b10 低位\n  var devMin = u16(p, 9);\n  return {\n    chkOk: chkOk,\n    power: power,\n    volt: volt,\n    amp: amp,\n    pfDev: p[17] / 100,\n    // 设备上报功率因数，b17/100，实测 0.95\n    pfCalc: volt > 10 && amp > 0.001 ? power / (volt * amp) : 0,\n    // 按 P/(U·I) 现算，只作互检\n    pfLocal: volt > 10 && amp > 0.001 ? power / (volt * amp) : 0,\n    // 兼容旧引用\n    alarmW: u16(p, 18),\n    price: u16(p, 22) / 100,\n    devKwh: devKwh,\n    devMin: devMin,\n    devMoney: p[27] * 0.01,\n    // 8 位、2.55 元回卷、派生量，仅参考\n    b0: p[0],\n    b1: p[1],\n    b17: p[17],\n    b30: p[30],\n    b31: p[31],\n    raw: p\n  };\n}\n\n/** 解码 16 字节清零应答 */\nfunction decodeAck(p) {\n  if (!p || p.length !== 16) return null;\n  var sum = 0;\n  for (var i = 0; i < 15; i++) {\n    sum += p[i];\n  }\n  return {\n    chkOk: (sum & 0xFF) === p[15],\n    minutes: p[9],\n    money: p[13] * 0.01,\n    raw: p\n  };\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vY29tbW9uL3Byb3RvY29sLmpzIl0sIm5hbWVzIjpbIlVVSURfU0VSVklDRSIsIlVVSURfVFgiLCJVVUlEX1JYIiwiUEFZTE9BRF9YT1IiLCJDUkNfSU5JVCIsIkNSQ19QT0xZIiwibWFjVG9LZXkiLCJtYWMiLCJwYXJ0cyIsIlN0cmluZyIsInNwbGl0IiwibGVuZ3RoIiwic3VtIiwiaSIsInYiLCJwYXJzZUludCIsImlzTmFOIiwiY3JjMTYiLCJkYXRhIiwiYyIsImsiLCJidWlsZEZyYW1lIiwicGF5bG9hZCIsImtleSIsImxlbiIsImJvZHkiLCJwdXNoIiwib3V0IiwiVWludDhBcnJheSIsInJlYWRQYXlsb2FkIiwiY2xlYXJQYXlsb2FkIiwia2luZCIsIksiLCJtb25leSIsInRpbWUiLCJlbmVyZ3kiLCJhbGwiLCJ1bmRlZmluZWQiLCJFcnJvciIsInBhcnNlU3RyZWFtIiwiYnVmIiwiZnJhbWVzIiwibiIsInJhdyIsInBheWxvYWRSYXciLCJzbGljZSIsImNyY0dvdCIsIm1hcCIsImIiLCJyZXN0IiwidTE2IiwicCIsIm8iLCJkZWNvZGVEYXRhIiwiY2hrT2siLCJwb3dlciIsInZvbHQiLCJhbXAiLCJkZXZLd2giLCJkZXZNaW4iLCJwZkRldiIsInBmQ2FsYyIsInBmTG9jYWwiLCJhbGFybVciLCJwcmljZSIsImRldk1vbmV5IiwiYjAiLCJiMSIsImIxNyIsImIzMCIsImIzMSIsImRlY29kZUFjayIsIm1pbnV0ZXMiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVPLElBQU1BLFlBQVksR0FBRyxzQ0FBc0M7QUFBQTtBQUMzRCxJQUFNQyxPQUFPLEdBQUcsc0NBQXNDLEVBQUM7QUFBQTtBQUN2RCxJQUFNQyxPQUFPLEdBQUcsc0NBQXNDLEVBQUM7QUFBQTtBQUU5RCxJQUFNQyxXQUFXLEdBQUcsSUFBSTtBQUN4QixJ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Q0FBQztBQUNIIiwiZmlsZSI6IjE1LmpzIiwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiDnlLXnnrMgV2F0dEV5ZSDigJTigJQg5o6n5o6n5LmQIFlNLTFTIOiTneeJmeiuoemHj+aPkuW6p+WNj+iuruWunueOsFxuICpcbiAqIOWFqOmDqOW4uOmHj+S4jueul+azleWdh+adpeiHquWunua1i+aKk+WMhemAhuaOqO+8jOW3sueUqCA0MTcg5p2h5qC35pysICsgNSDmnaHlkb3ku6TpgJDlrZfoioLpqozor4HjgIJcbiAqXG4gKiDljY/orq7lm5vlsYLvvJpcbiAqICAgMS4g5pW05binIFhPUiBrZXnvvIhrZXkgPSBNQUMg5YWt5a2X6IqC5LmL5ZKMICYgMHhGRu+8iVxuICogICAyLiDluKfnu5PmnoQgIEVDIEVEIHwgbGVuKDIs5aSn56uvKSB8IHBheWxvYWQgfCBDUkMxNigyLOWkp+errylcbiAqICAgICAgQ1JDMTY6IOWPjeWwhCwgaW5pdD0weDAxMkYsIHBvbHk9MHgzREYzLCDlj6rnrpcgcGF5bG9hZFxuICogICAzLiBwYXlsb2FkIOavj+Wtl+iKgiBYT1IgMHg4Q1xuICogICA0LiAzMiDlrZfoioLmlbDmja7luKfmnKvlrZfoioIgPSDliY0gMzEg5a2X6IqC57Sv5Yqg5ZKMICYgMHhGRlxuICovXG5cbmV4cG9ydCBjb25zdCBVVUlEX1NFUlZJQ0UgPSAnNDk1MzUzNDMtRkU3RC00QUU1LThGQTktOUZBRkQyMDVFNDU1J1xuZXhwb3J0IGNvbnN0IFVVSURfVFggPSAnNDk1MzUzNDMtMUU0RC00QkQ5LUJBNjEtMjNDNjQ3MjQ5NjE2JyAvLyDorr7lpIfihpLmiYvmnLogbm90aWZ5XG5leHBvcnQgY29uc3QgVVVJRF9SWCA9ICc0OTUzNTM0My04ODQxLTQzRjQtQThENC1FQ0JFMzQ3MjlCQjMnIC8vIOaJi+acuuKGkuiuvuWkhyB3cml0ZVxuXG5jb25zdCBQQVlMT0FEX1hPUiA9IDB4OENcbmNvbnN0IENSQ19JTklUID0gMHgwMTJGXG5jb25zdCBDUkNfUE9MWSA9IDB4M0RGM1xuXG4vKiogTUFDIOWtl+espuS4siDihpIg5bin5re35reG5a+G6ZKl77yI5YWt5a2X6IqC57Sv5Yqg5Y+W5L2OIDgg5L2N77yJICovXG5leHBvcnQgZnVuY3Rpb24gbWFjVG9LZXkobWFjKSB7XG4gIGlmICghbWFjKSByZXR1cm4gMHg2N1xuICBjb25zdCBwYXJ0cyA9IFN0cmluZyhtYWMpLnNwbGl0KCc6JylcbiAgaWYgKHBhcnRzLmxlbmd0aCAhPT0gNikgcmV0dXJuIDB4NjdcbiAgbGV0IHN1bSA9IDBcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICBjb25zdCB2ID0gcGFyc2VJbnQocGFydHNbaV0sIDE2KVxuICAgIGlmIChpc05hTih2KSkgcmV0dXJuIDB4NjdcbiAgICBzdW0gKz0gdlxuICB9XG4gIHJldHVybiBzdW0gJiAweEZGXG59XG5cbi8qKiBDUkMxNiDlj43lsITnrpfms5XvvIzlj6rnrpcgcGF5bG9hZCAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyYzE2KGRhdGEpIHtcbiAgbGV0IGMgPSBDUkNfSU5JVFxuICBmb3IgKGxldCBpID0gMDsgaSA8IGRhdGEubGVuZ3RoOyBpKyspIHtcbiAgICBjIF49IGRhdGFbaV1cbiAgICBmb3IgKGxldCBrID0gMDsgayA8IDg7IGsrKykge1xuICAgICAgYyA9IChjICYgMSkgPyAoKGMgPj4gMSkgXiBDUkNfUE9MWSkgOiAoYyA+PiAxKVxuICAgIH1cbiAgfVxuICByZXR1cm4gYyAmIDB4RkZGRlxufVxuXG4vKiogcGF5bG9hZCjnur/kuIrlvaLmgIEpIOKGkiDlrozmlbTnur/kuIrlrZfoioLvvIjlt7IgWE9SIGtlee+8ie+8jOWPr+ebtOaOpeWGmeeJueW+geWAvCAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkRnJhbWUocGF5bG9hZCwga2V5KSB7XG4gIGNvbnN0IGxlbiA9IHBheWxvYWQubGVuZ3RoXG4gIGNvbnN0IGJvZHkgPSBbMHhFQywgMHhFRCwgKGxlbiA+PiA4KSAmIDB4RkYsIGxlbiAmIDB4RkZdXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIGJvZHkucHVzaChwYXlsb2FkW2ldKVxuICBjb25zdCBjID0gY3JjMTYocGF5bG9hZClcbiAgYm9keS5wdXNoKChjID4+IDgpICYgMHhGRiwgYyAmIDB4RkYpXG4gIGNvbnN0IG91dCA9IG5ldyBVaW50OEFycmF5KGJvZHkubGVuZ3RoKVxuICBmb3IgKGxldCBpID0gMDsgaSA8IGJvZHkubGVuZ3RoOyBpKyspIG91dFtpXSA9IGJvZHlbaV0gXiBrZXlcbiAgcmV0dXJuIG91dFxufVxuXG4vKiog6K+75pWw5ZG95LukIHBheWxvYWQgKi9cbmV4cG9ydCBmdW5jdGlvbiByZWFkUGF5bG9hZCgpIHtcbiAgcmV0dXJuIFsweDgzLCAweDhCLCAweDgzXVxufVxuXG4vKipcbiAqIOa4hembtuWRveS7pCBwYXlsb2FkXG4gKiDop6MgMHg4QyDlkI7nu5PmnoQ6IDAwIDA1IFtrXSBbfmtdIDBGICAgKGsg4oqVIH5rID0gMHhGRilcbiAqIEBwYXJhbSB7J21vbmV5J3wndGltZSd8J2VuZXJneSd8J2FsbCd9IGtpbmRcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNsZWFyUGF5bG9hZChraW5kKSB7XG4gIGNvbnN0IEsgPSB7IG1vbmV5OiAweDA0LCB0aW1lOiAweDA1LCBlbmVyZ3k6IDB4MDYsIGFsbDogMHgwNyB9XG4gIGNvbnN0IGsgPSBLW2tpbmRdXG4gIGlmIChrID09PSB1bmRlZmluZWQpIHRocm93IG5ldyBFcnJvcign5pyq55+l5riF6Zu257G75Z6LOiAnICsga2luZClcbiAgcmV0dXJuIFsweDhDLCAweDg5LCAweDhDIF4gaywgMHg4QyBeIChrIF4gMHhGRiksIDB4ODNdXG59XG5cbi8qKlxuICog5LuO5a2X6IqC5rWB5Lit5YiH5Ye65a6M5pW05binXG4gKiBAcmV0dXJucyB7e2ZyYW1lczogQXJyYXk8e3BheWxvYWQ6bnVtYmVyW10sIGxlbjpudW1iZXJ9PiwgcmVzdDogVWludDhBcnJheX19XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZVN0cmVhbShidWYsIGtleSkge1xuXHRjb25zdCBmcmFtZXMgPSBbXVxuXHRjb25zdCBuID0gYnVmLmxlbmd0aFxuXHRsZXQgaSA9IDBcblx0d2hpbGUgKGkgKyA0IDw9IG4pIHtcblx0XHRpZiAoKGJ1ZltpXSBeIGtleSkgPT09IDB4RUMgJiYgKGJ1ZltpICsgMV0gXiBrZXkpID09PSAweEVEKSB7XG5cdFx0XHRjb25zdCBsZW4gPSAoKGJ1ZltpICsgMl0gXiBrZXkpIDw8IDgpIHwgKGJ1ZltpICsgM10gXiBrZXkpXG5cdFx0XHRpZiAobGVuID4gMCAmJiBsZW4gPCAyMDApIHtcblx0XHRcdFx0Ly8g5YWz6ZSu77ya5bin6L+Y5rKh5pS25a6M5pW05pe25b+F6aG75Y6f5qC35L+d55WZ5bin5aS077yM562J5LiL5LiA5YyF6KGl6b2Q44CCXG5cdFx0XHRcdC8vIOiLpee7p+e7reW+gOWQjuaJq++8jOW4p+WktOS8muiiq+S4ouaOie+8jOWQjumdoueahOWIhuWMheawuOi/nOWHkeS4jeaIkOS4gOW4p+OAglxuXHRcdFx0XHRpZiAoaSArIGxlbiArIDYgPiBuKSBicmVha1xuXHRcdFx0XHRjb25zdCByYXcgPSBbXVxuXHRcdFx0XHRmb3IgKGxldCBrID0gMDsgayA8IGxlbiArIDY7IGsrKykgcmF3LnB1c2goYnVmW2kgKyBrXSBeIGtleSlcblx0XHRcdFx0Y29uc3QgcGF5bG9hZFJhdyA9IHJhdy5zbGljZSg0LCA0ICsgbGVuKVxuXHRcdFx0XHRjb25zdCBjcmNHb3QgPSAocmF3WzQgKyBsZW5dIDw8IDgpIHwgcmF3WzUgKyBsZW5dXG5cdFx0XHRcdGlmIChjcmNHb3QgPT09IGNyYzE2KHBheWxvYWRSYXcpKSB7XG5cdFx0XHRcdFx0ZnJhbWVzLnB1c2goeyBwYXlsb2FkOiBwYXlsb2FkUmF3Lm1hcChiID0+IGIgXiBQQVlMT0FEX1hPUiksIGxlbiB9KVxuXHRcdFx0XHRcdGkgKz0gbGVuICsgNlxuXHRcdFx0XHRcdGNvbnRpbnVlXG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdFx0aSsrXG5cdH1cblx0cmV0dXJuIHsgZnJhbWVzLCByZXN0OiBidWYuc2xpY2UoaSkgfVxufVxuXG5mdW5jdGlvbiB1MTYocCwgbykge1xuICByZXR1cm4gKHBbb10gPDwgOCkgfCBwW28gKyAxXVxufVxuXG4vKiog6Kej56CBIDMyIOWtl+iKguaVsOaNruW4pyAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlY29kZURhdGEocCkge1xuICBpZiAoIXAgfHwgcC5sZW5ndGggIT09IDMyKSByZXR1cm4gbnVsbFxuICBsZXQgc3VtID0gMFxuICBmb3IgKGxldCBpID0gMDsgaSA8IDMxOyBpKyspIHN1bSArPSBwW2ldXG4gIGNvbnN0IGNoa09rID0gKHN1bSAmIDB4RkYpID09PSBwWzMxXVxuICBjb25zdCBwb3dlciA9IHUxNihwLCAxMSkgLyAxMFxuICBjb25zdCB2b2x0ID0gdTE2KHAsIDEzKSAvIDEwXG4gIGNvbnN0IGFtcCA9IHUxNihwLCAxNSkgLyAxMDAwXG4gIC8vIOeUtemHj+aYryAxNiDkvY3vvJpiNSDpq5jkvY3jgIFiNiDkvY7kvY3jgILlj6rlj5YgYjYg5Lya5ZyoIDY1NS4zNSBrV2gg5aSE5Zue5Y2377yI5a6e5rWL5bey6KeBIGI1IOi/m+S9je+8iVxuICBjb25zdCBkZXZLd2ggPSB1MTYocCwgNSkgLyAxMDBcbiAgLy8g5pe26ZW/5pivIDE2IOS9jeWIhumSn++8mmI5IOmrmOS9jeOAgWIxMCDkvY7kvY1cbiAgY29uc3QgZGV2TWluID0gdTE2KHAsIDkpXG4gIHJldHVybiB7XG4gICAgY2hrT2ssXG4gICAgcG93ZXIsXG4gICAgdm9sdCxcbiAgICBhbXAsXG4gICAgcGZEZXY6IHBbMTddIC8gMTAwLCAgIC8vIOiuvuWkh+S4iuaKpeWKn+eOh+WboOaVsO+8jGIxNy8xMDDvvIzlrp7mtYsgMC45NVxuICAgIHBmQ2FsYzogdm9sdCA+IDEwICYmIGFtcCA+IDAuMDAxID8gcG93ZXIgLyAodm9sdCAqIGFtcCkgOiAwLCAvLyDmjIkgUC8oVcK3SSkg546w566X77yM5Y+q5L2c5LqS5qOAXG4gICAgcGZMb2NhbDogdm9sdCA+IDEwICYmIGFtcCA+IDAuMDAxID8gcG93ZXIgLyAodm9sdCAqIGFtcCkgOiAwLCAvLyDlhbzlrrnml6flvJXnlKhcbiAgICBhbGFybVc6IHUxNihwLCAxOCksXG4gICAgcHJpY2U6IHUxNihwLCAyMikgLyAxMDAsXG4gICAgZGV2S3doLFxuICAgIGRldk1pbixcbiAgICBkZXZNb25leTogcFsyN10gKiAwLjAxLCAvLyA4IOS9jeOAgTIuNTUg5YWD5Zue5Y2344CB5rS+55Sf6YeP77yM5LuF5Y+C6ICDXG4gICAgYjA6IHBbMF0sIGIxOiBwWzFdLCBiMTc6IHBbMTddLCBiMzA6IHBbMzBdLCBiMzE6IHBbMzFdLFxuICAgIHJhdzogcFxuICB9XG59XG5cbi8qKiDop6PnoIEgMTYg5a2X6IqC5riF6Zu25bqU562UICovXG5leHBvcnQgZnVuY3Rpb24gZGVjb2RlQWNrKHApIHtcbiAgaWYgKCFwIHx8IHAubGVuZ3RoICE9PSAxNikgcmV0dXJuIG51bGxcbiAgbGV0IHN1bSA9IDBcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAxNTsgaSsrKSBzdW0gKz0gcFtpXVxuICByZXR1cm4ge1xuICAgIGNoa09rOiAoc3VtICYgMHhGRikgPT09IHBbMTVdLFxuICAgIG1pbnV0ZXM6IHBbOV0sXG4gICAgbW9uZXk6IHBbMTNdICogMC4wMSxcbiAgICByYXc6IHBcbiAgfVxufSJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///15\n");

/***/ }),
/* 16 */
/*!***************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/common/ble.js ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.abToArr = abToArr;\nexports.arrToAB = arrToAB;\nexports.closeAdapter = closeAdapter;\nexports.connect = connect;\nexports.disconnect = disconnect;\nexports.initAdapter = initAdapter;\nexports.lastInfo = lastInfo;\nexports.startScan = startScan;\nexports.stopScan = stopScan;\nexports.write = write;\nvar _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 12));\nvar _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 14));\nvar _protocol = __webpack_require__(/*! ./protocol.js */ 15);\n/**\n * 电瞳 WattEye —— BLE 封装（uni-app App 端）\n *\n * 设备无需配对，直连即可。\n */\n\nvar _deviceId = '';\nvar _serviceId = '';\nvar _txId = '';\nvar _rxId = '';\nvar _mtu = 23;\nvar _notifyCb = null;\nvar _foundCb = null;\nvar _listening = false;\n\n/** 把 uni 返回的 ArrayBuffer 转成普通数组 */\nfunction abToArr(ab) {\n  var u8 = new Uint8Array(ab);\n  var out = new Array(u8.length);\n  for (var i = 0; i < u8.length; i++) {\n    out[i] = u8[i];\n  }\n  return out;\n}\n\n/** 普通数组转 ArrayBuffer（写特征值用） */\nfunction arrToAB(arr) {\n  var ab = new ArrayBuffer(arr.length);\n  var dv = new DataView(ab);\n  for (var i = 0; i < arr.length; i++) {\n    dv.setUint8(i, arr[i]);\n  }\n  return ab;\n}\nfunction eqUuid(a, b) {\n  return String(a || '').toUpperCase() === String(b || '').toUpperCase();\n}\nfunction lastInfo() {\n  return {\n    deviceId: _deviceId,\n    serviceId: _serviceId,\n    txId: _txId,\n    rxId: _rxId,\n    mtu: _mtu\n  };\n}\n\n/** 打开蓝牙适配器 */\nfunction initAdapter() {\n  return new Promise(function (resolve, reject) {\n    uni.openBluetoothAdapter({\n      success: function success() {\n        return resolve(true);\n      },\n      fail: function fail(e) {\n        var msg = e && e.errMsg || '';\n        if (msg.indexOf('already') >= 0) return resolve(true);\n        reject(new Error('蓝牙不可用：' + msg));\n      }\n    });\n  });\n}\n\n/** 开始扫描，只回传名称形如 YUNM 开头的设备 */\nfunction startScan(onFound) {\n  _foundCb = onFound;\n  if (!_listening) {\n    _listening = true;\n    uni.onBluetoothDeviceFound(function (res) {\n      var list = res && res.devices || [];\n      list.forEach(function (d) {\n        var nm = (d.name || d.localName || '').toUpperCase();\n        if (nm.indexOf('YUNM') === 0 && _foundCb) _foundCb(d);\n      });\n    });\n  }\n  return new Promise(function (resolve, reject) {\n    uni.startBluetoothDevicesDiscovery({\n      allowDuplicatesKey: false,\n      interval: 0,\n      success: function success() {\n        return resolve(true);\n      },\n      fail: function fail(e) {\n        return reject(new Error('扫描失败：' + (e && e.errMsg || '')));\n      }\n    });\n  });\n}\nfunction stopScan() {\n  return new Promise(function (resolve) {\n    _foundCb = null;\n    uni.stopBluetoothDevicesDiscovery({\n      complete: function complete() {\n        return resolve(true);\n      }\n    });\n  });\n}\n\n/**\n * 连接并订阅通知\n * @param {string} deviceId 设备 MAC\n * @param {(bytes:number[])=>void} onBytes 收到通知字节时回调\n */\nfunction connect(_x, _x2) {\n  return _connect.apply(this, arguments);\n}\n/** 写命令（无响应写）。用的是连接时实际发现到的 UUID，避免格式差异导致写空 */\nfunction _connect() {\n  _connect = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee(deviceId, onBytes) {\n    var svcs, serviceId, i, _i, chars, txId, rxId, _i2, c, _i3, _c, u;\n    return _regenerator.default.wrap(function _callee$(_context) {\n      while (1) {\n        switch (_context.prev = _context.next) {\n          case 0:\n            _context.next = 2;\n            return stopScan();\n          case 2:\n            _context.next = 4;\n            return new Promise(function (r) {\n              return uni.closeBLEConnection({\n                deviceId: deviceId,\n                complete: function complete() {\n                  return r(true);\n                }\n              });\n            });\n          case 4:\n            _context.next = 6;\n            return new Promise(function (resolve, reject) {\n              uni.createBLEConnection({\n                deviceId: deviceId,\n                timeout: 12000,\n                success: function success() {\n                  return resolve(true);\n                },\n                fail: function fail(e) {\n                  return reject(new Error('连接失败：' + (e && e.errMsg || '')));\n                }\n              });\n            });\n          case 6:\n            _context.next = 8;\n            return new Promise(function (r) {\n              uni.setBLEMTU({\n                deviceId: deviceId,\n                mtu: 185,\n                success: function success(res) {\n                  _mtu = res && res.mtu || 185;\n                  r(true);\n                },\n                fail: function fail() {\n                  _mtu = 23;\n                  r(true);\n                }\n              });\n            });\n          case 8:\n            _context.next = 10;\n            return new Promise(function (resolve, reject) {\n              uni.getBLEDeviceServices({\n                deviceId: deviceId,\n                success: function success(res) {\n                  return resolve(res && res.services || []);\n                },\n                fail: function fail() {\n                  return reject(new Error('读取服务失败'));\n                }\n              });\n            });\n          case 10:\n            svcs = _context.sent;\n            serviceId = '';\n            i = 0;\n          case 13:\n            if (!(i < svcs.length)) {\n              _context.next = 20;\n              break;\n            }\n            if (!eqUuid(svcs[i].uuid, _protocol.UUID_SERVICE)) {\n              _context.next = 17;\n              break;\n            }\n            serviceId = svcs[i].uuid;\n            return _context.abrupt(\"break\", 20);\n          case 17:\n            i++;\n            _context.next = 13;\n            break;\n          case 20:\n            if (serviceId) {\n              _context.next = 29;\n              break;\n            }\n            _i = 0;\n          case 22:\n            if (!(_i < svcs.length)) {\n              _context.next = 29;\n              break;\n            }\n            if (!(String(svcs[_i].uuid).toUpperCase().indexOf('49535343') === 0)) {\n              _context.next = 26;\n              break;\n            }\n            serviceId = svcs[_i].uuid;\n            return _context.abrupt(\"break\", 29);\n          case 26:\n            _i++;\n            _context.next = 22;\n            break;\n          case 29:\n            if (serviceId) {\n              _context.next = 31;\n              break;\n            }\n            throw new Error('未找到透传服务，设备可能不是控控乐插座');\n          case 31:\n            _context.next = 33;\n            return new Promise(function (resolve, reject) {\n              uni.getBLEDeviceCharacteristics({\n                deviceId: deviceId,\n                serviceId: serviceId,\n                success: function success(res) {\n                  return resolve(res && res.characteristics || []);\n                },\n                fail: function fail() {\n                  return reject(new Error('读取特征值失败'));\n                }\n              });\n            });\n          case 33:\n            chars = _context.sent;\n            txId = '';\n            rxId = '';\n            for (_i2 = 0; _i2 < chars.length; _i2++) {\n              c = chars[_i2];\n              if (eqUuid(c.uuid, _protocol.UUID_TX)) txId = c.uuid;\n              if (eqUuid(c.uuid, _protocol.UUID_RX)) rxId = c.uuid;\n            }\n            if (!txId || !rxId) {\n              for (_i3 = 0; _i3 < chars.length; _i3++) {\n                _c = chars[_i3];\n                u = String(_c.uuid).toUpperCase();\n                if (!txId && u.indexOf('1E4D') > 0) txId = _c.uuid;\n                if (!rxId && u.indexOf('8841') > 0) rxId = _c.uuid;\n              }\n            }\n            if (!(!txId || !rxId)) {\n              _context.next = 40;\n              break;\n            }\n            throw new Error('未找到收发特征值');\n          case 40:\n            _context.next = 42;\n            return new Promise(function (resolve, reject) {\n              uni.notifyBLECharacteristicValueChange({\n                deviceId: deviceId,\n                serviceId: serviceId,\n                characteristicId: txId,\n                state: true,\n                success: function success() {\n                  return resolve(true);\n                },\n                fail: function fail(e) {\n                  return reject(new Error('订阅通知失败：' + (e && e.errMsg || '')));\n                }\n              });\n            });\n          case 42:\n            _notifyCb = onBytes;\n            try {\n              if (uni.offBLECharacteristicValueChange) uni.offBLECharacteristicValueChange();\n            } catch (e) {}\n            uni.onBLECharacteristicValueChange(function (res) {\n              if (_notifyCb && res && res.value) _notifyCb(abToArr(res.value));\n            });\n            _deviceId = deviceId;\n            _serviceId = serviceId;\n            _txId = txId;\n            _rxId = rxId;\n            return _context.abrupt(\"return\", {\n              serviceId: serviceId,\n              txId: txId,\n              rxId: rxId,\n              chars: chars\n            });\n          case 50:\n          case \"end\":\n            return _context.stop();\n        }\n      }\n    }, _callee);\n  }));\n  return _connect.apply(this, arguments);\n}\nfunction write(bytes) {\n  return new Promise(function (resolve, reject) {\n    if (!_deviceId) return reject(new Error('未连接'));\n    uni.writeBLECharacteristicValue({\n      deviceId: _deviceId,\n      serviceId: _serviceId,\n      characteristicId: _rxId,\n      value: arrToAB(bytes),\n      success: function success() {\n        return resolve(true);\n      },\n      fail: function fail(e) {\n        return reject(new Error('写入失败：' + (e && e.errMsg || '')));\n      }\n    });\n  });\n}\nfunction disconnect() {\n  var id = _deviceId;\n  _deviceId = '';\n  _notifyCb = null;\n  return new Promise(function (resolve) {\n    if (!id) return resolve(true);\n    uni.closeBLEConnection({\n      deviceId: id,\n      complete: function complete() {\n        return resolve(true);\n      }\n    });\n  });\n}\nfunction closeAdapter() {\n  return new Promise(function (resolve) {\n    uni.closeBluetoothAdapter({\n      complete: function complete() {\n        return resolve(true);\n      }\n    });\n  });\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vY29tbW9uL2JsZS5qcyJdLCJuYW1lcyI6WyJfZGV2aWNlSWQiLCJfc2VydmljZUlkIiwiX3R4SWQiLCJfcnhJZCIsIl9tdHUiLCJfbm90aWZ5Q2IiLCJfZm91bmRDYiIsIl9saXN0ZW5pbmciLCJhYlRvQXJyIiwiYWIiLCJ1OCIsIlVpbnQ4QXJyYXkiLCJvdXQiLCJBcnJheSIsImxlbmd0aCIsImkiLCJhcnJUb0FCIiwiYXJyIiwiQXJyYXlCdWZmZXIiLCJkdiIsIkRhdGFWaWV3Iiwic2V0VWludDgiLCJlcVV1aWQiLCJhIiwiYiIsIlN0cmluZyIsInRvVXBwZXJDYXNlIiwibGFzdEluZm8iLCJkZXZpY2VJZCIsInNlcnZpY2VJZCIsInR4SWQiLCJyeElkIiwibXR1IiwiaW5pdEFkYXB0ZXIiLCJQcm9taXNlIiwicmVzb2x2ZSIsInJlamVjdCIsInVuaSIsIm9wZW5CbHVldG9vdGhBZGFwdGVyIiwic3VjY2VzcyIsImZhaWwiLCJlIiwibXNnIiwiZXJyTXNnIiwiaW5kZXhPZiIsIkVycm9yIiwic3RhcnRTY2FuIiwib25Gb3VuZCIsIm9uQmx1ZXRvb3RoRGV2aWNlRm91bmQiLCJyZXMiLCJsaXN0IiwiZGV2aWNlcyIsImZvckVhY2giLCJkIiwibm0iLCJuYW1lIiwibG9jYWxOYW1lIiwic3RhcnRCbHVldG9vdGhEZXZpY2VzRGlzY292ZXJ5IiwiYWxsb3dEdXBsaWNhdGVzS2V5IiwiaW50ZXJ2YWwiLCJzdG9wU2NhbiIsInN0b3BCbHVldG9vdGhEZXZpY2VzRGlzY292ZXJ5IiwiY29tcGxldGUiLCJjb25uZWN0Iiwib25CeXRlcyIsInIiLCJjbG9zZUJMRUNvbm5lY3Rpb24iLCJjcmVhdGVCTEVDb25uZWN0aW9uIiwidGltZW91dCIsInNldEJMRU1UVSIsImdldEJMRURldmljZVNlcnZpY2VzIiwic2VydmljZXMiLCJzdmNzIiwidXVpZCIsIlVVSURfU0VSVklDRSIsImdldEJMRURldmljZUNoYXJhY3RlcmlzdGljcyIsImNoYXJhY3RlcmlzdGljcyIsImNoYXJzIiwiYyIsIlVVSURfVFgiLCJVVUlEX1JYIiwidSIsIm5vdGlmeUJMRUNoYXJhY3RlcmlzdGljVmFsdWVDaGFuZ2UiLCJjaGFyYWN0ZXJpc3RpY0lkIiwic3RhdGUiLCJvZmZCTEVDaGFyYWN0ZXJpc3RpY1ZhbHVlQ2hhbmdlIiwib25CTEVDaGFyYWN0ZXJpc3RpY1ZhbHVlQ2hhbmdlIiwidmFsdWUiLCJ3cml0ZSIsImJ5dGVzIiwid3JpdGVCTEVDaGFyYWN0ZXJpc3RpY1ZhbHVlIiwiZGlzY29ubmVjdCIsImlkIiwiY2xvc2VBZGFwdGVyIiwiY2xvc2VCbHVldG9vdGhBZGFwdGVyIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFNQTtBQU5BO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBSUEsSUFBSUEsU0FBUyxHQUFHLEVBQUU7QUFDbEIsSUFBSUMsVUFBVSxHQUFHLEVBQUU7QUFDbkIsSUFBSUMsS0FBSyxHQUFHLEVBQUU7QUFDZCxJQUFJQyxLQUFLLEdBQUcsRUFBRTtBQUNkLElBQUlDLElBQUksR0FBRyxFQUFFO0FBQ2IsSUFBSUMsU0FBUyxHQUFHLElBQUk7QUFDcEIsSUFBSUMsUUFBUSxHQUFHLElBQUk7QUFDbkIsSUFBSUMsVUFBVSxHQUFHLEtBQUs7O0FBRXRCO0FBQ08sU0FBU0MsT0FBTyxDQUFDQyxFQUFFLEVBQUU7RUFDM0IsSUFBTUMsRUFBRSxHQUFHLElBQUlDLFVBQVUsQ0FBQ0YsRUFBRSxDQUFDO0VBQzdCLElBQU1HLEdBQUcsR0FBRyxJQUFJQyxLQUFLLENBQUNILEVBQUUsQ0FBQ0ksTUFBTSxDQUFDO0VBQ2hDLEtBQUssSUFBSUMsQ0FBQyxHQUFHLENBQUMsRUFBRUEsQ0FBQyxHQUFHTCxFQUFFLENBQUNJLE1BQU0sRUFBRUMsQ0FBQyxFQUFFO0lBQUVILEdBQUcsQ0FBQ0csQ0FBQyxDQUFDLEdBQUdMLEVBQUUsQ0FBQ0ssQ0FBQyxDQUFDO0VBQUE7RUFDbEQsT0FBT0gsR0FBRztBQUNYOztBQUVBO0FBQ08sU0FBU0ksT0FBTyxDQUFDQyxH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RUFBRSxPQUFPekQsT0FBTyxDQUFDLElBQUksQ0FBQztJQUM3QkUsR0FBRyxDQUFDNkIsa0JBQWtCLENBQUM7TUFBRXRDLFFBQVEsRUFBRWdFLEVBQUU7TUFBRTlCLFFBQVEsRUFBRTtRQUFBLE9BQU0zQixPQUFPLENBQUMsSUFBSSxDQUFDO01BQUE7SUFBQyxDQUFDLENBQUM7RUFDeEUsQ0FBQyxDQUFDO0FBQ0g7QUFFTyxTQUFTMEQsWUFBWSxHQUFHO0VBQzlCLE9BQU8sSUFBSTNELE9BQU8sQ0FBQyxVQUFDQyxPQUFPLEVBQUs7SUFDL0JFLEdBQUcsQ0FBQ3lELHFCQUFxQixDQUFDO01BQUVoQyxRQUFRLEVBQUU7UUFBQSxPQUFNM0IsT0FBTyxDQUFDLElBQUksQ0FBQztNQUFBO0lBQUMsQ0FBQyxDQUFDO0VBQzdELENBQUMsQ0FBQztBQUNIIiwiZmlsZSI6IjE2LmpzIiwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiDnlLXnnrMgV2F0dEV5ZSDigJTigJQgQkxFIOWwgeijhe+8iHVuaS1hcHAgQXBwIOerr++8iVxuICpcbiAqIOiuvuWkh+aXoOmcgOmFjeWvue+8jOebtOi/nuWNs+WPr+OAglxuICovXG5cbmltcG9ydCB7IFVVSURfU0VSVklDRSwgVVVJRF9UWCwgVVVJRF9SWCB9IGZyb20gJy4vcHJvdG9jb2wuanMnXG5cbmxldCBfZGV2aWNlSWQgPSAnJ1xubGV0IF9zZXJ2aWNlSWQgPSAnJ1xubGV0IF90eElkID0gJydcbmxldCBfcnhJZCA9ICcnXG5sZXQgX210dSA9IDIzXG5sZXQgX25vdGlmeUNiID0gbnVsbFxubGV0IF9mb3VuZENiID0gbnVsbFxubGV0IF9saXN0ZW5pbmcgPSBmYWxzZVxuXG4vKiog5oqKIHVuaSDov5Tlm57nmoQgQXJyYXlCdWZmZXIg6L2s5oiQ5pmu6YCa5pWw57uEICovXG5leHBvcnQgZnVuY3Rpb24gYWJUb0FycihhYikge1xuXHRjb25zdCB1OCA9IG5ldyBVaW50OEFycmF5KGFiKVxuXHRjb25zdCBvdXQgPSBuZXcgQXJyYXkodTgubGVuZ3RoKVxuXHRmb3IgKGxldCBpID0gMDsgaSA8IHU4Lmxlbmd0aDsgaSsrKSBvdXRbaV0gPSB1OFtpXVxuXHRyZXR1cm4gb3V0XG59XG5cbi8qKiDmma7pgJrmlbDnu4TovawgQXJyYXlCdWZmZXLvvIjlhpnnibnlvoHlgLznlKjvvIkgKi9cbmV4cG9ydCBmdW5jdGlvbiBhcnJUb0FCKGFycikge1xuXHRjb25zdCBhYiA9IG5ldyBBcnJheUJ1ZmZlcihhcnIubGVuZ3RoKVxuXHRjb25zdCBkdiA9IG5ldyBEYXRhVmlldyhhYilcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBhcnIubGVuZ3RoOyBpKyspIGR2LnNldFVpbnQ4KGksIGFycltpXSlcblx0cmV0dXJuIGFiXG59XG5cbmZ1bmN0aW9uIGVxVXVpZChhLCBiKSB7XG5cdHJldHVybiBTdHJpbmcoYSB8fCAnJykudG9VcHBlckNhc2UoKSA9PT0gU3RyaW5nKGIgfHwgJycpLnRvVXBwZXJDYXNlKClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGxhc3RJbmZvKCkge1xuXHRyZXR1cm4geyBkZXZpY2VJZDogX2RldmljZUlkLCBzZXJ2aWNlSWQ6IF9zZXJ2aWNlSWQsIHR4SWQ6IF90eElkLCByeElkOiBfcnhJZCwgbXR1OiBfbXR1IH1cbn1cblxuLyoqIOaJk+W8gOiTneeJmemAgumFjeWZqCAqL1xuZXhwb3J0IGZ1bmN0aW9uIGluaXRBZGFwdGVyKCkge1xuXHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdHVuaS5vcGVuQmx1ZXRvb3RoQWRhcHRlcih7XG5cdFx0XHRzdWNjZXNzOiAoKSA9PiByZXNvbHZlKHRydWUpLFxuXHRcdFx0ZmFpbDogKGUpID0+IHtcblx0XHRcdFx0Y29uc3QgbXNnID0gKGUgJiYgZS5lcnJNc2cpIHx8ICcnXG5cdFx0XHRcdGlmIChtc2cuaW5kZXhPZignYWxyZWFkeScpID49IDApIHJldHVybiByZXNvbHZlKHRydWUpXG5cdFx0XHRcdHJlamVjdChuZXcgRXJyb3IoJ+iTneeJmeS4jeWPr+eUqO+8micgKyBtc2cpKVxuXHRcdFx0fVxuXHRcdH0pXG5cdH0pXG59XG5cbi8qKiDlvIDlp4vmiavmj4/vvIzlj6rlm57kvKDlkI3np7DlvaLlpoIgWVVOTSDlvIDlpLTnmoTorr7lpIcgKi9cbmV4cG9ydCBmdW5jdGlvbiBzdGFydFNjYW4ob25Gb3VuZCkge1xuXHRfZm91bmRDYiA9IG9uRm91bmRcblx0aWYgKCFfbGlzdGVuaW5nKSB7XG5cdFx0X2xpc3RlbmluZyA9IHRydWVcblx0XHR1bmkub25CbHVldG9vdGhEZXZpY2VGb3VuZCgocmVzKSA9PiB7XG5cdFx0XHRjb25zdCBsaXN0ID0gKHJlcyAmJiByZXMuZGV2aWNlcykgfHwgW11cblx0XHRcdGxpc3QuZm9yRWFjaCgoZCkgPT4ge1xuXHRcdFx0XHRjb25zdCBubSA9IChkLm5hbWUgfHwgZC5sb2NhbE5hbWUgfHwgJycpLnRvVXBwZXJDYXNlKClcblx0XHRcdFx0aWYgKG5tLmluZGV4T2YoJ1lVTk0nKSA9PT0gMCAmJiBfZm91bmRDYikgX2ZvdW5kQ2IoZClcblx0XHRcdH0pXG5cdFx0fSlcblx0fVxuXHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdHVuaS5zdGFydEJsdWV0b290aERldmljZXNEaXNjb3Zlcnkoe1xuXHRcdFx0YWxsb3dEdXBsaWNhdGVzS2V5OiBmYWxzZSxcblx0XHRcdGludGVydmFsOiAwLFxuXHRcdFx0c3VjY2VzczogKCkgPT4gcmVzb2x2ZSh0cnVlKSxcblx0XHRcdGZhaWw6IChlKSA9PiByZWplY3QobmV3IEVycm9yKCfmiavmj4/lpLHotKXvvJonICsgKChlICYmIGUuZXJyTXNnKSB8fCAnJykpKVxuXHRcdH0pXG5cdH0pXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzdG9wU2NhbigpIHtcblx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG5cdFx0X2ZvdW5kQ2IgPSBudWxsXG5cdFx0dW5pLnN0b3BCbHVldG9vdGhEZXZpY2VzRGlzY292ZXJ5KHtcblx0XHRcdGNvbXBsZXRlOiAoKSA9PiByZXNvbHZlKHRydWUpXG5cdFx0fSlcblx0fSlcbn1cblxuLyoqXG4gKiDov57mjqXlubborqLpmIXpgJrnn6VcbiAqIEBwYXJhbSB7c3RyaW5nfSBkZXZpY2VJZCDorr7lpIcgTUFDXG4gKiBAcGFyYW0geyhieXRlczpudW1iZXJbXSk9PnZvaWR9IG9uQnl0ZXMg5pS25Yiw6YCa55+l5a2X6IqC5pe25Zue6LCDXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjb25uZWN0KGRldmljZUlkLCBvbkJ5dGVzKSB7XG5cdGF3YWl0IHN0b3BTY2FuKClcblx0YXdhaXQgbmV3IFByb21pc2UoKHIpID0+IHVuaS5jbG9zZUJMRUNvbm5lY3Rpb24oeyBkZXZpY2VJZCwgY29tcGxldGU6ICgpID0+IHIodHJ1ZSkgfSkpXG5cblx0YXdhaXQgbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdHVuaS5jcmVhdGVCTEVDb25uZWN0aW9uKHtcblx0XHRcdGRldmljZUlkLFxuXHRcdFx0dGltZW91dDogMTIwMDAsXG5cdFx0XHRzdWNjZXNzOiAoKSA9PiByZXNvbHZlKHRydWUpLFxuXHRcdFx0ZmFpbDogKGUpID0+IHJlamVjdChuZXcgRXJyb3IoJ+i/nuaOpeWksei0pe+8micgKyAoKGUgJiYgZS5lcnJNc2cpIHx8ICcnKSkpXG5cdFx0fSlcblx0fSlcblxuXHQvLyDlsJ3or5XliqDlpKcgTVRV44CC5aSx6LSl5Lmf5peg5omA6LCT77ya6buY6K6kIDIzIOaXtiAzOCDlrZfoioLnmoTluKfliIbkuKTljIXliLDovr7vvIzop6PmnpDlmajlt7LmlK/mjIHliIbljIXjgIJcblx0YXdhaXQgbmV3IFByb21pc2UoKHIpID0+IHtcblx0XHR1bmkuc2V0QkxFTVRVKHtcblx0XHRcdGRldmljZUlkLFxuXHRcdFx0bXR1OiAxODUsXG5cdFx0XHRzdWNjZXNzOiAocmVzKSA9PiB7XG5cdFx0XHRcdF9tdHUgPSAocmVzICYmIHJlcy5tdHUpIHx8IDE4NVxuXHRcdFx0XHRyKHRydWUpXG5cdFx0XHR9LFxuXHRcdFx0ZmFpbDogKCkgPT4ge1xuXHRcdFx0XHRfbXR1ID0gMjNcblx0XHRcdFx0cih0cnVlKVxuXHRcdFx0fVxuXHRcdH0pXG5cdH0pXG5cblx0Y29uc3Qgc3ZjcyA9IGF3YWl0IG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHR1bmkuZ2V0QkxFRGV2aWNlU2VydmljZXMoe1xuXHRcdFx0ZGV2aWNlSWQsXG5cdFx0XHRzdWNjZXNzOiAocmVzKSA9PiByZXNvbHZlKChyZXMgJiYgcmVzLnNlcnZpY2VzKSB8fCBbXSksXG5cdFx0XHRmYWlsOiAoKSA9PiByZWplY3QobmV3IEVycm9yKCfor7vlj5bmnI3liqHlpLHotKUnKSlcblx0XHR9KVxuXHR9KVxuXG5cdGxldCBzZXJ2aWNlSWQgPSAnJ1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IHN2Y3MubGVuZ3RoOyBpKyspIHtcblx0XHRpZiAoZXFVdWlkKHN2Y3NbaV0udXVpZCwgVVVJRF9TRVJWSUNFKSkgeyBzZXJ2aWNlSWQgPSBzdmNzW2ldLnV1aWQ7IGJyZWFrIH1cblx0fVxuXHRpZiAoIXNlcnZpY2VJZCkge1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgc3Zjcy5sZW5ndGg7IGkrKykge1xuXHRcdFx0aWYgKFN0cmluZyhzdmNzW2ldLnV1aWQpLnRvVXBwZXJDYXNlKCkuaW5kZXhPZignNDk1MzUzNDMnKSA9PT0gMCkgeyBzZXJ2aWNlSWQgPSBzdmNzW2ldLnV1aWQ7IGJyZWFrIH1cblx0XHR9XG5cdH1cblx0aWYgKCFzZXJ2aWNlSWQpIHRocm93IG5ldyBFcnJvcign5pyq5om+5Yiw6YCP5Lyg5pyN5Yqh77yM6K6+5aSH5Y+v6IO95LiN5piv5o6n5o6n5LmQ5o+S5bqnJylcblxuXHRjb25zdCBjaGFycyA9IGF3YWl0IG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHR1bmkuZ2V0QkxFRGV2aWNlQ2hhcmFjdGVyaXN0aWNzKHtcblx0XHRcdGRldmljZUlkLFxuXHRcdFx0c2VydmljZUlkLFxuXHRcdFx0c3VjY2VzczogKHJlcykgPT4gcmVzb2x2ZSgocmVzICYmIHJlcy5jaGFyYWN0ZXJpc3RpY3MpIHx8IFtdKSxcblx0XHRcdGZhaWw6ICgpID0+IHJlamVjdChuZXcgRXJyb3IoJ+ivu+WPlueJueW+geWAvOWksei0pScpKVxuXHRcdH0pXG5cdH0pXG5cblx0bGV0IHR4SWQgPSAnJ1xuXHRsZXQgcnhJZCA9ICcnXG5cdGZvciAobGV0IGkgPSAwOyBpIDwgY2hhcnMubGVuZ3RoOyBpKyspIHtcblx0XHRjb25zdCBjID0gY2hhcnNbaV1cblx0XHRpZiAoZXFVdWlkKGMudXVpZCwgVVVJRF9UWCkpIHR4SWQgPSBjLnV1aWRcblx0XHRpZiAoZXFVdWlkKGMudXVpZCwgVVVJRF9SWCkpIHJ4SWQgPSBjLnV1aWRcblx0fVxuXHRpZiAoIXR4SWQgfHwgIXJ4SWQpIHtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IGNoYXJzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBjID0gY2hhcnNbaV1cblx0XHRcdGNvbnN0IHUgPSBTdHJpbmcoYy51dWlkKS50b1VwcGVyQ2FzZSgpXG5cdFx0XHRpZiAoIXR4SWQgJiYgdS5pbmRleE9mKCcxRTREJykgPiAwKSB0eElkID0gYy51dWlkXG5cdFx0XHRpZiAoIXJ4SWQgJiYgdS5pbmRleE9mKCc4ODQxJykgPiAwKSByeElkID0gYy51dWlkXG5cdFx0fVxuXHR9XG5cdGlmICghdHhJZCB8fCAhcnhJZCkgdGhyb3cgbmV3IEVycm9yKCfmnKrmib7liLDmlLblj5HnibnlvoHlgLwnKVxuXG5cdGF3YWl0IG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHR1bmkubm90aWZ5QkxFQ2hhcmFjdGVyaXN0aWNWYWx1ZUNoYW5nZSh7XG5cdFx0XHRkZXZpY2VJZCxcblx0XHRcdHNlcnZpY2VJZCxcblx0XHRcdGNoYXJhY3RlcmlzdGljSWQ6IHR4SWQsXG5cdFx0XHRzdGF0ZTogdHJ1ZSxcblx0XHRcdHN1Y2Nlc3M6ICgpID0+IHJlc29sdmUodHJ1ZSksXG5cdFx0XHRmYWlsOiAoZSkgPT4gcmVqZWN0KG5ldyBFcnJvcign6K6i6ZiF6YCa55+l5aSx6LSl77yaJyArICgoZSAmJiBlLmVyck1zZykgfHwgJycpKSlcblx0XHR9KVxuXHR9KVxuXG5cdF9ub3RpZnlDYiA9IG9uQnl0ZXNcblx0dHJ5IHtcblx0XHRpZiAodW5pLm9mZkJMRUNoYXJhY3RlcmlzdGljVmFsdWVDaGFuZ2UpIHVuaS5vZmZCTEVDaGFyYWN0ZXJpc3RpY1ZhbHVlQ2hhbmdlKClcblx0fSBjYXRjaCAoZSkge31cblx0dW5pLm9uQkxFQ2hhcmFjdGVyaXN0aWNWYWx1ZUNoYW5nZSgocmVzKSA9PiB7XG5cdFx0aWYgKF9ub3RpZnlDYiAmJiByZXMgJiYgcmVzLnZhbHVlKSBfbm90aWZ5Q2IoYWJUb0FycihyZXMudmFsdWUpKVxuXHR9KVxuXG5cdF9kZXZpY2VJZCA9IGRldmljZUlkXG5cdF9zZXJ2aWNlSWQgPSBzZXJ2aWNlSWRcblx0X3R4SWQgPSB0eElkXG5cdF9yeElkID0gcnhJZFxuXHRyZXR1cm4geyBzZXJ2aWNlSWQsIHR4SWQsIHJ4SWQsIGNoYXJzIH1cbn1cblxuLyoqIOWGmeWRveS7pO+8iOaXoOWTjeW6lOWGme+8ieOAgueUqOeahOaYr+i/nuaOpeaXtuWunumZheWPkeeOsOWIsOeahCBVVUlE77yM6YG/5YWN5qC85byP5beu5byC5a+86Ie05YaZ56m6ICovXG5leHBvcnQgZnVuY3Rpb24gd3JpdGUoYnl0ZXMpIHtcblx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRpZiAoIV9kZXZpY2VJZCkgcmV0dXJuIHJlamVjdChuZXcgRXJyb3IoJ+acqui/nuaOpScpKVxuXHRcdHVuaS53cml0ZUJMRUNoYXJhY3RlcmlzdGljVmFsdWUoe1xuXHRcdFx0ZGV2aWNlSWQ6IF9kZXZpY2VJZCxcblx0XHRcdHNlcnZpY2VJZDogX3NlcnZpY2VJZCxcblx0XHRcdGNoYXJhY3RlcmlzdGljSWQ6IF9yeElkLFxuXHRcdFx0dmFsdWU6IGFyclRvQUIoYnl0ZXMpLFxuXHRcdFx0c3VjY2VzczogKCkgPT4gcmVzb2x2ZSh0cnVlKSxcblx0XHRcdGZhaWw6IChlKSA9PiByZWplY3QobmV3IEVycm9yKCflhpnlhaXlpLHotKXvvJonICsgKChlICYmIGUuZXJyTXNnKSB8fCAnJykpKVxuXHRcdH0pXG5cdH0pXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkaXNjb25uZWN0KCkge1xuXHRjb25zdCBpZCA9IF9kZXZpY2VJZFxuXHRfZGV2aWNlSWQgPSAnJ1xuXHRfbm90aWZ5Q2IgPSBudWxsXG5cdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuXHRcdGlmICghaWQpIHJldHVybiByZXNvbHZlKHRydWUpXG5cdFx0dW5pLmNsb3NlQkxFQ29ubmVjdGlvbih7IGRldmljZUlkOiBpZCwgY29tcGxldGU6ICgpID0+IHJlc29sdmUodHJ1ZSkgfSlcblx0fSlcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsb3NlQWRhcHRlcigpIHtcblx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG5cdFx0dW5pLmNsb3NlQmx1ZXRvb3RoQWRhcHRlcih7IGNvbXBsZXRlOiAoKSA9PiByZXNvbHZlKHRydWUpIH0pXG5cdH0pXG59Il0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///16\n");

/***/ }),
/* 17 */
/*!********************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/common/recorder.js ***!
  \********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nvar _typeof3 = __webpack_require__(/*! @babel/runtime/helpers/typeof */ 4);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.Session = void 0;\nexports.begin = begin;\nexports.exportAll = exportAll;\nexports.exportOne = exportOne;\nexports.finishRecord = finishRecord;\nexports.init = init;\nexports.list = list;\nexports.load = load;\nexports.mode = mode;\nexports.overview = overview;\nexports.removeRecord = removeRecord;\nexports.renameRecord = renameRecord;\nexports.resume = resume;\nexports.usage = usage;\nvar _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 12));\nvar _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ 18));\nvar _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ 19));\nvar _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 14));\nvar _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ 4));\nvar FS = _interopRequireWildcard(__webpack_require__(/*! ./files.js */ 20));\nvar CSV = _interopRequireWildcard(__webpack_require__(/*! ./csvlog.js */ 21));\nfunction _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== \"function\") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }\nfunction _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || _typeof3(obj) !== \"object\" && typeof obj !== \"function\") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== \"default\" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }\n/**\n * 电瞳 —— 记录管理（会话 = 一个 CSV 文件）\n *\n * 三个原则：\n *   1. 连上就开文件，用户不需要点保存；\n *   2. 改名只改文件名，数据不动，一个会话永远只有一个文件；\n *   3. 索引只是缓存，文件本身才是真相；索引和目录对不上就以文件重建。\n */\n\nvar INDEX_KEY = 'eye_index_v2';\nvar OLD_KEY = 'watt_sessions_v1';\nvar MIGRATED_KEY = 'eye_migrated_v1';\n\n/** 每 5 个点或 10 秒落一次盘：掉电最多丢 10 秒，又不至于把 IO 打满 */\nvar FLUSH_POINTS = 5;\nvar FLUSH_MS = 10000;\nvar savedIndex = null;\n\n/* ---------------- 索引 ---------------- */\n\nfunction readIndex() {\n  if (savedIndex) return savedIndex;\n  var o = {};\n  try {\n    o = uni.getStorageSync(INDEX_KEY) || {};\n  } catch (e) {\n    o = {};\n  }\n  savedIndex = o && (0, _typeof2.default)(o) === 'object' ? o : {};\n  return savedIndex;\n}\nfunction writeIndex() {\n  try {\n    uni.setStorageSync(INDEX_KEY, savedIndex || {});\n  } catch (e) {}\n}\nfunction putIndex(name, info) {\n  var idx = readIndex();\n  idx[name] = Object.assign({}, idx[name] || {}, info, {\n    updated: Date.now()\n  });\n  writeIndex();\n}\nfunction dropIndex(name) {\n  var idx = readIndex();\n  delete idx[name];\n  writeIndex();\n}\n\n/* ---------------- 初始化：建目录、迁移旧数据 ---------------- */\n\nvar initState = {\n  done: false,\n  mode: 'storage',\n  resumed: null\n};\nfunction init() {\n  return _init.apply(this, arguments);\n}\nfunction _init() {\n  _init = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee8() {\n    var useFs;\n    return _regenerator.default.wrap(function _callee8$(_context8) {\n      while (1) {\n        switch (_context8.prev = _context8.next) {\n          case 0:\n            if (!initState.done) {\n              _context8.next = 2;\n              break;\n            }\n            return _context8.abrupt(\"return\", initState);\n          case 2:\n            _context8.next = 4;\n            return FS.init();\n          case 4:\n            useFs = _context8.sent;\n            initState.mode = FS.mode();\n            _context8.prev = 6;\n            _context8.next = 9;\n            return migrateOld();\n          case 9:\n            _context8.next = 13;\n            break;\n          case 11:\n            _context8.prev = 11;\n            _context8.t0 = _context8[\"catch\"](6);\n          case 13:\n            initState.done = true;\n            _context8.next = 16;\n            return findOpen();\n          case 16:\n            initState.resumed = _context8.sent;\n            return _context8.abrupt(\"return\", initState);\n          case 18:\n          case \"end\":\n            return _context8.stop();\n        }\n      }\n    }, _callee8, null, [[6, 11]]);\n  }));\n  return _init.apply(this, arguments);\n}\nfunction mode() {\n  return FS.mode();\n}\n\n/** 老的 uni 存储记录（上一版 store.js 的格式）一次性转成 CSV，原数据保留不动 */\nfunction migrateOld() {\n  return _migrateOld.apply(this, arguments);\n}\n/** 启动时找「没写 #STATE closed」的文件：上次是被杀掉的，问用户要不要续写 */\nfunction _migrateOld() {\n  _migrateOld = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee9() {\n    var flag, arr, v, taken, _loop, i, _ret;\n    return _regenerator.default.wrap(function _callee9$(_context10) {\n      while (1) {\n        switch (_context10.prev = _context10.next) {\n          case 0:\n            flag = '';\n            try {\n              flag = uni.getStorageSync(MIGRATED_KEY);\n            } catch (e) {}\n            if (!flag) {\n              _context10.next = 4;\n              break;\n            }\n            return _context10.abrupt(\"return\");\n          case 4:\n            arr = [];\n            try {\n              v = uni.getStorageSync(OLD_KEY);\n              arr = typeof v === 'string' ? JSON.parse(v) : v || [];\n            } catch (e) {\n              arr = [];\n            }\n            if (!(!Array.isArray(arr) || !arr.length)) {\n              _context10.next = 9;\n              break;\n            }\n            try {\n              uni.setStorageSync(MIGRATED_KEY, '1');\n            } catch (e) {}\n            return _context10.abrupt(\"return\");\n          case 9:\n            _context10.next = 11;\n            return FS.list();\n          case 11:\n            taken = _context10.sent;\n            _loop = /*#__PURE__*/_regenerator.default.mark(function _loop(i) {\n              var r, samples, name, file, lines;\n              return _regenerator.default.wrap(function _loop$(_context9) {\n                while (1) {\n                  switch (_context9.prev = _context9.next) {\n                    case 0:\n                      r = arr[i] || {};\n                      samples = r.s || [];\n                      if (!(samples.length < 2)) {\n                        _context9.next = 4;\n                        break;\n                      }\n                      return _context9.abrupt(\"return\", \"continue\");\n                    case 4:\n                      name = CSV.uniqueName(CSV.sanitizeName(r.name, '旧记录'), taken.map(function (x) {\n                        return x.replace(/\\.csv$/i, '');\n                      }));\n                      file = name + '.csv';\n                      lines = [];\n                      lines.push(\"\\uFEFF\" + CSV.headerLine({\n                        mac: '',\n                        interval: r.interval || 1,\n                        start: r.ts0 || Date.now(),\n                        legacy: true,\n                        note: '由旧版记录转换'\n                      }));\n                      samples.forEach(function (a) {\n                        var ts = (r.ts0 || 0) + (a[0] || 0);\n                        lines.push(CSV.pointLine({\n                          ts: ts,\n                          ok: true,\n                          power: a[1],\n                          amp: a[2],\n                          moneyCalc: null\n                        }));\n                      });\n                      lines.push(CSV.stateLine('closed', {\n                        end: r.ts1 || (r.ts0 || 0) + (samples[samples.length - 1][0] || 0),\n                        n: samples.length,\n                        reason: 'migrated'\n                      }));\n                      _context9.prev = 10;\n                      _context9.next = 13;\n                      return FS.append(file, lines.join('\\n') + '\\n');\n                    case 13:\n                      putIndex(name, {\n                        start: r.ts0 || 0,\n                        end: r.ts1 || 0,\n                        n: samples.length,\n                        kwh: r.kwh || 0,\n                        peak: r.peak || 0,\n                        avg: r.avg || 0,\n                        devKwh0: r.dev0 || 0,\n                        devKwh1: r.dev1 || 0,\n                        state: 'closed',\n                        interval: r.interval || 1,\n                        legacy: true\n                      });\n                      taken.push(file);\n                      _context9.next = 19;\n                      break;\n                    case 17:\n                      _context9.prev = 17;\n                      _context9.t0 = _context9[\"catch\"](10);\n                    case 19:\n                    case \"end\":\n                      return _context9.stop();\n                  }\n                }\n              }, _loop, null, [[10, 17]]);\n            });\n            i = arr.length - 1;\n          case 14:\n            if (!(i >= 0)) {\n              _context10.next = 22;\n              break;\n            }\n            return _context10.delegateYield(_loop(i), \"t0\", 16);\n          case 16:\n            _ret = _context10.t0;\n            if (!(_ret === \"continue\")) {\n              _context10.next = 19;\n              break;\n            }\n            return _context10.abrupt(\"continue\", 19);\n          case 19:\n            i--;\n            _context10.next = 14;\n            break;\n          case 22:\n            try {\n              uni.setStorageSync(MIGRATED_KEY, '1');\n            } catch (e) {}\n          case 23:\n          case \"end\":\n            return _context10.stop();\n        }\n      }\n    }, _callee9);\n  }));\n  return _migrateOld.apply(this, arguments);\n}\nfunction findOpen() {\n  return _findOpen.apply(this, arguments);\n}\n/* ---------------- 会话 ---------------- */\nfunction _findOpen() {\n  _findOpen = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee10() {\n    var files, idx, i, name, text, tail, parsed;\n    return _regenerator.default.wrap(function _callee10$(_context11) {\n      while (1) {\n        switch (_context11.prev = _context11.next) {\n          case 0:\n            _context11.next = 2;\n            return FS.list();\n          case 2:\n            files = _context11.sent;\n            idx = readIndex();\n            i = 0;\n          case 5:\n            if (!(i < files.length)) {\n              _context11.next = 23;\n              break;\n            }\n            name = files[i].replace(/\\.csv$/i, ''); // 索引说有收尾的就跳过，别为了一个已经关好的文件去读整个文件\n            if (!(idx[name] && idx[name].state === 'closed')) {\n              _context11.next = 9;\n              break;\n            }\n            return _context11.abrupt(\"continue\", 20);\n          case 9:\n            _context11.next = 11;\n            return FS.read(files[i]);\n          case 11:\n            text = _context11.sent;\n            if (text) {\n              _context11.next = 14;\n              break;\n            }\n            return _context11.abrupt(\"continue\", 20);\n          case 14:\n            tail = text.slice(-400);\n            if (!(tail.indexOf('#STATE closed') >= 0)) {\n              _context11.next = 18;\n              break;\n            }\n            putIndex(name, {\n              state: 'closed'\n            });\n            return _context11.abrupt(\"continue\", 20);\n          case 18:\n            parsed = CSV.parseText(text);\n            return _context11.abrupt(\"return\", {\n              name: name,\n              file: files[i],\n              n: parsed.points.length,\n              start: parsed.header.start || parsed.points[0] && parsed.points[0].ts || 0,\n              size: text.length\n            });\n          case 20:\n            i++;\n            _context11.next = 5;\n            break;\n          case 23:\n            return _context11.abrupt(\"return\", null);\n          case 24:\n          case \"end\":\n            return _context11.stop();\n        }\n      }\n    }, _callee10);\n  }));\n  return _findOpen.apply(this, arguments);\n}\nvar Session = /*#__PURE__*/function () {\n  function Session(opt) {\n    (0, _classCallCheck2.default)(this, Session);\n    var o = opt || {};\n    this.name = o.name;\n    this.file = o.name + '.csv';\n    this.mac = o.mac || '';\n    this.interval = o.interval || 1;\n    this.startTs = o.append ? o.startTs || Date.now() : Date.now();\n    this.append = !!o.append;\n    this.n = o.n || 0;\n    this.ok = 0;\n    this.fail = 0;\n    this.kwh = 0;\n    this.peak = 0;\n    this.sumP = 0;\n    this.price = 0;\n    this.lastT = 0;\n    this.lastP = 0;\n    this.devFirst = null;\n    this.devLast = null;\n    this.minFirst = null;\n    this.minLast = null;\n    this.closed = false;\n    this._buf = [];\n    this._lastFlush = Date.now();\n    this._chain = Promise.resolve();\n    this._err = '';\n  }\n\n  /** 写头（新文件才写） */\n  (0, _createClass2.default)(Session, [{\n    key: \"open\",\n    value: function () {\n      var _open = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {\n        var head;\n        return _regenerator.default.wrap(function _callee$(_context) {\n          while (1) {\n            switch (_context.prev = _context.next) {\n              case 0:\n                if (!this.append) {\n                  _context.next = 4;\n                  break;\n                }\n                _context.next = 3;\n                return this.event('resume', '本轮接着写');\n              case 3:\n                return _context.abrupt(\"return\");\n              case 4:\n                head = \"\\uFEFF\" + CSV.headerLine({\n                  mac: this.mac,\n                  interval: this.interval,\n                  start: this.startTs\n                }) + '\\n';\n                _context.next = 7;\n                return this._write(head);\n              case 7:\n                _context.next = 9;\n                return this.event('open', '开始采样');\n              case 9:\n              case \"end\":\n                return _context.stop();\n            }\n          }\n        }, _callee, this);\n      }));\n      function open() {\n        return _open.apply(this, arguments);\n      }\n      return open;\n    }()\n  }, {\n    key: \"event\",\n    value: function () {\n      var _event = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2(kind, detail) {\n        return _regenerator.default.wrap(function _callee2$(_context2) {\n          while (1) {\n            switch (_context2.prev = _context2.next) {\n              case 0:\n                _context2.next = 2;\n                return this._write(CSV.eventLine(Date.now(), kind, detail) + '\\n');\n              case 2:\n              case \"end\":\n                return _context2.stop();\n            }\n          }\n        }, _callee2, this);\n      }));\n      function event(_x, _x2) {\n        return _event.apply(this, arguments);\n      }\n      return event;\n    }() /** 一个采样点：内存里攒着，达到阈值再落盘 */\n  }, {\n    key: \"push\",\n    value: function () {\n      var _push = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee3(s) {\n        var now, ts, dt;\n        return _regenerator.default.wrap(function _callee3$(_context3) {\n          while (1) {\n            switch (_context3.prev = _context3.next) {\n              case 0:\n                now = Date.now();\n                ts = s.ts || now;\n                this.n++;\n                if (s.ok === false) this.fail++;else this.ok++;\n                if (s.power > this.peak) this.peak = s.power;\n                this.sumP += s.power;\n                if (s.price != null) this.price = s.price;\n                if (s.devKwh != null) {\n                  if (this.devFirst === null) this.devFirst = s.devKwh;\n                  this.devLast = s.devKwh;\n                }\n                if (s.devMin != null) {\n                  if (this.minFirst === null) this.minFirst = s.devMin;\n                  this.minLast = s.devMin;\n                }\n                if (this.lastT && ts > this.lastT) {\n                  dt = ts - this.lastT;\n                  if (dt < 120000) this.kwh += (this.lastP + s.power) / 2 * dt / 1000 / 3600 / 1000;\n                }\n                this.lastT = ts;\n                this.lastP = s.power;\n                this._buf.push(CSV.pointLine(s));\n                if (!(this._buf.length >= FLUSH_POINTS || now - this._lastFlush >= FLUSH_MS)) {\n                  _context3.next = 16;\n                  break;\n                }\n                _context3.next = 16;\n                return this.flush();\n              case 16:\n              case \"end\":\n                return _context3.stop();\n            }\n          }\n        }, _callee3, this);\n      }));\n      function push(_x3) {\n        return _push.apply(this, arguments);\n      }\n      return push;\n    }()\n  }, {\n    key: \"flush\",\n    value: function () {\n      var _flush = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee4() {\n        var text;\n        return _regenerator.default.wrap(function _callee4$(_context4) {\n          while (1) {\n            switch (_context4.prev = _context4.next) {\n              case 0:\n                if (this._buf.length) {\n                  _context4.next = 2;\n                  break;\n                }\n                return _context4.abrupt(\"return\");\n              case 2:\n                text = this._buf.join('\\n') + '\\n';\n                this._buf = [];\n                this._lastFlush = Date.now();\n                _context4.next = 7;\n                return this._write(text);\n              case 7:\n                this._touchIndex();\n              case 8:\n              case \"end\":\n                return _context4.stop();\n            }\n          }\n        }, _callee4, this);\n      }));\n      function flush() {\n        return _flush.apply(this, arguments);\n      }\n      return flush;\n    }()\n  }, {\n    key: \"_write\",\n    value: function _write(text) {\n      var _this = this;\n      var name = this.file;\n      this._chain = this._chain.then(function () {\n        return FS.append(name, text);\n      }).catch(function (e) {\n        _this._err = String(e && e.message ? e.message : e);\n      });\n      return this._chain;\n    }\n  }, {\n    key: \"_touchIndex\",\n    value: function _touchIndex() {\n      putIndex(this.name, {\n        start: this.startTs,\n        end: this.lastT || Date.now(),\n        n: this.n,\n        kwh: this.kwh,\n        peak: this.peak,\n        avg: this.n ? this.sumP / this.n : 0,\n        devKwh0: this.devFirst,\n        devKwh1: this.devLast,\n        min0: this.minFirst,\n        min1: this.minLast,\n        state: 'open',\n        interval: this.interval,\n        legacy: false\n      });\n    }\n\n    /** 改名：flush → 关写 → moveTo → 换名继续写。数据一行不动 */\n  }, {\n    key: \"rename\",\n    value: function () {\n      var _rename = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee5(newName) {\n        var _this2 = this;\n        var files, taken, clean, oldName;\n        return _regenerator.default.wrap(function _callee5$(_context5) {\n          while (1) {\n            switch (_context5.prev = _context5.next) {\n              case 0:\n                _context5.next = 2;\n                return FS.list();\n              case 2:\n                files = _context5.sent;\n                taken = files.map(function (f) {\n                  return f.replace(/\\.csv$/i, '');\n                }).filter(function (n) {\n                  return n !== _this2.name;\n                });\n                clean = CSV.uniqueName(CSV.sanitizeName(newName, this.name), taken);\n                if (!(!clean || clean === this.name)) {\n                  _context5.next = 7;\n                  break;\n                }\n                return _context5.abrupt(\"return\", this.name);\n              case 7:\n                _context5.next = 9;\n                return this.flush();\n              case 9:\n                _context5.next = 11;\n                return this._chain;\n              case 11:\n                _context5.next = 13;\n                return FS.rename(this.file, clean + '.csv');\n              case 13:\n                dropIndex(this.name);\n                oldName = this.name;\n                this.name = clean;\n                this.file = clean + '.csv';\n                this._touchIndex();\n                return _context5.abrupt(\"return\", this.name);\n              case 19:\n              case \"end\":\n                return _context5.stop();\n            }\n          }\n        }, _callee5, this);\n      }));\n      function rename(_x4) {\n        return _rename.apply(this, arguments);\n      }\n      return rename;\n    }() /** 正常结束：写收尾行，下一次连接才开新文件 */\n  }, {\n    key: \"finish\",\n    value: function () {\n      var _finish = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee6(reason) {\n        return _regenerator.default.wrap(function _callee6$(_context6) {\n          while (1) {\n            switch (_context6.prev = _context6.next) {\n              case 0:\n                if (!(this.n < 3)) {\n                  _context6.next = 4;\n                  break;\n                }\n                _context6.next = 3;\n                return this.drop();\n              case 3:\n                return _context6.abrupt(\"return\", {\n                  dropped: true,\n                  n: this.n\n                });\n              case 4:\n                _context6.next = 6;\n                return this.flush();\n              case 6:\n                _context6.next = 8;\n                return this._chain;\n              case 8:\n                _context6.next = 10;\n                return this._write(CSV.stateLine('closed', {\n                  end: this.lastT || Date.now(),\n                  n: this.n,\n                  reason: reason || 'user'\n                }) + '\\n');\n              case 10:\n                _context6.next = 12;\n                return this._chain;\n              case 12:\n                this.closed = true;\n                putIndex(this.name, {\n                  start: this.startTs,\n                  end: this.lastT || Date.now(),\n                  n: this.n,\n                  kwh: this.kwh,\n                  peak: this.peak,\n                  avg: this.n ? this.sumP / this.n : 0,\n                  devKwh0: this.devFirst,\n                  devKwh1: this.devLast,\n                  min0: this.minFirst,\n                  min1: this.minLast,\n                  state: 'closed',\n                  interval: this.interval,\n                  legacy: false\n                });\n              case 14:\n              case \"end\":\n                return _context6.stop();\n            }\n          }\n        }, _callee6, this);\n      }));\n      function finish(_x5) {\n        return _finish.apply(this, arguments);\n      }\n      return finish;\n    }() /** 太短的会话（连着看一眼就断）直接删掉，别把列表塞满 */\n  }, {\n    key: \"drop\",\n    value: function () {\n      var _drop = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee7() {\n        return _regenerator.default.wrap(function _callee7$(_context7) {\n          while (1) {\n            switch (_context7.prev = _context7.next) {\n              case 0:\n                _context7.next = 2;\n                return this._chain;\n              case 2:\n                this.closed = true;\n                dropIndex(this.name);\n                _context7.prev = 4;\n                _context7.next = 7;\n                return FS.remove(this.file);\n              case 7:\n                _context7.next = 11;\n                break;\n              case 9:\n                _context7.prev = 9;\n                _context7.t0 = _context7[\"catch\"](4);\n              case 11:\n              case \"end\":\n                return _context7.stop();\n            }\n          }\n        }, _callee7, this, [[4, 9]]);\n      }));\n      function drop() {\n        return _drop.apply(this, arguments);\n      }\n      return drop;\n    }()\n  }]);\n  return Session;\n}();\n/** 开一条新记录。任何一步出错都不抛，最差也给一个能写内存的会话，保证采样不中断 */\nexports.Session = Session;\nfunction begin(_x6) {\n  return _begin.apply(this, arguments);\n}\n/** 接着上次没结束的文件写 */\nfunction _begin() {\n  _begin = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee11(opt) {\n    var o, taken, files, name, s;\n    return _regenerator.default.wrap(function _callee11$(_context12) {\n      while (1) {\n        switch (_context12.prev = _context12.next) {\n          case 0:\n            o = opt || {};\n            taken = [];\n            _context12.prev = 2;\n            _context12.next = 5;\n            return init();\n          case 5:\n            _context12.next = 9;\n            break;\n          case 7:\n            _context12.prev = 7;\n            _context12.t0 = _context12[\"catch\"](2);\n          case 9:\n            _context12.prev = 9;\n            _context12.next = 12;\n            return FS.list();\n          case 12:\n            files = _context12.sent;\n            taken = files.map(function (f) {\n              return f.replace(/\\.csv$/i, '');\n            });\n            _context12.next = 19;\n            break;\n          case 16:\n            _context12.prev = 16;\n            _context12.t1 = _context12[\"catch\"](9);\n            taken = [];\n          case 19:\n            name = CSV.uniqueName(CSV.sanitizeName(o.name, CSV.defaultName(Date.now())), taken);\n            s = new Session({\n              name: name,\n              mac: o.mac,\n              interval: o.interval\n            });\n            _context12.prev = 21;\n            _context12.next = 24;\n            return s.open();\n          case 24:\n            _context12.next = 29;\n            break;\n          case 26:\n            _context12.prev = 26;\n            _context12.t2 = _context12[\"catch\"](21);\n            s._err = '建文件失败：' + (_context12.t2 && _context12.t2.message ? _context12.t2.message : _context12.t2);\n          case 29:\n            return _context12.abrupt(\"return\", s);\n          case 30:\n          case \"end\":\n            return _context12.stop();\n        }\n      }\n    }, _callee11, null, [[2, 7], [9, 16], [21, 26]]);\n  }));\n  return _begin.apply(this, arguments);\n}\nfunction resume(_x7, _x8) {\n  return _resume.apply(this, arguments);\n}\n/* ---------------- 列表 / 详情 ---------------- */\nfunction _resume() {\n  _resume = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee12(info, opt) {\n    var o, started, s;\n    return _regenerator.default.wrap(function _callee12$(_context13) {\n      while (1) {\n        switch (_context13.prev = _context13.next) {\n          case 0:\n            o = opt || {};\n            started = info.start || Date.now();\n            s = new Session({\n              name: info.name,\n              append: true,\n              startTs: started,\n              mac: o.mac,\n              interval: o.interval,\n              n: info.n || 0\n            });\n            _context13.next = 5;\n            return s.event('resume', '继续上次未结束的记录');\n          case 5:\n            return _context13.abrupt(\"return\", s);\n          case 6:\n          case \"end\":\n            return _context13.stop();\n        }\n      }\n    }, _callee12);\n  }));\n  return _resume.apply(this, arguments);\n}\nfunction indexEntryToItem(name, info) {\n  return {\n    id: name,\n    name: name,\n    file: name + '.csv',\n    start: info.start || 0,\n    end: info.end || 0,\n    n: info.n || 0,\n    kwh: info.kwh || 0,\n    peak: info.peak || 0,\n    avg: info.avg || 0,\n    devKwh0: info.devKwh0,\n    devKwh1: info.devKwh1,\n    min0: info.min0,\n    min1: info.min1,\n    state: info.state || 'closed',\n    interval: info.interval || 1,\n    legacy: !!info.legacy,\n    size: info.size || 0\n  };\n}\n\n/** 列表：以目录为准，索引只提供快字段 */\nfunction list() {\n  return _list.apply(this, arguments);\n}\n/** 详情用：一次读文件，拆成元信息、统计、抽样曲线、事件 */\nfunction _list() {\n  _list = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee13() {\n    var files, idx, out, i, name, info, text, p, st;\n    return _regenerator.default.wrap(function _callee13$(_context14) {\n      while (1) {\n        switch (_context14.prev = _context14.next) {\n          case 0:\n            _context14.next = 2;\n            return FS.list();\n          case 2:\n            files = _context14.sent;\n            idx = readIndex();\n            out = [];\n            i = 0;\n          case 6:\n            if (!(i < files.length)) {\n              _context14.next = 21;\n              break;\n            }\n            name = files[i].replace(/\\.csv$/i, '');\n            info = idx[name];\n            if (info) {\n              _context14.next = 17;\n              break;\n            }\n            _context14.next = 12;\n            return FS.read(files[i]);\n          case 12:\n            text = _context14.sent;\n            p = CSV.parseText(text);\n            st = CSV.summarize(p.points, p.header.interval);\n            info = {\n              start: p.header.start || st.start,\n              end: st.end,\n              n: st.n,\n              kwh: st.kwh,\n              peak: st.peak,\n              avg: st.avg,\n              devKwh0: st.devKwh0,\n              devKwh1: st.devKwh1,\n              min0: st.min0,\n              min1: st.min1,\n              state: p.state.state,\n              interval: p.header.interval,\n              size: text.length\n            };\n            putIndex(name, info);\n          case 17:\n            out.push(indexEntryToItem(name, info));\n          case 18:\n            i++;\n            _context14.next = 6;\n            break;\n          case 21:\n            // 索引里多出来的（文件已被删）顺手清掉\n            Object.keys(idx).forEach(function (k) {\n              if (files.indexOf(k + '.csv') < 0) dropIndex(k);\n            });\n            return _context14.abrupt(\"return\", out.sort(function (a, b) {\n              return (b.start || 0) - (a.start || 0);\n            }));\n          case 23:\n          case \"end\":\n            return _context14.stop();\n        }\n      }\n    }, _callee13);\n  }));\n  return _list.apply(this, arguments);\n}\nfunction load(_x9) {\n  return _load.apply(this, arguments);\n}\n/** 大文件只取抽样点画概览，避免一次建几千个对象 */\nfunction _load() {\n  _load = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee14(name) {\n    var text, parsed, stats;\n    return _regenerator.default.wrap(function _callee14$(_context15) {\n      while (1) {\n        switch (_context15.prev = _context15.next) {\n          case 0:\n            _context15.next = 2;\n            return FS.read(name + '.csv');\n          case 2:\n            text = _context15.sent;\n            if (text) {\n              _context15.next = 5;\n              break;\n            }\n            return _context15.abrupt(\"return\", null);\n          case 5:\n            parsed = CSV.parseText(text);\n            stats = CSV.summarize(parsed.points, parsed.header.interval);\n            return _context15.abrupt(\"return\", {\n              name: name,\n              header: parsed.header,\n              state: parsed.state,\n              events: parsed.events,\n              bad: parsed.bad,\n              n: parsed.points.length,\n              stats: stats,\n              size: text.length,\n              text: text,\n              points: parsed.points\n            });\n          case 8:\n          case \"end\":\n            return _context15.stop();\n        }\n      }\n    }, _callee14);\n  }));\n  return _load.apply(this, arguments);\n}\nfunction overview(_x10, _x11) {\n  return _overview.apply(this, arguments);\n}\nfunction _overview() {\n  _overview = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee15(name, maxPoints) {\n    var rec, cap;\n    return _regenerator.default.wrap(function _callee15$(_context16) {\n      while (1) {\n        switch (_context16.prev = _context16.next) {\n          case 0:\n            _context16.next = 2;\n            return load(name);\n          case 2:\n            rec = _context16.sent;\n            if (rec) {\n              _context16.next = 5;\n              break;\n            }\n            return _context16.abrupt(\"return\", null);\n          case 5:\n            cap = maxPoints || 1200;\n            return _context16.abrupt(\"return\", Object.assign({}, rec, {\n              points: CSV.thin(rec.points, cap),\n              thinned: rec.points.length > cap\n            }));\n          case 7:\n          case \"end\":\n            return _context16.stop();\n        }\n      }\n    }, _callee15);\n  }));\n  return _overview.apply(this, arguments);\n}\nfunction removeRecord(_x12) {\n  return _removeRecord.apply(this, arguments);\n}\nfunction _removeRecord() {\n  _removeRecord = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee16(name) {\n    return _regenerator.default.wrap(function _callee16$(_context17) {\n      while (1) {\n        switch (_context17.prev = _context17.next) {\n          case 0:\n            dropIndex(name);\n            _context17.next = 3;\n            return FS.remove(name + '.csv');\n          case 3:\n          case \"end\":\n            return _context17.stop();\n        }\n      }\n    }, _callee16);\n  }));\n  return _removeRecord.apply(this, arguments);\n}\nfunction renameRecord(_x13, _x14) {\n  return _renameRecord.apply(this, arguments);\n}\n/** 给没结束的记录补一行收尾（列表里手动「结束」时用） */\nfunction _renameRecord() {\n  _renameRecord = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee17(oldName, newName) {\n    var files, taken, clean, idx, info;\n    return _regenerator.default.wrap(function _callee17$(_context18) {\n      while (1) {\n        switch (_context18.prev = _context18.next) {\n          case 0:\n            _context18.next = 2;\n            return FS.list();\n          case 2:\n            files = _context18.sent;\n            taken = files.map(function (f) {\n              return f.replace(/\\.csv$/i, '');\n            });\n            clean = CSV.uniqueName(CSV.sanitizeName(newName, oldName), taken.filter(function (x) {\n              return x !== oldName;\n            }));\n            if (!(!clean || clean === oldName)) {\n              _context18.next = 7;\n              break;\n            }\n            return _context18.abrupt(\"return\", oldName);\n          case 7:\n            _context18.next = 9;\n            return FS.rename(oldName + '.csv', clean + '.csv');\n          case 9:\n            idx = readIndex();\n            info = idx[oldName] || {};\n            dropIndex(oldName);\n            putIndex(clean, info);\n            return _context18.abrupt(\"return\", clean);\n          case 14:\n          case \"end\":\n            return _context18.stop();\n        }\n      }\n    }, _callee17);\n  }));\n  return _renameRecord.apply(this, arguments);\n}\nfunction finishRecord(_x15) {\n  return _finishRecord.apply(this, arguments);\n}\n/** 批量导出到手机「下载/电瞳/」 */\nfunction _finishRecord() {\n  _finishRecord = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee18(name) {\n    var text, parsed, end;\n    return _regenerator.default.wrap(function _callee18$(_context19) {\n      while (1) {\n        switch (_context19.prev = _context19.next) {\n          case 0:\n            _context19.next = 2;\n            return FS.read(name + '.csv');\n          case 2:\n            text = _context19.sent;\n            if (text) {\n              _context19.next = 5;\n              break;\n            }\n            return _context19.abrupt(\"return\");\n          case 5:\n            if (!(text.indexOf('#STATE closed') >= 0)) {\n              _context19.next = 7;\n              break;\n            }\n            return _context19.abrupt(\"return\");\n          case 7:\n            parsed = CSV.parseText(text);\n            end = parsed.points.length ? parsed.points[parsed.points.length - 1].ts : Date.now();\n            _context19.next = 11;\n            return FS.append(name + '.csv', CSV.stateLine('closed', {\n              end: end,\n              n: parsed.points.length,\n              reason: 'manual'\n            }) + '\\n');\n          case 11:\n            putIndex(name, {\n              state: 'closed',\n              end: end\n            });\n          case 12:\n          case \"end\":\n            return _context19.stop();\n        }\n      }\n    }, _callee18);\n  }));\n  return _finishRecord.apply(this, arguments);\n}\nfunction exportAll() {\n  return _exportAll.apply(this, arguments);\n}\nfunction _exportAll() {\n  _exportAll = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee19() {\n    var files, ok, fail, lastPath, i;\n    return _regenerator.default.wrap(function _callee19$(_context20) {\n      while (1) {\n        switch (_context20.prev = _context20.next) {\n          case 0:\n            _context20.next = 2;\n            return FS.list();\n          case 2:\n            files = _context20.sent;\n            ok = [];\n            fail = [];\n            lastPath = '';\n            i = 0;\n          case 7:\n            if (!(i < files.length)) {\n              _context20.next = 21;\n              break;\n            }\n            _context20.prev = 8;\n            _context20.next = 11;\n            return FS.exportToDownloads(files[i]);\n          case 11:\n            lastPath = _context20.sent;\n            ok.push(files[i]);\n            _context20.next = 18;\n            break;\n          case 15:\n            _context20.prev = 15;\n            _context20.t0 = _context20[\"catch\"](8);\n            fail.push({\n              file: files[i],\n              msg: String(_context20.t0 && _context20.t0.message ? _context20.t0.message : _context20.t0)\n            });\n          case 18:\n            i++;\n            _context20.next = 7;\n            break;\n          case 21:\n            return _context20.abrupt(\"return\", {\n              ok: ok.length,\n              fail: fail,\n              dir: lastPath,\n              total: files.length\n            });\n          case 22:\n          case \"end\":\n            return _context20.stop();\n        }\n      }\n    }, _callee19, null, [[8, 15]]);\n  }));\n  return _exportAll.apply(this, arguments);\n}\nfunction exportOne(_x16) {\n  return _exportOne.apply(this, arguments);\n}\n/** 占用统计（列表页右上角） */\nfunction _exportOne() {\n  _exportOne = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee20(name) {\n    return _regenerator.default.wrap(function _callee20$(_context21) {\n      while (1) {\n        switch (_context21.prev = _context21.next) {\n          case 0:\n            return _context21.abrupt(\"return\", FS.exportToDownloads(name + '.csv'));\n          case 1:\n          case \"end\":\n            return _context21.stop();\n        }\n      }\n    }, _callee20);\n  }));\n  return _exportOne.apply(this, arguments);\n}\nfunction usage() {\n  return _usage.apply(this, arguments);\n}\nfunction _usage() {\n  _usage = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee21() {\n    var files, bytes, i;\n    return _regenerator.default.wrap(function _callee21$(_context22) {\n      while (1) {\n        switch (_context22.prev = _context22.next) {\n          case 0:\n            _context22.next = 2;\n            return FS.list();\n          case 2:\n            files = _context22.sent;\n            bytes = 0;\n            i = 0;\n          case 5:\n            if (!(i < files.length)) {\n              _context22.next = 13;\n              break;\n            }\n            _context22.t0 = bytes;\n            _context22.next = 9;\n            return FS.size(files[i]);\n          case 9:\n            bytes = _context22.t0 += _context22.sent;\n          case 10:\n            i++;\n            _context22.next = 5;\n            break;\n          case 13:\n            return _context22.abrupt(\"return\", {\n              count: files.length,\n              bytes: bytes\n            });\n          case 14:\n          case \"end\":\n            return _context22.stop();\n        }\n      }\n    }, _callee21);\n  }));\n  return _usage.apply(this, arguments);\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vY29tbW9uL3JlY29yZGVyLmpzIl0sIm5hbWVzIjpbIklOREVYX0tFWSIsIk9MRF9LRVkiLCJNSUdSQVRFRF9LRVkiLCJGTFVTSF9QT0lOVFMiLCJGTFVTSF9NUyIsInNhdmVkSW5kZXgiLCJyZWFkSW5kZXgiLCJvIiwidW5pIiwiZ2V0U3RvcmFnZVN5bmMiLCJlIiwid3JpdGVJbmRleCIsInNldFN0b3JhZ2VTeW5jIiwicHV0SW5kZXgiLCJuYW1lIiwiaW5mbyIsImlkeCIsIk9iamVjdCIsImFzc2lnbiIsInVwZGF0ZWQiLCJEYXRlIiwibm93IiwiZHJvcEluZGV4IiwiaW5pdFN0YXRlIiwiZG9uZSIsIm1vZGUiLCJyZXN1bWVkIiwiaW5pdCIsIkZTIiwidXNlRnMiLCJtaWdyYXRlT2xkIiwiZmluZE9wZW4iLCJmbGFnIiwiYXJyIiwidiIsIkpTT04iLCJwYXJzZSIsIkFycmF5IiwiaXNBcnJheSIsImxlbmd0aCIsImxpc3QiLCJ0YWtlbiIsImkiLCJyIiwic2FtcGxlcyIsInMiLCJDU1YiLCJ1bmlxdWVOYW1lIiwic2FuaXRpemVOYW1lIiwibWFwIiwieCIsInJlcGxhY2UiLCJmaWxlIiwibGluZXMiLCJwdXNoIiwiaGVhZGVyTGluZSIsIm1hYyIsImludGVydmFsIiwic3RhcnQiLCJ0czAiLCJsZWdhY3kiLCJub3RlIiwiZm9yRWFjaCIsImEiLCJ0cyIsInBvaW50TGluZSIsIm9rIiwicG93ZXIiLCJhbXAiLCJtb25leUNhbGMiLCJzdGF0ZUxpbmUiLCJlbmQiLCJ0czEiLCJuIiwicmVhc29uIiwiYXBwZW5kIiwiam9pbiIsImt3aCIsInBlYWsiLCJhdmciLCJkZXZLd2gwIiwiZGV2MCIsImRldkt3aDEiLCJkZXYxIiwic3RhdGUiLCJmaWxlcyIsInJlYWQiLCJ0ZXh0IiwidGFpbCIsInNsaWNlIiwiaW5kZXhPZiIsInBhcnNlZCIsInBhcnNlVGV4dCIsInBvaW50cyIsImhlYWRlciIsInNpemUiLCJTZXNzaW9uIiwib3B0Iiwic3RhcnRUcyIsImZhaWwiLCJzdW1QIiwicHJpY2UiLCJsYXN0VCIsImxhc3RQIiwiZGV2Rmlyc3QiLCJkZXZMYXN0IiwibWluRmlyc3QiLCJtaW5MYXN0IiwiY2xvc2VkIiwiX2J1ZiIsIl9sYXN0Rmx1c2giLCJfY2hhaW4iLCJQcm9taXNlIiwicmVzb2x2ZSIsIl9lcnIiLCJldmVudCIsImhlYWQiLCJfd3JpdGUiLCJraW5kIiwiZGV0YWlsIiwiZXZlbnRMaW5lIiwiZGV2S3doIiwiZGV2TWluIiwiZHQiLCJmbHVzaCIsIl90b3VjaEluZGV4IiwidGhlbiIsImNhdGNoIiwiU3RyaW5nIiwibWVzc2FnZSIsIm1pbjAiLCJtaW4xIiwibmV3TmFtZSIsImYiLCJmaWx0ZXIiLCJjbGVhbiIsInJlbmFtZSIsIm9sZE5hbWUiLCJkcm9wIiwiZHJvcHBlZCIsInJlbW92ZSIsImJlZ2luIiwiZGVmYXVsdE5hbWUiLCJvcGVuIiwicmVzdW1lIiwic3RhcnRlZCIsImluZGV4RW50cnlUb0l0ZW0iLCJpZCIsIm91dCIsInAiLCJzdCIsInN1bW1hcml6ZSIsImtleXMiLCJrIiwic29ydCIsImIiLCJsb2FkIiwic3RhdHMiLCJldmVudHMiLCJiYWQiLCJvdmVydmlldyIsIm1heFBvaW50cyIsInJlYyIsImNhcCIsInRoaW4iLCJ0aGlubmVkIiwicmVtb3ZlUmVjb3JkIiwicmVuYW1lUmVjb3JkIiwiZmluaXNoUmVjb3JkIiwiZXhwb3J0QWxsIiwibGFzdFBhdGgiLCJleHBvcnRUb0Rvd25sb2FkcyIsIm1zZyIsImRpciIsInRvdGFsIiwiZXhwb3J0T25lIiwidXNhZ2UiLCJieXRlcyIsImNvdW50Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQVNBO0FBQ0E7QUFBa0M7QUFBQTtBQVZsQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUtBLElBQU1BLFNBQVMsR0FBRyxjQUFjO0FBQ2hDLElBQU1DLE9BQU8sR0FBRyxrQkFBa0I7QUFDbEMsSUFBTUMsWUFBWSxHQUFHLGlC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QUFDN0osSUFBSSxHQUFHLE1BQU0sQ0FBQztVQUFBO1VBQUE7WUFBQTtRQUFBO01BQUE7SUFBQTtFQUFBLENBQzFDO0VBQUE7QUFBQTtBQUFBLFNBR3FCa0ssS0FBSztFQUFBO0FBQUE7QUFBQTtFQUFBLGlGQUFwQjtJQUFBO0lBQUE7TUFBQTtRQUFBO1VBQUE7WUFBQTtZQUFBLE9BQ2NwSixFQUFFLENBQUNZLElBQUksRUFBRTtVQUFBO1lBQXZCNkMsS0FBSztZQUNQNEYsS0FBSyxHQUFHLENBQUM7WUFDSnZJLENBQUMsR0FBRyxDQUFDO1VBQUE7WUFBQSxNQUFFQSxDQUFDLEdBQUcyQyxLQUFLLENBQUM5QyxNQUFNO2NBQUE7Y0FBQTtZQUFBO1lBQUEsZ0JBQy9CMEksS0FBSztZQUFBO1lBQUEsT0FBVXJKLEVBQUUsQ0FBQ21FLElBQUksQ0FBQ1YsS0FBSyxDQUFDM0MsQ0FBQyxDQUFDLENBQUM7VUFBQTtZQUFoQ3VJLEtBQUs7VUFBQTtZQUQ0QnZJLENBQUMsRUFBRTtZQUFBO1lBQUE7VUFBQTtZQUFBLG1DQUc5QjtjQUFFd0ksS0FBSyxFQUFFN0YsS0FBSyxDQUFDOUMsTUFBTTtjQUFFMEksS0FBSyxFQUFMQTtZQUFNLENBQUM7VUFBQTtVQUFBO1lBQUE7UUFBQTtNQUFBO0lBQUE7RUFBQSxDQUNyQztFQUFBO0FBQUEiLCJmaWxlIjoiMTcuanMiLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIOeUteeesyDigJTigJQg6K6w5b2V566h55CG77yI5Lya6K+dID0g5LiA5LiqIENTViDmlofku7bvvIlcbiAqXG4gKiDkuInkuKrljp/liJnvvJpcbiAqICAgMS4g6L+e5LiK5bCx5byA5paH5Lu277yM55So5oi35LiN6ZyA6KaB54K55L+d5a2Y77ybXG4gKiAgIDIuIOaUueWQjeWPquaUueaWh+S7tuWQje+8jOaVsOaNruS4jeWKqO+8jOS4gOS4quS8muivneawuOi/nOWPquacieS4gOS4quaWh+S7tu+8m1xuICogICAzLiDntKLlvJXlj6rmmK/nvJPlrZjvvIzmlofku7bmnKzouqvmiY3mmK/nnJ/nm7jvvJvntKLlvJXlkoznm67lvZXlr7nkuI3kuIrlsLHku6Xmlofku7bph43lu7rjgIJcbiAqL1xuXG5pbXBvcnQgKiBhcyBGUyBmcm9tICcuL2ZpbGVzLmpzJ1xuaW1wb3J0ICogYXMgQ1NWIGZyb20gJy4vY3N2bG9nLmpzJ1xuXG5jb25zdCBJTkRFWF9LRVkgPSAnZXllX2luZGV4X3YyJ1xuY29uc3QgT0xEX0tFWSA9ICd3YXR0X3Nlc3Npb25zX3YxJ1xuY29uc3QgTUlHUkFURURfS0VZID0gJ2V5ZV9taWdyYXRlZF92MSdcblxuLyoqIOavjyA1IOS4queCueaIliAxMCDnp5LokL3kuIDmrKHnm5jvvJrmjonnlLXmnIDlpJrkuKIgMTAg56eS77yM5Y+I5LiN6Iez5LqO5oqKIElPIOaJk+a7oSAqL1xuY29uc3QgRkxVU0hfUE9JTlRTID0gNVxuY29uc3QgRkxVU0hfTVMgPSAxMDAwMFxuXG5sZXQgc2F2ZWRJbmRleCA9IG51bGxcblxuLyogLS0tLS0tLS0tLS0tLS0tLSDntKLlvJUgLS0tLS0tLS0tLS0tLS0tLSAqL1xuXG5mdW5jdGlvbiByZWFkSW5kZXgoKSB7XG5cdGlmIChzYXZlZEluZGV4KSByZXR1cm4gc2F2ZWRJbmRleFxuXHRsZXQgbyA9IHt9XG5cdHRyeSB7XG5cdFx0byA9IHVuaS5nZXRTdG9yYWdlU3luYyhJTkRFWF9LRVkpIHx8IHt9XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRvID0ge31cblx0fVxuXHRzYXZlZEluZGV4ID0gbyAmJiB0eXBlb2YgbyA9PT0gJ29iamVjdCcgPyBvIDoge31cblx0cmV0dXJuIHNhdmVkSW5kZXhcbn1cblxuZnVuY3Rpb24gd3JpdGVJbmRleCgpIHtcblx0dHJ5IHtcblx0XHR1bmkuc2V0U3RvcmFnZVN5bmMoSU5ERVhfS0VZLCBzYXZlZEluZGV4IHx8IHt9KVxuXHR9IGNhdGNoIChlKSB7fVxufVxuXG5mdW5jdGlvbiBwdXRJbmRleChuYW1lLCBpbmZvKSB7XG5cdGNvbnN0IGlkeCA9IHJlYWRJbmRleCgpXG5cdGlkeFtuYW1lXSA9IE9iamVjdC5hc3NpZ24oe30sIGlkeFtuYW1lXSB8fCB7fSwgaW5mbywgeyB1cGRhdGVkOiBEYXRlLm5vdygpIH0pXG5cdHdyaXRlSW5kZXgoKVxufVxuXG5mdW5jdGlvbiBkcm9wSW5kZXgobmFtZSkge1xuXHRjb25zdCBpZHggPSByZWFkSW5kZXgoKVxuXHRkZWxldGUgaWR4W25hbWVdXG5cdHdyaXRlSW5kZXgoKVxufVxuXG4vKiAtLS0tLS0tLS0tLS0tLS0tIOWIneWni+WMlu+8muW7uuebruW9leOAgei/geenu+aXp+aVsOaNriAtLS0tLS0tLS0tLS0tLS0tICovXG5cbmxldCBpbml0U3RhdGUgPSB7IGRvbmU6IGZhbHNlLCBtb2RlOiAnc3RvcmFnZScsIHJlc3VtZWQ6IG51bGwgfVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaW5pdCgpIHtcblx0aWYgKGluaXRTdGF0ZS5kb25lKSByZXR1cm4gaW5pdFN0YXRlXG5cdGNvbnN0IHVzZUZzID0gYXdhaXQgRlMuaW5pdCgpXG5cdGluaXRTdGF0ZS5tb2RlID0gRlMubW9kZSgpXG5cdHRyeSB7XG5cdFx0YXdhaXQgbWlncmF0ZU9sZCgpXG5cdH0gY2F0Y2ggKGUpIHt9XG5cdGluaXRTdGF0ZS5kb25lID0gdHJ1ZVxuXHRpbml0U3RhdGUucmVzdW1lZCA9IGF3YWl0IGZpbmRPcGVuKClcblx0cmV0dXJuIGluaXRTdGF0ZVxufVxuXG5leHBvcnQgZnVuY3Rpb24gbW9kZSgpIHtcblx0cmV0dXJuIEZTLm1vZGUoKVxufVxuXG4vKiog6ICB55qEIHVuaSDlrZjlgqjorrDlvZXvvIjkuIrkuIDniYggc3RvcmUuanMg55qE5qC85byP77yJ5LiA5qyh5oCn6L2s5oiQIENTVu+8jOWOn+aVsOaNruS/neeVmeS4jeWKqCAqL1xuYXN5bmMgZnVuY3Rpb24gbWlncmF0ZU9sZCgpIHtcblx0bGV0IGZsYWcgPSAnJ1xuXHR0cnkge1xuXHRcdGZsYWcgPSB1bmkuZ2V0U3RvcmFnZVN5bmMoTUlHUkFURURfS0VZKVxuXHR9IGNhdGNoIChlKSB7fVxuXHRpZiAoZmxhZykgcmV0dXJuXG5cdGxldCBhcnIgPSBbXVxuXHR0cnkge1xuXHRcdGNvbnN0IHYgPSB1bmkuZ2V0U3RvcmFnZVN5bmMoT0xEX0tFWSlcblx0XHRhcnIgPSB0eXBlb2YgdiA9PT0gJ3N0cmluZycgPyBKU09OLnBhcnNlKHYpIDogKHYgfHwgW10pXG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRhcnIgPSBbXVxuXHR9XG5cdGlmICghQXJyYXkuaXNBcnJheShhcnIpIHx8ICFhcnIubGVuZ3RoKSB7XG5cdFx0dHJ5IHsgdW5pLnNldFN0b3JhZ2VTeW5jKE1JR1JBVEVEX0tFWSwgJzEnKSB9IGNhdGNoIChlKSB7fVxuXHRcdHJldHVyblxuXHR9XG5cdGNvbnN0IHRha2VuID0gYXdhaXQgRlMubGlzdCgpXG5cdGZvciAobGV0IGkgPSBhcnIubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcblx0XHRjb25zdCByID0gYXJyW2ldIHx8IHt9XG5cdFx0Y29uc3Qgc2FtcGxlcyA9IHIucyB8fCBbXVxuXHRcdGlmIChzYW1wbGVzLmxlbmd0aCA8IDIpIGNvbnRpbnVlXG5cdFx0bGV0IG5hbWUgPSBDU1YudW5pcXVlTmFtZShDU1Yuc2FuaXRpemVOYW1lKHIubmFtZSwgJ+aXp+iusOW9lScpLCB0YWtlbi5tYXAoKHgpID0+IHgucmVwbGFjZSgvXFwuY3N2JC9pLCAnJykpKVxuXHRcdGxldCBmaWxlID0gbmFtZSArICcuY3N2J1xuXHRcdGNvbnN0IGxpbmVzID0gW11cblx0XHRsaW5lcy5wdXNoKCdcXHVGRUZGJyArIENTVi5oZWFkZXJMaW5lKHsgbWFjOiAnJywgaW50ZXJ2YWw6IHIuaW50ZXJ2YWwgfHwgMSwgc3RhcnQ6IHIudHMwIHx8IERhdGUubm93KCksIGxlZ2FjeTogdHJ1ZSwgbm90ZTogJ+eUseaXp+eJiOiusOW9lei9rOaNoicgfSkpXG5cdFx0c2FtcGxlcy5mb3JFYWNoKChhKSA9PiB7XG5cdFx0XHRjb25zdCB0cyA9IChyLnRzMCB8fCAwKSArIChhWzBdIHx8IDApXG5cdFx0XHRsaW5lcy5wdXNoKENTVi5wb2ludExpbmUoeyB0cywgb2s6IHRydWUsIHBvd2VyOiBhWzFdLCBhbXA6IGFbMl0sIG1vbmV5Q2FsYzogbnVsbCB9KSlcblx0XHR9KVxuXHRcdGxpbmVzLnB1c2goQ1NWLnN0YXRlTGluZSgnY2xvc2VkJywgeyBlbmQ6IHIudHMxIHx8IChyLnRzMCB8fCAwKSArIChzYW1wbGVzW3NhbXBsZXMubGVuZ3RoIC0gMV1bMF0gfHwgMCksIG46IHNhbXBsZXMubGVuZ3RoLCByZWFzb246ICdtaWdyYXRlZCcgfSkpXG5cdFx0dHJ5IHtcblx0XHRcdGF3YWl0IEZTLmFwcGVuZChmaWxlLCBsaW5lcy5qb2luKCdcXG4nKSArICdcXG4nKVxuXHRcdFx0cHV0SW5kZXgobmFtZSwge1xuXHRcdFx0XHRzdGFydDogci50czAgfHwgMCwgZW5kOiByLnRzMSB8fCAwLCBuOiBzYW1wbGVzLmxlbmd0aCxcblx0XHRcdFx0a3doOiByLmt3aCB8fCAwLCBwZWFrOiByLnBlYWsgfHwgMCwgYXZnOiByLmF2ZyB8fCAwLFxuXHRcdFx0XHRkZXZLd2gwOiByLmRldjAgfHwgMCwgZGV2S3doMTogci5kZXYxIHx8IDAsXG5cdFx0XHRcdHN0YXRlOiAnY2xvc2VkJywgaW50ZXJ2YWw6IHIuaW50ZXJ2YWwgfHwgMSwgbGVnYWN5OiB0cnVlXG5cdFx0XHR9KVxuXHRcdFx0dGFrZW4ucHVzaChmaWxlKVxuXHRcdH0gY2F0Y2ggKGUpIHt9XG5cdH1cblx0dHJ5IHsgdW5pLnNldFN0b3JhZ2VTeW5jKE1JR1JBVEVEX0tFWSwgJzEnKSB9IGNhdGNoIChlKSB7fVxufVxuXG4vKiog5ZCv5Yqo5pe25om+44CM5rKh5YaZICNTVEFURSBjbG9zZWTjgI3nmoTmlofku7bvvJrkuIrmrKHmmK/ooqvmnYDmjonnmoTvvIzpl67nlKjmiLfopoHkuI3opoHnu63lhpkgKi9cbmFzeW5jIGZ1bmN0aW9uIGZpbmRPcGVuKCkge1xuXHRjb25zdCBmaWxlcyA9IGF3YWl0IEZTLmxpc3QoKVxuXHRjb25zdCBpZHggPSByZWFkSW5kZXgoKVxuXHRmb3IgKGxldCBpID0gMDsgaSA8IGZpbGVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0Y29uc3QgbmFtZSA9IGZpbGVzW2ldLnJlcGxhY2UoL1xcLmNzdiQvaSwgJycpXG5cdFx0Ly8g57Si5byV6K+05pyJ5pS25bC+55qE5bCx6Lez6L+H77yM5Yir5Li65LqG5LiA5Liq5bey57uP5YWz5aW955qE5paH5Lu25Y676K+75pW05Liq5paH5Lu2XG5cdFx0aWYgKGlkeFtuYW1lXSAmJiBpZHhbbmFtZV0uc3RhdGUgPT09ICdjbG9zZWQnKSBjb250aW51ZVxuXHRcdGNvbnN0IHRleHQgPSBhd2FpdCBGUy5yZWFkKGZpbGVzW2ldKVxuXHRcdGlmICghdGV4dCkgY29udGludWVcblx0XHRjb25zdCB0YWlsID0gdGV4dC5zbGljZSgtNDAwKVxuXHRcdGlmICh0YWlsLmluZGV4T2YoJyNTVEFURSBjbG9zZWQnKSA+PSAwKSB7XG5cdFx0XHRwdXRJbmRleChuYW1lLCB7IHN0YXRlOiAnY2xvc2VkJyB9KVxuXHRcdFx0Y29udGludWVcblx0XHR9XG5cdFx0Y29uc3QgcGFyc2VkID0gQ1NWLnBhcnNlVGV4dCh0ZXh0KVxuXHRcdHJldHVybiB7XG5cdFx0XHRuYW1lLFxuXHRcdFx0ZmlsZTogZmlsZXNbaV0sXG5cdFx0XHRuOiBwYXJzZWQucG9pbnRzLmxlbmd0aCxcblx0XHRcdHN0YXJ0OiBwYXJzZWQuaGVhZGVyLnN0YXJ0IHx8IChwYXJzZWQucG9pbnRzWzBdICYmIHBhcnNlZC5wb2ludHNbMF0udHMpIHx8IDAsXG5cdFx0XHRzaXplOiB0ZXh0Lmxlbmd0aFxuXHRcdH1cblx0fVxuXHRyZXR1cm4gbnVsbFxufVxuXG4vKiAtLS0tLS0tLS0tLS0tLS0tIOS8muivnSAtLS0tLS0tLS0tLS0tLS0tICovXG5cbmV4cG9ydCBjbGFzcyBTZXNzaW9uIHtcblx0Y29uc3RydWN0b3Iob3B0KSB7XG5cdFx0Y29uc3QgbyA9IG9wdCB8fCB7fVxuXHRcdHRoaXMubmFtZSA9IG8ubmFtZVxuXHRcdHRoaXMuZmlsZSA9IG8ubmFtZSArICcuY3N2J1xuXHRcdHRoaXMubWFjID0gby5tYWMgfHwgJydcblx0XHR0aGlzLmludGVydmFsID0gby5pbnRlcnZhbCB8fCAxXG5cdFx0dGhpcy5zdGFydFRzID0gby5hcHBlbmQgPyAoby5zdGFydFRzIHx8IERhdGUubm93KCkpIDogRGF0ZS5ub3coKVxuXHRcdHRoaXMuYXBwZW5kID0gISFvLmFwcGVuZFxuXHRcdHRoaXMubiA9IG8ubiB8fCAwXG5cdFx0dGhpcy5vayA9IDBcblx0XHR0aGlzLmZhaWwgPSAwXG5cdFx0dGhpcy5rd2ggPSAwXG5cdFx0dGhpcy5wZWFrID0gMFxuXHRcdHRoaXMuc3VtUCA9IDBcblx0XHR0aGlzLnByaWNlID0gMFxuXHRcdHRoaXMubGFzdFQgPSAwXG5cdFx0dGhpcy5sYXN0UCA9IDBcblx0XHR0aGlzLmRldkZpcnN0ID0gbnVsbFxuXHRcdHRoaXMuZGV2TGFzdCA9IG51bGxcblx0XHR0aGlzLm1pbkZpcnN0ID0gbnVsbFxuXHRcdHRoaXMubWluTGFzdCA9IG51bGxcblx0XHR0aGlzLmNsb3NlZCA9IGZhbHNlXG5cdFx0dGhpcy5fYnVmID0gW11cblx0XHR0aGlzLl9sYXN0Rmx1c2ggPSBEYXRlLm5vdygpXG5cdFx0dGhpcy5fY2hhaW4gPSBQcm9taXNlLnJlc29sdmUoKVxuXHRcdHRoaXMuX2VyciA9ICcnXG5cdH1cblxuXHQvKiog5YaZ5aS077yI5paw5paH5Lu25omN5YaZ77yJICovXG5cdGFzeW5jIG9wZW4oKSB7XG5cdFx0aWYgKHRoaXMuYXBwZW5kKSB7XG5cdFx0XHRhd2FpdCB0aGlzLmV2ZW50KCdyZXN1bWUnLCAn5pys6L2u5o6l552A5YaZJylcblx0XHRcdHJldHVyblxuXHRcdH1cblx0XHRjb25zdCBoZWFkID0gJ1xcdUZFRkYnICsgQ1NWLmhlYWRlckxpbmUoeyBtYWM6IHRoaXMubWFjLCBpbnRlcnZhbDogdGhpcy5pbnRlcnZhbCwgc3RhcnQ6IHRoaXMuc3RhcnRUcyB9KSArICdcXG4nXG5cdFx0YXdhaXQgdGhpcy5fd3JpdGUoaGVhZClcblx0XHRhd2FpdCB0aGlzLmV2ZW50KCdvcGVuJywgJ+W8gOWni+mHh+agtycpXG5cdH1cblxuXHRhc3luYyBldmVudChraW5kLCBkZXRhaWwpIHtcblx0XHRhd2FpdCB0aGlzLl93cml0ZShDU1YuZXZlbnRMaW5lKERhdGUubm93KCksIGtpbmQsIGRldGFpbCkgKyAnXFxuJylcblx0fVxuXG5cdC8qKiDkuIDkuKrph4fmoLfngrnvvJrlhoXlrZjph4zmlJLnnYDvvIzovr7liLDpmIjlgLzlho3okL3nm5ggKi9cblx0YXN5bmMgcHVzaChzKSB7XG5cdFx0Y29uc3Qgbm93ID0gRGF0ZS5ub3coKVxuXHRcdGNvbnN0IHRzID0gcy50cyB8fCBub3dcblx0XHR0aGlzLm4rK1xuXHRcdGlmIChzLm9rID09PSBmYWxzZSkgdGhpcy5mYWlsKytcblx0XHRlbHNlIHRoaXMub2srK1xuXHRcdGlmIChzLnBvd2VyID4gdGhpcy5wZWFrKSB0aGlzLnBlYWsgPSBzLnBvd2VyXG5cdFx0dGhpcy5zdW1QICs9IHMucG93ZXJcblx0XHRpZiAocy5wcmljZSAhPSBudWxsKSB0aGlzLnByaWNlID0gcy5wcmljZVxuXHRcdGlmIChzLmRldkt3aCAhPSBudWxsKSB7XG5cdFx0XHRpZiAodGhpcy5kZXZGaXJzdCA9PT0gbnVsbCkgdGhpcy5kZXZGaXJzdCA9IHMuZGV2S3doXG5cdFx0XHR0aGlzLmRldkxhc3QgPSBzLmRldkt3aFxuXHRcdH1cblx0XHRpZiAocy5kZXZNaW4gIT0gbnVsbCkge1xuXHRcdFx0aWYgKHRoaXMubWluRmlyc3QgPT09IG51bGwpIHRoaXMubWluRmlyc3QgPSBzLmRldk1pblxuXHRcdFx0dGhpcy5taW5MYXN0ID0gcy5kZXZNaW5cblx0XHR9XG5cdFx0aWYgKHRoaXMubGFzdFQgJiYgdHMgPiB0aGlzLmxhc3RUKSB7XG5cdFx0XHRjb25zdCBkdCA9IHRzIC0gdGhpcy5sYXN0VFxuXHRcdFx0aWYgKGR0IDwgMTIwMDAwKSB0aGlzLmt3aCArPSAodGhpcy5sYXN0UCArIHMucG93ZXIpIC8gMiAqIGR0IC8gMTAwMCAvIDM2MDAgLyAxMDAwXG5cdFx0fVxuXHRcdHRoaXMubGFzdFQgPSB0c1xuXHRcdHRoaXMubGFzdFAgPSBzLnBvd2VyXG5cblx0XHR0aGlzLl9idWYucHVzaChDU1YucG9pbnRMaW5lKHMpKVxuXHRcdGlmICh0aGlzLl9idWYubGVuZ3RoID49IEZMVVNIX1BPSU5UUyB8fCBub3cgLSB0aGlzLl9sYXN0Rmx1c2ggPj0gRkxVU0hfTVMpIHtcblx0XHRcdGF3YWl0IHRoaXMuZmx1c2goKVxuXHRcdH1cblx0fVxuXG5cdGFzeW5jIGZsdXNoKCkge1xuXHRcdGlmICghdGhpcy5fYnVmLmxlbmd0aCkgcmV0dXJuXG5cdFx0Y29uc3QgdGV4dCA9IHRoaXMuX2J1Zi5qb2luKCdcXG4nKSArICdcXG4nXG5cdFx0dGhpcy5fYnVmID0gW11cblx0XHR0aGlzLl9sYXN0Rmx1c2ggPSBEYXRlLm5vdygpXG5cdFx0YXdhaXQgdGhpcy5fd3JpdGUodGV4dClcblx0XHR0aGlzLl90b3VjaEluZGV4KClcblx0fVxuXG5cdF93cml0ZSh0ZXh0KSB7XG5cdFx0Y29uc3QgbmFtZSA9IHRoaXMuZmlsZVxuXHRcdHRoaXMuX2NoYWluID0gdGhpcy5fY2hhaW4udGhlbigoKSA9PiBGUy5hcHBlbmQobmFtZSwgdGV4dCkpLmNhdGNoKChlKSA9PiB7XG5cdFx0XHR0aGlzLl9lcnIgPSBTdHJpbmcoZSAmJiBlLm1lc3NhZ2UgPyBlLm1lc3NhZ2UgOiBlKVxuXHRcdH0pXG5cdFx0cmV0dXJuIHRoaXMuX2NoYWluXG5cdH1cblxuXHRfdG91Y2hJbmRleCgpIHtcblx0XHRwdXRJbmRleCh0aGlzLm5hbWUsIHtcblx0XHRcdHN0YXJ0OiB0aGlzLnN0YXJ0VHMsIGVuZDogdGhpcy5sYXN0VCB8fCBEYXRlLm5vdygpLCBuOiB0aGlzLm4sXG5cdFx0XHRrd2g6IHRoaXMua3doLCBwZWFrOiB0aGlzLnBlYWssIGF2ZzogdGhpcy5uID8gdGhpcy5zdW1QIC8gdGhpcy5uIDogMCxcblx0XHRcdGRldkt3aDA6IHRoaXMuZGV2Rmlyc3QsIGRldkt3aDE6IHRoaXMuZGV2TGFzdCxcblx0XHRcdG1pbjA6IHRoaXMubWluRmlyc3QsIG1pbjE6IHRoaXMubWluTGFzdCxcblx0XHRcdHN0YXRlOiAnb3BlbicsIGludGVydmFsOiB0aGlzLmludGVydmFsLCBsZWdhY3k6IGZhbHNlXG5cdFx0fSlcblx0fVxuXG5cdC8qKiDmlLnlkI3vvJpmbHVzaCDihpIg5YWz5YaZIOKGkiBtb3ZlVG8g4oaSIOaNouWQjee7p+e7reWGmeOAguaVsOaNruS4gOihjOS4jeWKqCAqL1xuXHRhc3luYyByZW5hbWUobmV3TmFtZSkge1xuXHRcdGNvbnN0IGZpbGVzID0gYXdhaXQgRlMubGlzdCgpXG5cdFx0Y29uc3QgdGFrZW4gPSBmaWxlcy5tYXAoKGYpID0+IGYucmVwbGFjZSgvXFwuY3N2JC9pLCAnJykpLmZpbHRlcigobikgPT4gbiAhPT0gdGhpcy5uYW1lKVxuXHRcdGNvbnN0IGNsZWFuID0gQ1NWLnVuaXF1ZU5hbWUoQ1NWLnNhbml0aXplTmFtZShuZXdOYW1lLCB0aGlzLm5hbWUpLCB0YWtlbilcblx0XHRpZiAoIWNsZWFuIHx8IGNsZWFuID09PSB0aGlzLm5hbWUpIHJldHVybiB0aGlzLm5hbWVcblx0XHRhd2FpdCB0aGlzLmZsdXNoKClcblx0XHRhd2FpdCB0aGlzLl9jaGFpblxuXHRcdGF3YWl0IEZTLnJlbmFtZSh0aGlzLmZpbGUsIGNsZWFuICsgJy5jc3YnKVxuXHRcdGRyb3BJbmRleCh0aGlzLm5hbWUpXG5cdFx0Y29uc3Qgb2xkTmFtZSA9IHRoaXMubmFtZVxuXHRcdHRoaXMubmFtZSA9IGNsZWFuXG5cdFx0dGhpcy5maWxlID0gY2xlYW4gKyAnLmNzdidcblx0XHR0aGlzLl90b3VjaEluZGV4KClcblx0XHRyZXR1cm4gdGhpcy5uYW1lXG5cdH1cblxuXHQvKiog5q2j5bi457uT5p2f77ya5YaZ5pS25bC+6KGM77yM5LiL5LiA5qyh6L+e5o6l5omN5byA5paw5paH5Lu2ICovXG5cdGFzeW5jIGZpbmlzaChyZWFzb24pIHtcblx0XHQvLyDov57nnYDnnIvkuIDnnLzlsLHmlq3nmoTjgIzmjqLpkojkvJror53jgI3kuI3lgLzlvpfljaDliJfooajvvJrlsJHkuo4gMyDkuKrngrnnm7TmjqXliKBcblx0XHRpZiAodGhpcy5uIDwgMykge1xuXHRcdFx0YXdhaXQgdGhpcy5kcm9wKClcblx0XHRcdHJldHVybiB7IGRyb3BwZWQ6IHRydWUsIG46IHRoaXMubiB9XG5cdFx0fVxuXHRcdGF3YWl0IHRoaXMuZmx1c2goKVxuXHRcdGF3YWl0IHRoaXMuX2NoYWluXG5cdFx0YXdhaXQgdGhpcy5fd3JpdGUoQ1NWLnN0YXRlTGluZSgnY2xvc2VkJywgeyBlbmQ6IHRoaXMubGFzdFQgfHwgRGF0ZS5ub3coKSwgbjogdGhpcy5uLCByZWFzb246IHJlYXNvbiB8fCAndXNlcicgfSkgKyAnXFxuJylcblx0XHRhd2FpdCB0aGlzLl9jaGFpblxuXHRcdHRoaXMuY2xvc2VkID0gdHJ1ZVxuXHRcdHB1dEluZGV4KHRoaXMubmFtZSwge1xuXHRcdFx0c3RhcnQ6IHRoaXMuc3RhcnRUcywgZW5kOiB0aGlzLmxhc3RUIHx8IERhdGUubm93KCksIG46IHRoaXMubixcblx0XHRcdGt3aDogdGhpcy5rd2gsIHBlYWs6IHRoaXMucGVhaywgYXZnOiB0aGlzLm4gPyB0aGlzLnN1bVAgLyB0aGlzLm4gOiAwLFxuXHRcdFx0ZGV2S3doMDogdGhpcy5kZXZGaXJzdCwgZGV2S3doMTogdGhpcy5kZXZMYXN0LFxuXHRcdFx0bWluMDogdGhpcy5taW5GaXJzdCwgbWluMTogdGhpcy5taW5MYXN0LFxuXHRcdFx0c3RhdGU6ICdjbG9zZWQnLCBpbnRlcnZhbDogdGhpcy5pbnRlcnZhbCwgbGVnYWN5OiBmYWxzZVxuXHRcdH0pXG5cdH1cblxuXHQvKiog5aSq55+t55qE5Lya6K+d77yI6L+e552A55yL5LiA55y85bCx5pat77yJ55u05o6l5Yig5o6J77yM5Yir5oqK5YiX6KGo5aGe5ruhICovXG5cdGFzeW5jIGRyb3AoKSB7XG5cdFx0YXdhaXQgdGhpcy5fY2hhaW5cblx0XHR0aGlzLmNsb3NlZCA9IHRydWVcblx0XHRkcm9wSW5kZXgodGhpcy5uYW1lKVxuXHRcdHRyeSB7XG5cdFx0XHRhd2FpdCBGUy5yZW1vdmUodGhpcy5maWxlKVxuXHRcdH0gY2F0Y2ggKGUpIHt9XG5cdH1cbn1cblxuLyoqIOW8gOS4gOadoeaWsOiusOW9leOAguS7u+S9leS4gOatpeWHuumUmemDveS4jeaKm++8jOacgOW3ruS5n+e7meS4gOS4quiDveWGmeWGheWtmOeahOS8muivne+8jOS/neivgemHh+agt+S4jeS4reaWrSAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGJlZ2luKG9wdCkge1xuXHRjb25zdCBvID0gb3B0IHx8IHt9XG5cdGxldCB0YWtlbiA9IFtdXG5cdHRyeSB7XG5cdFx0YXdhaXQgaW5pdCgpXG5cdH0gY2F0Y2ggKGUpIHt9XG5cdHRyeSB7XG5cdFx0Y29uc3QgZmlsZXMgPSBhd2FpdCBGUy5saXN0KClcblx0XHR0YWtlbiA9IGZpbGVzLm1hcCgoZikgPT4gZi5yZXBsYWNlKC9cXC5jc3YkL2ksICcnKSlcblx0fSBjYXRjaCAoZSkge1xuXHRcdHRha2VuID0gW11cblx0fVxuXHRjb25zdCBuYW1lID0gQ1NWLnVuaXF1ZU5hbWUoQ1NWLnNhbml0aXplTmFtZShvLm5hbWUsIENTVi5kZWZhdWx0TmFtZShEYXRlLm5vdygpKSksIHRha2VuKVxuXHRjb25zdCBzID0gbmV3IFNlc3Npb24oeyBuYW1lLCBtYWM6IG8ubWFjLCBpbnRlcnZhbDogby5pbnRlcnZhbCB9KVxuXHR0cnkge1xuXHRcdGF3YWl0IHMub3BlbigpXG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRzLl9lcnIgPSAn5bu65paH5Lu25aSx6LSl77yaJyArIChlICYmIGUubWVzc2FnZSA/IGUubWVzc2FnZSA6IGUpXG5cdH1cblx0cmV0dXJuIHNcbn1cblxuLyoqIOaOpeedgOS4iuasoeayoee7k+adn+eahOaWh+S7tuWGmSAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlc3VtZShpbmZvLCBvcHQpIHtcblx0Y29uc3QgbyA9IG9wdCB8fCB7fVxuXHRjb25zdCBzdGFydGVkID0gaW5mby5zdGFydCB8fCBEYXRlLm5vdygpXG5cdGNvbnN0IHMgPSBuZXcgU2Vzc2lvbih7XG5cdFx0bmFtZTogaW5mby5uYW1lLCBhcHBlbmQ6IHRydWUsIHN0YXJ0VHM6IHN0YXJ0ZWQsXG5cdFx0bWFjOiBvLm1hYywgaW50ZXJ2YWw6IG8uaW50ZXJ2YWwsIG46IGluZm8ubiB8fCAwXG5cdH0pXG5cdGF3YWl0IHMuZXZlbnQoJ3Jlc3VtZScsICfnu6fnu63kuIrmrKHmnKrnu5PmnZ/nmoTorrDlvZUnKVxuXHRyZXR1cm4gc1xufVxuXG4vKiAtLS0tLS0tLS0tLS0tLS0tIOWIl+ihqCAvIOivpuaDhSAtLS0tLS0tLS0tLS0tLS0tICovXG5cbmZ1bmN0aW9uIGluZGV4RW50cnlUb0l0ZW0obmFtZSwgaW5mbykge1xuXHRyZXR1cm4ge1xuXHRcdGlkOiBuYW1lLFxuXHRcdG5hbWUsXG5cdFx0ZmlsZTogbmFtZSArICcuY3N2Jyxcblx0XHRzdGFydDogaW5mby5zdGFydCB8fCAwLFxuXHRcdGVuZDogaW5mby5lbmQgfHwgMCxcblx0XHRuOiBpbmZvLm4gfHwgMCxcblx0XHRrd2g6IGluZm8ua3doIHx8IDAsXG5cdFx0cGVhazogaW5mby5wZWFrIHx8IDAsXG5cdFx0YXZnOiBpbmZvLmF2ZyB8fCAwLFxuXHRcdGRldkt3aDA6IGluZm8uZGV2S3doMCxcblx0XHRkZXZLd2gxOiBpbmZvLmRldkt3aDEsXG5cdFx0bWluMDogaW5mby5taW4wLFxuXHRcdG1pbjE6IGluZm8ubWluMSxcblx0XHRzdGF0ZTogaW5mby5zdGF0ZSB8fCAnY2xvc2VkJyxcblx0XHRpbnRlcnZhbDogaW5mby5pbnRlcnZhbCB8fCAxLFxuXHRcdGxlZ2FjeTogISFpbmZvLmxlZ2FjeSxcblx0XHRzaXplOiBpbmZvLnNpemUgfHwgMFxuXHR9XG59XG5cbi8qKiDliJfooajvvJrku6Xnm67lvZXkuLrlh4bvvIzntKLlvJXlj6rmj5Dkvpvlv6vlrZfmrrUgKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsaXN0KCkge1xuXHRjb25zdCBmaWxlcyA9IGF3YWl0IEZTLmxpc3QoKVxuXHRjb25zdCBpZHggPSByZWFkSW5kZXgoKVxuXHRjb25zdCBvdXQgPSBbXVxuXHRmb3IgKGxldCBpID0gMDsgaSA8IGZpbGVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0Y29uc3QgbmFtZSA9IGZpbGVzW2ldLnJlcGxhY2UoL1xcLmNzdiQvaSwgJycpXG5cdFx0bGV0IGluZm8gPSBpZHhbbmFtZV1cblx0XHRpZiAoIWluZm8pIHtcblx0XHRcdC8vIOe0ouW8lemHjOayoeacie+8iOiiq+a4hei/hyAvIOS7juWIq+WkhOaLt+i/m+adpeeahO+8ie+8jOeOsOWcuuihpeS4gOadoVxuXHRcdFx0Y29uc3QgdGV4dCA9IGF3YWl0IEZTLnJlYWQoZmlsZXNbaV0pXG5cdFx0XHRjb25zdCBwID0gQ1NWLnBhcnNlVGV4dCh0ZXh0KVxuXHRcdFx0Y29uc3Qgc3QgPSBDU1Yuc3VtbWFyaXplKHAucG9pbnRzLCBwLmhlYWRlci5pbnRlcnZhbClcblx0XHRcdGluZm8gPSB7XG5cdFx0XHRcdHN0YXJ0OiBwLmhlYWRlci5zdGFydCB8fCBzdC5zdGFydCwgZW5kOiBzdC5lbmQsIG46IHN0Lm4sIGt3aDogc3Qua3doLFxuXHRcdFx0XHRwZWFrOiBzdC5wZWFrLCBhdmc6IHN0LmF2ZywgZGV2S3doMDogc3QuZGV2S3doMCwgZGV2S3doMTogc3QuZGV2S3doMSxcblx0XHRcdFx0bWluMDogc3QubWluMCwgbWluMTogc3QubWluMSwgc3RhdGU6IHAuc3RhdGUuc3RhdGUsIGludGVydmFsOiBwLmhlYWRlci5pbnRlcnZhbCxcblx0XHRcdFx0c2l6ZTogdGV4dC5sZW5ndGhcblx0XHRcdH1cblx0XHRcdHB1dEluZGV4KG5hbWUsIGluZm8pXG5cdFx0fVxuXHRcdG91dC5wdXNoKGluZGV4RW50cnlUb0l0ZW0obmFtZSwgaW5mbykpXG5cdH1cblx0Ly8g57Si5byV6YeM5aSa5Ye65p2l55qE77yI5paH5Lu25bey6KKr5Yig77yJ6aG65omL5riF5o6JXG5cdE9iamVjdC5rZXlzKGlkeCkuZm9yRWFjaCgoaykgPT4ge1xuXHRcdGlmIChmaWxlcy5pbmRleE9mKGsgKyAnLmNzdicpIDwgMCkgZHJvcEluZGV4KGspXG5cdH0pXG5cdHJldHVybiBvdXQuc29ydCgoYSwgYikgPT4gKGIuc3RhcnQgfHwgMCkgLSAoYS5zdGFydCB8fCAwKSlcbn1cblxuLyoqIOivpuaDheeUqO+8muS4gOasoeivu+aWh+S7tu+8jOaLhuaIkOWFg+S/oeaBr+OAgee7n+iuoeOAgeaKveagt+absue6v+OAgeS6i+S7tiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWQobmFtZSkge1xuXHRjb25zdCB0ZXh0ID0gYXdhaXQgRlMucmVhZChuYW1lICsgJy5jc3YnKVxuXHRpZiAoIXRleHQpIHJldHVybiBudWxsXG5cdGNvbnN0IHBhcnNlZCA9IENTVi5wYXJzZVRleHQodGV4dClcblx0Y29uc3Qgc3RhdHMgPSBDU1Yuc3VtbWFyaXplKHBhcnNlZC5wb2ludHMsIHBhcnNlZC5oZWFkZXIuaW50ZXJ2YWwpXG5cdHJldHVybiB7XG5cdFx0bmFtZSxcblx0XHRoZWFkZXI6IHBhcnNlZC5oZWFkZXIsXG5cdFx0c3RhdGU6IHBhcnNlZC5zdGF0ZSxcblx0XHRldmVudHM6IHBhcnNlZC5ldmVudHMsXG5cdFx0YmFkOiBwYXJzZWQuYmFkLFxuXHRcdG46IHBhcnNlZC5wb2ludHMubGVuZ3RoLFxuXHRcdHN0YXRzLFxuXHRcdHNpemU6IHRleHQubGVuZ3RoLFxuXHRcdHRleHQsXG5cdFx0cG9pbnRzOiBwYXJzZWQucG9pbnRzXG5cdH1cbn1cblxuLyoqIOWkp+aWh+S7tuWPquWPluaKveagt+eCueeUu+amguiniO+8jOmBv+WFjeS4gOasoeW7uuWHoOWNg+S4quWvueixoSAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIG92ZXJ2aWV3KG5hbWUsIG1heFBvaW50cykge1xuXHRjb25zdCByZWMgPSBhd2FpdCBsb2FkKG5hbWUpXG5cdGlmICghcmVjKSByZXR1cm4gbnVsbFxuXHRjb25zdCBjYXAgPSBtYXhQb2ludHMgfHwgMTIwMFxuXHRyZXR1cm4gT2JqZWN0LmFzc2lnbih7fSwgcmVjLCB7XG5cdFx0cG9pbnRzOiBDU1YudGhpbihyZWMucG9pbnRzLCBjYXApLFxuXHRcdHRoaW5uZWQ6IHJlYy5wb2ludHMubGVuZ3RoID4gY2FwXG5cdH0pXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiByZW1vdmVSZWNvcmQobmFtZSkge1xuXHRkcm9wSW5kZXgobmFtZSlcblx0YXdhaXQgRlMucmVtb3ZlKG5hbWUgKyAnLmNzdicpXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiByZW5hbWVSZWNvcmQob2xkTmFtZSwgbmV3TmFtZSkge1xuXHRjb25zdCBmaWxlcyA9IGF3YWl0IEZTLmxpc3QoKVxuXHRjb25zdCB0YWtlbiA9IGZpbGVzLm1hcCgoZikgPT4gZi5yZXBsYWNlKC9cXC5jc3YkL2ksICcnKSlcblx0Y29uc3QgY2xlYW4gPSBDU1YudW5pcXVlTmFtZShDU1Yuc2FuaXRpemVOYW1lKG5ld05hbWUsIG9sZE5hbWUpLCB0YWtlbi5maWx0ZXIoKHgpID0+IHggIT09IG9sZE5hbWUpKVxuXHRpZiAoIWNsZWFuIHx8IGNsZWFuID09PSBvbGROYW1lKSByZXR1cm4gb2xkTmFtZVxuXHRhd2FpdCBGUy5yZW5hbWUob2xkTmFtZSArICcuY3N2JywgY2xlYW4gKyAnLmNzdicpXG5cdGNvbnN0IGlkeCA9IHJlYWRJbmRleCgpXG5cdGNvbnN0IGluZm8gPSBpZHhbb2xkTmFtZV0gfHwge31cblx0ZHJvcEluZGV4KG9sZE5hbWUpXG5cdHB1dEluZGV4KGNsZWFuLCBpbmZvKVxuXHRyZXR1cm4gY2xlYW5cbn1cblxuLyoqIOe7meayoee7k+adn+eahOiusOW9leihpeS4gOihjOaUtuWwvu+8iOWIl+ihqOmHjOaJi+WKqOOAjOe7k+adn+OAjeaXtueUqO+8iSAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGZpbmlzaFJlY29yZChuYW1lKSB7XG5cdGNvbnN0IHRleHQgPSBhd2FpdCBGUy5yZWFkKG5hbWUgKyAnLmNzdicpXG5cdGlmICghdGV4dCkgcmV0dXJuXG5cdGlmICh0ZXh0LmluZGV4T2YoJyNTVEFURSBjbG9zZWQnKSA+PSAwKSByZXR1cm5cblx0Y29uc3QgcGFyc2VkID0gQ1NWLnBhcnNlVGV4dCh0ZXh0KVxuXHRjb25zdCBlbmQgPSBwYXJzZWQucG9pbnRzLmxlbmd0aCA/IHBhcnNlZC5wb2ludHNbcGFyc2VkLnBvaW50cy5sZW5ndGggLSAxXS50cyA6IERhdGUubm93KClcblx0YXdhaXQgRlMuYXBwZW5kKG5hbWUgKyAnLmNzdicsIENTVi5zdGF0ZUxpbmUoJ2Nsb3NlZCcsIHsgZW5kLCBuOiBwYXJzZWQucG9pbnRzLmxlbmd0aCwgcmVhc29uOiAnbWFudWFsJyB9KSArICdcXG4nKVxuXHRwdXRJbmRleChuYW1lLCB7IHN0YXRlOiAnY2xvc2VkJywgZW5kIH0pXG59XG5cbi8qKiDmibnph4/lr7zlh7rliLDmiYvmnLrjgIzkuIvovb0v55S1556zL+OAjSAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGV4cG9ydEFsbCgpIHtcblx0Y29uc3QgZmlsZXMgPSBhd2FpdCBGUy5saXN0KClcblx0Y29uc3Qgb2sgPSBbXVxuXHRjb25zdCBmYWlsID0gW11cblx0bGV0IGxhc3RQYXRoID0gJydcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBmaWxlcy5sZW5ndGg7IGkrKykge1xuXHRcdHRyeSB7XG5cdFx0XHRsYXN0UGF0aCA9IGF3YWl0IEZTLmV4cG9ydFRvRG93bmxvYWRzKGZpbGVzW2ldKVxuXHRcdFx0b2sucHVzaChmaWxlc1tpXSlcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRmYWlsLnB1c2goeyBmaWxlOiBmaWxlc1tpXSwgbXNnOiBTdHJpbmcoZSAmJiBlLm1lc3NhZ2UgPyBlLm1lc3NhZ2UgOiBlKSB9KVxuXHRcdH1cblx0fVxuXHRyZXR1cm4geyBvazogb2subGVuZ3RoLCBmYWlsLCBkaXI6IGxhc3RQYXRoLCB0b3RhbDogZmlsZXMubGVuZ3RoIH1cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGV4cG9ydE9uZShuYW1lKSB7XG5cdHJldHVybiBGUy5leHBvcnRUb0Rvd25sb2FkcyhuYW1lICsgJy5jc3YnKVxufVxuXG4vKiog5Y2g55So57uf6K6h77yI5YiX6KGo6aG15Y+z5LiK6KeS77yJICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXNhZ2UoKSB7XG5cdGNvbnN0IGZpbGVzID0gYXdhaXQgRlMubGlzdCgpXG5cdGxldCBieXRlcyA9IDBcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBmaWxlcy5sZW5ndGg7IGkrKykge1xuXHRcdGJ5dGVzICs9IGF3YWl0IEZTLnNpemUoZmlsZXNbaV0pXG5cdH1cblx0cmV0dXJuIHsgY291bnQ6IGZpbGVzLmxlbmd0aCwgYnl0ZXMgfVxufSJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///17\n");

/***/ }),
/* 18 */
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/classCallCheck.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
module.exports = _classCallCheck, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 19 */
/*!************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/createClass.js ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var toPropertyKey = __webpack_require__(/*! ./toPropertyKey.js */ 3);
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, toPropertyKey(descriptor.key), descriptor);
  }
}
function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  Object.defineProperty(Constructor, "prototype", {
    writable: false
  });
  return Constructor;
}
module.exports = _createClass, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 20 */
/*!*****************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/common/files.js ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.append = append;\nexports.exists = exists;\nexports.exportToDownloads = exportToDownloads;\nexports.init = init;\nexports.list = list;\nexports.localPath = localPath;\nexports.mode = mode;\nexports.read = read;\nexports.remove = remove;\nexports.rename = rename;\nexports.size = size;\nvar _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 12));\nvar _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 14));\n/**\n * 电瞳 —— 记录文件读写\n *\n * 两条实现：\n *   1. 真机（有 plus）：plus.io 写应用私有文档目录 `_doc/records/`，一个会话一个 CSV；\n *   2. 无 plus（H5 预览 / 兜底）：退回 uni 本地存储，接口完全一致。\n *\n * 只对外暴露 Promise 接口，页面里不用关心底层是文件还是存储。\n */\n\nvar DIR_NAME = 'records';\nvar KEY_PREFIX = 'eyefile:';\nvar dirEntry = null; // plus 的 records 目录对象\nvar useFs = false; // 是否走真文件\nvar inited = false;\nfunction hasPlus() {\n  return typeof plus !== 'undefined' && plus.io && plus.io.requestFileSystem;\n}\nfunction p(fn, errback) {\n  return new Promise(function (resolve, reject) {\n    return fn(resolve, errback || reject);\n  });\n}\n\n/** 拿到 records 目录（不存在就建） */\nfunction openDir() {\n  return new Promise(function (resolve, reject) {\n    plus.io.requestFileSystem(plus.io.PRIVATE_DOC, function (fs) {\n      fs.root.getDirectory(DIR_NAME, {\n        create: true\n      }, function (d) {\n        return resolve(d);\n      }, reject);\n    }, reject);\n  });\n}\nfunction init() {\n  return _init.apply(this, arguments);\n}\nfunction _init() {\n  _init = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {\n    return _regenerator.default.wrap(function _callee$(_context) {\n      while (1) {\n        switch (_context.prev = _context.next) {\n          case 0:\n            if (!inited) {\n              _context.next = 2;\n              break;\n            }\n            return _context.abrupt(\"return\", useFs);\n          case 2:\n            inited = true;\n            if (hasPlus()) {\n              _context.next = 5;\n              break;\n            }\n            return _context.abrupt(\"return\", false);\n          case 5:\n            _context.prev = 5;\n            _context.next = 8;\n            return openDir();\n          case 8:\n            dirEntry = _context.sent;\n            useFs = true;\n            _context.next = 15;\n            break;\n          case 12:\n            _context.prev = 12;\n            _context.t0 = _context[\"catch\"](5);\n            useFs = false;\n          case 15:\n            return _context.abrupt(\"return\", useFs);\n          case 16:\n          case \"end\":\n            return _context.stop();\n        }\n      }\n    }, _callee, null, [[5, 12]]);\n  }));\n  return _init.apply(this, arguments);\n}\nfunction mode() {\n  return useFs ? 'file' : 'storage';\n}\n\n/** 文件绝对路径（给用户看的），失败返回空串 */\nfunction localPath(name) {\n  if (!useFs) return '';\n  try {\n    var url = dirEntry.toLocalURL() + name;\n    return plus.io.convertLocalFileSystemURL(url);\n  } catch (e) {\n    return '';\n  }\n}\nfunction getFileEntry(name, create) {\n  return new Promise(function (resolve, reject) {\n    dirEntry.getFile(name, {\n      create: !!create\n    }, resolve, reject);\n  });\n}\n\n/** 追加一段文本。每次 flush 建一个新 writer，避开「同一个 writer 连续 seek(length) 失效」的坑 */\nfunction append(name, text) {\n  if (!useFs) return appendStorage(name, text);\n  return new Promise(function (resolve, reject) {\n    getFileEntry(name, true).then(function (fe) {\n      fe.createWriter(function (w) {\n        var done = false;\n        var finish = function finish(err) {\n          if (done) return;\n          done = true;\n          err ? reject(err) : resolve();\n        };\n        w.onwrite = function () {\n          return finish(null);\n        };\n        w.onwriteend = function () {\n          return finish(null);\n        };\n        w.onerror = function (e) {\n          return finish(e && e.message || '写入失败');\n        };\n        w.onabort = function () {\n          return finish('写入被中断');\n        };\n        try {\n          w.seek(w.length);\n          w.write(text);\n        } catch (e) {\n          finish(e && e.message || '写入异常');\n        }\n      }, reject);\n    }, reject);\n  });\n}\nfunction read(name) {\n  if (!useFs) return readStorage(name);\n  return new Promise(function (resolve, reject) {\n    getFileEntry(name, false).then(function (fe) {\n      fe.file(function (file) {\n        var reader = new plus.io.FileReader();\n        reader.onloadend = function (e) {\n          return resolve(e.target && e.target.result || '');\n        };\n        reader.onerror = function () {\n          return reject('读取失败');\n        };\n        reader.readAsText(file, 'utf-8');\n      }, reject);\n    }, function () {\n      return resolve('');\n    });\n  });\n}\nfunction size(name) {\n  if (!useFs) {\n    var t = uni.getStorageSync(KEY_PREFIX + name);\n    return Promise.resolve(t ? String(t).length : 0);\n  }\n  return new Promise(function (resolve) {\n    getFileEntry(name, false).then(function (fe) {\n      fe.getMetadata(function (m) {\n        return resolve(m.size || 0);\n      }, function () {\n        return resolve(0);\n      });\n    }, function () {\n      return resolve(0);\n    });\n  });\n}\n\n/** 改名：先关掉写入（由 recorder 负责），这里只做 moveTo */\nfunction rename(oldName, newName) {\n  if (!useFs) {\n    var t = uni.getStorageSync(KEY_PREFIX + oldName);\n    if (!t) return Promise.reject('文件不存在');\n    uni.setStorageSync(KEY_PREFIX + newName, t);\n    uni.removeStorageSync(KEY_PREFIX + oldName);\n    return Promise.resolve();\n  }\n  return new Promise(function (resolve, reject) {\n    getFileEntry(oldName, false).then(function (fe) {\n      fe.moveTo(dirEntry, newName, function () {\n        return resolve();\n      }, function (e) {\n        return reject(e && e.message || '改名失败');\n      });\n    }, reject);\n  });\n}\nfunction remove(name) {\n  if (!useFs) {\n    uni.removeStorageSync(KEY_PREFIX + name);\n    return Promise.resolve();\n  }\n  return new Promise(function (resolve, reject) {\n    getFileEntry(name, false).then(function (fe) {\n      fe.remove(function () {\n        return resolve();\n      }, function (e) {\n        return reject(e && e.message || '删除失败');\n      });\n    }, function () {\n      return resolve();\n    });\n  });\n}\nfunction exists(name) {\n  if (!useFs) return Promise.resolve(!!uni.getStorageSync(KEY_PREFIX + name));\n  return new Promise(function (resolve) {\n    getFileEntry(name, false).then(function () {\n      return resolve(true);\n    }, function () {\n      return resolve(false);\n    });\n  });\n}\n\n/** 目录列表（只返回 .csv） */\nfunction list() {\n  if (!useFs) {\n    var out = [];\n    try {\n      var info = uni.getStorageInfoSync();\n      (info.keys || []).forEach(function (k) {\n        if (k.indexOf(KEY_PREFIX) === 0) out.push(k.slice(KEY_PREFIX.length));\n      });\n    } catch (e) {}\n    return Promise.resolve(out);\n  }\n  return new Promise(function (resolve) {\n    var out = [];\n    var reader;\n    try {\n      reader = dirEntry.createReader();\n    } catch (e) {\n      return resolve(out);\n    }\n    var batch = 0;\n    var readBatch = function readBatch() {\n      // 有些机型 readEntries 会一直回同样的条目，加个上限防止死循环\n      if (++batch > 50) return resolve(out);\n      reader.readEntries(function (entries) {\n        if (!entries || !entries.length) return resolve(out);\n        entries.forEach(function (en) {\n          if (en.isFile && /\\.csv$/i.test(en.name) && out.indexOf(en.name) < 0) out.push(en.name);\n        });\n        readBatch();\n      }, function () {\n        return resolve(out);\n      });\n    };\n    readBatch();\n  });\n}\n\n/**\n * 复制一份到手机「下载」目录，方便数据线拷走。\n * Android 11+ 分区存储可能拦，失败就老实报错，不假装成功。\n */\nfunction exportToDownloads(name) {\n  if (!useFs) return Promise.reject('当前是存储模式，没有文件可导出');\n  return new Promise(function (resolve, reject) {\n    if (!plus.io.PUBLIC_DOWNLOADS) return reject('系统不支持公共下载目录');\n    plus.io.requestFileSystem(plus.io.PUBLIC_DOWNLOADS, function (fs) {\n      fs.root.getDirectory('电瞳', {\n        create: true\n      }, function (d) {\n        getFileEntry(name, false).then(function (fe) {\n          fe.copyTo(d, name, function (newEntry) {\n            resolve(plus.io.convertLocalFileSystemURL(newEntry.toLocalURL()));\n          }, function (e) {\n            return reject(e && e.message || '复制失败');\n          });\n        }, reject);\n      }, function (e) {\n        return reject(e && e.message || '无法写入下载目录');\n      });\n    }, function (e) {\n      return reject(e && e.message || '无法打开下载目录');\n    });\n  });\n}\n\n/* ---------------- 兜底：uni 本地存储 ---------------- */\n\nfunction appendStorage(name, text) {\n  var key = KEY_PREFIX + name;\n  var old = uni.getStorageSync(key) || '';\n  try {\n    uni.setStorageSync(key, old + text);\n    return Promise.resolve();\n  } catch (e) {\n    return Promise.reject('本地存储写入失败，空间可能已满');\n  }\n}\nfunction readStorage(name) {\n  return Promise.resolve(uni.getStorageSync(KEY_PREFIX + name) || '');\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vY29tbW9uL2ZpbGVzLmpzIl0sIm5hbWVzIjpbIkRJUl9OQU1FIiwiS0VZX1BSRUZJWCIsImRpckVudHJ5IiwidXNlRnMiLCJpbml0ZWQiLCJoYXNQbHVzIiwicGx1cyIsImlvIiwicmVxdWVzdEZpbGVTeXN0ZW0iLCJwIiwiZm4iLCJlcnJiYWNrIiwiUHJvbWlzZSIsInJlc29sdmUiLCJyZWplY3QiLCJvcGVuRGlyIiwiUFJJVkFURV9ET0MiLCJmcyIsInJvb3QiLCJnZXREaXJlY3RvcnkiLCJjcmVhdGUiLCJkIiwiaW5pdCIsIm1vZGUiLCJsb2NhbFBhdGgiLCJuYW1lIiwidXJsIiwidG9Mb2NhbFVSTCIsImNvbnZlcnRMb2NhbEZpbGVTeXN0ZW1VUkwiLCJlIiwiZ2V0RmlsZUVudHJ5IiwiZ2V0RmlsZSIsImFwcGVuZCIsInRleHQiLCJhcHBlbmRTdG9yYWdlIiwidGhlbiIsImZlIiwiY3JlYXRlV3JpdGVyIiwidyIsImRvbmUiLCJmaW5pc2giLCJlcnIiLCJvbndyaXRlIiwib253cml0ZWVuZCIsIm9uZXJyb3IiLCJtZXNzYWdlIiwib25hYm9ydCIsInNlZWsiLCJsZW5ndGgiLCJ3cml0ZSIsInJlYWQiLCJyZWFkU3RvcmFnZSIsImZpbGUiLCJyZWFkZXIiLCJGaWxlUmVhZGVyIiwib25sb2FkZW5kIiwidGFyZ2V0IiwicmVzdWx0IiwicmVhZEFzVGV4dCIsInNpemUiLCJ0IiwidW5pIiwiZ2V0U3RvcmFnZVN5bmMiLCJTdHJpbmciLCJnZXRNZXRhZGF0YSIsIm0iLCJyZW5hbWUiLCJvbGROYW1lIiwibmV3TmFtZSIsInNldFN0b3JhZ2VTeW5jIiwicmVtb3ZlU3RvcmFnZVN5bmMiLCJtb3ZlVG8iLCJyZW1vdmUiLCJleGlzdHMiLCJsaXN0Iiwib3V0IiwiaW5mbyIsImdldFN0b3JhZ2VJbmZvU3luYyIsImtleXMiLCJmb3JFYWNoIiwiayIsImluZGV4T2YiLCJwdXNoIiwic2xpY2UiLCJjcmVhdGVSZWFkZXIiLCJiYXRjaCIsInJlYWRCYXRjaCIsInJlYWRFbnRyaWVzIiwiZW50cmllcyIsImVuIiwiaXNGaWxlIiwidGVzdCIsImV4cG9ydFRvRG93bmxvYWRzIiwiUFVCTElDX0RPV05MT0FEUyIsImNvcHlUbyIsIm5ld0VudHJ5Iiwia2V5Iiwib2xkIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLElBQU1BLFFBQVEsR0FBRyxTQUFTO0FBQzFCLElBQU1DLFVBQVUsR0FBRyxVQUFVO0FBRTdCLElBQUlDLFFBQVEsR0FBRyxJQUFJLEVBQU07QUFDekIsSUFBSUMsS0FBSyxHQUFHLEtBQUssRUFBUTtBQUN6QixJQUFJQyxNQUFNLEdBQUcsS0FBSztBQUVsQixTQUFTQyxPQUFPLEdBQUc7RUFDbEIsT0FBTyxPQUFPQyxJQUFJLEtBQUssV0FBVyxJQUFJQSxJQUFJLENBQUNDLEVBQUUsSUFBSUQsSUFBSSxDQUFDQyxFQUFFLENBQUNDLGlCQUFpQjtBQUMzRTtBQUVBLFNBQVNDLENBQUMsQ0FBQ0MsRUFBRSxFQUFFQyxPQUFPLEVBQUU7RUFDdkIsT0FBTyxJQUFJQyxPQUFPLENBQUMsVUFBQ0MsT0FBTyxFQUFFQyxNQUFNO0lBQUEsT0FBS0osRUFBRSxDQUFDRyxPQUFPLEVBQUVGLE9BQU8sSUFBSUcsTUFBTSxDQUFDO0VBQUEsRUFBQztBQUN4RTs7QUFFQTtBQUNBLFNBQVNDLE9BQU8sR0FBRztFQUNsQixPQUFPLElBQUlILE9BQU8sQ0FBQyxVQUFDQyxPQUFPLEVBQUVDLE1BQU0sRUFBSztJQUN2Q1IsSUFBSSxDQUFDQyxFQUFFLENBQUNDLGlCQUFpQixDQUFDRixJQUFJLENBQUNDLEVBQUUsQ0FBQ1MsV0FBVyxFQUFFLFVBQUNDLEVBQUUsRUFBSztNQUN0REEsRUFBRSxDQUFDQyxJQUFJLENBQUNDLFlBQVksQ0FBQ25CLFFBQVEsRUFBRTtRQUFFb0IsTUFBTSxFQUFFO01BQUssQ0FBQyxFQUFFLFVBQUNDLENBQUM7UUFBQSxPQUFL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SDs7QUFFQTs7QUFFQSxTQUFTWCxhQUFhLENBQUNULElBQUksRUFBRVEsSUFBSSxFQUFFO0VBQ2xDLElBQU0rRCxHQUFHLEdBQUcvRixVQUFVLEdBQUd3QixJQUFJO0VBQzdCLElBQU13RSxHQUFHLEdBQUdwQyxHQUFHLENBQUNDLGNBQWMsQ0FBQ2tDLEdBQUcsQ0FBQyxJQUFJLEVBQUU7RUFDekMsSUFBSTtJQUNIbkMsR0FBRyxDQUFDUSxjQUFjLENBQUMyQixHQUFHLEVBQUVDLEdBQUcsR0FBR2hFLElBQUksQ0FBQztJQUNuQyxPQUFPckIsT0FBTyxDQUFDQyxPQUFPLEVBQUU7RUFDekIsQ0FBQyxDQUFDLE9BQU9nQixDQUFDLEVBQUU7SUFDWCxPQUFPakIsT0FBTyxDQUFDRSxNQUFNLENBQUMsaUJBQWlCLENBQUM7RUFDekM7QUFDRDtBQUVBLFNBQVNxQyxXQUFXLENBQUMxQixJQUFJLEVBQUU7RUFDMUIsT0FBT2IsT0FBTyxDQUFDQyxPQUFPLENBQUNnRCxHQUFHLENBQUNDLGNBQWMsQ0FBQzdELFVBQVUsR0FBR3dCLElBQUksQ0FBQyxJQUFJLEVBQUUsQ0FBQztBQUNwRSIsImZpbGUiOiIyMC5qcyIsInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICog55S1556zIOKAlOKAlCDorrDlvZXmlofku7bor7vlhplcbiAqXG4gKiDkuKTmnaHlrp7njrDvvJpcbiAqICAgMS4g55yf5py677yI5pyJIHBsdXPvvInvvJpwbHVzLmlvIOWGmeW6lOeUqOengeacieaWh+aho+ebruW9lSBgX2RvYy9yZWNvcmRzL2DvvIzkuIDkuKrkvJror53kuIDkuKogQ1NW77ybXG4gKiAgIDIuIOaXoCBwbHVz77yISDUg6aKE6KeIIC8g5YWc5bqV77yJ77ya6YCA5ZueIHVuaSDmnKzlnLDlrZjlgqjvvIzmjqXlj6PlrozlhajkuIDoh7TjgIJcbiAqXG4gKiDlj6rlr7nlpJbmmrTpnLIgUHJvbWlzZSDmjqXlj6PvvIzpobXpnaLph4zkuI3nlKjlhbPlv4PlupXlsYLmmK/mlofku7bov5jmmK/lrZjlgqjjgIJcbiAqL1xuXG5jb25zdCBESVJfTkFNRSA9ICdyZWNvcmRzJ1xuY29uc3QgS0VZX1BSRUZJWCA9ICdleWVmaWxlOidcblxubGV0IGRpckVudHJ5ID0gbnVsbCAgICAgIC8vIHBsdXMg55qEIHJlY29yZHMg55uu5b2V5a+56LGhXG5sZXQgdXNlRnMgPSBmYWxzZSAgICAgICAgLy8g5piv5ZCm6LWw55yf5paH5Lu2XG5sZXQgaW5pdGVkID0gZmFsc2VcblxuZnVuY3Rpb24gaGFzUGx1cygpIHtcblx0cmV0dXJuIHR5cGVvZiBwbHVzICE9PSAndW5kZWZpbmVkJyAmJiBwbHVzLmlvICYmIHBsdXMuaW8ucmVxdWVzdEZpbGVTeXN0ZW1cbn1cblxuZnVuY3Rpb24gcChmbiwgZXJyYmFjaykge1xuXHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4gZm4ocmVzb2x2ZSwgZXJyYmFjayB8fCByZWplY3QpKVxufVxuXG4vKiog5ou/5YiwIHJlY29yZHMg55uu5b2V77yI5LiN5a2Y5Zyo5bCx5bu677yJICovXG5mdW5jdGlvbiBvcGVuRGlyKCkge1xuXHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdHBsdXMuaW8ucmVxdWVzdEZpbGVTeXN0ZW0ocGx1cy5pby5QUklWQVRFX0RPQywgKGZzKSA9PiB7XG5cdFx0XHRmcy5yb290LmdldERpcmVjdG9yeShESVJfTkFNRSwgeyBjcmVhdGU6IHRydWUgfSwgKGQpID0+IHJlc29sdmUoZCksIHJlamVjdClcblx0XHR9LCByZWplY3QpXG5cdH0pXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBpbml0KCkge1xuXHRpZiAoaW5pdGVkKSByZXR1cm4gdXNlRnNcblx0aW5pdGVkID0gdHJ1ZVxuXHRpZiAoIWhhc1BsdXMoKSkgcmV0dXJuIGZhbHNlXG5cdHRyeSB7XG5cdFx0ZGlyRW50cnkgPSBhd2FpdCBvcGVuRGlyKClcblx0XHR1c2VGcyA9IHRydWVcblx0fSBjYXRjaCAoZSkge1xuXHRcdHVzZUZzID0gZmFsc2Vcblx0fVxuXHRyZXR1cm4gdXNlRnNcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1vZGUoKSB7XG5cdHJldHVybiB1c2VGcyA/ICdmaWxlJyA6ICdzdG9yYWdlJ1xufVxuXG4vKiog5paH5Lu257ud5a+56Lev5b6E77yI57uZ55So5oi355yL55qE77yJ77yM5aSx6LSl6L+U5Zue56m65LiyICovXG5leHBvcnQgZnVuY3Rpb24gbG9jYWxQYXRoKG5hbWUpIHtcblx0aWYgKCF1c2VGcykgcmV0dXJuICcnXG5cdHRyeSB7XG5cdFx0Y29uc3QgdXJsID0gZGlyRW50cnkudG9Mb2NhbFVSTCgpICsgbmFtZVxuXHRcdHJldHVybiBwbHVzLmlvLmNvbnZlcnRMb2NhbEZpbGVTeXN0ZW1VUkwodXJsKVxuXHR9IGNhdGNoIChlKSB7XG5cdFx0cmV0dXJuICcnXG5cdH1cbn1cblxuZnVuY3Rpb24gZ2V0RmlsZUVudHJ5KG5hbWUsIGNyZWF0ZSkge1xuXHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdGRpckVudHJ5LmdldEZpbGUobmFtZSwgeyBjcmVhdGU6ICEhY3JlYXRlIH0sIHJlc29sdmUsIHJlamVjdClcblx0fSlcbn1cblxuLyoqIOi/veWKoOS4gOauteaWh+acrOOAguavj+asoSBmbHVzaCDlu7rkuIDkuKrmlrAgd3JpdGVy77yM6YG/5byA44CM5ZCM5LiA5LiqIHdyaXRlciDov57nu60gc2VlayhsZW5ndGgpIOWkseaViOOAjeeahOWdkSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFwcGVuZChuYW1lLCB0ZXh0KSB7XG5cdGlmICghdXNlRnMpIHJldHVybiBhcHBlbmRTdG9yYWdlKG5hbWUsIHRleHQpXG5cdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0Z2V0RmlsZUVudHJ5KG5hbWUsIHRydWUpLnRoZW4oKGZlKSA9PiB7XG5cdFx0XHRmZS5jcmVhdGVXcml0ZXIoKHcpID0+IHtcblx0XHRcdFx0bGV0IGRvbmUgPSBmYWxzZVxuXHRcdFx0XHRjb25zdCBmaW5pc2ggPSAoZXJyKSA9PiB7XG5cdFx0XHRcdFx0aWYgKGRvbmUpIHJldHVyblxuXHRcdFx0XHRcdGRvbmUgPSB0cnVlXG5cdFx0XHRcdFx0ZXJyID8gcmVqZWN0KGVycikgOiByZXNvbHZlKClcblx0XHRcdFx0fVxuXHRcdFx0XHR3Lm9ud3JpdGUgPSAoKSA9PiBmaW5pc2gobnVsbClcblx0XHRcdFx0dy5vbndyaXRlZW5kID0gKCkgPT4gZmluaXNoKG51bGwpXG5cdFx0XHRcdHcub25lcnJvciA9IChlKSA9PiBmaW5pc2goKGUgJiYgZS5tZXNzYWdlKSB8fCAn5YaZ5YWl5aSx6LSlJylcblx0XHRcdFx0dy5vbmFib3J0ID0gKCkgPT4gZmluaXNoKCflhpnlhaXooqvkuK3mlq0nKVxuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdHcuc2Vlayh3Lmxlbmd0aClcblx0XHRcdFx0XHR3LndyaXRlKHRleHQpXG5cdFx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0XHRmaW5pc2goKGUgJiYgZS5tZXNzYWdlKSB8fCAn5YaZ5YWl5byC5bi4Jylcblx0XHRcdFx0fVxuXHRcdFx0fSwgcmVqZWN0KVxuXHRcdH0sIHJlamVjdClcblx0fSlcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlYWQobmFtZSkge1xuXHRpZiAoIXVzZUZzKSByZXR1cm4gcmVhZFN0b3JhZ2UobmFtZSlcblx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRnZXRGaWxlRW50cnkobmFtZSwgZmFsc2UpLnRoZW4oKGZlKSA9PiB7XG5cdFx0XHRmZS5maWxlKChmaWxlKSA9PiB7XG5cdFx0XHRcdGNvbnN0IHJlYWRlciA9IG5ldyBwbHVzLmlvLkZpbGVSZWFkZXIoKVxuXHRcdFx0XHRyZWFkZXIub25sb2FkZW5kID0gKGUpID0+IHJlc29sdmUoKGUudGFyZ2V0ICYmIGUudGFyZ2V0LnJlc3VsdCkgfHwgJycpXG5cdFx0XHRcdHJlYWRlci5vbmVycm9yID0gKCkgPT4gcmVqZWN0KCfor7vlj5blpLHotKUnKVxuXHRcdFx0XHRyZWFkZXIucmVhZEFzVGV4dChmaWxlLCAndXRmLTgnKVxuXHRcdFx0fSwgcmVqZWN0KVxuXHRcdH0sICgpID0+IHJlc29sdmUoJycpKVxuXHR9KVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2l6ZShuYW1lKSB7XG5cdGlmICghdXNlRnMpIHtcblx0XHRjb25zdCB0ID0gdW5pLmdldFN0b3JhZ2VTeW5jKEtFWV9QUkVGSVggKyBuYW1lKVxuXHRcdHJldHVybiBQcm9taXNlLnJlc29sdmUodCA/IFN0cmluZyh0KS5sZW5ndGggOiAwKVxuXHR9XG5cdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuXHRcdGdldEZpbGVFbnRyeShuYW1lLCBmYWxzZSkudGhlbigoZmUpID0+IHtcblx0XHRcdGZlLmdldE1ldGFkYXRhKChtKSA9PiByZXNvbHZlKG0uc2l6ZSB8fCAwKSwgKCkgPT4gcmVzb2x2ZSgwKSlcblx0XHR9LCAoKSA9PiByZXNvbHZlKDApKVxuXHR9KVxufVxuXG4vKiog5pS55ZCN77ya5YWI5YWz5o6J5YaZ5YWl77yI55SxIHJlY29yZGVyIOi0n+i0o++8ie+8jOi/memHjOWPquWBmiBtb3ZlVG8gKi9cbmV4cG9ydCBmdW5jdGlvbiByZW5hbWUob2xkTmFtZSwgbmV3TmFtZSkge1xuXHRpZiAoIXVzZUZzKSB7XG5cdFx0Y29uc3QgdCA9IHVuaS5nZXRTdG9yYWdlU3luYyhLRVlfUFJFRklYICsgb2xkTmFtZSlcblx0XHRpZiAoIXQpIHJldHVybiBQcm9taXNlLnJlamVjdCgn5paH5Lu25LiN5a2Y5ZyoJylcblx0XHR1bmkuc2V0U3RvcmFnZVN5bmMoS0VZX1BSRUZJWCArIG5ld05hbWUsIHQpXG5cdFx0dW5pLnJlbW92ZVN0b3JhZ2VTeW5jKEtFWV9QUkVGSVggKyBvbGROYW1lKVxuXHRcdHJldHVybiBQcm9taXNlLnJlc29sdmUoKVxuXHR9XG5cdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0Z2V0RmlsZUVudHJ5KG9sZE5hbWUsIGZhbHNlKS50aGVuKChmZSkgPT4ge1xuXHRcdFx0ZmUubW92ZVRvKGRpckVudHJ5LCBuZXdOYW1lLCAoKSA9PiByZXNvbHZlKCksIChlKSA9PiByZWplY3QoKGUgJiYgZS5tZXNzYWdlKSB8fCAn5pS55ZCN5aSx6LSlJykpXG5cdFx0fSwgcmVqZWN0KVxuXHR9KVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVtb3ZlKG5hbWUpIHtcblx0aWYgKCF1c2VGcykge1xuXHRcdHVuaS5yZW1vdmVTdG9yYWdlU3luYyhLRVlfUFJFRklYICsgbmFtZSlcblx0XHRyZXR1cm4gUHJvbWlzZS5yZXNvbHZlKClcblx0fVxuXHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdGdldEZpbGVFbnRyeShuYW1lLCBmYWxzZSkudGhlbigoZmUpID0+IHtcblx0XHRcdGZlLnJlbW92ZSgoKSA9PiByZXNvbHZlKCksIChlKSA9PiByZWplY3QoKGUgJiYgZS5tZXNzYWdlKSB8fCAn5Yig6Zmk5aSx6LSlJykpXG5cdFx0fSwgKCkgPT4gcmVzb2x2ZSgpKVxuXHR9KVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZXhpc3RzKG5hbWUpIHtcblx0aWYgKCF1c2VGcykgcmV0dXJuIFByb21pc2UucmVzb2x2ZSghIXVuaS5nZXRTdG9yYWdlU3luYyhLRVlfUFJFRklYICsgbmFtZSkpXG5cdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuXHRcdGdldEZpbGVFbnRyeShuYW1lLCBmYWxzZSkudGhlbigoKSA9PiByZXNvbHZlKHRydWUpLCAoKSA9PiByZXNvbHZlKGZhbHNlKSlcblx0fSlcbn1cblxuLyoqIOebruW9leWIl+ihqO+8iOWPqui/lOWbniAuY3N277yJICovXG5leHBvcnQgZnVuY3Rpb24gbGlzdCgpIHtcblx0aWYgKCF1c2VGcykge1xuXHRcdGNvbnN0IG91dCA9IFtdXG5cdFx0dHJ5IHtcblx0XHRcdGNvbnN0IGluZm8gPSB1bmkuZ2V0U3RvcmFnZUluZm9TeW5jKClcblx0XHRcdDsoaW5mby5rZXlzIHx8IFtdKS5mb3JFYWNoKChrKSA9PiB7XG5cdFx0XHRcdGlmIChrLmluZGV4T2YoS0VZX1BSRUZJWCkgPT09IDApIG91dC5wdXNoKGsuc2xpY2UoS0VZX1BSRUZJWC5sZW5ndGgpKVxuXHRcdFx0fSlcblx0XHR9IGNhdGNoIChlKSB7fVxuXHRcdHJldHVybiBQcm9taXNlLnJlc29sdmUob3V0KVxuXHR9XG5cdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuXHRcdGNvbnN0IG91dCA9IFtdXG5cdFx0bGV0IHJlYWRlclxuXHRcdHRyeSB7XG5cdFx0XHRyZWFkZXIgPSBkaXJFbnRyeS5jcmVhdGVSZWFkZXIoKVxuXHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdHJldHVybiByZXNvbHZlKG91dClcblx0XHR9XG5cdFx0bGV0IGJhdGNoID0gMFxuXHRcdGNvbnN0IHJlYWRCYXRjaCA9ICgpID0+IHtcblx0XHRcdC8vIOacieS6m+acuuWeiyByZWFkRW50cmllcyDkvJrkuIDnm7Tlm57lkIzmoLfnmoTmnaHnm67vvIzliqDkuKrkuIrpmZDpmLLmraLmrbvlvqrnjq9cblx0XHRcdGlmICgrK2JhdGNoID4gNTApIHJldHVybiByZXNvbHZlKG91dClcblx0XHRcdHJlYWRlci5yZWFkRW50cmllcygoZW50cmllcykgPT4ge1xuXHRcdFx0XHRpZiAoIWVudHJpZXMgfHwgIWVudHJpZXMubGVuZ3RoKSByZXR1cm4gcmVzb2x2ZShvdXQpXG5cdFx0XHRcdGVudHJpZXMuZm9yRWFjaCgoZW4pID0+IHtcblx0XHRcdFx0XHRpZiAoZW4uaXNGaWxlICYmIC9cXC5jc3YkL2kudGVzdChlbi5uYW1lKSAmJiBvdXQuaW5kZXhPZihlbi5uYW1lKSA8IDApIG91dC5wdXNoKGVuLm5hbWUpXG5cdFx0XHRcdH0pXG5cdFx0XHRcdHJlYWRCYXRjaCgpXG5cdFx0XHR9LCAoKSA9PiByZXNvbHZlKG91dCkpXG5cdFx0fVxuXHRcdHJlYWRCYXRjaCgpXG5cdH0pXG59XG5cbi8qKlxuICog5aSN5Yi25LiA5Lu95Yiw5omL5py644CM5LiL6L2944CN55uu5b2V77yM5pa55L6/5pWw5o2u57q/5ou36LWw44CCXG4gKiBBbmRyb2lkIDExKyDliIbljLrlrZjlgqjlj6/og73mi6bvvIzlpLHotKXlsLHogIHlrp7miqXplJnvvIzkuI3lgYfoo4XmiJDlip/jgIJcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGV4cG9ydFRvRG93bmxvYWRzKG5hbWUpIHtcblx0aWYgKCF1c2VGcykgcmV0dXJuIFByb21pc2UucmVqZWN0KCflvZPliY3mmK/lrZjlgqjmqKHlvI/vvIzmsqHmnInmlofku7blj6/lr7zlh7onKVxuXHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdGlmICghcGx1cy5pby5QVUJMSUNfRE9XTkxPQURTKSByZXR1cm4gcmVqZWN0KCfns7vnu5/kuI3mlK/mjIHlhazlhbHkuIvovb3nm67lvZUnKVxuXHRcdHBsdXMuaW8ucmVxdWVzdEZpbGVTeXN0ZW0ocGx1cy5pby5QVUJMSUNfRE9XTkxPQURTLCAoZnMpID0+IHtcblx0XHRcdGZzLnJvb3QuZ2V0RGlyZWN0b3J5KCfnlLXnnrMnLCB7IGNyZWF0ZTogdHJ1ZSB9LCAoZCkgPT4ge1xuXHRcdFx0XHRnZXRGaWxlRW50cnkobmFtZSwgZmFsc2UpLnRoZW4oKGZlKSA9PiB7XG5cdFx0XHRcdFx0ZmUuY29weVRvKGQsIG5hbWUsIChuZXdFbnRyeSkgPT4ge1xuXHRcdFx0XHRcdFx0cmVzb2x2ZShwbHVzLmlvLmNvbnZlcnRMb2NhbEZpbGVTeXN0ZW1VUkwobmV3RW50cnkudG9Mb2NhbFVSTCgpKSlcblx0XHRcdFx0XHR9LCAoZSkgPT4gcmVqZWN0KChlICYmIGUubWVzc2FnZSkgfHwgJ+WkjeWItuWksei0pScpKVxuXHRcdFx0XHR9LCByZWplY3QpXG5cdFx0XHR9LCAoZSkgPT4gcmVqZWN0KChlICYmIGUubWVzc2FnZSkgfHwgJ+aXoOazleWGmeWFpeS4i+i9veebruW9lScpKVxuXHRcdH0sIChlKSA9PiByZWplY3QoKGUgJiYgZS5tZXNzYWdlKSB8fCAn5peg5rOV5omT5byA5LiL6L2955uu5b2VJykpXG5cdH0pXG59XG5cbi8qIC0tLS0tLS0tLS0tLS0tLS0g5YWc5bqV77yadW5pIOacrOWcsOWtmOWCqCAtLS0tLS0tLS0tLS0tLS0tICovXG5cbmZ1bmN0aW9uIGFwcGVuZFN0b3JhZ2UobmFtZSwgdGV4dCkge1xuXHRjb25zdCBrZXkgPSBLRVlfUFJFRklYICsgbmFtZVxuXHRjb25zdCBvbGQgPSB1bmkuZ2V0U3RvcmFnZVN5bmMoa2V5KSB8fCAnJ1xuXHR0cnkge1xuXHRcdHVuaS5zZXRTdG9yYWdlU3luYyhrZXksIG9sZCArIHRleHQpXG5cdFx0cmV0dXJuIFByb21pc2UucmVzb2x2ZSgpXG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRyZXR1cm4gUHJvbWlzZS5yZWplY3QoJ+acrOWcsOWtmOWCqOWGmeWFpeWksei0pe+8jOepuumXtOWPr+iDveW3sua7oScpXG5cdH1cbn1cblxuZnVuY3Rpb24gcmVhZFN0b3JhZ2UobmFtZSkge1xuXHRyZXR1cm4gUHJvbWlzZS5yZXNvbHZlKHVuaS5nZXRTdG9yYWdlU3luYyhLRVlfUFJFRklYICsgbmFtZSkgfHwgJycpXG59Il0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///20\n");

/***/ }),
/* 21 */
/*!******************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/common/csvlog.js ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.MAGIC = void 0;\nexports.defaultName = defaultName;\nexports.eventLine = eventLine;\nexports.headerLine = headerLine;\nexports.isDirective = isDirective;\nexports.parseEvent = parseEvent;\nexports.parseHeader = parseHeader;\nexports.parsePoint = parsePoint;\nexports.parseStamp = parseStamp;\nexports.parseState = parseState;\nexports.parseText = parseText;\nexports.pointLine = pointLine;\nexports.sanitizeName = sanitizeName;\nexports.stamp = stamp;\nexports.stateLine = stateLine;\nexports.summarize = summarize;\nexports.thin = thin;\nexports.tzOffset = tzOffset;\nexports.uniqueName = uniqueName;\n/**\n * 电瞳 —— 记录文件（CSV）格式\n *\n * 设计目标：一条会话 = 一个文件，文件自包含，脱离 App 也能看懂、能被 Excel 打开。\n * 纯函数，不依赖 uni / plus，可以在 Node 里直接跑测试（selftest-files.mjs）。\n *\n * 文件长这样：\n *   #EVEYE1 mac=26:04:18:00:F3:32 interval=1 start=2026-12-11 15:47:03 tz=+08:00\n *   2026-12-11 15:47:05,1,12.3,229.3,0.123,0.44,0.437,0.05,133,1.83,2,\n *   2026-12-11 15:47:06,1,12.4,229.3,0.124,0.44,0.437,0.05,133,1.83,2,\n *   #EVENT 2026-12-11 15:52:10 disconnect timeout\n *   #STATE closed end=2026-12-11 16:10:00 n=1234\n *\n * 列顺序固定，宁可留空也不改顺序，否则老文件全废：\n *   0 time        2026-12-11 15:47:05（本地时间，排序友好）\n *   1 ok          1 成功 / 0 失败\n *   2 power_w     有功功率\n *   3 volt_v      电压\n *   4 current_a   电流\n *   5 pf_dev      设备上报功率因数 b17/100\n *   6 pf_calc     App 按 P/(U*I) 现算，用于互检\n *   7 energy_kwh  设备累计电量 u16(b5,b6)/100\n *   8 minutes     设备累计时长 u16(b9,b10)\n *   9 money_calc  电量 × 单价\n *  10 money_raw   设备原始 b27×0.01（8 位，2.55 元回卷，仅参考）\n *  11 raw_hex     诊断模式下才有，32 字节解混淆后的十六进制\n */\n\nvar MAGIC = '#EVEYE1';\nexports.MAGIC = MAGIC;\nvar pad = function pad(n) {\n  return n < 10 ? '0' + n : '' + n;\n};\n\n/** 时间戳 → 2026-12-11 15:47:05（本地时间，不用 toISOString，避免时区偏移） */\nfunction stamp(ts) {\n  var d = new Date(ts);\n  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());\n}\n\n/** 2026-12-11 15:47:05 → 时间戳（按本地时间解析，不用 Date.parse，安卓各版本行为不一致） */\nfunction parseStamp(s) {\n  if (!s || s.length < 19) return 0;\n  var y = +s.slice(0, 4);\n  var mo = +s.slice(5, 7) - 1;\n  var d = +s.slice(8, 10);\n  var h = +s.slice(11, 13);\n  var mi = +s.slice(14, 16);\n  var se = +s.slice(17, 19);\n  return new Date(y, mo, d, h, mi, se).getTime();\n}\nfunction tzOffset() {\n  var m = -new Date().getTimezoneOffset();\n  var sign = m >= 0 ? '+' : '-';\n  var a = Math.abs(m);\n  return sign + pad(Math.floor(a / 60)) + ':' + pad(a % 60);\n}\n\n/** 文件名就是记录名，所以名字里不能有路径字符和逗号 */\nfunction sanitizeName(raw, fallback) {\n  var s = String(raw == null ? '' : raw).trim();\n  s = s.replace(/[\\\\/:*?\"<>|,\\r\\n\\t]/g, '_');\n  s = s.replace(/\\s+/g, ' ');\n  if (s.length > 40) s = s.slice(0, 40);\n  return s || fallback || '未命名';\n}\n\n/** 默认名：12-11 15:47 */\nfunction defaultName(ts) {\n  var d = new Date(ts || Date.now());\n  return pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());\n}\n\n/** 同一分钟内连开多条时加序号，避免重名 */\nfunction uniqueName(base, taken) {\n  var set = taken || [];\n  if (set.indexOf(base) < 0) return base;\n  for (var i = 2; i < 200; i++) {\n    var n = base + '(' + i + ')';\n    if (set.indexOf(n) < 0) return n;\n  }\n  return base + '-' + Date.now();\n}\nfunction headerLine(meta) {\n  var parts = [MAGIC];\n  parts.push('mac=' + (meta.mac || ''));\n  parts.push('interval=' + (meta.interval || 1));\n  parts.push('start=' + stamp(meta.start || Date.now()));\n  parts.push('tz=' + tzOffset());\n  if (meta.legacy) parts.push('legacy=1');\n  if (meta.note) parts.push('note=' + sanitizeName(meta.note));\n  return parts.join(' ');\n}\nvar f1 = function f1(v) {\n  return isFinite(v) ? (+v).toFixed(1) : '';\n};\nvar f2 = function f2(v) {\n  return isFinite(v) ? (+v).toFixed(2) : '';\n};\nvar f3 = function f3(v) {\n  return isFinite(v) ? (+v).toFixed(3) : '';\n};\n\n/**\n * 一个采样点 → 一行\n * @param {object} s {ts, ok, power, volt, amp, pfDev, pfCalc, devKwh, devMin, moneyCalc, moneyRaw, raw}\n */\nfunction pointLine(s) {\n  var raw = s.raw && s.raw.length ? Array.from(s.raw).map(function (b) {\n    return (b < 16 ? '0' : '') + b.toString(16);\n  }).join('') : '';\n  return [stamp(s.ts), s.ok === false ? 0 : 1, f1(s.power), f1(s.volt), f3(s.amp), s.pfDev != null ? f2(s.pfDev) : '', s.pfCalc != null ? f3(s.pfCalc) : '', s.devKwh != null ? f2(s.devKwh) : '', s.devMin != null ? s.devMin : '', s.moneyCalc != null ? f2(s.moneyCalc) : '', s.moneyRaw != null ? f2(s.moneyRaw) : '', raw].join(',');\n}\n\n/** 事件行：断开、重连、清零、暂停…… 让曲线上的跳变有据可查 */\nfunction eventLine(ts, kind, detail) {\n  return '#EVENT ' + stamp(ts) + ' ' + String(kind || '').replace(/\\s+/g, '_') + (detail ? ' ' + String(detail).replace(/[\\r\\n]+/g, ' ') : '');\n}\nfunction stateLine(state, meta) {\n  var m = meta || {};\n  var s = '#STATE ' + state;\n  if (m.end) s += ' end=' + stamp(m.end);\n  if (m.n != null) s += ' n=' + m.n;\n  if (m.reason) s += ' reason=' + String(m.reason).replace(/\\s+/g, '_');\n  return s;\n}\nfunction isDirective(line) {\n  return line.charAt(0) === '#';\n}\n\n/** 头注释 → {magic, mac, interval, start, tz, legacy} */\nfunction parseHeader(line) {\n  var out = {\n    magic: '',\n    mac: '',\n    interval: 1,\n    start: 0,\n    tz: '',\n    legacy: false\n  };\n  if (!line || line.indexOf(MAGIC) !== 0) return out;\n  out.magic = MAGIC;\n  var rest = line.slice(MAGIC.length).trim();\n  rest.split(/\\s+/).forEach(function (kv) {\n    var i = kv.indexOf('=');\n    if (i < 0) return;\n    var k = kv.slice(0, i);\n    var v = kv.slice(i + 1);\n    if (k === 'mac') out.mac = v;else if (k === 'interval') out.interval = Number(v) || 1;else if (k === 'start') out.start = parseStamp(v.replace('_', ' '));else if (k === 'tz') out.tz = v;else if (k === 'legacy') out.legacy = v === '1';\n  });\n  return out;\n}\nfunction parseEvent(line) {\n  // #EVENT 2026-12-11 15:52:10 disconnect timeout\n  var body = line.slice(line.indexOf('#EVENT') + 6).trim();\n  var ts = parseStamp(body.slice(0, 19));\n  var tail = body.slice(19).trim().split(/\\s+/);\n  return {\n    ts: ts,\n    kind: tail[0] || '',\n    detail: tail.slice(1).join(' ')\n  };\n}\nfunction parseState(line) {\n  var out = {\n    state: 'open',\n    end: 0,\n    n: null,\n    reason: ''\n  };\n  var body = line.slice(line.indexOf('#STATE') + 6).trim();\n  var first = body.split(/\\s+/)[0];\n  out.state = first || 'open';\n  body.split(/\\s+/).forEach(function (kv) {\n    var i = kv.indexOf('=');\n    if (i < 0) return;\n    var k = kv.slice(0, i);\n    var v = kv.slice(i + 1);\n    if (k === 'end') out.end = parseStamp(v.replace('_', ' '));else if (k === 'n') out.n = Number(v) || 0;else if (k === 'reason') out.reason = v;\n  });\n  return out;\n}\n\n/** 一行 → 采样点；坏行返回 null（宁可跳过也不让整份记录打不开） */\nfunction parsePoint(line) {\n  var c = line.split(',');\n  if (c.length < 2) return null;\n  var ts = parseStamp(c[0]);\n  if (!ts) return null;\n  var num = function num(i) {\n    if (i >= c.length || c[i] === '') return null;\n    var v = Number(c[i]);\n    return isFinite(v) ? v : null;\n  };\n  var raw = null;\n  if (c.length > 11 && c[11]) {\n    var hex = c[11].trim();\n    if (hex.length >= 64 && /^[0-9a-fA-F]+$/.test(hex)) {\n      raw = [];\n      for (var i = 0; i < 32; i++) {\n        raw.push(parseInt(hex.substr(i * 2, 2), 16));\n      }\n    }\n  }\n  return {\n    ts: ts,\n    ok: c[1] === '0' ? false : true,\n    power: num(2) || 0,\n    volt: num(3) || 0,\n    amp: num(4) || 0,\n    pfDev: num(5),\n    pfCalc: num(6),\n    devKwh: num(7),\n    devMin: num(8),\n    moneyCalc: num(9),\n    moneyRaw: num(10),\n    raw: raw\n  };\n}\n\n/**\n * 整份文本 → 结构\n * @returns {{header:object, points:Array, events:Array, state:object, bad:number, lines:number}}\n */\nfunction parseText(text) {\n  var out = {\n    header: parseHeader(''),\n    points: [],\n    events: [],\n    state: {\n      state: '?',\n      end: 0,\n      n: null\n    },\n    bad: 0,\n    lines: 0\n  };\n  if (!text) return out;\n  // 文件头带 UTF-8 BOM（让 Excel 直接双击不乱码），解析时先剥掉\n  var rows = String(text).replace(/^\\uFEFF/, '').split(/\\r?\\n/);\n  for (var i = 0; i < rows.length; i++) {\n    var line = rows[i];\n    if (!line) continue;\n    out.lines++;\n    if (line.indexOf('#EVEYE1') === 0) {\n      out.header = parseHeader(line);\n    } else if (line.indexOf('#EVENT') === 0) {\n      out.events.push(parseEvent(line));\n    } else if (line.indexOf('#STATE') === 0) {\n      out.state = parseState(line);\n    } else if (line.charAt(0) === '#') {\n      // 未知指令，忽略\n    } else {\n      var p = parsePoint(line);\n      if (p) out.points.push(p);else out.bad++;\n    }\n  }\n  return out;\n}\n\n/**\n * 统计：曲线积分、峰值、均值、断档数、设备增量\n * 只走一遍数组，不建中间对象，几千点也很快\n */\nfunction summarize(points, interval) {\n  var r = {\n    n: 0,\n    ok: 0,\n    fail: 0,\n    kwh: 0,\n    peak: 0,\n    avg: 0,\n    pfDev: null,\n    pfCalc: null,\n    gaps: 0,\n    maxGap: 0,\n    devKwh0: null,\n    devKwh1: null,\n    min0: null,\n    min1: null,\n    start: 0,\n    end: 0\n  };\n  var list = points || [];\n  if (!list.length) return r;\n  var gapLimit = Math.max(2.5 * (interval || 1) * 1000, 8000);\n  var sum = 0;\n  var pfD = 0,\n    pfDn = 0,\n    pfC = 0,\n    pfCn = 0;\n  for (var i = 0; i < list.length; i++) {\n    var p = list[i];\n    r.n++;\n    if (p.ok) r.ok++;else r.fail++;\n    if (p.power > r.peak) r.peak = p.power;\n    sum += p.power;\n    if (p.pfDev != null && p.pfDev > 0) {\n      pfD += p.pfDev;\n      pfDn++;\n    }\n    if (p.pfCalc != null && p.pfCalc > 0) {\n      pfC += p.pfCalc;\n      pfCn++;\n    }\n    if (p.devKwh != null) {\n      if (r.devKwh0 === null) r.devKwh0 = p.devKwh;\n      r.devKwh1 = p.devKwh;\n    }\n    if (p.devMin != null) {\n      if (r.min0 === null) r.min0 = p.devMin;\n      r.min1 = p.devMin;\n    }\n    if (i === 0) {\n      r.start = p.ts;\n      continue;\n    }\n    var prev = list[i - 1];\n    var dt = p.ts - prev.ts;\n    if (dt > gapLimit) {\n      r.gaps++;\n      if (dt > r.maxGap) r.maxGap = dt;\n    }\n    if (dt > 0 && dt < gapLimit) {\n      r.kwh += (prev.power + p.power) / 2 * dt / 1000 / 3600 / 1000;\n    }\n  }\n  r.end = list[list.length - 1].ts;\n  r.avg = sum / r.n;\n  if (pfDn) r.pfDev = pfD / pfDn;\n  if (pfCn) r.pfCalc = pfC / pfCn;\n  return r;\n}\n\n/** 等距抽稀到不超过 max 个点，首尾必留（画图用，不影响统计） */\nfunction thin(list, max) {\n  var arr = list || [];\n  if (arr.length <= max) return arr.slice();\n  var out = [];\n  var step = (arr.length - 1) / (max - 1);\n  for (var i = 0; i < max; i++) {\n    out.push(arr[Math.round(i * step)]);\n  }\n  return out;\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vY29tbW9uL2NzdmxvZy5qcyJdLCJuYW1lcyI6WyJNQUdJQyIsInBhZCIsIm4iLCJzdGFtcCIsInRzIiwiZCIsIkRhdGUiLCJnZXRGdWxsWWVhciIsImdldE1vbnRoIiwiZ2V0RGF0ZSIsImdldEhvdXJzIiwiZ2V0TWludXRlcyIsImdldFNlY29uZHMiLCJwYXJzZVN0YW1wIiwicyIsImxlbmd0aCIsInkiLCJzbGljZSIsIm1vIiwiaCIsIm1pIiwic2UiLCJnZXRUaW1lIiwidHpPZmZzZXQiLCJtIiwiZ2V0VGltZXpvbmVPZmZzZXQiLCJzaWduIiwiYSIsIk1hdGgiLCJhYnMiLCJmbG9vciIsInNhbml0aXplTmFtZSIsInJhdyIsImZhbGxiYWNrIiwiU3RyaW5nIiwidHJpbSIsInJlcGxhY2UiLCJkZWZhdWx0TmFtZSIsIm5vdyIsInVuaXF1ZU5hbWUiLCJiYXNlIiwidGFrZW4iLCJzZXQiLCJpbmRleE9mIiwiaSIsImhlYWRlckxpbmUiLCJtZXRhIiwicGFydHMiLCJwdXNoIiwibWFjIiwiaW50ZXJ2YWwiLCJzdGFydCIsImxlZ2FjeSIsIm5vdGUiLCJqb2luIiwiZjEiLCJ2IiwiaXNGaW5pdGUiLCJ0b0ZpeGVkIiwiZjIiLCJmMyIsInBvaW50TGluZSIsIkFycmF5IiwiZnJvbSIsIm1hcCIsImIiLCJ0b1N0cmluZyIsIm9rIiwicG93ZXIiLCJ2b2x0IiwiYW1wIiwicGZEZXYiLCJwZkNhbGMiLCJkZXZLd2giLCJkZXZNaW4iLCJtb25leUNhbGMiLCJtb25leVJhdyIsImV2ZW50TGluZSIsImtpbmQiLCJkZXRhaWwiLCJzdGF0ZUxpbmUiLCJzdGF0ZSIsImVuZCIsInJlYXNvbiIsImlzRGlyZWN0aXZlIiwibGluZSIsImNoYXJBdCIsInBhcnNlSGVhZGVyIiwib3V0IiwibWFnaWMiLCJ0eiIsInJlc3QiLCJzcGxpdCIsImZvckVhY2giLCJrdiIsImsiLCJOdW1iZXIiLCJwYXJzZUV2ZW50IiwiYm9keSIsInRhaWwiLCJwYXJzZVN0YXRlIiwiZmlyc3QiLCJwYXJzZVBvaW50IiwiYyIsIm51bSIsImhleCIsInRlc3QiLCJwYXJzZUludCIsInN1YnN0ciIsInBhcnNlVGV4dCIsInRleHQiLCJoZWFkZXIiLCJwb2ludHMiLCJldmVudHMiLCJiYWQiLCJsaW5lcyIsInJvd3MiLCJwIiwic3VtbWFyaXplIiwiciIsImZhaWwiLCJrd2giLCJwZWFrIiwiYXZnIiwiZ2FwcyIsIm1heEdhcCIsImRldkt3aDAiLCJkZXZLd2gxIiwibWluMCIsIm1pbjEiLCJsaXN0IiwiZ2FwTGltaXQiLCJtYXgiLCJzdW0iLCJwZkQiLCJwZkRuIiwicGZDIiwicGZDbiIsInByZXYiLCJkdCIsInRoaW4iLCJhcnIiLCJzdGVwIiwicm91bmQiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFTyxJQUFNQSxLQUFLLEdBQUcsU0FBUztBQUFBO0FBRTlCLElBQU1DLEdBQUcsR0FBRyxTQUFOQSxHQUFHLENBQUlDLENBQUM7RUFBQSxPQUFNQSxDQUFDLEdBQUcsRUFBRSxHQUFHLEdBQUcsR0FBR0EsQ0FBQyxHQUFHLEVBQUUsR0FBR0EsQ0FBQztBQUFBLENBQUM7O0FBRTlDO0FBQ08sU0FBU0MsS0FBSyxDQUFDQyxFQUFFLEVBQUU7RUFDekIsSUFBTUMsQ0FBQyxHQUFHLElBQUlDLElBQUksQ0FBQ0YsRUFBRSxDQUFDO0VBQ3RCLE9BQU9DLENBQUMsQ0FBQ0UsV0FBVyxFQUFFLEdBQUcsR0FBRyxHQUFHTixHQUFHLENBQUNJLENBQUMsQ0FBQ0csUUFBUSxFQUFFLEdBQUcsQ0FBQyxDQUFDLEdBQUcsR0FBRyxHQUFHUCxHQUFHLENBQUNJLENBQUMsQ0FBQ0ksT0FBTyxFQUFFLENBQUMsR0FDNUUsR0FBRyxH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RSxHQUFHLEdBQUcsRUFBRTtFQUNkLElBQU1zRCxJQUFJLEdBQUcsQ0FBQ0QsR0FBRyxDQUFDOUgsTUFBTSxHQUFHLENBQUMsS0FBS3FILEdBQUcsR0FBRyxDQUFDLENBQUM7RUFDekMsS0FBSyxJQUFJeEYsQ0FBQyxHQUFHLENBQUMsRUFBRUEsQ0FBQyxHQUFHd0YsR0FBRyxFQUFFeEYsQ0FBQyxFQUFFO0lBQUU0QyxHQUFHLENBQUN4QyxJQUFJLENBQUM2RixHQUFHLENBQUNqSCxJQUFJLENBQUNtSCxLQUFLLENBQUNuRyxDQUFDLEdBQUdrRyxJQUFJLENBQUMsQ0FBQyxDQUFDO0VBQUE7RUFDakUsT0FBT3RELEdBQUc7QUFDWCIsImZpbGUiOiIyMS5qcyIsInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICog55S1556zIOKAlOKAlCDorrDlvZXmlofku7bvvIhDU1bvvInmoLzlvI9cbiAqXG4gKiDorr7orqHnm67moIfvvJrkuIDmnaHkvJror50gPSDkuIDkuKrmlofku7bvvIzmlofku7boh6rljIXlkKvvvIzohLHnprsgQXBwIOS5n+iDveeci+aHguOAgeiDveiiqyBFeGNlbCDmiZPlvIDjgIJcbiAqIOe6r+WHveaVsO+8jOS4jeS+nei1liB1bmkgLyBwbHVz77yM5Y+v5Lul5ZyoIE5vZGUg6YeM55u05o6l6LeR5rWL6K+V77yIc2VsZnRlc3QtZmlsZXMubWpz77yJ44CCXG4gKlxuICog5paH5Lu26ZW/6L+Z5qC377yaXG4gKiAgICNFVkVZRTEgbWFjPTI2OjA0OjE4OjAwOkYzOjMyIGludGVydmFsPTEgc3RhcnQ9MjAyNi0xMi0xMSAxNTo0NzowMyB0ej0rMDg6MDBcbiAqICAgMjAyNi0xMi0xMSAxNTo0NzowNSwxLDEyLjMsMjI5LjMsMC4xMjMsMC40NCwwLjQzNywwLjA1LDEzMywxLjgzLDIsXG4gKiAgIDIwMjYtMTItMTEgMTU6NDc6MDYsMSwxMi40LDIyOS4zLDAuMTI0LDAuNDQsMC40MzcsMC4wNSwxMzMsMS44MywyLFxuICogICAjRVZFTlQgMjAyNi0xMi0xMSAxNTo1MjoxMCBkaXNjb25uZWN0IHRpbWVvdXRcbiAqICAgI1NUQVRFIGNsb3NlZCBlbmQ9MjAyNi0xMi0xMSAxNjoxMDowMCBuPTEyMzRcbiAqXG4gKiDliJfpobrluo/lm7rlrprvvIzlroHlj6/nlZnnqbrkuZ/kuI3mlLnpobrluo/vvIzlkKbliJnogIHmlofku7blhajlup/vvJpcbiAqICAgMCB0aW1lICAgICAgICAyMDI2LTEyLTExIDE1OjQ3OjA177yI5pys5Zyw5pe26Ze077yM5o6S5bqP5Y+L5aW977yJXG4gKiAgIDEgb2sgICAgICAgICAgMSDmiJDlip8gLyAwIOWksei0pVxuICogICAyIHBvd2VyX3cgICAgIOacieWKn+WKn+eOh1xuICogICAzIHZvbHRfdiAgICAgIOeUteWOi1xuICogICA0IGN1cnJlbnRfYSAgIOeUtea1gVxuICogICA1IHBmX2RldiAgICAgIOiuvuWkh+S4iuaKpeWKn+eOh+WboOaVsCBiMTcvMTAwXG4gKiAgIDYgcGZfY2FsYyAgICAgQXBwIOaMiSBQLyhVKkkpIOeOsOeul++8jOeUqOS6juS6kuajgFxuICogICA3IGVuZXJneV9rd2ggIOiuvuWkh+e0r+iuoeeUtemHjyB1MTYoYjUsYjYpLzEwMFxuICogICA4IG1pbnV0ZXMgICAgIOiuvuWkh+e0r+iuoeaXtumVvyB1MTYoYjksYjEwKVxuICogICA5IG1vbmV5X2NhbGMgIOeUtemHjyDDlyDljZXku7dcbiAqICAxMCBtb25leV9yYXcgICDorr7lpIfljp/lp4sgYjI3w5cwLjAx77yIOCDkvY3vvIwyLjU1IOWFg+WbnuWNt++8jOS7heWPguiAg++8iVxuICogIDExIHJhd19oZXggICAgIOiviuaWreaooeW8j+S4i+aJjeacie+8jDMyIOWtl+iKguino+a3t+a3huWQjueahOWNgeWFrei/m+WItlxuICovXG5cbmV4cG9ydCBjb25zdCBNQUdJQyA9ICcjRVZFWUUxJ1xuXG5jb25zdCBwYWQgPSAobikgPT4gKG4gPCAxMCA/ICcwJyArIG4gOiAnJyArIG4pXG5cbi8qKiDml7bpl7TmiLMg4oaSIDIwMjYtMTItMTEgMTU6NDc6MDXvvIjmnKzlnLDml7bpl7TvvIzkuI3nlKggdG9JU09TdHJpbmfvvIzpgb/lhY3ml7bljLrlgY/np7vvvIkgKi9cbmV4cG9ydCBmdW5jdGlvbiBzdGFtcCh0cykge1xuXHRjb25zdCBkID0gbmV3IERhdGUodHMpXG5cdHJldHVybiBkLmdldEZ1bGxZZWFyKCkgKyAnLScgKyBwYWQoZC5nZXRNb250aCgpICsgMSkgKyAnLScgKyBwYWQoZC5nZXREYXRlKCkpICtcblx0XHQnICcgKyBwYWQoZC5nZXRIb3VycygpKSArICc6JyArIHBhZChkLmdldE1pbnV0ZXMoKSkgKyAnOicgKyBwYWQoZC5nZXRTZWNvbmRzKCkpXG59XG5cbi8qKiAyMDI2LTEyLTExIDE1OjQ3OjA1IOKGkiDml7bpl7TmiLPvvIjmjInmnKzlnLDml7bpl7Top6PmnpDvvIzkuI3nlKggRGF0ZS5wYXJzZe+8jOWuieWNk+WQhOeJiOacrOihjOS4uuS4jeS4gOiHtO+8iSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlU3RhbXAocykge1xuXHRpZiAoIXMgfHwgcy5sZW5ndGggPCAxOSkgcmV0dXJuIDBcblx0Y29uc3QgeSA9ICtzLnNsaWNlKDAsIDQpXG5cdGNvbnN0IG1vID0gK3Muc2xpY2UoNSwgNykgLSAxXG5cdGNvbnN0IGQgPSArcy5zbGljZSg4LCAxMClcblx0Y29uc3QgaCA9ICtzLnNsaWNlKDExLCAxMylcblx0Y29uc3QgbWkgPSArcy5zbGljZSgxNCwgMTYpXG5cdGNvbnN0IHNlID0gK3Muc2xpY2UoMTcsIDE5KVxuXHRyZXR1cm4gbmV3IERhdGUoeSwgbW8sIGQsIGgsIG1pLCBzZSkuZ2V0VGltZSgpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0ek9mZnNldCgpIHtcblx0Y29uc3QgbSA9IC1uZXcgRGF0ZSgpLmdldFRpbWV6b25lT2Zmc2V0KClcblx0Y29uc3Qgc2lnbiA9IG0gPj0gMCA/ICcrJyA6ICctJ1xuXHRjb25zdCBhID0gTWF0aC5hYnMobSlcblx0cmV0dXJuIHNpZ24gKyBwYWQoTWF0aC5mbG9vcihhIC8gNjApKSArICc6JyArIHBhZChhICUgNjApXG59XG5cbi8qKiDmlofku7blkI3lsLHmmK/orrDlvZXlkI3vvIzmiYDku6XlkI3lrZfph4zkuI3og73mnInot6/lvoTlrZfnrKblkozpgJflj7cgKi9cbmV4cG9ydCBmdW5jdGlvbiBzYW5pdGl6ZU5hbWUocmF3LCBmYWxsYmFjaykge1xuXHRsZXQgcyA9IFN0cmluZyhyYXcgPT0gbnVsbCA/ICcnIDogcmF3KS50cmltKClcblx0cyA9IHMucmVwbGFjZSgvW1xcXFwvOio/XCI8PnwsXFxyXFxuXFx0XS9nLCAnXycpXG5cdHMgPSBzLnJlcGxhY2UoL1xccysvZywgJyAnKVxuXHRpZiAocy5sZW5ndGggPiA0MCkgcyA9IHMuc2xpY2UoMCwgNDApXG5cdHJldHVybiBzIHx8IChmYWxsYmFjayB8fCAn5pyq5ZG95ZCNJylcbn1cblxuLyoqIOm7mOiupOWQje+8mjEyLTExIDE1OjQ3ICovXG5leHBvcnQgZnVuY3Rpb24gZGVmYXVsdE5hbWUodHMpIHtcblx0Y29uc3QgZCA9IG5ldyBEYXRlKHRzIHx8IERhdGUubm93KCkpXG5cdHJldHVybiBwYWQoZC5nZXRNb250aCgpICsgMSkgKyAnLScgKyBwYWQoZC5nZXREYXRlKCkpICsgJyAnICsgcGFkKGQuZ2V0SG91cnMoKSkgKyAnOicgKyBwYWQoZC5nZXRNaW51dGVzKCkpXG59XG5cbi8qKiDlkIzkuIDliIbpkp/lhoXov57lvIDlpJrmnaHml7bliqDluo/lj7fvvIzpgb/lhY3ph43lkI0gKi9cbmV4cG9ydCBmdW5jdGlvbiB1bmlxdWVOYW1lKGJhc2UsIHRha2VuKSB7XG5cdGNvbnN0IHNldCA9IHRha2VuIHx8IFtdXG5cdGlmIChzZXQuaW5kZXhPZihiYXNlKSA8IDApIHJldHVybiBiYXNlXG5cdGZvciAobGV0IGkgPSAyOyBpIDwgMjAwOyBpKyspIHtcblx0XHRjb25zdCBuID0gYmFzZSArICcoJyArIGkgKyAnKSdcblx0XHRpZiAoc2V0LmluZGV4T2YobikgPCAwKSByZXR1cm4gblxuXHR9XG5cdHJldHVybiBiYXNlICsgJy0nICsgRGF0ZS5ub3coKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaGVhZGVyTGluZShtZXRhKSB7XG5cdGNvbnN0IHBhcnRzID0gW01BR0lDXVxuXHRwYXJ0cy5wdXNoKCdtYWM9JyArIChtZXRhLm1hYyB8fCAnJykpXG5cdHBhcnRzLnB1c2goJ2ludGVydmFsPScgKyAobWV0YS5pbnRlcnZhbCB8fCAxKSlcblx0cGFydHMucHVzaCgnc3RhcnQ9JyArIHN0YW1wKG1ldGEuc3RhcnQgfHwgRGF0ZS5ub3coKSkpXG5cdHBhcnRzLnB1c2goJ3R6PScgKyB0ek9mZnNldCgpKVxuXHRpZiAobWV0YS5sZWdhY3kpIHBhcnRzLnB1c2goJ2xlZ2FjeT0xJylcblx0aWYgKG1ldGEubm90ZSkgcGFydHMucHVzaCgnbm90ZT0nICsgc2FuaXRpemVOYW1lKG1ldGEubm90ZSkpXG5cdHJldHVybiBwYXJ0cy5qb2luKCcgJylcbn1cblxuY29uc3QgZjEgPSAodikgPT4gKGlzRmluaXRlKHYpID8gKCt2KS50b0ZpeGVkKDEpIDogJycpXG5jb25zdCBmMiA9ICh2KSA9PiAoaXNGaW5pdGUodikgPyAoK3YpLnRvRml4ZWQoMikgOiAnJylcbmNvbnN0IGYzID0gKHYpID0+IChpc0Zpbml0ZSh2KSA/ICgrdikudG9GaXhlZCgzKSA6ICcnKVxuXG4vKipcbiAqIOS4gOS4qumHh+agt+eCuSDihpIg5LiA6KGMXG4gKiBAcGFyYW0ge29iamVjdH0gcyB7dHMsIG9rLCBwb3dlciwgdm9sdCwgYW1wLCBwZkRldiwgcGZDYWxjLCBkZXZLd2gsIGRldk1pbiwgbW9uZXlDYWxjLCBtb25leVJhdywgcmF3fVxuICovXG5leHBvcnQgZnVuY3Rpb24gcG9pbnRMaW5lKHMpIHtcblx0Y29uc3QgcmF3ID0gcy5yYXcgJiYgcy5yYXcubGVuZ3RoID8gQXJyYXkuZnJvbShzLnJhdykubWFwKChiKSA9PiAoYiA8IDE2ID8gJzAnIDogJycpICsgYi50b1N0cmluZygxNikpLmpvaW4oJycpIDogJydcblx0cmV0dXJuIFtcblx0XHRzdGFtcChzLnRzKSxcblx0XHRzLm9rID09PSBmYWxzZSA/IDAgOiAxLFxuXHRcdGYxKHMucG93ZXIpLFxuXHRcdGYxKHMudm9sdCksXG5cdFx0ZjMocy5hbXApLFxuXHRcdHMucGZEZXYgIT0gbnVsbCA/IGYyKHMucGZEZXYpIDogJycsXG5cdFx0cy5wZkNhbGMgIT0gbnVsbCA/IGYzKHMucGZDYWxjKSA6ICcnLFxuXHRcdHMuZGV2S3doICE9IG51bGwgPyBmMihzLmRldkt3aCkgOiAnJyxcblx0XHRzLmRldk1pbiAhPSBudWxsID8gcy5kZXZNaW4gOiAnJyxcblx0XHRzLm1vbmV5Q2FsYyAhPSBudWxsID8gZjIocy5tb25leUNhbGMpIDogJycsXG5cdFx0cy5tb25leVJhdyAhPSBudWxsID8gZjIocy5tb25leVJhdykgOiAnJyxcblx0XHRyYXdcblx0XS5qb2luKCcsJylcbn1cblxuLyoqIOS6i+S7tuihjO+8muaWreW8gOOAgemHjei/nuOAgea4hembtuOAgeaaguWBnOKApuKApiDorqnmm7Lnur/kuIrnmoTot7Plj5jmnInmja7lj6/mn6UgKi9cbmV4cG9ydCBmdW5jdGlvbiBldmVudExpbmUodHMsIGtpbmQsIGRldGFpbCkge1xuXHRyZXR1cm4gJyNFVkVOVCAnICsgc3RhbXAodHMpICsgJyAnICsgU3RyaW5nKGtpbmQgfHwgJycpLnJlcGxhY2UoL1xccysvZywgJ18nKSArXG5cdFx0KGRldGFpbCA/ICcgJyArIFN0cmluZyhkZXRhaWwpLnJlcGxhY2UoL1tcXHJcXG5dKy9nLCAnICcpIDogJycpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzdGF0ZUxpbmUoc3RhdGUsIG1ldGEpIHtcblx0Y29uc3QgbSA9IG1ldGEgfHwge31cblx0bGV0IHMgPSAnI1NUQVRFICcgKyBzdGF0ZVxuXHRpZiAobS5lbmQpIHMgKz0gJyBlbmQ9JyArIHN0YW1wKG0uZW5kKVxuXHRpZiAobS5uICE9IG51bGwpIHMgKz0gJyBuPScgKyBtLm5cblx0aWYgKG0ucmVhc29uKSBzICs9ICcgcmVhc29uPScgKyBTdHJpbmcobS5yZWFzb24pLnJlcGxhY2UoL1xccysvZywgJ18nKVxuXHRyZXR1cm4gc1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNEaXJlY3RpdmUobGluZSkge1xuXHRyZXR1cm4gbGluZS5jaGFyQXQoMCkgPT09ICcjJ1xufVxuXG4vKiog5aS05rOo6YeKIOKGkiB7bWFnaWMsIG1hYywgaW50ZXJ2YWwsIHN0YXJ0LCB0eiwgbGVnYWN5fSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlSGVhZGVyKGxpbmUpIHtcblx0Y29uc3Qgb3V0ID0geyBtYWdpYzogJycsIG1hYzogJycsIGludGVydmFsOiAxLCBzdGFydDogMCwgdHo6ICcnLCBsZWdhY3k6IGZhbHNlIH1cblx0aWYgKCFsaW5lIHx8IGxpbmUuaW5kZXhPZihNQUdJQykgIT09IDApIHJldHVybiBvdXRcblx0b3V0Lm1hZ2ljID0gTUFHSUNcblx0Y29uc3QgcmVzdCA9IGxpbmUuc2xpY2UoTUFHSUMubGVuZ3RoKS50cmltKClcblx0cmVzdC5zcGxpdCgvXFxzKy8pLmZvckVhY2goKGt2KSA9PiB7XG5cdFx0Y29uc3QgaSA9IGt2LmluZGV4T2YoJz0nKVxuXHRcdGlmIChpIDwgMCkgcmV0dXJuXG5cdFx0Y29uc3QgayA9IGt2LnNsaWNlKDAsIGkpXG5cdFx0Y29uc3QgdiA9IGt2LnNsaWNlKGkgKyAxKVxuXHRcdGlmIChrID09PSAnbWFjJykgb3V0Lm1hYyA9IHZcblx0XHRlbHNlIGlmIChrID09PSAnaW50ZXJ2YWwnKSBvdXQuaW50ZXJ2YWwgPSBOdW1iZXIodikgfHwgMVxuXHRcdGVsc2UgaWYgKGsgPT09ICdzdGFydCcpIG91dC5zdGFydCA9IHBhcnNlU3RhbXAodi5yZXBsYWNlKCdfJywgJyAnKSlcblx0XHRlbHNlIGlmIChrID09PSAndHonKSBvdXQudHogPSB2XG5cdFx0ZWxzZSBpZiAoayA9PT0gJ2xlZ2FjeScpIG91dC5sZWdhY3kgPSB2ID09PSAnMSdcblx0fSlcblx0cmV0dXJuIG91dFxufVxuXG5leHBvcnQgZnVuY3Rpb24gcGFyc2VFdmVudChsaW5lKSB7XG5cdC8vICNFVkVOVCAyMDI2LTEyLTExIDE1OjUyOjEwIGRpc2Nvbm5lY3QgdGltZW91dFxuXHRjb25zdCBib2R5ID0gbGluZS5zbGljZShsaW5lLmluZGV4T2YoJyNFVkVOVCcpICsgNikudHJpbSgpXG5cdGNvbnN0IHRzID0gcGFyc2VTdGFtcChib2R5LnNsaWNlKDAsIDE5KSlcblx0Y29uc3QgdGFpbCA9IGJvZHkuc2xpY2UoMTkpLnRyaW0oKS5zcGxpdCgvXFxzKy8pXG5cdHJldHVybiB7IHRzLCBraW5kOiB0YWlsWzBdIHx8ICcnLCBkZXRhaWw6IHRhaWwuc2xpY2UoMSkuam9pbignICcpIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlU3RhdGUobGluZSkge1xuXHRjb25zdCBvdXQgPSB7IHN0YXRlOiAnb3BlbicsIGVuZDogMCwgbjogbnVsbCwgcmVhc29uOiAnJyB9XG5cdGNvbnN0IGJvZHkgPSBsaW5lLnNsaWNlKGxpbmUuaW5kZXhPZignI1NUQVRFJykgKyA2KS50cmltKClcblx0Y29uc3QgZmlyc3QgPSBib2R5LnNwbGl0KC9cXHMrLylbMF1cblx0b3V0LnN0YXRlID0gZmlyc3QgfHwgJ29wZW4nXG5cdGJvZHkuc3BsaXQoL1xccysvKS5mb3JFYWNoKChrdikgPT4ge1xuXHRcdGNvbnN0IGkgPSBrdi5pbmRleE9mKCc9Jylcblx0XHRpZiAoaSA8IDApIHJldHVyblxuXHRcdGNvbnN0IGsgPSBrdi5zbGljZSgwLCBpKVxuXHRcdGNvbnN0IHYgPSBrdi5zbGljZShpICsgMSlcblx0XHRpZiAoayA9PT0gJ2VuZCcpIG91dC5lbmQgPSBwYXJzZVN0YW1wKHYucmVwbGFjZSgnXycsICcgJykpXG5cdFx0ZWxzZSBpZiAoayA9PT0gJ24nKSBvdXQubiA9IE51bWJlcih2KSB8fCAwXG5cdFx0ZWxzZSBpZiAoayA9PT0gJ3JlYXNvbicpIG91dC5yZWFzb24gPSB2XG5cdH0pXG5cdHJldHVybiBvdXRcbn1cblxuLyoqIOS4gOihjCDihpIg6YeH5qC354K577yb5Z2P6KGM6L+U5ZueIG51bGzvvIjlroHlj6/ot7Pov4fkuZ/kuI3orqnmlbTku73orrDlvZXmiZPkuI3lvIDvvIkgKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZVBvaW50KGxpbmUpIHtcblx0Y29uc3QgYyA9IGxpbmUuc3BsaXQoJywnKVxuXHRpZiAoYy5sZW5ndGggPCAyKSByZXR1cm4gbnVsbFxuXHRjb25zdCB0cyA9IHBhcnNlU3RhbXAoY1swXSlcblx0aWYgKCF0cykgcmV0dXJuIG51bGxcblx0Y29uc3QgbnVtID0gKGkpID0+IHtcblx0XHRpZiAoaSA+PSBjLmxlbmd0aCB8fCBjW2ldID09PSAnJykgcmV0dXJuIG51bGxcblx0XHRjb25zdCB2ID0gTnVtYmVyKGNbaV0pXG5cdFx0cmV0dXJuIGlzRmluaXRlKHYpID8gdiA6IG51bGxcblx0fVxuXHRsZXQgcmF3ID0gbnVsbFxuXHRpZiAoYy5sZW5ndGggPiAxMSAmJiBjWzExXSkge1xuXHRcdGNvbnN0IGhleCA9IGNbMTFdLnRyaW0oKVxuXHRcdGlmIChoZXgubGVuZ3RoID49IDY0ICYmIC9eWzAtOWEtZkEtRl0rJC8udGVzdChoZXgpKSB7XG5cdFx0XHRyYXcgPSBbXVxuXHRcdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCAzMjsgaSsrKSByYXcucHVzaChwYXJzZUludChoZXguc3Vic3RyKGkgKiAyLCAyKSwgMTYpKVxuXHRcdH1cblx0fVxuXHRyZXR1cm4ge1xuXHRcdHRzLFxuXHRcdG9rOiBjWzFdID09PSAnMCcgPyBmYWxzZSA6IHRydWUsXG5cdFx0cG93ZXI6IG51bSgyKSB8fCAwLFxuXHRcdHZvbHQ6IG51bSgzKSB8fCAwLFxuXHRcdGFtcDogbnVtKDQpIHx8IDAsXG5cdFx0cGZEZXY6IG51bSg1KSxcblx0XHRwZkNhbGM6IG51bSg2KSxcblx0XHRkZXZLd2g6IG51bSg3KSxcblx0XHRkZXZNaW46IG51bSg4KSxcblx0XHRtb25leUNhbGM6IG51bSg5KSxcblx0XHRtb25leVJhdzogbnVtKDEwKSxcblx0XHRyYXdcblx0fVxufVxuXG4vKipcbiAqIOaVtOS7veaWh+acrCDihpIg57uT5p6EXG4gKiBAcmV0dXJucyB7e2hlYWRlcjpvYmplY3QsIHBvaW50czpBcnJheSwgZXZlbnRzOkFycmF5LCBzdGF0ZTpvYmplY3QsIGJhZDpudW1iZXIsIGxpbmVzOm51bWJlcn19XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZVRleHQodGV4dCkge1xuXHRjb25zdCBvdXQgPSB7IGhlYWRlcjogcGFyc2VIZWFkZXIoJycpLCBwb2ludHM6IFtdLCBldmVudHM6IFtdLCBzdGF0ZTogeyBzdGF0ZTogJz8nLCBlbmQ6IDAsIG46IG51bGwgfSwgYmFkOiAwLCBsaW5lczogMCB9XG5cdGlmICghdGV4dCkgcmV0dXJuIG91dFxuXHQvLyDmlofku7blpLTluKYgVVRGLTggQk9N77yI6K6pIEV4Y2VsIOebtOaOpeWPjOWHu+S4jeS5seegge+8ie+8jOino+aekOaXtuWFiOWJpeaOiVxuXHRjb25zdCByb3dzID0gU3RyaW5nKHRleHQpLnJlcGxhY2UoL15cXHVGRUZGLywgJycpLnNwbGl0KC9cXHI/XFxuLylcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCByb3dzLmxlbmd0aDsgaSsrKSB7XG5cdFx0Y29uc3QgbGluZSA9IHJvd3NbaV1cblx0XHRpZiAoIWxpbmUpIGNvbnRpbnVlXG5cdFx0b3V0LmxpbmVzKytcblx0XHRpZiAobGluZS5pbmRleE9mKCcjRVZFWUUxJykgPT09IDApIHtcblx0XHRcdG91dC5oZWFkZXIgPSBwYXJzZUhlYWRlcihsaW5lKVxuXHRcdH0gZWxzZSBpZiAobGluZS5pbmRleE9mKCcjRVZFTlQnKSA9PT0gMCkge1xuXHRcdFx0b3V0LmV2ZW50cy5wdXNoKHBhcnNlRXZlbnQobGluZSkpXG5cdFx0fSBlbHNlIGlmIChsaW5lLmluZGV4T2YoJyNTVEFURScpID09PSAwKSB7XG5cdFx0XHRvdXQuc3RhdGUgPSBwYXJzZVN0YXRlKGxpbmUpXG5cdFx0fSBlbHNlIGlmIChsaW5lLmNoYXJBdCgwKSA9PT0gJyMnKSB7XG5cdFx0XHQvLyDmnKrnn6XmjIfku6TvvIzlv73nlaVcblx0XHR9IGVsc2Uge1xuXHRcdFx0Y29uc3QgcCA9IHBhcnNlUG9pbnQobGluZSlcblx0XHRcdGlmIChwKSBvdXQucG9pbnRzLnB1c2gocClcblx0XHRcdGVsc2Ugb3V0LmJhZCsrXG5cdFx0fVxuXHR9XG5cdHJldHVybiBvdXRcbn1cblxuLyoqXG4gKiDnu5/orqHvvJrmm7Lnur/np6/liIbjgIHls7DlgLzjgIHlnYflgLzjgIHmlq3moaPmlbDjgIHorr7lpIflop7ph49cbiAqIOWPqui1sOS4gOmBjeaVsOe7hO+8jOS4jeW7uuS4remXtOWvueixoe+8jOWHoOWNg+eCueS5n+W+iOW/q1xuICovXG5leHBvcnQgZnVuY3Rpb24gc3VtbWFyaXplKHBvaW50cywgaW50ZXJ2YWwpIHtcblx0Y29uc3QgciA9IHtcblx0XHRuOiAwLCBvazogMCwgZmFpbDogMCwga3doOiAwLCBwZWFrOiAwLCBhdmc6IDAsXG5cdFx0cGZEZXY6IG51bGwsIHBmQ2FsYzogbnVsbCwgZ2FwczogMCwgbWF4R2FwOiAwLFxuXHRcdGRldkt3aDA6IG51bGwsIGRldkt3aDE6IG51bGwsIG1pbjA6IG51bGwsIG1pbjE6IG51bGwsXG5cdFx0c3RhcnQ6IDAsIGVuZDogMFxuXHR9XG5cdGNvbnN0IGxpc3QgPSBwb2ludHMgfHwgW11cblx0aWYgKCFsaXN0Lmxlbmd0aCkgcmV0dXJuIHJcblx0Y29uc3QgZ2FwTGltaXQgPSBNYXRoLm1heCgyLjUgKiAoaW50ZXJ2YWwgfHwgMSkgKiAxMDAwLCA4MDAwKVxuXHRsZXQgc3VtID0gMFxuXHRsZXQgcGZEID0gMCwgcGZEbiA9IDAsIHBmQyA9IDAsIHBmQ24gPSAwXG5cdGZvciAobGV0IGkgPSAwOyBpIDwgbGlzdC5sZW5ndGg7IGkrKykge1xuXHRcdGNvbnN0IHAgPSBsaXN0W2ldXG5cdFx0ci5uKytcblx0XHRpZiAocC5vaykgci5vaysrXG5cdFx0ZWxzZSByLmZhaWwrK1xuXHRcdGlmIChwLnBvd2VyID4gci5wZWFrKSByLnBlYWsgPSBwLnBvd2VyXG5cdFx0c3VtICs9IHAucG93ZXJcblx0XHRpZiAocC5wZkRldiAhPSBudWxsICYmIHAucGZEZXYgPiAwKSB7IHBmRCArPSBwLnBmRGV2OyBwZkRuKysgfVxuXHRcdGlmIChwLnBmQ2FsYyAhPSBudWxsICYmIHAucGZDYWxjID4gMCkgeyBwZkMgKz0gcC5wZkNhbGM7IHBmQ24rKyB9XG5cdFx0aWYgKHAuZGV2S3doICE9IG51bGwpIHtcblx0XHRcdGlmIChyLmRldkt3aDAgPT09IG51bGwpIHIuZGV2S3doMCA9IHAuZGV2S3doXG5cdFx0XHRyLmRldkt3aDEgPSBwLmRldkt3aFxuXHRcdH1cblx0XHRpZiAocC5kZXZNaW4gIT0gbnVsbCkge1xuXHRcdFx0aWYgKHIubWluMCA9PT0gbnVsbCkgci5taW4wID0gcC5kZXZNaW5cblx0XHRcdHIubWluMSA9IHAuZGV2TWluXG5cdFx0fVxuXHRcdGlmIChpID09PSAwKSB7XG5cdFx0XHRyLnN0YXJ0ID0gcC50c1xuXHRcdFx0Y29udGludWVcblx0XHR9XG5cdFx0Y29uc3QgcHJldiA9IGxpc3RbaSAtIDFdXG5cdFx0Y29uc3QgZHQgPSBwLnRzIC0gcHJldi50c1xuXHRcdGlmIChkdCA+IGdhcExpbWl0KSB7XG5cdFx0XHRyLmdhcHMrK1xuXHRcdFx0aWYgKGR0ID4gci5tYXhHYXApIHIubWF4R2FwID0gZHRcblx0XHR9XG5cdFx0aWYgKGR0ID4gMCAmJiBkdCA8IGdhcExpbWl0KSB7XG5cdFx0XHRyLmt3aCArPSAocHJldi5wb3dlciArIHAucG93ZXIpIC8gMiAqIGR0IC8gMTAwMCAvIDM2MDAgLyAxMDAwXG5cdFx0fVxuXHR9XG5cdHIuZW5kID0gbGlzdFtsaXN0Lmxlbmd0aCAtIDFdLnRzXG5cdHIuYXZnID0gc3VtIC8gci5uXG5cdGlmIChwZkRuKSByLnBmRGV2ID0gcGZEIC8gcGZEblxuXHRpZiAocGZDbikgci5wZkNhbGMgPSBwZkMgLyBwZkNuXG5cdHJldHVybiByXG59XG5cbi8qKiDnrYnot53mir3nqIDliLDkuI3otoXov4cgbWF4IOS4queCue+8jOmmluWwvuW/heeVme+8iOeUu+WbvueUqO+8jOS4jeW9seWTjee7n+iuoe+8iSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHRoaW4obGlzdCwgbWF4KSB7XG5cdGNvbnN0IGFyciA9IGxpc3QgfHwgW11cblx0aWYgKGFyci5sZW5ndGggPD0gbWF4KSByZXR1cm4gYXJyLnNsaWNlKClcblx0Y29uc3Qgb3V0ID0gW11cblx0Y29uc3Qgc3RlcCA9IChhcnIubGVuZ3RoIC0gMSkgLyAobWF4IC0gMSlcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBtYXg7IGkrKykgb3V0LnB1c2goYXJyW01hdGgucm91bmQoaSAqIHN0ZXApXSlcblx0cmV0dXJuIG91dFxufSJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///21\n");

/***/ }),
/* 22 */
/*!***************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/common/fmt.js ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.dateOnly = dateOnly;\nexports.dateTime = dateTime;\nexports.durText = durText;\nexports.energyParts = energyParts;\nexports.energyText = energyText;\nexports.hhmmss = hhmmss;\nexports.whText = whText;\n/**\n * 电瞳 —— 通用格式化\n * 电量单位自动在 Wh / kWh 之间切换：小于 1 kWh 用 Wh，看着更直观。\n */\n\nfunction pad2(n) {\n  var s = String(n);\n  return s.length < 2 ? '0' + s : s;\n}\n\n/** 13:05:07 */\nfunction hhmmss(ts) {\n  var d = new Date(ts);\n  return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());\n}\n\n/** 12-10 22:31 */\nfunction dateTime(ts) {\n  var d = new Date(ts);\n  return pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());\n}\n\n/** 只显示日期 2026-12-10 */\nfunction dateOnly(ts) {\n  var d = new Date(ts);\n  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());\n}\n\n/** 秒数 → 1小时23分 / 23分15秒 / 15秒 */\nfunction durText(sec) {\n  var s = Math.max(0, Math.round(sec));\n  if (s < 60) return s + '秒';\n  var m = Math.floor(s / 60);\n  var rs = s % 60;\n  if (m < 60) return m + '分' + (rs > 0 ? rs + '秒' : '');\n  var h = Math.floor(m / 60);\n  var rm = m % 60;\n  return h + '小时' + (rm > 0 ? rm + '分' : '');\n}\n\n/**\n * 电量单位自适应\n * @param {number} kwh 千瓦时\n * @returns {{v:string, u:string}} 数值字符串与单位\n */\nfunction energyParts(kwh) {\n  var x = Number(kwh);\n  if (!isFinite(x)) return {\n    v: '--',\n    u: 'kWh'\n  };\n  var wh = x * 1000;\n  if (Math.abs(wh) < 1000) {\n    if (Math.abs(wh) < 10) return {\n      v: wh.toFixed(2),\n      u: 'Wh'\n    };\n    if (Math.abs(wh) < 100) return {\n      v: wh.toFixed(1),\n      u: 'Wh'\n    };\n    return {\n      v: wh.toFixed(0),\n      u: 'Wh'\n    };\n  }\n  if (Math.abs(x) < 10) return {\n    v: x.toFixed(2),\n    u: 'kWh'\n  };\n  return {\n    v: x.toFixed(1),\n    u: 'kWh'\n  };\n}\n\n/** 12.3 Wh / 1.24 kWh，带单位的一整串 */\nfunction energyText(kwh) {\n  var p = energyParts(kwh);\n  return p.v + ' ' + p.u;\n}\n\n/** 把 Wh 直接格式化成合适的单位（明细页能量轴用） */\nfunction whText(wh) {\n  return energyText(wh / 1000);\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vY29tbW9uL2ZtdC5qcyJdLCJuYW1lcyI6WyJwYWQyIiwibiIsInMiLCJTdHJpbmciLCJsZW5ndGgiLCJoaG1tc3MiLCJ0cyIsImQiLCJEYXRlIiwiZ2V0SG91cnMiLCJnZXRNaW51dGVzIiwiZ2V0U2Vjb25kcyIsImRhdGVUaW1lIiwiZ2V0TW9udGgiLCJnZXREYXRlIiwiZGF0ZU9ubHkiLCJnZXRGdWxsWWVhciIsImR1clRleHQiLCJzZWMiLCJNYXRoIiwibWF4Iiwicm91bmQiLCJtIiwiZmxvb3IiLCJycyIsImgiLCJybSIsImVuZXJneVBhcnRzIiwia3doIiwieCIsIk51bWJlciIsImlzRmluaXRlIiwidiIsInUiLCJ3aCIsImFicyIsInRvRml4ZWQiLCJlbmVyZ3lUZXh0IiwicCIsIndoVGV4dCJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsU0FBU0EsSUFBSSxDQUFDQyxDQUFDLEVBQUU7RUFDaEIsSUFBTUMsQ0FBQyxHQUFHQyxNQUFNLENBQUNGLENBQUMsQ0FBQztFQUNuQixPQUFPQyxDQUFDLENBQUNFLE1BQU0sR0FBRyxDQUFDLEdBQUcsR0FBRyxHQUFHRixDQUFDLEdBQUdBLENBQUM7QUFDbEM7O0FBRUE7QUFDTyxTQUFTRyxNQUFNLENBQUNDLEVBQUUsRUFBRTtFQUMxQixJQUFNQyxDQUFDLEdBQUcsSUFBSUMsSUFBSSxDQUFDRixFQUFFLENBQUM7RUFDdEIsT0FBT04sSUFBSSxDQUFDTyxDQUFDLENBQUNFLFFBQVEsRUFBRSxDQUFDLEdBQUcsR0FBRyxHQUFHVCxJQUFJLENBQUNPLENBQUMsQ0FBQ0csVUFBVSxFQUFFLENBQUMsR0FBRyxHQUFHLEdBQUdWLElBQUksQ0FBQ08sQ0FBQyxDQUFDSSxVQUFVLEVBQUUsQ0FBQztBQUNwRjs7QUFFQTtBQUNPLFNBQVNDLFFBQVEsQ0FBQ04sRUFBRSxFQUFFO0VBQzVCLElBQU1DLENBQUMsR0FBRyxJQUFJQyxJQUFJLENBQUNGLEVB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SUFBRUcsQ0FBQyxFQUFFSCxDQUFDLENBQUNPLE9BQU8sQ0FBQyxDQUFDLENBQUM7SUFBRUgsQ0FBQyxFQUFFO0VBQU0sQ0FBQztFQUMxRCxPQUFPO0lBQUVELENBQUMsRUFBRUgsQ0FBQyxDQUFDTyxPQUFPLENBQUMsQ0FBQyxDQUFDO0lBQUVILENBQUMsRUFBRTtFQUFNLENBQUM7QUFDckM7O0FBRUE7QUFDTyxTQUFTSSxVQUFVLENBQUNULEdBQUcsRUFBRTtFQUMvQixJQUFNVSxDQUFDLEdBQUdYLFdBQVcsQ0FBQ0MsR0FBRyxDQUFDO0VBQzFCLE9BQU9VLENBQUMsQ0FBQ04sQ0FBQyxHQUFHLEdBQUcsR0FBR00sQ0FBQyxDQUFDTCxDQUFDO0FBQ3ZCOztBQUVBO0FBQ08sU0FBU00sTUFBTSxDQUFDTCxFQUFFLEVBQUU7RUFDMUIsT0FBT0csVUFBVSxDQUFDSCxFQUFFLEdBQUcsSUFBSSxDQUFDO0FBQzdCIiwiZmlsZSI6IjIyLmpzIiwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiDnlLXnnrMg4oCU4oCUIOmAmueUqOagvOW8j+WMllxuICog55S16YeP5Y2V5L2N6Ieq5Yqo5ZyoIFdoIC8ga1doIOS5i+mXtOWIh+aNou+8muWwj+S6jiAxIGtXaCDnlKggV2jvvIznnIvnnYDmm7Tnm7Top4LjgIJcbiAqL1xuXG5mdW5jdGlvbiBwYWQyKG4pIHtcblx0Y29uc3QgcyA9IFN0cmluZyhuKVxuXHRyZXR1cm4gcy5sZW5ndGggPCAyID8gJzAnICsgcyA6IHNcbn1cblxuLyoqIDEzOjA1OjA3ICovXG5leHBvcnQgZnVuY3Rpb24gaGhtbXNzKHRzKSB7XG5cdGNvbnN0IGQgPSBuZXcgRGF0ZSh0cylcblx0cmV0dXJuIHBhZDIoZC5nZXRIb3VycygpKSArICc6JyArIHBhZDIoZC5nZXRNaW51dGVzKCkpICsgJzonICsgcGFkMihkLmdldFNlY29uZHMoKSlcbn1cblxuLyoqIDEyLTEwIDIyOjMxICovXG5leHBvcnQgZnVuY3Rpb24gZGF0ZVRpbWUodHMpIHtcblx0Y29uc3QgZCA9IG5ldyBEYXRlKHRzKVxuXHRyZXR1cm4gcGFkMihkLmdldE1vbnRoKCkgKyAxKSArICctJyArIHBhZDIoZC5nZXREYXRlKCkpICsgJyAnICsgcGFkMihkLmdldEhvdXJzKCkpICsgJzonICsgcGFkMihkLmdldE1pbnV0ZXMoKSlcbn1cblxuLyoqIOWPquaYvuekuuaXpeacnyAyMDI2LTEyLTEwICovXG5leHBvcnQgZnVuY3Rpb24gZGF0ZU9ubHkodHMpIHtcblx0Y29uc3QgZCA9IG5ldyBEYXRlKHRzKVxuXHRyZXR1cm4gZC5nZXRGdWxsWWVhcigpICsgJy0nICsgcGFkMihkLmdldE1vbnRoKCkgKyAxKSArICctJyArIHBhZDIoZC5nZXREYXRlKCkpXG59XG5cbi8qKiDnp5LmlbAg4oaSIDHlsI/ml7YyM+WIhiAvIDIz5YiGMTXnp5IgLyAxNeenkiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGR1clRleHQoc2VjKSB7XG5cdGNvbnN0IHMgPSBNYXRoLm1heCgwLCBNYXRoLnJvdW5kKHNlYykpXG5cdGlmIChzIDwgNjApIHJldHVybiBzICsgJ+enkidcblx0Y29uc3QgbSA9IE1hdGguZmxvb3IocyAvIDYwKVxuXHRjb25zdCBycyA9IHMgJSA2MFxuXHRpZiAobSA8IDYwKSByZXR1cm4gbSArICfliIYnICsgKHJzID4gMCA/IHJzICsgJ+enkicgOiAnJylcblx0Y29uc3QgaCA9IE1hdGguZmxvb3IobSAvIDYwKVxuXHRjb25zdCBybSA9IG0gJSA2MFxuXHRyZXR1cm4gaCArICflsI/ml7YnICsgKHJtID4gMCA/IHJtICsgJ+WIhicgOiAnJylcbn1cblxuLyoqXG4gKiDnlLXph4/ljZXkvY3oh6rpgILlupRcbiAqIEBwYXJhbSB7bnVtYmVyfSBrd2gg5Y2D55Om5pe2XG4gKiBAcmV0dXJucyB7e3Y6c3RyaW5nLCB1OnN0cmluZ319IOaVsOWAvOWtl+espuS4suS4juWNleS9jVxuICovXG5leHBvcnQgZnVuY3Rpb24gZW5lcmd5UGFydHMoa3doKSB7XG5cdGNvbnN0IHggPSBOdW1iZXIoa3doKVxuXHRpZiAoIWlzRmluaXRlKHgpKSByZXR1cm4geyB2OiAnLS0nLCB1OiAna1doJyB9XG5cdGNvbnN0IHdoID0geCAqIDEwMDBcblx0aWYgKE1hdGguYWJzKHdoKSA8IDEwMDApIHtcblx0XHRpZiAoTWF0aC5hYnMod2gpIDwgMTApIHJldHVybiB7IHY6IHdoLnRvRml4ZWQoMiksIHU6ICdXaCcgfVxuXHRcdGlmIChNYXRoLmFicyh3aCkgPCAxMDApIHJldHVybiB7IHY6IHdoLnRvRml4ZWQoMSksIHU6ICdXaCcgfVxuXHRcdHJldHVybiB7IHY6IHdoLnRvRml4ZWQoMCksIHU6ICdXaCcgfVxuXHR9XG5cdGlmIChNYXRoLmFicyh4KSA8IDEwKSByZXR1cm4geyB2OiB4LnRvRml4ZWQoMiksIHU6ICdrV2gnIH1cblx0cmV0dXJuIHsgdjogeC50b0ZpeGVkKDEpLCB1OiAna1doJyB9XG59XG5cbi8qKiAxMi4zIFdoIC8gMS4yNCBrV2jvvIzluKbljZXkvY3nmoTkuIDmlbTkuLIgKi9cbmV4cG9ydCBmdW5jdGlvbiBlbmVyZ3lUZXh0KGt3aCkge1xuXHRjb25zdCBwID0gZW5lcmd5UGFydHMoa3doKVxuXHRyZXR1cm4gcC52ICsgJyAnICsgcC51XG59XG5cbi8qKiDmioogV2gg55u05o6l5qC85byP5YyW5oiQ5ZCI6YCC55qE5Y2V5L2N77yI5piO57uG6aG16IO96YeP6L2055So77yJICovXG5leHBvcnQgZnVuY3Rpb24gd2hUZXh0KHdoKSB7XG5cdHJldHVybiBlbmVyZ3lUZXh0KHdoIC8gMTAwMClcbn0iXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///22\n");

/***/ }),
/* 23 */
/*!**********************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js ***!
  \**********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return normalizeComponent; });
/* globals __VUE_SSR_CONTEXT__ */

// IMPORTANT: Do NOT use ES2015 features in this file (except for modules).
// This module is a runtime utility for cleaner component module output and will
// be included in the final webpack user bundle.

function normalizeComponent (
  scriptExports,
  render,
  staticRenderFns,
  functionalTemplate,
  injectStyles,
  scopeId,
  moduleIdentifier, /* server only */
  shadowMode, /* vue-cli only */
  components, // fixed by xxxxxx auto components
  renderjs // fixed by xxxxxx renderjs
) {
  // Vue.extend constructor export interop
  var options = typeof scriptExports === 'function'
    ? scriptExports.options
    : scriptExports

  // fixed by xxxxxx auto components
  if (components) {
    if (!options.components) {
      options.components = {}
    }
    var hasOwn = Object.prototype.hasOwnProperty
    for (var name in components) {
      if (hasOwn.call(components, name) && !hasOwn.call(options.components, name)) {
        options.components[name] = components[name]
      }
    }
  }
  // fixed by xxxxxx renderjs
  if (renderjs) {
    if(typeof renderjs.beforeCreate === 'function'){
			renderjs.beforeCreate = [renderjs.beforeCreate]
		}
    (renderjs.beforeCreate || (renderjs.beforeCreate = [])).unshift(function() {
      this[renderjs.__module] = this
    });
    (options.mixins || (options.mixins = [])).push(renderjs)
  }

  // render functions
  if (render) {
    options.render = render
    options.staticRenderFns = staticRenderFns
    options._compiled = true
  }

  // functional template
  if (functionalTemplate) {
    options.functional = true
  }

  // scopedId
  if (scopeId) {
    options._scopeId = 'data-v-' + scopeId
  }

  var hook
  if (moduleIdentifier) { // server build
    hook = function (context) {
      // 2.3 injection
      context =
        context || // cached call
        (this.$vnode && this.$vnode.ssrContext) || // stateful
        (this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext) // functional
      // 2.2 with runInNewContext: true
      if (!context && typeof __VUE_SSR_CONTEXT__ !== 'undefined') {
        context = __VUE_SSR_CONTEXT__
      }
      // inject component styles
      if (injectStyles) {
        injectStyles.call(this, context)
      }
      // register component module identifier for async chunk inferrence
      if (context && context._registeredComponents) {
        context._registeredComponents.add(moduleIdentifier)
      }
    }
    // used by ssr in case component is cached and beforeCreate
    // never gets called
    options._ssrRegister = hook
  } else if (injectStyles) {
    hook = shadowMode
      ? function () { injectStyles.call(this, this.$root.$options.shadowRoot) }
      : injectStyles
  }

  if (hook) {
    if (options.functional) {
      // for template-only hot-reload because in that case the render fn doesn't
      // go through the normalizer
      options._injectStyles = hook
      // register for functioal component in vue file
      var originalRender = options.render
      options.render = function renderWithStyleInjection (h, context) {
        hook.call(context)
        return originalRender(h, context)
      }
    } else {
      // inject component registration as beforeCreate hook
      var existing = options.beforeCreate
      options.beforeCreate = existing
        ? [].concat(existing, hook)
        : [hook]
    }
  }

  return {
    exports: scriptExports,
    options: options
  }
}


/***/ }),
/* 24 */
/*!************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?mpType=page ***!
  \************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./list.vue?vue&type=template&id=0c7789d8&mpType=page */ 25);\n/* harmony import */ var _list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./list.vue?vue&type=script&lang=js&mpType=page */ 27);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 23);\n\nvar renderjs\n\n\n\n\n/* normalize component */\n\nvar component = Object(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  null,\n  null,\n  false,\n  _list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ncomponent.options.__file = \"pages/records/list.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBNEg7QUFDNUg7QUFDbUU7QUFDTDs7O0FBRzlEO0FBQ2dOO0FBQ2hOLGdCQUFnQiw0TUFBVTtBQUMxQixFQUFFLHFGQUFNO0FBQ1IsRUFBRSwwRkFBTTtBQUNSLEVBQUUsbUdBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsOEZBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ2UsZ0YiLCJmaWxlIjoiMjQuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyByZW5kZXIsIHN0YXRpY1JlbmRlckZucywgcmVjeWNsYWJsZVJlbmRlciwgY29tcG9uZW50cyB9IGZyb20gXCIuL2xpc3QudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTBjNzc4OWQ4Jm1wVHlwZT1wYWdlXCJcbnZhciByZW5kZXJqc1xuaW1wb3J0IHNjcmlwdCBmcm9tIFwiLi9saXN0LnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiXG5leHBvcnQgKiBmcm9tIFwiLi9saXN0LnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiXG5cblxuLyogbm9ybWFsaXplIGNvbXBvbmVudCAqL1xuaW1wb3J0IG5vcm1hbGl6ZXIgZnJvbSBcIiEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvdnVlLWxvYWRlci9saWIvcnVudGltZS9jb21wb25lbnROb3JtYWxpemVyLmpzXCJcbnZhciBjb21wb25lbnQgPSBub3JtYWxpemVyKFxuICBzY3JpcHQsXG4gIHJlbmRlcixcbiAgc3RhdGljUmVuZGVyRm5zLFxuICBmYWxzZSxcbiAgbnVsbCxcbiAgbnVsbCxcbiAgbnVsbCxcbiAgZmFsc2UsXG4gIGNvbXBvbmVudHMsXG4gIHJlbmRlcmpzXG4pXG5cbmNvbXBvbmVudC5vcHRpb25zLl9fZmlsZSA9IFwicGFnZXMvcmVjb3Jkcy9saXN0LnZ1ZVwiXG5leHBvcnQgZGVmYXVsdCBjb21wb25lbnQuZXhwb3J0cyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///24\n");

/***/ }),
/* 25 */
/*!******************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?vue&type=template&id=0c7789d8&mpType=page ***!
  \******************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./list.vue?vue&type=template&id=0c7789d8&mpType=page */ 26);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 26 */
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?vue&type=template&id=0c7789d8&mpType=page ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "view",
    { staticClass: _vm._$s(0, "sc", "page"), attrs: { _i: 0 } },
    [
      _c("view", { staticClass: _vm._$s(1, "sc", "top"), attrs: { _i: 1 } }, [
        _c(
          "text",
          { staticClass: _vm._$s(2, "sc", "top-n"), attrs: { _i: 2 } },
          [
            _vm._v(
              _vm._$s(2, "t0-0", _vm._s(_vm.items.length)) +
                _vm._$s(2, "t0-1", _vm._s(_vm.usageText))
            ),
          ]
        ),
        _c("text", {
          staticClass: _vm._$s(3, "sc", "top-a"),
          attrs: { _i: 3 },
          on: { click: _vm.exportAll },
        }),
      ]),
      _vm._$s(4, "i", _vm.mode === "storage")
        ? _c("view", {
            staticClass: _vm._$s(4, "sc", "warn-bar"),
            attrs: { _i: 4 },
          })
        : _vm._e(),
      _vm._$s(5, "i", !_vm.items.length)
        ? _c(
            "view",
            { staticClass: _vm._$s(5, "sc", "empty"), attrs: { _i: 5 } },
            [
              _c("text", {
                staticClass: _vm._$s(6, "sc", "empty-t"),
                attrs: { _i: 6 },
              }),
              _c("text", {
                staticClass: _vm._$s(7, "sc", "empty-s"),
                attrs: { _i: 7 },
              }),
            ]
          )
        : _vm._e(),
      _vm._l(
        _vm._$s(8, "f", { forItems: _vm.items }),
        function (it, $10, $20, $30) {
          return _c(
            "view",
            {
              key: _vm._$s(8, "f", { forIndex: $20, key: it.name }),
              staticClass: _vm._$s("8-" + $30, "sc", "rec"),
              attrs: { _i: "8-" + $30 },
              on: {
                longpress: function ($event) {
                  return _vm.more(it)
                },
                click: function ($event) {
                  return _vm.open(it)
                },
              },
            },
            [
              _c(
                "view",
                {
                  staticClass: _vm._$s("9-" + $30, "sc", "rec-top"),
                  attrs: { _i: "9-" + $30 },
                },
                [
                  _c(
                    "text",
                    {
                      staticClass: _vm._$s("10-" + $30, "sc", "rec-name"),
                      attrs: { _i: "10-" + $30 },
                    },
                    [_vm._v(_vm._$s("10-" + $30, "t0-0", _vm._s(it.name)))]
                  ),
                  _c(
                    "text",
                    {
                      class: _vm._$s("11-" + $30, "c", [
                        "rec-energy",
                        it.state === "open" ? "rec-open" : "",
                      ]),
                      attrs: { _i: "11-" + $30 },
                    },
                    [
                      _vm._v(
                        _vm._$s("11-" + $30, "t0-0", _vm._s(_vm.energy(it.kwh)))
                      ),
                    ]
                  ),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s("12-" + $30, "sc", "rec-mid"),
                  attrs: { _i: "12-" + $30 },
                },
                [
                  _c(
                    "text",
                    {
                      staticClass: _vm._$s("13-" + $30, "sc", "rec-time"),
                      attrs: { _i: "13-" + $30 },
                    },
                    [
                      _vm._v(
                        _vm._$s(
                          "13-" + $30,
                          "t0-0",
                          _vm._s(_vm.date(it.start))
                        ) + _vm._$s("13-" + $30, "t0-1", _vm._s(_vm.dur(it)))
                      ),
                    ]
                  ),
                ]
              ),
              _c(
                "view",
                {
                  staticClass: _vm._$s("14-" + $30, "sc", "rec-bot"),
                  attrs: { _i: "14-" + $30 },
                },
                [
                  _c(
                    "text",
                    {
                      staticClass: _vm._$s("15-" + $30, "sc", "rec-tag"),
                      attrs: { _i: "15-" + $30 },
                    },
                    [_vm._v(_vm._$s("15-" + $30, "t0-0", _vm._s(it.n)))]
                  ),
                  _c(
                    "text",
                    {
                      staticClass: _vm._$s("16-" + $30, "sc", "rec-tag"),
                      attrs: { _i: "16-" + $30 },
                    },
                    [
                      _vm._v(
                        _vm._$s(
                          "16-" + $30,
                          "t0-0",
                          _vm._s(_vm.num(it.peak).toFixed(0))
                        )
                      ),
                    ]
                  ),
                  _c(
                    "text",
                    {
                      staticClass: _vm._$s("17-" + $30, "sc", "rec-tag"),
                      attrs: { _i: "17-" + $30 },
                    },
                    [
                      _vm._v(
                        _vm._$s(
                          "17-" + $30,
                          "t0-0",
                          _vm._s(_vm.num(it.avg).toFixed(0))
                        )
                      ),
                    ]
                  ),
                  _vm._$s("18-" + $30, "i", it.devKwh1 != null)
                    ? _c(
                        "text",
                        {
                          staticClass: _vm._$s("18-" + $30, "sc", "rec-tag"),
                          attrs: { _i: "18-" + $30 },
                        },
                        [
                          _vm._v(
                            _vm._$s(
                              "18-" + $30,
                              "t0-0",
                              _vm._s(_vm.num(it.devKwh1).toFixed(2))
                            )
                          ),
                        ]
                      )
                    : _vm._e(),
                ]
              ),
              _vm._$s("19-" + $30, "i", _vm.flags(it).length)
                ? _c(
                    "view",
                    {
                      staticClass: _vm._$s("19-" + $30, "sc", "rec-flags"),
                      attrs: { _i: "19-" + $30 },
                    },
                    _vm._l(
                      _vm._$s(20 + "-" + $30, "f", { forItems: _vm.flags(it) }),
                      function (f, i, $21, $31) {
                        return _c(
                          "text",
                          {
                            key: _vm._$s(20 + "-" + $30, "f", {
                              forIndex: $21,
                              key: i,
                            }),
                            staticClass: _vm._$s(
                              "20-" + $30 + "-" + $31,
                              "sc",
                              "flag"
                            ),
                            attrs: { _i: "20-" + $30 + "-" + $31 },
                          },
                          [
                            _vm._v(
                              _vm._$s(
                                "20-" + $30 + "-" + $31,
                                "t0-0",
                                _vm._s(f)
                              )
                            ),
                          ]
                        )
                      }
                    ),
                    0
                  )
                : _vm._e(),
            ]
          )
        }
      ),
      _vm._$s(21, "i", _vm.items.length)
        ? _c("view", {
            staticClass: _vm._$s(21, "sc", "tip"),
            attrs: { _i: 21 },
          })
        : _vm._e(),
    ],
    2
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 27 */
/*!************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?vue&type=script&lang=js&mpType=page ***!
  \************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./list.vue?vue&type=script&lang=js&mpType=page */ 28);\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQSt0QixDQUFnQixpc0JBQUcsRUFBQyIsImZpbGUiOiIyNy5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb2QgZnJvbSBcIi0hLi4vLi4vLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyL2luZGV4LmpzPz9yZWYtLTctMSEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvd2VicGFjay11bmktYXBwLWxvYWRlci91c2luZy1jb21wb25lbnRzLmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9pbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vbGlzdC52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmbXBUeXBlPXBhZ2VcIjsgZXhwb3J0IGRlZmF1bHQgbW9kOyBleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanMhLi4vLi4vLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3dlYnBhY2stcHJlcHJvY2Vzcy1sb2FkZXIvaW5kZXguanM/P3JlZi0tNy0xIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXVuaS1hcHAtbG9hZGVyL3VzaW5nLWNvbXBvbmVudHMuanMhLi4vLi4vLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3Z1ZS1sb2FkZXIvbGliL2luZGV4LmpzPz92dWUtbG9hZGVyLW9wdGlvbnMhLi9saXN0LnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///27\n");

/***/ }),
/* 28 */
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?vue&type=script&lang=js&mpType=page ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nvar _typeof = __webpack_require__(/*! @babel/runtime/helpers/typeof */ 4);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 12));\nvar _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 14));\nvar Recorder = _interopRequireWildcard(__webpack_require__(/*! ../../common/recorder.js */ 17));\nvar _fmt = __webpack_require__(/*! ../../common/fmt.js */ 22);\nfunction _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== \"function\") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }\nfunction _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || _typeof(obj) !== \"object\" && typeof obj !== \"function\") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== \"default\" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\nvar _default = {\n  data: function data() {\n    return {\n      items: [],\n      usageText: '',\n      mode: ''\n    };\n  },\n  onShow: function onShow() {\n    this.reload();\n  },\n  methods: {\n    reload: function reload() {\n      var _this = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {\n        var u;\n        return _regenerator.default.wrap(function _callee$(_context) {\n          while (1) {\n            switch (_context.prev = _context.next) {\n              case 0:\n                _context.prev = 0;\n                _context.next = 3;\n                return Recorder.init();\n              case 3:\n                _this.mode = Recorder.mode();\n                _context.next = 6;\n                return Recorder.list();\n              case 6:\n                _this.items = _context.sent;\n                _context.next = 9;\n                return Recorder.usage();\n              case 9:\n                u = _context.sent;\n                _this.usageText = _this.sizeText(u.bytes);\n                _context.next = 16;\n                break;\n              case 13:\n                _context.prev = 13;\n                _context.t0 = _context[\"catch\"](0);\n                uni.showToast({\n                  title: '读取记录失败：' + (_context.t0 && _context.t0.message ? _context.t0.message : _context.t0),\n                  icon: 'none'\n                });\n              case 16:\n              case \"end\":\n                return _context.stop();\n            }\n          }\n        }, _callee, null, [[0, 13]]);\n      }))();\n    },\n    sizeText: function sizeText(b) {\n      if (!b) return '0 KB';\n      if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';\n      return (b / 1048576).toFixed(2) + ' MB';\n    },\n    energy: function energy(kwh) {\n      return (0, _fmt.energyText)(kwh);\n    },\n    num: function num(v) {\n      var x = Number(v);\n      return isFinite(x) ? x : 0;\n    },\n    date: function date(ts) {\n      return (0, _fmt.dateTime)(ts);\n    },\n    dur: function dur(it) {\n      return (0, _fmt.durText)(((it.end || it.start) - it.start) / 1000);\n    },\n    /**\n     * 记录体检：不用打开文件就能看出这份记录值不值得信。\n     * 只看索引里的快字段，点进去才有完整明细。\n     */\n    flags: function flags(it) {\n      var out = [];\n      if (it.legacy) out.push('旧版转换');\n      if (it.state === 'open') out.push('未结束');\n      if (it.n < 10) out.push('点太少');\n      var hours = ((it.end || it.start) - it.start) / 3600000;\n      if (it.n >= 20 && hours > 0.1) {\n        var perMin = it.n / (hours * 60);\n        var expect = 60 / (it.interval || 1);\n        if (perMin < expect * 0.5) out.push('采样稀疏');\n      }\n      if (it.devKwh0 != null && it.devKwh1 != null) {\n        var delta = it.devKwh1 - it.devKwh0;\n        if (delta < -0.05) out.push('表读数回退');else if (delta > 0.05) {\n          var diff = Math.abs(it.kwh - delta) / delta;\n          if (diff > 0.15) out.push('积分偏差 ' + (diff * 100).toFixed(0) + '%');\n        }\n      }\n      return out;\n    },\n    open: function open(it) {\n      uni.navigateTo({\n        url: '/pages/records/detail?id=' + encodeURIComponent(it.name)\n      });\n    },\n    more: function more(it) {\n      var _this2 = this;\n      uni.showActionSheet({\n        itemList: ['改名', '导出到下载目录', '删除'],\n        success: function success(res) {\n          if (res.tapIndex === 0) _this2.rename(it);else if (res.tapIndex === 1) _this2.exportOne(it);else _this2.remove(it);\n        }\n      });\n    },\n    rename: function rename(it) {\n      var _this3 = this;\n      uni.showModal({\n        title: '记录改名',\n        editable: true,\n        content: it.name,\n        placeholderText: '例如 电动车充电器',\n        confirmText: '改名',\n        success: function () {\n          var _success = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2(res) {\n            var name;\n            return _regenerator.default.wrap(function _callee2$(_context2) {\n              while (1) {\n                switch (_context2.prev = _context2.next) {\n                  case 0:\n                    if (res.confirm) {\n                      _context2.next = 2;\n                      break;\n                    }\n                    return _context2.abrupt(\"return\");\n                  case 2:\n                    name = String(res.content || '').trim();\n                    if (!(!name || name === it.name)) {\n                      _context2.next = 5;\n                      break;\n                    }\n                    return _context2.abrupt(\"return\");\n                  case 5:\n                    _context2.prev = 5;\n                    _context2.next = 8;\n                    return Recorder.renameRecord(it.name, name);\n                  case 8:\n                    uni.showToast({\n                      title: '已改名，数据没动',\n                      icon: 'none'\n                    });\n                    _this3.reload();\n                    _context2.next = 15;\n                    break;\n                  case 12:\n                    _context2.prev = 12;\n                    _context2.t0 = _context2[\"catch\"](5);\n                    uni.showToast({\n                      title: '改名失败：' + (_context2.t0 && _context2.t0.message ? _context2.t0.message : _context2.t0),\n                      icon: 'none'\n                    });\n                  case 15:\n                  case \"end\":\n                    return _context2.stop();\n                }\n              }\n            }, _callee2, null, [[5, 12]]);\n          }));\n          function success(_x) {\n            return _success.apply(this, arguments);\n          }\n          return success;\n        }()\n      });\n    },\n    remove: function remove(it) {\n      var _this4 = this;\n      uni.showModal({\n        title: '删除记录',\n        content: '「' + it.name + '」连同文件一起删掉，无法恢复。',\n        confirmColor: '#e0593a',\n        confirmText: '删除',\n        success: function () {\n          var _success2 = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee3(res) {\n            return _regenerator.default.wrap(function _callee3$(_context3) {\n              while (1) {\n                switch (_context3.prev = _context3.next) {\n                  case 0:\n                    if (res.confirm) {\n                      _context3.next = 2;\n                      break;\n                    }\n                    return _context3.abrupt(\"return\");\n                  case 2:\n                    _context3.prev = 2;\n                    _context3.next = 5;\n                    return Recorder.removeRecord(it.name);\n                  case 5:\n                    _this4.reload();\n                    _context3.next = 11;\n                    break;\n                  case 8:\n                    _context3.prev = 8;\n                    _context3.t0 = _context3[\"catch\"](2);\n                    uni.showToast({\n                      title: '删除失败：' + (_context3.t0 && _context3.t0.message ? _context3.t0.message : _context3.t0),\n                      icon: 'none'\n                    });\n                  case 11:\n                  case \"end\":\n                    return _context3.stop();\n                }\n              }\n            }, _callee3, null, [[2, 8]]);\n          }));\n          function success(_x2) {\n            return _success2.apply(this, arguments);\n          }\n          return success;\n        }()\n      });\n    },\n    exportOne: function exportOne(it) {\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee4() {\n        var path;\n        return _regenerator.default.wrap(function _callee4$(_context4) {\n          while (1) {\n            switch (_context4.prev = _context4.next) {\n              case 0:\n                _context4.prev = 0;\n                _context4.next = 3;\n                return Recorder.exportOne(it.name);\n              case 3:\n                path = _context4.sent;\n                uni.showModal({\n                  title: '已导出',\n                  content: path || '已复制到下载目录',\n                  showCancel: false\n                });\n                _context4.next = 10;\n                break;\n              case 7:\n                _context4.prev = 7;\n                _context4.t0 = _context4[\"catch\"](0);\n                uni.showModal({\n                  title: '导出没成功',\n                  content: String(_context4.t0 && _context4.t0.message ? _context4.t0.message : _context4.t0) + '\\n安卓 11 以后分区存储可能不让写下载目录。',\n                  showCancel: false\n                });\n              case 10:\n              case \"end\":\n                return _context4.stop();\n            }\n          }\n        }, _callee4, null, [[0, 7]]);\n      }))();\n    },\n    exportAll: function exportAll() {\n      var _this5 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee6() {\n        return _regenerator.default.wrap(function _callee6$(_context6) {\n          while (1) {\n            switch (_context6.prev = _context6.next) {\n              case 0:\n                if (_this5.items.length) {\n                  _context6.next = 2;\n                  break;\n                }\n                return _context6.abrupt(\"return\");\n              case 2:\n                uni.showModal({\n                  title: '导出全部',\n                  content: '把 ' + _this5.items.length + ' 个 CSV 复制到手机「下载/电瞳/」，数据线一插就能拷走。',\n                  confirmText: '开始',\n                  success: function () {\n                    var _success3 = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee5(res) {\n                      var r, msg;\n                      return _regenerator.default.wrap(function _callee5$(_context5) {\n                        while (1) {\n                          switch (_context5.prev = _context5.next) {\n                            case 0:\n                              if (res.confirm) {\n                                _context5.next = 2;\n                                break;\n                              }\n                              return _context5.abrupt(\"return\");\n                            case 2:\n                              uni.showLoading({\n                                title: '导出中'\n                              });\n                              _context5.prev = 3;\n                              _context5.next = 6;\n                              return Recorder.exportAll();\n                            case 6:\n                              r = _context5.sent;\n                              uni.hideLoading();\n                              msg = '成功 ' + r.ok + ' / ' + r.total;\n                              if (r.fail.length) msg += '，失败 ' + r.fail.length + '：' + r.fail[0].msg;\n                              if (r.dir) msg += '\\n' + r.dir;\n                              uni.showModal({\n                                title: '导出完成',\n                                content: msg,\n                                showCancel: false\n                              });\n                              _context5.next = 18;\n                              break;\n                            case 14:\n                              _context5.prev = 14;\n                              _context5.t0 = _context5[\"catch\"](3);\n                              uni.hideLoading();\n                              uni.showModal({\n                                title: '导出失败',\n                                content: String(_context5.t0 && _context5.t0.message ? _context5.t0.message : _context5.t0),\n                                showCancel: false\n                              });\n                            case 18:\n                            case \"end\":\n                              return _context5.stop();\n                          }\n                        }\n                      }, _callee5, null, [[3, 14]]);\n                    }));\n                    function success(_x3) {\n                      return _success3.apply(this, arguments);\n                    }\n                    return success;\n                  }()\n                });\n              case 3:\n              case \"end\":\n                return _context6.stop();\n            }\n          }\n        }, _callee6);\n      }))();\n    }\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vcGFnZXMvcmVjb3Jkcy9saXN0LnZ1ZSJdLCJuYW1lcyI6WyJkYXRhIiwiaXRlbXMiLCJ1c2FnZVRleHQiLCJtb2RlIiwib25TaG93IiwicmVsb2FkIiwibWV0aG9kcyIsIlJlY29yZGVyIiwiaW5pdCIsImxpc3QiLCJ1c2FnZSIsInUiLCJzaXplVGV4dCIsImJ5dGVzIiwidW5pIiwic2hvd1RvYXN0IiwidGl0bGUiLCJtZXNzYWdlIiwiaWNvbiIsImIiLCJ0b0ZpeGVkIiwiZW5lcmd5Iiwia3doIiwiZW5lcmd5VGV4dCIsIm51bSIsInYiLCJ4IiwiTnVtYmVyIiwiaXNGaW5pdGUiLCJkYXRlIiwidHMiLCJkYXRlVGltZSIsImR1ciIsIml0IiwiZHVyVGV4dCIsImVuZCIsInN0YXJ0IiwiZmxhZ3MiLCJvdXQiLCJsZWdhY3kiLCJwdXNoIiwic3RhdGUiLCJuIiwiaG91cnMiLCJwZXJNaW4iLCJleHBlY3QiLCJpbnRlcnZhbCIsImRldkt3aDAiLCJkZXZLd2gxIiwiZGVsdGEiLCJkaWZmIiwiTWF0aCIsImFicyIsIm9wZW4iLCJuYXZpZ2F0ZVRvIiwidXJsIiwiZW5jb2RlVVJJQ29tcG9uZW50IiwibmFtZSIsIm1vcmUiLCJzaG93QWN0aW9uU2hlZXQiLCJpdGVtTGlzdCIsInN1Y2Nlc3MiLCJyZXMiLCJ0YXBJbmRleCIsInJlbmFtZSIsImV4cG9ydE9uZSIsInJlbW92ZSIsInNob3dNb2RhbCIsImVkaXRhYmxlIiwiY29udGVudCIsInBsYWNlaG9sZGVyVGV4dCIsImNvbmZpcm1UZXh0IiwiY29uZmlybSIsIlN0cmluZyIsInRyaW0iLCJyZW5hbWVSZWNvcmQiLCJjb25maXJtQ29sb3IiLCJyZW1vdmVSZWNvcmQiLCJwYXRoIiwic2hvd0NhbmNlbCIsImV4cG9ydEFsbCIsImxlbmd0aCIsInNob3dMb2FkaW5nIiwiciIsImhpZGVMb2FkaW5nIiwibXNnIiwib2siLCJ0b3RhbCIsImZhaWwiLCJkaXIiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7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OUIzRSxHQUFHLENBQUNxRCxTQUFTLENBQUM7Z0NBQUVuRCxLQUFLLEVBQUUsTUFBTTtnQ0FBRXFELE9BQU8sRUFBRWdCLEdBQUc7Z0NBQUVOLFVBQVUsRUFBRTs4QkFBTSxDQUFDLENBQUM7OEJBQUE7OEJBQUE7NEJBQUE7OEJBQUE7OEJBQUE7OEJBRWpFakUsR0FBRyxDQUFDc0UsV0FBVyxFQUFFOzhCQUNqQnRFLEdBQUcsQ0FBQ3FELFNBQVMsQ0FBQztnQ0FBRW5ELEtBQUssRUFBRSxNQUFNO2dDQUFFcUQsT0FBTyxFQUFFSSxNQUFNLENBQUMsZ0JBQUssYUFBRXhELE9BQU8sR0FBRyxhQUFFQSxPQUFPLGVBQUksQ0FBQztnQ0FBRThELFVBQVUsRUFBRTs4QkFBTSxDQUFDLENBQUM7NEJBQUE7NEJBQUE7OEJBQUE7MEJBQUE7d0JBQUE7c0JBQUE7b0JBQUEsQ0FFckc7b0JBQUE7c0JBQUE7b0JBQUE7b0JBQUE7a0JBQUE7Z0JBQ0YsQ0FBQyxDQUFDO2NBQUE7Y0FBQTtnQkFBQTtZQUFBO1VBQUE7UUFBQTtNQUFBO0lBQ0g7RUFDRDtBQUNELENBQUM7QUFBQSIsImZpbGUiOiIyOC5qcyIsInNvdXJjZXNDb250ZW50IjpbIi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cblxuaW1wb3J0ICogYXMgUmVjb3JkZXIgZnJvbSAnLi4vLi4vY29tbW9uL3JlY29yZGVyLmpzJ1xuaW1wb3J0IHsgZGF0ZVRpbWUsIGR1clRleHQsIGVuZXJneVRleHQgfSBmcm9tICcuLi8uLi9jb21tb24vZm10LmpzJ1xuXG5leHBvcnQgZGVmYXVsdCB7XG5cdGRhdGEoKSB7XG5cdFx0cmV0dXJuIHtcblx0XHRcdGl0ZW1zOiBbXSxcblx0XHRcdHVzYWdlVGV4dDogJycsXG5cdFx0XHRtb2RlOiAnJ1xuXHRcdH1cblx0fSxcblxuXHRvblNob3coKSB7XG5cdFx0dGhpcy5yZWxvYWQoKVxuXHR9LFxuXG5cdG1ldGhvZHM6IHtcblx0XHRhc3luYyByZWxvYWQoKSB7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRhd2FpdCBSZWNvcmRlci5pbml0KClcblx0XHRcdFx0dGhpcy5tb2RlID0gUmVjb3JkZXIubW9kZSgpXG5cdFx0XHRcdHRoaXMuaXRlbXMgPSBhd2FpdCBSZWNvcmRlci5saXN0KClcblx0XHRcdFx0Y29uc3QgdSA9IGF3YWl0IFJlY29yZGVyLnVzYWdlKClcblx0XHRcdFx0dGhpcy51c2FnZVRleHQgPSB0aGlzLnNpemVUZXh0KHUuYnl0ZXMpXG5cdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdHVuaS5zaG93VG9hc3QoeyB0aXRsZTogJ+ivu+WPluiusOW9leWksei0pe+8micgKyAoZSAmJiBlLm1lc3NhZ2UgPyBlLm1lc3NhZ2UgOiBlKSwgaWNvbjogJ25vbmUnIH0pXG5cdFx0XHR9XG5cdFx0fSxcblxuXHRcdHNpemVUZXh0KGIpIHtcblx0XHRcdGlmICghYikgcmV0dXJuICcwIEtCJ1xuXHRcdFx0aWYgKGIgPCAxMDI0ICogMTAyNCkgcmV0dXJuIChiIC8gMTAyNCkudG9GaXhlZCgxKSArICcgS0InXG5cdFx0XHRyZXR1cm4gKGIgLyAxMDQ4NTc2KS50b0ZpeGVkKDIpICsgJyBNQidcblx0XHR9LFxuXG5cdFx0ZW5lcmd5KGt3aCkge1xuXHRcdFx0cmV0dXJuIGVuZXJneVRleHQoa3doKVxuXHRcdH0sXG5cblx0XHRudW0odikge1xuXHRcdFx0Y29uc3QgeCA9IE51bWJlcih2KVxuXHRcdFx0cmV0dXJuIGlzRmluaXRlKHgpID8geCA6IDBcblx0XHR9LFxuXG5cdFx0ZGF0ZSh0cykge1xuXHRcdFx0cmV0dXJuIGRhdGVUaW1lKHRzKVxuXHRcdH0sXG5cblx0XHRkdXIoaXQpIHtcblx0XHRcdHJldHVybiBkdXJUZXh0KCgoaXQuZW5kIHx8IGl0LnN0YXJ0KSAtIGl0LnN0YXJ0KSAvIDEwMDApXG5cdFx0fSxcblxuXHRcdC8qKlxuXHRcdCAqIOiusOW9leS9k+ajgO+8muS4jeeUqOaJk+W8gOaWh+S7tuWwseiDveeci+WHuui/meS7veiusOW9leWAvOS4jeWAvOW+l+S/oeOAglxuXHRcdCAqIOWPqueci+e0ouW8lemHjOeahOW/q+Wtl+aute+8jOeCuei/m+WOu+aJjeacieWujOaVtOaYjue7huOAglxuXHRcdCAqL1xuXHRcdGZsYWdzKGl0KSB7XG5cdFx0XHRjb25zdCBvdXQgPSBbXVxuXHRcdFx0aWYgKGl0LmxlZ2FjeSkgb3V0LnB1c2goJ+aXp+eJiOi9rOaNoicpXG5cdFx0XHRpZiAoaXQuc3RhdGUgPT09ICdvcGVuJykgb3V0LnB1c2goJ+acque7k+adnycpXG5cdFx0XHRpZiAoaXQubiA8IDEwKSBvdXQucHVzaCgn54K55aSq5bCRJylcblx0XHRcdGNvbnN0IGhvdXJzID0gKChpdC5lbmQgfHwgaXQuc3RhcnQpIC0gaXQuc3RhcnQpIC8gMzYwMDAwMFxuXHRcdFx0aWYgKGl0Lm4gPj0gMjAgJiYgaG91cnMgPiAwLjEpIHtcblx0XHRcdFx0Y29uc3QgcGVyTWluID0gaXQubiAvIChob3VycyAqIDYwKVxuXHRcdFx0XHRjb25zdCBleHBlY3QgPSA2MCAvIChpdC5pbnRlcnZhbCB8fCAxKVxuXHRcdFx0XHRpZiAocGVyTWluIDwgZXhwZWN0ICogMC41KSBvdXQucHVzaCgn6YeH5qC356iA55aPJylcblx0XHRcdH1cblx0XHRcdGlmIChpdC5kZXZLd2gwICE9IG51bGwgJiYgaXQuZGV2S3doMSAhPSBudWxsKSB7XG5cdFx0XHRcdGNvbnN0IGRlbHRhID0gaXQuZGV2S3doMSAtIGl0LmRldkt3aDBcblx0XHRcdFx0aWYgKGRlbHRhIDwgLTAuMDUpIG91dC5wdXNoKCfooajor7vmlbDlm57pgIAnKVxuXHRcdFx0XHRlbHNlIGlmIChkZWx0YSA+IDAuMDUpIHtcblx0XHRcdFx0XHRjb25zdCBkaWZmID0gTWF0aC5hYnMoaXQua3doIC0gZGVsdGEpIC8gZGVsdGFcblx0XHRcdFx0XHRpZiAoZGlmZiA+IDAuMTUpIG91dC5wdXNoKCfnp6/liIblgY/lt64gJyArIChkaWZmICogMTAwKS50b0ZpeGVkKDApICsgJyUnKVxuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gb3V0XG5cdFx0fSxcblxuXHRcdG9wZW4oaXQpIHtcblx0XHRcdHVuaS5uYXZpZ2F0ZVRvKHsgdXJsOiAnL3BhZ2VzL3JlY29yZHMvZGV0YWlsP2lkPScgKyBlbmNvZGVVUklDb21wb25lbnQoaXQubmFtZSkgfSlcblx0XHR9LFxuXG5cdFx0bW9yZShpdCkge1xuXHRcdFx0dW5pLnNob3dBY3Rpb25TaGVldCh7XG5cdFx0XHRcdGl0ZW1MaXN0OiBbJ+aUueWQjScsICflr7zlh7rliLDkuIvovb3nm67lvZUnLCAn5Yig6ZmkJ10sXG5cdFx0XHRcdHN1Y2Nlc3M6IChyZXMpID0+IHtcblx0XHRcdFx0XHRpZiAocmVzLnRhcEluZGV4ID09PSAwKSB0aGlzLnJlbmFtZShpdClcblx0XHRcdFx0XHRlbHNlIGlmIChyZXMudGFwSW5kZXggPT09IDEpIHRoaXMuZXhwb3J0T25lKGl0KVxuXHRcdFx0XHRcdGVsc2UgdGhpcy5yZW1vdmUoaXQpXG5cdFx0XHRcdH1cblx0XHRcdH0pXG5cdFx0fSxcblxuXHRcdHJlbmFtZShpdCkge1xuXHRcdFx0dW5pLnNob3dNb2RhbCh7XG5cdFx0XHRcdHRpdGxlOiAn6K6w5b2V5pS55ZCNJyxcblx0XHRcdFx0ZWRpdGFibGU6IHRydWUsXG5cdFx0XHRcdGNvbnRlbnQ6IGl0Lm5hbWUsXG5cdFx0XHRcdHBsYWNlaG9sZGVyVGV4dDogJ+S+i+WmgiDnlLXliqjovablhYXnlLXlmagnLFxuXHRcdFx0XHRjb25maXJtVGV4dDogJ+aUueWQjScsXG5cdFx0XHRcdHN1Y2Nlc3M6IGFzeW5jIChyZXMpID0+IHtcblx0XHRcdFx0XHRpZiAoIXJlcy5jb25maXJtKSByZXR1cm5cblx0XHRcdFx0XHRjb25zdCBuYW1lID0gU3RyaW5nKHJlcy5jb250ZW50IHx8ICcnKS50cmltKClcblx0XHRcdFx0XHRpZiAoIW5hbWUgfHwgbmFtZSA9PT0gaXQubmFtZSkgcmV0dXJuXG5cdFx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRcdGF3YWl0IFJlY29yZGVyLnJlbmFtZVJlY29yZChpdC5uYW1lLCBuYW1lKVxuXHRcdFx0XHRcdFx0dW5pLnNob3dUb2FzdCh7IHRpdGxlOiAn5bey5pS55ZCN77yM5pWw5o2u5rKh5YqoJywgaWNvbjogJ25vbmUnIH0pXG5cdFx0XHRcdFx0XHR0aGlzLnJlbG9hZCgpXG5cdFx0XHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHRcdFx0dW5pLnNob3dUb2FzdCh7IHRpdGxlOiAn5pS55ZCN5aSx6LSl77yaJyArIChlICYmIGUubWVzc2FnZSA/IGUubWVzc2FnZSA6IGUpLCBpY29uOiAnbm9uZScgfSlcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH0pXG5cdFx0fSxcblxuXHRcdHJlbW92ZShpdCkge1xuXHRcdFx0dW5pLnNob3dNb2RhbCh7XG5cdFx0XHRcdHRpdGxlOiAn5Yig6Zmk6K6w5b2VJyxcblx0XHRcdFx0Y29udGVudDogJ+OAjCcgKyBpdC5uYW1lICsgJ+OAjei/nuWQjOaWh+S7tuS4gOi1t+WIoOaOie+8jOaXoOazleaBouWkjeOAgicsXG5cdFx0XHRcdGNvbmZpcm1Db2xvcjogJyNlMDU5M2EnLFxuXHRcdFx0XHRjb25maXJtVGV4dDogJ+WIoOmZpCcsXG5cdFx0XHRcdHN1Y2Nlc3M6IGFzeW5jIChyZXMpID0+IHtcblx0XHRcdFx0XHRpZiAoIXJlcy5jb25maXJtKSByZXR1cm5cblx0XHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdFx0YXdhaXQgUmVjb3JkZXIucmVtb3ZlUmVjb3JkKGl0Lm5hbWUpXG5cdFx0XHRcdFx0XHR0aGlzLnJlbG9hZCgpXG5cdFx0XHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHRcdFx0dW5pLnNob3dUb2FzdCh7IHRpdGxlOiAn5Yig6Zmk5aSx6LSl77yaJyArIChlICYmIGUubWVzc2FnZSA/IGUubWVzc2FnZSA6IGUpLCBpY29uOiAnbm9uZScgfSlcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH0pXG5cdFx0fSxcblxuXHRcdGFzeW5jIGV4cG9ydE9uZShpdCkge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0Y29uc3QgcGF0aCA9IGF3YWl0IFJlY29yZGVyLmV4cG9ydE9uZShpdC5uYW1lKVxuXHRcdFx0XHR1bmkuc2hvd01vZGFsKHsgdGl0bGU6ICflt7Llr7zlh7onLCBjb250ZW50OiBwYXRoIHx8ICflt7LlpI3liLbliLDkuIvovb3nm67lvZUnLCBzaG93Q2FuY2VsOiBmYWxzZSB9KVxuXHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHR1bmkuc2hvd01vZGFsKHtcblx0XHRcdFx0XHR0aXRsZTogJ+WvvOWHuuayoeaIkOWKnycsXG5cdFx0XHRcdFx0Y29udGVudDogU3RyaW5nKGUgJiYgZS5tZXNzYWdlID8gZS5tZXNzYWdlIDogZSkgKyAnXFxu5a6J5Y2TIDExIOS7peWQjuWIhuWMuuWtmOWCqOWPr+iDveS4jeiuqeWGmeS4i+i9veebruW9leOAgicsXG5cdFx0XHRcdFx0c2hvd0NhbmNlbDogZmFsc2Vcblx0XHRcdFx0fSlcblx0XHRcdH1cblx0XHR9LFxuXG5cdFx0YXN5bmMgZXhwb3J0QWxsKCkge1xuXHRcdFx0aWYgKCF0aGlzLml0ZW1zLmxlbmd0aCkgcmV0dXJuXG5cdFx0XHR1bmkuc2hvd01vZGFsKHtcblx0XHRcdFx0dGl0bGU6ICflr7zlh7rlhajpg6gnLFxuXHRcdFx0XHRjb250ZW50OiAn5oqKICcgKyB0aGlzLml0ZW1zLmxlbmd0aCArICcg5LiqIENTViDlpI3liLbliLDmiYvmnLrjgIzkuIvovb0v55S1556zL+OAje+8jOaVsOaNrue6v+S4gOaPkuWwseiDveaLt+i1sOOAgicsXG5cdFx0XHRcdGNvbmZpcm1UZXh0OiAn5byA5aeLJyxcblx0XHRcdFx0c3VjY2VzczogYXN5bmMgKHJlcykgPT4ge1xuXHRcdFx0XHRcdGlmICghcmVzLmNvbmZpcm0pIHJldHVyblxuXHRcdFx0XHRcdHVuaS5zaG93TG9hZGluZyh7IHRpdGxlOiAn5a+85Ye65LitJyB9KVxuXHRcdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0XHRjb25zdCByID0gYXdhaXQgUmVjb3JkZXIuZXhwb3J0QWxsKClcblx0XHRcdFx0XHRcdHVuaS5oaWRlTG9hZGluZygpXG5cdFx0XHRcdFx0XHRsZXQgbXNnID0gJ+aIkOWKnyAnICsgci5vayArICcgLyAnICsgci50b3RhbFxuXHRcdFx0XHRcdFx0aWYgKHIuZmFpbC5sZW5ndGgpIG1zZyArPSAn77yM5aSx6LSlICcgKyByLmZhaWwubGVuZ3RoICsgJ++8micgKyByLmZhaWxbMF0ubXNnXG5cdFx0XHRcdFx0XHRpZiAoci5kaXIpIG1zZyArPSAnXFxuJyArIHIuZGlyXG5cdFx0XHRcdFx0XHR1bmkuc2hvd01vZGFsKHsgdGl0bGU6ICflr7zlh7rlrozmiJAnLCBjb250ZW50OiBtc2csIHNob3dDYW5jZWw6IGZhbHNlIH0pXG5cdFx0XHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHRcdFx0dW5pLmhpZGVMb2FkaW5nKClcblx0XHRcdFx0XHRcdHVuaS5zaG93TW9kYWwoeyB0aXRsZTogJ+WvvOWHuuWksei0pScsIGNvbnRlbnQ6IFN0cmluZyhlICYmIGUubWVzc2FnZSA/IGUubWVzc2FnZSA6IGUpLCBzaG93Q2FuY2VsOiBmYWxzZSB9KVxuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0fSlcblx0XHR9XG5cdH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///28\n");

/***/ }),
/* 29 */
/*!**************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?mpType=page ***!
  \**************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./detail.vue?vue&type=template&id=6cd37147&mpType=page */ 30);\n/* harmony import */ var _detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./detail.vue?vue&type=script&lang=js&mpType=page */ 32);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 23);\n\nvar renderjs\n\n\n\n\n/* normalize component */\n\nvar component = Object(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  null,\n  null,\n  false,\n  _detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ncomponent.options.__file = \"pages/records/detail.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBOEg7QUFDOUg7QUFDcUU7QUFDTDs7O0FBR2hFO0FBQ2dOO0FBQ2hOLGdCQUFnQiw0TUFBVTtBQUMxQixFQUFFLHVGQUFNO0FBQ1IsRUFBRSw0RkFBTTtBQUNSLEVBQUUscUdBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsZ0dBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ2UsZ0YiLCJmaWxlIjoiMjkuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyByZW5kZXIsIHN0YXRpY1JlbmRlckZucywgcmVjeWNsYWJsZVJlbmRlciwgY29tcG9uZW50cyB9IGZyb20gXCIuL2RldGFpbC52dWU/dnVlJnR5cGU9dGVtcGxhdGUmaWQ9NmNkMzcxNDcmbXBUeXBlPXBhZ2VcIlxudmFyIHJlbmRlcmpzXG5pbXBvcnQgc2NyaXB0IGZyb20gXCIuL2RldGFpbC52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmbXBUeXBlPXBhZ2VcIlxuZXhwb3J0ICogZnJvbSBcIi4vZGV0YWlsLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiXG5cblxuLyogbm9ybWFsaXplIGNvbXBvbmVudCAqL1xuaW1wb3J0IG5vcm1hbGl6ZXIgZnJvbSBcIiEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvdnVlLWxvYWRlci9saWIvcnVudGltZS9jb21wb25lbnROb3JtYWxpemVyLmpzXCJcbnZhciBjb21wb25lbnQgPSBub3JtYWxpemVyKFxuICBzY3JpcHQsXG4gIHJlbmRlcixcbiAgc3RhdGljUmVuZGVyRm5zLFxuICBmYWxzZSxcbiAgbnVsbCxcbiAgbnVsbCxcbiAgbnVsbCxcbiAgZmFsc2UsXG4gIGNvbXBvbmVudHMsXG4gIHJlbmRlcmpzXG4pXG5cbmNvbXBvbmVudC5vcHRpb25zLl9fZmlsZSA9IFwicGFnZXMvcmVjb3Jkcy9kZXRhaWwudnVlXCJcbmV4cG9ydCBkZWZhdWx0IGNvbXBvbmVudC5leHBvcnRzIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///29\n");

/***/ }),
/* 30 */
/*!********************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?vue&type=template&id=6cd37147&mpType=page ***!
  \********************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./detail.vue?vue&type=template&id=6cd37147&mpType=page */ 31);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 31 */
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?vue&type=template&id=6cd37147&mpType=page ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _vm._$s(0, "i", _vm.rec)
    ? _c("view", { staticClass: _vm._$s(0, "sc", "page"), attrs: { _i: 0 } }, [
        _c(
          "view",
          { staticClass: _vm._$s(1, "sc", "head"), attrs: { _i: 1 } },
          [
            _c(
              "text",
              { staticClass: _vm._$s(2, "sc", "h-name"), attrs: { _i: 2 } },
              [_vm._v(_vm._$s(2, "t0-0", _vm._s(_vm.rec.name)))]
            ),
            _c(
              "text",
              { staticClass: _vm._$s(3, "sc", "h-time"), attrs: { _i: 3 } },
              [
                _vm._v(
                  _vm._$s(3, "t0-0", _vm._s(_vm.date(_vm.st.stats.start))) +
                    _vm._$s(3, "t0-1", _vm._s(_vm.hhmm(_vm.st.stats.end))) +
                    _vm._$s(3, "t0-2", _vm._s(_vm.rec.sizeText))
                ),
              ]
            ),
          ]
        ),
        _vm._$s(4, "i", _vm.rec.isOpen)
          ? _c("view", {
              staticClass: _vm._$s(4, "sc", "warn-bar"),
              attrs: { _i: 4 },
            })
          : _vm._e(),
        _c("view", { staticClass: _vm._$s(5, "sc", "sum"), attrs: { _i: 5 } }, [
          _c(
            "view",
            {
              staticClass: _vm._$s(6, "sc", "s-item s-main"),
              attrs: { _i: 6 },
            },
            [
              _c(
                "view",
                { staticClass: _vm._$s(7, "sc", "s-line"), attrs: { _i: 7 } },
                [
                  _c(
                    "text",
                    { staticClass: _vm._$s(8, "sc", "s-v"), attrs: { _i: 8 } },
                    [_vm._v(_vm._$s(8, "t0-0", _vm._s(_vm.totalE.v)))]
                  ),
                  _c(
                    "text",
                    { staticClass: _vm._$s(9, "sc", "s-u"), attrs: { _i: 9 } },
                    [_vm._v(_vm._$s(9, "t0-0", _vm._s(_vm.totalE.u)))]
                  ),
                ]
              ),
              _c("text", {
                staticClass: _vm._$s(10, "sc", "s-l"),
                attrs: { _i: 10 },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(11, "sc", "s-item"), attrs: { _i: 11 } },
            [
              _c(
                "text",
                { staticClass: _vm._$s(12, "sc", "s-v-s"), attrs: { _i: 12 } },
                [_vm._v(_vm._$s(12, "t0-0", _vm._s(_vm.durText)))]
              ),
              _c("text", {
                staticClass: _vm._$s(13, "sc", "s-l"),
                attrs: { _i: 13 },
              }),
            ]
          ),
        ]),
        _c(
          "view",
          { staticClass: _vm._$s(14, "sc", "card"), attrs: { _i: 14 } },
          [
            _c(
              "view",
              { staticClass: _vm._$s(15, "sc", "card-hd"), attrs: { _i: 15 } },
              [
                _c("text", {
                  staticClass: _vm._$s(16, "sc", "card-title"),
                  attrs: { _i: 16 },
                }),
                _c(
                  "text",
                  {
                    staticClass: _vm._$s(17, "sc", "card-note"),
                    attrs: { _i: 17 },
                  },
                  [
                    _vm._v(
                      _vm._$s(
                        17,
                        "t0-0",
                        _vm._s(_vm.num(_vm.st.stats.peak).toFixed(0))
                      )
                    ),
                  ]
                ),
              ]
            ),
            _c("canvas", {
              staticClass: _vm._$s(18, "sc", "cv"),
              style: _vm._$s(18, "s", {
                width: _vm.chartW + "px",
                height: _vm.chartH + "px",
              }),
              attrs: { id: "cp", _i: 18 },
            }),
          ]
        ),
        _c(
          "view",
          { staticClass: _vm._$s(19, "sc", "card"), attrs: { _i: 19 } },
          [
            _c(
              "view",
              { staticClass: _vm._$s(20, "sc", "card-hd"), attrs: { _i: 20 } },
              [
                _c("text", {
                  staticClass: _vm._$s(21, "sc", "card-title"),
                  attrs: { _i: 21 },
                }),
                _c(
                  "text",
                  {
                    staticClass: _vm._$s(22, "sc", "card-note"),
                    attrs: { _i: 22 },
                  },
                  [
                    _vm._v(
                      _vm._$s(22, "t0-0", _vm._s(_vm.totalE.v)) +
                        _vm._$s(22, "t0-1", _vm._s(_vm.totalE.u))
                    ),
                  ]
                ),
              ]
            ),
            _c("canvas", {
              staticClass: _vm._$s(23, "sc", "cv"),
              style: _vm._$s(23, "s", {
                width: _vm.chartW + "px",
                height: _vm.chartH + "px",
              }),
              attrs: { id: "ce", _i: 23 },
            }),
          ]
        ),
        _c(
          "view",
          { staticClass: _vm._$s(24, "sc", "card"), attrs: { _i: 24 } },
          [
            _c(
              "view",
              { staticClass: _vm._$s(25, "sc", "card-hd"), attrs: { _i: 25 } },
              [
                _c("text", {
                  staticClass: _vm._$s(26, "sc", "card-title"),
                  attrs: { _i: 26 },
                }),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(27, "sc", "kv"), attrs: { _i: 27 } },
              [
                _c("text", {
                  staticClass: _vm._$s(28, "sc", "k"),
                  attrs: { _i: 28 },
                }),
                _c(
                  "text",
                  { staticClass: _vm._$s(29, "sc", "v"), attrs: { _i: 29 } },
                  [
                    _vm._v(
                      _vm._$s(29, "t0-0", _vm._s(_vm.rec.stats.kwh.toFixed(3)))
                    ),
                  ]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(30, "sc", "kv"), attrs: { _i: 30 } },
              [
                _c("text", {
                  staticClass: _vm._$s(31, "sc", "k"),
                  attrs: { _i: 31 },
                }),
                _c(
                  "text",
                  { staticClass: _vm._$s(32, "sc", "v"), attrs: { _i: 32 } },
                  [_vm._v(_vm._$s(32, "t0-0", _vm._s(_vm.devDeltaText)))]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(33, "sc", "kv"), attrs: { _i: 33 } },
              [
                _c("text", {
                  staticClass: _vm._$s(34, "sc", "k"),
                  attrs: { _i: 34 },
                }),
                _c(
                  "text",
                  {
                    class: _vm._$s(35, "c", ["v", _vm.diffBad ? "bad" : ""]),
                    attrs: { _i: 35 },
                  },
                  [_vm._v(_vm._$s(35, "t0-0", _vm._s(_vm.devDiffText)))]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(36, "sc", "kv"), attrs: { _i: 36 } },
              [
                _c("text", {
                  staticClass: _vm._$s(37, "sc", "k"),
                  attrs: { _i: 37 },
                }),
                _c(
                  "text",
                  { staticClass: _vm._$s(38, "sc", "v"), attrs: { _i: 38 } },
                  [_vm._v(_vm._$s(38, "t0-0", _vm._s(_vm.moneyText)))]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(39, "sc", "kv"), attrs: { _i: 39 } },
              [
                _c("text", {
                  staticClass: _vm._$s(40, "sc", "k"),
                  attrs: { _i: 40 },
                }),
                _c(
                  "text",
                  { staticClass: _vm._$s(41, "sc", "v"), attrs: { _i: 41 } },
                  [_vm._v(_vm._$s(41, "t0-0", _vm._s(_vm.moneyRawText)))]
                ),
              ]
            ),
          ]
        ),
        _c(
          "view",
          { staticClass: _vm._$s(42, "sc", "card"), attrs: { _i: 42 } },
          [
            _c(
              "view",
              { staticClass: _vm._$s(43, "sc", "card-hd"), attrs: { _i: 43 } },
              [
                _c("text", {
                  staticClass: _vm._$s(44, "sc", "card-title"),
                  attrs: { _i: 44 },
                }),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(45, "sc", "kv"), attrs: { _i: 45 } },
              [
                _c("text", {
                  staticClass: _vm._$s(46, "sc", "k"),
                  attrs: { _i: 46 },
                }),
                _c(
                  "text",
                  { staticClass: _vm._$s(47, "sc", "v"), attrs: { _i: 47 } },
                  [
                    _vm._v(
                      _vm._$s(
                        47,
                        "t0-0",
                        _vm._s(_vm.num(_vm.st.stats.avg).toFixed(1))
                      ) +
                        _vm._$s(
                          47,
                          "t0-1",
                          _vm._s(_vm.num(_vm.st.stats.peak).toFixed(1))
                        )
                    ),
                  ]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(48, "sc", "kv"), attrs: { _i: 48 } },
              [
                _c("text", {
                  staticClass: _vm._$s(49, "sc", "k"),
                  attrs: { _i: 49 },
                }),
                _c(
                  "text",
                  { staticClass: _vm._$s(50, "sc", "v"), attrs: { _i: 50 } },
                  [
                    _vm._v(
                      _vm._$s(50, "t0-0", _vm._s(_vm.pfDevText)) +
                        _vm._$s(50, "t0-1", _vm._s(_vm.pfCalcText))
                    ),
                  ]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(51, "sc", "kv"), attrs: { _i: 51 } },
              [
                _c("text", {
                  staticClass: _vm._$s(52, "sc", "k"),
                  attrs: { _i: 52 },
                }),
                _c(
                  "text",
                  { staticClass: _vm._$s(53, "sc", "v"), attrs: { _i: 53 } },
                  [
                    _vm._v(
                      _vm._$s(53, "t0-0", _vm._s(_vm.rec.n)) +
                        _vm._$s(53, "t0-1", _vm._s(_vm.rec.header.interval))
                    ),
                  ]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(54, "sc", "kv"), attrs: { _i: 54 } },
              [
                _c("text", {
                  staticClass: _vm._$s(55, "sc", "k"),
                  attrs: { _i: 55 },
                }),
                _c(
                  "text",
                  { staticClass: _vm._$s(56, "sc", "v"), attrs: { _i: 56 } },
                  [_vm._v(_vm._$s(56, "t0-0", _vm._s(_vm.devMinText)))]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(57, "sc", "kv"), attrs: { _i: 57 } },
              [
                _c("text", {
                  staticClass: _vm._$s(58, "sc", "k"),
                  attrs: { _i: 58 },
                }),
                _c(
                  "text",
                  { staticClass: _vm._$s(59, "sc", "v"), attrs: { _i: 59 } },
                  [
                    _vm._v(
                      _vm._$s(59, "t0-0", _vm._s(_vm.st.stats.ok)) +
                        _vm._$s(59, "t0-1", _vm._s(_vm.st.stats.fail))
                    ),
                  ]
                ),
              ]
            ),
            _c(
              "view",
              { staticClass: _vm._$s(60, "sc", "kv"), attrs: { _i: 60 } },
              [
                _c("text", {
                  staticClass: _vm._$s(61, "sc", "k"),
                  attrs: { _i: 61 },
                }),
                _c(
                  "text",
                  {
                    class: _vm._$s(62, "c", [
                      "v",
                      _vm.st.stats.gaps > 0 ? "bad" : "",
                    ]),
                    attrs: { _i: 62 },
                  },
                  [_vm._v(_vm._$s(62, "t0-0", _vm._s(_vm.gapText)))]
                ),
              ]
            ),
            _vm._$s(63, "i", _vm.rec.bad)
              ? _c(
                  "view",
                  { staticClass: _vm._$s(63, "sc", "kv"), attrs: { _i: 63 } },
                  [
                    _c("text", {
                      staticClass: _vm._$s(64, "sc", "k"),
                      attrs: { _i: 64 },
                    }),
                    _c(
                      "text",
                      {
                        staticClass: _vm._$s(65, "sc", "v bad"),
                        attrs: { _i: 65 },
                      },
                      [_vm._v(_vm._$s(65, "t0-0", _vm._s(_vm.rec.bad)))]
                    ),
                  ]
                )
              : _vm._e(),
            _c(
              "view",
              { staticClass: _vm._$s(66, "sc", "kv"), attrs: { _i: 66 } },
              [
                _c("text", {
                  staticClass: _vm._$s(67, "sc", "k"),
                  attrs: { _i: 67 },
                }),
                _c(
                  "text",
                  { staticClass: _vm._$s(68, "sc", "v"), attrs: { _i: 68 } },
                  [_vm._v(_vm._$s(68, "t0-0", _vm._s(_vm.rec.header.interval)))]
                ),
              ]
            ),
          ]
        ),
        _vm._$s(69, "i", _vm.rec.events.length)
          ? _c(
              "view",
              { staticClass: _vm._$s(69, "sc", "card"), attrs: { _i: 69 } },
              [
                _c(
                  "view",
                  {
                    staticClass: _vm._$s(70, "sc", "card-hd"),
                    attrs: { _i: 70 },
                  },
                  [
                    _c("text", {
                      staticClass: _vm._$s(71, "sc", "card-title"),
                      attrs: { _i: 71 },
                    }),
                    _c(
                      "text",
                      {
                        staticClass: _vm._$s(72, "sc", "card-note"),
                        attrs: { _i: 72 },
                      },
                      [
                        _vm._v(
                          _vm._$s(72, "t0-0", _vm._s(_vm.rec.events.length))
                        ),
                      ]
                    ),
                  ]
                ),
                _vm._l(
                  _vm._$s(73, "f", { forItems: _vm.rec.events }),
                  function (e, i, $20, $30) {
                    return _c(
                      "view",
                      {
                        key: _vm._$s(73, "f", { forIndex: $20, key: i }),
                        staticClass: _vm._$s("73-" + $30, "sc", "ev"),
                        attrs: { _i: "73-" + $30 },
                      },
                      [
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s("74-" + $30, "sc", "ev-t"),
                            attrs: { _i: "74-" + $30 },
                          },
                          [
                            _vm._v(
                              _vm._$s(
                                "74-" + $30,
                                "t0-0",
                                _vm._s(_vm.hhmm(e.ts))
                              )
                            ),
                          ]
                        ),
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s("75-" + $30, "sc", "ev-k"),
                            attrs: { _i: "75-" + $30 },
                          },
                          [_vm._v(_vm._$s("75-" + $30, "t0-0", _vm._s(e.kind)))]
                        ),
                        _c(
                          "text",
                          {
                            staticClass: _vm._$s("76-" + $30, "sc", "ev-d"),
                            attrs: { _i: "76-" + $30 },
                          },
                          [
                            _vm._v(
                              _vm._$s("76-" + $30, "t0-0", _vm._s(e.detail))
                            ),
                          ]
                        ),
                      ]
                    )
                  }
                ),
              ],
              2
            )
          : _vm._e(),
        _c(
          "view",
          { staticClass: _vm._$s(77, "sc", "btn-row"), attrs: { _i: 77 } },
          [
            _c("view", {
              staticClass: _vm._$s(78, "sc", "btn btn-primary"),
              attrs: { _i: 78 },
              on: { click: _vm.exportIt },
            }),
            _c("view", {
              staticClass: _vm._$s(79, "sc", "btn"),
              attrs: { _i: 79 },
              on: { click: _vm.showPath },
            }),
          ]
        ),
        _c("view", {
          staticClass: _vm._$s(80, "sc", "hint"),
          attrs: { _i: 80 },
        }),
      ])
    : _vm._e()
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 32 */
/*!**************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?vue&type=script&lang=js&mpType=page ***!
  \**************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./detail.vue?vue&type=script&lang=js&mpType=page */ 33);\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQWl1QixDQUFnQixtc0JBQUcsRUFBQyIsImZpbGUiOiIzMi5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb2QgZnJvbSBcIi0hLi4vLi4vLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyL2luZGV4LmpzPz9yZWYtLTctMSEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvd2VicGFjay11bmktYXBwLWxvYWRlci91c2luZy1jb21wb25lbnRzLmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9pbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vZGV0YWlsLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiOyBleHBvcnQgZGVmYXVsdCBtb2Q7IGV4cG9ydCAqIGZyb20gXCItIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcyEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvd2VicGFjay1wcmVwcm9jZXNzLWxvYWRlci9pbmRleC5qcz8/cmVmLS03LTEhLi4vLi4vLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3dlYnBhY2stdW5pLWFwcC1sb2FkZXIvdXNpbmctY29tcG9uZW50cy5qcyEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvdnVlLWxvYWRlci9saWIvaW5kZXguanM/P3Z1ZS1sb2FkZXItb3B0aW9ucyEuL2RldGFpbC52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmbXBUeXBlPXBhZ2VcIiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///32\n");

/***/ }),
/* 33 */
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?vue&type=script&lang=js&mpType=page ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);\nvar _typeof = __webpack_require__(/*! @babel/runtime/helpers/typeof */ 4);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 12));\nvar _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 14));\nvar Recorder = _interopRequireWildcard(__webpack_require__(/*! ../../common/recorder.js */ 17));\nvar Files = _interopRequireWildcard(__webpack_require__(/*! ../../common/files.js */ 20));\nvar _fmt = __webpack_require__(/*! ../../common/fmt.js */ 22);\nfunction _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== \"function\") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }\nfunction _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || _typeof(obj) !== \"object\" && typeof obj !== \"function\") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== \"default\" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\nvar _default = {\n  data: function data() {\n    return {\n      rec: null,\n      st: {\n        stats: {}\n      },\n      totalE: {\n        v: '--',\n        u: 'Wh'\n      },\n      chartW: 300,\n      chartH: 190\n    };\n  },\n  computed: {\n    durText: function durText() {\n      var s = this.st.stats;\n      if (!s.start) return '--';\n      return (0, _fmt.durText)((s.end - s.start) / 1000);\n    },\n    devDeltaText: function devDeltaText() {\n      var s = this.st.stats;\n      if (s.devKwh0 == null || s.devKwh1 == null) return '无数据';\n      var d = s.devKwh1 - s.devKwh0;\n      if (Math.abs(d) < 0.005) return '无变化（低于 0.01 kWh 分辨率）';\n      return d.toFixed(2) + ' kWh';\n    },\n    devDiff: function devDiff() {\n      var s = this.st.stats;\n      if (s.devKwh0 == null || s.devKwh1 == null) return 0;\n      var d = s.devKwh1 - s.devKwh0;\n      if (Math.abs(d) < 0.01) return 0;\n      return (s.kwh - d) / d * 100;\n    },\n    devDiffText: function devDiffText() {\n      var s = this.st.stats;\n      if (s.devKwh0 == null || s.devKwh1 == null) return '没法比';\n      if (Math.abs(s.devKwh1 - s.devKwh0) < 0.01) return '表没跳格，没法比';\n      return (this.devDiff >= 0 ? '+' : '') + this.devDiff.toFixed(1) + '%';\n    },\n    diffBad: function diffBad() {\n      return Math.abs(this.devDiff) > 15;\n    },\n    moneyText: function moneyText() {\n      var p = this.price();\n      if (!p) return '单价未知';\n      return (this.st.stats.kwh * p).toFixed(2) + ' 元（' + p.toFixed(2) + ' 元/度）';\n    },\n    moneyRawText: function moneyRawText() {\n      var pts = this.rec.points || [];\n      for (var i = pts.length - 1; i >= 0; i--) {\n        if (pts[i].moneyRaw != null) return pts[i].moneyRaw.toFixed(2) + ' 元（8 位，2.55 元回卷）';\n      }\n      return '无';\n    },\n    pfDevText: function pfDevText() {\n      var v = this.st.stats.pfDev;\n      return v == null ? '--' : v.toFixed(2);\n    },\n    pfCalcText: function pfCalcText() {\n      var v = this.st.stats.pfCalc;\n      return v == null ? '--' : v.toFixed(2);\n    },\n    devMinText: function devMinText() {\n      var s = this.st.stats;\n      if (s.min0 == null || s.min1 == null) return '无数据';\n      return s.min1 - s.min0 + ' 分钟';\n    },\n    gapText: function gapText() {\n      var s = this.st.stats;\n      if (!s.gaps) return '无';\n      return s.gaps + ' 处，最长 ' + (s.maxGap / 1000).toFixed(0) + ' 秒';\n    }\n  },\n  onLoad: function onLoad(opt) {\n    var _this = this;\n    return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {\n      var info, name, rec, pts, acc, prev, e;\n      return _regenerator.default.wrap(function _callee$(_context) {\n        while (1) {\n          switch (_context.prev = _context.next) {\n            case 0:\n              info = uni.getSystemInfoSync();\n              _this.chartW = Math.max(240, info.windowWidth - 96);\n              _this.chartH = 190;\n              name = decodeURIComponent(opt.id || '');\n              if (name) {\n                _context.next = 6;\n                break;\n              }\n              return _context.abrupt(\"return\");\n            case 6:\n              // 第一段：先把头和统计拿到，页面立刻有内容\n              rec = null;\n              _context.prev = 7;\n              _context.next = 10;\n              return Recorder.overview(name, 1200);\n            case 10:\n              rec = _context.sent;\n              _context.next = 16;\n              break;\n            case 13:\n              _context.prev = 13;\n              _context.t0 = _context[\"catch\"](7);\n              rec = null;\n            case 16:\n              if (rec) {\n                _context.next = 19;\n                break;\n              }\n              uni.showToast({\n                title: '记录不存在或读不出来',\n                icon: 'none'\n              });\n              return _context.abrupt(\"return\");\n            case 19:\n              rec.sizeText = _this.sizeText(rec.size);\n              rec.isOpen = !!(rec.state && rec.state.state === 'open');\n              _this.rec = rec;\n              _this.st = {\n                stats: rec.stats\n              };\n              uni.setNavigationBarTitle({\n                title: rec.name\n              });\n\n              // 第二段：累计曲线按抽稀后的点算，只为画图，不作为统计口径\n              pts = rec.points || [];\n              acc = 0;\n              prev = null;\n              e = [];\n              pts.forEach(function (p) {\n                if (prev && p.ts > prev.ts) acc += (prev.power + p.power) / 2 * (p.ts - prev.ts) / 1000 / 3600;\n                prev = p;\n                e.push(acc);\n              });\n              _this.totalE = (0, _fmt.energyParts)(rec.stats.kwh);\n\n              // 第三段：等布局稳定再画，避免 canvas 拿到 0 宽\n              setTimeout(function () {\n                _this.drawSeries('cp', pts.map(function (p) {\n                  return p.power;\n                }), '#25e0b0', 'rgba(37,224,176,0.12)', 1, 'W');\n                _this.drawSeries('ce', e, '#4da3ff', 'rgba(77,163,255,0.12)', 1000, 'Wh');\n              }, 260);\n            case 31:\n            case \"end\":\n              return _context.stop();\n          }\n        }\n      }, _callee, null, [[7, 13]]);\n    }))();\n  },\n  methods: {\n    date: function date(ts) {\n      return ts ? (0, _fmt.dateTime)(ts) : '--';\n    },\n    hhmm: function hhmm(ts) {\n      return ts ? (0, _fmt.hhmmss)(ts) : '--';\n    },\n    num: function num(v) {\n      var x = Number(v);\n      return isFinite(x) ? x : 0;\n    },\n    sizeText: function sizeText(b) {\n      if (!b) return '0 KB';\n      if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';\n      return (b / 1048576).toFixed(2) + ' MB';\n    },\n    /** 单价从行里反推：money_calc 是按 devKwh×单价写的，取最后一条有效的 */price: function price() {\n      var pts = this.rec && this.rec.points || [];\n      for (var i = pts.length - 1; i >= 0; i--) {\n        var p = pts[i];\n        if (p.moneyCalc && p.devKwh > 0.01) return p.moneyCalc / p.devKwh;\n      }\n      return 0;\n    },\n    exportIt: function exportIt() {\n      var _this2 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2() {\n        var path;\n        return _regenerator.default.wrap(function _callee2$(_context2) {\n          while (1) {\n            switch (_context2.prev = _context2.next) {\n              case 0:\n                _context2.prev = 0;\n                _context2.next = 3;\n                return Recorder.exportOne(_this2.rec.name);\n              case 3:\n                path = _context2.sent;\n                uni.showModal({\n                  title: '已导出',\n                  content: path || '已复制到下载目录',\n                  showCancel: false\n                });\n                _context2.next = 10;\n                break;\n              case 7:\n                _context2.prev = 7;\n                _context2.t0 = _context2[\"catch\"](0);\n                uni.showModal({\n                  title: '导出没成功',\n                  content: String(_context2.t0 && _context2.t0.message ? _context2.t0.message : _context2.t0),\n                  showCancel: false\n                });\n              case 10:\n              case \"end\":\n                return _context2.stop();\n            }\n          }\n        }, _callee2, null, [[0, 7]]);\n      }))();\n    },\n    showPath: function showPath() {\n      var p = Files.localPath(this.rec.name + '.csv');\n      uni.showModal({\n        title: '文件位置',\n        content: p ? p : '记录在内置存储里（当前没有文件权限）',\n        showCancel: false\n      });\n    },\n    niceCeil: function niceCeil(v) {\n      if (v <= 0) return 1;\n      var exp = Math.floor(Math.log10(v));\n      var base = Math.pow(10, exp);\n      var n = v / base;\n      var m;\n      if (n <= 1) m = 1;else if (n <= 2) m = 2;else if (n <= 5) m = 5;else m = 10;\n      return m * base;\n    },\n    drawSeries: function drawSeries(id, values, color, fillColor, divisor, unit) {\n      var rec = this.rec;\n      if (!rec || !rec.points.length) return;\n      var pts = rec.points;\n      var w = this.chartW;\n      var h = this.chartH;\n      var padL = 42;\n      var padR = 12;\n      var padT = 14;\n      var padB = 22;\n      var cw = w - padL - padR;\n      var ch = h - padT - padB;\n      var ctx = uni.createCanvasContext(id, this);\n      ctx.setFillStyle('#0c1119');\n      ctx.fillRect(0, 0, w, h);\n      var n = values.length;\n      if (n < 2) return;\n      var t0 = pts[0].ts;\n      var t1 = pts[n - 1].ts;\n      var span = Math.max(1000, t1 - t0);\n      var X = function X(t) {\n        return padL + cw * (t - t0) / span;\n      };\n      var max = 0;\n      values.forEach(function (v) {\n        if (v > max) max = v;\n      });\n      max = this.niceCeil(max > 0 ? max * 1.15 : 1);\n      var factor = 1;\n      var unitTxt = unit;\n      if (unit === 'Wh' && max >= 1000) {\n        factor = 1000;\n        unitTxt = 'kWh';\n      }\n      for (var i = 0; i <= 4; i++) {\n        var y = padT + ch * i / 4;\n        ctx.beginPath();\n        ctx.setStrokeStyle(i === 4 ? '#243044' : '#161d29');\n        ctx.setLineWidth(1);\n        ctx.moveTo(padL, y);\n        ctx.lineTo(padL + cw, y);\n        ctx.stroke();\n        ctx.setFillStyle('#54637a');\n        ctx.setFontSize(9);\n        var lab = max * (1 - i / 4) / factor;\n        ctx.fillText(lab >= 100 ? lab.toFixed(0) : lab.toFixed(lab < 10 ? 2 : 1), 4, y + 3);\n      }\n      var idx = [];\n      if (n <= 500) {\n        for (var _i = 0; _i < n; _i++) {\n          idx.push(_i);\n        }\n      } else {\n        var step = (n - 1) / 499;\n        for (var _i2 = 0; _i2 < 500; _i2++) {\n          idx.push(Math.round(_i2 * step));\n        }\n      }\n      ctx.beginPath();\n      ctx.moveTo(X(pts[idx[0]].ts), padT + ch);\n      idx.forEach(function (i) {\n        ctx.lineTo(X(pts[i].ts), padT + ch * (1 - values[i] / max));\n      });\n      ctx.lineTo(X(pts[idx[idx.length - 1]].ts), padT + ch);\n      ctx.closePath();\n      ctx.setFillStyle(fillColor);\n      ctx.fill();\n      ctx.beginPath();\n      idx.forEach(function (i, k) {\n        var x = X(pts[i].ts);\n        var y = padT + ch * (1 - values[i] / max);\n        if (k === 0) ctx.moveTo(x, y);else ctx.lineTo(x, y);\n      });\n      ctx.setStrokeStyle(color);\n      ctx.setLineWidth(2);\n      ctx.stroke();\n      ctx.setFillStyle('#54637a');\n      ctx.setFontSize(9);\n      ctx.fillText((0, _fmt.hhmmss)(t0), padL, h - 6);\n      var mid = (0, _fmt.hhmmss)(t0 + span / 2);\n      ctx.fillText(mid, padL + cw / 2 - mid.length * 2.5, h - 6);\n      ctx.fillText(unitTxt, 6, padT - 4);\n      var endTxt = (0, _fmt.hhmmss)(t1);\n      ctx.fillText(endTxt, w - padR - endTxt.length * 5, h - 6);\n      ctx.draw();\n    }\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vcGFnZXMvcmVjb3Jkcy9kZXRhaWwudnVlIl0sIm5hbWVzIjpbImRhdGEiLCJyZWMiLCJzdCIsInN0YXRzIiwidG90YWxFIiwidiIsInUiLCJjaGFydFciLCJjaGFydEgiLCJjb21wdXRlZCIsImR1clRleHQiLCJzIiwic3RhcnQiLCJlbmQiLCJkZXZEZWx0YVRleHQiLCJkZXZLd2gwIiwiZGV2S3doMSIsImQiLCJNYXRoIiwiYWJzIiwidG9GaXhlZCIsImRldkRpZmYiLCJrd2giLCJkZXZEaWZmVGV4dCIsImRpZmZCYWQiLCJtb25leVRleHQiLCJwIiwicHJpY2UiLCJtb25leVJhd1RleHQiLCJwdHMiLCJwb2ludHMiLCJpIiwibGVuZ3RoIiwibW9uZXlSYXciLCJwZkRldlRleHQiLCJwZkRldiIsInBmQ2FsY1RleHQiLCJwZkNhbGMiLCJkZXZNaW5UZXh0IiwibWluMCIsIm1pbjEiLCJnYXBUZXh0IiwiZ2FwcyIsIm1heEdhcCIsIm9uTG9hZCIsIm9wdCIsImluZm8iLCJ1bmkiLCJnZXRTeXN0ZW1JbmZvU3luYyIsIm1heCIsIndpbmRvd1dpZHRoIiwibmFtZSIsImRlY29kZVVSSUNvbXBvbmVudCIsImlkIiwiUmVjb3JkZXIiLCJvdmVydmlldyIsInNob3dUb2FzdCIsInRpdGxlIiwiaWNvbiIsInNpemVUZXh0Iiwic2l6ZSIsImlzT3BlbiIsInN0YXRlIiwic2V0TmF2aWdhdGlvbkJhclRpdGxlIiwiYWNjIiwicHJldiIsImUiLCJmb3JFYWNoIiwidHMiLCJwb3dlciIsInB1c2giLCJlbmVyZ3lQYXJ0cyIsInNldFRpbWVvdXQiLCJkcmF3U2VyaWVzIiwibWFwIiwibWV0aG9kcyIsImRhdGUiLCJkYXRlVGltZSIsImhobW0iLCJoaG1tc3MiLCJudW0iLCJ4IiwiTnVtYmVyIiwiaXNGaW5pdGUiLCJiIiwibW9uZXlDYWxjIiwiZGV2S3doIiwiZXhwb3J0SXQiLCJleHBvcnRPbmUiLCJwYXRoIiwic2hvd01vZGFsIiwiY29udGVudCIsInNob3dDYW5jZWwiLCJTdHJpbmciLCJtZXNzYWdlIiwic2hvd1BhdGgiLCJGaWxlcyIsImxvY2FsUGF0aCIsIm5pY2VDZWlsIiwiZXhwIiwiZmxvb3IiLCJsb2cxMCIsImJhc2UiLCJwb3ciLCJuIiwibSIsInZhbHVlcyIsImNvbG9yIiwiZmlsbENvbG9yIiwiZGl2aXNvciIsInVuaXQiLCJ3IiwiaCIsInBhZEwiLCJwYWRSIiwicGFkVCIsInBhZEIiLCJjdyIsImNoIiwiY3R4IiwiY3JlYXRlQ2FudmFzQ29udGV4dCIsInNldEZpbGxTdHlsZSIsImZpbGxSZWN0IiwidDAiLCJ0MSIsInNwYW4iLCJYIiwidCIsImZhY3RvciIsInVuaXRUeHQiLCJ5IiwiYmVnaW5QYXRoIiwic2V0U3Ryb2tlU3R5bGUiLCJzZXRMaW5lV2lkdGgiLCJtb3ZlVG8iLCJsaW5lVG8iLCJzdHJva2UiLCJzZXRGb250U2l6ZSIsImxhYiIsImZpbGxUZXh0IiwiaWR4Iiwic3RlcCIsInJvdW5kIiwiY2xvc2VQYXRoIiwiZmlsbCIsImsiLCJtaWQiLCJlbmRUeHQiLCJkcmF3Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBbUZBO0FBQ0E7QUFDQTtBQUE0RTtBQUFBO0FBckY1RTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNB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Ly9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cbi8vXG4vL1xuLy9cblxuaW1wb3J0ICogYXMgUmVjb3JkZXIgZnJvbSAnLi4vLi4vY29tbW9uL3JlY29yZGVyLmpzJ1xuaW1wb3J0ICogYXMgRmlsZXMgZnJvbSAnLi4vLi4vY29tbW9uL2ZpbGVzLmpzJ1xuaW1wb3J0IHsgZGF0ZVRpbWUsIGhobW1zcywgZHVyVGV4dCwgZW5lcmd5UGFydHMgfSBmcm9tICcuLi8uLi9jb21tb24vZm10LmpzJ1xuXG5leHBvcnQgZGVmYXVsdCB7XG5cdGRhdGEoKSB7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHJlYzogbnVsbCxcblx0XHRcdHN0OiB7IHN0YXRzOiB7fSB9LFxuXHRcdFx0dG90YWxFOiB7IHY6ICctLScsIHU6ICdXaCcgfSxcblx0XHRcdGNoYXJ0VzogMzAwLFxuXHRcdFx0Y2hhcnRIOiAxOTBcblx0XHR9XG5cdH0sXG5cblx0Y29tcHV0ZWQ6IHtcblx0XHRkdXJUZXh0KCkge1xuXHRcdFx0Y29uc3QgcyA9IHRoaXMuc3Quc3RhdHNcblx0XHRcdGlmICghcy5zdGFydCkgcmV0dXJuICctLSdcblx0XHRcdHJldHVybiBkdXJUZXh0KChzLmVuZCAtIHMuc3RhcnQpIC8gMTAwMClcblx0XHR9LFxuXHRcdGRldkRlbHRhVGV4dCgpIHtcblx0XHRcdGNvbnN0IHMgPSB0aGlzLnN0LnN0YXRzXG5cdFx0XHRpZiAocy5kZXZLd2gwID09IG51bGwgfHwgcy5kZXZLd2gxID09IG51bGwpIHJldHVybiAn5peg5pWw5o2uJ1xuXHRcdFx0Y29uc3QgZCA9IHMuZGV2S3doMSAtIHMuZGV2S3doMFxuXHRcdFx0aWYgKE1hdGguYWJzKGQpIDwgMC4wMDUpIHJldHVybiAn5peg5Y+Y5YyW77yI5L2O5LqOIDAuMDEga1doIOWIhui+qOeOh++8iSdcblx0XHRcdHJldHVybiBkLnRvRml4ZWQoMikgKyAnIGtXaCdcblx0XHR9LFxuXHRcdGRldkRpZmYoKSB7XG5cdFx0XHRjb25zdCBzID0gdGhpcy5zdC5zdGF0c1xuXHRcdFx0aWYgKHMuZGV2S3doMCA9PSBudWxsIHx8IHMuZGV2S3doMSA9PSBudWxsKSByZXR1cm4gMFxuXHRcdFx0Y29uc3QgZCA9IHMuZGV2S3doMSAtIHMuZGV2S3doMFxuXHRcdFx0aWYgKE1hdGguYWJzKGQpIDwgMC4wMSkgcmV0dXJuIDBcblx0XHRcdHJldHVybiAocy5rd2ggLSBkKSAvIGQgKiAxMDBcblx0XHR9LFxuXHRcdGRldkRpZmZUZXh0KCkge1xuXHRcdFx0Y29uc3QgcyA9IHRoaXMuc3Quc3RhdHNcblx0XHRcdGlmIChzLmRldkt3aDAgPT0gbnVsbCB8fCBzLmRldkt3aDEgPT0gbnVsbCkgcmV0dXJuICfmsqHms5Xmr5QnXG5cdFx0XHRpZiAoTWF0aC5hYnMocy5kZXZLd2gxIC0gcy5kZXZLd2gwKSA8IDAuMDEpIHJldHVybiAn6KGo5rKh6Lez5qC877yM5rKh5rOV5q+UJ1xuXHRcdFx0cmV0dXJuICh0aGlzLmRldkRpZmYgPj0gMCA/ICcrJyA6ICcnKSArIHRoaXMuZGV2RGlmZi50b0ZpeGVkKDEpICsgJyUnXG5cdFx0fSxcblx0XHRkaWZmQmFkKCkge1xuXHRcdFx0cmV0dXJuIE1hdGguYWJzKHRoaXMuZGV2RGlmZikgPiAxNVxuXHRcdH0sXG5cdFx0bW9uZXlUZXh0KCkge1xuXHRcdFx0Y29uc3QgcCA9IHRoaXMucHJpY2UoKVxuXHRcdFx0aWYgKCFwKSByZXR1cm4gJ+WNleS7t+acquefpSdcblx0XHRcdHJldHVybiAodGhpcy5zdC5zdGF0cy5rd2ggKiBwKS50b0ZpeGVkKDIpICsgJyDlhYPvvIgnICsgcC50b0ZpeGVkKDIpICsgJyDlhYMv5bqm77yJJ1xuXHRcdH0sXG5cdFx0bW9uZXlSYXdUZXh0KCkge1xuXHRcdFx0Y29uc3QgcHRzID0gdGhpcy5yZWMucG9pbnRzIHx8IFtdXG5cdFx0XHRmb3IgKGxldCBpID0gcHRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG5cdFx0XHRcdGlmIChwdHNbaV0ubW9uZXlSYXcgIT0gbnVsbCkgcmV0dXJuIHB0c1tpXS5tb25leVJhdy50b0ZpeGVkKDIpICsgJyDlhYPvvIg4IOS9je+8jDIuNTUg5YWD5Zue5Y2377yJJ1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuICfml6AnXG5cdFx0fSxcblx0XHRwZkRldlRleHQoKSB7XG5cdFx0XHRjb25zdCB2ID0gdGhpcy5zdC5zdGF0cy5wZkRldlxuXHRcdFx0cmV0dXJuIHYgPT0gbnVsbCA/ICctLScgOiB2LnRvRml4ZWQoMilcblx0XHR9LFxuXHRcdHBmQ2FsY1RleHQoKSB7XG5cdFx0XHRjb25zdCB2ID0gdGhpcy5zdC5zdGF0cy5wZkNhbGNcblx0XHRcdHJldHVybiB2ID09IG51bGwgPyAnLS0nIDogdi50b0ZpeGVkKDIpXG5cdFx0fSxcblx0XHRkZXZNaW5UZXh0KCkge1xuXHRcdFx0Y29uc3QgcyA9IHRoaXMuc3Quc3RhdHNcblx0XHRcdGlmIChzLm1pbjAgPT0gbnVsbCB8fCBzLm1pbjEgPT0gbnVsbCkgcmV0dXJuICfml6DmlbDmja4nXG5cdFx0XHRyZXR1cm4gKHMubWluMSAtIHMubWluMCkgKyAnIOWIhumSnydcblx0XHR9LFxuXHRcdGdhcFRleHQoKSB7XG5cdFx0XHRjb25zdCBzID0gdGhpcy5zdC5zdGF0c1xuXHRcdFx0aWYgKCFzLmdhcHMpIHJldHVybiAn5pegJ1xuXHRcdFx0cmV0dXJuIHMuZ2FwcyArICcg5aSE77yM5pyA6ZW/ICcgKyAocy5tYXhHYXAgLyAxMDAwKS50b0ZpeGVkKDApICsgJyDnp5InXG5cdFx0fVxuXHR9LFxuXG5cdGFzeW5jIG9uTG9hZChvcHQpIHtcblx0XHRjb25zdCBpbmZvID0gdW5pLmdldFN5c3RlbUluZm9TeW5jKClcblx0XHR0aGlzLmNoYXJ0VyA9IE1hdGgubWF4KDI0MCwgaW5mby53aW5kb3dXaWR0aCAtIDk2KVxuXHRcdHRoaXMuY2hhcnRIID0gMTkwXG5cblx0XHRjb25zdCBuYW1lID0gZGVjb2RlVVJJQ29tcG9uZW50KG9wdC5pZCB8fCAnJylcblx0XHRpZiAoIW5hbWUpIHJldHVyblxuXG5cdFx0Ly8g56ys5LiA5q6177ya5YWI5oqK5aS05ZKM57uf6K6h5ou/5Yiw77yM6aG16Z2i56uL5Yi75pyJ5YaF5a65XG5cdFx0bGV0IHJlYyA9IG51bGxcblx0XHR0cnkge1xuXHRcdFx0cmVjID0gYXdhaXQgUmVjb3JkZXIub3ZlcnZpZXcobmFtZSwgMTIwMClcblx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRyZWMgPSBudWxsXG5cdFx0fVxuXHRcdGlmICghcmVjKSB7XG5cdFx0XHR1bmkuc2hvd1RvYXN0KHsgdGl0bGU6ICforrDlvZXkuI3lrZjlnKjmiJbor7vkuI3lh7rmnaUnLCBpY29uOiAnbm9uZScgfSlcblx0XHRcdHJldHVyblxuXHRcdH1cblx0XHRyZWMuc2l6ZVRleHQgPSB0aGlzLnNpemVUZXh0KHJlYy5zaXplKVxuXHRcdHJlYy5pc09wZW4gPSAhIShyZWMuc3RhdGUgJiYgcmVjLnN0YXRlLnN0YXRlID09PSAnb3BlbicpXG5cdFx0dGhpcy5yZWMgPSByZWNcblx0XHR0aGlzLnN0ID0geyBzdGF0czogcmVjLnN0YXRzIH1cblx0XHR1bmkuc2V0TmF2aWdhdGlvbkJhclRpdGxlKHsgdGl0bGU6IHJlYy5uYW1lIH0pXG5cblx0XHQvLyDnrKzkuozmrrXvvJrntK/orqHmm7Lnur/mjInmir3nqIDlkI7nmoTngrnnrpfvvIzlj6rkuLrnlLvlm77vvIzkuI3kvZzkuLrnu5/orqHlj6PlvoRcblx0XHRjb25zdCBwdHMgPSByZWMucG9pbnRzIHx8IFtdXG5cdFx0bGV0IGFjYyA9IDBcblx0XHRsZXQgcHJldiA9IG51bGxcblx0XHRjb25zdCBlID0gW11cblx0XHRwdHMuZm9yRWFjaCgocCkgPT4ge1xuXHRcdFx0aWYgKHByZXYgJiYgcC50cyA+IHByZXYudHMpIGFjYyArPSAocHJldi5wb3dlciArIHAucG93ZXIpIC8gMiAqIChwLnRzIC0gcHJldi50cykgLyAxMDAwIC8gMzYwMFxuXHRcdFx0cHJldiA9IHBcblx0XHRcdGUucHVzaChhY2MpXG5cdFx0fSlcblx0XHR0aGlzLnRvdGFsRSA9IGVuZXJneVBhcnRzKHJlYy5zdGF0cy5rd2gpXG5cblx0XHQvLyDnrKzkuInmrrXvvJrnrYnluIPlsYDnqLPlrprlho3nlLvvvIzpgb/lhY0gY2FudmFzIOaLv+WIsCAwIOWuvVxuXHRcdHNldFRpbWVvdXQoKCkgPT4ge1xuXHRcdFx0dGhpcy5kcmF3U2VyaWVzKCdjcCcsIHB0cy5tYXAoKHApID0+IHAucG93ZXIpLCAnIzI1ZTBiMCcsICdyZ2JhKDM3LDIyNCwxNzYsMC4xMiknLCAxLCAnVycpXG5cdFx0XHR0aGlzLmRyYXdTZXJpZXMoJ2NlJywgZSwgJyM0ZGEzZmYnLCAncmdiYSg3NywxNjMsMjU1LDAuMTIpJywgMTAwMCwgJ1doJylcblx0XHR9LCAyNjApXG5cdH0sXG5cblx0bWV0aG9kczoge1xuXHRcdGRhdGUodHMpIHtcblx0XHRcdHJldHVybiB0cyA/IGRhdGVUaW1lKHRzKSA6ICctLSdcblx0XHR9LFxuXHRcdGhobW0odHMpIHtcblx0XHRcdHJldHVybiB0cyA/IGhobW1zcyh0cykgOiAnLS0nXG5cdFx0fSxcblx0XHRudW0odikge1xuXHRcdFx0Y29uc3QgeCA9IE51bWJlcih2KVxuXHRcdFx0cmV0dXJuIGlzRmluaXRlKHgpID8geCA6IDBcblx0XHR9LFxuXHRcdHNpemVUZXh0KGIpIHtcblx0XHRcdGlmICghYikgcmV0dXJuICcwIEtCJ1xuXHRcdFx0aWYgKGIgPCAxMDI0ICogMTAyNCkgcmV0dXJuIChiIC8gMTAyNCkudG9GaXhlZCgxKSArICcgS0InXG5cdFx0XHRyZXR1cm4gKGIgLyAxMDQ4NTc2KS50b0ZpeGVkKDIpICsgJyBNQidcblx0XHR9LFxuXHRcdC8qKiDljZXku7fku47ooYzph4zlj43mjqjvvJptb25leV9jYWxjIOaYr+aMiSBkZXZLd2jDl+WNleS7t+WGmeeahO+8jOWPluacgOWQjuS4gOadoeacieaViOeahCAqL1xuXHRcdHByaWNlKCkge1xuXHRcdFx0Y29uc3QgcHRzID0gKHRoaXMucmVjICYmIHRoaXMucmVjLnBvaW50cykgfHwgW11cblx0XHRcdGZvciAobGV0IGkgPSBwdHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcblx0XHRcdFx0Y29uc3QgcCA9IHB0c1tpXVxuXHRcdFx0XHRpZiAocC5tb25leUNhbGMgJiYgcC5kZXZLd2ggPiAwLjAxKSByZXR1cm4gcC5tb25leUNhbGMgLyBwLmRldkt3aFxuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIDBcblx0XHR9LFxuXG5cdFx0YXN5bmMgZXhwb3J0SXQoKSB7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRjb25zdCBwYXRoID0gYXdhaXQgUmVjb3JkZXIuZXhwb3J0T25lKHRoaXMucmVjLm5hbWUpXG5cdFx0XHRcdHVuaS5zaG93TW9kYWwoeyB0aXRsZTogJ+W3suWvvOWHuicsIGNvbnRlbnQ6IHBhdGggfHwgJ+W3suWkjeWItuWIsOS4i+i9veebruW9lScsIHNob3dDYW5jZWw6IGZhbHNlIH0pXG5cdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdHVuaS5zaG93TW9kYWwoeyB0aXRsZTogJ+WvvOWHuuayoeaIkOWKnycsIGNvbnRlbnQ6IFN0cmluZyhlICYmIGUubWVzc2FnZSA/IGUubWVzc2FnZSA6IGUpLCBzaG93Q2FuY2VsOiBmYWxzZSB9KVxuXHRcdFx0fVxuXHRcdH0sXG5cblx0XHRzaG93UGF0aCgpIHtcblx0XHRcdGNvbnN0IHAgPSBGaWxlcy5sb2NhbFBhdGgodGhpcy5yZWMubmFtZSArICcuY3N2Jylcblx0XHRcdHVuaS5zaG93TW9kYWwoe1xuXHRcdFx0XHR0aXRsZTogJ+aWh+S7tuS9jee9ricsXG5cdFx0XHRcdGNvbnRlbnQ6IHAgPyBwIDogJ+iusOW9leWcqOWGhee9ruWtmOWCqOmHjO+8iOW9k+WJjeayoeacieaWh+S7tuadg+mZkO+8iScsXG5cdFx0XHRcdHNob3dDYW5jZWw6IGZhbHNlXG5cdFx0XHR9KVxuXHRcdH0sXG5cblx0XHRuaWNlQ2VpbCh2KSB7XG5cdFx0XHRpZiAodiA8PSAwKSByZXR1cm4gMVxuXHRcdFx0Y29uc3QgZXhwID0gTWF0aC5mbG9vcihNYXRoLmxvZzEwKHYpKVxuXHRcdFx0Y29uc3QgYmFzZSA9IE1hdGgucG93KDEwLCBleHApXG5cdFx0XHRjb25zdCBuID0gdiAvIGJhc2Vcblx0XHRcdGxldCBtXG5cdFx0XHRpZiAobiA8PSAxKSBtID0gMVxuXHRcdFx0ZWxzZSBpZiAobiA8PSAyKSBtID0gMlxuXHRcdFx0ZWxzZSBpZiAobiA8PSA1KSBtID0gNVxuXHRcdFx0ZWxzZSBtID0gMTBcblx0XHRcdHJldHVybiBtICogYmFzZVxuXHRcdH0sXG5cblx0XHRkcmF3U2VyaWVzKGlkLCB2YWx1ZXMsIGNvbG9yLCBmaWxsQ29sb3IsIGRpdmlzb3IsIHVuaXQpIHtcblx0XHRcdGNvbnN0IHJlYyA9IHRoaXMucmVjXG5cdFx0XHRpZiAoIXJlYyB8fCAhcmVjLnBvaW50cy5sZW5ndGgpIHJldHVyblxuXHRcdFx0Y29uc3QgcHRzID0gcmVjLnBvaW50c1xuXHRcdFx0Y29uc3QgdyA9IHRoaXMuY2hhcnRXXG5cdFx0XHRjb25zdCBoID0gdGhpcy5jaGFydEhcblx0XHRcdGNvbnN0IHBhZEwgPSA0MlxuXHRcdFx0Y29uc3QgcGFkUiA9IDEyXG5cdFx0XHRjb25zdCBwYWRUID0gMTRcblx0XHRcdGNvbnN0IHBhZEIgPSAyMlxuXHRcdFx0Y29uc3QgY3cgPSB3IC0gcGFkTCAtIHBhZFJcblx0XHRcdGNvbnN0IGNoID0gaCAtIHBhZFQgLSBwYWRCXG5cdFx0XHRjb25zdCBjdHggPSB1bmkuY3JlYXRlQ2FudmFzQ29udGV4dChpZCwgdGhpcylcblxuXHRcdFx0Y3R4LnNldEZpbGxTdHlsZSgnIzBjMTExOScpXG5cdFx0XHRjdHguZmlsbFJlY3QoMCwgMCwgdywgaClcblxuXHRcdFx0Y29uc3QgbiA9IHZhbHVlcy5sZW5ndGhcblx0XHRcdGlmIChuIDwgMikgcmV0dXJuXG5cdFx0XHRjb25zdCB0MCA9IHB0c1swXS50c1xuXHRcdFx0Y29uc3QgdDEgPSBwdHNbbiAtIDFdLnRzXG5cdFx0XHRjb25zdCBzcGFuID0gTWF0aC5tYXgoMTAwMCwgdDEgLSB0MClcblx0XHRcdGNvbnN0IFggPSAodCkgPT4gcGFkTCArIGN3ICogKHQgLSB0MCkgLyBzcGFuXG5cblx0XHRcdGxldCBtYXggPSAwXG5cdFx0XHR2YWx1ZXMuZm9yRWFjaCgodikgPT4geyBpZiAodiA+IG1heCkgbWF4ID0gdiB9KVxuXHRcdFx0bWF4ID0gdGhpcy5uaWNlQ2VpbChtYXggPiAwID8gbWF4ICogMS4xNSA6IDEpXG5cdFx0XHRsZXQgZmFjdG9yID0gMVxuXHRcdFx0bGV0IHVuaXRUeHQgPSB1bml0XG5cdFx0XHRpZiAodW5pdCA9PT0gJ1doJyAmJiBtYXggPj0gMTAwMCkge1xuXHRcdFx0XHRmYWN0b3IgPSAxMDAwXG5cdFx0XHRcdHVuaXRUeHQgPSAna1doJ1xuXHRcdFx0fVxuXG5cdFx0XHRmb3IgKGxldCBpID0gMDsgaSA8PSA0OyBpKyspIHtcblx0XHRcdFx0Y29uc3QgeSA9IHBhZFQgKyBjaCAqIGkgLyA0XG5cdFx0XHRcdGN0eC5iZWdpblBhdGgoKVxuXHRcdFx0XHRjdHguc2V0U3Ryb2tlU3R5bGUoaSA9PT0gNCA/ICcjMjQzMDQ0JyA6ICcjMTYxZDI5Jylcblx0XHRcdFx0Y3R4LnNldExpbmVXaWR0aCgxKVxuXHRcdFx0XHRjdHgubW92ZVRvKHBhZEwsIHkpXG5cdFx0XHRcdGN0eC5saW5lVG8ocGFkTCArIGN3LCB5KVxuXHRcdFx0XHRjdHguc3Ryb2tlKClcblxuXHRcdFx0XHRjdHguc2V0RmlsbFN0eWxlKCcjNTQ2MzdhJylcblx0XHRcdFx0Y3R4LnNldEZvbnRTaXplKDkpXG5cdFx0XHRcdGNvbnN0IGxhYiA9IG1heCAqICgxIC0gaSAvIDQpIC8gZmFjdG9yXG5cdFx0XHRcdGN0eC5maWxsVGV4dChsYWIgPj0gMTAwID8gbGFiLnRvRml4ZWQoMCkgOiBsYWIudG9GaXhlZChsYWIgPCAxMCA/IDIgOiAxKSwgNCwgeSArIDMpXG5cdFx0XHR9XG5cblx0XHRcdGxldCBpZHggPSBbXVxuXHRcdFx0aWYgKG4gPD0gNTAwKSB7XG5cdFx0XHRcdGZvciAobGV0IGkgPSAwOyBpIDwgbjsgaSsrKSBpZHgucHVzaChpKVxuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0Y29uc3Qgc3RlcCA9IChuIC0gMSkgLyA0OTlcblx0XHRcdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCA1MDA7IGkrKykgaWR4LnB1c2goTWF0aC5yb3VuZChpICogc3RlcCkpXG5cdFx0XHR9XG5cblx0XHRcdGN0eC5iZWdpblBhdGgoKVxuXHRcdFx0Y3R4Lm1vdmVUbyhYKHB0c1tpZHhbMF1dLnRzKSwgcGFkVCArIGNoKVxuXHRcdFx0aWR4LmZvckVhY2goKGkpID0+IHtcblx0XHRcdFx0Y3R4LmxpbmVUbyhYKHB0c1tpXS50cyksIHBhZFQgKyBjaCAqICgxIC0gdmFsdWVzW2ldIC8gbWF4KSlcblx0XHRcdH0pXG5cdFx0XHRjdHgubGluZVRvKFgocHRzW2lkeFtpZHgubGVuZ3RoIC0gMV1dLnRzKSwgcGFkVCArIGNoKVxuXHRcdFx0Y3R4LmNsb3NlUGF0aCgpXG5cdFx0XHRjdHguc2V0RmlsbFN0eWxlKGZpbGxDb2xvcilcblx0XHRcdGN0eC5maWxsKClcblxuXHRcdFx0Y3R4LmJlZ2luUGF0aCgpXG5cdFx0XHRpZHguZm9yRWFjaCgoaSwgaykgPT4ge1xuXHRcdFx0XHRjb25zdCB4ID0gWChwdHNbaV0udHMpXG5cdFx0XHRcdGNvbnN0IHkgPSBwYWRUICsgY2ggKiAoMSAtIHZhbHVlc1tpXSAvIG1heClcblx0XHRcdFx0aWYgKGsgPT09IDApIGN0eC5tb3ZlVG8oeCwgeSlcblx0XHRcdFx0ZWxzZSBjdHgubGluZVRvKHgsIHkpXG5cdFx0XHR9KVxuXHRcdFx0Y3R4LnNldFN0cm9rZVN0eWxlKGNvbG9yKVxuXHRcdFx0Y3R4LnNldExpbmVXaWR0aCgyKVxuXHRcdFx0Y3R4LnN0cm9rZSgpXG5cblx0XHRcdGN0eC5zZXRGaWxsU3R5bGUoJyM1NDYzN2EnKVxuXHRcdFx0Y3R4LnNldEZvbnRTaXplKDkpXG5cdFx0XHRjdHguZmlsbFRleHQoaGhtbXNzKHQwKSwgcGFkTCwgaCAtIDYpXG5cdFx0XHRjb25zdCBtaWQgPSBoaG1tc3ModDAgKyBzcGFuIC8gMilcblx0XHRcdGN0eC5maWxsVGV4dChtaWQsIHBhZEwgKyBjdyAvIDIgLSBtaWQubGVuZ3RoICogMi41LCBoIC0gNilcblx0XHRcdGN0eC5maWxsVGV4dCh1bml0VHh0LCA2LCBwYWRUIC0gNClcblx0XHRcdGNvbnN0IGVuZFR4dCA9IGhobW1zcyh0MSlcblx0XHRcdGN0eC5maWxsVGV4dChlbmRUeHQsIHcgLSBwYWRSIC0gZW5kVHh0Lmxlbmd0aCAqIDUsIGggLSA2KVxuXG5cdFx0XHRjdHguZHJhdygpXG5cdFx0fVxuXHR9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///33\n");

/***/ }),
/* 34 */
/*!*****************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?mpType=page ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./settings.vue?vue&type=template&id=e4567b94&mpType=page */ 35);\n/* harmony import */ var _settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./settings.vue?vue&type=script&lang=js&mpType=page */ 37);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 23);\n\nvar renderjs\n\n\n\n\n/* normalize component */\n\nvar component = Object(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  null,\n  null,\n  false,\n  _settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ncomponent.options.__file = \"pages/settings/settings.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBZ0k7QUFDaEk7QUFDdUU7QUFDTDs7O0FBR2xFO0FBQ2dOO0FBQ2hOLGdCQUFnQiw0TUFBVTtBQUMxQixFQUFFLHlGQUFNO0FBQ1IsRUFBRSw4RkFBTTtBQUNSLEVBQUUsdUdBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsa0dBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ2UsZ0YiLCJmaWxlIjoiMzQuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyByZW5kZXIsIHN0YXRpY1JlbmRlckZucywgcmVjeWNsYWJsZVJlbmRlciwgY29tcG9uZW50cyB9IGZyb20gXCIuL3NldHRpbmdzLnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD1lNDU2N2I5NCZtcFR5cGU9cGFnZVwiXG52YXIgcmVuZGVyanNcbmltcG9ydCBzY3JpcHQgZnJvbSBcIi4vc2V0dGluZ3MudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJm1wVHlwZT1wYWdlXCJcbmV4cG9ydCAqIGZyb20gXCIuL3NldHRpbmdzLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiXG5cblxuLyogbm9ybWFsaXplIGNvbXBvbmVudCAqL1xuaW1wb3J0IG5vcm1hbGl6ZXIgZnJvbSBcIiEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvdnVlLWxvYWRlci9saWIvcnVudGltZS9jb21wb25lbnROb3JtYWxpemVyLmpzXCJcbnZhciBjb21wb25lbnQgPSBub3JtYWxpemVyKFxuICBzY3JpcHQsXG4gIHJlbmRlcixcbiAgc3RhdGljUmVuZGVyRm5zLFxuICBmYWxzZSxcbiAgbnVsbCxcbiAgbnVsbCxcbiAgbnVsbCxcbiAgZmFsc2UsXG4gIGNvbXBvbmVudHMsXG4gIHJlbmRlcmpzXG4pXG5cbmNvbXBvbmVudC5vcHRpb25zLl9fZmlsZSA9IFwicGFnZXMvc2V0dGluZ3Mvc2V0dGluZ3MudnVlXCJcbmV4cG9ydCBkZWZhdWx0IGNvbXBvbmVudC5leHBvcnRzIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///34\n");

/***/ }),
/* 35 */
/*!***********************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?vue&type=template&id=e4567b94&mpType=page ***!
  \***********************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./settings.vue?vue&type=template&id=e4567b94&mpType=page */ 36);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_11_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 36 */
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--11-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?vue&type=template&id=e4567b94&mpType=page ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "view",
    { staticClass: _vm._$s(0, "sc", "page"), attrs: { _i: 0 } },
    [
      _c("view", { staticClass: _vm._$s(1, "sc", "card"), attrs: { _i: 1 } }, [
        _c("text", {
          staticClass: _vm._$s(2, "sc", "card-title"),
          attrs: { _i: 2 },
        }),
        _c("view", { staticClass: _vm._$s(3, "sc", "hint"), attrs: { _i: 3 } }),
        _c("view", { staticClass: _vm._$s(4, "sc", "hint"), attrs: { _i: 4 } }),
      ]),
      _c("view", { staticClass: _vm._$s(5, "sc", "card"), attrs: { _i: 5 } }, [
        _c("text", {
          staticClass: _vm._$s(6, "sc", "card-title"),
          attrs: { _i: 6 },
        }),
        _c("view", { staticClass: _vm._$s(7, "sc", "kv"), attrs: { _i: 7 } }, [
          _c("text", { staticClass: _vm._$s(8, "sc", "k"), attrs: { _i: 8 } }),
          _c("text", { staticClass: _vm._$s(9, "sc", "v"), attrs: { _i: 9 } }),
        ]),
        _c(
          "view",
          { staticClass: _vm._$s(10, "sc", "kv"), attrs: { _i: 10 } },
          [
            _c("text", {
              staticClass: _vm._$s(11, "sc", "k"),
              attrs: { _i: 11 },
            }),
            _c("text", {
              staticClass: _vm._$s(12, "sc", "v"),
              attrs: { _i: 12 },
            }),
          ]
        ),
        _c(
          "view",
          { staticClass: _vm._$s(13, "sc", "kv"), attrs: { _i: 13 } },
          [
            _c("text", {
              staticClass: _vm._$s(14, "sc", "k"),
              attrs: { _i: 14 },
            }),
            _c("text", {
              staticClass: _vm._$s(15, "sc", "v"),
              attrs: { _i: 15 },
            }),
          ]
        ),
        _c(
          "view",
          { staticClass: _vm._$s(16, "sc", "kv"), attrs: { _i: 16 } },
          [
            _c("text", {
              staticClass: _vm._$s(17, "sc", "k"),
              attrs: { _i: 17 },
            }),
            _c("text", {
              staticClass: _vm._$s(18, "sc", "v"),
              attrs: { _i: 18 },
            }),
          ]
        ),
        _c(
          "view",
          { staticClass: _vm._$s(19, "sc", "kv"), attrs: { _i: 19 } },
          [
            _c("text", {
              staticClass: _vm._$s(20, "sc", "k"),
              attrs: { _i: 20 },
            }),
            _c("text", {
              staticClass: _vm._$s(21, "sc", "v"),
              attrs: { _i: 21 },
            }),
          ]
        ),
        _c(
          "view",
          { staticClass: _vm._$s(22, "sc", "kv"), attrs: { _i: 22 } },
          [
            _c("text", {
              staticClass: _vm._$s(23, "sc", "k"),
              attrs: { _i: 23 },
            }),
            _c("text", {
              staticClass: _vm._$s(24, "sc", "v"),
              attrs: { _i: 24 },
            }),
          ]
        ),
        _c(
          "view",
          { staticClass: _vm._$s(25, "sc", "kv"), attrs: { _i: 25 } },
          [
            _c("text", {
              staticClass: _vm._$s(26, "sc", "k"),
              attrs: { _i: 26 },
            }),
            _c("text", {
              staticClass: _vm._$s(27, "sc", "v"),
              attrs: { _i: 27 },
            }),
          ]
        ),
        _c("view", {
          staticClass: _vm._$s(28, "sc", "hint"),
          attrs: { _i: 28 },
        }),
      ]),
      _c(
        "view",
        { staticClass: _vm._$s(29, "sc", "card"), attrs: { _i: 29 } },
        [
          _c("text", {
            staticClass: _vm._$s(30, "sc", "card-title"),
            attrs: { _i: 30 },
          }),
          _c(
            "view",
            { staticClass: _vm._$s(31, "sc", "kv"), attrs: { _i: 31 } },
            [
              _c("text", {
                staticClass: _vm._$s(32, "sc", "k"),
                attrs: { _i: 32 },
              }),
              _c("text", {
                staticClass: _vm._$s(33, "sc", "v"),
                attrs: { _i: 33 },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(34, "sc", "kv"), attrs: { _i: 34 } },
            [
              _c("text", {
                staticClass: _vm._$s(35, "sc", "k"),
                attrs: { _i: 35 },
              }),
              _c("text", {
                staticClass: _vm._$s(36, "sc", "v"),
                attrs: { _i: 36 },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(37, "sc", "kv"), attrs: { _i: 37 } },
            [
              _c("text", {
                staticClass: _vm._$s(38, "sc", "k"),
                attrs: { _i: 38 },
              }),
              _c("text", {
                staticClass: _vm._$s(39, "sc", "v"),
                attrs: { _i: 39 },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(40, "sc", "kv"), attrs: { _i: 40 } },
            [
              _c("text", {
                staticClass: _vm._$s(41, "sc", "k"),
                attrs: { _i: 41 },
              }),
              _c("text", {
                staticClass: _vm._$s(42, "sc", "v"),
                attrs: { _i: 42 },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(43, "sc", "kv"), attrs: { _i: 43 } },
            [
              _c("text", {
                staticClass: _vm._$s(44, "sc", "k"),
                attrs: { _i: 44 },
              }),
              _c("text", {
                staticClass: _vm._$s(45, "sc", "v"),
                attrs: { _i: 45 },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(46, "sc", "kv"), attrs: { _i: 46 } },
            [
              _c("text", {
                staticClass: _vm._$s(47, "sc", "k"),
                attrs: { _i: 47 },
              }),
              _c("text", {
                staticClass: _vm._$s(48, "sc", "v"),
                attrs: { _i: 48 },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(49, "sc", "kv"), attrs: { _i: 49 } },
            [
              _c("text", {
                staticClass: _vm._$s(50, "sc", "k"),
                attrs: { _i: 50 },
              }),
              _c("text", {
                staticClass: _vm._$s(51, "sc", "v"),
                attrs: { _i: 51 },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(52, "sc", "kv"), attrs: { _i: 52 } },
            [
              _c("text", {
                staticClass: _vm._$s(53, "sc", "k"),
                attrs: { _i: 53 },
              }),
              _c("text", {
                staticClass: _vm._$s(54, "sc", "v"),
                attrs: { _i: 54 },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(55, "sc", "kv"), attrs: { _i: 55 } },
            [
              _c("text", {
                staticClass: _vm._$s(56, "sc", "k"),
                attrs: { _i: 56 },
              }),
              _c("text", {
                staticClass: _vm._$s(57, "sc", "v"),
                attrs: { _i: 57 },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(58, "sc", "kv"), attrs: { _i: 58 } },
            [
              _c("text", {
                staticClass: _vm._$s(59, "sc", "k"),
                attrs: { _i: 59 },
              }),
              _c("text", {
                staticClass: _vm._$s(60, "sc", "v"),
                attrs: { _i: 60 },
              }),
            ]
          ),
          _c(
            "view",
            { staticClass: _vm._$s(61, "sc", "kv"), attrs: { _i: 61 } },
            [
              _c("text", {
                staticClass: _vm._$s(62, "sc", "k"),
                attrs: { _i: 62 },
              }),
              _c("text", {
                staticClass: _vm._$s(63, "sc", "v"),
                attrs: { _i: 63 },
              }),
            ]
          ),
          _c("view", {
            staticClass: _vm._$s(64, "sc", "hint"),
            attrs: { _i: 64 },
          }),
        ]
      ),
      _c(
        "view",
        { staticClass: _vm._$s(65, "sc", "card"), attrs: { _i: 65 } },
        [
          _c("text", {
            staticClass: _vm._$s(66, "sc", "card-title"),
            attrs: { _i: 66 },
          }),
          _c("view", {
            staticClass: _vm._$s(67, "sc", "bullet"),
            attrs: { _i: 67 },
          }),
          _c("view", {
            staticClass: _vm._$s(68, "sc", "bullet"),
            attrs: { _i: 68 },
          }),
          _c("view", {
            staticClass: _vm._$s(69, "sc", "bullet"),
            attrs: { _i: 69 },
          }),
          _c("view", {
            staticClass: _vm._$s(70, "sc", "bullet"),
            attrs: { _i: 70 },
          }),
          _c("view", {
            staticClass: _vm._$s(71, "sc", "bullet"),
            attrs: { _i: 71 },
          }),
          _c("view", {
            staticClass: _vm._$s(72, "sc", "bullet"),
            attrs: { _i: 72 },
          }),
        ]
      ),
      _c(
        "view",
        { staticClass: _vm._$s(73, "sc", "card"), attrs: { _i: 73 } },
        [
          _c("text", {
            staticClass: _vm._$s(74, "sc", "card-title"),
            attrs: { _i: 74 },
          }),
          _c("view", {
            staticClass: _vm._$s(75, "sc", "bullet"),
            attrs: { _i: 75 },
          }),
          _c("view", {
            staticClass: _vm._$s(76, "sc", "bullet"),
            attrs: { _i: 76 },
          }),
          _c("view", {
            staticClass: _vm._$s(77, "sc", "bullet"),
            attrs: { _i: 77 },
          }),
          _c("view", {
            staticClass: _vm._$s(78, "sc", "bullet"),
            attrs: { _i: 78 },
          }),
          _c("view", {
            staticClass: _vm._$s(79, "sc", "bullet"),
            attrs: { _i: 79 },
          }),
        ]
      ),
      _c(
        "view",
        { staticClass: _vm._$s(80, "sc", "card"), attrs: { _i: 80 } },
        [
          _c("text", {
            staticClass: _vm._$s(81, "sc", "card-title"),
            attrs: { _i: 81 },
          }),
          _c("view", {
            staticClass: _vm._$s(82, "sc", "bullet"),
            attrs: { _i: 82 },
          }),
          _c("view", {
            staticClass: _vm._$s(83, "sc", "bullet"),
            attrs: { _i: 83 },
          }),
          _c("view", {
            staticClass: _vm._$s(84, "sc", "bullet"),
            attrs: { _i: 84 },
          }),
          _c("view", {
            staticClass: _vm._$s(85, "sc", "bullet"),
            attrs: { _i: 85 },
          }),
        ]
      ),
      _c("view", { staticClass: _vm._$s(86, "sc", "ver"), attrs: { _i: 86 } }),
    ]
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 37 */
/*!*****************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?vue&type=script&lang=js&mpType=page ***!
  \*****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./settings.vue?vue&type=script&lang=js&mpType=page */ 38);\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQW11QixDQUFnQixxc0JBQUcsRUFBQyIsImZpbGUiOiIzNy5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb2QgZnJvbSBcIi0hLi4vLi4vLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyL2luZGV4LmpzPz9yZWYtLTctMSEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvd2VicGFjay11bmktYXBwLWxvYWRlci91c2luZy1jb21wb25lbnRzLmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9pbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vc2V0dGluZ3MudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJm1wVHlwZT1wYWdlXCI7IGV4cG9ydCBkZWZhdWx0IG1vZDsgZXhwb3J0ICogZnJvbSBcIi0hLi4vLi4vLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyL2luZGV4LmpzPz9yZWYtLTctMSEuLi8uLi8uLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvd2VicGFjay11bmktYXBwLWxvYWRlci91c2luZy1jb21wb25lbnRzLmpzIS4uLy4uLy4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9pbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vc2V0dGluZ3MudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJm1wVHlwZT1wYWdlXCIiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///37\n");

/***/ }),
/* 38 */
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?vue&type=script&lang=js&mpType=page ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\nvar _default = {\n  data: function data() {\n    return {};\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vcGFnZXMvc2V0dGluZ3Mvc2V0dGluZ3MudnVlIl0sIm5hbWVzIjpbImRhdGEiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2VBOEVBO0VBQ0FBO0lBQ0E7RUFDQTtBQUNBO0FBQUEiLCJmaWxlIjoiMzguanMiLCJzb3VyY2VzQ29udGVudCI6WyI8dGVtcGxhdGU+XG48dmlldyBjbGFzcz1cInBhZ2VcIj5cblxuXHQ8dmlldyBjbGFzcz1cImNhcmRcIj5cblx0XHQ8dGV4dCBjbGFzcz1cImNhcmQtdGl0bGVcIj7lhbPkuo7nlLXnnrM8L3RleHQ+XG5cdFx0PHZpZXcgY2xhc3M9XCJoaW50XCI+XG5cdFx0XHTnlLXnnrPmmK/kuIDkuKrni6znq4vkuo7lrpjmlrnlsI/nqIvluo/nmoTok53niZnorqHph4/mj5LluqflrqLmiLfnq6/jgILlrpjmlrnlsI/nqIvluo/lj6rog73miYvliqjngrnliLfmlrDvvIzov5nph4zlj6/ku6XmjInoh6rlrprkuYnpl7TpmpTov57nu63ph4fmoLfjgIHnlLvlrp7ml7bmm7Lnur/jgIHlubbmiorjgIzorr7lpIfntK/orqHnlLXph4/jgI3lkozjgIzmm7Lnur/np6/liIbnlLXph4/jgI3mlL7lnKjkuIDotbflr7nnhafjgIJcblx0XHQ8L3ZpZXc+XG5cdFx0PHZpZXcgY2xhc3M9XCJoaW50XCI+XG5cdFx0XHTljY/orq7lhajpg6jnlLHmipPljIXpgIbmjqjlvpfliLDvvIzmnKrkv67mlLnorr7lpIfku7vkvZXlm7rku7bjgILor7vlj5bmmK/nuq/ooqvliqjmn6Xor6LvvIzmuIXpm7blkb3ku6TluKbnoa7orqTlvLnnqpfjgIJcblx0XHQ8L3ZpZXc+XG5cdDwvdmlldz5cblxuXHQ8dmlldyBjbGFzcz1cImNhcmRcIj5cblx0XHQ8dGV4dCBjbGFzcz1cImNhcmQtdGl0bGVcIj7ljY/orq7pgJ/mn6U8L3RleHQ+XG5cdFx0PHZpZXcgY2xhc3M9XCJrdlwiPjx0ZXh0IGNsYXNzPVwia1wiPuW4p+e7k+aehDwvdGV4dD48dGV4dCBjbGFzcz1cInZcIj5FQyBFRCB8IGxlbigyKSB8IHBheWxvYWQgfCBDUkMxNigyKTwvdGV4dD48L3ZpZXc+XG5cdFx0PHZpZXcgY2xhc3M9XCJrdlwiPjx0ZXh0IGNsYXNzPVwia1wiPuaVtOW4p+a3t+a3hjwvdGV4dD48dGV4dCBjbGFzcz1cInZcIj5YT1Iga2V577yMa2V5ID0gTUFDIOWFreWtl+iKguWSjCAmYW1wOyAweEZGPC90ZXh0Pjwvdmlldz5cblx0XHQ8dmlldyBjbGFzcz1cImt2XCI+PHRleHQgY2xhc3M9XCJrXCI+Q1JDMTY8L3RleHQ+PHRleHQgY2xhc3M9XCJ2XCI+5Y+N5bCE77yMaW5pdCAweDAxMkbvvIxwb2x5IDB4M0RGMzwvdGV4dD48L3ZpZXc+XG5cdFx0PHZpZXcgY2xhc3M9XCJrdlwiPjx0ZXh0IGNsYXNzPVwia1wiPnBheWxvYWQg5re35reGPC90ZXh0Pjx0ZXh0IGNsYXNzPVwidlwiPuavj+Wtl+iKgiBYT1IgMHg4QzwvdGV4dD48L3ZpZXc+XG5cdFx0PHZpZXcgY2xhc3M9XCJrdlwiPjx0ZXh0IGNsYXNzPVwia1wiPuaVsOaNruW4p+agoemqjDwvdGV4dD48dGV4dCBjbGFzcz1cInZcIj5iMzEgPSDliY0gMzEg5a2X6IqC57Sv5Yqg5ZKMPC90ZXh0Pjwvdmlldz5cblx0XHQ8dmlldyBjbGFzcz1cImt2XCI+PHRleHQgY2xhc3M9XCJrXCI+6K+75pWw5ZG95LukPC90ZXh0Pjx0ZXh0IGNsYXNzPVwidlwiPnBheWxvYWQgODMgOEIgODM8L3RleHQ+PC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwia3ZcIj48dGV4dCBjbGFzcz1cImtcIj7muIXpm7blkb3ku6Q8L3RleHQ+PHRleHQgY2xhc3M9XCJ2XCI+MDAgMDUgW2tdIFt+a10gMEY8L3RleHQ+PC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwiaGludFwiPlxuXHRcdFx05Yqf6IO956CBIGvvvJowNCDph5Hpop0gLyAwNSDml7bpl7QgLyAwNiDnlLXph48gLyAwNyDlhajpg6jjgIJrIOS4juWug+eahOWPjeeggeS5i+WSjOaBkuS4uiAweEZG77yM5piv6K6+5aSH6Ieq5bim55qE5YaX5L2Z5qCh6aqM44CCXG5cdFx0PC92aWV3PlxuXHQ8L3ZpZXc+XG5cblx0PHZpZXcgY2xhc3M9XCJjYXJkXCI+XG5cdFx0PHRleHQgY2xhc3M9XCJjYXJkLXRpdGxlXCI+5a2X5q615pig5bCEPC90ZXh0PlxuXHRcdDx2aWV3IGNsYXNzPVwia3ZcIj48dGV4dCBjbGFzcz1cImtcIj5iNTpiNjwvdGV4dD48dGV4dCBjbGFzcz1cInZcIj7ntK/orqHnlLXph48gw7cgMTAwIOKGkiBrV2jvvIgxNiDkvY3vvIzmnIDlpKcgNjU1LjM177yJPC90ZXh0Pjwvdmlldz5cblx0XHQ8dmlldyBjbGFzcz1cImt2XCI+PHRleHQgY2xhc3M9XCJrXCI+Yjk6YjEwPC90ZXh0Pjx0ZXh0IGNsYXNzPVwidlwiPue0r+iuoeaXtumVvyDihpIg5YiG6ZKf77yIMTYg5L2N77yM5pyA5aSnIDY1NTM177yJPC90ZXh0Pjwvdmlldz5cblx0XHQ8dmlldyBjbGFzcz1cImt2XCI+PHRleHQgY2xhc3M9XCJrXCI+YjExOmIxMjwvdGV4dD48dGV4dCBjbGFzcz1cInZcIj7mnInlip/lip/njocgw7cgMTAg4oaSIFc8L3RleHQ+PC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwia3ZcIj48dGV4dCBjbGFzcz1cImtcIj5iMTM6YjE0PC90ZXh0Pjx0ZXh0IGNsYXNzPVwidlwiPueUteWOiyDDtyAxMCDihpIgVjwvdGV4dD48L3ZpZXc+XG5cdFx0PHZpZXcgY2xhc3M9XCJrdlwiPjx0ZXh0IGNsYXNzPVwia1wiPmIxNTpiMTY8L3RleHQ+PHRleHQgY2xhc3M9XCJ2XCI+55S15rWBIMO3IDEwMDAg4oaSIEE8L3RleHQ+PC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwia3ZcIj48dGV4dCBjbGFzcz1cImtcIj5iMTc8L3RleHQ+PHRleHQgY2xhc3M9XCJ2XCI+5Yqf546H5Zug5pWwIMO3IDEwMO+8iOWunua1iyAwLjk177yJPC90ZXh0Pjwvdmlldz5cblx0XHQ8dmlldyBjbGFzcz1cImt2XCI+PHRleHQgY2xhc3M9XCJrXCI+YjE4OmIxOTwvdGV4dD48dGV4dCBjbGFzcz1cInZcIj7lkYrorablip/njocg4oaSIFc8L3RleHQ+PC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwia3ZcIj48dGV4dCBjbGFzcz1cImtcIj5iMjA6YjIxPC90ZXh0Pjx0ZXh0IGNsYXNzPVwidlwiPuaBkuS4uiAw77yM5bey5o6S6Zmk5Yqf546H5Zug5pWwPC90ZXh0Pjwvdmlldz5cblx0XHQ8dmlldyBjbGFzcz1cImt2XCI+PHRleHQgY2xhc3M9XCJrXCI+YjIyOmIyMzwvdGV4dD48dGV4dCBjbGFzcz1cInZcIj7nlLXotLnljZXku7cgw7cgMTAwIOKGkiDlhYMv5bqmPC90ZXh0Pjwvdmlldz5cblx0XHQ8dmlldyBjbGFzcz1cImt2XCI+PHRleHQgY2xhc3M9XCJrXCI+YjI3PC90ZXh0Pjx0ZXh0IGNsYXNzPVwidlwiPue0r+iuoemHkeminSDDtyAxMDAg5YWD77yIOCDkvY3vvIwyLjU1IOWFg+WbnuWNt++8jOa0vueUn+mHj++8iTwvdGV4dD48L3ZpZXc+XG5cdFx0PHZpZXcgY2xhc3M9XCJrdlwiPjx0ZXh0IGNsYXNzPVwia1wiPmIzMTwvdGV4dD48dGV4dCBjbGFzcz1cInZcIj7moKHpqozlkow8L3RleHQ+PC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwiaGludFwiPlxuXHRcdFx05aSa5a2X6IqC5a2X5q615Z2H5Li65aSn56uv44CC5Yqf546H5Zug5pWw5Y+W6K6+5aSH5LiK5oql55qEIGIxN++8jOWQjOaXtuaMiSBQw7coVcOXSSkg546w566X5LiA5Lu95YGa5LqS5qOA77yM5Lik5Liq5YC86YO96L+bIENTVu+8jOiwgeS5n+S4jeeul+imhuebluiwgeOAglxuXHRcdDwvdmlldz5cblx0PC92aWV3PlxuXG5cdDx2aWV3IGNsYXNzPVwiY2FyZFwiPlxuXHRcdDx0ZXh0IGNsYXNzPVwiY2FyZC10aXRsZVwiPuW3suefpeeahOWdkTwvdGV4dD5cblx0XHQ8dmlldyBjbGFzcz1cImJ1bGxldFwiPuiuvuWkh+iuoeaXtuaYr+WHhueahO+8muWunua1iyAyNjAg5YiG5a+5IDI2MS45IOWIhuOAguOAjOiuoeaXtuaFoiAyNSXjgI3mmK/ml6nmnJ/lj6ror7sgYjEwIOW+l+WHuueahOS8que7k+iuuu+8jOW3suW6n+W8g+OAgjwvdmlldz5cblx0XHQ8dmlldyBjbGFzcz1cImJ1bGxldFwiPueUtemHj+aYryAxNiDkvY3nmoTvvIxiNSDov5vkvY3jgIFiNiDlm57ljbfjgILlj6rlj5YgYjYg5Lya5ZyoIDY1NS4zNSBrV2gg5ZCO5b2S6Zu277yM5Lmf5Lya5Zyo5Yia6L+b5L2N5pe26K+75oiQIDAuNzYg6L+Z56eN6ay85pWw44CCPC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwiYnVsbGV0XCI+57Sv6K6h6YeR6aKd5Y+q5pyJIGIyNyDkuIDkuKrlrZfoioLvvIwyLjU1IOWFg+WwseWbnuWNt++8jOiAjOS4lOWSjOOAjOeUtemHj8OX5Y2V5Lu344CN5pyq5b+F5a+55b6X5LiK77yM5omA5Lul5Y+q5b2T5Y+C6ICD5YC85bGV56S644CCPC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwiYnVsbGV0XCI+5o+S5bqn5ZCM5LiA5pe25Yi75Y+q5YWB6K645LiA5Liq5Lit5b+D6L+e5o6l44CC5omL5py66L+e552A5pe277yM55S16ISR56uv55qE6YeH6ZuG6ISa5pys5Lya6L+e5LiN5LiK77yM5Y+N5LmL5Lqm54S244CCPC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwiYnVsbGV0XCI+56Kz5o6S5pS+5LiN5piv6K6+5aSH5a2Y55qE77yM5piv5bCP56iL5bqP55So55S16YeP5LmYIDAuNzg1IOeul+WHuuadpeeahO+8jOacrCBBcHAg5ZCM5qC35oyJ5q2k5Lyw566X44CCPC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwiYnVsbGV0XCI+5riF6Zu25ZG95Luk5bim56Gu6K6k5by556qX77yM5LiU5bey6aqM6K+B5bmC562J77yM6YeN5aSN5Y+R6YCB5LiN5Lya5Ye66ZSZ44CCPC92aWV3PlxuXHQ8L3ZpZXc+XG5cblx0PHZpZXcgY2xhc3M9XCJjYXJkXCI+XG5cdFx0PHRleHQgY2xhc3M9XCJjYXJkLXRpdGxlXCI+6K6w5b2V5paH5Lu2PC90ZXh0PlxuXHRcdDx2aWV3IGNsYXNzPVwiYnVsbGV0XCI+6L+e5LiK6K6+5aSH5bCx6Ieq5Yqo5byA5aeL6K6w5b2V77yM5LiA5p2h5Lya6K+d5LiA5LiqIENTVu+8jOWtmOWcqOW6lOeUqOengeacieebruW9lSByZWNvcmRzLyDkuIvjgII8L3ZpZXc+XG5cdFx0PHZpZXcgY2xhc3M9XCJidWxsZXRcIj7mlLnlkI3lj6rmlLnmlofku7blkI3vvIzmlbDmja7kuI3mkKzlrrbvvIzmiYDku6XlkIzkuIDkuKrkvJror53msLjov5zlj6rmnInkuIDkuKrmlofku7bjgII8L3ZpZXc+XG5cdFx0PHZpZXcgY2xhc3M9XCJidWxsZXRcIj7mr48gNSDkuKrngrnmiJYgMTAg56eS6JC955uY5LiA5qyh77yM5Lit6YCU5pat5byA44CB5oGv5bGP44CB6KKr5p2A77yM6YeN6L+e5ZCO5o6l552A5b6A5ZCM5LiA5Lu96YeM5YaZ44CCPC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwiYnVsbGV0XCI+5paH5Lu25aS0ICNFVkVZRTEg6K6w6K6+5aSHIE1BQyDkuI7lvIDlp4vml7bpl7TvvJsjRVZFTlQg6K6w5pat5byA44CB6YeN6L+e44CB5riF6Zu277ybI1NUQVRFIGNsb3NlZCDooajnpLrov5nku73lt7LmlLblsL7jgII8L3ZpZXc+XG5cdFx0PHZpZXcgY2xhc3M9XCJidWxsZXRcIj7lr7zlh7rotbDjgIzkuIvovb0v55S1556zL+OAje+8jOaVsOaNrue6v+aPkueUteiEkeWwseiDveaLt++8m+WuieWNkyAxMSDku6XlkI7liIbljLrlrZjlgqjlj6/og73mi6bvvIzlpLHotKXkvJrmmI7noa7miqXplJnjgII8L3ZpZXc+XG5cdDwvdmlldz5cblxuXHQ8dmlldyBjbGFzcz1cImNhcmRcIj5cblx0XHQ8dGV4dCBjbGFzcz1cImNhcmQtdGl0bGVcIj7kvb/nlKjmj5DnpLo8L3RleHQ+XG5cdFx0PHZpZXcgY2xhc3M9XCJidWxsZXRcIj7pppbmrKHkvb/nlKjor7flnKjmiYvmnLrns7vnu5/ph4zmiZPlvIDok53niZnvvIxBcHAg5Lya55Sz6K+35omr5o+P5LiO6L+e5o6l5p2D6ZmQ44CCPC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwiYnVsbGV0XCI+5pCc57Si5pe25Y+q5pi+56S65bm/5pKt5ZCN5LulIFlVTk0g5byA5aS055qE6K6+5aSH77yM6YG/5YWN6KKr5LiA5aCG6ICz5py65omL546v5re55rKh44CCPC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwiYnVsbGV0XCI+6KeC5a+f6ZW/5pe26Ze05puy57q/5pe25bu66K6u5omT5byA44CM5bi45Lqu44CN77yM5ZCm5YiZ5oGv5bGP5ZCO57O757uf5Y+v6IO96ZmQ5Yi26JOd54mZ5Zue6LCD44CCPC92aWV3PlxuXHRcdDx2aWV3IGNsYXNzPVwiYnVsbGV0XCI+44CM6K+K5pat5qih5byP44CN5Lya5ZyoIENTViDph4zlpJrlrZjkuIDliJfljp/lp4vluKfvvIzlubPml7blhbPnnYDvvIzmjpLmn6Xpl67popjml7blho3lvIDjgII8L3ZpZXc+XG5cdDwvdmlldz5cblxuXHQ8dmlldyBjbGFzcz1cInZlclwiPueUteeesyBXYXR0RXllIDEuMy4xIMK3IOWNj+iurumAhuWQkSBieSDmjqfmjqfkuZDpobnnm648L3ZpZXc+XG5cbjwvdmlldz5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQ+XG5leHBvcnQgZGVmYXVsdCB7XG5cdGRhdGEoKSB7XG5cdFx0cmV0dXJuIHt9XG5cdH1cbn1cbjwvc2NyaXB0PlxuXG48c3R5bGU+XG4ucGFnZSB7XG5cdG1pbi1oZWlnaHQ6IDEwMHZoO1xuXHRiYWNrZ3JvdW5kOiAjMDgwYjExO1xuXHRwYWRkaW5nOiAyNHJweCAyNHJweCA2MHJweDtcblx0Ym94LXNpemluZzogYm9yZGVyLWJveDtcbn1cbi5jYXJkIHtcblx0YmFja2dyb3VuZDogIzBlMTQxZDtcblx0Ym9yZGVyLXJhZGl1czogMjRycHg7XG5cdHBhZGRpbmc6IDI0cnB4O1xuXHRtYXJnaW4tYm90dG9tOiAyMHJweDtcblx0Ym9yZGVyOiAxcnB4IHNvbGlkICMxNjFlMmE7XG59XG4uY2FyZC10aXRsZSB7XG5cdGNvbG9yOiAjZGJlNmY1O1xuXHRmb250LXNpemU6IDI4cnB4O1xuXHRmb250LXdlaWdodDogYm9sZDtcblx0ZGlzcGxheTogYmxvY2s7XG5cdG1hcmdpbi1ib3R0b206IDE2cnB4O1xufVxuLmt2IHtcblx0ZGlzcGxheTogZmxleDtcblx0cGFkZGluZzogMTBycHggMDtcblx0Ym9yZGVyLWJvdHRvbTogMXJweCBzb2xpZCAjMTIxOTI0O1xufVxuLmsge1xuXHR3aWR0aDogMjAwcnB4O1xuXHRjb2xvcjogIzU2NjU3Yztcblx0Zm9udC1zaXplOiAyMnJweDtcblx0ZmxleC1zaHJpbms6IDA7XG59XG4udiB7XG5cdGNvbG9yOiAjY2ZlMGY1O1xuXHRmb250LXNpemU6IDIycnB4O1xuXHRmbGV4OiAxO1xufVxuLmhpbnQge1xuXHRjb2xvcjogIzRjNWE3MDtcblx0Zm9udC1zaXplOiAyMXJweDtcblx0bGluZS1oZWlnaHQ6IDEuNjU7XG5cdG1hcmdpbi10b3A6IDE0cnB4O1xufVxuLmJ1bGxldCB7XG5cdGNvbG9yOiAjNmY3Zjk2O1xuXHRmb250LXNpemU6IDIycnB4O1xuXHRsaW5lLWhlaWdodDogMS42NTtcblx0bWFyZ2luLXRvcDogMTBycHg7XG5cdHBhZGRpbmctbGVmdDogMjJycHg7XG5cdHBvc2l0aW9uOiByZWxhdGl2ZTtcbn1cbi5idWxsZXQ6OmJlZm9yZSB7XG5cdGNvbnRlbnQ6ICfCtyc7XG5cdHBvc2l0aW9uOiBhYnNvbHV0ZTtcblx0bGVmdDogNnJweDtcblx0Y29sb3I6ICMyNWUwYjA7XG59XG4udmVyIHtcblx0dGV4dC1hbGlnbjogY2VudGVyO1xuXHRjb2xvcjogIzJmM2E0YTtcblx0Zm9udC1zaXplOiAyMHJweDtcblx0cGFkZGluZzogMjRycHggMDtcbn1cbjwvc3R5bGU+Il0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///38\n");

/***/ }),
/* 39 */
/*!********************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-stat/dist/uni-stat-public.es.js ***!
  \********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(global) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 1);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.__resetInstall = __resetInstall;
exports.__resetStatApp = __resetStatApp;
exports.getStatApp = getStatApp;
exports.installPublicStat = installPublicStat;
var _slicedToArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/slicedToArray */ 41));
var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ 19));
var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ 18));
var _assertThisInitialized2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/assertThisInitialized */ 47));
var _inherits2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/inherits */ 48));
var _possibleConstructorReturn2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/possibleConstructorReturn */ 50));
var _getPrototypeOf2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/getPrototypeOf */ 51));
var _wrapNativeSuper2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/wrapNativeSuper */ 52));
var _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 12));
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 2));
var _toConsumableArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/toConsumableArray */ 56));
var _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ 4));
var _PLATFORM_MAP;
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = (0, _getPrototypeOf2.default)(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = (0, _getPrototypeOf2.default)(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return (0, _possibleConstructorReturn2.default)(this, result); }; }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e2) { throw _e2; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e3) { didErr = true; err = _e3; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }
/**
 * 事件类型与会话创建类型常量。
 *
 * 与私有版 / 文档 `uni统计上报参数.md` 的兼容关系：
 *   - 上行参数文档明确：`lt` 仅取 `1 / 3 / 11 / 21 / 31 / 41`，**没有** `lt=0`。
 *   - 历史架构文档（03-公有版架构设计.md §3.2）曾设计 `lt=0` 作为"客户端 session 边界"事件，
 *     但与服务端入库口径不一致（会话日志 = lt=1），已**整体移除**：
 *     新会话直接发一条 lt=1，会话字段（`sid / cst / fvts / lvts / tvc`）随 lt=1 上行。
 *   - 因此 `LT` 不再包含 `Session`；删除 lt=0 不影响老接收端。
 */
/**
 * Log Type（事件类型）。统一在此声明，禁止其他模块裸写字符串。
 *
 * 注：`lt=41`（uni-app x 原生崩溃日志）暂未在公有版实现，详见 `docs/暂未实现字段说明.md`。
 */
var LT = {
  Launch: '1',
  Hide: '3',
  Page: '11',
  Event: '21',
  Error: '31',
  Push: '101'
};
/**
 * Create Session Type / Session Create Type（同义）。
 *
 * - `1` 冷启动：进程刚起，第一次创建会话。
 * - `2` 后台超时：从后台返回前台，间隔 >= `backgroundTimeoutSec`（秒）。
 * - `3` 前台无操作超时：在前台一段时间无任何 page/event 触达。
 *
 * 公有版预留 `0` 给"未触发新会话"的零值；不要用 0 覆写 storage，仅作为内部哨兵。
 */
var CST = {
  ColdLaunch: 1,
  BackgroundTimeout: 2,
  PageInactiveTimeout: 3
};
/**
 * 入口页标记。
 *
 * `iey` / `ppiey` 上行字段以 `0/1` 形式表达布尔，与私有版数字风格保持一致。
 */
var IEY = {
  No: 0,
  Yes: 1
};
/**
 * 把任意输入归一化为 `IEYValue`。
 *
 * 用于 `domain/entry` 在拼装字段时统一布尔→0/1。`true / 1 / '1'` 均视为 Yes。
 */
function toIey(input) {
  if (input === true || input === 1 || input === '1') return IEY.Yes;
  return IEY.No;
}

/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */

function __awaiter(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
}
typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
  var e = new Error(message);
  return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

/**
 * 安全工具集：序列化、try 包裹、指数退避重试。
 *
 * 修复缺陷：
 *   - #1 `_retry` 未初始化导致重试链路 NaN（公有版直接以参数显式传 `times`）。
 *   - #7 取值反向（私有版 `if (data.length > MAX_LENGTH)` 误判）。
 *   - #8 循环引用导致 `JSON.stringify` 抛错（用 WeakSet replacer 兜底）。
 */
var DEFAULT_MAX_LENGTH = 4096;
var TRUNCATED_SUFFIX = '…[truncated]';
/**
 * 序列化任意值为字符串：支持循环引用与最大长度截断。
 *
 * @param value 待序列化的值。`undefined` 返回 ''；string 直接返回（仍参与截断）。
 * @param max   字符串最大长度，默认 4096；超长会截断并附 `…[truncated]`。
 */
function safeStringify(value) {
  var max = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : DEFAULT_MAX_LENGTH;
  var _a;
  if (value === undefined) return '';
  var raw;
  if (typeof value === 'string') {
    raw = value;
  } else {
    var seen = new WeakSet();
    try {
      raw = (_a = JSON.stringify(value, function (_key, val) {
        if ((0, _typeof2.default)(val) === 'object' && val !== null) {
          if (seen.has(val)) return '[Circular]';
          seen.add(val);
        }
        if (typeof val === 'bigint') return val.toString();
        if (typeof val === 'function') return "[Function ".concat(val.name || 'anonymous', "]");
        return val;
      })) !== null && _a !== void 0 ? _a : '';
    } catch (e) {
      raw = "[Unserializable: ".concat(e.message, "]");
    }
  }
  if (raw.length > max) {
    return raw.slice(0, Math.max(0, max - TRUNCATED_SUFFIX.length)) + TRUNCATED_SUFFIX;
  }
  return raw;
}
/**
 * 包裹同步函数，捕获任何抛出，返回 fallback。
 *
 * 不打印 console（由调用方按需 `logger.warn`）；保持纯函数风格便于热路径使用。
 */
function tryRun(fn, fallback) {
  try {
    return fn();
  } catch (_a) {
    return fallback;
  }
}
/**
 * 指数退避重试：失败时按 `baseDelayMs * 2^(n-1)` 等待后重试，全部失败抛出最后一个错误。
 *
 * @example
 *   await withRetry(() => fetch(url), { times: 3, baseDelayMs: 200 })
 *   // 第 1 次失败 → wait 200ms；第 2 次失败 → wait 400ms；第 3 次失败 → throw
 */
function withRetry(fn, opts) {
  return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee() {
    var _a, total, sleep, lastErr, attempt;
    return _regenerator.default.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            total = Math.max(1, Math.floor(opts.times));
            sleep = (_a = opts.sleep) !== null && _a !== void 0 ? _a : defaultSleep;
            attempt = 1;
          case 3:
            if (!(attempt <= total)) {
              _context.next = 20;
              break;
            }
            _context.prev = 4;
            _context.next = 7;
            return fn();
          case 7:
            return _context.abrupt("return", _context.sent);
          case 10:
            _context.prev = 10;
            _context.t0 = _context["catch"](4);
            lastErr = _context.t0;
            if (!(attempt >= total)) {
              _context.next = 15;
              break;
            }
            return _context.abrupt("break", 20);
          case 15:
            _context.next = 17;
            return sleep(opts.baseDelayMs * Math.pow(2, attempt - 1));
          case 17:
            attempt++;
            _context.next = 3;
            break;
          case 20:
            throw lastErr;
          case 21:
          case "end":
            return _context.stop();
        }
      }
    }, _callee, null, [[4, 10]]);
  }));
}
function defaultSleep(ms) {
  return new Promise(function (resolve) {
    return setTimeout(resolve, ms);
  });
}

/**
 * 解析 uni-app 运行时根对象 `uni`。
 *
 * - H5 / App：常见为 `globalThis.uni`。
 * - 微信小程序等：多为 Vite/rollup 向**当前模块**注入的标识符 `uni`，
 *   **未必**同步挂到 `globalThis`；仅读 `globalThis.uni` 会导致
 *   `bindLifecycle` / `uni.request` / storage 等全部静默失败。
 * - 支付宝等旧版小程序：**无 `globalThis` 标识符**，须用 `getGlobalObject()` 兜底。
 * - H5 发行摇树：`pages.json.js` 会先把 `window.uni = {}` 占位；若仍按「有 object 即用」
 *   会误把空桩当真 uni。须用 `isUsableUniRuntime` 过滤后再择源。
 *
 * 第二路依赖宿主构建对 `uni` 的注入（与业务页面同一套解析规则），
 * 类型兜底见 `packages/uni-stat/src/uni-global.d.ts`。
 */
/**
 * 判断候选 `uni` 是否具备统计 SDK 可用的最小 API 集合（排除 H5 摇树空桩 `{}`）。
 *
 * 任一核心 API 存在即视为可用；与具体平台无关，微信/QQ/抖音/支付宝/百度等
 * 完整 runtime 均满足，仅「占位空对象」会被过滤。
 */
function isUsableUniRuntime(candidate) {
  if (candidate == null || (0, _typeof2.default)(candidate) !== 'object') return false;
  var u = candidate;
  return typeof u.getStorageSync === 'function' || typeof u.onCreateVueApp === 'function' || typeof u.request === 'function' || typeof u.onAppShow === 'function';
}
/**
 * 读取宿主向当前模块注入的 `uni`（小程序等）；不可用时返回 `undefined`。
 */
function getModuleUniCandidate() {
  if (typeof uni === 'undefined' || uni == null || (typeof uni === "undefined" ? "undefined" : (0, _typeof2.default)(uni)) !== 'object') {
    return undefined;
  }
  return uni;
}
/**
 * H5 兜底：在 `globalThis` / `self` 不可用时尝试读取 `window`。
 *
 * 通过 `Function` 间接访问，避免 ESLint `no-restricted-globals` 对 `window` 标识符的限制；
 * 小程序等环境执行失败时返回 `undefined`。
 */
function getWindowObject() {
  try {
    var w = Function('return typeof window !== "undefined" ? window : undefined')();
    return w != null ? w : undefined;
  } catch (_a) {
    return undefined;
  }
}
/**
 * 安全获取全局对象。
 *
 * 支付宝 / 部分旧版小程序运行时未提供 `globalThis`，直接写 `globalThis` 会
 * `ReferenceError: globalThis is not defined`，导致 install 阶段整包崩溃。
 */
function getGlobalObject() {
  if (typeof globalThis !== 'undefined' && globalThis != null) {
    return globalThis;
  }
  if (typeof global !== 'undefined' && global != null) {
    return global;
  }
  if (typeof self !== 'undefined' && self != null) {
    return self;
  }
  var win = getWindowObject();
  if (win) return win;
  return {};
}
/**
 * 用字面量 `uni.方法` 引用拼出一个可用的 `uni` facade。
 *
 * uni-app 各端构建的 API 注入器仅识别字面量成员表达式 `uni.方法`（H5 → `@dcloudio/uni-h5`，
 * 小程序 / App 同理），动态 `u.方法` 不会被注入。这里对所需 API 逐个写字面量 `uni.方法`，
 * 使其被注入后收敛为一个对象供下游适配器使用。
 *
 * 仅在 `globalThis.uni` 与模块 `uni` 均不可用时作为兜底（典型：H5 发行摇树后 `window.uni`
 * 为 `{}` 空桩）。未经注入的环境下 `uni.方法` 读到空桩 / 未声明，拼不出方法时返回 undefined。
 */
function buildInjectedUniRuntime() {
  try {
    var out = {};
    var pick = function pick(name, fn) {
      if (typeof fn === 'function') out[name] = fn;
    };
    // 必须逐个写字面量 `(uni as ...).方法`（emit 后为 `uni.方法`），不可别名 / 循环，否则不会被注入。
    pick('getStorageSync', uni.getStorageSync);
    pick('setStorageSync', uni.setStorageSync);
    pick('removeStorageSync', uni.removeStorageSync);
    pick('getSystemInfoSync', uni.getSystemInfoSync);
    pick('getDeviceInfo', uni.getDeviceInfo);
    pick('getAppBaseInfo', uni.getAppBaseInfo);
    pick('getWindowInfo', uni.getWindowInfo);
    pick('getNetworkType', uni.getNetworkType);
    pick('request', uni.request);
    pick('onAppShow', uni.onAppShow);
    pick('offAppShow', uni.offAppShow);
    pick('onAppHide', uni.onAppHide);
    pick('offAppHide', uni.offAppHide);
    pick('onAppLaunch', uni.onAppLaunch);
    pick('offAppLaunch', uni.offAppLaunch);
    pick('getLaunchOptionsSync', uni.getLaunchOptionsSync);
    pick('addInterceptor', uni.addInterceptor);
    pick('removeInterceptor', uni.removeInterceptor);
    pick('getPushClientId', uni.getPushClientId);
    pick('getAccountInfoSync', uni.getAccountInfoSync);
    pick('onCreateVueApp', uni.onCreateVueApp);
    return Object.keys(out).length > 0 ? out : undefined;
  } catch (_e) {
    // 未注入且 `uni` 未声明（单测 / 极端环境）→ ReferenceError，兜底返回 undefined。
    return undefined;
  }
}
/**
 * 探测 `uni` 解析路径（不改变 `resolveUniRuntime` 行为，仅用于 debug 诊断）。
 */
function probeUniRuntime() {
  var globalThisAvailable = typeof globalThis !== 'undefined';
  var g = getGlobalObject();
  var globalUni = g.uni;
  var globalThisHasUni = globalUni != null && (0, _typeof2.default)(globalUni) === 'object';
  var globalThisUniStub = globalThisHasUni && !isUsableUniRuntime(globalUni);
  var moduleUni = getModuleUniCandidate();
  var moduleUniDefined = moduleUni != null;
  if (isUsableUniRuntime(globalUni)) {
    return {
      resolved: true,
      source: 'globalThis',
      globalThisHasUni: true,
      globalThisUniStub: false,
      moduleUniDefined: moduleUniDefined,
      globalThisAvailable: globalThisAvailable,
      uni: globalUni
    };
  }
  if (isUsableUniRuntime(moduleUni)) {
    return {
      resolved: true,
      source: 'module',
      globalThisHasUni: globalThisHasUni,
      globalThisUniStub: globalThisUniStub,
      moduleUniDefined: true,
      globalThisAvailable: globalThisAvailable,
      uni: moduleUni
    };
  }
  // globalThis / 模块 uni 均不可用（典型 H5 发行空桩）时，用注入 facade 兜底。
  var injectedUni = buildInjectedUniRuntime();
  if (isUsableUniRuntime(injectedUni)) {
    return {
      resolved: true,
      source: 'injected',
      globalThisHasUni: globalThisHasUni,
      globalThisUniStub: globalThisUniStub,
      moduleUniDefined: moduleUniDefined,
      globalThisAvailable: globalThisAvailable,
      uni: injectedUni
    };
  }
  return {
    resolved: false,
    source: 'none',
    globalThisHasUni: globalThisHasUni,
    globalThisUniStub: globalThisUniStub,
    moduleUniDefined: moduleUniDefined,
    globalThisAvailable: globalThisAvailable,
    uni: undefined
  };
}
/**
 * 返回与业务侧一致的 `uni` 运行时根对象；均不可用时返回 `undefined`。
 */
function resolveUniRuntime() {
  var probe = probeUniRuntime();
  return probe.resolved ? probe.uni : undefined;
}

/**
 * 公有版统一日志出口。
 *
 * 修复的私有版缺陷：
 *   - #19 `!!process.env.UNI_STAT_DEBUG` 在构建时若被替换为字符串 `"false"` 仍是 truthy。
 *     公有版严格使用 `=== 'true'` 判定，并允许在运行时通过 `setDebug()` 临时打开
 *     （供调试 / 灰度小流量验证）。
 *
 * 行为约定：
 *   - `debug` 受调试开关控制；其他 level 始终输出到对应的 `console.*`。
 *   - **Android / iOS 真机**：`TAG` 与正文拼成单条字符串，避免桥接丢弃第二参起。
 *   - **其它平台**：`console.*(TAG, ...args)`，对象保持原生传递。
 *
 * 兼容性：
 *   - 历史版本插件 define 误把 `process.env.UNI_STAT_DEBUG` 替换成布尔字面量
 *     （未 `JSON.stringify`），导致 dist 运行时该值为 `true`/`false` 而非 `'true'`/`'false'`。
 *     `isDebug()` 同时接受字符串 `'true'` 与布尔字面量 `true`，避免历史构建产物完全失效。
 */
var TAG = '[uni统计 2.0]';
var runtimeDebug;
/**
 * 是否屏蔽 info / warn / error。
 * `undefined`：自动——`NODE_ENV === 'test'` 时默认屏蔽，避免 Jest 用例预期失败路径刷屏。
 */
var muteNonDebug;
/**
 * 是否将日志合并为单行（Android / iOS 真机侧）。
 */
function preferSingleLineConsole() {
  return isAndroidOrIosRuntime();
}
/**
 * 是否为 App 或小程序运行在 **Android / iOS** 上（仅此类环境对对象参数做字符串化）。
 */
function isAndroidOrIosRuntime() {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  var raw = (_a = "app-plus") !== null && _a !== void 0 ? _a : '';
  var g = getGlobalObject();
  if (raw === 'app' || raw === 'app-plus' || raw === 'app-harmony') {
    var _n = (_d = (_c = (_b = g.plus) === null || _b === void 0 ? void 0 : _b.os) === null || _c === void 0 ? void 0 : _c.name) === null || _d === void 0 ? void 0 : _d.toLowerCase();
    if (!_n) return false;
    if (_n.includes('android')) return true;
    if (_n === 'ios' || _n.includes('iphone')) return true;
    return false;
  }
  if (raw.startsWith('mp-')) {
    try {
      var p = (_h = (_g = (_f = (_e = g.uni) === null || _e === void 0 ? void 0 : _e.getSystemInfoSync) === null || _f === void 0 ? void 0 : _f.call(_e)) === null || _g === void 0 ? void 0 : _g.platform) === null || _h === void 0 ? void 0 : _h.toLowerCase();
      return p === 'android' || p === 'ios';
    } catch (_j) {
      return false;
    }
  }
  return false;
}
/**
 * 在 Android/iOS 上将「对象类」参数转为可打印字符串；其余类型原样返回。
 */
function stringifyObjectArgForNative(value) {
  if (value === null || value === undefined) return value;
  if ((0, _typeof2.default)(value) !== 'object') return value;
  if (value instanceof Error) return "".concat(value.name, ": ").concat(value.message);
  return safeStringify(value);
}
/**
 * 将单段日志参数格式化为可拼进一行文本的片段（Android/iOS 单参输出用）。
 */
function formatLogArgForNativeConsole(value) {
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  if (typeof value === 'bigint') return String(value);
  if ((0, _typeof2.default)(value) === 'symbol') {
    try {
      return value.toString();
    } catch (_a) {
      return '?';
    }
  }
  if (typeof value === 'function') {
    var fn = value;
    return "[Function ".concat(fn.name || 'anonymous', "]");
  }
  if ((0, _typeof2.default)(value) === 'object') {
    if (value instanceof Error) return "".concat(value.name, ": ").concat(value.message);
    return safeStringify(value);
  }
  return String(value);
}
/**
 * 当前是否应屏蔽 info / warn / error（debug 仍由 `isDebug()` 单独控制）。
 */
function isNonDebugMuted() {
  if (muteNonDebug !== undefined) return muteNonDebug;
  return "development" === 'test';
}
/**
 * 测试 / CI 下临时恢复 warn 等输出（如断言 install 告警文案）。
 *
 * @param value `true` 屏蔽；`false` 允许；`undefined` 恢复为按 NODE_ENV 自动判定。
 */
function setMuteNonDebug(value) {
  muteNonDebug = value;
}
/**
 * 输出到 console：Android/iOS 真机整行单参；其余平台 `TAG` + 多参。
 */
function emitConsole(method, args) {
  if (method !== 'log' && isNonDebugMuted()) return;
  var fn = console[method];
  if (!preferSingleLineConsole()) {
    fn.call.apply(fn, [console, TAG].concat((0, _toConsumableArray2.default)(args)));
    return;
  }
  var mapped = isAndroidOrIosRuntime() ? args.map(stringifyObjectArgForNative) : args;
  if (mapped.length === 0) {
    fn.call(console, TAG);
    return;
  }
  var body = mapped.map(formatLogArgForNativeConsole).join(' ');
  fn.call(console, "".concat(TAG, " ").concat(body));
}
/**
 * 当前是否启用 debug 输出。优先级：
 *   1. `setDebug(value)` 显式设置过 → 直接返回。
 *   2. `process.env.UNI_STAT_DEBUG === 'true'` 或被构建期替换为布尔字面量 `true`
 *      （历史插件兼容路径）。
 */
function isDebug() {
  if (runtimeDebug !== undefined) return runtimeDebug;
  var v = false;
  return v === 'true' || v === true;
}
/**
 * 运行时切换 debug 开关；传 `undefined` 恢复为「按 process.env 判断」。
 */
function setDebug(value) {
  runtimeDebug = value;
}
var logger = {
  debug: function debug() {
    if (!isDebug()) return;
    // eslint-disable-next-line no-console
    for (var _len = arguments.length, args = new Array(_len), _key2 = 0; _key2 < _len; _key2++) {
      args[_key2] = arguments[_key2];
    }
    emitConsole('log', args);
  },
  info: function info() {
    for (var _len2 = arguments.length, args = new Array(_len2), _key3 = 0; _key3 < _len2; _key3++) {
      args[_key3] = arguments[_key3];
    }
    // eslint-disable-next-line no-console
    emitConsole('info', args);
  },
  warn: function warn() {
    for (var _len3 = arguments.length, args = new Array(_len3), _key4 = 0; _key4 < _len3; _key4++) {
      args[_key4] = arguments[_key4];
    }
    // eslint-disable-next-line no-console
    emitConsole('warn', args);
  },
  error: function error() {
    for (var _len4 = arguments.length, args = new Array(_len4), _key5 = 0; _key5 < _len4; _key5++) {
      args[_key5] = arguments[_key5];
    }
    // eslint-disable-next-line no-console
    emitConsole('error', args);
  },
  setDebug: setDebug,
  isDebug: isDebug,
  setMuteNonDebug: setMuteNonDebug
};

/**
 * 公有版本地存储抽象（重写自私有版 `utils/db.js`）。
 *
 * 修复的私有版缺陷：
 *   - #14 `dbRemove` 第二段 `data = uni.getStorageSync(...)` 无 `|| {}` 兜底导致 NPE。
 *   - #18 每次 get/set/remove 都做 2~3 次 storage IO（read-modify-write），
 *         公有版改为「按 key 独立存储 + 内存缓存」，每次操作只 1 次同步 IO。
 *
 * 关键能力（供 Phase 4 缺陷 #5 修复使用）：
 *   - `safeRead`：读取失败时返回 `{ ok: false }` 而不是 `undefined`，调用方据此区分
 *     "key 不存在 / storage 异常"，避免老用户被 lvts=0 误判为新用户。
 *
 * 命名空间：所有 key 自动加前缀 `UNI_STAT_DATA:<appid>:`；`<appid>` 取
 * `process.env.UNI_APP_ID`，缺失时退化为 `default`。
 *
 * 注意：本模块依赖 `uni.{getStorageSync,setStorageSync,removeStorageSync}`，
 * 解析规则见 `infra/uniRuntime.ts`（含小程序注入路径）。
 * 测试中通过 `helpers/mockUni` 注入。
 */
/**
 * 公有版命名空间前缀，遵循公司内部统一规范 `UNI_STAT_DATA:<appid>:<key>`。
 *
 * 私有版（旧）使用 `$$STAT__DBDATA:<appid>` 作为单一聚合 key；这里**不再**使用旧前缀，
 * 仅在 Phase 4 `domain/migration` 中通过显式只读 API 读取一次老聚合数据并拆解到新前缀，
 * 保证平滑迁移；除迁移路径外，新代码全部写入 `UNI_STAT_DATA:` 命名空间。
 */
var NAMESPACE_ROOT = 'UNI_STAT_DATA';
/** 仅供迁移层读取老数据用：私有版聚合 key 的前缀。 */
var LEGACY_NAMESPACE_ROOT = '$$STAT__DBDATA';
/**
 * 内存缓存。值语义：
 *   - 命中且非 undefined → cache 中的真实值
 *   - 命中且 undefined   → 已经主动 `remove` 或确认 storage 中不存在
 *   - 未命中              → 还没读过 storage
 */
var cache = new Map();
/** 已知存在过的全部完整 key（用于 `clearNamespace`）。 */
var knownKeys = new Set();
/**
 * 拼装命名空间下的完整 key。
 */
function fullKey(key) {
  var appid = "__UNI__69B0F58" || false;
  return "".concat(NAMESPACE_ROOT, ":").concat(appid, ":").concat(key);
}
/**
 * 取真实 uni 对象。剥离到函数里，便于测试用 mockUni 替换后立即生效。
 */
function getUni$a() {
  var raw = resolveUniRuntime();
  var u = raw != null && (0, _typeof2.default)(raw) === 'object' ? raw : undefined;
  if (!u || typeof u.getStorageSync !== 'function') {
    throw new Error('[uni统计 2.0] uni storage API is not available');
  }
  return u;
}
/**
 * 获取一个 key 的值。
 *
 * @returns 命中返回值；未命中或 storage 异常返回 `undefined`（无法区分两种情况，
 *          需要区分时请使用 `safeRead`）。
 */
function get(key) {
  var fk = fullKey(key);
  if (cache.has(fk)) return cache.get(fk);
  try {
    var raw = getUni$a().getStorageSync(fk);
    // uni 规范：未命中返回空字符串
    if (raw === '' || raw === null || raw === undefined) {
      cache.set(fk, undefined);
      return undefined;
    }
    cache.set(fk, raw);
    knownKeys.add(fk);
    return raw;
  } catch (_a) {
    return undefined;
  }
}
/**
 * 安全读取：明确区分「未命中 / 读异常」。
 *
 * @returns
 *   - `{ ok: true, value }`：成功读取（value 可能为 undefined 表示 key 不存在）。
 *   - `{ ok: false, value: undefined }`：storage 抛错；调用方应使用上次内存值兜底，
 *     **绝不**直接退化为 0 / null（否则会复现缺陷 #5：老用户被误判为新用户）。
 */
function safeRead(key) {
  var fk = fullKey(key);
  if (cache.has(fk)) return {
    ok: true,
    value: cache.get(fk)
  };
  try {
    var raw = getUni$a().getStorageSync(fk);
    if (raw === '' || raw === null || raw === undefined) {
      cache.set(fk, undefined);
      return {
        ok: true,
        value: undefined
      };
    }
    cache.set(fk, raw);
    knownKeys.add(fk);
    return {
      ok: true,
      value: raw
    };
  } catch (_a) {
    return {
      ok: false,
      value: undefined
    };
  }
}
/**
 * 写入一个 key。`undefined` 视为删除（与私有版语义对齐）。
 *
 * 失败策略：先更新缓存，再写 storage；storage 抛错时不回滚缓存，
 * 由调用方决定是否补偿（视调用方场景而定，热路径不应阻塞）。
 */
function set(key, value) {
  var fk = fullKey(key);
  if (value === undefined) {
    remove(key);
    return;
  }
  cache.set(fk, value);
  knownKeys.add(fk);
  try {
    getUni$a().setStorageSync(fk, value);
  } catch (_a) {
    // 缓存已更新，吞掉异常；调用方如需感知请使用 try/catch 显式包裹。
  }
}
/**
 * 删除一个 key。
 */
function remove(key) {
  var fk = fullKey(key);
  cache.set(fk, undefined);
  try {
    getUni$a().removeStorageSync(fk);
  } catch (_a) {
    // 同 set：忽略 storage 异常，缓存已置空。
  }
}
/**
 * 批量读：返回 `Record<key, value>`，未命中 / 异常的 key 取值为 `undefined`。
 */
function batchGet(keys) {
  var out = {};
  var _iterator = _createForOfIteratorHelper(keys),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var k = _step.value;
      out[k] = get(k);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return out;
}
/**
 * 批量写：逐个 `set`，等价于循环调用，便于调用侧聚合。
 */
function batchSet(entries) {
  for (var _i = 0, _Object$keys = Object.keys(entries); _i < _Object$keys.length; _i++) {
    var k = _Object$keys[_i];
    set(k, entries[k]);
  }
}
/**
 * 清除当前 appid 命名空间下、自模块加载以来访问过的所有 key。
 *
 * 注意：受限于 uni storage 不一定支持 `getStorageInfoSync`，本函数只清理
 * 「本模块写入或读取过的 key」；未触达过的历史脏数据需要调用方显式处理。
 */
function clearNamespace() {
  var uni;
  try {
    uni = getUni$a();
  } catch (_a) {
    // uni 不可用：仅清缓存，无法清持久化
  }
  for (var _i2 = 0, _Array$from = Array.from(knownKeys); _i2 < _Array$from.length; _i2++) {
    var fk = _Array$from[_i2];
    try {
      uni === null || uni === void 0 ? void 0 : uni.removeStorageSync(fk);
    } catch (_b) {
      // 单 key 失败不影响其他 key 的清理
    }
    cache.set(fk, undefined);
  }
  knownKeys.clear();
}
/**
 * 仅供单测使用：清空内部缓存与 knownKeys 索引，让模块"像刚加载"一样。
 *
 * 单测必须在每个用例之间调用，否则会跨用例泄漏缓存状态。
 */
function __resetCache() {
  cache.clear();
  knownKeys.clear();
}
var storage = {
  get: get,
  set: set,
  remove: remove,
  safeRead: safeRead,
  batchGet: batchGet,
  batchSet: batchSet,
  clearNamespace: clearNamespace,
  __resetCache: __resetCache
};

/**
 * 访问字段 `fvts / lvts / tvc` 状态机。**专项修复缺陷 #5：lvts=0 老用户被误判为新用户。**
 *
 * 私有版（`utils/pageTime.js`）的副作用链：
 *   1. `get_first_visit_time` 在写 fvts 时主动 `dbRemove(LAST_VISIT_TIME_KEY)`
 *      → 第 1 次启动结束 storage 中 lvts 为空。
 *   2. `get_last_visit_time` 在读时立即 `dbSet(LAST_VISIT_TIME_KEY, get_time())`
 *      → 把 "上一次" 当成 "本次"，下次启动读出来已是当前时间。
 *   3. 写入早于上报，上报失败时无法回滚，下次启动状态错乱。
 *
 * 公有版严格契约：
 *   1. 老用户三段拆分：`loadVisitSnapshot()` 纯读、`buildVisitFields()` 仅生成本次待写、
 *      `commitVisitOnAck()` 在上报 ack 后才落 storage（仅推进 lvts，永不主动清 lvts）。
 *   2. **新用户首条 lt=1 例外（保证"一生只计一次新增"）**：本条仍上报 `lvts=0`，但
 *      `buildVisitFields` 会**立即**把基线 `fvts/lvts/tvc=now/now/1` 落库（对齐私有版
 *      `get_last_visit_time` 的"读即写"）。这样本进程后续续会话、以及下次冷启动都会读到
 *      `lvts=now`（非 0），不再被重复计为新增；首条即便上报失败也已由 retry 暂存重试，
 *      不会丢失这唯一一次新增信号。**唯有卸载应用 / 清空缓存**清掉基线后才会重新计一次。
 *   3. `loadVisitSnapshot` 区分 "key 不存在" 与 "storage 异常"：
 *      - 不存在 → `lvts=0`，按新用户路径走（Yes new user）。
 *      - 异常   → 内存有上次 snapshot 时复用之；首次启动且异常 → fallback `lvts=0`，
 *        但**记录** `degraded=true`，上层可决定是否仍上报（Phase 5 collector 用）。
 *   4. 同一进程内只允许一次 `buildVisitFields`；后续 cst=2/3 触发的新会话 lt=1
 *      调用 `buildVisitFieldsForSessionRenewal`，复用 committed / lastBuilt 推进 tvc，
 *      并保证 lvts 仍随 lt=1 上行（缺失会被服务端误判为新用户）。
 *
 * 与 `pipeline/collector.ts` 的契约见 `05-公有版重构开发计划.md` §4.1.5。
 */
var KEY_FVTS = 'visit:fvts';
var KEY_LVTS = 'visit:lvts';
var KEY_TVC = 'visit:tvc';
var EMPTY_SNAPSHOT = {
  fvts: 0,
  lvts: 0,
  tvc: 0,
  isNewUser: true,
  degraded: false
};
/** 启动后通过 `loadVisitSnapshot` 写入；后续 build/commit 均基于此推进。 */
var loaded = null;
/** `buildVisitFields` 生成；`commitVisitOnAck` 落库后清空。 */
var pending = null;
/** cst=2/3 新会话 lt=1 生成；`commitVisitOnAck` 落库后清空。 */
var pendingRenewal = null;
/** `commitVisitOnAck` 落库后写入；同进程内 cst=2/3 后续事件复用此 snapshot。 */
var committed = null;
/**
 * 本进程内最近一次 `buildVisitFields` 的产出。即使 pending 已被 commit / rollback 清空，
 * 仍保留这份，用于：
 *   - cst=2/3 复用同一份字段（参见 T5/T6）。
 *   - 拦截同进程二次 `buildVisitFields` 误调（warn 后返回此值，不再生成新值）。
 */
var lastBuilt = null;
/** 同进程内 `buildVisitFields` 只允许调用一次（缺陷 #5 修复点之一）。 */
var buildCalledInProcess = false;
/**
 * 转 number（兼容历史 storage 中 string 形式的时间戳）。
 *
 * 异常 / NaN / 负数一律视为 0；
 * 这里保守不抛错，因为读流程要保证不让"脏数据"中断采集链路。
 */
function toNum(v) {
  if (typeof v === 'number' && Number.isFinite(v) && v >= 0) return v;
  if (typeof v === 'string' && v.length > 0) {
    var _n2 = Number(v);
    if (Number.isFinite(_n2) && _n2 >= 0) return _n2;
  }
  return 0;
}
/**
 * snapshot 是否「确实是一台全新设备」：三字段全 0。
 *
 * 用于消费 `degraded`：storage 读取异常时 `lvts` 会退化为 0 而误判 `isNewUser=true`。
 * 若此时 `fvts/tvc` 仍读到非 0（说明是老用户、只是 lvts 这一项读失败），就**不能**当新增，
 * 也不能落库覆盖真实持久值；只有三字段都为 0 才是可信的全新设备。
 */
function isLikelyFreshDevice(snap) {
  return snap.fvts === 0 && snap.lvts === 0 && snap.tvc === 0;
}
/**
 * 是否为「可信的新用户」：非 degraded 直接信任 `isNewUser`；degraded 时仅当三字段全 0
 * （`isLikelyFreshDevice`）才信任，否则视为「读失败的老用户」，走老用户兜底路径。
 */
function isTrustworthyNewUser(snap) {
  if (!snap.isNewUser) return false;
  return !snap.degraded || isLikelyFreshDevice(snap);
}
/**
 * 从 storage 读取 snapshot。**纯读，无副作用**（spy `storage.set` 必须 not.toHaveBeenCalled）。
 *
 * 异常处理：
 *   - 三个 key 任意一个 `safeRead.ok=false` → degraded=true。
 *   - 后续读到值仍写 snapshot；调用方应根据 `degraded` 决策是否上报。
 */
function loadVisitSnapshot() {
  var fvtsR = storage.safeRead(KEY_FVTS);
  var lvtsR = storage.safeRead(KEY_LVTS);
  var tvcR = storage.safeRead(KEY_TVC);
  var degraded = !fvtsR.ok || !lvtsR.ok || !tvcR.ok;
  var fvts = toNum(fvtsR.value);
  var lvts = toNum(lvtsR.value);
  var tvc = toNum(tvcR.value);
  var snapshot = {
    fvts: fvts,
    lvts: lvts,
    tvc: tvc,
    isNewUser: lvts === 0,
    degraded: degraded
  };
  if (degraded) {
    var likelyFresh = fvts === 0 && lvts === 0 && tvc === 0 && snapshot.isNewUser;
    if (!likelyFresh) {
      logger.warn('[uni统计 2.0] visit snapshot degraded; some storage keys read failed');
    }
  }
  loaded = snapshot;
  return snapshot;
}
/**
 * 取已加载的 snapshot；未调用过 `loadVisitSnapshot` 时返回 EMPTY。
 *
 * 这里不主动调 `loadVisitSnapshot`，避免在错误时机产生隐式 IO；
 * collector 必须在启动时显式 load 一次。
 */
function ensureLoaded() {
  if (!loaded) loaded = EMPTY_SNAPSHOT;
  return loaded;
}
/**
 * 新用户首条 lt=1 的**乐观落库**：立即把基线 `fvts/lvts/tvc=now/now/1` 写入 storage，
 * 并把内存 `loaded`/`committed` 刷新为"非新用户"基线。
 *
 * 目的：保证一台设备一生只上报一次 `lvts=0`（=只计一次新增）。对齐私有版
 * `get_first_visit_time`/`get_last_visit_time` 的"读即写"语义。
 *
 * 与 ack-commit 的关系：
 *   - 首条 lt=1 仍按 `lvts=0` 上报（在 `buildVisitFields` 里单独构造 pending 返回）；
 *     即便该条上报失败，也已由 `pipeline/retry` 暂存重试，唯一一次新增信号不丢。
 *   - 本进程后续续会话（`buildVisitFieldsForSessionRenewal`）命中 `committed` → lvts=now（非 0）；
 *     下次冷启动 `loadVisitSnapshot` 读到 storage 里的 lvts=now → `isNewUser=false`。
 *   - 唯有卸载应用 / 清空缓存清掉基线后，才会重新计一次新增。
 */
function persistNewUserBaseline(now) {
  storage.set(KEY_FVTS, now);
  storage.set(KEY_LVTS, now);
  storage.set(KEY_TVC, 1);
  var baseline = {
    fvts: now,
    lvts: now,
    tvc: 1,
    isNewUser: false,
    degraded: false
  };
  loaded = baseline;
  committed = baseline;
}
/**
 * 生成本次启动要上报的 fvts/lvts/tvc 三元组。
 *
 * 推进规则：
 *   - 新用户（loaded.isNewUser）：本次上报 fvts=now, lvts=0（0 表示新增），tvc=1；
 *     **同时立即落库基线**（见 `persistNewUserBaseline`），确保后续不再重复计新增。
 *   - 老用户：**不写 storage**；fvts 维持 loaded.fvts；lvts 上报 loaded.lvts（"上一次"，
 *     不是 now）；tvc=loaded.tvc+1；真正落库由 `commitVisitOnAck` 在 ack 后推进。
 *
 * 注意：同一进程内只允许调用一次（参考 `domain/session` 设计）；cst=2/3 新会话应走
 * `buildVisitFieldsForSessionRenewal`。这里通过 `buildCalledInProcess` 哨兵防止误用，
 * 二次调用返回与首次相同的结果但发出 warn，便于排查上层 collector bug。
 */
function buildVisitFields(now) {
  var snap = ensureLoaded();
  if (buildCalledInProcess && lastBuilt) {
    logger.warn('[uni统计 2.0] buildVisitFields() called twice in same process; returning cached fields');
    return Object.assign({}, lastBuilt);
  }
  buildCalledInProcess = true;
  if (isTrustworthyNewUser(snap)) {
    pending = {
      fvts: now,
      lvts: 0,
      tvc: 1,
      now: now
    };
    persistNewUserBaseline(now);
  } else if (snap.isNewUser) {
    // degraded 且非全新设备：lvts 读失败被误当 0。按老用户兜底，**不**上报 lvts=0、
    // **不**落库基线（storage 不可靠），避免新增虚高与覆盖真实持久值。
    logger.warn('[uni统计 2.0] visit degraded: lvts 读取失败但检测到历史数据，按老用户处理以避免新增虚高');
    var fvts = snap.fvts > 0 ? snap.fvts : now;
    pending = {
      fvts: fvts,
      lvts: fvts,
      tvc: snap.tvc + 1,
      now: now
    };
  } else {
    pending = {
      fvts: snap.fvts,
      lvts: snap.lvts,
      tvc: snap.tvc + 1,
      now: now
    };
  }
  lastBuilt = {
    fvts: pending.fvts,
    lvts: pending.lvts,
    tvc: pending.tvc
  };
  return Object.assign({}, lastBuilt);
}
/**
 * 为 cst=2/3 新会话 lt=1 生成本次要上报的 visit 字段（**不写 storage**）。
 *
 * 与私有版 `sendReportRequest` 对齐：后台/前台超时触发的新会话仍携带 fvts/lvts/tvc，
 * 避免 lvts 缺失被服务端按新用户入库。
 *
 * 推进规则：
 *   - 已有 committed：fvts 不变，lvts 上报 committed.lvts，tvc=committed.tvc+1。
 *   - 冷启动 lt=1 尚未 ack：复用 lastBuilt，不重复递增 tvc。
 *   - 兜底读 loaded snapshot，逻辑同 buildVisitFields 的老用户路径。
 */
function buildVisitFieldsForSessionRenewal(now) {
  var fvts;
  var lvts;
  var tvc;
  if (committed) {
    fvts = committed.fvts;
    lvts = committed.lvts;
    tvc = committed.tvc + 1;
  } else if (lastBuilt) {
    fvts = lastBuilt.fvts;
    // 防御：新用户冷启首条 lt=1（lvts=0）尚未 ack 时，本进程后续续会话不能再上报 lvts=0，
    // 否则同一新设备被重复计新增。此时用"本次启动时间"(=fvts) 作为上一次访问时间。
    // 正常路径下 buildVisitFields 已落库基线并置 committed，会走上面的 committed 分支。
    lvts = lastBuilt.lvts !== 0 ? lastBuilt.lvts : lastBuilt.fvts;
    tvc = lastBuilt.tvc;
  } else {
    var snap = ensureLoaded();
    if (isTrustworthyNewUser(snap)) {
      // 续会话成为本进程首条 lt=1 且命中新用户（罕见：未走过冷启 build）：本条仍按
      // lvts=0 计一次新增，并立即落库基线，保证只计一次。
      fvts = now;
      lvts = 0;
      tvc = 1;
      persistNewUserBaseline(now);
    } else if (snap.isNewUser) {
      // degraded 且非全新设备：按老用户兜底，不上报 lvts=0、不落库基线。
      fvts = snap.fvts > 0 ? snap.fvts : now;
      lvts = fvts;
      tvc = snap.tvc + 1;
    } else {
      fvts = snap.fvts;
      lvts = snap.lvts;
      tvc = snap.tvc + 1;
    }
  }
  pendingRenewal = {
    fvts: fvts,
    lvts: lvts,
    tvc: tvc,
    now: now
  };
  return {
    fvts: fvts,
    lvts: lvts,
    tvc: tvc
  };
}
/**
 * 上报 ack 成功后落库。
 *
 * 实际写入：
 *   - 新用户：`fvts=now, lvts=now, tvc=1`（本次启动既是首装也是上一次）。
 *   - 老用户：`fvts` 不变，`lvts=now`（注意：不是 pending.lvts，是 commit 时的 now），`tvc=pending.tvc`。
 *
 * pending 为空 / commit 重复调用一律 noop（保持幂等，便于 collector 重试逻辑）。
 */
function commitVisitOnAck(now) {
  if (pending) {
    var snap = ensureLoaded();
    var _newFvts = snap.fvts === 0 ? now : snap.fvts;
    var _newLvts = now;
    var _newTvc = pending.tvc;
    storage.set(KEY_FVTS, _newFvts);
    storage.set(KEY_LVTS, _newLvts);
    storage.set(KEY_TVC, _newTvc);
    committed = {
      fvts: _newFvts,
      lvts: _newLvts,
      tvc: _newTvc,
      isNewUser: false,
      degraded: false
    };
    loaded = committed;
    pending = null;
    return;
  }
  if (!pendingRenewal) return;
  var newFvts = pendingRenewal.fvts;
  var newLvts = now;
  var newTvc = pendingRenewal.tvc;
  storage.set(KEY_FVTS, newFvts);
  storage.set(KEY_LVTS, newLvts);
  storage.set(KEY_TVC, newTvc);
  committed = {
    fvts: newFvts,
    lvts: newLvts,
    tvc: newTvc,
    isNewUser: false,
    degraded: false
  };
  loaded = committed;
  pendingRenewal = null;
}
/**
 * 上报失败回滚：清掉 pending，下次再 build 仍基于 loaded snapshot 推进。
 *
 * **不**重置 `buildCalledInProcess`：同一进程内即使首批失败，也不允许"重新"再造一份
 * fvts/lvts 上报，避免污染。失败的批次应由 `pipeline/retry` 负责持久化重试。
 */
function rollbackPendingVisit() {
  pending = null;
  pendingRenewal = null;
}

/**
 * 入口页（entry page）记忆与 `iey / ppiey` 计算。
 *
 * 设计文档：`03-公有版架构设计.md` §4 与 `04-字段字典与平台获取矩阵.md`。
 *
 * 上行出口：
 *   - **仅 `lt=11` 携带 `iey` / `ppiey`（0/1）**；`lt=1` / `lt=3` 等事件不含入口字段。
 * 字段含义（`lt=11` 在**下一页 onShow** 采集，描述**刚离开的上一页**）：
 *   - `iey`：离开页是否为本会话**首次离开的入口页**（会话内仅第一次离开入口路由为 1）。
 *   - `ppiey`：`urlref` 指向页是否仍为**有效入口**（同上，循环回到入口后再离开不算）。
 *
 * 写入时机（`markEntryPage` 仅维护「本会话入口 path」，供 `isEntry` 与 `lt=11` 使用）：
 *   - 新会话：`clearEntry()` 后立刻 `markEntryPage(route)`（launch / app_show / 首个 page_show），
 *     使首屏/恢复后当前页成为本会话登记入口。
 *   - 同一会话内仅首个 route 生效（一会话一 entry）；后续 `markEntryPage` noop。
 *
 * 模块**不持有** lastRoute；ppiey 由调用方传入"上一页"，避免和 `adapter/route` 的
 * 当前路由职责耦合。
 */
var KEY_ENTRY = 'session:entryRoute';
var cached$3;
/** 本会话是否已离开过登记入口（离开后循环回入口不再计 iey/ppiey）。 */
var entryDeparted = false;
/**
 * 标记当前页为入口页。
 *
 * 行为：
 *   - 已存在 entry 时直接 noop（保证一会话一 entry）。
 *   - route 为空字符串 / undefined 时 noop（不污染 storage）。
 */
function markEntryPage(route) {
  if (!route) return;
  var existing = getEntryRoute();
  if (existing) return;
  storage.set(KEY_ENTRY, route);
  cached$3 = route;
}
/**
 * 当前会话的入口路径；从内存优先取，未命中读 storage。
 */
function getEntryRoute() {
  if (cached$3 !== undefined) return cached$3 || undefined;
  var r = storage.safeRead(KEY_ENTRY);
  if (!r.ok) return undefined;
  if (typeof r.value === 'string' && r.value.length > 0) {
    cached$3 = r.value;
    return r.value;
  }
  // 标注已查过，避免下次再 IO
  cached$3 = '';
  return undefined;
}
/**
 * 当前路径是否为入口页。
 *
 * route 为空时返回 false；尚未 mark 时返回 false（不会把"未知"误判为入口）。
 */
function isEntry(route) {
  if (!route) return false;
  var entry = getEntryRoute();
  return entry === route;
}
/**
 * 当前路径是否仍按入口参与 `iey` / `ppiey` 计算。
 *
 * 与 `isEntry` 区别：用户首次离开登记入口后，即使再次导航回同一路由也不再视为入口。
 */
function isEntryForIey(route) {
  if (entryDeparted) return false;
  return isEntry(route);
}
/**
 * 标记本会话已离开登记入口；后续同路由访问不再产生 `iey=1` / `ppiey=1`。
 */
function markEntryDeparted() {
  entryDeparted = true;
}
/**
 * session 切换时调用：清掉 entry，等待新会话第一次 pageShow 重新登记。
 */
function clearEntry() {
  cached$3 = '';
  entryDeparted = false;
  storage.remove(KEY_ENTRY);
}

/**
 * pages.json 导航栏标题解析（ttpj 数据源）。
 *
 * 与私有版 `utils/pageInfo.js` 对齐，按 Vue 版本分两套构建期数据源：
 *   - VUE3：`uni:stat` 插件注入 `process.env.UNI_STAT_TITLE_JSON`（JSON 字符串）；
 *   - VUE2：`require('uni-pages?{"type":"style"}')` 在应用打包阶段解析 pages.json（公有版 dist
 *     拷贝进 Vue2 工程后无法依赖 define 注入，须与私有版同路径）。
 *
 * 运行时 `getPagesJsonNavigationTitle` 等价私有版 `get_page_name`。
 */
/** VUE3 懒加载缓存；`undefined` 表示尚未解析。 */
var titleMapCache;
/**
 * VUE2 构建期：由 `uni-pages` 虚拟模块解析出的 path → title 表（模块加载时即确定）。
 */

function buildVue2TitleMapFromUniPages() {
  var titleMap = {};
  try {
    // eslint-disable-next-line no-restricted-globals
    var pagesTitle = __webpack_require__(/*! uni-pages?{"type":"style"} */ 60).default;
    var pagesData = pagesTitle === null || pagesTitle === void 0 ? void 0 : pagesTitle.pages;
    if (!pagesData || (0, _typeof2.default)(pagesData) !== 'object') return titleMap;
    for (var path in pagesData) {
      var style = pagesData[path];
      var navigationBar = style.navigationBar;
      var titleText = style.navigationBarTitleText || style.defaultTitle || (navigationBar === null || navigationBar === void 0 ? void 0 : navigationBar.titleText) || '';
      if (titleText) {
        titleMap[path] = titleText;
      }
    }
  } catch (_a) {
    // uni-pages 不可用时（单测、非 uni 打包上下文）保持空表
  }
  return titleMap;
}
var vue2TitleMap = buildVue2TitleMapFromUniPages();

/**
 * VUE3：解析并缓存 `UNI_STAT_TITLE_JSON`；解析失败或缺失时得到空表，避免重复 JSON.parse。
 */

/**
 * 取当前编译目标下的标题映射表。
 */
function getTitleMap() {
  var map = {};
  map = vue2TitleMap;
  return map;
}
/**
 * 按当前页路由取 pages.json 中的导航栏标题，供 `setConfigTitle` → 上行 `ttpj`。
 *
 * @param routePath `getCurrentRoute()` 的典型返回值（一般无前导 `/`）；允许含 query。
 * @returns 未配置或查找不到时返回空串（与私有版 `get_page_name` 一致）。
 */
function getPagesJsonNavigationTitle(routePath) {
  if (!routePath || typeof routePath !== 'string') return '';
  var pathOnly = routePath.split('?')[0].trim();
  if (!pathOnly) return '';
  var map = getTitleMap();
  var result = '';
  var direct = map[pathOnly];
  result = typeof direct === 'string' && direct.length > 0 ? direct : '';
  return result;
}

/**
 * 导航栏标题内存状态。
 *
 * 私有版 `Stat._navigationBarTitle = { page, config, report }` 三段被分散维护：
 *   - `page`：拦截 `uni.setNavigationBarTitle` → `ttn`；
 *   - `config`：构建期注入的 pages.json 映射，运行时由 `getPagesJsonNavigationTitle(route)`（等价私有版 `get_page_name`）在每次 `onShow` 写入 → `ttpj`；
 *   - `report`：`uni.report('title', value)` / `StatApp.report('title')` → `ttc`。
 *
 * 公有版集中到 `domain/title.ts`，对外仅暴露 setter / getter / clearForRoute；
 * statData 拼装时通过 `getCurrentTitle()` 一次性读出，**不再**和拦截器/路由耦合。
 */
var state$2 = {
  page: '',
  config: '',
  report: ''
};
/**
 * 由拦截器在 `setNavigationBarTitle.invoke` 时调用。
 *
 * @param title 用户设置的标题；非字符串视为空串，避免污染上行 ttn。
 */
function setPageTitle(title) {
  state$2.page = typeof title === 'string' ? title : '';
}
/**
 * 由 collector / runtime 在 onPageShow 时写入 pages.json 配置标题。
 */
function setConfigTitle(title) {
  state$2.config = typeof title === 'string' ? title : '';
}
/**
 * 业务通过 `uni.report('title', value)` 写入；与私有版 `sendEvent('title')` 行为一致。
 */
function setReportTitle(title) {
  state$2.report = typeof title === 'string' ? title : '';
}
/**
 * 取当前 title 三元组的浅拷贝；statData.builder 在拼装 ttn/ttpj/ttc 时调用。
 */
function getCurrentTitle() {
  return {
    ttn: state$2.page,
    ttpj: state$2.config,
    ttc: state$2.report
  };
}
/**
 * 切换页面时清掉 page 维度的 title（config / report 由各自 setter 控制）。
 */
function clearPageTitle() {
  state$2.page = '';
}

/**
 * 时间相关基础设施。
 *
 * 设计要点：
 *   1. 单元统一：`Sec` 后缀代表秒级；`Ms` 后缀代表毫秒级。任何函数签名都禁止"参数与
 *      返回值单元不一致"，避免私有版长期存在的"秒/毫秒混用"问题。
 *   2. 全部走 `Date.now()`，不走 `new Date().getTime()`，便于 jest fake timers / mock。
 */
/**
 * 当前毫秒级时间戳。用于上报 jitter / 节流定时器等内部计算。
 */
function nowMs() {
  return Date.now();
}
/**
 * 当前秒级时间戳。用于 statData 上行字段（`t / fvts / lvts / sst` 等）。
 */
function nowSec() {
  return Math.floor(Date.now() / 1000);
}
/**
 * 将「离开页 / 后台前当前页」停留时长（秒）钳到与私有版 `get_residence_time` 一致：
 * 差值小于 1 秒时按 1 秒上报（`residenceTime &lt; 1 ? 1 : residenceTime`）。
 *
 * @param deltaSec 非负停留秒数优先；传入负数时视为 0 再钳制。
 */
function clampUrlrefStaySec(deltaSec) {
  var d = deltaSec > 0 ? deltaSec : 0;
  return d < 1 ? 1 : d;
}

/**
 * 平台标识适配。
 *
 * 私有版 `pageInfo.js#get_platform_name` 的能力等价物，但做了三点改进：
 *   1. 类型化：返回受控 `Platform` 联合，禁止把陌生平台直接透传出去。
 *   2. 拆出 `getRawPlatform()`：返回 `process.env.UNI_PLATFORM` 原值，便于 adapter 内部
 *      做"小程序基础库分支"判断，而无需重复读 env。
 *   3. `isApp / isMp / isH5 / isNvue` 一次实现，调用方不再四处 `if (platform === 'n')`。
 *
 * 上行字段约定：
 *   - `ut` = `getPlatform()`（宿主类型：wx / h5 / n …）。
 *   - `p` = 运行设备操作系统（与私有版 `report.js` 中 `sys.platform` 语义一致），由
 *     `normalizeStatOsP()` 从 `getSystemInfo` 合并结果解析，**不得**再用仅读 `plus` 的
 *     `getClientOs()` 填小程序（否则恒为 `unknown` → 空串）。
 *   - `getClientOs()`：保留为 App 端粗分字母 'a' / 'i' / 'h'（历史逻辑），与 `p` 无强绑定。
 *
 * 注意：本模块严禁缓存平台判定结果到模块级常量。`process.env.UNI_PLATFORM` 在 SSR 与
 * 单测中可能被运行时切换；缓存会让多端测试串味。
 */
/**
 * 将 uni 系统信息中的 `platform` / `osName` / `system` 归一为上行 `p`。
 *
 * 与私有版 `report.js`（`sys.platform` → `a|i|h`）数据源一致，但输出采用完整单词，
 * 并覆盖 H5 桌面端（windows / macos / linux）。小程序依赖 `getDeviceInfo` 等合并后的
 * `platform`（如 `ios` / `android`）；`devtools` 无有效机型时再退 `system` / `osName`。
 *
 * @param info 来自 `mergedSystemInfo()` 的字段子集；均可缺省。
 * @returns 小写 OS 名；无法判断时返回空串。
 */
function normalizeStatOsP(info) {
  var _a, _b, _c, _d, _e;
  var fromToken = function fromToken(raw) {
    var s = raw.toLowerCase().trim();
    if (!s) return '';
    if (s === 'devtools') return '';
    if (s === 'android') return 'android';
    if (s === 'ios' || s === 'iphone') return 'ios';
    if (s.includes('android')) return 'android';
    if (s.includes('iphone') || s === 'iphone os' || /\bios\b/.test(s)) return 'ios';
    if (s.includes('harmony') || s === 'ohos' || s === 'openharmony') return 'harmonyos';
    if (s.includes('windows') || s === 'windows_nt') return 'windows';
    if (s === 'mac' || s === 'darwin' || s.includes('mac os') || s === 'macos') return 'macos';
    if (s.includes('linux') && !s.includes('android')) return 'linux';
    return '';
  };
  var p0 = fromToken((_a = info.platform) !== null && _a !== void 0 ? _a : '');
  if (p0) return p0;
  var p1 = fromToken((_b = info.osName) !== null && _b !== void 0 ? _b : '');
  if (p1) return p1;
  var sys = ((_c = info.system) !== null && _c !== void 0 ? _c : '').toLowerCase();
  if (sys.includes('android')) return 'android';
  if (sys.includes('iphone') || /\bios\b/.test(sys)) return 'ios';
  if (sys.includes('harmony') || sys.includes('ohos')) return 'harmonyos';
  if (sys.includes('windows')) return 'windows';
  if (sys.includes('mac os') || sys.includes('darwin')) return 'macos';
  if (sys.includes('linux')) return 'linux';
  var plus = getGlobalObject().plus;
  var p2 = fromToken((_e = (_d = plus === null || plus === void 0 ? void 0 : plus.os) === null || _d === void 0 ? void 0 : _d.name) !== null && _e !== void 0 ? _e : '');
  if (p2) return p2;
  return '';
}
/**
 * 与私有版 `pageInfo.js#get_platform_name` 中 `aliArr.reverse().join('')` 等价：
 * 得到 uni-app 注入的「阿里系小程序」`UNI_PLATFORM` 原始键。
 *
 * 苹果审核会扫描源码中的敏感品牌连续词，故**禁止**在字面量中直接写出完整键名；
 * 仅通过片段拼接构造（`mp-` + `ali` + `p` + `a` + `y` 逆序拼接）。
 */
function uniPlatformMpAliRaw() {
  var parts = ['y', 'a', 'p', 'mp-ali'];
  return [].concat(parts).reverse().join('');
}
/** 私有版兼容映射：UNI_PLATFORM → 短码。 */
var PLATFORM_MAP = (_PLATFORM_MAP = {
  app: 'n',
  'app-plus': 'n',
  'app-harmony': 'n',
  'mp-harmony': 'mhm',
  h5: 'h5',
  'mp-weixin': 'wx'
}, (0, _defineProperty2.default)(_PLATFORM_MAP, uniPlatformMpAliRaw(), 'ali'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-baidu', 'bd'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-toutiao', 'tt'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-qq', 'qq'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-kuaishou', 'ks'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-lark', 'lark'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-xhs', 'xhs'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'mp-jd', 'jd'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'quickapp-native', 'qn'), (0, _defineProperty2.default)(_PLATFORM_MAP, 'quickapp-webview', 'qw'), _PLATFORM_MAP);
/**
 * 取 `process.env.UNI_PLATFORM` 原值，未设置返回空字符串。
 *
 * 单独抽出是为了：
 *   - 单测可以专门校验"未注入 UNI_PLATFORM"路径，不被 PLATFORM_MAP 遮蔽。
 *   - 调用方做小程序差异判断（如阿里系再细分 ali/dt）时无需再 `process.env.*`。
 */
function getRawPlatform() {
  var _a;
  return (_a = "app-plus") !== null && _a !== void 0 ? _a : '';
}
/**
 * 取标准化后的平台短码。
 *
 * 阿里系细分逻辑：
 *   - 命中 `uniPlatformMpAliRaw()` 对应宿主时，若 `globalThis.my.env.clientName === 'dingtalk'` → `dt`。
 *   - 其他阿里系（小程序、H5 中嵌入支付宝端等）继续返回 `'ali'`。
 *
 * 未识别平台返回 `'unknown'`，禁止把陌生 raw 值直接当作 Platform 透传，
 * 避免上行字段污染（私有版的 `return … || process.env.VUE_APP_PLATFORM` 是潜在风险点）。
 */
function getPlatform() {
  var _a;
  var raw = getRawPlatform();
  var mapped = PLATFORM_MAP[raw];
  if (!mapped) return 'unknown';
  if (mapped === 'ali') {
    var my = getGlobalObject().my;
    if (((_a = my === null || my === void 0 ? void 0 : my.env) === null || _a === void 0 ? void 0 : _a.clientName) === 'dingtalk') return 'dt';
    return 'ali';
  }
  return mapped;
}
/** 当前是否运行在 App / nvue / HarmonyOS App 端。 */
function isApp() {
  var raw = getRawPlatform();
  return raw === 'app' || raw === 'app-plus' || raw === 'app-harmony';
}
/** 当前是否运行在小程序端（含各平台）。 */
function isMp() {
  return getRawPlatform().startsWith('mp-');
}
/** 当前是否运行在 H5 端。 */
function isH5() {
  return getRawPlatform() === 'h5';
}
/**
 * 当前页面/上下文是否为 nvue。
 *
 * uni-app nvue 页面的 `__UNI_FEATURE_NVUE__` 编译期常量为 true；
 * 运行时无可靠 API，统一通过编译期 define 注入的 `globalThis.__NVUE__` 判断。
 * 没有注入则保守返回 false。
 */
function isNvue() {
  return Boolean(getGlobalObject().__NVUE__);
}

/**
 * 设备 ID 适配。
 *
 * 私有版痛点（参考 `pageInfo.js#getUuid` / `get_uuid` / `get_odid`）：
 *   - `get_uuid` 优先用 `sys.deviceId`，但 `sys` 是模块加载期 `uni.getSystemInfoSync()`
 *     的快照，SSR/早期阶段可能不存在 `deviceId` 字段，导致退化路径被频繁走到。
 *   - 退化路径里 `uni.setStorageSync(UUID_KEY, UUID_VALUE)` —— 这里 `UUID_VALUE` 是
 *     字面量字符串 `'__DC_UUID_VALUE'`，会让所有"写入失败"的设备共享同一个 uuid，
 *     直接污染统计漏斗（缺陷 #28）。
 *
 * 公有版职责：
 *   1. `getUuid()`（上行 `did`）：稳定 + 持久化。
 *      - **App / H5 / 微信小程序（`mp-weixin`）**：优先 `uni.getDeviceInfo().deviceId`，
 *        再退 `getSystemInfoSync().deviceId`、storage、本地 anon。
 *      - **其余宿主**：不走 `getDeviceInfo` 首取，直接 `getSystemInfoSync().deviceId` →
 *        storage → anon（与历史兜底一致）。
 *   2. 任何 storage / uni 调用全部走 `tryRun` 兜底，绝不抛出。
 *   3. 内存级缓存：避免每次构建 statData 都触发一次同步 storage IO。
 *   4. `__resetCache()` 仅供测试。
 *
 * 说明：老版 `odid`（`plus.device.uuid`）已移除，不再参与装配与导出。
 */
var STORAGE_KEY_UUID = 'device:uuid';
/**
 * uni-h5 `getDeviceInfo().deviceId` 的底层 localStorage 键（见 `packages/uni-h5/src/helpers/uuid.ts`）。
 *
 * H5 端直接复用同一个键读写 deviceId：绕开 uni 运行时，保证 `did` 与页面
 * `uni.getDeviceInfo().deviceId` 同源一致，且跨刷新稳定。
 */
var WEB_UUID_KEY = '__DC_STAT_UUID';
var cachedUuid = null;
/**
 * App、H5、微信小程序上优先用拆分 API `getDeviceInfo().deviceId`；其它平台保持原兜底顺序。
 */
function preferGetDeviceInfoDeviceIdFirst() {
  if (isApp() || isH5()) return true;
  return getRawPlatform() === 'mp-weixin';
}
/**
 * 读取 `uni.getSystemInfoSync().deviceId`；任何异常 / 缺失返回空串。
 *
 * 不复用 `adapter/system.getSystemInfo`：deviceId 在 uni-app 字段表里属于"敏感字段"，
 * 公有版默认不暴露在 `SystemInfoStatic` 中，仅在本 adapter 内部使用。
 */
function readSysDeviceId() {
  var root = resolveUniRuntime();
  var u = root != null && (0, _typeof2.default)(root) === 'object' ? root : undefined;
  if (!u || typeof u.getSystemInfoSync !== 'function') return '';
  return tryRun(function () {
    var _a;
    return (_a = u.getSystemInfoSync().deviceId) !== null && _a !== void 0 ? _a : '';
  }, '');
}
/**
 * 读取 `uni.getDeviceInfo().deviceId`（官方推荐的设备标识来源之一）。
 *
 * API 不存在或抛错时返回空串，由 `getUuid` 继续走 `getSystemInfoSync` / storage 兜底。
 */
function readGetDeviceInfoDeviceId() {
  var root = resolveUniRuntime();
  var u = root != null && (0, _typeof2.default)(root) === 'object' ? root : undefined;
  if (!u || typeof u.getDeviceInfo !== 'function') return '';
  return tryRun(function () {
    var _a;
    return (_a = u.getDeviceInfo().deviceId) !== null && _a !== void 0 ? _a : '';
  }, '');
}
/**
 * 生成兜底设备 id（did）：**纯数字串**，与常见线上形态一致（毫秒时间戳 + 6 位随机数，约 19 位）。
 *
 * 与 `infra/sid.genSid` 区别：uuid 设备级持久化；sid 每会话新生且带 `-xxxx-xxxx` 形后缀。
 */
function generateAnonUuid() {
  var ms = nowMs();
  var rnd = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  return "".concat(ms).concat(rnd);
}
/**
 * 把设备 id 写回统计命名空间（`UNI_STAT_DATA:<appid>:device:uuid`），供后续启动读回锁定。
 * 写入失败静默吞掉，不影响本次返回。
 */
function persistUuid(uuid) {
  tryRun(function () {
    return storage.set(STORAGE_KEY_UUID, uuid);
  }, undefined);
}
/**
 * 取浏览器 `localStorage`（cookie 被禁用 / 无 localStorage 时返回 undefined）。
 *
 * 直接走 `getGlobalObject()`（globalThis / window），**绕开可能不可用的 `uni` 运行时**；
 * 与 `adapter/web.getWebInfo` 直读 `location` 同思路。
 */
function getWebLocalStorage() {
  return tryRun(function () {
    var g = getGlobalObject();
    if (g.navigator && g.navigator.cookieEnabled === false) return undefined;
    var ls = g.localStorage;
    if (ls && typeof ls.getItem === 'function' && typeof ls.setItem === 'function') {
      return ls;
    }
    return undefined;
  }, undefined);
}
/**
 * H5：直接从浏览器 `localStorage` 读取 uni-h5 写入的稳定 deviceId（`__DC_STAT_UUID`）。
 * 取不到返回空串。
 */
function readWebDeviceId() {
  var ls = getWebLocalStorage();
  if (!ls) return '';
  return tryRun(function () {
    var v = ls.getItem(WEB_UUID_KEY);
    return typeof v === 'string' ? v : '';
  }, '');
}
/**
 * H5：把 did 直接写入浏览器 `localStorage`（与 uni-h5 同键 `__DC_STAT_UUID`）。
 * 使下次刷新读回同一值，并与页面 `uni.getDeviceInfo().deviceId` 对齐。
 */
function writeWebDeviceId(uuid) {
  var ls = getWebLocalStorage();
  if (!ls) return;
  tryRun(function () {
    return ls.setItem(WEB_UUID_KEY, uuid);
  }, undefined);
}
/**
 * 从 uni 运行时解析设备 id。
 *
 * - App / H5 / 微信小程序：优先 `getDeviceInfo().deviceId`，再退 `getSystemInfoSync().deviceId`；
 *   H5 上 `getDeviceInfo().deviceId` 取自 uni-h5 持久化的 `__DC_STAT_UUID`，跨刷新稳定。
 * - 其余宿主：直接 `getSystemInfoSync().deviceId`。
 *
 * 取不到时返回空串，由 `getUuid` 继续走 storage / anon 兜底。
 */
function resolveDeviceIdFromUni() {
  if (preferGetDeviceInfoDeviceIdFirst()) {
    var fromDeviceInfo = readGetDeviceInfoDeviceId();
    if (fromDeviceInfo) return fromDeviceInfo;
  }
  return readSysDeviceId();
}
/**
 * 取设备 uuid（上行映射为 `did`）。
 *
 * 解析顺序：
 *   1. 内存缓存（同进程内恒定，保证同次启动 `did` 与 `sid` 前半段一致）。
 *   2. H5：直接读浏览器 `localStorage['__DC_STAT_UUID']`（uni-h5 写入的 deviceId）。
 *   3. uni 设备源（getDeviceInfo / getSystemInfoSync），取到即写回 storage 锁定。
 *   4. uni storage 已持久化的 did。
 *   5. uni storage 正常且无历史值 → 生成 anon 并落库。
 *   6. uni storage 读取异常：H5 直接写浏览器 localStorage 并缓存；其它端返回不缓存、不落库的临时 did。
 *
 * 任何环节失败都不抛错，最差返回新生成的临时 uuid，保证上行字段非空。
 */
function getUuid() {
  if (cachedUuid) return cachedUuid;
  // H5：直读浏览器 localStorage 的 deviceId，与页面 uni.getDeviceInfo().deviceId 同源。
  if (isH5()) {
    var fromWeb = readWebDeviceId();
    if (fromWeb) {
      cachedUuid = fromWeb;
      return cachedUuid;
    }
  }
  // uni 设备源；取到后写回 storage 锁定。
  var fromDevice = resolveDeviceIdFromUni();
  if (fromDevice) {
    persistUuid(fromDevice);
    if (isH5()) writeWebDeviceId(fromDevice);
    cachedUuid = fromDevice;
    return cachedUuid;
  }
  // 设备源不可用：回落到 uni storage 已持久化的 did。
  // safeRead 区分「确无历史值」与「storage 读取异常」，后者不落库以免覆盖真实值。
  var storedRead = storage.safeRead(STORAGE_KEY_UUID);
  if (storedRead.ok) {
    var stored = storedRead.value;
    if (typeof stored === 'string' && stored.length > 0) {
      if (stored.startsWith('device-anon-')) {
        var upgraded = generateAnonUuid();
        persistUuid(upgraded);
        if (isH5()) writeWebDeviceId(upgraded);
        cachedUuid = upgraded;
        return cachedUuid;
      }
      cachedUuid = stored;
      return cachedUuid;
    }
    // 无历史值 → 首次生成并落库。
    var generated = generateAnonUuid();
    persistUuid(generated);
    if (isH5()) writeWebDeviceId(generated);
    cachedUuid = generated;
    return cachedUuid;
  }
  // uni storage 读取异常。
  var ephemeral = generateAnonUuid();
  if (isH5()) {
    // H5 写浏览器 localStorage 并缓存，下次刷新读回同一值。
    writeWebDeviceId(ephemeral);
    cachedUuid = ephemeral;
    return cachedUuid;
  }
  // 其它端：临时 did，不缓存、不落库，避免覆盖磁盘上可能仍存在的真实 did。
  return ephemeral;
}

/**
 * 会话 ID 生成器。
 *
 * 形如（与典型调试示例一致）：
 *   - 有 did（uuid）：`${did}-${8位base36}-${4位base36}`，例如 `1777261806777339018-moih1mhr-40gn`
 *   - 无 did：先生成与兜底 did 同形的数字主体，再拼同样后缀（避免 `anon-` 前缀）。
 *
 * 设计要点：
 *   1. 长度可控，避免上报字段超限。
 *   2. 仅依赖 `Math.random` 与 `Date.now`，不引入 crypto。
 */
var SUFFIX_HEAD_LEN = 8;
var SUFFIX_TAIL_LEN = 4;
/**
 * 生成 base36 随机串。
 *
 * @param len 期望长度；不足时用 '0' **末尾填充**（`padEnd`）补齐，保证长度稳定。
 */
function randomPart(len) {
  var r = Math.random().toString(36).slice(2, 2 + len);
  return r.length >= len ? r : r.padEnd(len, '0');
}
/**
 * 会话实例后缀：`xxxxxxxx-xxxx`（与常见上报示例形态一致）。
 */
function sessionInstanceSuffix() {
  return "".concat(randomPart(SUFFIX_HEAD_LEN), "-").concat(randomPart(SUFFIX_TAIL_LEN));
}
/**
 * 无设备 id 时的数字主体（与 device 兜底 did 生成规则对齐，避免引入循环依赖故略重复）。
 */
function anonNumericBody() {
  var ms = nowMs();
  var rnd = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  return "".concat(ms).concat(rnd);
}
/**
 * 生成会话 ID。`uuid` 为空字符串 / undefined 时退化为「数字主体 + 后缀」。
 */
function genSid(uuid) {
  if (uuid && uuid.length > 0) {
    return "".concat(uuid, "-").concat(sessionInstanceSuffix());
  }
  return "".concat(anonNumericBody(), "-").concat(sessionInstanceSuffix());
}

/**
 * 客户端会话状态机（公有版核心新增）。
 *
 * 设计文档：`03-公有版架构设计.md` §3。
 *
 * 状态：
 *   - `None`：未生成过 session（首次启动 / clearStorage 后）。
 *   - `Active`：前台有有效 session，可继续 touch 推进 lastActive。
 *   - `Background`：应用进入后台，等待返回前台时判定是否超时。
 *
 * 触发器 → cst 映射：
 *   - `cold_launch`：进程冷启动 → cst=1。
 *   - `app_show` (从后台返回)：
 *       - now - bgTs >= backgroundTimeoutSec → 新 session, cst=2（与私有版 pageTime
 *         可读性对齐：配置为 10 秒时，隐藏端与显示端秒戳相差 10 即视为超时）。
 *       - 否则复用旧 session, cst=0。
 *   - `wx_scene_changed`：scene 与上次不同 → 新 session, cst=2。
 *   - `page_show` (前台已有 session)：
 *       - now - lastActive >= pageInactiveTimeoutSec → 新 session, cst=3。
 *       - 否则 touch & 复用, cst=0。
 *
 * 关键设计：所有 storage 操作都带 try / safeRead 兜底；任何路径都不抛异常，
 * 失败 → 退化生成新 session，避免阻塞采集链路。
 */
var KEY_SID = 'session:id';
var KEY_SST = 'session:start';
var KEY_SCT = 'session:sct';
var KEY_SEQ = 'session:seq';
var KEY_LAST_ACTIVE = 'session:lastActive';
var KEY_BG_TS = 'session:bgTs';
var KEY_LAST_SCENE = 'session:lastScene';
var DEFAULT_CONFIG = {
  backgroundTimeoutSec: 300,
  pageInactiveTimeoutSec: 1800
};
var config$1 = Object.assign({}, DEFAULT_CONFIG);
var cached$2 = null;
/** 配置注入（runtime/install.ts 在启动时调一次）。 */
function configure$1(c) {
  config$1 = Object.assign({}, DEFAULT_CONFIG, c);
}
/**
 * 工具：把 storage 读取到的值转 number；非法值返回 0。
 */
function readNum(key) {
  var r = storage.safeRead(key);
  if (!r.ok) return 0;
  var v = r.value;
  if (typeof v === 'number' && Number.isFinite(v) && v >= 0) return v;
  if (typeof v === 'string' && v.length > 0) {
    var _n3 = Number(v);
    if (Number.isFinite(_n3) && _n3 >= 0) return _n3;
  }
  return 0;
}
function readStr(key) {
  var r = storage.safeRead(key);
  if (!r.ok) return '';
  return typeof r.value === 'string' ? r.value : '';
}
/**
 * 计算 `now - from` 的非负秒差，防止设备时钟回拨（NTP 校时 / 用户手动改时间）导致
 * `elapsed < 0` 使后台 / 无操作超时判定**永不触发**、会话被异常拉长。
 *
 * 与 `infra/time.elapsedSec` 同语义（负值钳零），此处因状态机入参 `now` 由调用方注入、
 * 不直接走 `nowSec()`，故就地实现保持纯函数可测。
 */
function elapsedNonNeg(now, from) {
  var diff = now - from;
  return diff > 0 ? diff : 0;
}
/**
 * 从 storage 重建 snapshot；任意字段缺失返回 null。
 */
function loadFromStorage() {
  var sid = readStr(KEY_SID);
  if (!sid) return null;
  return {
    sid: sid,
    sst: readNum(KEY_SST),
    sct: readNum(KEY_SCT) || CST.ColdLaunch,
    seq: readNum(KEY_SEQ),
    lastActive: readNum(KEY_LAST_ACTIVE),
    bgTs: readNum(KEY_BG_TS),
    lastScene: readStr(KEY_LAST_SCENE)
  };
}
function ensureCache() {
  if (cached$2 !== null) return cached$2;
  cached$2 = loadFromStorage();
  return cached$2;
}
/**
 * 创建一个新 session，写入 storage 并返回新的 snapshot。
 *
 * 内部职责：
 *   - 重置 seq=0、lastActive=now、bgTs=0。
 *
 * 注：原"上一会话 sid（pid）"机制已移除——参数文档无 pid 字段，后端无入库口径，
 *     新会话的字段仅随当次 lt=1 携带。
 */
function createNew(now, sct, scene) {
  var sid = genSid(getUuid());
  var next = {
    sid: sid,
    sst: now,
    sct: sct,
    seq: 0,
    lastActive: now,
    bgTs: 0,
    lastScene: scene
  };
  storage.set(KEY_SID, sid);
  storage.set(KEY_SST, now);
  storage.set(KEY_SCT, sct);
  storage.set(KEY_SEQ, 0);
  storage.set(KEY_LAST_ACTIVE, now);
  storage.set(KEY_BG_TS, 0);
  storage.set(KEY_LAST_SCENE, scene);
  cached$2 = next;
  return next;
}
/**
 * 主入口：根据 trigger 与上下文，确保 session 处于正确状态。
 *
 * 结果包含 isNew / cst，供 lifecycleHooks 决定本次 lt=1 是否携带 fvts/lvts/tvc。
 */
function ensureSession(t, ctx) {
  var now = ctx.now,
    _ctx$scene = ctx.scene,
    scene = _ctx$scene === void 0 ? '' : _ctx$scene;
  var snap = ensureCache();
  if (t === 'cold_launch') {
    var created = createNew(now, CST.ColdLaunch, scene);
    return {
      snapshot: created,
      isNew: true,
      cst: CST.ColdLaunch
    };
  }
  if (!snap) {
    // 没有现存 session（罕见：app_show 但 storage 被清）→ 视为冷启动
    var _created = createNew(now, CST.ColdLaunch, scene);
    return {
      snapshot: _created,
      isNew: true,
      cst: CST.ColdLaunch
    };
  }
  if (t === 'app_show') {
    var enterCandidates = [];
    if (ctx.backgroundEnteredAt && ctx.backgroundEnteredAt > 0) {
      enterCandidates.push(ctx.backgroundEnteredAt);
    }
    if (snap.bgTs > 0) {
      enterCandidates.push(snap.bgTs);
    }
    var enterTs = enterCandidates.length > 0 ? Math.min.apply(Math, enterCandidates) : 0;
    var _elapsed = enterTs > 0 ? elapsedNonNeg(now, enterTs) : elapsedNonNeg(now, snap.lastActive);
    var sceneChanged = !!scene && !!snap.lastScene && scene !== snap.lastScene;
    var fromBackground = enterTs > 0;
    if (sceneChanged || fromBackground && _elapsed >= config$1.backgroundTimeoutSec) {
      var _created2 = createNew(now, CST.BackgroundTimeout, scene);
      return {
        snapshot: _created2,
        isNew: true,
        cst: CST.BackgroundTimeout
      };
    }
    // 未超时：清 bgTs，更新 lastActive
    touch(now);
    storage.set(KEY_BG_TS, 0);
    if (cached$2) cached$2.bgTs = 0;
    return {
      snapshot: cached$2,
      isNew: false,
      cst: 0
    };
  }
  if (t === 'wx_scene_changed') {
    if (scene && scene !== snap.lastScene) {
      var _created3 = createNew(now, CST.BackgroundTimeout, scene);
      return {
        snapshot: _created3,
        isNew: true,
        cst: CST.BackgroundTimeout
      };
    }
    return {
      snapshot: snap,
      isNew: false,
      cst: 0
    };
  }
  // page_show：判定前台无操作超时
  var elapsed = elapsedNonNeg(now, snap.lastActive);
  if (elapsed >= config$1.pageInactiveTimeoutSec) {
    var _created4 = createNew(now, CST.PageInactiveTimeout, scene || snap.lastScene);
    return {
      snapshot: _created4,
      isNew: true,
      cst: CST.PageInactiveTimeout
    };
  }
  touch(now);
  return {
    snapshot: cached$2,
    isNew: false,
    cst: 0
  };
}
/**
 * 标记应用进入后台。写入 bgTs，供下次 app_show 判定超时。
 */
function markBackground(now) {
  if (!cached$2) cached$2 = loadFromStorage();
  if (!cached$2) return;
  storage.set(KEY_BG_TS, now);
  cached$2.bgTs = now;
}
/**
 * 更新 lastActive；page_show 与**用户主动行为事件**（collector 在收到 lt=21 自定义/
 * 拦截器事件时调用）触发。这样「前台无操作超时（cst=3）」与文档「无任何 page/event
 * 触达」语义一致：用户持续点按但不翻页时不会被误判为无操作而开新会话。
 */
function touch(now) {
  if (!cached$2) cached$2 = loadFromStorage();
  if (!cached$2) return;
  storage.set(KEY_LAST_ACTIVE, now);
  cached$2.lastActive = now;
}
/**
 * 取下一个 seq；先递增 storage 中的 seq，再返回新值。
 *
 * 失败兜底：若 storage 异常，仍以内存 cached.seq 自增；保证序号单调，但跨进程可能跳号。
 */
function nextSeq() {
  if (!cached$2) cached$2 = loadFromStorage();
  if (!cached$2) return 0;
  var next = cached$2.seq + 1;
  cached$2.seq = next;
  storage.set(KEY_SEQ, next);
  return next;
}
/** 取当前 snapshot；未初始化时尝试从 storage 加载，仍为空返回 null。 */
function getSnapshot() {
  return ensureCache();
}
/**
 * 同步更新 session 的 lastScene，不触发新会话。
 *
 * 用于同一次回前台多 hook 携带不同 scene 时，避免重复 lt=1 后补写正确 scene。
 */
function syncLastScene(scene) {
  if (!scene) return;
  if (!cached$2) cached$2 = loadFromStorage();
  if (!cached$2) return;
  storage.set(KEY_LAST_SCENE, scene);
  cached$2.lastScene = scene;
}

/**
 * 页面路由适配。
 *
 * 私有版痛点（参考 `pageInfo.js#get_route / get_page_route / get_page_vm`）：
 *   - `get_page_route` 失败兜底用 `uni.getStorageSync('_STAT_LAST_PAGE_ROUTE')`，
 *     但这个 key 写入位置散落在 `report.js` 多处，时序复杂、容易脏。
 *   - 百度小程序 `_self.$mp.page.is` 取页面路由，逻辑硬编码在 `get_route` 里，
 *     新平台进来必须改这一处主流程。
 *   - `get_page_vm` 直接调 `getCurrentPages()`：在 `onHide` 之后窗口栈可能为空。
 *
 * 公有版职责：
 *   1. `getCurrentRoute()`：稳定获取当前页 path，支持显式传入 pageVm 与多端兜底。
 *   2. `getCurrentRouteWithQuery()`：取带 query 的完整 fullPath。
 *   3. `parseQuery()`：解析 query string 为对象（不依赖 url-search-params，nvue 兼容）。
 *   4. 全部 try/catch，永远返回 `string` / `object`，不返回 undefined。
 *
 * 与私有版兼容：上行字段 `url`（不含 query）/ `urlref`（前页 url）等仍由
 * `domain/statData` 拼装，本层只提供原料。
 */
/**
 * 判定当前 vm 是页面还是应用（对齐私有版 `pageInfo.js#get_page_types`）。
 *
 * Vue2 下应用前后台走 mixin 的 App `onShow` / `onHide`，不能仅靠 `uni.onAppShow`。
 */
function getPageVmType(vm) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  if (!vm) return null;
  var internalMpType = (_c = (_b = (_a = vm.$) === null || _a === void 0 ? void 0 : _a.type) === null || _b === void 0 ? void 0 : _b.mpType) !== null && _c !== void 0 ? _c : (_d = vm.type) === null || _d === void 0 ? void 0 : _d.mpType;
  if (vm.mpType === 'page' || vm.$mpType === 'page' || ((_e = vm.$mp) === null || _e === void 0 ? void 0 : _e.mpType) === 'page' || ((_f = vm.$options) === null || _f === void 0 ? void 0 : _f.mpType) === 'page' || internalMpType === 'page') {
    return 'page';
  }
  if (vm.mpType === 'app' || vm.$mpType === 'app' || ((_g = vm.$mp) === null || _g === void 0 ? void 0 : _g.mpType) === 'app' || ((_h = vm.$options) === null || _h === void 0 ? void 0 : _h.mpType) === 'app' || internalMpType === 'app') {
    return 'app';
  }
  return null;
}
/**
 * 取栈顶页面实例（vm）。
 *
 * 优先 `getCurrentPages()`；若不可用或栈为空返回 `undefined`。
 */
function getTopPageVm() {
  var _a;
  var fn = getGlobalObject().getCurrentPages;
  if (typeof fn !== 'function') return undefined;
  var pages = tryRun(function () {
    return fn();
  }, []) || [];
  if (!Array.isArray(pages) || pages.length === 0) return undefined;
  var top = pages[pages.length - 1];
  return (_a = top === null || top === void 0 ? void 0 : top.$vm) !== null && _a !== void 0 ? _a : top;
}
/**
 * 取当前页面路径（不含 query）。
 *
 * 取值顺序：
 *   1. 显式 pageVm 优先（mixin 收到的 self/this）。
 *   2. 百度小程序：`vm.$mp.page.is` / `vm.$scope.is`。
 *   3. 通用：`vm.route` → `vm.$scope.route` → `vm.$mp.page.route`。
 *   4. 取栈顶 page 兜底。
 *   5. 全失败返回 ''。
 */
function getCurrentRoute(pageVm) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
  var vm = pageVm !== null && pageVm !== void 0 ? pageVm : getTopPageVm();
  if (!vm) return '';
  if (getPlatform() === 'bd') {
    var r = (_e = (_c = (_b = (_a = vm.$mp) === null || _a === void 0 ? void 0 : _a.page) === null || _b === void 0 ? void 0 : _b.is) !== null && _c !== void 0 ? _c : (_d = vm.$scope) === null || _d === void 0 ? void 0 : _d.is) !== null && _e !== void 0 ? _e : '';
    if (r) return r;
  }
  return (_l = (_h = (_f = vm.route) !== null && _f !== void 0 ? _f : (_g = vm.$scope) === null || _g === void 0 ? void 0 : _g.route) !== null && _h !== void 0 ? _h : (_k = (_j = vm.$mp) === null || _j === void 0 ? void 0 : _j.page) === null || _k === void 0 ? void 0 : _k.route) !== null && _l !== void 0 ? _l : '';
}
/**
 * 取当前页 fullPath（含 query）；无 query 返回与 `getCurrentRoute` 一致。
 *
 * 取值顺序：vm.$page.fullPath → vm.$scope.$page.fullPath → 退化 route。
 * 与私有版一致：fullPath === '/' 时退到 route，避免根路径 query 丢失。
 */
function getCurrentRouteWithQuery(pageVm) {
  var _a, _b;
  var vm = pageVm !== null && pageVm !== void 0 ? pageVm : getTopPageVm();
  if (!vm) return '';
  var page = (_a = vm.$page) !== null && _a !== void 0 ? _a : (_b = vm.$scope) === null || _b === void 0 ? void 0 : _b.$page;
  if (page) {
    if (page.fullPath && page.fullPath !== '/') return page.fullPath;
    if (page.route) return page.route;
  }
  return getCurrentRoute(vm);
}

/**
 * 应用生命周期 + 场景值适配。
 *
 * 公有版职责：
 *   1. 把 `uni.onAppShow / onAppHide / onLaunch` 这一组事件抽象成"订阅 + 解绑"形式，
 *      供 `domain/session` 与 `pipeline/collector` 复用，避免业务层直接吃 uni API。
 *   2. 兜底所有调用：uni 缺失时 unsubscribe 为 noop，订阅失败不抛。
 *   3. `getLaunchScene()`：私有版 `get_scene` 仅限 wx，公有版补全 mp-qq / mp-toutiao /
 *      mp-baidu / 阿里系小程序宿主 / mp-lark / mp-kuaishou，并允许覆写（页面自带 scene）。
 *
 * 注意：本模块不维护订阅注册表（去重逻辑由 `infra/interceptor` 与 `runtime/install`
 * 处理），保持单一职责。
 */
function getUni$9() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 启动时取场景值。优先级：
 *   1. 调用方显式传入 `override`（如页面 onLoad 收到的 options.scene）。
 *   2. `uni.getLaunchOptionsSync().scene`（多端通用）。
 *   3. 不识别的平台返回空字符串。
 *
 * 公有版扩展：所有小程序宿主（`mp-*`，含 wx/qq/tt/bd/阿里系/lark/ks/xhs/jd/harmony 等）
 * 均支持 `getLaunchOptionsSync().scene`，故统一以 `isMp()` 判定，避免逐个平台维护白名单时
 * 漏掉新增小程序端导致 scene 恒为空（H5 / App / 快应用无场景值，返回空串）。
 */
function getLaunchScene(override) {
  if (override !== undefined && override !== null && override !== '') {
    return String(override);
  }
  var u = getUni$9();
  if (typeof (u === null || u === void 0 ? void 0 : u.getLaunchOptionsSync) !== 'function') return '';
  // 仅小程序宿主有有意义的 scene；其它端即便存在 getLaunchOptionsSync 也无场景值。
  if (!isMp()) return '';
  return tryRun(function () {
    var opts = u.getLaunchOptionsSync();
    var scene = opts === null || opts === void 0 ? void 0 : opts.scene;
    return scene === undefined || scene === null ? '' : String(scene);
  }, '');
}

/**
 * uniPush ClientID 适配。
 *
 * 私有版（`core/stat.js#pushEvent`）逻辑：
 *   - 调 `uni.getPushClientId({ success(res){ cid = res.cid } })`，无 cid 直接丢弃。
 *   - 没有超时；某些机型 push 服务异常时，回调永远不来，导致这次 launch 的 push 上报丢失。
 *   - 返回值包在 success 回调里，无法 await，不便 pipeline 串接。
 *
 * 公有版职责：
 *   1. `getPushClientId({ enabled, timeoutMs })` 返回 `Promise<PushClientResult>`，
 *      永不 reject；超时 / 失败 / 关闭统一返回 `{ ok: false, cid: '' }`。
 *   2. `enabled` 默认 false（合规要求显式开启）；调用方应从 `config.uniPushClientID`
 *      透传。
 *   3. 不缓存：业务方需要会话维度复用时在 `domain/push.ts` 中缓存（待 Phase 5 接入）。
 */
function getUni$8() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 异步取 push clientId。
 *
 * 任意异常路径都 resolve（永不 reject），调用方只需根据 `ok` 字段判断是否上报。
 */
function getPushClientId() {
  var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var _opts$enabled = opts.enabled,
    enabled = _opts$enabled === void 0 ? false : _opts$enabled,
    _opts$timeoutMs = opts.timeoutMs,
    timeoutMs = _opts$timeoutMs === void 0 ? 3000 : _opts$timeoutMs;
  return new Promise(function (resolve) {
    if (!enabled) {
      resolve({
        ok: false,
        cid: '',
        reason: 'disabled'
      });
      return;
    }
    var u = getUni$8();
    if (!u || typeof u.getPushClientId !== 'function') {
      resolve({
        ok: false,
        cid: '',
        reason: 'unsupported'
      });
      return;
    }
    var settled = false;
    var finish = function finish(r) {
      if (settled) return;
      settled = true;
      resolve(r);
    };
    var timer = setTimeout(function () {
      return finish({
        ok: false,
        cid: '',
        reason: 'timeout'
      });
    }, timeoutMs);
    tryRun(function () {
      return u.getPushClientId({
        success: function success(res) {
          clearTimeout(timer);
          var cid = typeof (res === null || res === void 0 ? void 0 : res.cid) === 'string' ? res.cid : '';
          if (!cid) {
            finish({
              ok: false,
              cid: '',
              reason: 'fail'
            });
            return;
          }
          finish({
            ok: true,
            cid: cid
          });
        },
        fail: function fail() {
          clearTimeout(timer);
          finish({
            ok: false,
            cid: '',
            reason: 'fail'
          });
        }
      });
    }, undefined);
  });
}

/**
 * 生命周期 → collector 调度桥。
 *
 * 把 vue mixin / `uni.onAppShow|onAppHide` / push clientId 这些"运行时事件源"
 * 翻译成 collector 的 `report({lt, ...})` 调用，统一处理：
 *   - 会话状态机（ensureSession / markBackground）。
 *   - 入口页登记（entryPage）。
 *   - lastRoute / urlref / urlref_ts 维护。
 *   - 新会话首报：仅发一条 `lt=1`（Launch），新会话字段（sid/cst/fvts/lvts/tvc）随之上行；
 *     `app_show` 新 sid 后立即 **flush(true)**；`page_show`（cst=3）新 sid 在本轮 lt=11
 *     入队后 **flush(true)**（同批内 `LT_ORDER` 保证 lt=1 先于 lt=11）。与 `app_hide` 的
 *     lt=3+flush 一并降低「锚点未送达、后续已用新 sid」的丢失风险（与参数文档对齐；
 *     不再发已废弃的 `lt=0`）。
 *   - push CID 异步抓取后再发 `lt=101`，超时 / 失败静默丢弃。
 *
 * 暴露：
 *   - `bindLifecycle(app, opts?)`：返回 mixin / onAppShow / onAppHide 句柄与
 *     unbind 函数，runtime/install.ts 据此装到 vue & uni 上。
 *   - 内部句柄（`onLaunch / onAppShow / onAppHide / onPageShow / onPageHide / onError`）
 *     单独导出便于单测精准触发。
 *
 * 注意：本模块**不直接**依赖任何 adapter（除 `getCurrentRoute*` 与 `getLaunchScene`），
 * adapter 调用全部走 `tryRun` 兜底，单端缺失不影响调度。
 */
var EMPTY_TITLE_SNAP = {
  ttn: '',
  ttpj: '',
  ttc: ''
};
/** 模块级状态。`bindLifecycle` 返回的 unbind 仅断订阅，不重置 state。 */
var state$1 = {
  lastRoute: '',
  lastRouteFull: '',
  beforeLastRoute: '',
  beforeLastRouteFull: '',
  lastRouteEnterTime: 0,
  lastPageTitleSnap: Object.assign({}, EMPTY_TITLE_SNAP),
  lastIey: false,
  prevIey: false,
  isHide: false,
  wasBackgrounded: false,
  pendingBackgroundResume: false,
  backgroundEnteredAt: 0,
  suppressNextPageLogAfterResume: false,
  backgroundResumeLt1At: 0
};
/** Vue2 H5 hide 过程中偶发 page onShow（间隔≈0s），低于此阈值不消费 pending。 */
var BACKGROUND_RESUME_DEBOUNCE_SEC = 1;
/** 同一次回前台多 hook 重复 lt=1 的去重窗口（秒）。 */
var BACKGROUND_RESUME_LT1_DEDUP_SEC = 3;
/** 小程序等：page onHide 延迟判定「真进后台」；切页会在短时内 onShow 并取消。 */
var PAGE_APP_HIDE_DEFER_MS = 120;
var pageAppHideDeferTimer;
/**
 * Vue3 小程序等已绑定 `uni.onAppShow` 时，后台恢复应仅由 `handleAppShow` 消费。
 *
 * mixin / page onShow 过早消费会在 QQ 等端与 uni 回调形成双 hook，且 scene 不一致
 * （如 2001 vs 1011）导致重复 lt=1。Vue2 / H5 仍走 mixin 提前消费以适配 Page 先于 App onShow。
 */
function shouldEarlyConsumeBackgroundResumeInMixin() {
  return !shouldBindUniAppLifecycle();
}
/**
 * 记录本进程内最近一次后台恢复 lt=1 上报时刻。
 */
function markBackgroundResumeLt1Emitted(now) {
  state$1.backgroundResumeLt1At = now;
}
/**
 * 同一次回前台是否已在去重窗口内上报过后台恢复 lt=1。
 */
function shouldSkipDuplicateBackgroundResumeLt1(now) {
  return state$1.backgroundResumeLt1At > 0 && now - state$1.backgroundResumeLt1At <= BACKGROUND_RESUME_LT1_DEDUP_SEC;
}
/**
 * 取消 page onHide 触发的延迟进后台判定（Vue2/Vue3 共用）。
 */
function cancelPageAppHideDefer() {
  if (pageAppHideDeferTimer !== undefined) {
    clearTimeout(pageAppHideDeferTimer);
    pageAppHideDeferTimer = undefined;
  }
}
/**
 * H5 进后台时部分工程只触发 page onHide（Vue2/Vue3 均可能出现），
 * 需在 visibility 已为 hidden 时补记 lt=3；普通切页不会满足 hidden。
 */
function tryAppHideFromPageOnHideWhenH5Hidden(app, opts) {
  var _a;
  if (!isH5()) return;
  if (state$1.pendingBackgroundResume) return;
  var vis = (_a = globalThis.document) === null || _a === void 0 ? void 0 : _a.visibilityState;
  if (vis === 'hidden') {
    handleAppHide(app, opts);
  }
}
/**
 * 小程序等非 H5：page onHide 后短时延迟补记 lt=3；若随后 page onShow 则取消（切页）。
 */
function tryAppHideFromPageOnHideWhenMpDefer(app, opts) {
  if (isH5()) return;
  if (state$1.pendingBackgroundResume) return;
  cancelPageAppHideDefer();
  pageAppHideDeferTimer = setTimeout(function () {
    pageAppHideDeferTimer = undefined;
    if (state$1.pendingBackgroundResume) return;
    handleAppHide(app, opts);
  }, PAGE_APP_HIDE_DEFER_MS);
}

/**
 * Vue2 部分端进后台只触发 page onHide，须在此时补 `handleAppHide`。
 *
 * 普通切页也会触发 page onHide，**不能**无条件补记（否则多报 lt=3）。
 * 对齐私有版 `pageHide`：仅当 `__licationHide` 为真时不再发页面离开；此处等价于：
 *   - H5：`document.visibilityState === 'hidden'` 才补记；
 *   - 其它端：短时延迟，若下一页 onShow 则取消（切页），否则视为进后台。
 */
function tryVue2AppHideFromPageOnHide(app, opts) {
  if (state$1.pendingBackgroundResume) return;
  if (isH5()) {
    tryAppHideFromPageOnHideWhenH5Hidden(app, opts);
    return;
  }
  tryAppHideFromPageOnHideWhenMpDefer(app, opts);
}

/**
 * 取 collector；未 install 时返回 undefined（调用方需负责 noop）。
 */
function safeCollector(app) {
  return app.getCollector();
}
/**
 * 将 onLaunch / onShow 透传的 path 归一为 `markEntryPage` 使用的 route（去 query、去前导 `/`）。
 *
 * 与 `getCurrentRoute()` 常见返回值对齐，避免入口登记与实际页面 path 不一致。
 */
function normalizePathForEntryMark(raw) {
  var _a;
  if (!raw || typeof raw !== 'string') return '';
  var noQuery = (_a = raw.split('?')[0]) !== null && _a !== void 0 ? _a : '';
  return noQuery.startsWith('/') ? noQuery.slice(1) : noQuery;
}
/**
 * 新会话首报：仅发一条 `lt=1`（Launch），新会话字段随之上行。
 *
 * 重要约束（修复 lvts=0 / lvts 缺失缺陷）：
 *   - 进程内首次 lt=1（cold_launch）调用 `buildVisitFields`；
 *   - cst=2/3 新会话 lt=1 调用 `buildVisitFieldsForSessionRenewal`，仍携带 fvts/lvts/tvc，
 *     避免 lvts 缺失被服务端误判为新用户。
 *   - 通过 `firstVisitEmittedInProcess` 哨兵区分上述两条路径。
 *   - `cst` 入参仅用于将来可能的本地侧打印 / 监控；上行字段已由 statData 从 session
 *     snapshot 中读取（出口字段名为 `cst`）。
 *   - `url` 参数：参数文档要求 `lt=1` 携带当前启动页的完整 url；冷启动 / app_show
 *     可从 launch options.path 兜底；page_show 触发的 cst=3 由调用方直接传当前页路径。
 */
function reportNewSession(c, _cst, scene, now, attachVisit) {
  var url = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : '';
  var visit;
  if (attachVisit && !firstVisitEmittedInProcess) {
    firstVisitEmittedInProcess = true;
    visit = tryRun(function () {
      return buildVisitFields(now);
    }, undefined);
  } else {
    // 续会话（attachVisit=false），或同进程内冷启 lt=1 已发过又被二次触发
    // （attachVisit=true 但 firstVisitEmittedInProcess 已 true）：都复用 renewal 字段，
    // 确保 lt=1 始终携带 fvts/lvts/tvc，杜绝"裸 lt=1 缺 lvts 被服务端按新增计入"。
    visit = tryRun(function () {
      return buildVisitFieldsForSessionRenewal(now);
    }, undefined);
  }
  var payload = {
    lt: LT.Launch,
    t: now,
    sc: scene,
    visit: visit
  };
  // url 仅当非空时携带；避免 lt=1 上行体出现 url=""（参数文档要求 url 至多 255 字符，但允许缺省）。
  if (url) payload.url = url;
  c.report(payload);
}
/** 进程内是否已发过首批访问字段（fvts/lvts/tvc）。 */
var firstVisitEmittedInProcess = false;
/**
 * 标题三元组快照代数：hide 优先写入快照并 ++；show 尾部 microtask 携带快照时的代数，
 * 若已被 hide 抢先递增则丢弃 microtask，避免「新页刚灌的 ttpj」顶替「离开页」应有的 ttn/ttc。
 */
var titleSnapGeneration = 0;
/** 在同步栈清空后再采样标题，确保晚于页面自己的 onShow / setNavigationBarTitle。 */
function scheduleDeferredTitleSnapshot() {
  var gen = titleSnapGeneration;
  var run = typeof queueMicrotask === 'function' ? queueMicrotask : function (fn) {
    void Promise.resolve().then(fn);
  };
  run(function () {
    tryRun(function () {
      if (gen !== titleSnapGeneration) return;
      state$1.lastPageTitleSnap = Object.assign({}, getCurrentTitle());
    }, undefined);
  });
}
/**
 * App.onLaunch：冷启动入口。
 *
 * 流程：
 *   1. ensureSession('cold_launch') → cst=1，必产新 session。
 *   2. 发一条 lt=1（携带 sid/cst/fvts/lvts/tvc/sc/url）。
 *   3. 异步抓 push CID，成功后发 lt=101。
 *   4. 兜底 onLaunch options 可能携带 scene / path（小程序）；path 透传成 lt=1 的 url。
 */
function handleLaunch(app) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var c = safeCollector(app);
  if (!c) return;
  var now = nowSec();
  var scene = tryRun(function () {
    return getLaunchScene(options.scene);
  }, '');
  var result = tryRun(function () {
    return ensureSession('cold_launch', {
      now: now,
      scene: scene
    });
  }, null);
  if (!result) return;
  // 冷启动同样视为新会话：清旧入口登记，再按 launch path 登记入口，最后发 lt=1（不含 iey，入口仅 lt=11）。
  tryRun(function () {
    return clearEntry();
  }, undefined);
  var url = options.path || '';
  var entryKey = normalizePathForEntryMark(url);
  if (entryKey) {
    tryRun(function () {
      return markEntryPage(entryKey);
    }, undefined);
  }
  reportNewSession(c, result.cst || CST.ColdLaunch, scene, now, true, url);
  if (opts.enablePush) {
    void getPushClientId({
      enabled: true,
      timeoutMs: opts.pushTimeoutMs
    }).then(function (r) {
      if (!r.ok || !r.cid) return;
      var c2 = safeCollector(app);
      if (!c2) return;
      c2.report({
        lt: LT.Push,
        cid: r.cid,
        t: nowSec()
      });
    }).catch(function (e) {
      return logger.warn('[uni统计 2.0] push cid fetch failed', e);
    });
  }
}
/**
 * 消费「从后台回前台」会话判定（cst=2）；返回 true 表示已处理（含防抖跳过但仍保留 pending）。
 *
 * Vue2：Page onShow 常早于 App onShow，且 hide 过程中可能误触发一次 page onShow，
 * 若在那时清空 pending/wasBackgrounded，App onShow 将看不到后台标记（用户截图现象）。
 */
function tryConsumeBackgroundResume(app) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var _opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var _from = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'unknown';
  if (!state$1.pendingBackgroundResume) {
    return false;
  }
  var bgEnterAt = state$1.backgroundEnteredAt;
  if (bgEnterAt <= 0) {
    return false;
  }
  var c = safeCollector(app);
  if (!c) {
    return false;
  }
  var now = nowSec();
  var elapsed = now - bgEnterAt;
  if (elapsed < BACKGROUND_RESUME_DEBOUNCE_SEC) {
    state$1.suppressNextPageLogAfterResume = true;
    return true;
  }
  state$1.wasBackgrounded = false;
  state$1.suppressNextPageLogAfterResume = true;
  state$1.lastRouteEnterTime = now;
  var scene = tryRun(function () {
    return getLaunchScene(options.scene);
  }, '');
  var result = tryRun(function () {
    return ensureSession('app_show', {
      now: now,
      scene: scene,
      backgroundEnteredAt: bgEnterAt
    });
  }, null);
  state$1.pendingBackgroundResume = false;
  state$1.backgroundEnteredAt = 0;
  if (!result || !result.isNew) {
    return true;
  }
  tryRun(function () {
    return clearEntry();
  }, undefined);
  var url = options.path || state$1.lastRoute || '';
  var entryKey = normalizePathForEntryMark(url);
  if (entryKey) {
    tryRun(function () {
      return markEntryPage(entryKey);
    }, undefined);
  }
  reportNewSession(c, result.cst || CST.BackgroundTimeout, scene, now, false, url);
  markBackgroundResumeLt1Emitted(now);
  void c.flush(true).catch(function (e) {
    return logger.warn('[uni统计 2.0] flush after new session (app_show) failed', e);
  });
  return true;
}
/**
 * 应用从后台进入前台。
 *
 * 流程：
 *   1. `tryConsumeBackgroundResume`（pending）→ ensureSession('app_show') / cst=2。
 *   2. isNew=true 时发一条 lt=1，并 **flush(true)**。
 *   3. 无 pending 时仅处理 scene 变化等（少见）。
 */
function handleAppShow(app) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  if (tryConsumeBackgroundResume(app, options, opts, 'handleAppShow')) return;
  var c = safeCollector(app);
  if (!c) return;
  var now = nowSec();
  var scene = tryRun(function () {
    return getLaunchScene(options.scene);
  }, '');
  if (shouldSkipDuplicateBackgroundResumeLt1(now)) {
    tryRun(function () {
      return syncLastScene(scene);
    }, undefined);
    return;
  }
  var result = tryRun(function () {
    return ensureSession('app_show', {
      now: now,
      scene: scene
    });
  }, null);
  if (!result || !result.isNew) {
    return;
  }
  tryRun(function () {
    return clearEntry();
  }, undefined);
  var url = options.path || state$1.lastRoute || '';
  var entryKey = normalizePathForEntryMark(url);
  if (entryKey) {
    tryRun(function () {
      return markEntryPage(entryKey);
    }, undefined);
  }
  reportNewSession(c, result.cst || CST.BackgroundTimeout, scene, now, false, url);
  markBackgroundResumeLt1Emitted(now);
  void c.flush(true).catch(function (e) {
    return logger.warn('[uni统计 2.0] flush after new session (app_show) failed', e);
  });
}
/**
 * 应用进入后台。
 *
 * 流程：
 *   1. markBackground(now)：写 bgTs，让下次 app_show 能算超时。
 *   2. 若存在当前页且启用页面日志：先发一条 lt=11，闭合"离开当前页"语义（含 url/urlref/urlref_ts/iey/ppiey/title）。
 *   3. 再发 lt=3：保留"应用进入后台"语义（urlref=urlref_ts 指向后台前最后可见页）。
 *   4. 进入后台后强制 flush（force=true），尽量在被 kill 前送出。
 */
function handleAppHide(app) {
  var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  if (state$1.pendingBackgroundResume) return;
  var c = safeCollector(app);
  if (!c) return;
  var now = nowSec();
  state$1.wasBackgrounded = true;
  state$1.pendingBackgroundResume = true;
  state$1.backgroundEnteredAt = now;
  tryRun(function () {
    return markBackground(now);
  }, undefined);
  var deltaStay = state$1.lastRouteEnterTime > 0 ? now - state$1.lastRouteEnterTime : 0;
  var stayed = clampUrlrefStaySec(deltaStay);
  if (state$1.lastRoute && opts.enablePageLog !== false) {
    var exitedUrl = state$1.lastRouteFull || state$1.lastRoute;
    var ref = state$1.beforeLastRouteFull || state$1.beforeLastRoute || '';
    var snap = state$1.lastPageTitleSnap;
    var payload = {
      lt: LT.Page,
      t: now,
      url: exitedUrl,
      urlref_ts: stayed,
      iey: state$1.lastIey,
      ppiey: state$1.prevIey,
      ttn: snap.ttn,
      ttpj: snap.ttpj,
      ttc: snap.ttc
    };
    if (ref) payload.urlref = ref;
    c.report(payload);
    if (state$1.lastIey) {
      tryRun(function () {
        return markEntryDeparted();
      }, undefined);
      state$1.lastIey = false;
    }
  }
  c.report({
    lt: LT.Hide,
    t: now,
    urlref: state$1.lastRoute,
    urlref_ts: stayed
  });
  void c.flush(true).catch(function (e) {
    return logger.warn('[uni统计 2.0] flush on hide failed', e);
  });
}
/**
 * Page.onShow：页面前台展示。
 *
 * `lt=11`（页面日志）在**进入新页**的 `onShow` 触发，但语义描述的是**刚刚离开的页面**
 *（只有离开后才能闭合停留时长、导航栏标题等）：
 *
 *   - `url`：离开页的完整路径（含 query），来自上一次 onShow 结束时登记的 `lastRouteFull`。
 *   - `urlref`：再上一层的来源页（「上上个页面」），来自 `beforeLastRouteFull`；
 *     首次从启动页外跳（只有一层来源）时不带 `urlref`。
 *   - `urlref_ts`：离开页停留秒数（`now - lastRouteEnterTime`，不足 1 秒按 1 秒，对齐私有版）。
 *   - `iey` / `ppiey`：分别对应**离开页**是否仍为有效入口、`urlref` 指向页是否仍为有效入口
 *     （会话内仅**首次离开**登记入口为 1；循环回到入口后再离开不算）。
 *   - `ttn` / `ttpj` / `ttc`：三维独立内存（API 导航栏 / pages.json / uni.report('title')），
 *     **同一事件可同时非空**。离开页快照优先在 **`onHide` 且 `clearPageTitle` 之前**落盘；
 *     无 hide 场景依赖 **microtask**（晚于业务 `onShow`）— 由 `titleSnapGeneration` 防止被下一页 show 尾部误覆盖。
 *
 * 首次应用内 onShow（无前序页面）不发 `lt=11`。`enablePageLog=false` 时跳过整段 `lt=11`。
 */
function handlePageShow(app, vm) {
  var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var c = safeCollector(app);
  if (!c) return;
  if (state$1.pendingBackgroundResume && shouldEarlyConsumeBackgroundResumeInMixin()) {
    tryConsumeBackgroundResume(app, {}, opts, 'handlePageShow');
  }
  var now = nowSec();
  var route = tryRun(function () {
    return getCurrentRoute(vm);
  }, '');
  var url = tryRun(function () {
    return getCurrentRouteWithQuery(vm);
  }, '') || route;
  /**
   * H5/部分端存在"App.onShow 也会打到 mixin onShow"的情况，此时 this 并非页面 vm，
   * route/fullPath 为空。该事件应由 `handleAppShow` 处理，不能当 page_show。
   */
  if (!route && !url) return;
  var result = tryRun(function () {
    return ensureSession('page_show', {
      now: now
    });
  }, null);
  if (!result) return;
  // 每页重置「自定义上报标题」维（ttc）；注入 pages.json 导航标题 → `ttpj`。
  //
  // **禁止**在此处调用 `clearPageTitle()`：uni-app 页面 `onLoad` 早于统计 mixin 的 `onShow`，
  // 业务常在 `onLoad` 里 `uni.setNavigationBarTitle`，拦截器已写入 `ttn`；若此处再清 page，
  // 会把刚设好的 ttn 抹掉。**跨页**时由 `handlePageHide` 在快照后 `clearPageTitle` 即可。
  tryRun(function () {
    return setReportTitle('');
  }, undefined);
  tryRun(function () {
    return setConfigTitle(getPagesJsonNavigationTitle(route));
  }, undefined);
  if (result.isNew) {
    // 新会话：清 entry → 先登记当前页为会话入口（与 lt=1「落地即入口」一致）→ 再发 lt=1。
    tryRun(function () {
      return clearEntry();
    }, undefined);
  }
  if (route) {
    tryRun(function () {
      return markEntryPage(route);
    }, undefined);
  }
  if (result.isNew) {
    // cst=3：复用 committed visit 字段，与私有版 sendReportRequest 对齐。
    // 注意：lt=1（新会话首报）**不受** enablePageLog 控制 —— 与私有版语义一致，
    // is_page_report 仅拦截 pageShow/pageHide，不影响 launch/appShow/appHide。
    reportNewSession(c, result.cst || CST.PageInactiveTimeout, '', now, false, url);
  }
  // 存在上一页 → 发 lt=11：描述「离开的上一页」，而非当前 vm 所在页。
  var shouldSuppressPageLog = state$1.suppressNextPageLogAfterResume;
  if (state$1.lastRoute && opts.enablePageLog !== false && !shouldSuppressPageLog) {
    var deltaStay = state$1.lastRouteEnterTime > 0 ? now - state$1.lastRouteEnterTime : 0;
    var stayed = clampUrlrefStaySec(deltaStay);
    var exitedUrl = state$1.lastRouteFull || state$1.lastRoute;
    var ref = state$1.beforeLastRouteFull || state$1.beforeLastRoute || '';
    var snap = state$1.lastPageTitleSnap;
    var payload = {
      lt: LT.Page,
      t: now,
      url: exitedUrl,
      urlref_ts: stayed,
      // 离开页是否入口页 / urlref 指向页是否入口页（进入新页前状态尚未被本轮覆盖）。
      iey: state$1.lastIey,
      ppiey: state$1.prevIey
    };
    if (ref) payload.urlref = ref;
    // 三维并列上行，不因其一存在而省略其它；空串由 builder/omit 统一处理
    payload.ttn = snap.ttn;
    payload.ttpj = snap.ttpj;
    payload.ttc = snap.ttc;
    c.report(payload);
    if (state$1.lastIey) {
      tryRun(function () {
        return markEntryDeparted();
      }, undefined);
    }
  }
  // 轮换路由链：当前页在下一轮成为「上一页」。
  state$1.beforeLastRoute = state$1.lastRoute;
  state$1.beforeLastRouteFull = state$1.lastRouteFull;
  state$1.prevIey = state$1.lastIey;
  state$1.lastIey = !!route && tryRun(function () {
    return isEntryForIey(route);
  }, false);
  state$1.lastRoute = route;
  state$1.lastRouteFull = url;
  state$1.lastRouteEnterTime = now;
  state$1.suppressNextPageLogAfterResume = false;
  // 不在此处同步快照：此时 lastRoute 已指向新页，getCurrentTitle 会是新页 ttpj+空 ttn，造成顶替。
  // 离开页快照见 handlePageHide（优先）；否则见 scheduleDeferredTitleSnapshot。
  scheduleDeferredTitleSnapshot();
  state$1.isHide = false;
  // cst=3 新会话：本 tick 内可能已入队 lt=1 与（若有上一页）lt=11；serializer 按 LT_ORDER
  // 保证同批内 lt=1 先于 lt=11。此处强制 flush，避免仍等 reportInterval 才被杀死丢锚点。
  if (result.isNew) {
    void c.flush(true).catch(function (e) {
      return logger.warn('[uni统计 2.0] flush after new session (page_show) failed', e);
    });
  }
}
/**
 * Page.onHide / Page.onUnload：页面隐藏 / 卸载。
 *
 * 私有版用 `isHide` 区分 onUnload 是隐藏还是真离开；本模块同样兼容。
 *
 * 公有版调整（与 `docs/uni统计上报参数.md` 对齐）：
 *   - `lt=11` 不在 onHide 上报；页面离开闭环由「下一次 `handlePageShow` 或 `handleAppHide`」触发。
 *   - onHide 仅做收尾：标记 isHide、清掉自定义 title，避免下次新页空标题。
 *   - lastRoute / lastRouteEnterTime / lastIey 保持不变，由 `handlePageShow` 统一切换。
 */
function handlePageHide(app, _vm) {
  var c = safeCollector(app);
  if (!c) return;
  state$1.isHide = true;
  // 离开前快照：此时仍保留「本页」ttpj/ttn/ttc；清空 page 维后仅丢 ttn，故必须先快照
  titleSnapGeneration++;
  state$1.lastPageTitleSnap = Object.assign({}, getCurrentTitle());
  tryRun(function () {
    return clearPageTitle();
  }, undefined);
}
/**
 * 已经被本模块"异步重抛"过的错误实例，用于阻断 `onError → 重抛 → onError` 死循环。
 *
 * ## 选 WeakSet 的原因
 *   - 弱引用语义：业务方在外部 catch 这些 error 后，error 仍可被 GC，不内存泄漏。
 *   - uni-app 全端原生支持（H5 / 微信/支付宝/百度/字节 等小程序 / App-iOS/Android /
 *     nvue / uvue / 鸿蒙）—— vue runtime 自身大量使用 WeakSet/WeakMap 做响应式，
 *     任何不支持 WeakSet 的环境，vue 本身就起不来。
 *
 * ## 为什么仍然加 typeof 守卫
 *   作为 SDK 必须 defensive。万一极端环境（自定义沙箱阉割、业务代码 `delete
 *   globalThis.WeakSet`、SSR mock 等）导致 `new WeakSet()` 抛错，会让整个统计模块
 *   在初始化期 `ReferenceError` 加载失败 —— 过激的失败模式。
 *
 *   降级策略：退化为 has=false / add=noop 的 stub。后果是失去防重入保护，但 SDK
 *   仍可正常工作；最坏情况（小程序端 setTimeout 重抛被 mixin 二次接住）会触发
 *   一次额外的 setTimeout（仍是异步、不会同步阻塞），第二次 setTimeout 抛出后会
 *   到达全局 onError，仍然不会无限循环 —— 影响完全可控。
 *
 * ## 仅处理 object 类型
 *   非 object 错误（极少见的 `throw 'string'` / `throw 42` 等）无法进 WeakSet；
 *   且重抛非 object 在多数端的全局 onError 不会再次触发 vue mixin 的 onError，
 *   无重入风险，无需特殊处理。
 */
var rethrownErrors = typeof WeakSet === 'function' ? new WeakSet() :
// 极端环境降级：has=false 永不命中，add=noop；本模块只用 has/add 两个方法，
// 其它方法（delete / [Symbol.toStringTag]）调用方不依赖，类型断言即可。
{
  has: function has() {
    return false;
  },
  add: function add() {
    return rethrownErrors;
  }
};
/**
 * onError：上报错误（lt=31）+ 异步重抛，让错误回归原生 "Uncaught Error" 通路。
 *
 * ## 设计目标：统计是**旁路监听**，绝不侵入业务方的报错体验
 *
 * ### 私有版（含早期公有版）的两种错误做法都不达标
 *
 * 1. **私有版 `src/index.js#onError`**：仅 `stat.error(e)`，**完全吞掉错误**。
 *    一旦 mixin 注册了 onError，uni-app/Vue 视为业务已处理 → Vue 不再 console.error
 *    → 业务方在 H5 端排错时控制台一片空白，看不到任何 stack。
 *
 * 2. **早期公有版 `console.error(e)` 兜底**：能看到 stack，但 devtools 会把
 *    `console.error` 的**调用文件**（即 SDK 路径 `uni-stat-public.es.js:行号`）
 *    显示在控制台日志右侧的"来源"列。业务方误以为统计 SDK 出现在他们的错误栈里，
 *    与"旁路监听"承诺相悖。
 *
 * ### 当前方案：`setTimeout(() => { throw e }, 0)` 异步重抛（**仅非小程序**）
 *
 * - **H5 / App 等**：错误进入浏览器 / 原生 "Uncaught Exception" 通路（同 `window.onerror`），
 *   与**完全没接入统计**时的默认行为一致，且控制台「来源」指向用户任务而非 SDK。
 *
 * - **各小程序（`mp-*`）**：**不重抛**。运行时已在首次异常路径打印 `MiniProgramError` 等；
 *   若再 `setTimeout(throw)`，会二次进入全局 `onError`，且微信往往传入**新的包装对象**，
 *   `WeakSet` 无法按引用去重 → 多条 `lt=31`、控制台刷屏。统计在此只做旁路上报。
 *
 * ### 防重入（主要针对仍走重抛的环境）
 *
 * 重抛后可能被二次回调；用 `rethrownErrors`(WeakSet) 标记已处理的 error 实例。
 *
 * ### 顺序
 *
 * 1. **先标记重入防护** —— 防止极端竞态下 setTimeout 在同步上报完成前已 fire。
 * 2. **再上报** —— 同步执行，确保 lt=31 一定入队。
 * 3. **非小程序**：**最后**异步重抛 —— `setTimeout 0` 排到下一 task；小程序端跳过此步。
 *
 * 外层 `try/catch` 仅兜底 `reportError` 自身抛错（与私有版一致）；`tryRun` 兜底
 * `setTimeout` 在极端环境（如 SSR / 被 mock 的 timer）下不可用的情况。
 */
function handleError(app, e) {
  var isObj = (0, _typeof2.default)(e) === 'object' && e !== null;
  if (isObj && rethrownErrors.has(e)) return;
  if (isObj) rethrownErrors.add(e);
  try {
    app.reportError(e);
  } catch (err) {
    logger.warn('[uni统计 2.0] handleError failed', err);
  }
  if (isMp()) {
    return;
  }
  tryRun(function () {
    setTimeout(function () {
      throw e;
    }, 0);
  }, undefined);
}
function getUni$7() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 是否由 mixin 分发 App 级 onShow/onHide（对齐私有版 `stat.show` / `stat.hide`）。
 *
 * - Vue2：始终走 mixin（`load_stat` 不注册 uni.onAppShow/Hide）。
 * - Vue3：仅 H5 / nvue 走 mixin；小程序等走 `uni.onAppShow` / `onAppHide`。
 *
 * 使用赋值而非连续 `return`：公有版 dist 经 Rollup 打包时，连续 return 会导致
 * `#ifdef VUE3` 分支被 tree-shake；应用构建再剥离 `#ifndef VUE3` 后函数体为空 → undefined。
 */
function shouldMixinDispatchAppLifecycle() {
  var result = isH5() || getPlatform() === 'n' || isNvue();
  result = true;
  return result;
}
/**
 * 是否注册 `uni.onAppShow` / `onAppHide`（对齐私有版 `index.js#load_stat` VUE3 分支）。
 *
 * 仅 Vue3 且非 H5、非 nvue（即小程序等）为 true；Vue2 必须为 false。
 */
function shouldBindUniAppLifecycle() {
  var result = !isH5() && getPlatform() !== 'n' && !isNvue();
  result = false;
  return result;
}
var uniAppHookRegistry = {
  showBound: false,
  hideBound: false,
  appShowCb: undefined,
  appHideCb: undefined
};
/**
 * 订阅应用级 `uni.onAppShow` / `onAppHide`；`uni` 或 API 未就绪时返回 false，可稍后重试。
 *
 * show/hide 分别绑定：避免 `onAppShow` 晚就绪时连 `onAppHide` 也无法注册（lt=3 缺失）。
 */
function tryBindUniAppLifecycle(app) {
  var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  if (!shouldBindUniAppLifecycle()) return false;
  var u = getUni$7();
  if (!u) return false;
  if (!uniAppHookRegistry.showBound && typeof u.onAppShow === 'function') {
    uniAppHookRegistry.appShowCb = function (e) {
      return handleAppShow(app, e !== null && e !== void 0 ? e : {}, opts);
    };
    tryRun(function () {
      return u.onAppShow(uniAppHookRegistry.appShowCb);
    }, undefined);
    uniAppHookRegistry.showBound = true;
  }
  if (!uniAppHookRegistry.hideBound && typeof u.onAppHide === 'function') {
    uniAppHookRegistry.appHideCb = function () {
      return handleAppHide(app, opts);
    };
    tryRun(function () {
      return u.onAppHide(uniAppHookRegistry.appHideCb);
    }, undefined);
    uniAppHookRegistry.hideBound = true;
  }
  return uniAppHookRegistry.showBound && uniAppHookRegistry.hideBound;
}
/** 解绑 `tryBindUniAppLifecycle` 注册的回调。 */
function unbindUniAppLifecycle() {
  if (!uniAppHookRegistry.showBound && !uniAppHookRegistry.hideBound) return;
  var cur = getUni$7();
  if (uniAppHookRegistry.showBound && uniAppHookRegistry.appShowCb && (cur === null || cur === void 0 ? void 0 : cur.offAppShow)) {
    tryRun(function () {
      return cur.offAppShow(uniAppHookRegistry.appShowCb);
    }, undefined);
  }
  if (uniAppHookRegistry.hideBound && uniAppHookRegistry.appHideCb && (cur === null || cur === void 0 ? void 0 : cur.offAppHide)) {
    tryRun(function () {
      return cur.offAppHide(uniAppHookRegistry.appHideCb);
    }, undefined);
  }
  uniAppHookRegistry.showBound = false;
  uniAppHookRegistry.hideBound = false;
  uniAppHookRegistry.appShowCb = undefined;
  uniAppHookRegistry.appHideCb = undefined;
}
/**
 * 装配 vue mixin；Vue3 小程序等另由 `tryBindUniAppLifecycle` 订阅 uni 应用前后台。
 *
 * 与私有版 `src/index.js` + `core/stat.js#show|hide` 对齐：
 *   - Vue2：仅 `Vue.mixin`，App/Page 均在 mixin 的 onShow/onHide 内分支。
 *   - Vue3：H5/nvue 的 App 前后台在 mixin；其它端用 uni.onAppShow/onAppHide。
 */
function bindLifecycle(app) {
  var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var bound = true;
  var mixin = {
    onLaunch: function onLaunch() {
      var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      handleLaunch(app, options, opts);
    },
    onLoad: function onLoad() {
      // 保留钩子位，用于未来扩展（query 收集等）；当前 noop。
    },
    onShow: function onShow() {
      var vmType = getPageVmType(this);
      cancelPageAppHideDefer();
      if (state$1.pendingBackgroundResume && shouldEarlyConsumeBackgroundResumeInMixin()) {
        tryConsumeBackgroundResume(app, {}, opts, 'mixin.onShow');
      }
      state$1.isHide = false;
      if (vmType === 'page') {
        handlePageShow(app, this, opts);
      }
      if (shouldMixinDispatchAppLifecycle() && vmType === 'app') {
        handleAppShow(app, {}, opts);
      }
    },
    onHide: function onHide() {
      state$1.isHide = true;
      if (getPageVmType(this) === 'page') {
        handlePageHide(app);
        tryVue2AppHideFromPageOnHide(app, opts);
      }
      if (shouldMixinDispatchAppLifecycle() && getPageVmType(this) === 'app' && !state$1.pendingBackgroundResume) {
        handleAppHide(app, opts);
      }
    },
    onUnload: function onUnload() {
      if (state$1.isHide) {
        state$1.isHide = false;
        return;
      }
      handlePageHide(app);
    },
    onError: function onError(e) {
      handleError(app, e);
    }
  };
  if (shouldBindUniAppLifecycle()) {
    tryBindUniAppLifecycle(app, opts);
  }
  return {
    mixin: mixin,
    tryBindUniAppHooks: function tryBindUniAppHooks() {
      return shouldBindUniAppLifecycle() && tryBindUniAppLifecycle(app, opts);
    },
    unbind: function unbind() {
      if (!bound) return;
      bound = false;
      unbindUniAppLifecycle();
    }
  };
}

/**
 * 公有版常量与可配置项的集中定义（版本号、URL、超时阈值等）。
 *
 * 该模块只导出**编译期常量**与**默认值**；运行时可变配置走 `runtime/StatApp` 注入。
 */
/**
 * 上行字段 `usv` 取值：**uni-app 编译器版本号**（与权威参数文档
 * `docs/uni统计上报参数.md` 中 `usv: "4.24"` 示例对齐）。
 *
 * 与私有版 `src/config.ts` 保持同源做法：直接读 `process.env.UNI_COMPILER_VERSION`，
 * 由 uni-cli 在用户应用打包阶段通过 vite `define` 替换成字面量字符串；
 * 运行时取不到时回退为空串，避免拼到 URL 时变成 `undefined`。
 *
 * 注意：这里**不再**硬编码统计实现版本。统计入口由 `src/plugin/index.ts`
 * 的统计类型（`public` / `private`）控制；
 * 与 `usv` 字段无关。
 */
var STAT_VERSION_PUBLIC = "5.39" || false;
/** 1.0 通道（HTTP）默认上报地址。 */
var STAT_URL = 'https://tongji.dcloud.io/uni/stat';
/** H5 image 兜底通道（绕过跨域）。 */
var STAT_H5_URL = 'https://tongji.dcloud.io/uni/stat.gif';
/** 默认上报间隔（秒）。queue 节流阈值。 */
var REPORT_INTERVAL_SEC = 10;
/** HTTP 协议层最大重试次数（含首次）。 */
var HTTP_MAX_RETRIES = 3;
/** Cloud 协议层最大重试次数（含首次）。 */
var CLOUD_MAX_RETRIES = 2;
/** Image 协议层最大重试次数（含首次）。 */
var IMAGE_MAX_RETRIES = 2;
/** 重试基础延迟（指数退避）。 */
var RETRY_BASE_DELAY_MS = 1000;
/**
 * 微信小程序是否用 `wx.preloadAssets` + `WebTrack.gif` GET 上报。
 *
 * - `true`（默认）：`mp-weixin` 走 preload 信标；无 API 时回退 `uni.request` GET。
 * - `false`：微信与其它宿主一样走 `uni.request` GET（query 与 H5 一致）。
 *
 * 可在 `createImageChannel({ mpWeixinPreloadReport: false })` 覆盖。
 */
var MP_WEIXIN_USE_PRELOAD_ASSETS_REPORT = true;
/**
 * 微信 `wx.preloadAssets` 单次等待上限（ms）。
 *
 * 冷启动首包常慢于 10s（DNS/TLS/首连），而 image 通道默认 `timeoutMs=10000` 会先于
 * `success` 触发 SDK 超时；Network 里请求可能已是 200。默认放宽到 30s，`uni.request` GET 仍用 10s。
 */
var MP_WEIXIN_PRELOAD_TIMEOUT_MS = 30000;
/**
 * 微信小程序 preload 冷启动首包 flush 延迟（ms）。
 *
 * `onLaunch` 入队 lt=1 后，`queue.shouldFlush()` 会因 `lastFlushAt=0` 立即为 true；
 * 若在 App 尚未完成启动时调用 `wx.preloadAssets`，易出现 30s 无 success。延迟后再 flush，
 * 用于验证「启动时机」是否为根因（方案 C）。设为 `0` 则关闭延迟。
 */
var MP_WEIXIN_PRELOAD_FIRST_FLUSH_DELAY_MS = 2000;
/**
 * App 渠道首包 flush 延迟（ms）。
 *
 * App 自定义渠道来自原生 `plus.runtime.channel`。极少数设备/基座上，统计 install
 * 或首个 lt=1 入队时该值可能还未就绪；给首个自动 flush 一个很短的窗口，发送前
 * `collector.resolveUploadFields` 会再次读取并补齐 `ch`。设为 `0` 可关闭。
 */
var APP_CHANNEL_FIRST_FLUSH_DELAY_MS = 300;
/**
 * 单条事件序列化后允许的最大字节数。
 *
 * 阈值取舍：
 *   - GET 上报（`/WebTrack` / `/WebTrack.gif`）URL 上限约 6KB（见 `docs/image-url-too-long-修复说明.md`）；
 *     扣掉 host / ProjectId / TopicId / Source / Time 等固定 query 后，留给
 *     `Logs=encodeURIComponent(payload.requests)` 约 5.8KB 量级。
 *   - `encodeURIComponent` 对纯 ASCII 膨胀 ~1.05x，对中英混排 ~1.5–2x，对纯中文最坏 3x。
 *   - 取 **4KB 作为单条事件上限**：保证 ASCII 场景（含大段 Error stack）能放进单批；
 *     纯中文极端场景下，由 `chunkEvents` 单条独占一片 + image preflight 在 URL 编码后
 *     再做一次 6144 字节硬截断兜底。
 *   - 业务错误 stack 通常 ~1–3KB，4KB 足够；超 4KB 的单条多半是 base64 图片 / 大段 JSON
 *     这类**应该被业务自身收敛**的场景，直接丢弃并 warn 比静默卡死管道更安全。
 *
 * 超过本阈值的单条事件直接在 `queue.enqueue()` 内丢弃并 warn —— 不入桶、不持久化、
 * 不进入重试队列，避免 81KB 这种"任何 batch 切多细都过不了"的死信卡死管道。
 *
 * 参考排错文档：`docs/image-url-too-long-修复说明.md`。
 */
var SINGLE_EVENT_MAX_BYTES = 4 * 1024;
/**
 * 单批 `requests`（已 `JSON.stringify(events)`）允许的最大字节数。
 *
 * 与 GET URL 长度上限相关：`encodeURIComponent` 保守按 3x 估，
 * 本常量与 `createImageChannel.maxRequestBytes()` 取 min 后由 collector 切片。
 */
var BATCH_REQUESTS_MAX_BYTES = 4 * 1024;
/** 单批最多容纳的事件数；与字节阈值取 min 作为切片边界。 */
var BATCH_MAX_EVENTS = 30;
/**
 * 内存上报桶（主队列）允许容纳的事件总数上限。
 *
 * 设置原因：通道长期不可用时，失败批次会反复 `rollback` 回桶，且每次 `enqueue`/`rollback`
 * 都会 `persistBucket` 落盘。若无上限，内存与 storage 会随离线时长无界增长，最终可能触发
 * 小程序 storage 配额异常甚至 OOM。超过本上限时，`enqueue` 按 FIFO 丢弃**最旧**事件
 * （优先从当前最大的桶丢，尽量保住体量小但关键的 lt=1/lt=3），并 warn。
 *
 * 取值 1000：以单条均值约 0.5–1KB 估算，约占 0.5–1MB，远低于各端 storage 配额；
 * 正常在线（10s flush）场景永远触不到，仅在长时间离线积压时生效。
 */
var QUEUE_MAX_EVENTS = 1000;
/**
 * 单条 retry 队列条目允许的最大重放次数。
 *
 * 设置原因：`recoverRetry` 每次冷启串行重放历史 payload，对永久错误（例如曾经误塞入
 * 队列的超长 payload、协议早期版本的脏数据）只会反复 fail，永远卡在队列前部把后续
 * 健康 payload 也拖死。超过本阈值后由 `markAttempt` 自动 ack 删除（死信清理）。
 */
var RETRY_MAX_ATTEMPTS = 5;
var IMAGE_REPORT_DEFAULTS = {
  host: 'https://tongji-collector.dcloud.net.cn',
  /** 正式环境 */
  projectId: '964f0397-af5d-45bf-99d6-8fb3500d7849',
  topicId: '8563e231-f4cd-4ab0-8870-917e4b04e810'
  // 以下为历史测试环境（已停用，勿删便于回切排查）
  // projectId: '9fad19a2-b7f1-47f5-87ff-8621f545ab61',
  // topicId: '99b55c91-ed80-406e-b205-e9d18aca744d',
};
/**
 * uni-app appid。优先取构建期 `process.env.UNI_APP_ID`；未注入时返回 `''`，
 * 由调用方决定是否上报为 `'default'`。
 */
function getAppId$1() {
  var _a;
  return (_a = "__UNI__69B0F58") !== null && _a !== void 0 ? _a : '';
}

/**
 * 2.0 通道：uniCloud importObject 上报。
 *
 * 与私有版协议 1:1：
 *   `uni.__stat_uniCloud_space.importObject('uni-stat-receiver', { customUI: true }).report(payload)`
 *
 * 与私有版差异（修复点）：
 *   - 私有版 `sendRequest` 仅在 1.0 通道有 `_retry` 重试，2.0 通道**完全没有重试**，
 *     云函数偶发抖动会直接丢数据。本实现统一接入 `withRetry`（指数退避）。
 *   - 私有版直接读全局 `uni.__stat_uniCloud_space`，无法测试。本实现支持依赖注入
 *     `uniCloudSpace`（测试） / `getUniCloudSpace()`（运行时）。
 *   - `available()` 在 `space.importObject` 不可用时返回 false，调用方据此决定是否
 *     回退到 1.0 通道（由 selector 决策，本通道自身不做回退）。
 */
/**
 * 解析当前可用的 uniCloud space。
 *
 * 优先级：opts.uniCloudSpace > uni.__stat_uniCloud_space（`uni` 解析见 `infra/uniRuntime`）。
 * 都不可用返回 undefined，由 `available()` / `send()` 自行处理。
 */
/**
 * 校验云对象返回值是否表示业务失败。**只识别 uniCloud 标准失败约定，默认成功**，
 * 以避免把成功返回误判为失败而触发无谓重试：
 *   - `success === false`（显式布尔失败）
 *   - `errCode` 为非 0 的 number（uniCloud 云对象错误码约定；0 / 缺省 = 成功）
 *
 * **刻意不判断通用 `code` 字段**：部分接口用 `code: 200` 表示成功，若按「非 0 即失败」
 * 处理会把成功误判为失败、误入重试队列。未知返回形态一律视为成功（保守）。
 *
 * 命中失败约定时抛错，交由 `withRetry` / collector 走重试链路。
 */
function assertCloudResultOk(res) {
  if (!res || (0, _typeof2.default)(res) !== 'object') return;
  var r = res;
  if (r.success === false) {
    throw new Error('cloud receiver reported success=false');
  }
  if (typeof r.errCode === 'number' && r.errCode !== 0) {
    throw new Error('cloud receiver reported errCode=' + String(r.errCode));
  }
}
function resolveSpace(injected) {
  if (injected) return injected;
  var raw = resolveUniRuntime();
  var u = raw != null && (0, _typeof2.default)(raw) === 'object' ? raw : undefined;
  return u === null || u === void 0 ? void 0 : u.__stat_uniCloud_space;
}
function createCloudChannel() {
  var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var _a, _b;
  var receiverName = (_a = opts.receiverName) !== null && _a !== void 0 ? _a : 'uni-stat-receiver';
  var maxRetries = (_b = opts.maxRetries) !== null && _b !== void 0 ? _b : CLOUD_MAX_RETRIES;
  function getReceiver() {
    var space = resolveSpace(opts.uniCloudSpace);
    if (!space || typeof space.importObject !== 'function') return undefined;
    try {
      return space.importObject(receiverName, {
        customUI: true
      });
    } catch (e) {
      logger.warn('[uni统计 2.0] cloud importObject threw', e);
      return undefined;
    }
  }
  function once(payload) {
    var receiver = getReceiver();
    if (!receiver || typeof receiver.report !== 'function') {
      return Promise.reject(new Error('uniCloud space unavailable'));
    }
    return Promise.resolve(receiver.report(payload)).then(function (res) {
      // 云对象未 throw 但**业务结果显式失败**时，仍按失败处理以触发重试，
      // 避免"resolve 即成功"漏掉服务端拒收。仅识别明确的失败约定，默认视为成功，
      // 防止把未知返回形态误判为失败（保守）。
      assertCloudResultOk(res);
    });
  }
  return {
    name: '2.0',
    available: function available() {
      var space = resolveSpace(opts.uniCloudSpace);
      return !!(space && typeof space.importObject === 'function');
    },
    send: function send(payload) {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee2() {
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                _context2.prev = 0;
                _context2.next = 3;
                return withRetry(function () {
                  return once(payload);
                }, {
                  times: maxRetries,
                  baseDelayMs: RETRY_BASE_DELAY_MS,
                  sleep: opts.sleep
                });
              case 3:
                _context2.next = 9;
                break;
              case 5:
                _context2.prev = 5;
                _context2.t0 = _context2["catch"](0);
                logger.warn('[uni统计 2.0] 统计上报失败（云函数已重试）', _context2.t0);
                throw _context2.t0;
              case 9:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, null, [[0, 5]]);
      }));
    }
  };
}

/**
 * 公有版调试日志：面向业务方的"采集 / 上报"过程日志封装。
 *
 * 与 `logger.debug` 的差异：
 *   - `logger.debug` 是底层 console.log + 闸门；调用点散落，文案随意。
 *   - 本模块提供**统一文案 / 统一格式**的高层包装，覆盖：
 *       1. 采集动作：每个 lt 都有中文动作名 +「采集 → 数据」标记。
 *       2. 上报生命周期：开始 / 成功 / 失败 / 冷启续传。
 *       3. 启动摘要：通道版本、上报间隔、ak 是否就位等。
 *   - 所有 helper 都内嵌 `logger.isDebug()` 判断；非 debug 模式下零开销，
 *     调用方无需再写 `if (logger.isDebug()) ...`。
 *
 * 文案风格参考私有版 `utils/pageInfo.js#log`：直接面向业务调试，**中文**为主，
 * 关键字段（lt / 通道 / 用时 / 错误原因）一目了然。
 *
 * 注意：不在此处吞错；任意 console.log 异常仍会冒泡。运行时调用方需要 `tryRun` 兜底
 * 时自行处理（一般 console.log 不会抛错，故未做包装）。
 */
/**
 * `lt` → 用户友好的中文动作名映射。
 *
 * 与私有版 `pageInfo.js#log` 的 msg_type 对齐。
 * 注：`lt=0` 已废弃（详见 `domain/eventTypes.ts` 头注释），新会话信息直接随 lt=1 上行。
 *
 * 未知 lt 走默认 "未知事件 (lt=X)"，便于排查异常上行。
 */
function getActionLabel(lt) {
  switch (lt) {
    case LT.Launch:
      return '应用启动';
    case LT.Hide:
      return '应用进入后台';
    case LT.Page:
      return '页面切换';
    case LT.Event:
      return '事件触发';
    case LT.Error:
      return '应用错误';
    case LT.Push:
      return 'PUSH 设备标识';
    default:
      return "\u672A\u77E5\u4E8B\u4EF6 (lt=".concat(String(lt !== null && lt !== void 0 ? lt : '?'), ")");
  }
}
/**
 * 计算 bucket（`Record<lt, StatData[]>`）内的事件总数。
 *
 * 仅在 debug 路径需要，单独抽出避免与 queue.size() 模块循环依赖。
 */
function bucketSize(bucket) {
  var n = 0;
  for (var _i3 = 0, _Object$keys2 = Object.keys(bucket); _i3 < _Object$keys2.length; _i3++) {
    var lt = _Object$keys2[_i3];
    var arr = bucket[lt];
    if (Array.isArray(arr)) n += arr.length;
  }
  return n;
}
/**
 * 把 bucket 摘要成 "lt=1×1, lt=11×3, lt=21×2" 形式，方便控制台扫读。
 */
function bucketSummary(bucket) {
  var parts = [];
  for (var _i4 = 0, _Object$keys3 = Object.keys(bucket); _i4 < _Object$keys3.length; _i4++) {
    var lt = _Object$keys3[_i4];
    var arr = bucket[lt];
    if (Array.isArray(arr) && arr.length > 0) {
      parts.push("lt=".concat(lt, "\xD7").concat(arr.length));
    }
  }
  return parts.join(', ') || '<空>';
}
/**
 * 单次事件采集日志。
 *
 * 文案示意：
 *   ```text
 *   [uni统计 2.0] === 统计数据采集：应用启动 (lt=1) ===
 *   [uni统计 2.0] {lt: '1', t: 1714123456, ut: 'h5', ...}
 *   [uni统计 2.0] === 采集结束 ===
 *   ```
 */
function logCollect(data) {
  if (!logger.isDebug()) return;
  var lt = data.lt;
  var label = getActionLabel(lt);
  logger.debug("=== \u7EDF\u8BA1\u6570\u636E\u91C7\u96C6\uFF1A".concat(label, " (lt=").concat(String(lt !== null && lt !== void 0 ? lt : '?'), ") ==="));
  logger.debug(data);
  logger.debug('=== 采集结束 ===');
}
/**
 * 启动 / 配置摘要。`installPublicStat` 装配完毕后调用一次，方便业务方一眼确认接入状态。
 */
function logBoot(info) {
  if (!logger.isDebug()) return;
  var timeoutParts = [];
  if (info.backgroundTimeoutSec != null) {
    timeoutParts.push("\u540E\u53F0\u8D85\u65F6(\u65B0\u4F1A\u8BDD): ".concat(info.backgroundTimeoutSec, "s"));
  }
  if (info.pageInactiveTimeoutSec != null) {
    timeoutParts.push("\u524D\u53F0\u65E0\u64CD\u4F5C\u8D85\u65F6: ".concat(info.pageInactiveTimeoutSec, "s"));
  }
  var timeoutSeg = timeoutParts.length > 0 ? " | ".concat(timeoutParts.join(' | ')) : '';
  var lines = ['=== uni统计 2.0 已启用 ===', "\u4E0A\u62A5\u95F4\u9694: ".concat(info.reportIntervalSec, "s").concat(timeoutSeg, " | \u5E94\u7528APPID: ").concat(info.ak || '<未注入>').concat(info.appName ? " | \u5E94\u7528\u540D: ".concat(info.appName) : '').concat(info.vueMode ? " | ".concat(info.vueMode) : '')];
  if (info.debugFromManifest) {
    lines.push('调试模式：已从 manifest.uniStatistics.debug 自动开启');
  }
  lines.push('=== 后续将在每次采集 / 上报时输出过程日志 ===');
  logger.debug(lines.join('\n'));
}
/**
 * 即将上报：取出 batch、选定 channel 后调用。
 *
 * 文案示意：
 *   ```text
 *   // 通道=${info.channel}
 *   [uni统计 2.0] === 准备上报： 共 4 条事件 (lt=1×1, lt=11×2, lt=21×1) [_id=p-xxxx] ===
 *   ```
 */
function logReportStart(info) {
  if (!logger.isDebug()) return;
  var total = bucketSize(info.bucket);
  var summary = bucketSummary(info.bucket);
  logger.debug("=== \u51C6\u5907\u4E0A\u62A5\uFF1A\u5171 ".concat(total, " \u6761\u4E8B\u4EF6 (").concat(summary, ") ==="));
}
/**
 * 仅输出失败的"原因 / 重试落盘"细节，不输出 `=== 上报失败 ===` headline。
 *
 * 用于 collector 在切片化发送时**每次失败 send 后立即给出可观察性**：业务方能看到
 * 是哪一批因什么失败、是否进入了重试队列；而最终的"上报失败 / 上报完成（部分失败）"
 * 总览由 `logReportSummary` 统一输出，避免一次失败被打两次 headline。
 */
function logReportFailureReason(info) {
  if (!logger.isDebug()) return;
  logger.debug("\u539F\u56E0: ".concat(describeError(info.error)));
  if (info.persistedId) {
    logger.debug("\u5DF2\u6682\u5B58\u91CD\u8BD5\u961F\u5217 [retryId=".concat(info.persistedId, "]\uFF0C\u4E0B\u6B21\u542F\u52A8\u81EA\u52A8\u7EED\u4F20"));
  } else {
    logger.debug('未能写入重试队列：本批数据已丢弃');
  }
}
/**
 * 单批次上报的最终汇总。
 *
 * 设计原则：**对外只暴露"成功 / 失败"两种结果，不暴露"切片"等内部实现细节**。
 *
 * 切片是 collector 为了适配 image 通道 URL 长度上限 / 全局 batch 字节阈值而做的
 * 内部分批发送策略；业务方关心的只是"这一批数据有没有送达、送达多少、丢失多少"。
 * 因此本汇总以**事件数**（而非片数）为统计维度，文案与单批 `logReportSuccess` /
 * `logReportFailure` 完全对齐——业务方感知不到内部走了几次 send。
 *
 * 三种状态文案：
 *   - 全成功：`=== 上报成功： N 条事件已送达, 用时 Tms ===`（与 logReportSuccess 同）
 *   - 全失败：`=== 上报失败： N 条事件未送达, 用时 Tms ===`（与 logReportFailure 同）
 *   - 部分失败：`=== 上报完成：成功 X 条，失败 Y 条，用时 Tms ===`
 *
 * 失败原因 / 重试落盘 id 等细节由 collector 在每次失败 send 后通过 logReportFailure
 * 输出，本汇总不再重复，避免噪音。
 */
function logReportSummary(info) {
  if (!logger.isDebug()) return;
  if (info.failedCount === 0) {
    logger.debug("=== \u4E0A\u62A5\u6210\u529F\uFF1A ".concat(info.okCount, " \u6761\u4E8B\u4EF6\u5DF2\u9001\u8FBE, \u7528\u65F6 ").concat(info.elapsedMs, "ms ==="));
  } else if (info.okCount === 0) {
    logger.debug("=== \u4E0A\u62A5\u5931\u8D25\uFF1A ".concat(info.failedCount, " \u6761\u4E8B\u4EF6\u672A\u9001\u8FBE, \u7528\u65F6 ").concat(info.elapsedMs, "ms ==="));
  } else {
    logger.debug("=== \u4E0A\u62A5\u5B8C\u6210\uFF1A\u6210\u529F ".concat(info.okCount, " \u6761\uFF0C\u5931\u8D25 ").concat(info.failedCount, " \u6761\uFF0C\u7528\u65F6 ").concat(info.elapsedMs, "ms ==="));
  }
}
/**
 * 无可用通道：通常是 channelVersion=2 但 uniCloud space 未关联，或 image 配置缺失。
 */
function logNoChannel(info) {
  if (!logger.isDebug()) return;
  logger.debug("=== \u4E0A\u62A5\u8DF3\u8FC7\uFF1A\u5F53\u524D\u65E0\u53EF\u7528\u901A\u9053\uFF0C\u5DF2\u56DE\u6EDA ".concat(bucketSize(info.bucket), " \u6761\u4E8B\u4EF6\u5165\u961F ==="));
}
/**
 * 冷启续传：进入 recoverRetry 时调用。
 */
function logRecoverStart(count) {
  if (!logger.isDebug()) return;
  logger.debug("=== \u51B7\u542F\u7EED\u4F20\uFF1A\u53D1\u73B0 ".concat(count, " \u6761\u5386\u53F2 payload\uFF0C\u5F00\u59CB\u9010\u6761\u91CD\u53D1 ==="));
}
/**
 * 冷启续传 - 单条结果。
 */
function logRecoverItem(info) {
  if (!logger.isDebug()) return;
  // const idTag = info.payloadId ? ` [_id=${info.payloadId}]` : ''
  if (info.ok) {
    logger.debug("\u7EED\u4F20\u6210\u529F (".concat(info.index, "/").concat(info.total, ")"));
  } else {
    logger.debug("\u7EED\u4F20\u5931\u8D25 (".concat(info.index, "/").concat(info.total, ")\uFF1A").concat(describeError(info.error)));
  }
}
/**
 * 把 unknown 错误压成可读字符串；保留 message + name，避免业务方在控制台只看到 `[object Object]`。
 */
function describeError(e) {
  if (!e) return '<无错误对象>';
  if (e instanceof Error) {
    return "".concat(e.name, ": ").concat(e.message);
  }
  if (typeof e === 'string') return e;
  return safeStringify(e) || String(e);
}

/**
 * 上行体瘦身：去掉值为空字符串 `''` 的字段。
 *
 * - **调试日志**：`collector.report` 在瘦身前把完整 `StatData` 交给 `logCollect`，空串字段仍会打印，
 *   便于对照「是真的没采集到」还是「协议口径为空」。
 * - **入队 / 发送**：经本函数后再 `queue.enqueue`，缩短 image GET URL（encode 后的 Logs），
 *   仅减少体积，不改变非空字段语义。
 *
 * 注意：
 *   - 只处理**顶层**键；`StatData` 事件对象为单层 KV。
 *   - 仅剔除 `v === ''`，保留 `0`、`false`、`null`（若上游传入）；当前 builder 不会主动写入 null。
 */
/**
 * 返回浅拷贝：值为 `''` 的键不拷贝到结果对象。
 */
function omitEmptyStringFieldsForUpload(data) {
  var out = {};
  for (var _i5 = 0, _Object$keys4 = Object.keys(data); _i5 < _Object$keys4.length; _i5++) {
    var key = _Object$keys4[_i5];
    var v = data[key];
    if (v === '') continue;
    out[key] = v;
  }
  return out;
}

/**
 * 上报体序列化（重写私有版 `utils/pageInfo.js#handle_data`）。
 *
 * 修复缺陷 #4：私有版用 `for...in` 拿到的 key 永远是字符串，写成 `i === 0` 与 `i === 3`
 * 导致两条边界分支从未命中：`lt=3`（应用进入后台）应排最后用于服务端 session 闭合——被混入中间。
 *
 * 公有版严格契约：
 *   1. 输出顺序固定：`1 → 11 → 21 → 31 → 101 → 3`（可在 `LT_ORDER` 中扩展）。
 *      `lt=0` 已废弃（参考 `domain/eventTypes.ts` 头注释），不再参与排序。
 *   2. 同一 lt 内事件按 push 顺序保留（稳定排序）。
 *   3. 纯函数：不读 storage、不调 console、不依赖 `'3'`。
 *   4. 输入桶为空 → 返回 `'[]'`，调用方应在外层判空。
 *
 * 数据形状（公有版只支持 v2 协议，元素为 JSON 对象；不再走 v1 的 `key=val&...` 字符串）：
 *   `JSON.stringify([{...stat1}, {...stat2}])`
 */
/**
 * 上报顺序权重表。值越小越靠前；未知 lt 落到最末（靠近 lt=3 之前），同时打 warn。
 *
 * 顺序设计依据：
 *   - lt=1：会话日志（含 sid/cst/fvts/lvts/tvc），最先；
 *   - lt=11/21/31/101：按事件类型轻重排开；
 *   - lt=3：应用进入后台，永远最后，用于服务端归一会话停留时长。
 */
var LT_ORDER = {
  '1': 1,
  '11': 2,
  '21': 3,
  '31': 4,
  '101': 5,
  '3': 100
};
var UNKNOWN_LT_WEIGHT = 50;
/**
 * 拉平 + 排序 + 序列化。
 *
 * @param buckets 按 lt 分组的事件桶。
 * @returns 上行 `requests` 字段的 JSON 字符串（`'[{...}]'`）。
 */
function handleData(buckets) {
  return JSON.stringify(flatten(buckets));
}
/**
 * 仅做拉平 + 排序，便于 collector 在不需要 stringify 的场景下做断言或二次处理（如分片）。
 *
 * 排序规则：
 *   - 主键：`LT_ORDER[lt] ?? UNKNOWN_LT_WEIGHT`。
 *   - 次键：原始 push 顺序（依靠 Array.prototype.sort 在 Node 11+ 已稳定）。
 *
 * 修复缺陷 #4 关键断言：`lt='3'` 必落最后；`lt='1'` 必落最前。
 */
function flatten(buckets) {
  var ltKeys = Object.keys(buckets);
  ltKeys.sort(function (a, b) {
    return weightOf(a) - weightOf(b);
  });
  var out = [];
  for (var i = 0; i < ltKeys.length; i++) {
    var lt = ltKeys[i];
    var list = buckets[lt];
    if (!list || list.length === 0) continue;
    for (var j = 0; j < list.length; j++) {
      out.push(list[j]);
    }
  }
  return out;
}
function weightOf(lt) {
  var w = LT_ORDER[lt];
  return typeof w === 'number' ? w : UNKNOWN_LT_WEIGHT;
}
/**
 * 把已 flatten 的事件数组按"事件数 + 字节数"双阈值贪婪切片。
 *
 * 用于 collector flush 阶段：把一次 flush 出来的整桶切成多个 ReportPayload，
 * 避免单批拼成 GET URL 后超过网关 / CDN / 浏览器 URL 上限（典型 8KB）。
 *
 * 行为：
 *   - **不丢任何事件**：单条事件即便已超 maxBytes 也独占一片（由 queue.enqueue 的
 *     `SINGLE_EVENT_MAX_BYTES` 兜底，正常路径走不到这里）。
 *   - **保持顺序**：贪婪累加，不打乱 flatten 排序结果，保证 lt=1 在最前 / lt=3 在最后的契约。
 *   - **空数组返回 []**：调用方据此跳过本次发送。
 */
function chunkEvents(events) {
  var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var _a, _b;
  var maxEvents = (_a = opts.maxEvents) !== null && _a !== void 0 ? _a : Infinity;
  var maxBytes = (_b = opts.maxBytes) !== null && _b !== void 0 ? _b : Infinity;
  var out = [];
  if (!Array.isArray(events) || events.length === 0) return out;
  var safeMaxEvents = maxEvents > 0 ? maxEvents : Infinity;
  var safeMaxBytes = maxBytes > 0 ? maxBytes : Infinity;
  var cur = [];
  var curBytes = 2; // 头尾 '[]'
  for (var i = 0; i < events.length; i++) {
    var e = events[i];
    var _s2 = '';
    try {
      _s2 = JSON.stringify(e);
    } catch (_c) {
      // 单条不可序列化交给 collector 丢弃（serializer 不打 console，由外层日志代理）
      continue;
    }
    // 加入后会占用：当前是空片 → s.length；否则 +1（逗号分隔）
    var inc = cur.length === 0 ? _s2.length : _s2.length + 1;
    var wouldExceed = cur.length >= safeMaxEvents || cur.length > 0 && curBytes + inc > safeMaxBytes;
    if (wouldExceed) {
      out.push(cur);
      cur = [];
      curBytes = 2;
    }
    cur.push(e);
    curBytes += cur.length === 1 ? _s2.length : _s2.length + 1;
  }
  if (cur.length > 0) out.push(cur);
  return out;
}
/**
 * 切片版 handleData：返回多个 `requests` 字符串，对应多个 ReportPayload。
 *
 * `chunkEvents` 已保证排序与边界，本函数只做 stringify。
 */
function handleDataChunked(buckets) {
  var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var events = flatten(buckets);
  if (events.length === 0) return [];
  var chunks = chunkEvents(events, opts);
  var out = [];
  for (var i = 0; i < chunks.length; i++) {
    out.push(JSON.stringify(chunks[i]));
  }
  return out;
}

/**
 * Pipeline 层共享类型。
 *
 * 单独抽出避免 channel / queue / retry 之间循环 import。
 */
/**
 * 永久性通道错误：本次 payload 自身有问题（与网络无关），重试同一份 payload 永远不会过。
 *
 * 典型场景：
 *   - H5 GET URL 超过 `maxUrlLength`，重发同一份必定再次超长；
 *   - TLS host / projectId / topicId 未配置，换网络也救不了；
 *   - 浏览器内既无 `Image` 全局也没有 `uni.request`：环境本身缺失，重试无意义。
 *
 * 设计意图：
 *   - **不进 channel 内部 `withRetry`**：永久错误一抛立刻冒泡到 collector，避免协议层空转 N 次。
 *   - **不进 retry 队列**：collector 的 `report()` 捕获到 permanent 时跳过 `retry.persist`，
 *     避免下次冷启 `recoverRetry` 反复读出 → 反复失败 → 反复落盘的死循环
 *     （这是 `image url too long` 卡死队列的根因）。
 *   - **死信清理**：`recoverRetry` 重放历史 payload 时若再次拿到 permanent 错误，
 *     直接 `retry.ack(_id)` 删除，不再写回。
 *
 * 错误识别：用 `instanceof PermanentChannelError`。为兼容跨 bundle / 跨上下文（少见但
 * 防御性写法），同时设置 `permanent = true` 标志位，`isPermanentChannelError` 双重判定。
 */
var PermanentChannelError = /*#__PURE__*/function (_Error) {
  (0, _inherits2.default)(PermanentChannelError, _Error);
  var _super = _createSuper(PermanentChannelError);
  function PermanentChannelError(message) {
    var _this;
    (0, _classCallCheck2.default)(this, PermanentChannelError);
    _this = _super.call(this, message);
    /** 兼容跨 bundle 的标志位；与 `instanceof` 任一为真即视为永久错误。 */
    _this.permanent = true;
    _this.name = 'PermanentChannelError';
    // 修复 ts/babel 转译后 prototype 链丢失，导致 instanceof 失效
    Object.setPrototypeOf((0, _assertThisInitialized2.default)(_this), PermanentChannelError.prototype);
    return _this;
  }
  return (0, _createClass2.default)(PermanentChannelError);
}( /*#__PURE__*/(0, _wrapNativeSuper2.default)(Error));
/**
 * 类型守卫：判定一个 unknown 错误是否为永久性通道错误。
 *
 * 兼容三种来源：
 *   1. `instanceof PermanentChannelError`（同一 bundle）；
 *   2. `err.name === 'PermanentChannelError'`（跨 bundle 但同名）；
 *   3. `err.permanent === true`（任意错误显式标记）。
 */
function isPermanentChannelError(err) {
  if (!err || (0, _typeof2.default)(err) !== 'object') return false;
  if (err instanceof PermanentChannelError) return true;
  var e = err;
  if (e.name === 'PermanentChannelError') return true;
  if (e.permanent === true) return true;
  return false;
}

/**
 * Collector：domain 与 pipeline 的编排层。
 *
 * 职责（与 runtime/lifecycleHooks 配合）：
 *   1. `report(input)`：把外部输入（lt + 事件上下文）转成 statData 并入队；
 *      自动填充 session 快照、seq（仅本地状态使用，不再上行）。
 *   2. `flush(force?)`：从 queue 取快照 → serializer → 选 channel → 发送；
 *      成功调用 `visit.commit(now)`；失败 `queue.rollback` + `retry.persist`。
 *   3. `recoverRetry()`：冷启动时由 runtime 触发，把上次未送达的 payload 重试。
 *
 * 设计原则：
 *   - 依赖全部注入；本模块不直接 import 任何 adapter，便于测试与多端切换。
 *   - 不持有业务字段；所有 statData 字段由 `domain/statData.builder` 拼装。
 *   - 错误吞掉 + 日志：collector 层异常**不应**抛回到生命周期回调，避免污染业务页面。
 */
/**
 * 默认 payload id 生成；与 retry.ts 的 genId 风格一致但前缀不同，便于日志区分。
 */
function defaultGenPayloadId(nowMs) {
  return 'p-' + nowMs.toString(36) + '-' + Math.random().toString(36).slice(2, 6);
}
function createCollector(deps) {
  /** 是否已完成进程内首次 flush（含延迟触发的那一次）。 */
  var firstFlushDone = false;
  /** 已安排的延迟 flush 定时器，避免重复 schedule。 */
  var deferredFlushTimer = null;
  /** 取消已安排的延迟首 flush（`flush(true)` 等显式调用前使用）。 */
  function cancelDeferredFlush() {
    if (deferredFlushTimer == null) return;
    clearTimeout(deferredFlushTimer);
    deferredFlushTimer = null;
  }
  /**
   * `report` 达到阈值后的自动 flush 入口；仅此处做冷启动延迟（方案 C）。
   */
  function triggerAutoFlush() {
    var _a;
    var deferMs = Math.max(0, Math.floor((_a = deps.firstFlushDeferMs) !== null && _a !== void 0 ? _a : 0));
    if (!firstFlushDone && deferMs > 0) {
      if (deferredFlushTimer != null) return;
      deferredFlushTimer = setTimeout(function () {
        deferredFlushTimer = null;
        firstFlushDone = true;
        void flushImpl(false).catch(function (e) {
          return logger.warn('[uni统计 2.0] auto-flush failed', e);
        });
      }, deferMs);
      return;
    }
    firstFlushDone = true;
    void flushImpl(false).catch(function (e) {
      return logger.warn('[uni统计 2.0] auto-flush failed', e);
    });
  }
  /**
   * 构造 EventContext 并入队。
   *
   * 不再附加 pid（上一会话 sid）：参数文档无该字段，新会话信息由 lt=1 自身的
   * `sid / cst / fvts / lvts / tvc` 表达。
   */
  function report(input) {
    tryRun(function () {
      var t = typeof input.t === 'number' ? input.t : deps.nowSec();
      var snap = deps.session.getSnapshot();
      var sessionForCtx;
      if (snap) {
        var seq = deps.session.nextSeq();
        sessionForCtx = Object.assign({}, snap, {
          seq: seq
        });
      }
      // 用户主动行为事件（lt=21：自定义事件 / login / pay / share 拦截器）刷新
      // 前台无操作计时器，避免用户持续操作却无翻页时被误判「无操作超时」开新会话（cst=3）。
      // 仅 lt=21 视为「用户触达」；lt=1/3/11/31/101 由会话状态机自身管理。
      if (snap && input.lt === LT.Event && deps.session.touch) {
        deps.session.touch(t);
      }
      var ctx = Object.assign({}, input, {
        t: t,
        session: sessionForCtx
      });
      var data = deps.builder.build(ctx);
      // 调试日志打印完整对象（含空串）；入队发送侧去掉 '' 键以缩短 image URL
      logCollect(data);
      deps.queue.enqueue(omitEmptyStringFieldsForUpload(data));
      if (deps.queue.shouldFlush()) {
        triggerAutoFlush();
      }
    }, undefined);
  }
  /**
   * flush 前补运行时字段。
   *
   * 典型场景：App 端首个 Launch 事件入队时 `plus.runtime.channel` 暂不可读，
   * 但真正发送前已经就绪；此时应以发送前的原生运行时值覆盖本批事件的 `ch`。
   */
  function applyUploadFields(bucket) {
    var fields = deps.resolveUploadFields ? deps.resolveUploadFields() : {};
    var keys = Object.keys(fields).filter(function (key) {
      var v = fields[key];
      return v !== '' && v !== undefined && v !== null;
    });
    if (keys.length === 0) return;
    for (var _i6 = 0, _Object$keys5 = Object.keys(bucket); _i6 < _Object$keys5.length; _i6++) {
      var lt = _Object$keys5[_i6];
      var list = bucket[lt];
      if (!Array.isArray(list)) continue;
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        for (var j = 0; j < keys.length; j++) {
          var key = keys[j];
          item[key] = fields[key];
        }
      }
    }
  }
  function applyUploadFieldsToRequests(requests) {
    var fields = deps.resolveUploadFields ? deps.resolveUploadFields() : {};
    var keys = Object.keys(fields).filter(function (key) {
      var v = fields[key];
      return v !== '' && v !== undefined && v !== null;
    });
    if (keys.length === 0) return requests;
    try {
      var events = JSON.parse(requests);
      if (!Array.isArray(events)) return requests;
      for (var i = 0; i < events.length; i++) {
        var item = events[i];
        if (!item || (0, _typeof2.default)(item) !== 'object') continue;
        for (var j = 0; j < keys.length; j++) {
          var key = keys[j];
          item[key] = fields[key];
        }
      }
      return JSON.stringify(events);
    } catch (_a) {
      return requests;
    }
  }
  function applyUploadFieldsToPayload(payload) {
    var requests = applyUploadFieldsToRequests(payload.requests);
    if (requests === payload.requests) return payload;
    return Object.assign({}, payload, {
      requests: requests
    });
  }
  /**
   * 真正发送：取快照、序列化、挑通道、按双阈值切片、串行发送，根据结果 commit/persist。
   *
   * 切片策略（修复 image url too long 死循环）：
   *   - 用 `handleDataChunked(snapshot, { maxEvents, maxBytes })` 把整桶切成 N 份；
   *   - 单片失败：永久错（`PermanentChannelError`）→ 直接丢弃，不 persist、不影响其他片；
   *     非永久错 → 调用 `retry.persist`，下次冷启 `recoverRetry` 重放该片。
   *   - **任意片失败** → 不 commit visit；**全部片成功** → commit 一次。
   *     切片场景下 `lt=1` 必定落在第一片（serializer 已按 `LT_ORDER` 排序），
   *     若需要更精细的"首批成功就 commit"，下一步迭代再做。
   *   - 通道不可用：依旧整桶 rollback 回 queue（与切片前行为一致）。
   *
   * @param force 强制 flush（忽略节流阈值）。
   */
  function flushImpl() {
    return __awaiter(this, arguments, void 0, function () {
      var force = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      return /*#__PURE__*/_regenerator.default.mark(function _callee3() {
        var _a, _b, _c, _d, _e, offline, snapshot, channel, globalMaxBytes, channelMaxBytes, limits, chunks, startMs, totalCount, _i7, _Object$keys6, lt, arr, hasLaunch, okEvents, failedEvents, allOk, firstChunkOk, i, requests, payload, sliceEvents, id, visitAccepted;
        return _regenerator.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                if (deps.queue.shouldFlush(force)) {
                  _context3.next = 2;
                  break;
                }
                return _context3.abrupt("return");
              case 2:
                if (!deps.isNetworkOffline) {
                  _context3.next = 16;
                  break;
                }
                offline = false;
                _context3.prev = 4;
                _context3.next = 7;
                return deps.isNetworkOffline();
              case 7:
                offline = _context3.sent;
                _context3.next = 13;
                break;
              case 10:
                _context3.prev = 10;
                _context3.t0 = _context3["catch"](4);
                offline = false;
              case 13:
                if (!offline) {
                  _context3.next = 16;
                  break;
                }
                logger.warn('[uni统计 2.0] 当前无网络，延后 flush');
                return _context3.abrupt("return");
              case 16:
                snapshot = deps.queue.flush();
                if (snapshot) {
                  _context3.next = 19;
                  break;
                }
                return _context3.abrupt("return");
              case 19:
                applyUploadFields(snapshot);
                channel = deps.selectChannel();
                if (channel) {
                  _context3.next = 26;
                  break;
                }
                logger.warn('[uni统计 2.0] 无可用上报线路，本批已回滚队列');
                logNoChannel({
                  bucket: snapshot
                });
                deps.queue.rollback(snapshot);
                return _context3.abrupt("return");
              case 26:
                // 切片阈值 = min(全局配置, 通道物理上限)
                //   - 全局：BATCH_REQUESTS_MAX_BYTES（业务可调）
                //   - 通道：image GET URL 经 encodeURIComponent 膨胀，原文不能按 URL 上限直接用
                //     → 由 image 通道 maxRequestBytes() 反推（见 image.ts）
                // 这样 100 条事件在 image 通道下不会再切出"原文 4KB / encoded 7.5KB"超长片。
                globalMaxBytes = (_b = (_a = deps.batchLimits) === null || _a === void 0 ? void 0 : _a.maxBytes) !== null && _b !== void 0 ? _b : BATCH_REQUESTS_MAX_BYTES;
                channelMaxBytes = typeof channel.maxRequestBytes === 'function' ? channel.maxRequestBytes() : Number.POSITIVE_INFINITY;
                limits = {
                  maxEvents: (_d = (_c = deps.batchLimits) === null || _c === void 0 ? void 0 : _c.maxEvents) !== null && _d !== void 0 ? _d : BATCH_MAX_EVENTS,
                  maxBytes: Math.min(globalMaxBytes, channelMaxBytes)
                };
                chunks = handleDataChunked(snapshot, limits);
                if (!(chunks.length === 0)) {
                  _context3.next = 34;
                  break;
                }
                // 快照已被 flush() 从队列摘除，但切片结果为空（极端：桶内全是空数组 key，
                // 或所有事件 JSON.stringify 失败）。若直接 return 会**静默丢数**，故回滚回队列等待下次。
                logger.warn('[uni统计 2.0] flush 切片结果为空，已回滚队列', snapshot);
                deps.queue.rollback(snapshot);
                return _context3.abrupt("return");
              case 34:
                startMs = deps.nowMs();
                totalCount = 0;
                for (_i7 = 0, _Object$keys6 = Object.keys(snapshot); _i7 < _Object$keys6.length; _i7++) {
                  lt = _Object$keys6[_i7];
                  arr = snapshot[lt];
                  if (Array.isArray(arr)) totalCount += arr.length;
                }
                logReportStart({
                  channel: channel.name,
                  bucket: snapshot
                });
                // 切片是适配 image URL 长度限制 / 全局 batch 字节阈值的内部分批策略，业务方
                // 不应感知。统计维度统一为**事件数**：成功片累计 okEvents、失败片累计 failedEvents
                // + per-slice logReportFailure（保留原因）；末尾由 logReportSummary 输出统一汇总。
                // visit 字段（fvts/lvts/tvc）只随 lt=1 上行，而 serializer 已按 LT_ORDER 把 lt=1
                // 排到最前 → 必定落在第一片（chunks[0]）。因此「访问是否被服务端接收」只取决于
                // 第一片是否成功，与后续 lt=21/31 等切片成败无关。
                //   - 桶内有 lt=1：以 chunks[0] 成功与否决定 commit / rollback（部分成功也可 commit，
                //     避免后续片失败把已被接收的访问回滚，造成本地与服务端口径偏差）。
                //   - 桶内无 lt=1：visit pending 本就为空，commit/rollback 均为 noop；沿用「全部成功才 commit」
                //     的旧语义，保持既有行为与测试稳定。
                hasLaunch = Array.isArray(snapshot['1']) && snapshot['1'].length > 0;
                okEvents = 0;
                failedEvents = 0;
                allOk = true;
                firstChunkOk = true;
                i = 0;
              case 44:
                if (!(i < chunks.length)) {
                  _context3.next = 70;
                  break;
                }
                requests = chunks[i];
                payload = {
                  usv: deps.config.usv,
                  t: deps.nowSec(),
                  requests: requests,
                  _id: ((_e = deps.genPayloadId) !== null && _e !== void 0 ? _e : function () {
                    return defaultGenPayloadId(deps.nowMs());
                  })()
                };
                sliceEvents = countEvents(requests);
                _context3.prev = 48;
                _context3.next = 51;
                return channel.send(payload);
              case 51:
                okEvents += sliceEvents;
                _context3.next = 67;
                break;
              case 54:
                _context3.prev = 54;
                _context3.t1 = _context3["catch"](48);
                allOk = false;
                if (i === 0) firstChunkOk = false;
                failedEvents += sliceEvents;
                if (!isPermanentChannelError(_context3.t1)) {
                  _context3.next = 63;
                  break;
                }
                // 永久错：丢弃本片，不 persist、不污染下次冷启
                logger.warn('[uni统计 2.0] 统计上报失败（本批已丢弃，不可重试）', _context3.t1, 'sliceBytes=' + requests.length);
                logReportFailureReason({
                  error: _context3.t1,
                  persistedId: undefined
                });
                return _context3.abrupt("continue", 67);
              case 63:
                logger.warn('[uni统计 2.0] 统计上报失败（已暂存，下次启动自动重试）', _context3.t1);
                id = deps.retry.persist(payload);
                if (!id) {
                  logger.warn('[uni统计 2.0] 统计暂存重试失败（无 retryId），本批已丢弃');
                }
                logReportFailureReason({
                  error: _context3.t1,
                  persistedId: id
                });
              case 67:
                i++;
                _context3.next = 44;
                break;
              case 70:
                visitAccepted = hasLaunch ? firstChunkOk : allOk;
                if (visitAccepted) {
                  tryRun(function () {
                    return deps.visit.commitVisitOnAck(deps.nowSec());
                  }, undefined);
                } else {
                  tryRun(function () {
                    return deps.visit.rollbackPendingVisit();
                  }, undefined);
                }
                // 单批最终汇总：业务方视角只看到"成功/失败/部分失败"，不暴露切片实现。
                // 文案见 debugLog.ts#logReportSummary。
                logReportSummary({
                  channel: channel.name,
                  okCount: okEvents,
                  failedCount: failedEvents,
                  elapsedMs: deps.nowMs() - startMs
                });
              case 73:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, null, [[4, 10], [48, 54]]);
      })();
    });
  }
  /** 估算一片的事件数（容错：解析失败按 0 计）。仅供日志展示。 */
  function countEvents(requests) {
    try {
      var arr = JSON.parse(requests);
      return Array.isArray(arr) ? arr.length : 0;
    } catch (_a) {
      return 0;
    }
  }
  /**
   * 把上次进程留在 storage 中的 retry 队列依次重放。
   *
   * 串行执行，失败的条目保留在队列里（不动 _id），调用方会在下次冷启再次重放。
   */
  function recoverRetry() {
    return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee4() {
      var offline, items, channel, i, _iterator2, _step2, payload, uploadPayload;
      return _regenerator.default.wrap(function _callee4$(_context4) {
        while (1) {
          switch (_context4.prev = _context4.next) {
            case 0:
              if (!deps.isNetworkOffline) {
                _context4.next = 14;
                break;
              }
              offline = false;
              _context4.prev = 2;
              _context4.next = 5;
              return deps.isNetworkOffline();
            case 5:
              offline = _context4.sent;
              _context4.next = 11;
              break;
            case 8:
              _context4.prev = 8;
              _context4.t0 = _context4["catch"](2);
              offline = false;
            case 11:
              if (!offline) {
                _context4.next = 14;
                break;
              }
              logger.warn('[uni统计 2.0] 当前无网络，延后续传重试');
              return _context4.abrupt("return");
            case 14:
              items = deps.retry.loadAll();
              if (!(items.length === 0)) {
                _context4.next = 17;
                break;
              }
              return _context4.abrupt("return");
            case 17:
              channel = deps.selectChannel();
              if (channel) {
                _context4.next = 21;
                break;
              }
              logger.warn('[uni统计 2.0] 续传重试跳过：当前无可用上报线路');
              return _context4.abrupt("return");
            case 21:
              logRecoverStart(items.length);
              i = 0;
              _iterator2 = _createForOfIteratorHelper(items);
              _context4.prev = 24;
              _iterator2.s();
            case 26:
              if ((_step2 = _iterator2.n()).done) {
                _context4.next = 49;
                break;
              }
              payload = _step2.value;
              i++;
              uploadPayload = applyUploadFieldsToPayload(payload);
              _context4.prev = 30;
              _context4.next = 33;
              return channel.send(uploadPayload);
            case 33:
              if (payload._id) deps.retry.ack(payload._id);
              logRecoverItem({
                index: i,
                total: items.length,
                payloadId: payload._id,
                ok: true
              });
              _context4.next = 47;
              break;
            case 37:
              _context4.prev = 37;
              _context4.t1 = _context4["catch"](30);
              if (!isPermanentChannelError(_context4.t1)) {
                _context4.next = 44;
                break;
              }
              if (payload._id) deps.retry.ack(payload._id);
              logger.warn('[uni统计 2.0] 续传重试失败（不可重试，已从队列移除）', _context4.t1, 'id=' + payload._id);
              logRecoverItem({
                index: i,
                total: items.length,
                payloadId: payload._id,
                ok: false,
                error: _context4.t1
              });
              return _context4.abrupt("continue", 47);
            case 44:
              if (payload._id && deps.retry.markAttempt) {
                // markAttempt 内部超过 maxAttempts 会自动 ack 兜底（参见 retry.ts）
                deps.retry.markAttempt(payload._id);
              }
              logger.warn('[uni统计 2.0] 续传重试失败（保留队列，下次启动再试）', _context4.t1);
              logRecoverItem({
                index: i,
                total: items.length,
                payloadId: payload._id,
                ok: false,
                error: _context4.t1
              });
            case 47:
              _context4.next = 26;
              break;
            case 49:
              _context4.next = 54;
              break;
            case 51:
              _context4.prev = 51;
              _context4.t2 = _context4["catch"](24);
              _iterator2.e(_context4.t2);
            case 54:
              _context4.prev = 54;
              _iterator2.f();
              return _context4.finish(54);
            case 57:
            case "end":
              return _context4.stop();
          }
        }
      }, _callee4, null, [[2, 8], [24, 51, 54, 57], [30, 37]]);
    }));
  }
  /**
   * 对外 flush：显式调用（含 `flush(true)`）立即发送，并取消尚未触发的延迟首 flush。
   */
  function flush() {
    return __awaiter(this, arguments, void 0, function () {
      var force = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      return /*#__PURE__*/_regenerator.default.mark(function _callee5() {
        return _regenerator.default.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                cancelDeferredFlush();
                firstFlushDone = true;
                return _context5.abrupt("return", flushImpl(force));
              case 3:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5);
      })();
    });
  }
  /** 取消延迟首 flush 定时器，防止 collector 被弃后仍触发幽灵 flush。 */
  function destroy() {
    cancelDeferredFlush();
    // 置为「已完成首 flush」，即便有残留闭包再次调用 triggerAutoFlush 也不会重排定时器。
    firstFlushDone = true;
  }
  return {
    report: report,
    flush: flush,
    recoverRetry: recoverRetry,
    destroy: destroy
  };
}

/**
 * 1.0 通道：HTTP POST 上报。
 *
 * 兼容私有版同协议（`uni.request(POST STAT_URL)`），并修复其历史缺陷：
 *   - #1 `_retry` 未初始化导致 NaN：本实现以 `withRetry({times})` 显式控制。
 *   - #16 H5 在 nvue/部分小程序无 `Image`：本实现以 `uni.request` 为主；TLS 公有版 image
 *     通道的 H5 路径亦优先 `uni.request` GET 以读取 HTTP 状态，避免误报成功。
 *
 * 接口契约：
 *   - `available()`：在任何 uni 平台都返回 true（HTTP 是兜底通道）。
 *   - `send(payload)`：成功 resolve；3 次重试全失败抛错（供 retry.persist 落盘）。
 *   - 不缓存任何状态；每次 `send` 是无状态的。
 */
function getUni$6() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 把 payload 拼成 query string，供 H5 image fallback 使用。
 *
 * 私有版用 `get_sgin(get_encodeURIComponent_options(data))` 还会算签名；公有版去掉签名
 * （服务端历史阶段仅 1.0 走签名，2.0 已弃用），保持 query 简单可读：
 *   `?usv=3&t=...&requests=URL_ENCODED_JSON`
 */
function toQuery(payload) {
  var out = [];
  out.push('usv=' + encodeURIComponent(String(payload.usv)));
  out.push('t=' + encodeURIComponent(String(payload.t)));
  out.push('requests=' + encodeURIComponent(payload.requests));
  return out.join('&');
}
/**
 * H5 image 通道。仅在 `Image` 全局存在时调用；否则返回 false 让外层退回 `uni.request`。
 *
 * 不等待 onload/onerror（image 兜底语义即"发出去就算"），同步 resolve。
 * 若 `new Image()` 本身抛错也吞掉，转给 fallback。
 */
function tryImageRequest(payload) {
  var h5Url = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : STAT_H5_URL;
  var ImageCtor = getGlobalObject().Image;
  if (typeof ImageCtor !== 'function') return false;
  return tryRun(function () {
    var img = new ImageCtor();
    img.src = h5Url + '?' + toQuery(payload);
    return true;
  }, false);
}
function createHttpChannel() {
  var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var _a, _b, _c, _d, _e;
  var url = (_a = opts.url) !== null && _a !== void 0 ? _a : STAT_URL;
  var h5Url = (_b = opts.h5Url) !== null && _b !== void 0 ? _b : STAT_H5_URL;
  var ut = (_c = opts.ut) !== null && _c !== void 0 ? _c : '';
  var timeoutMs = (_d = opts.timeoutMs) !== null && _d !== void 0 ? _d : 10000;
  var maxRetries = (_e = opts.maxRetries) !== null && _e !== void 0 ? _e : HTTP_MAX_RETRIES;
  function once(payload) {
    if (ut === 'h5' && opts.preferImageOnH5 !== false) {
      if (tryImageRequest(payload, h5Url)) return Promise.resolve();
    }
    var u = getUni$6();
    if (!u || typeof u.request !== 'function') {
      return Promise.reject(new Error('uni.request unavailable'));
    }
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        reject(new Error('http timeout'));
      }, timeoutMs);
      u.request({
        url: url,
        method: 'POST',
        data: payload,
        timeout: timeoutMs,
        success: function success(res) {
          var _a;
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          var code = (_a = res === null || res === void 0 ? void 0 : res.statusCode) !== null && _a !== void 0 ? _a : 0;
          if (code >= 200 && code < 300) resolve();else reject(new Error('http status ' + code));
        },
        fail: function fail(e) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(e instanceof Error ? e : new Error(String(e)));
        }
      });
    });
  }
  return {
    name: '1.0',
    available: function available() {
      var u = getUni$6();
      return !!(u && typeof u.request === 'function');
    },
    send: function send(payload) {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee6() {
        return _regenerator.default.wrap(function _callee6$(_context6) {
          while (1) {
            switch (_context6.prev = _context6.next) {
              case 0:
                _context6.prev = 0;
                _context6.next = 3;
                return withRetry(function () {
                  return once(payload);
                }, {
                  times: maxRetries,
                  baseDelayMs: RETRY_BASE_DELAY_MS,
                  sleep: opts.sleep
                });
              case 3:
                _context6.next = 9;
                break;
              case 5:
                _context6.prev = 5;
                _context6.t0 = _context6["catch"](0);
                logger.warn('[uni统计 2.0] 统计上报失败（HTTP 已重试）', _context6.t0);
                throw _context6.t0;
              case 9:
              case "end":
                return _context6.stop();
            }
          }
        }, _callee6, null, [[0, 5]]);
      }));
    }
  };
}

/**
 * 公有版默认通道：火山 TLS Web 采集。
 *
 * **官方 GET**（`uni.request`，App / 小程序 / H5·微信回退）：
 *   `GET ${host}/WebTrack?ProjectId&TopicId&Logs&Source&Time&…`
 *   与文档 `curl GET 'http://${host}/WebTrack?ProjectId=…&TopicId=…&key=val'` 一致。
 *
 * **信标 GET**（H5 `fetch`/`Image`、微信 `preloadAssets`）：
 *   `GET ${host}/WebTrack.gif?…`（query 与 `/WebTrack` 相同，路径为 1×1 像素接口）。
 *   H5 优先 `fetch(keepalive)` 读真实状态码；采集端返回 `200 application/json` 且带
 *   `Access-Control-Allow-Origin: *`，故可跨域判定成败（旧 `<img>` 信标无法读状态，降级兜底）。
 *
 * **已废弃 POST**：`POST ${host}/WebTracks?ProjectId&TopicId` + JSON body。
 */
/** 官方 GET 接口路径（`uni.request`）。 */
var WEBTRACK_API_PATH = '/WebTrack';
/** 浏览器 / 微信 preload 信标路径。 */
var WEBTRACK_BEACON_PATH = '/WebTrack.gif';
/**
 * 解析运行时 `uni.request` API。
 */
function getUni$5() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/** URL 中除 `Logs` 外的固定 query 字节预算（保守值）。 */
var REPORT_URL_BASE_OVERHEAD = 256;
/** `encodeURIComponent` 字节膨胀比上界（用于 collector 切片反推）。 */
var REPORT_ENCODE_RATIO = 3.0;
/**
 * 拼装统计上报 query（ProjectId / TopicId / Logs / Source / Time）。
 *
 * @param payload 上报 payload；`requests` 为 `JSON.stringify(events)`。
 * @param opts    host / projectId / topicId / path / nowMs。
 */
function buildStatReportUrl(payload, opts) {
  var _a;
  var t = ((_a = opts.nowMs) !== null && _a !== void 0 ? _a : function () {
    return Date.now();
  })();
  var logs = encodeURIComponent(payload.requests);
  var host = opts.host.replace(/\/+$/, '');
  return host + opts.path + '?ProjectId=' + encodeURIComponent(opts.projectId) + '&TopicId=' + encodeURIComponent(opts.topicId) + '&Logs=' + logs + '&Source=webImg' + '&Time=' + t;
}
/**
 * 将 `uni.request` 返回的 `data` 压成短串，便于在 Error.message 中展示。
 *
 * @param data   success 回调中的 `res.data`
 * @param maxLen 最大字符数
 */
function summarizeHttpErrorBody(data) {
  var maxLen = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 320;
  if (data == null) return '';
  if (typeof data === 'string') {
    return data.length <= maxLen ? data : data.slice(0, maxLen) + '…';
  }
  try {
    var _s3 = JSON.stringify(data);
    return _s3.length <= maxLen ? _s3 : _s3.slice(0, maxLen) + '…';
  } catch (_a) {
    return String(data).slice(0, maxLen);
  }
}
/**
 * H5 最后兜底：`Image` 触发 `/WebTrack.gif`；`onload` / `onerror` 均 resolve，仅超时 reject。
 *
 * ## 为什么 onload/onerror 都判成功（且为何不再作为首选）
 *
 * 采集端 `/WebTrack.gif` 成功时返回 `200 application/json`（空体），**并非合法图片**，
 * 浏览器无法把响应解码为图片 → 即便上报成功也会触发 `onerror`。因此 `<img>` 信标
 * 物理上**无法区分**「成功（JSON 响应）」与「真实失败（DNS/网络/拦截/4xx/5xx）」，
 * 只能一律 resolve，否则每次成功都会被误判失败并重试。
 *
 * 这是一个有损降级：仅在**既无 `fetch` 又无 `uni.request`** 的极旧 H5 环境才会走到。
 * 正常环境优先 `fetchBeaconAwait`（读真实状态码），次选 `uni.request` GET（读 statusCode）。
 *
 * @param url 完整信标 URL
 * @param ms  超时毫秒
 */
function imageBeaconAwait(url, ms) {
  var ImageCtor = getGlobalObject().Image;
  if (typeof ImageCtor !== 'function') {
    return Promise.reject(new PermanentChannelError('当前环境无法完成统计上报'));
  }
  return new Promise(function (resolve, reject) {
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      reject(new Error('统计上报超时'));
    }, ms);
    var img = new ImageCtor();
    img.onload = function () {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve();
    };
    img.onerror = function () {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve();
    };
    img.src = url;
  });
}
/**
 * H5 首选：`fetch` 触发 `/WebTrack.gif`，读取真实 HTTP 状态码判定成败。
 *
 * ## 为什么用 fetch 替代 `<img>` 信标
 *
 * 采集端 `/WebTrack.gif` 成功返回 `200 application/json`（空体），且响应头带
 * `Access-Control-Allow-Origin: *`，因此 H5 可**跨域读取** `res.ok`：
 *   - 2xx → 送达成功，resolve；
 *   - 其余状态码 / 网络异常（DNS、断网、CSP/拦截、4xx/5xx）→ reject，交由
 *     `withRetry` 重试，最终失败落盘 retry，**不再被静默 ACK**。
 *
 * `keepalive: true` 保证页面卸载（如 `lt=3` hide 期）请求仍能发出，等价于
 * `<img>` 信标的「卸载存活」能力，因此可安全取代旧的 onerror=成功 兜底。
 *
 * `credentials: 'omit'`：仅需读状态码，无需携带 cookie；同时规避
 * `Allow-Origin:*` 与 `include` 凭证模式在浏览器侧的冲突。
 *
 * @param url 完整信标 URL
 * @param ms  超时毫秒
 */
function fetchBeaconAwait(url, ms) {
  var g = getGlobalObject();
  var fetchFn = g.fetch;
  if (typeof fetchFn !== 'function') {
    return Promise.reject(new Error('fetch unavailable'));
  }
  var controller = typeof g.AbortController === 'function' ? new g.AbortController() : undefined;
  return new Promise(function (resolve, reject) {
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      if (controller) tryRun(function () {
        return controller.abort();
      }, undefined);
      reject(new Error('统计上报超时'));
    }, ms);
    fetchFn(url, {
      method: 'GET',
      keepalive: true,
      credentials: 'omit',
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (res && res.ok) {
        resolve();
        return;
      }
      reject(new Error('统计上报 HTTP ' + (res ? res.status : 0)));
    }, function (e) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(e instanceof Error ? e : new Error(String(e)));
    });
  });
}
/**
 * 读取微信 `wx.preloadAssets`（仅 mp-weixin 信标使用）。
 */
function getWxPreloadAssets() {
  var wx = getGlobalObject().wx;
  return typeof (wx === null || wx === void 0 ? void 0 : wx.preloadAssets) === 'function' ? wx.preloadAssets : undefined;
}
/**
 * 规范化 `wx.preloadAssets` 的 fail 入参。
 */
function formatWxPreloadFail(err) {
  if (err instanceof Error) return err;
  if (err != null && (0, _typeof2.default)(err) === 'object' && 'errMsg' in err) {
    var msg = err.errMsg;
    if (typeof msg === 'string' && msg.length > 0) return new Error(msg);
  }
  if (err == null) return new Error('preloadAssets fail (empty err)');
  return new Error(String(err));
}
/**
 * 微信：`wx.preloadAssets` 拉取 `/WebTrack.gif`；仅 `success` 视为送达。
 *
 * @param url     完整信标 URL
 * @param ms      超时毫秒
 * @param preload 已校验存在的 `wx.preloadAssets`
 */
function mpWeixinPreloadAssetsBeaconAwait(url, ms, preload) {
  return new Promise(function (resolve, reject) {
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      reject(new Error('统计上报超时(preloadAssets)'));
    }, ms);
    try {
      preload({
        data: [{
          type: 'image',
          src: url
        }],
        success: function success() {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve();
        },
        fail: function fail(err) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(formatWxPreloadFail(err));
        }
      });
    } catch (e) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(e instanceof Error ? e : new Error(String(e)));
    }
  });
}
/**
 * 微信小程序是否启用 preload 信标（开关开且宿主为 mp-weixin）。
 */
function isMpWeixinPreloadEnabled(opts) {
  var _a, _b;
  var enabled = (_a = opts.mpWeixinPreloadReport) !== null && _a !== void 0 ? _a : MP_WEIXIN_USE_PRELOAD_ASSETS_REPORT;
  if (!enabled) return false;
  var raw = (_b = opts.rawPlatform) !== null && _b !== void 0 ? _b : getRawPlatform();
  return raw === 'mp-weixin';
}
function createImageChannel() {
  var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var _a, _b, _c, _d, _e, _f, _g;
  var host = (_a = opts.host) !== null && _a !== void 0 ? _a : IMAGE_REPORT_DEFAULTS.host;
  var projectId = (_b = opts.projectId) !== null && _b !== void 0 ? _b : IMAGE_REPORT_DEFAULTS.projectId;
  var topicId = (_c = opts.topicId) !== null && _c !== void 0 ? _c : IMAGE_REPORT_DEFAULTS.topicId;
  var timeoutMs = (_d = opts.timeoutMs) !== null && _d !== void 0 ? _d : 10000;
  var maxRetries = (_e = opts.maxRetries) !== null && _e !== void 0 ? _e : IMAGE_MAX_RETRIES;
  var maxUrlLength = (_f = opts.maxUrlLength) !== null && _f !== void 0 ? _f : 6 * 1024;
  var preferBeacon = opts.preferImageBeacon !== false;
  var nowMs = opts.nowMs;
  var ut = (_g = opts.ut) !== null && _g !== void 0 ? _g : '';
  var isH5 = ut === 'h5';
  var mpWeixinPreload = isMpWeixinPreloadEnabled(opts);
  function configured() {
    return !!(host && projectId && topicId);
  }
  var reportOpts = {
    host: host,
    projectId: projectId,
    topicId: topicId,
    nowMs: nowMs
  };
  /**
   * 校验配置并拼装 URL；超长抛 `PermanentChannelError`。
   *
   * @param payload 批次数据
   * @param path    `WEBTRACK_API_PATH` 或 `WEBTRACK_BEACON_PATH`
   */
  function preflightUrl(payload, path) {
    if (!configured()) {
      throw new PermanentChannelError('统计上报未配置：请设置 TLS host、projectId、topicId');
    }
    var url = buildStatReportUrl(payload, {
      host: reportOpts.host,
      projectId: reportOpts.projectId,
      topicId: reportOpts.topicId,
      nowMs: reportOpts.nowMs,
      path: path
    });
    if (url.length > maxUrlLength) {
      throw new PermanentChannelError('统计上报 URL 过长: ' + url.length + ' > ' + maxUrlLength);
    }
    return url;
  }
  /**
   * `uni.request` GET `/WebTrack`（官方普通 GET，非信标）。
   */
  function webTrackGetViaRequest(url) {
    var u = getUni$5();
    if (!u || typeof u.request !== 'function') {
      return Promise.reject(new PermanentChannelError('当前环境无法完成统计上报'));
    }
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        reject(new Error('统计上报超时'));
      }, timeoutMs);
      u.request({
        url: url,
        method: 'GET',
        timeout: timeoutMs,
        success: function success(res) {
          var _a;
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          var code = (_a = res === null || res === void 0 ? void 0 : res.statusCode) !== null && _a !== void 0 ? _a : 0;
          if (code >= 200 && code < 300) {
            resolve();
            return;
          }
          var hint = summarizeHttpErrorBody(res === null || res === void 0 ? void 0 : res.data);
          reject(new Error(hint ? "\u7EDF\u8BA1\u4E0A\u62A5 HTTP ".concat(code, ": ").concat(hint) : "\u7EDF\u8BA1\u4E0A\u62A5 HTTP ".concat(code)));
        },
        fail: function fail(e) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(e instanceof Error ? e : new Error(String(e)));
        }
      });
    });
  }
  /**
   * H5 发送方式选择（均能判定真实成败，失败进 retry）：
   *   1. 首选 `fetch` 信标 `/WebTrack.gif`：跨域读 `res.ok`，`keepalive` 保证卸载期送达；
   *   2. 次选 `uni.request` GET `/WebTrack`：读 `statusCode`；
   *   3. 末选 `Image` 信标 `/WebTrack.gif`：仅极旧环境（无 fetch、无 uni.request）兜底，
   *      无法读状态，发出即视为送达（有损）。
   *
   * `preferImageBeacon: false` 时跳过信标，强制走 `uni.request` GET（测试/特殊场景）。
   */
  function onceH5(payload) {
    var g = getGlobalObject();
    var u = getUni$5();
    var hasRequest = !!(u && typeof u.request === 'function');
    if (preferBeacon && typeof g.fetch === 'function') {
      return fetchBeaconAwait(preflightUrl(payload, WEBTRACK_BEACON_PATH), timeoutMs);
    }
    if (hasRequest) {
      return webTrackGetViaRequest(preflightUrl(payload, WEBTRACK_API_PATH));
    }
    if (preferBeacon && typeof g.Image === 'function') {
      return imageBeaconAwait(preflightUrl(payload, WEBTRACK_BEACON_PATH), timeoutMs);
    }
    return Promise.reject(new PermanentChannelError('当前环境无法完成统计上报'));
  }
  /**
   * 微信：优先 `/WebTrack.gif` preload；否则 `uni.request` GET `/WebTrack`。
   */
  function onceMpWeixin(payload) {
    var preloadFn = getWxPreloadAssets();
    if (preloadFn) {
      return mpWeixinPreloadAssetsBeaconAwait(preflightUrl(payload, WEBTRACK_BEACON_PATH), MP_WEIXIN_PRELOAD_TIMEOUT_MS, preloadFn);
    }
    logger.warn('[uni统计 2.0] wx.preloadAssets 不可用，回退 uni.request GET /WebTrack');
    return webTrackGetViaRequest(preflightUrl(payload, WEBTRACK_API_PATH));
  }
  /**
   * 按宿主选择发送方式。
   */
  function dispatchReport(payload) {
    if (isH5) return onceH5(payload);
    if (mpWeixinPreload) return onceMpWeixin(payload);
    return webTrackGetViaRequest(preflightUrl(payload, WEBTRACK_API_PATH));
  }
  return {
    name: 'image',
    available: function available() {
      return configured();
    },
    maxRequestBytes: function maxRequestBytes() {
      var raw = (maxUrlLength - REPORT_URL_BASE_OVERHEAD) / REPORT_ENCODE_RATIO;
      return Math.max(512, Math.floor(raw));
    },
    send: function send(payload) {
      return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee7() {
        return _regenerator.default.wrap(function _callee7$(_context7) {
          while (1) {
            switch (_context7.prev = _context7.next) {
              case 0:
                _context7.prev = 0;
                _context7.next = 3;
                return withRetry(function () {
                  return dispatchReport(payload);
                }, {
                  times: maxRetries,
                  baseDelayMs: RETRY_BASE_DELAY_MS,
                  sleep: opts.sleep
                });
              case 3:
                _context7.next = 9;
                break;
              case 5:
                _context7.prev = 5;
                _context7.t0 = _context7["catch"](0);
                if (isPermanentChannelError(_context7.t0)) {
                  logger.warn('[uni统计 2.0] 统计上报失败（不可重试）', _context7.t0);
                } else {
                  logger.warn('[uni统计 2.0] 统计上报失败（已重试）', _context7.t0);
                }
                throw _context7.t0;
              case 9:
              case "end":
                return _context7.stop();
            }
          }
        }, _callee7, null, [[0, 5]]);
      }));
    }
  };
}

/**
 * 上行字段集中拼装。
 *
 * 私有版痛点：`sendXxxRequest` 系列函数中各自 `Object.assign(getStatData(), ...)`，
 * 字段散落、重复、字段名硬编码、新增字段需改多处。公有版集中到本模块，按事件类型
 * 决定字段子集。
 *
 * 设计要点：
 *   - 通过依赖注入（`createStatDataBuilder(deps)`）解耦 adapter / domain，便于单测。
 *   - 字段全部经过 `s/n` 兜底转换，禁止 undefined 出现在最终上行体（统一用空串 / 0）。
 *   - 事件类型驱动：仅 lt=1 携带 fvts/lvts/tvc / sc 等启动字段；其他事件不携带。
 *   - 仅做拼装，不做副作用：不写 storage、不调 ensureSession（这些由 collector 编排）。
 *   - 严守 ES2015 baseline：禁用 `ObjectExpression > SpreadElement`，统一用 `Object.assign`。
 *
 * 与 `docs/uni统计上报参数.md` 对齐说明：
 *   - 设备 ID 使用文档字段名 `did`（内部 SessionSnapshot/Adapter 仍以 uuid 命名，仅出口处映射）。
 *   - `on`：优先 **`romName`**（厂商 ROM，如 HyperOS）及 **`romVersion`**，否则 **`osName`**。
 *   - 会话创建类型使用文档字段名 `cst`（内部 storage 仍以 sct 命名，仅出口处映射）。
 *   - 不再上行 `sst / seq / pid`（及历史 `odid`）：
 *       * sst/seq 仅本地用于会话状态机，不参与服务端入库；
 *       * pid（上一会话 sid）当前后端无入库口径。
 *     这些字段在 SessionSnapshot 里仍保留，确保会话过期判断、调试日志可继续使用。
 */
/** 字段值兜底：把 undefined / null / NaN 转为类型默认值，避免污染上行 JSON。 */
function s(v) {
  var def = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number' && Number.isFinite(v)) return String(v);
  return def;
}
function n(v) {
  var def = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && v.length > 0) {
    var x = Number(v);
    if (Number.isFinite(x)) return x;
  }
  return def;
}
/**
 * 创建 statData 构建器。
 *
 * 调用方典型用法：
 * ```ts
 * const builder = createStatDataBuilder(deps)
 * const data = builder.build({ lt: LT.Page, t: nowSec(), route: '...' })
 * ```
 */
function createStatDataBuilder(deps) {
  /**
   * 复用频率高的"基础字段"——每条事件都带。
   *
   * 字段映射（参考 `docs/uni统计上报参数.md`）：
   *   - `did` ← 内部 `device.uuid`（出口字段重命名为文档口径）
   *   - `p` ← `platform.p` 或 `system.osP`（仅操作系统 slug：`ios` / `android` …）
   *   - `on` ← `system.on`（ROM 展示名优先，否则 `osName`）
   *   - `mpsdk` ← `system.sdkVersion`
   *   - `mpv` ← `system.mpvHostVersion`（宿主客户端版本，与私有版 `sys.version` 同源）
   *   - `domain` ← `web.domain`（H5 含协议域名，如 `https://www.example.com`，非 H5 为空串）
   *   - `pr/ww/wh/sw/sh/lang` 来自 `locale`（实时取，修复缺陷 #18）
   *   - `lat/lng` 当前 LocationResult 仅含字符串经纬度，cn/pn/ct 留空待 adapter 扩展
   *
   * 不再装配 `odid`（老 App 兼容字段已移除）。
   */
  function baseFields() {
    var _a, _b, _c;
    var config = deps.config,
      platform = deps.platform,
      system = deps.system,
      locale = deps.locale,
      device = deps.device,
      net = deps.net,
      location = deps.location,
      pkg = deps.pkg,
      legacy = deps.legacy,
      web = deps.web;
    return {
      ak: s(config.ak),
      usv: s(config.usv),
      v: s((_a = config.v) !== null && _a !== void 0 ? _a : system.appVersion),
      ch: s(config.ch),
      ut: s(platform.ut),
      p: s((_b = platform.p) !== null && _b !== void 0 ? _b : system.osP),
      on: s(system.on),
      did: s(device.uuid),
      brand: s(system.brand),
      md: s(system.md),
      sv: s(system.sv),
      mpsdk: s(system.sdkVersion),
      mpv: s(system.mpvHostVersion),
      pr: n(locale.pr, 1),
      ww: n(locale.ww),
      wh: n(locale.wh),
      sw: n(locale.sw),
      sh: n(locale.sh),
      lang: s(locale.lang),
      net: s(net.net, 'unknown'),
      lat: s(location.lat),
      lng: s(location.lng),
      mpn: s((_c = legacy === null || legacy === void 0 ? void 0 : legacy.mpn) !== null && _c !== void 0 ? _c : pkg.mpn),
      tdaid: s(pkg.tdaid),
      pkn: s(pkg.pkn),
      an: s(pkg.an),
      domain: s(web.domain)
    };
  }
  /**
   * 会话字段：所有 lt 都要带。
   *
   * 与文档对齐：仅上行 `sid` 与 `cst`；
   * 内部状态字段 `sst / seq` 不再随上行体发出，仅保留在 SessionSnapshot 中。
   */
  function sessionFields(ctx) {
    if (!ctx.session) return {};
    return {
      sid: ctx.session.sid,
      cst: ctx.session.sct
    };
  }
  /** 页面字段：lt=11/3 / 普通页面事件携带。 */
  function pageFields(ctx) {
    var out = {};
    if (ctx.url !== undefined) out.url = s(ctx.url);
    if (ctx.urlref !== undefined) out.urlref = s(ctx.urlref);
    if (ctx.urlref_ts !== undefined) out.urlref_ts = n(ctx.urlref_ts);
    if (ctx.ttn !== undefined) out.ttn = s(ctx.ttn);
    if (ctx.ttpj !== undefined) out.ttpj = s(ctx.ttpj);
    if (ctx.ttc !== undefined) out.ttc = s(ctx.ttc);
    return out;
  }
  /**
   * 入口标记：**仅 lt=11** 携带 iey + ppiey（缺省按 0）；lt=1 / lt=3 等不参与入口字段。
   */
  function entryFields(ctx) {
    if (ctx.lt === '11') {
      return {
        iey: toIey(ctx.iey !== undefined ? ctx.iey : false),
        ppiey: toIey(ctx.ppiey !== undefined ? ctx.ppiey : false)
      };
    }
    return {};
  }
  /** 访问字段：仅 lt=1（应用启动 / 新会话）且 collector 显式传入 visit 时携带。 */
  function visitFields(ctx) {
    if (ctx.lt !== '1') return {};
    if (!ctx.visit) return {};
    return {
      fvts: ctx.visit.fvts,
      lvts: ctx.visit.lvts,
      tvc: ctx.visit.tvc
    };
  }
  /** 启动场景：仅 lt=1 携带。 */
  function launchFields(ctx) {
    if (ctx.lt !== '1') return {};
    if (ctx.sc === undefined) return {};
    return {
      sc: s(ctx.sc)
    };
  }
  /**
   * 错误事件特化字段：lt=31 时把 `errMsg`（含 stack）截断后写入 `em`。
   *
   * 截断动机：长 Error stack（尤其是 jest / Node 调用栈）轻易超过 3KB，会让单条事件
   * 触发 `SINGLE_EVENT_MAX_BYTES` 被 enqueue 丢弃；这里在 builder 阶段先做一次软截断，
   * 既能保留头部关键定位信息（错误类型、消息、第一层 stack），又能保证事件可达。
   *
   * 阈值：3KB（保留 1KB buffer 给其他字段，整体仍在 SINGLE_EVENT_MAX_BYTES = 4KB 内）。
   */
  function errorFields(ctx) {
    if (ctx.lt !== '31' || !ctx.errMsg) return {};
    var ERR_MSG_MAX = 3 * 1024;
    var TRUNC_SUFFIX = '…[truncated]';
    var em = s(ctx.errMsg);
    if (em.length > ERR_MSG_MAX) {
      em = em.slice(0, ERR_MSG_MAX - TRUNC_SUFFIX.length) + TRUNC_SUFFIX;
    }
    return {
      em: em
    };
  }
  /** Push 事件特化字段。 */
  function pushFields(ctx) {
    if (ctx.lt !== '101' || !ctx.cid) return {};
    return {
      cid: s(ctx.cid)
    };
  }
  /**
   * 拼装最终上行体。
   *
   * 合并顺序（**后者覆盖前者**）：
   *   base → session → page → entry → visit → launch → error → push → custom
   * custom 放最后，业务可控扩展，但**不允许**覆盖 lt/t/sid 等关键字段（在此过滤）。
   */
  function build(ctx) {
    var safeCustom = {};
    if (ctx.custom) {
      var reserved = new Set(['lt', 't', 'sid', 'cst', 'did', 'p', 'on', 'mpv', 'domain', 'fvts', 'lvts', 'tvc', 'sc']);
      for (var _i8 = 0, _Object$keys7 = Object.keys(ctx.custom); _i8 < _Object$keys7.length; _i8++) {
        var k = _Object$keys7[_i8];
        if (!reserved.has(k)) safeCustom[k] = ctx.custom[k];
      }
    }
    var out = {
      lt: ctx.lt,
      t: n(ctx.t)
    };
    Object.assign(out, baseFields(), sessionFields(ctx), pageFields(ctx), entryFields(ctx), visitFields(ctx), launchFields(ctx), errorFields(ctx), pushFields(ctx), safeCustom);
    return out;
  }
  return {
    build: build
  };
}

/**
 * App 渠道包标识适配（对齐私有版 `utils/pageInfo.js#get_channel`）。
 *
 * HBuilderX 云打包会为每个渠道包写入 `plus.runtime.channel`（如 huawei、oppo），
 * 统计上行字段 `ch` 应优先读取该运行时值，而非 manifest 静态配置。
 *
 * 职责：
 *   - App 端（`isApp()`）尝试读取 `plus.runtime.channel`。
 *   - 若构建期平台变量缺失但运行时已存在 `plus.runtime`，也信任原生运行时作为 App 信号。
 *   - 任意 API 缺失 / 抛错 → 降级 `''`，不阻断 install。
 *   - 返回值统一为 `string`（原生偶发返回数字时转为字符串）。
 */
/**
 * 将原生渠道值规范为上行用的字符串。
 *
 * @param value `plus.runtime.channel` 原值。
 * @returns 非空字符串；无法识别时返回 `''`。
 */
function normalizeChannelValue(value) {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return '';
}
/**
 * 读取 App 渠道包标识（`plus.runtime.channel`）。
 *
 * 与私有版 `get_channel()` 对齐：仅原生 App 有意义；小程序 / H5 恒为 `''`。
 *
 * @returns 渠道字符串；未配置或读取失败时为 `''`。
 */
function getAppChannel() {
  var plus = getGlobalObject().plus;
  if (!isApp() && !(plus === null || plus === void 0 ? void 0 : plus.runtime)) return '';
  var raw = tryRun(function () {
    var _a;
    return (_a = plus === null || plus === void 0 ? void 0 : plus.runtime) === null || _a === void 0 ? void 0 : _a.channel;
  }, undefined);
  return normalizeChannelValue(raw);
}

/**
 * 系统信息适配。
 *
 * 私有版的痛点（参考缺陷清单 #14、#18）：
 *   - `utils/util.js` 顶层 `export const sys = uni.getSystemInfoSync()`：模块加载即执行
 *     `uni.getSystemInfoSync`，SSR / 单测 / nvue 早期阶段会直接抛错。
 *   - `lang / ww / wh` 等"可变"字段被一同缓存，用户切换系统语言或旋转屏幕后字段失真。
 *
 * 公有版职责：
 *   1. `getSystemInfo()` 懒加载 + 缓存（不可变字段：brand/md/sv/v/ut/on …）。
 *   2. `getLocaleAndScreen()` 实时取（lang + ww/wh + sw/sh + pr）—— 修复缺陷 #18。
 *   3. SSR/单测：任一 API 不存在或抛错时，返回安全空对象，绝不抛。
 *   4. `__resetCache()`：仅供测试，重置缓存。
 *
 * 小程序新基础库对 `getSystemInfoSync` 做了能力拆分，部分字段为空或恒为 0。
 * 因此优先通过 `uni.getDeviceInfo / getAppBaseInfo / getWindowInfo` 取对应信息，
 * 再以 `uni.getSystemInfoSync` 合并兜底（与 uni-app 运行时、uni-api 侧实践一致）。
 *
 * **小程序注意**：`uni` 常由构建注入在模块作用域，仅读 `globalThis.uni` 会取不到
 * 任何 API；必须通过 `resolveUniRuntime()` 与 `package.ts` 等 adapter 对齐。
 * 微信系再叠一层 `wx.getDeviceInfo / getAppBaseInfo / getWindowInfo`（与 `uni-api`
 * `upx2px` 一致），避免 `uni` 代理未就绪时宽高全 0。
 */
var cachedStatic = null;
/**
 * 解析 `uni` 根对象：优先 `globalThis.uni`，再回退宿主注入的模块级 `uni`。
 *
 * @see `infra/uniRuntime.ts` 说明（小程序上仅读 globalThis 会静默失败）。
 */
function getUni$4() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 微信系宿主上再取一层原生拆分 API，与 `uni` 合并结果再叠加以补全字段。
 *
 * @returns 已按 sync→device→app→window 合并过的一条快照；非微信系返回 `null`。
 */
function mergeWxHostSnapshots() {
  var raw = getRawPlatform();
  if (raw !== 'mp-weixin' && raw !== 'mp-qq') return null;
  var wxHost = getGlobalObject().wx;
  if (!wxHost) return null;
  var sync = typeof wxHost.getSystemInfoSync === 'function' ? tryRun(function () {
    return wxHost.getSystemInfoSync();
  }, null) : null;
  var device = typeof wxHost.getDeviceInfo === 'function' ? tryRun(function () {
    return wxHost.getDeviceInfo();
  }, null) : null;
  var appBase = typeof wxHost.getAppBaseInfo === 'function' ? tryRun(function () {
    return wxHost.getAppBaseInfo();
  }, null) : null;
  var windowInfo = typeof wxHost.getWindowInfo === 'function' ? tryRun(function () {
    return wxHost.getWindowInfo();
  }, null) : null;
  return mergeSystemSnapshots(sync, device, appBase, windowInfo);
}
/**
 * 从左到右浅合并多个快照：后者非 `undefined` / `null` 的键覆盖前者。
 *
 * 合并顺序为「sync → device → appBase → window」，使拆分 API 覆盖宿主裁剪后的
 * `getSystemInfoSync` 残缺字段。
 */
function mergeSystemSnapshots() {
  var out = {};
  for (var _len5 = arguments.length, parts = new Array(_len5), _key6 = 0; _key6 < _len5; _key6++) {
    parts[_key6] = arguments[_key6];
  }
  for (var _i9 = 0, _parts = parts; _i9 < _parts.length; _i9++) {
    var p = _parts[_i9];
    if (!p) continue;
    for (var _i10 = 0, _Object$keys8 = Object.keys(p); _i10 < _Object$keys8.length; _i10++) {
      var k = _Object$keys8[_i10];
      var v = p[k];
      if (v !== undefined && v !== null) out[k] = v;
    }
  }
  return out;
}
/**
 * 聚合当前运行时的系统信息：先 `getSystemInfoSync` 打底，再叠拆分 API。
 *
 * 各 API 均经 `tryRun` 包裹，任一失败不影响其余来源。
 */
function mergedSystemInfo() {
  var u = getUni$4();
  var sync = u && typeof u.getSystemInfoSync === 'function' ? tryRun(function () {
    return u.getSystemInfoSync();
  }, null) : null;
  var device = u && typeof u.getDeviceInfo === 'function' ? tryRun(function () {
    return u.getDeviceInfo();
  }, null) : null;
  var appBase = u && typeof u.getAppBaseInfo === 'function' ? tryRun(function () {
    return u.getAppBaseInfo();
  }, null) : null;
  var windowInfo = u && typeof u.getWindowInfo === 'function' ? tryRun(function () {
    return u.getWindowInfo();
  }, null) : null;
  var fromUni = mergeSystemSnapshots(sync, device, appBase, windowInfo);
  var fromWx = mergeWxHostSnapshots();
  var merged = fromWx ? mergeSystemSnapshots(fromUni, fromWx) : fromUni;
  return merged;
}
/**
 * 读取 H5 运行时 `__uniConfig.appVersion`（manifest.versionName）。
 *
 * H5 发行摇树时模块加载期 `window.uni` 可能仍是 `{}` 空桩，`resolveUniRuntime`
 * 无法调用 `getAppBaseInfo`；此时 `__uniConfig` 仍已由构建注入，可作为应用版本兜底。
 */
function resolveUniConfigAppVersion() {
  return tryRun(function () {
    var cfg = getGlobalObject().__uniConfig;
    return typeof (cfg === null || cfg === void 0 ? void 0 : cfg.appVersion) === 'string' ? cfg.appVersion : '';
  }, '');
}
/**
 * 读取构建期注入的 `UNI_APP_VERSION_NAME`（manifest.versionName）。
 *
 * 须**直接**访问 `process.env.UNI_APP_VERSION_NAME`，以便 Vite define 静态替换；
 * 经中间变量读取会导致发行包内始终为空（与 `install.ts#parseInjectedUniStatistics` 同理）。
 */
function resolveBuildTimeAppVersion() {
  var raw = "1.3.0";
  return typeof raw === 'string' ? raw : '';
}
/**
 * 解析上行用的应用版本 `appVersion`（对应 statData 字段 `v` 的主要回退来源）。
 *
 * 优先级：App 原生 `plus.runtime.version` → uni 拆分 API → H5 `__uniConfig` → 构建期 env。
 */
function resolveAppVersionForStat(plus, sys) {
  var _a;
  var fromPlus = (_a = plus === null || plus === void 0 ? void 0 : plus.runtime) === null || _a === void 0 ? void 0 : _a.version;
  if (typeof fromPlus === 'string' && fromPlus) return fromPlus;
  var fromSys = sys.appVersion;
  if (typeof fromSys === 'string' && fromSys) return fromSys;
  var fromUniConfig = resolveUniConfigAppVersion();
  if (fromUniConfig) return fromUniConfig;
  return resolveBuildTimeAppVersion();
}
/**
 * 组装上行 `on`：优先厂商定制系统名（ROM），否则退回操作系统名 `osName`。
 *
 * App 端 `uni.getDeviceInfo` 会带出 `romName`/`romVersion`（见 uni-app-plus 原生 systemInfo）；
 * 微信等小程序沙箱通常无 ROM 字段，此时与仅 `osName` 一致。
 *
 * @param sys `mergedSystemInfo()` 合并结果
 * @returns 去首尾空白后的展示串；均无则空串
 */
function buildOnForStat(sys) {
  var rom = typeof sys.romName === 'string' ? sys.romName.trim() : '';
  if (rom) {
    var romVer = typeof sys.romVersion === 'string' ? sys.romVersion.trim() : '';
    return romVer ? "".concat(rom, " ").concat(romVer).trim() : rom;
  }
  return typeof sys.osName === 'string' ? sys.osName.trim() : '';
}
/**
 * 取静态系统信息（懒加载 + 缓存）。
 *
 * 字段映射策略：
 *   - `brand / md`：优先 `deviceBrand`/`deviceModel`（拆分 API），再退化 `brand`/`model`。
 *   - `sv / v / sdkVersion`：优先 `osVersion`、`hostVersion`、`hostSDKVersion`，兼容旧字段。
 *   - `osP`：由 `platform` / `osName` / `system` 经 `normalizeStatOsP` 得到，供上行 `p`。
 *   - `mpvHostVersion`：`hostVersion ?? version`，与私有版 `sys.version` 同源。
 *   - `on`：`buildOnForStat`（优先 `romName`/`romVersion`，否则 `osName`），供上行 `on`。
 *   - `appVersion`：见 `resolveAppVersionForStat`（H5 发行空桩时回退 `__uniConfig` / 构建 env）。
 *   - 缺失统一空字符串或 0，避免上行 JSON 丢字段语义。
 */
function getSystemInfo() {
  var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
  if (cachedStatic) return cachedStatic;
  var sys = mergedSystemInfo();
  var plus = getGlobalObject().plus;
  var appVersion = resolveAppVersionForStat(plus, sys);
  cachedStatic = {
    brand: (_b = (_a = sys.deviceBrand) !== null && _a !== void 0 ? _a : sys.brand) !== null && _b !== void 0 ? _b : '',
    md: (_d = (_c = sys.deviceModel) !== null && _c !== void 0 ? _c : sys.model) !== null && _d !== void 0 ? _d : '',
    sv: (_f = (_e = sys.osVersion) !== null && _e !== void 0 ? _e : sys.system) !== null && _f !== void 0 ? _f : '',
    v: (_h = (_g = sys.hostVersion) !== null && _g !== void 0 ? _g : sys.version) !== null && _h !== void 0 ? _h : '',
    ut: (_j = sys.deviceType) !== null && _j !== void 0 ? _j : 'unknown',
    appVersion: appVersion,
    appWgtVersion: (_p = (_o = (_l = (_k = plus === null || plus === void 0 ? void 0 : plus.runtime) === null || _k === void 0 ? void 0 : _k.appWgtVersion) !== null && _l !== void 0 ? _l : (_m = plus === null || plus === void 0 ? void 0 : plus.runtime) === null || _m === void 0 ? void 0 : _m.appWgtRevision) !== null && _o !== void 0 ? _o : sys.appWgtVersion) !== null && _p !== void 0 ? _p : '',
    mpvHostVersion: ((_r = (_q = sys.hostVersion) !== null && _q !== void 0 ? _q : sys.version) !== null && _r !== void 0 ? _r : '').trim(),
    on: buildOnForStat(sys),
    sdkVersion: (_t = (_s = sys.hostSDKVersion) !== null && _s !== void 0 ? _s : sys.SDKVersion) !== null && _t !== void 0 ? _t : '',
    statusBarHeight: typeof sys.statusBarHeight === 'number' ? sys.statusBarHeight : 0,
    osP: normalizeStatOsP({
      platform: sys.platform,
      osName: sys.osName,
      system: sys.system
    })
  };
  return cachedStatic;
}
/**
 * 取实时字段（lang / 窗口尺寸 / 屏幕尺寸 / dpr）。
 *
 * 每次调用重新走拆分 API + sync 合并，不复用缓存，避免旋转屏、改语言后失真。
 */
function getLocaleAndScreen() {
  var _a, _b;
  var sys = mergedSystemInfo();
  var prRaw = typeof sys.pixelRatio === 'number' ? sys.pixelRatio : typeof sys.devicePixelRatio === 'number' ? sys.devicePixelRatio : 1;
  return {
    lang: ((_b = (_a = sys.hostLanguage) !== null && _a !== void 0 ? _a : sys.language) !== null && _b !== void 0 ? _b : '').replace(/_/g, '-'),
    ww: typeof sys.windowWidth === 'number' ? sys.windowWidth : 0,
    wh: typeof sys.windowHeight === 'number' ? sys.windowHeight : 0,
    sw: typeof sys.screenWidth === 'number' ? sys.screenWidth : 0,
    sh: typeof sys.screenHeight === 'number' ? sys.screenHeight : 0,
    pr: prRaw > 0 ? prRaw : 1
  };
}

/**
 * 包信息适配（公有版新增字段 `tdaid / pkn / an`）。
 *
 * 详细矩阵参考 `04-字段字典与平台获取矩阵.md` §3。本模块职责：
 *   - 启动时调用一次 `getPackageInfo()`，结果常驻内存；不入 storage。
 *   - 每端分支独立函数，便于单测精准 mock。
 *   - 任意端、任意 API 抛错 → 一律降级为 `''`，**绝不**抛出。
 *
 * 字段语义提示：
 *   - `mpn`：兼容字段；各端「原生包名或小程序 appid」的统一口径（与文档 `mpn` 对齐）。
 *   - `tdaid`：第三方平台 appid（如微信小程序 appid）。
 *   - `pkn`：原生包名 / bundleId（App）；小程序无独立包名时为空串，**不与** tdaid 混填。
 *   - `an`：应用展示名（App = plus.runtime.appname；小程序/H5 = `process.env.UNI_APP_NAME` 等）。
 */
var cached$1 = null;
function getUni$3() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
function getPlus() {
  return getGlobalObject().plus;
}
/**
 * 取小程序系列的 tdaid。各端 API 不同：
 *   - 微信/QQ：`uni.getAccountInfoSync().miniProgram.appId`（基础库 ≥ 1.10.0）。
 *   - 支付宝：`my.getAppIdSync()`（部分版本可用）。
 *   - 头条/飞书：`tt.getEnvInfoSync().microapp.appId`。
 *   - 百度：`swan.getEnvInfoSync().common.appKey` 兜底。
 *   - 其他端：暂时返回 ''；后续真机探测后再补。
 *
 * 任何分支抛错都返回 ''。
 */
function getMpTdaid(platform) {
  var u = getUni$3();
  switch (platform) {
    case 'wx':
    case 'qq':
      {
        if (typeof (u === null || u === void 0 ? void 0 : u.getAccountInfoSync) === 'function') {
          var id = tryRun(function () {
            var _a, _b;
            return (_b = (_a = u.getAccountInfoSync().miniProgram) === null || _a === void 0 ? void 0 : _a.appId) !== null && _b !== void 0 ? _b : '';
          }, '');
          if (id) return id;
        }
        var wxHost = getGlobalObject().wx;
        if (typeof (wxHost === null || wxHost === void 0 ? void 0 : wxHost.getAccountInfoSync) === 'function') {
          var id2 = tryRun(function () {
            var _a, _b;
            return (_b = (_a = wxHost.getAccountInfoSync().miniProgram) === null || _a === void 0 ? void 0 : _a.appId) !== null && _b !== void 0 ? _b : '';
          }, '');
          if (id2) return id2;
        }
        var envId = "__UNI__69B0F58";
        return typeof envId === 'string' ? envId : '';
      }
    case 'ali':
    case 'dt':
      {
        var my = getGlobalObject().my;
        if (!my) return '';
        var v1 = tryRun(function () {
          var _a, _b;
          return (_b = (_a = my.getAppIdSync) === null || _a === void 0 ? void 0 : _a.call(my)) !== null && _b !== void 0 ? _b : '';
        }, '');
        if (v1) return v1;
        return tryRun(function () {
          var _a, _b, _c;
          return (_c = (_b = (_a = my.getAccountInfoSync) === null || _a === void 0 ? void 0 : _a.call(my).miniProgram) === null || _b === void 0 ? void 0 : _b.appId) !== null && _c !== void 0 ? _c : '';
        }, '');
      }
    case 'tt':
    case 'lark':
      {
        var tt = getGlobalObject().tt;
        return tryRun(function () {
          var _a, _b, _c;
          return (_c = (_b = (_a = tt === null || tt === void 0 ? void 0 : tt.getEnvInfoSync) === null || _a === void 0 ? void 0 : _a.call(tt).microapp) === null || _b === void 0 ? void 0 : _b.appId) !== null && _c !== void 0 ? _c : '';
        }, '');
      }
    case 'bd':
      {
        var swan = getGlobalObject().swan;
        return tryRun(function () {
          var _a, _b, _c;
          return (_c = (_b = (_a = swan === null || swan === void 0 ? void 0 : swan.getEnvInfoSync) === null || _a === void 0 ? void 0 : _a.call(swan).common) === null || _b === void 0 ? void 0 : _b.appKey) !== null && _c !== void 0 ? _c : '';
        }, '');
      }
    default:
      return '';
  }
}
/**
 * App 端 packageName / bundleId。
 *
 * Android 走 `plus.android.runtimeMainActivity().getPackageName()`；
 * iOS 走 `plus.ios.bundleId`，缺失时退化 `plus.runtime.appid`；
 * HarmonyOS 暂时取 `plus.runtime.appid` 兜底（待 OS API 稳定后扩展）。
 */
function getAppPkn() {
  var _a, _b, _c;
  var plus = getPlus();
  if (!plus) return '';
  var osName = (_c = (_b = (_a = plus.os) === null || _a === void 0 ? void 0 : _a.name) === null || _b === void 0 ? void 0 : _b.toLowerCase()) !== null && _c !== void 0 ? _c : '';
  if (osName.includes('android')) {
    return tryRun(function () {
      var _a, _b, _c, _d, _e;
      return (_e = (_d = (_c = (_b = (_a = plus.android) === null || _a === void 0 ? void 0 : _a.runtimeMainActivity) === null || _b === void 0 ? void 0 : _b.call(_a)) === null || _c === void 0 ? void 0 : _c.getPackageName) === null || _d === void 0 ? void 0 : _d.call(_c)) !== null && _e !== void 0 ? _e : '';
    }, '');
  }
  if (osName === 'ios' || osName === 'iphone os') {
    var v = tryRun(function () {
      var _a, _b;
      return (_b = (_a = plus.ios) === null || _a === void 0 ? void 0 : _a.bundleId) !== null && _b !== void 0 ? _b : '';
    }, '');
    return v || tryRun(function () {
      var _a, _b;
      return (_b = (_a = plus.runtime) === null || _a === void 0 ? void 0 : _a.appid) !== null && _b !== void 0 ? _b : '';
    }, '');
  }
  return tryRun(function () {
    var _a, _b;
    return (_b = (_a = plus.runtime) === null || _a === void 0 ? void 0 : _a.appid) !== null && _b !== void 0 ? _b : '';
  }, '');
}
/**
 * 取 plus.runtime.appname / plus.runtime.name。
 *
 * 旧版本 plus 上字段名不一致，两个都试一次。
 */
function getAppName() {
  var plus = getPlus();
  if (!plus) return '';
  return tryRun(function () {
    var _a, _b;
    return (_b = (_a = plus.runtime) === null || _a === void 0 ? void 0 : _a.appname) !== null && _b !== void 0 ? _b : '';
  }, '') || tryRun(function () {
    var _a, _b;
    return (_b = (_a = plus.runtime) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : '';
  }, '');
}
/**
 * 取编译期注入的 UNI_APP_NAME。
 *
 * `plugin/index.ts` 后续会读取 `manifest.json#name` 注入此字段；当前若未注入返回 ''。
 */
function getEnvAppName() {
  var _a;
  return (_a = "电瞳") !== null && _a !== void 0 ? _a : '';
}
/**
 * 取 H5 端应用名：优先编译期注入，回退 `document.title`。
 */
function getH5AppName() {
  var env = getEnvAppName();
  if (env) return env;
  return tryRun(function () {
    var _a, _b;
    return (_b = (_a = getGlobalObject().document) === null || _a === void 0 ? void 0 : _a.title) !== null && _b !== void 0 ? _b : '';
  }, '');
}
/**
 * 启动时获取一次包信息；结果缓存于内存。
 *
 * 所有字段保证返回 `string`；缺失统一为 `''`，符合 `domain/statData.ts` 的字段处理约定。
 */
function getPackageInfo() {
  if (cached$1) return cached$1;
  var platform = getPlatform();
  var mpn = '';
  var tdaid = '';
  var pkn = '';
  var an = '';
  if (isApp()) {
    tdaid = tryRun(function () {
      var _a, _b, _c;
      return (_c = (_b = (_a = getPlus()) === null || _a === void 0 ? void 0 : _a.runtime) === null || _b === void 0 ? void 0 : _b.appid) !== null && _c !== void 0 ? _c : '';
    }, '');
    pkn = getAppPkn() || tdaid;
    an = getAppName() || getEnvAppName();
    mpn = pkn || tdaid;
  } else if (isMp()) {
    tdaid = getMpTdaid(platform);
    pkn = '';
    an = getEnvAppName();
    mpn = tdaid || ( true ? "__UNI__69B0F58" : undefined);
  } else if (isH5()) {
    tdaid = '';
    pkn = '';
    an = getH5AppName();
    mpn = '';
  } else {
    // unknown / 快应用等：尝试 env 注入即可
    tdaid = '';
    pkn = '';
    an = getEnvAppName();
    mpn = '';
  }
  cached$1 = {
    mpn: mpn,
    tdaid: tdaid,
    pkn: pkn,
    an: an
  };
  return cached$1;
}

/**
 * H5 / Web 平台适配。
 *
 * 职责：采集仅 Web 端有意义的上行字段原料（如含协议的页面域名 `domain`）。
 * 非 H5 或运行时无 `window.location` 时一律返回空串，不抛错。
 */
var EMPTY_WEB_INFO = {
  domain: ''
};
var cached = null;
/**
 * 从 `location` 解析上行 `domain`（`https://host` / `http://host` 形式）。
 *
 * 仅 `http:` / `https:` 协议有效；`file:` 等返回空串。
 */
function readWebDomainFromLocation(loc) {
  var protocol = typeof loc.protocol === 'string' ? loc.protocol.toLowerCase() : '';
  if (protocol !== 'http:' && protocol !== 'https:') return '';
  if (typeof loc.origin === 'string' && loc.origin.trim()) {
    return loc.origin.trim();
  }
  var host = typeof loc.host === 'string' && loc.host.trim() ? loc.host.trim() : typeof loc.hostname === 'string' ? loc.hostname.trim() : '';
  if (!host) return '';
  return "".concat(protocol, "//").concat(host);
}
/**
 * 读取 H5 页面 Web 信息。
 *
 * 非 H5、SSR 或无 `location` 时 `domain` 为空串。
 * 结果在进程内缓存（SPA 内 origin 通常不变）。
 */
function getWebInfo() {
  if (!isH5()) return EMPTY_WEB_INFO;
  if (cached !== null) return cached;
  cached = tryRun(function () {
    var win = getGlobalObject();
    var loc = win.location;
    if (!loc) return EMPTY_WEB_INFO;
    return {
      domain: readWebDomainFromLocation(loc)
    };
  }, EMPTY_WEB_INFO);
  return cached;
}
var registry = new Map();
/**
 * 本模块每个 api 最近一次装入 uni 的 fanout 引用。
 * 用于重装 / 解绑时按引用精准 `removeInterceptor(api, prevFanout)`，不波及第三方拦截器。
 */
var installedFanout = new Map();
/**
 * 注册一个拦截器。同一 api 重复注册会去重，并自动按当前注册集合重装到 uni。
 *
 * @returns 解绑函数。调用后从集合中移除本次的 handlers，并按剩余集合重新装配。
 */
function add(api, handlers) {
  var _a;
  var set = (_a = registry.get(api)) !== null && _a !== void 0 ? _a : new Set();
  set.add(handlers);
  registry.set(api, set);
  reinstall(api);
  return function () {
    var cur = registry.get(api);
    if (!cur) return;
    cur.delete(handlers);
    if (cur.size === 0) {
      registry.delete(api);
      var prev = installedFanout.get(api);
      installedFanout.delete(api);
      if (prev) {
        try {
          // 精准移除本模块的 fanout，保留第三方在同一 api 上的拦截器。
          getUni$2().removeInterceptor(api, prev);
        } catch (_a) {
          // 即使解绑失败也应保证下次重装时不带本次 handlers
        }
      }
    } else {
      reinstall(api);
    }
  };
}
/**
 * 把某个 api 的全部 handlers 合并成单个 fanout 拦截器。
 *
 * 闭包持有 `set` 引用（registry 内的同一 Set），故 fanout 会实时反映集合的增删。
 */
function buildFanout(set) {
  return {
    invoke: function invoke(args) {
      var blocked = false;
      var _iterator3 = _createForOfIteratorHelper(set),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var h = _step3.value;
          if (!h.invoke) continue;
          var r = h.invoke(args);
          if (r === false) blocked = true;
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      return blocked ? false : undefined;
    },
    success: function success(res) {
      var _a;
      var _iterator4 = _createForOfIteratorHelper(set),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var h = _step4.value;
          (_a = h.success) === null || _a === void 0 ? void 0 : _a.call(h, res);
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
    },
    fail: function fail(err) {
      var _a;
      var _iterator5 = _createForOfIteratorHelper(set),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var h = _step5.value;
          (_a = h.fail) === null || _a === void 0 ? void 0 : _a.call(h, err);
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
    },
    complete: function complete(res) {
      var _a;
      var _iterator6 = _createForOfIteratorHelper(set),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var h = _step6.value;
          (_a = h.complete) === null || _a === void 0 ? void 0 : _a.call(h, res);
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
    },
    returnValue: function returnValue(res) {
      var v = res;
      var _iterator7 = _createForOfIteratorHelper(set),
        _step7;
      try {
        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
          var h = _step7.value;
          if (!h.returnValue) continue;
          v = h.returnValue(v);
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      return v;
    }
  };
}
/**
 * 把 registry 中某个 api 的全部 handlers 合并成一个 fanout 拦截器，重新挂到 uni。
 *
 * 精准重装：先按引用移除本模块**上一次**装入的 fanout（若有），再装入新 fanout；
 * 全程不调用「不带第二参数」的 blanket remove，故业务方 / 其它插件在同一 api 上的
 * 拦截器不会被波及。
 */
function reinstall(api) {
  var set = registry.get(api);
  if (!set || set.size === 0) return;
  var fanout = buildFanout(set);
  try {
    var _uni = getUni$2();
    var prev = installedFanout.get(api);
    if (prev) {
      try {
        _uni.removeInterceptor(api, prev);
      } catch (_a) {
        /* ignore：旧 fanout 移除失败不阻断新 fanout 装入 */
      }
    }
    _uni.addInterceptor(api, fanout);
    installedFanout.set(api, fanout);
  } catch (_b) {
    // uni 不可用（例如 nvue 早期阶段）：保留 registry 与 installedFanout，等下次 reinstall 再试
  }
}
function getUni$2() {
  var raw = resolveUniRuntime();
  var u = raw != null && (0, _typeof2.default)(raw) === 'object' ? raw : undefined;
  if (!u) throw new Error('[uni统计 2.0] uni interceptor API is not available');
  return u;
}
/**
 * 仅供单测使用：清空 registry，让本模块「像刚加载」一样。
 */
function __reset() {
  registry.clear();
  installedFanout.clear();
}
var interceptor = {
  add: add,
  __reset: __reset
};

/**
 * 拦截 `uni.login` 调用，complete 时上报一条 `lt=21, e_n=login` 自定义事件。
 *
 * 与私有版差异：
 *   - 走 `infra/interceptor.add`，多次 register 不会覆盖回调（修复缺陷 #26）。
 *   - 通过 `reporter` 注入，便于单测断言。
 */
/**
 * 注册 login 拦截器。
 *
 * @returns 解绑函数。同一 reporter 多次 register 视为多次回调（fanout）；卸载时只摘当次。
 */
function registerLoginInterceptor(reporter) {
  return interceptor.add('login', {
    complete: function complete() {
      reporter.report({
        lt: LT.Event,
        custom: {
          e_n: 'login'
        }
      });
    }
  });
}

/**
 * 拦截 `uni.setNavigationBarTitle`，把用户设置的标题写入 `domain/title` 内存。
 *
 * **不**直接 reporter.report；title 是字段维度的状态，由 statData.builder 在拼装
 * 页面事件时一次性读出。这样保证 ttn 与 lt=11 / lt=3 事件强相关，避免私有版"标题在
 * 全局对象、上报时机散落"的问题。
 */
/**
 * 注册 setNavigationBarTitle 拦截器；不依赖 reporter。
 *
 * @returns 解绑函数。
 */
function registerNavigationBarInterceptor() {
  return interceptor.add('setNavigationBarTitle', {
    invoke: function invoke(args) {
      var a = args;
      if (a && 'title' in a) setPageTitle(a.title);
    }
  });
}

/**
 * 拦截 `uni.requestPayment`：
 *   - success → `lt=21, e_n=pay_success`
 *   - fail    → `lt=21, e_n=pay_fail`
 *
 * 与私有版差异：经由 `infra/interceptor.add` 去重；多 reporter 注册都会触发（fanout）。
 */
function registerPaymentInterceptor(reporter) {
  return interceptor.add('requestPayment', {
    success: function success() {
      reporter.report({
        lt: LT.Event,
        custom: {
          e_n: 'pay_success'
        }
      });
    },
    fail: function fail() {
      reporter.report({
        lt: LT.Event,
        custom: {
          e_n: 'pay_fail'
        }
      });
    }
  });
}

/**
 * 拦截 `uni.share` 调用，success / fail 都上报一条 `lt=21, e_n=share` 自定义事件。
 *
 * 与私有版差异（修复缺陷 #26）：
 *   - 私有版 `interceptShare(true)` 在 `onLoad` 内重复 wrap `onShareAppMessage`，
 *     连续打开同一页面会导致 share 事件被多次上报。
 *   - 公有版通过 `infra/interceptor` 单次 fanout 注册；onLoad 不再重复包装。
 */
function registerShareInterceptor(reporter) {
  var fire = function fire() {
    return reporter.report({
      lt: LT.Event,
      custom: {
        e_n: 'share'
      }
    });
  };
  return interceptor.add('share', {
    success: function success() {
      fire();
    },
    fail: function fail() {
      fire();
    }
  });
}

/**
 * 拦截器统一装配入口。
 *
 * 使用：
 *   ```ts
 *   import { installAllInterceptors } from './interceptors'
 *   const uninstall = installAllInterceptors(collector)  // collector 实现 InterceptorReporter
 *   // 卸载（hot reload / unit test）：
 *   uninstall()
 *   ```
 *
 * 重复 install 安全：每次 install 都会返回独立的 unbinder；多次 install 触发的 fanout
 * 由 `infra/interceptor` 统一去重 + 解绑。
 */
/**
 * 一次性装配全部拦截器。
 *
 * @returns 解绑函数（顺序解绑全部已注册的拦截器）。
 */
function installAllInterceptors(reporter) {
  var unbinders = [registerLoginInterceptor(reporter), registerShareInterceptor(reporter), registerPaymentInterceptor(reporter), registerNavigationBarInterceptor()];
  return function () {
    var _iterator8 = _createForOfIteratorHelper(unbinders),
      _step8;
    try {
      for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
        var u = _step8.value;
        try {
          u();
        } catch (_a) {
          // 单个解绑失败不影响其余
        }
      }
    } catch (err) {
      _iterator8.e(err);
    } finally {
      _iterator8.f();
    }
  };
}

/**
 * 老版本（私有版 1.0/2.0）→ 公有版数据迁移。
 *
 * 老版本通过 `utils/db.js` 把所有字段写到一个聚合 key：
 *   `$$STAT__DBDATA:<appid>` → `{ '__first__visit__time': T, '__last__visit__time': T, ... }`
 *
 * 公有版改为按字段拆 key（`UNI_STAT_DATA:<appid>:<key>`）。
 *
 * 本模块职责（只读老数据，不删）：
 *   1. **一次性**把已知字段从老聚合 key 拆解写入新命名空间。
 *   2. 保留老 key（不 remove），让私有版同库共存场景仍能正常运行。
 *   3. 通过新命名空间下的 `migration:done` 哨兵避免重复执行。
 *   4. 任何步骤异常 → 静默吞掉，不影响采集主链路。
 *
 * 不做的事：
 *   - 不在迁移中写"今天本次启动"的 fvts/lvts；那是 `domain/visit/firstVisit` 的职责。
 *   - 不抛错；调用方无需 try/catch。
 *
 * 调用时机：
 *   - 由 `runtime/install.ts` 在公有版启动早期调用一次（在 `loadVisitSnapshot` 之前），
 *     保证 firstVisit 读到的是已迁移的新前缀数据。
 */
/** 已迁移哨兵 key（写到新命名空间）。值固定为 1。 */
var KEY_DONE = 'migration:done';
/**
 * 老聚合 key 内字段 → 新拆分 key 的映射表。
 *
 * 仅迁移**对公有版有用**的字段；其它（如 `__page__residence__time`）保留老 key，
 * 由 Phase 5 的对应 domain 模块按需读取。
 */
var KEY_MAP = [['__first__visit__time', 'visit:fvts'], ['__last__visit__time', 'visit:lvts'], ['__total__visit__count', 'visit:tvc']];
/** 取 UNI_APP_ID（与 storage 内部保持一致的回退）。 */
function getAppId() {
  var id = "__UNI__69B0F58";
  if (typeof id === 'string' && id.length > 0) return id;
  return 'default';
}
/**
 * 从底层 uni 读取老聚合 key（不走 `infra/storage`，避免命名空间被改写）。
 *
 * 任何异常一律返回 `null`，由调用方决定 noop。
 */
function readLegacyAggregate() {
  var u = resolveUniRuntime();
  if (!u || typeof u.getStorageSync !== 'function') return null;
  var key = "".concat(LEGACY_NAMESPACE_ROOT, ":").concat(getAppId());
  var raw = tryRun(function () {
    return u.getStorageSync(key);
  }, null);
  if (raw && (0, _typeof2.default)(raw) === 'object') return raw;
  return null;
}
/** 哨兵：本进程内不重复 run。 */
var ran = false;
/**
 * 执行迁移；幂等：
 *   - 进程内已 run → 直接 return false。
 *   - 新命名空间已有 `migration:done` → 直接 return false。
 *   - 老聚合 key 不存在 / 为空 → 写 `migration:done`，return false。
 *   - 真正发生迁移 → return true。
 */
function migrateLegacyData() {
  if (ran) return false;
  ran = true;
  var doneR = storage.safeRead(KEY_DONE);
  if (doneR.ok && doneR.value) return false;
  var legacy = readLegacyAggregate();
  if (!legacy) {
    storage.set(KEY_DONE, 1);
    return false;
  }
  var migrated = 0;
  for (var i = 0; i < KEY_MAP.length; i++) {
    var _KEY_MAP$i = (0, _slicedToArray2.default)(KEY_MAP[i], 2),
      oldKey = _KEY_MAP$i[0],
      newKey = _KEY_MAP$i[1];
    if (!(oldKey in legacy)) continue;
    var value = legacy[oldKey];
    // 已经存在新值就不覆盖（避免覆盖公有版自身已写入的更新值）
    var existing = storage.safeRead(newKey);
    if (existing.ok && existing.value !== undefined) continue;
    storage.set(newKey, value);
    migrated++;
  }
  storage.set(KEY_DONE, 1);
  if (migrated > 0) {
    logger.info('[uni统计 2.0] migrated legacy keys', migrated);
  }
  return migrated > 0;
}

/**
 * 通道选择器：根据**统计版本**与**运行环境**返回最合适的 Channel。
 *
 * 选择规则（公有版默认 image）：
 *   - `version === 'image'`（默认）：优先 image；image 不可用时按 fallback 决策走 http；
 *     image 通道未注入 → 静默走 http（公有版默认场景）。
 *   - `version === '2'`：优先 cloud；cloud 不可用时按 fallback 决策走 http（私有版兼容）。
 *   - `version === '1'`：始终 http。
 *
 * 注意：
 *   - 公有版**不会**主动构造 cloud channel（StatApp 仅在 version='2' 才创建），
 *     因此默认运行路径不会再触发"cloud channel unavailable"警告。
 *   - 选择是**幂等无副作用**的：调用方每次发送前调用 `selectChannel()` 即可，
 *     channel 自身不缓存可用性。
 */
/**
 * 根据策略挑选当前应使用的 channel。
 *
 * @returns 选中的 channel；若没有可用通道返回 `undefined`。
 */
function _selectChannel(opts) {
  var _a;
  var version = (_a = opts.version) !== null && _a !== void 0 ? _a : 'image';
  var fallback = opts.fallbackToHttp !== false;
  if (version === '1') {
    if (opts.http && opts.http.available()) return opts.http;
    return undefined;
  }
  if (version === '2') {
    if (opts.cloud && opts.cloud.available()) return opts.cloud;
    if (!fallback) {
      logger.warn('[uni统计 2.0] 云函数上报不可用且已关闭 HTTP 兜底，本批已丢弃');
      return undefined;
    }
    if (opts.http && opts.http.available()) {
      logger.warn('[uni统计 2.0] 云函数上报不可用，已降级为 HTTP 上报');
      return opts.http;
    }
    logger.warn('[uni统计 2.0] 无可用上报线路');
    return undefined;
  }
  // image（默认）：image > http
  if (opts.image && opts.image.available()) return opts.image;
  if (!fallback) {
    if (opts.image) {
      // 仅在 image 已构造但失效时给出警告，便于排查；未构造视为正常的"未启用"
      logger.warn('[uni统计 2.0] 统计上报线路不可用且已关闭 HTTP 兜底，本批已丢弃');
    }
    return undefined;
  }
  if (opts.http && opts.http.available()) {
    if (opts.image) {
      // 同上，仅在 image 已构造但失效时打印降级日志
      logger.warn('[uni统计 2.0] 统计上报线路不可用，已降级为 HTTP 上报');
    }
    return opts.http;
  }
  logger.warn('[uni统计 2.0] 无可用上报线路');
  return undefined;
}

/**
 * 网络类型适配。
 *
 * 公有版要求（`03-公有版架构设计.md` §5.9）：
 *   - 返回 `Promise<NetResult>`，失败一律给默认值，**绝不**中断上报链路（修复缺陷 #10）。
 *   - 提供 `onChange` 订阅，便于会话上下文里"网络切换 → 触发一次 sessionDirty"。
 *
 * 字段映射：上行字段 `net`，与私有版字段保持一致；可选值：
 *   `wifi | 2g | 3g | 4g | 5g | ethernet | unknown | none`。
 */
var DEFAULT_RESULT = {
  net: 'unknown',
  raw: ''
};
/** 已知映射；命中外的统一归 unknown。 */
var NET_MAP = {
  wifi: 'wifi',
  '2g': '2g',
  '3g': '3g',
  '4g': '4g',
  '5g': '5g',
  ethernet: 'ethernet',
  none: 'none',
  unknown: 'unknown'
};
function getUni$1() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/**
 * 把 uni 原始 networkType 字符串归一化为 `NetType`。
 *
 * 抽出独立函数，便于上层直接复用（例如 `onChange` 回调里也要做归一）。
 */
function normalizeNet(raw) {
  var _a;
  if (typeof raw !== 'string' || raw.length === 0) return 'unknown';
  return (_a = NET_MAP[raw.toLowerCase()]) !== null && _a !== void 0 ? _a : 'unknown';
}
/**
 * 异步取当前网络类型。
 *
 * 一律 resolve（永不 reject）：
 *   - uni 缺失 / 调用抛错 / fail 回调 / 超时 → resolve(`{ net: 'unknown', raw: '' }`）。
 *   - 默认 1500ms 超时；防止 H5 端 navigator.connection 卡住采集链路。
 */
function getNet() {
  var timeoutMs = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1500;
  return new Promise(function (resolve) {
    var u = getUni$1();
    if (!u || typeof u.getNetworkType !== 'function') {
      resolve(DEFAULT_RESULT);
      return;
    }
    var settled = false;
    var finish = function finish(r) {
      if (settled) return;
      settled = true;
      resolve(r);
    };
    var timer = setTimeout(function () {
      return finish(DEFAULT_RESULT);
    }, timeoutMs);
    tryRun(function () {
      return u.getNetworkType({
        success: function success(res) {
          var _a;
          clearTimeout(timer);
          var raw = (_a = res === null || res === void 0 ? void 0 : res.networkType) !== null && _a !== void 0 ? _a : '';
          finish({
            net: normalizeNet(raw),
            raw: raw
          });
        },
        fail: function fail() {
          clearTimeout(timer);
          finish(DEFAULT_RESULT);
        }
      });
    }, undefined);
  });
}
/**
 * 订阅网络变化。返回 unsubscribe 函数，方便测试与运行时解绑。
 *
 * 注意：私有版直接调 `uni.onNetworkStatusChange` 但没有解绑，导致 nvue 多次 install 时
 * 会注册多个回调（缺陷 #16）。公有版返回 unsubscribe 强制调用方持有；
 * `runtime/install.ts` 会保证 install 多次时复用单实例。
 */
function onChange(cb) {
  var u = getUni$1();
  if (!u || typeof u.onNetworkStatusChange !== 'function') {
    return function () {
      /* noop */
    };
  }
  var wrapped = function wrapped(res) {
    var _a;
    var raw = (_a = res === null || res === void 0 ? void 0 : res.networkType) !== null && _a !== void 0 ? _a : '';
    var net = (res === null || res === void 0 ? void 0 : res.isConnected) === false ? 'none' : normalizeNet(raw);
    tryRun(function () {
      return cb({
        net: net,
        raw: raw
      });
    }, undefined);
  };
  // 注册本身也兜底：个别端 onNetworkStatusChange 同步抛错不应冒泡到调用方（与解绑对称）。
  tryRun(function () {
    return u.onNetworkStatusChange(wrapped);
  }, undefined);
  return function () {
    if (typeof u.offNetworkStatusChange === 'function') {
      tryRun(function () {
        return u.offNetworkStatusChange(wrapped);
      }, undefined);
    }
  };
}

/**
 * 公有版网络门闸（仅 `src/public` 使用，不与私有版 core 共用）。
 *
 * 能力：
 *   1. `isNetworkOffline()`：基于 `uni.getNetworkType` 判断当前是否无网；
 *   2. `onNetworkOnline(cb)`：基于 `uni.onNetworkStatusChange`，在恢复有网时回调。
 *
 * 判定：`net === 'none'` 为无网；`unknown` **不**当无网（避免误挂起）。
 */
/**
 * 根据 NetResult 判断是否无网。
 */
function isOfflineNetResult(r) {
  return r.net === 'none';
}
/**
 * 先检查当前网络是否不可用。
 */
function isNetworkOffline() {
  return __awaiter(this, void 0, void 0, /*#__PURE__*/_regenerator.default.mark(function _callee8() {
    var r;
    return _regenerator.default.wrap(function _callee8$(_context8) {
      while (1) {
        switch (_context8.prev = _context8.next) {
          case 0:
            _context8.next = 2;
            return getNet();
          case 2:
            r = _context8.sent;
            return _context8.abrupt("return", isOfflineNetResult(r));
          case 4:
          case "end":
            return _context8.stop();
        }
      }
    }, _callee8);
  }));
}
/**
 * 监听网络恢复为可用。返回 unsubscribe。
 *
 * @param cb 变为有网时触发（wifi/4g/...）；无网变化不触发。
 */
function onNetworkOnline(cb) {
  return onChange(function (r) {
    if (isOfflineNetResult(r)) return;
    cb();
  });
}

/**
 * 事件入队 + 批量 flush，修复私有版缺陷 #3。
 *
 * 私有版 `report.js#request` 的入队逻辑：
 *   ```
 *   uniStatData = dbGet(KEY) || {}
 *   uniStatData[lt].push(data)
 *   dbSet(KEY, uniStatData)         // <-- 写
 *   ...
 *   const stat_data = handle_data(uniStatData)
 *   dbRemove(KEY)                   // <-- 删，但不是原子的
 *   sendRequest(...)
 *   ```
 *
 * 缺陷 #3：在 `dbSet` 与 `dbRemove` 之间，若有并发的 `request()` 调用执行
 * `dbGet → push → dbSet`，最后的 `dbRemove` 会**误删**这一批新数据。
 *
 * 公有版修复策略：
 *   - 入队全部走"内存桶 + 持久化镜像"双写；持久化只为冷启续传准备。
 *   - flush() 走一次"原子 swap"：把当前桶交换给空对象，立刻清持久化镜像；
 *     在 swap 之后插入的新事件落到新桶，绝不被 flush 误删。
 *   - flush() 仅返回快照，**不直接发送**：发送由 collector 负责，便于解耦
 *     单测与运行时（collector 不需要 mock 通道）。
 *
 * 数据形态：
 *   - bucket: `Record<lt, StatData[]>`，与私有版 `uniStatData` 兼容。
 *   - 持久化 key：`UNI_STAT_DATA:<appid>:queue`。
 */
var STORAGE_KEY$1 = 'queue';
var DEFAULT_SINGLE_EVENT_MAX_BYTES = SINGLE_EVENT_MAX_BYTES;
var state = {
  bucket: {},
  lastFlushAt: 0
};
var intervalSec = REPORT_INTERVAL_SEC;
var singleEventMaxBytes = DEFAULT_SINGLE_EVENT_MAX_BYTES;
var maxEvents = QUEUE_MAX_EVENTS;
var restored = false;
/** 容量超限 warn 节流：持续离线积压时仅首次告警，回落到上限内后复位。 */
var capacityWarned = false;
/**
 * 配置上报间隔；运行时可在 runtime/StatApp 初始化时注入。
 */
function configure(opts) {
  if (typeof opts.intervalSec === 'number' && opts.intervalSec >= 0) {
    intervalSec = Math.floor(opts.intervalSec);
  }
  if (typeof opts.singleEventMaxBytes === 'number' && opts.singleEventMaxBytes > 0) {
    singleEventMaxBytes = Math.floor(opts.singleEventMaxBytes);
  }
  if (typeof opts.maxEvents === 'number' && opts.maxEvents > 0) {
    maxEvents = Math.floor(opts.maxEvents);
  }
}
/**
 * 强制把内存桶事件总数压到 `maxEvents` 以内（FIFO 丢弃最旧）。
 *
 * 丢弃策略：每轮从**当前事件数最多的桶**头部移除一条（最旧），直到总数达标。
 * 这样长期离线时疯涨的 lt=21/lt=31 会先被裁剪，体量通常很小的 lt=1（会话锚点）/
 * lt=3（后台闭合）更可能被保留。仅在超限时打一次 warn，避免刷屏。
 */
function enforceCapacity() {
  var total = size();
  if (total <= maxEvents) {
    // 回落到上限内 → 复位告警节流，下次再超限时可再次提示。
    capacityWarned = false;
    return;
  }
  var dropped = total - maxEvents;
  while (total > maxEvents) {
    var largestLt = '';
    var largestLen = 0;
    for (var _i11 = 0, _Object$keys9 = Object.keys(state.bucket); _i11 < _Object$keys9.length; _i11++) {
      var lt = _Object$keys9[_i11];
      var len = state.bucket[lt].length;
      if (len > largestLen) {
        largestLen = len;
        largestLt = lt;
      }
    }
    if (!largestLt || largestLen === 0) break;
    state.bucket[largestLt].shift();
    if (state.bucket[largestLt].length === 0) delete state.bucket[largestLt];
    total--;
  }
  // 节流：持续离线积压时每次 enqueue 都会触发裁剪，但仅首次告警，避免刷屏。
  if (!capacityWarned) {
    capacityWarned = true;
    logger.warn('[uni统计 2.0] 上报队列超过容量上限，已丢弃最旧事件', 'dropped=' + dropped, 'limit=' + maxEvents);
  }
}
/**
 * 持久化当前内存桶。失败仅打日志，不影响主流程。
 */
function persistBucket() {
  if (Object.keys(state.bucket).length === 0) {
    storage.remove(STORAGE_KEY$1);
    return;
  }
  try {
    storage.set(STORAGE_KEY$1, state.bucket);
  } catch (e) {
    logger.warn('[uni统计 2.0] queue persist failed', e);
  }
}
/**
 * 冷启时尝试从 storage 恢复上一次进程未上报的桶；只在第一次入队前执行一次。
 *
 * 若 storage 中存在合法的桶数据，与当前内存桶**合并**而不是覆盖（合并语义防止极端
 * 边界场景下丢失冷启已入队的事件）。
 */
function restoreOnce() {
  if (restored) return;
  restored = true;
  var raw = storage.safeRead(STORAGE_KEY$1);
  if (!raw.ok || !raw.value || (0, _typeof2.default)(raw.value) !== 'object') return;
  var persisted = raw.value;
  for (var _i12 = 0, _Object$keys10 = Object.keys(persisted); _i12 < _Object$keys10.length; _i12++) {
    var _state$bucket$lt;
    var lt = _Object$keys10[_i12];
    var arr = persisted[lt];
    if (!Array.isArray(arr) || arr.length === 0) continue;
    if (!state.bucket[lt]) state.bucket[lt] = [];
    (_state$bucket$lt = state.bucket[lt]).push.apply(_state$bucket$lt, (0, _toConsumableArray2.default)(arr));
  }
}
/**
 * 把一条事件入队到对应 lt 的桶。
 *
 * 不抛错；data.lt 必填，缺失/类型异常时打日志丢弃。
 *
 * 单条体积保护：序列化后超过 `singleEventMaxBytes`（默认 2KB）的事件直接丢弃 ——
 * 进了桶最终一定打不出去（无论怎么切片都会顶满 GET URL），还会污染 retry 队列。
 * 典型源头：业务方在 `key/value` 里塞了 base64 图片 / 大段 JSON / 长 stack 等。
 */
function enqueue(data) {
  var _a;
  if (!data || (0, _typeof2.default)(data) !== 'object') return;
  var lt = String((_a = data.lt) !== null && _a !== void 0 ? _a : '');
  if (!lt) {
    logger.warn('[uni统计 2.0] enqueue dropped: missing lt', data);
    return;
  }
  var serialized = '';
  try {
    serialized = JSON.stringify(data);
  } catch (e) {
    logger.warn('[uni统计 2.0] enqueue dropped: stringify failed', e);
    return;
  }
  if (serialized.length > singleEventMaxBytes) {
    logger.warn('[uni统计 2.0] enqueue dropped: single event too large', 'lt=' + lt, 'bytes=' + serialized.length, 'limit=' + singleEventMaxBytes);
    return;
  }
  restoreOnce();
  if (!state.bucket[lt]) state.bucket[lt] = [];
  state.bucket[lt].push(data);
  enforceCapacity();
  persistBucket();
}
/**
 * 是否到达 flush 阈值。
 *
 * @param force 如为 true 直接返回 true（用于 onAppHide / 错误兜底等场景）。
 */
function shouldFlush() {
  var force = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  if (force) return true;
  if (intervalSec <= 0) return true;
  var elapsedSec = (nowMs() - state.lastFlushAt) / 1000;
  return elapsedSec >= intervalSec;
}
/**
 * 原子取出当前桶并清空（修复缺陷 #3）。
 *
 * 调用时机：由 collector 决定（间隔触发 / app hide / 强制刷新）。
 *
 * @returns 取出的桶；若空桶返回 undefined（调用方据此跳过本次发送）。
 */
function flush() {
  restoreOnce();
  var lts = Object.keys(state.bucket);
  if (lts.length === 0) return undefined;
  var snapshot = state.bucket;
  state.bucket = {};
  state.lastFlushAt = nowMs();
  storage.remove(STORAGE_KEY$1);
  return snapshot;
}
/**
 * 发送失败回滚：把 flush 取出的快照重新合并回当前桶，等待下一次 flush。
 *
 * 注意：合并时插入到桶的"前面"，保留 FIFO 语义。
 */
function rollback(snapshot) {
  if (!snapshot) return;
  for (var _i13 = 0, _Object$keys11 = Object.keys(snapshot); _i13 < _Object$keys11.length; _i13++) {
    var lt = _Object$keys11[_i13];
    var arr = snapshot[lt];
    if (!Array.isArray(arr) || arr.length === 0) continue;
    if (!state.bucket[lt]) state.bucket[lt] = [];
    state.bucket[lt] = arr.concat(state.bucket[lt]);
  }
  enforceCapacity();
  persistBucket();
}
/**
 * 当前桶内事件总数（按 lt 加总）。
 */
function size() {
  var n = 0;
  for (var _i14 = 0, _Object$keys12 = Object.keys(state.bucket); _i14 < _Object$keys12.length; _i14++) {
    var lt = _Object$keys12[_i14];
    n += state.bucket[lt].length;
  }
  return n;
}

/**
 * 失败重试落盘队列。
 *
 * 设计动机：
 *   - 私有版仅在 1.0 通道内做了 3 次内存级重试；进程被杀（应用退出 / kill）后所有
 *     未上报数据**直接丢失**，且 2.0 通道根本没有重试。
 *   - 公有版引入"内存重试 + 失败落盘 + 下次冷启重放"双层兜底：
 *       通道层：`channel.send` 内部已用 `withRetry` 做协议层重试。
 *       本模块：协议层最终失败后调用 `persist(payload)` 写入 storage；
 *               冷启时调 `loadAll()` 取出，逐条尝试重放，成功后 `ack(_id)` 删除。
 *
 * 数据结构：
 *   `UNI_STAT_DATA:<appid>:retry:queue`：`Array<RetryItem>`，最多 `maxItems` 条；
 *   超容时按 FIFO 丢弃最旧条目。每条带创建时间戳，超过 `maxAgeMs` 的过期清理。
 *
 * 与 retry 队列只存"已序列化的 ReportPayload"——不再依赖 collector / domain，
 * 由调用方负责重组业务字段（如重试时不需要再次重算 visit/session）。
 */
var STORAGE_KEY = 'retry:queue';
var DEFAULT_MAX_ITEMS = 50;
var DEFAULT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
var DEFAULT_MAX_ATTEMPTS = RETRY_MAX_ATTEMPTS;
var config = {
  maxItems: DEFAULT_MAX_ITEMS,
  maxAgeMs: DEFAULT_MAX_AGE_MS,
  maxAttempts: DEFAULT_MAX_ATTEMPTS
};
/**
 * 读取队列。出现异常或非数组时返回空数组（不影响主流程）。
 */
function readQueue() {
  var raw = storage.safeRead(STORAGE_KEY);
  if (!raw.ok || !Array.isArray(raw.value)) return [];
  return raw.value.filter(function (it) {
    return it && typeof it.id === 'string' && it.payload && (0, _typeof2.default)(it.payload) === 'object';
  });
}
/**
 * 写回队列。空数组时直接 remove，避免存储垃圾。
 */
function writeQueue(items) {
  if (items.length === 0) {
    storage.remove(STORAGE_KEY);
    return;
  }
  storage.set(STORAGE_KEY, items);
}
/**
 * 生成 retry item id。优先复用 payload._id（来自 queue 出栈时分配的批次 id）。
 */
function genId(payload) {
  if (payload._id) return payload._id;
  return 'r-' + nowMs().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
}
/**
 * 持久化一条失败 payload。
 *
 * @param payload 协议层最终失败的 payload。
 * @returns 实际写入的 retry id；若被丢弃返回 undefined。
 */
function persist(payload) {
  if (!payload) return undefined;
  var id = genId(payload);
  var items = readQueue();
  if (items.some(function (it) {
    return it.id === id;
  })) {
    return id;
  }
  var item = {
    id: id,
    payload: Object.assign({}, payload, {
      _id: id
    }),
    createdAt: nowMs(),
    attempts: 0
  };
  items.push(item);
  while (items.length > config.maxItems) {
    var dropped = items.shift();
    logger.warn('[uni统计 2.0] retry queue overflow, drop oldest', dropped === null || dropped === void 0 ? void 0 : dropped.id);
  }
  writeQueue(items);
  return id;
}
/**
 * 取出全部待重试条目（同时清理过期项），按入队顺序返回。
 *
 * 调用方应自行决定是否串行重放；本模块**不**自动触发任何网络。
 */
function loadAll() {
  var items = readQueue();
  if (items.length === 0) return [];
  var cutoff = nowMs() - config.maxAgeMs;
  var alive = [];
  var _iterator9 = _createForOfIteratorHelper(items),
    _step9;
  try {
    for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
      var it = _step9.value;
      if (it.createdAt < cutoff) {
        logger.warn('[uni统计 2.0] retry item expired, drop', it.id);
        continue;
      }
      alive.push(it);
    }
  } catch (err) {
    _iterator9.e(err);
  } finally {
    _iterator9.f();
  }
  if (alive.length !== items.length) writeQueue(alive);
  return alive.map(function (it) {
    return it.payload;
  });
}
/**
 * 重放成功后删除指定 id；id 不存在视为 no-op。
 */
function ack(id) {
  if (!id) return;
  var items = readQueue();
  var next = items.filter(function (it) {
    return it.id !== id;
  });
  if (next.length === items.length) return;
  writeQueue(next);
}
/**
 * 标记一次重放失败：累加 `attempts`，超过 `config.maxAttempts` 自动死信清理。
 *
 * 死信清理动机：`recoverRetry` 串行重放，永久错误（脏 payload / 历史协议数据）若不
 * 主动丢弃，会反复占据队列前部，把后续健康 payload 也拖到失败 —— 这是 image url too
 * long 看似"重试无穷大"的次因。本兜底与"过期清理（maxAgeMs）+ 容量裁剪（maxItems）"
 * 形成三道防线。
 */
function markAttempt(id) {
  if (!id) return;
  var items = readQueue();
  var nextItems = null;
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (it.id !== id) continue;
    it.attempts++;
    if (it.attempts >= config.maxAttempts) {
      logger.warn('[uni统计 2.0] retry item exceeded maxAttempts, drop as dead letter', id, 'attempts=' + it.attempts);
      nextItems = items.slice(0, i).concat(items.slice(i + 1));
    } else {
      nextItems = items;
    }
    break;
  }
  if (nextItems) writeQueue(nextItems);
}

/**
 * 公有版统计运行时门面（单例）。
 *
 * 职责：
 *   1. `install(config?, overrides?)`：一次性装配 collector / channel / 拦截器；
 *      启动时 `migrateLegacyData` → `loadVisitSnapshot` → `recoverRetry`。
 *      重复 install 幂等。
 *   2. `report(type, value)`：业务侧 `uni.report(type, value)` 的承接入口。
 *   3. `reportError(e)`：错误兜底事件（lt=31）。
 *   4. `getCollector()` / `getDeps()`：测试与 lifecycleHooks 复用。
 *
 * 设计原则：
 *   - 所有 adapter 调用都包了 `tryRun`，单端缺失 API 不影响 install。
 *   - 所有依赖通过 `defaults + overrides` 构造；测试可注入替换。
 *   - install 不抛错；任何子步骤失败都吞掉并 logger.warn。
 *   - 单例：`StatApp.getInstance()` 全局唯一；`__resetStatApp()` 仅供测试。
 */
var instance = null;
var StatApp = /*#__PURE__*/function () {
  function StatApp() {
    (0, _classCallCheck2.default)(this, StatApp);
    /** install 幂等哨兵。 */
    this.installed = false;
    /** 已生效的协议版本（'1' / '2' / 'image'）。 */
    this.statVersion = 'image';
  }
  (0, _createClass2.default)(StatApp, [{
    key: "install",
    value:
    /**
     * 一次性装配。重复调用直接返回。
     *
     * @param config 业务配置；缺省值兼容私有版默认行为。
     * @param overrides 测试钩子。
     */
    function install() {
      var _this2 = this;
      var config = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var overrides = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var _a, _b, _c, _d, _e;
      if (this.installed) return;
      var cfg = this.normalizeConfig(config);
      this.config = cfg;
      this.statVersion = cfg.version;
      tryRun(function () {
        return configure$1({
          backgroundTimeoutSec: cfg.backgroundTimeoutSec,
          pageInactiveTimeoutSec: cfg.pageInactiveTimeoutSec
        });
      }, undefined);
      tryRun(function () {
        return configure({
          intervalSec: cfg.reportIntervalSec
        });
      }, undefined);
      if (!overrides.skipMigration) {
        tryRun(function () {
          return migrateLegacyData();
        }, false);
      }
      tryRun(function () {
        return loadVisitSnapshot();
      }, undefined);
      this.httpChannel = (_b = (_a = overrides.channels) === null || _a === void 0 ? void 0 : _a.http) !== null && _b !== void 0 ? _b : createHttpChannel({
        ut: getPlatform(),
        maxRetries: HTTP_MAX_RETRIES
      });
      // cloud：仅在用户明确选择 channelVersion=2 或测试 override 时构造，
      // 公有版默认路径不会创建 cloud，避免触发"cloud channel unavailable"误降级警告。
      if (overrides.channels && 'cloud' in overrides.channels) {
        this.cloudChannel = (_c = overrides.channels.cloud) !== null && _c !== void 0 ? _c : undefined;
      } else if (this.statVersion === '2') {
        this.cloudChannel = createCloudChannel({
          maxRetries: CLOUD_MAX_RETRIES
        });
      } else {
        this.cloudChannel = undefined;
      }
      // image：公有版默认通道。host/projectId/topicId 来自 config.IMAGE_REPORT_DEFAULTS，
      // 由 SDK 维护者直接在源码中调整，**不暴露**到 manifest / runtime API；
      // 测试场景仍可通过 overrides.channels.image 注入伪通道做断言。
      if (overrides.channels && 'image' in overrides.channels) {
        this.imageChannel = (_d = overrides.channels.image) !== null && _d !== void 0 ? _d : undefined;
      } else if (this.statVersion === 'image') {
        this.imageChannel = createImageChannel({
          host: IMAGE_REPORT_DEFAULTS.host,
          projectId: IMAGE_REPORT_DEFAULTS.projectId,
          topicId: IMAGE_REPORT_DEFAULTS.topicId,
          maxRetries: IMAGE_MAX_RETRIES,
          ut: getPlatform(),
          rawPlatform: getRawPlatform()
        });
      } else {
        this.imageChannel = undefined;
      }
      this.collectorDeps = this.buildCollectorDeps(cfg, (_e = overrides.collectorDepsPatch) !== null && _e !== void 0 ? _e : {});
      this.collector = createCollector(this.collectorDeps);
      if (!overrides.skipInterceptors) {
        var c = this.collector;
        this.uninstallInterceptors = tryRun(function () {
          return installAllInterceptors({
            report: function report(i) {
              return c.report(i);
            }
          });
        }, undefined);
      }
      if (!overrides.skipRecoverRetry) {
        void this.collector.recoverRetry().catch(function (e) {
          return logger.warn('[uni统计 2.0] recoverRetry failed', e);
        });
      }
      // 公有版：监听网络恢复，立即续传 + 强制 flush（与私有版 core 实现分离）
      this.uninstallNetworkWatch = tryRun(function () {
        return onNetworkOnline(function () {
          var c = _this2.collector;
          if (!c) return;
          void c.recoverRetry().catch(function (e) {
            return logger.warn('[uni统计 2.0] recoverRetry on online failed', e);
          });
          void c.flush(true).catch(function (e) {
            return logger.warn('[uni统计 2.0] flush on online failed', e);
          });
        });
      }, undefined);
      // 仅在 collector 与拦截器等就绪后再标记，避免中途抛错导致「已 install 却无 collector」。
      this.installed = true;
    }
    /**
     * 业务侧 `uni.report(type, value)` 入口。
     *
     * 兼容私有版语义：
     *   - `type === 'title'` → 写 reportTitle，不发事件；下次 lt=11 / lt=3 携带 `ttc`。
     *   - 其他 type → 自定义事件 lt=21，custom `{ e_n: type, e_v: value }`。
     */
  }, {
    key: "report",
    value: function report(type, value) {
      if (!this.installed || !this.collector) return;
      if (type === 'title') {
        setReportTitle(value);
        return;
      }
      var ev = (0, _typeof2.default)(value) === 'object' && value !== null ? tryRun(function () {
        return JSON.stringify(value);
      }, '') : value === undefined ? '' : String(value);
      this.collector.report({
        lt: LT.Event,
        custom: {
          e_n: type,
          e_v: ev
        }
      });
    }
    /** 上报 onError 捕获的错误。 */
  }, {
    key: "reportError",
    value: function reportError(err) {
      var _a;
      if (!this.installed || !this.collector) return;
      var errMsg = err instanceof Error ? "".concat(err.name, ": ").concat(err.message, "\n").concat((_a = err.stack) !== null && _a !== void 0 ? _a : '') : typeof err === 'string' ? err : tryRun(function () {
        return JSON.stringify(err);
      }, '');
      this.collector.report({
        lt: LT.Error,
        errMsg: errMsg
      });
    }
    /** 取 collector，供 lifecycleHooks 调度生命周期事件。 */
  }, {
    key: "getCollector",
    value: function getCollector() {
      return this.collector;
    }
    /** 取 deps（测试用）。 */
  }, {
    key: "getDeps",
    value: function getDeps() {
      return this.collectorDeps;
    }
    /** 是否已 install。 */
  }, {
    key: "isInstalled",
    value: function isInstalled() {
      return this.installed;
    }
    /** 当前协议版本。 */
  }, {
    key: "getStatVersion",
    value: function getStatVersion() {
      return this.statVersion;
    }
    /** 当前生效配置（含默认值合并），测试用。 */
  }, {
    key: "getConfig",
    value: function getConfig() {
      return this.config;
    }
    /**
     * 卸载（测试 / hot reload）。
     *
     * 解绑全部拦截器、清空内部句柄。**不**清外部模块（queue/visit/session）状态，
     * 那些由各自的 `__reset*` 在测试 setup 中处理。
     */
  }, {
    key: "uninstall",
    value: function uninstall() {
      var _this3 = this;
      if (this.uninstallInterceptors) {
        tryRun(function () {
          return _this3.uninstallInterceptors();
        }, undefined);
      }
      this.uninstallInterceptors = undefined;
      if (this.uninstallNetworkWatch) {
        tryRun(function () {
          return _this3.uninstallNetworkWatch();
        }, undefined);
      }
      this.uninstallNetworkWatch = undefined;
      // 先释放 collector 内部定时器（取消延迟首 flush），再丢弃引用，避免幽灵 flush。
      if (this.collector) {
        tryRun(function () {
          return _this3.collector.destroy();
        }, undefined);
      }
      this.collector = undefined;
      this.collectorDeps = undefined;
      this.httpChannel = undefined;
      this.cloudChannel = undefined;
      this.imageChannel = undefined;
      this.config = undefined;
      this.installed = false;
    }
    /**
     * 解析上行渠道字段 `ch`。
     *
     * App 渠道包标识只能以原生运行时为准：`plus.runtime.channel`。
     * `manifest.uniStatistics.ch` 是静态配置，不能区分同一项目打出的多渠道包。
     * 非 App 端没有 `plus.runtime.channel` 语义，保留手动 install 传入 `ch` 的能力。
     */
  }, {
    key: "resolveChannel",
    value: function resolveChannel(explicit) {
      if (isApp()) {
        return getAppChannel();
      }
      if (typeof explicit === 'string' && explicit.length > 0) {
        return explicit;
      }
      return '';
    }
  }, {
    key: "resolveFirstFlushDeferMs",
    value: function resolveFirstFlushDeferMs() {
      if (getRawPlatform() === 'mp-weixin' && MP_WEIXIN_USE_PRELOAD_ASSETS_REPORT) {
        return MP_WEIXIN_PRELOAD_FIRST_FLUSH_DELAY_MS;
      }
      if (isApp() && !getAppChannel()) {
        return APP_CHANNEL_FIRST_FLUSH_DELAY_MS;
      }
      return 0;
    }
  }, {
    key: "normalizeConfig",
    value: function normalizeConfig(c) {
      var _a, _b, _c, _d;
      return {
        ak: (_a = c.ak) !== null && _a !== void 0 ? _a : getAppId$1(),
        v: c.v,
        ch: this.resolveChannel(c.ch),
        version: (_b = c.version) !== null && _b !== void 0 ? _b : 'image',
        backgroundTimeoutSec: (_c = c.backgroundTimeoutSec) !== null && _c !== void 0 ? _c : 300,
        pageInactiveTimeoutSec: (_d = c.pageInactiveTimeoutSec) !== null && _d !== void 0 ? _d : 1800,
        reportIntervalSec: typeof c.reportIntervalSec === 'number' ? c.reportIntervalSec : REPORT_INTERVAL_SEC,
        // collectItems 默认值与私有版严格对齐：push 默认关闭、页面日志默认开启
        enablePush: c.enablePush === true,
        enablePageLog: c.enablePageLog !== false
      };
    }
    /**
     * 构建 collector 依赖。所有 adapter 调用都包了 `tryRun`，避免单端缺失 API 导致
     * install 失败。
     */
  }, {
    key: "buildCollectorDeps",
    value: function buildCollectorDeps(cfg, patch) {
      var _this4 = this;
      var platformShort = getPlatform();
      var builder = createStatDataBuilder({
        config: {
          ak: cfg.ak,
          usv: STAT_VERSION_PUBLIC,
          v: cfg.v,
          get ch() {
            return isApp() ? getAppChannel() : cfg.ch;
          }
        },
        platform: {
          ut: platformShort
        },
        system: tryRun(function () {
          return getSystemInfo();
        }, {
          brand: '',
          md: '',
          sv: '',
          v: '',
          ut: 'unknown',
          appVersion: '',
          appWgtVersion: '',
          mpvHostVersion: '',
          on: '',
          sdkVersion: '',
          statusBarHeight: 0,
          osP: ''
        }),
        locale: tryRun(function () {
          return getLocaleAndScreen();
        }, {
          lang: '',
          ww: 0,
          wh: 0,
          sw: 0,
          sh: 0,
          pr: 1
        }),
        device: {
          // 惰性解析：每次 build 时再调 getUuid()，避免 install 过早（uni 运行时未就绪）冻结临时值。
          get uuid() {
            return tryRun(function () {
              return getUuid();
            }, '');
          }
        },
        net: {
          net: 'unknown',
          raw: ''
        },
        location: {
          lat: '',
          lng: '',
          ok: false
        },
        pkg: tryRun(function () {
          return getPackageInfo();
        }, {
          mpn: '',
          tdaid: '',
          pkn: '',
          an: ''
        }),
        web: tryRun(function () {
          return getWebInfo();
        }, {
          domain: ''
        })
      });
      var base = {
        builder: builder,
        queue: {
          enqueue: enqueue,
          flush: flush,
          rollback: rollback,
          shouldFlush: shouldFlush
        },
        serializer: {
          handleData: handleData
        },
        selectChannel: function selectChannel() {
          return _selectChannel({
            version: _this4.statVersion,
            http: _this4.httpChannel,
            cloud: _this4.cloudChannel,
            image: _this4.imageChannel
          });
        },
        retry: {
          persist: persist,
          loadAll: loadAll,
          ack: ack,
          markAttempt: markAttempt
        },
        visit: {
          commitVisitOnAck: commitVisitOnAck,
          rollbackPendingVisit: rollbackPendingVisit
        },
        session: {
          getSnapshot: getSnapshot,
          nextSeq: nextSeq,
          touch: touch
        },
        config: {
          usv: STAT_VERSION_PUBLIC
        },
        resolveUploadFields: function resolveUploadFields() {
          var ch = getAppChannel();
          return ch ? {
            ch: ch
          } : {};
        },
        nowMs: nowMs,
        nowSec: nowSec,
        firstFlushDeferMs: this.resolveFirstFlushDeferMs(),
        isNetworkOffline: isNetworkOffline
      };
      return Object.assign(base, patch);
    }
  }], [{
    key: "getInstance",
    value: function getInstance() {
      if (!instance) instance = new StatApp();
      return instance;
    }
  }]);
  return StatApp;
}();
/**
 * 便捷 API：获取或创建当前应用 collector，供拦截器 / lifecycleHooks 使用。
 *
 * 上层若希望直接拿 lt 入参，可先 `getStatApp().install(cfg)`，再
 * `getStatApp().getCollector()?.report({ lt, ... })`。
 */
function getStatApp() {
  return StatApp.getInstance();
}
/** 仅供测试：销毁全局单例与 install 状态（不会重置 queue/visit/session）。 */
function __resetStatApp() {
  if (instance) {
    instance.uninstall();
    instance = null;
  }
}

/**
 * 公有版统计运行时安装入口。
 *
 * 与私有版 `src/index.js#load_stat` 等价：
 *   - VUE3 走 `uni.onCreateVueApp(app => app.mixin(lifecycle))`。
 *   - VUE2 走 `Vue.mixin(lifecycle)`（require('vue')）。
 *   - 同时把 `uni.report = (type, value) => StatApp.report(type, value)` 暴露给业务。
 *
 * 与私有版差异：
 *   - 模块加载即调 `installPublicStat()`，但内部用 install 哨兵保证幂等；
 *     测试可调 `__resetStatApp()` 重置。
 *   - `is_debug / NODE_ENV === 'development'` 的开关由调用方在 build 阶段做（
 *     `plugin/index.ts` 已注入），运行时不再分支。
 *
 * 暴露：
 *   - `installPublicStat(config?, opts?)`：手动触发；幂等。
 *   - `getMixin()`：返回 vue mixin 对象，供宿主自行 `app.mixin(...)`。
 */
/**
 * 从 `process.env.UNI_STATISTICS_CONFIG`（plugin 注入的 manifest.uniStatistics 序列化串）
 * 读取业务配置，把已知行为字段映射为 StatApp.install 的 partial config。
 *
 * ## 字段命名严格对齐私有版
 *
 * uni-app 私有版（`src/utils/pageInfo.js`）历史已对外暴露的 manifest 字段：
 *
 *   | manifest 字段                          | 类型     | 默认值 | 私有版语义                       |
 *   | -------------------------------------- | -------- | ------ | -------------------------------- |
 *   | `enable`                               | Boolean  | false  | 总开关，由 plugin 处理           |
 *   | `version`                              | String   | "1"    | "1" / "2" / "3"（公有版新增）    |
 *   | `debug`                                | Boolean  | false  | logger.debug 开关                |
 *   | `reportInterval`                       | Number   | 10     | 上报间隔秒数；0 = 立即上报       |
 *   | `collectItems.uniPushClientID`         | Boolean  | false  | 是否采集 push ClientID（lt=101） |
 *   | `collectItems.uniStatPageLog`          | Boolean  | true   | 是否上报页面日志（lt=11）        |
 *
 * 公有版**新增**字段（私有版不支持）：
 *
 *   | manifest 字段             | 类型    | 默认值 | 说明                                                   |
 *   | ------------------------- | ------- | ------ | ------------------------------------------------------ |
 *   | `backgroundTimeout`       | Number  | 300    | 后台返回前台超过此秒数视为新会话（cst=2）              |
 *   | `pageInactiveTimeout`     | Number  | 1800   | 前台连续无操作超过此秒数视为新会话（cst=3）            |
 *   | `channelVersion`          | String  | image  | 内部调试：`image` / `1` / `2`，业务方一般不需要设置   |
 *
 * ## 别名兼容
 *
 * 公有版早期内部测试用了带 `Sec` 后缀的命名（`reportIntervalSec / backgroundTimeoutSec /
 * pageInactiveTimeoutSec`），未对外发布但已在示例中出现过；本函数同时接受这两套写法，
 * **优先取私有版命名**（无后缀），别名仅作向后兼容。
 *
 * ## 上行身份字段不从 manifest 读取
 *
 * `ak / v / ch` 均有更可信的数据源：`ak` 取构建期应用 AppID，`v` 取运行时版本，
 * App 端 `ch` 取 `plus.runtime.channel`。这些字段不应由
 * `manifest.uniStatistics` 静态覆盖，尤其多渠道包会因此被固定到默认渠道。
 *
 * ## 内部接入参数不可自定义
 *
 * image 通道的 `host / projectId / topicId` 是 SDK 内部接入参数，由维护者直接在
 * `public/config.ts#IMAGE_REPORT_DEFAULTS` 中维护，**不**通过 manifest 暴露给业务方。
 *
 * 任意 JSON 解析 / 字段类型异常都吞掉，回到默认值；此处**不能**抛错，否则会阻塞自动 install。
 *
 * ## 必须直接写 `process.env.UNI_STATISTICS_CONFIG`
 *
 * `uni:stat` 插件通过 Vite `define` 在**构建阶段**把字面量 `process.env.UNI_STATISTICS_CONFIG`
 * 替换为 JSON 字符串。若写成 `const env = process.env; env.UNI_STATISTICS_CONFIG`，
 * 打包器无法静态替换，小程序/H5 运行时读到的一直是 `undefined`，manifest 超时等字段全部丢失。
 *
 * ## 禁止 `typeof process !== 'undefined' ? process.env.XXX : …`
 *
 * 微信小程序等运行时**往往没有全局 `process`**。替换后源码等价于
 * `typeof process !== 'undefined' ? "{\"enable\":…}" : undefined`，条件为假时会**整段丢弃**
 * 已内联的 JSON 字符串，表现为 `UNI_STATISTICS_CONFIG_len=0`、会话阈值永远默认。
 * 因此必须**直接**书写 `process.env.UNI_STATISTICS_CONFIG`（无任何 `typeof process` 包裹）。
 */
/**
 * 解析构建期注入的 `UNI_STATISTICS_CONFIG`。
 * 正常为 JSON 字符串；少数打包配置会误注入为对象字面量，此处一并兼容。
 */
function parseInjectedUniStatistics() {
  var raw = {};
  if (raw == null) return undefined;
  if ((0, _typeof2.default)(raw) === 'object' && !Array.isArray(raw)) {
    return raw;
  }
  if (typeof raw !== 'string') return undefined;
  var trimmed = raw.trim();
  if (!trimmed || trimmed === 'undefined') return undefined;
  try {
    var obj = JSON.parse(trimmed);
    if (!obj || (0, _typeof2.default)(obj) !== 'object' || Array.isArray(obj)) return undefined;
    return obj;
  } catch (_e) {
    return undefined;
  }
}
function readManifestStatConfig() {
  try {
    var obj = parseInjectedUniStatistics();
    if (!obj) return undefined;
    var cfg = {};
    if (obj.channelVersion != null) {
      var v = String(obj.channelVersion);
      if (v === '1' || v === '2' || v === 'image') cfg.version = v;
    }
    // === 公有版扩展：backgroundTimeout / pageInactiveTimeout（私有版无此字段）===
    // 同时兼容早期内部用的带 Sec 后缀别名；优先无后缀（与官方风格一致）。
    var bg = pickPositiveNumber(obj.backgroundTimeout, obj.backgroundTimeoutSec);
    if (bg !== undefined) cfg.backgroundTimeoutSec = bg;
    var pi = pickPositiveNumber(obj.pageInactiveTimeout, obj.pageInactiveTimeoutSec);
    if (pi !== undefined) cfg.pageInactiveTimeoutSec = pi;
    // === 私有版同名字段：reportInterval（私有版默认 10）===
    // 兼容旧公有版别名 reportIntervalSec；允许 0（私有版语义"立即上报"）。
    var ri = pickNonNegativeNumber(obj.reportInterval, obj.reportIntervalSec);
    if (ri !== undefined) cfg.reportIntervalSec = ri;
    // === 私有版同名字段：collectItems.{uniPushClientID, uniStatPageLog} ===
    if (obj.collectItems && (0, _typeof2.default)(obj.collectItems) === 'object') {
      var items = obj.collectItems;
      if (typeof items.uniPushClientID === 'boolean') {
        cfg.enablePush = items.uniPushClientID;
      }
      if (typeof items.uniStatPageLog === 'boolean') {
        cfg.enablePageLog = items.uniStatPageLog;
      }
    }
    return Object.keys(cfg).length > 0 ? cfg : undefined;
  } catch (e) {
    logger.warn('[uni统计 2.0] readManifestStatConfig failed', e);
    return undefined;
  }
}
/**
 * 将 manifest / JSON 中的数值候选标准化为正数（> 0）。
 * 兼容部分工具或手工编辑 manifest 时写成**字符串数字**（如 `"60"`）的情况。
 */
function normalizePositiveNumber(value) {
  if (typeof value === 'number') {
    return value > 0 ? value : undefined;
  }
  if (typeof value === 'string') {
    var t = value.trim();
    if (t === '') return undefined;
    var _n4 = Number(t);
    if (Number.isFinite(_n4) && _n4 > 0) return _n4;
  }
  return undefined;
}
/**
 * 将候选标准化为非负数（>= 0），用于 `reportInterval`。
 */
function normalizeNonNegativeNumber(value) {
  if (typeof value === 'number') {
    return value >= 0 ? value : undefined;
  }
  if (typeof value === 'string') {
    var t = value.trim();
    if (t === '') return undefined;
    var _n5 = Number(t);
    if (Number.isFinite(_n5) && _n5 >= 0) return _n5;
  }
  return undefined;
}
/**
 * 在多个候选值中按顺序取**第一个有效的正数**（> 0），其余忽略。
 * 用于 manifest 字段的"主名 / 别名"二选一解析（如 `backgroundTimeout` / `backgroundTimeoutSec`）。
 *
 * 注意：私有版历史允许 `0` 表示"立即上报"，但仅 `reportInterval` 一项有此语义；
 * timeout 类字段 0 表示"立即超时"，不合理，本函数统一过滤为 undefined。
 */
function pickPositiveNumber() {
  for (var _len6 = arguments.length, candidates = new Array(_len6), _key7 = 0; _key7 < _len6; _key7++) {
    candidates[_key7] = arguments[_key7];
  }
  for (var _i15 = 0, _candidates = candidates; _i15 < _candidates.length; _i15++) {
    var c = _candidates[_i15];
    var _n6 = normalizePositiveNumber(c);
    if (_n6 !== undefined) return _n6;
  }
  return undefined;
}
/**
 * 同 `pickPositiveNumber`，但允许 `0`（用于 `reportInterval` 表达"立即上报"语义）。
 */
function pickNonNegativeNumber() {
  for (var _len7 = arguments.length, candidates = new Array(_len7), _key8 = 0; _key8 < _len7; _key8++) {
    candidates[_key8] = arguments[_key8];
  }
  for (var _i16 = 0, _candidates2 = candidates; _i16 < _candidates2.length; _i16++) {
    var c = _candidates2[_i16];
    var _n7 = normalizeNonNegativeNumber(c);
    if (_n7 !== undefined) return _n7;
  }
  return undefined;
}
function getUni() {
  var u = resolveUniRuntime();
  return u != null && (0, _typeof2.default)(u) === 'object' ? u : undefined;
}
/** Vue3 下晚就绪 API 重试次数（50ms 间隔，约 1s）。 */
var UNI_HOOK_RETRY_MAX = 20;
var UNI_HOOK_RETRY_MS = 50;
/** 已排队或已执行的 vue mixin 注入，避免重复。 */
var vueMixinMounted = false;
var vueMixinRetryTimer;
/** install 是否已经触发过（不论成功失败）。 */
var bootstrapped = false;
/** 已注册到全局的 unbind，便于 __reset。 */
var lastUnbind;
/** 晚就绪时重试 `uni.onAppShow` 的定时器。 */
var uniHookRetryTimer;
/**
 * 入口装配。重复调用时立即返回。
 *
 * 失败任意子步骤都吞掉日志，不抛回。
 */
function installPublicStat() {
  var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  if (bootstrapped) return;
  bootstrapped = true;
  // 优先级：opts.config（手动覆盖） > manifest.uniStatistics（plugin 注入） > 默认值。
  // 这样业务/灰度同学既能在 manifest 里改超时阈值（生产路径），
  // 也能用 installPublicStat({ config: {...} }) 在测试环境强行覆盖（接入调试）。
  // 注意：manifest 仅解析行为配置，不解析 ak/v/ch；App 渠道始终由 plus.runtime.channel 决定。
  var fromManifest = readManifestStatConfig();
  var finalConfig = Object.assign({}, fromManifest, opts.config);
  var app = getStatApp();
  tryRun(function () {
    return app.install(finalConfig, opts.overrides);
  }, undefined);
  // 启动摘要：与生命周期解耦，保证 StatApp.install 完成后立刻可打印（不依赖 uni 是否已挂载）。
  tryRun(function () {
    var _a, _b, _c;
    var cfgBoot = app.getConfig();
    var appName = "电瞳" || false;
    var injected = parseInjectedUniStatistics();
    var bootBase = {
      channel: (_a = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.version) !== null && _a !== void 0 ? _a : 'image',
      reportIntervalSec: (_b = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.reportIntervalSec) !== null && _b !== void 0 ? _b : 0,
      ak: (_c = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.ak) !== null && _c !== void 0 ? _c : '',
      appName: appName,
      debugFromManifest: false === 'true' || false === true
    };
    // 仅当 manifest 显式配置了超时项时才在 debug 启动摘要中展示（默认值 300/1800 不刷屏）。
    if (injected != null) {
      if (injected.backgroundTimeout != null || injected.backgroundTimeoutSec != null) {
        bootBase.backgroundTimeoutSec = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.backgroundTimeoutSec;
      }
      if (injected.pageInactiveTimeout != null || injected.pageInactiveTimeoutSec != null) {
        bootBase.pageInactiveTimeoutSec = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.pageInactiveTimeoutSec;
      }
    }
    logBoot(Object.assign({}, bootBase, {
      vueMode: 'Vue2'
    }));
  }, undefined);
  /**
   * 装配 vue mixin 与 uni 生命周期；与 logBoot 解耦，便于在 uni 晚就绪时延后执行。
   */
  var finishLifecycleInstall = function finishLifecycleInstall() {
    var _a, _b;
    // 把 collectItems 的开关透传给 lifecycleHooks：
    //   - uniPushClientID → enablePush（决定是否抓取 push CID 上报 lt=101）
    //   - uniStatPageLog  → enablePageLog（决定是否上报 lt=11 页面切换事件）
    // 调用方通过 opts.lifecycle 显式传入的值优先级最高，未指定时用 manifest 默认。
    var cfg = app.getConfig();
    var lifecycleOpts = Object.assign({}, {
      enablePush: (_a = cfg === null || cfg === void 0 ? void 0 : cfg.enablePush) !== null && _a !== void 0 ? _a : false,
      enablePageLog: (_b = cfg === null || cfg === void 0 ? void 0 : cfg.enablePageLog) !== null && _b !== void 0 ? _b : true
    }, opts.lifecycle);
    var _bindLifecycle = bindLifecycle(app, lifecycleOpts),
      mixin = _bindLifecycle.mixin,
      unbind = _bindLifecycle.unbind;
    lastUnbind = unbind;
    // 与私有版 load_stat 一致：同步注入 mixin，不等待 uni.onAppShow（Vue2 根本不注册该项）。
    if (!opts.skipVueMixin) {
      tryRun(function () {
        return mountVueMixin(mixin);
      }, undefined);
    }
    if (!opts.skipUniReport) {
      tryRun(function () {
        return mountUniReport(app);
      }, undefined);
    }
    // 私有版：仅 Vue3 且非 H5/nvue 注册 uni 应用前后台。
    if (shouldBindUniAppLifecycle() && !tryBindUniAppLifecycle(app, lifecycleOpts)) {
      scheduleUniAppHookRetry(function () {
        return tryBindUniAppLifecycle(app, lifecycleOpts);
      });
    }
  };
  finishLifecycleInstall();
}
/**
 * 仅 Vue3 小程序等重试 `uni.onAppShow` / `onAppHide`；Vue2 不调用。
 */
function scheduleUniAppHookRetry(tryBind) {
  if (uniHookRetryTimer) {
    clearTimeout(uniHookRetryTimer);
    uniHookRetryTimer = undefined;
  }
  var attempts = 0;
  var tick = function tick() {
    if (tryBind()) return;
    if (++attempts >= UNI_HOOK_RETRY_MAX) {
      logger.warn('[uni统计 2.0] Vue3 小程序：uni.onAppShow 暂不可用，应用前后台统计可能缺失');
      return;
    }
    uniHookRetryTimer = setTimeout(tick, UNI_HOOK_RETRY_MS);
  };
  uniHookRetryTimer = setTimeout(tick, UNI_HOOK_RETRY_MS);
}
/**
 * 把 mixin 装到 vue 实例上。
 *
 * 与私有版 `src/index.js#load_stat` 一致，必须用条件编译区分：
 *   - VUE3：`uni.onCreateVueApp` → `app.mixin`（与私有版相同，不引 `@dcloudio/uni-shared`）。
 *   - VUE2：`require('vue').mixin`（由应用打包器静态解析，勿用 `globalThis.require`）。
 *
 * `#ifdef` 保留到 dist，由宿主 `uni:pre` 在打包阶段剔除分支（同私有版 dist）。
 */

function mountVueMixin(mixin) {
  if (vueMixinMounted) return;
  if (mountVue2GlobalMixin(mixin)) {
    vueMixinMounted = true;
  }
}

/**
 * Vue2 全局 mixin（与私有版 `index.js` 中 `require('vue').mixin` 一致）。
 *
 * @returns 是否注入成功
 */
function mountVue2GlobalMixin(mixin) {
  var _a;
  // eslint-disable-next-line no-restricted-globals
  var Vue = __webpack_require__(/*! vue */ 61);
  var target = (_a = Vue.default) !== null && _a !== void 0 ? _a : Vue;
  if (target && typeof target.mixin === 'function') {
    tryRun(function () {
      return target.mixin(mixin);
    }, undefined);
    return true;
  }
  logger.warn('[uni统计 2.0] Vue2: vue.mixin 不可用，请检查是否已安装 vue 依赖');
  return false;
}
/**
 * 把 `uni.report` 桥到 StatApp.report。
 *
 * H5 发行摇树时 `resolveUniRuntime` 会跳过 `{}` 空桩，但业务仍可能通过
 * `window.uni.report` 调用；故在可用 runtime 缺失时回退 `getGlobalObject().uni`。
 */
function mountUniReport(app) {
  var _a;
  var g = getGlobalObject();
  var u = (_a = getUni()) !== null && _a !== void 0 ? _a : g.uni;
  if (!u || (0, _typeof2.default)(u) !== 'object') return;
  u.report = function (type, value) {
    app.report(type, value);
  };
}
/** 仅供测试：重置 install 哨兵；调用方应同时调 `__resetStatApp()`。 */
function __resetInstall() {
  if (uniHookRetryTimer) {
    clearTimeout(uniHookRetryTimer);
    uniHookRetryTimer = undefined;
  }
  if (vueMixinRetryTimer) {
    clearTimeout(vueMixinRetryTimer);
    vueMixinRetryTimer = undefined;
  }
  vueMixinMounted = false;
  if (lastUnbind) tryRun(function () {
    return lastUnbind();
  }, undefined);
  lastUnbind = undefined;
  bootstrapped = false;
}

/**
 * 公有版统计入口。
 *
 * 与私有版 `src/index.js#main()` 等价：模块加载即触发安装。宿主无需手动调用，
 * 只需 `import '@dcloudio/uni-stat-public'`（或对应 dist 路径）即可。
 *
 * 也对外导出 `installPublicStat / getStatApp` 以便调试或自定义场景手动重装。
 */
// 自动安装：与私有版行为一致，加载即触发。
installPublicStat();
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./../../../webpack/buildin/global.js */ 40)))

/***/ }),
/* 40 */
/*!***********************************!*\
  !*** (webpack)/buildin/global.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

var g;

// This works in non-strict mode
g = (function() {
	return this;
})();

try {
	// This works if eval is allowed (see CSP)
	g = g || new Function("return this")();
} catch (e) {
	// This works if the window reference is available
	if (typeof window === "object") g = window;
}

// g can still be undefined, but nothing to do about it...
// We return undefined, instead of nothing here, so it's
// easier to handle this case. if(!global) { ...}

module.exports = g;


/***/ }),
/* 41 */
/*!**************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/slicedToArray.js ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var arrayWithHoles = __webpack_require__(/*! ./arrayWithHoles.js */ 42);
var iterableToArrayLimit = __webpack_require__(/*! ./iterableToArrayLimit.js */ 43);
var unsupportedIterableToArray = __webpack_require__(/*! ./unsupportedIterableToArray.js */ 44);
var nonIterableRest = __webpack_require__(/*! ./nonIterableRest.js */ 46);
function _slicedToArray(arr, i) {
  return arrayWithHoles(arr) || iterableToArrayLimit(arr, i) || unsupportedIterableToArray(arr, i) || nonIterableRest();
}
module.exports = _slicedToArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 42 */
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/arrayWithHoles.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _arrayWithHoles(arr) {
  if (Array.isArray(arr)) return arr;
}
module.exports = _arrayWithHoles, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 43 */
/*!*********************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/iterableToArrayLimit.js ***!
  \*********************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = !0,
      o = !1;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        f = !1;
      } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0) {
        ;
      }
    } catch (r) {
      o = !0, n = r;
    } finally {
      try {
        if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
module.exports = _iterableToArrayLimit, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 44 */
/*!***************************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/unsupportedIterableToArray.js ***!
  \***************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var arrayLikeToArray = __webpack_require__(/*! ./arrayLikeToArray.js */ 45);
function _unsupportedIterableToArray(o, minLen) {
  if (!o) return;
  if (typeof o === "string") return arrayLikeToArray(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor) n = o.constructor.name;
  if (n === "Map" || n === "Set") return Array.from(o);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return arrayLikeToArray(o, minLen);
}
module.exports = _unsupportedIterableToArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 45 */
/*!*****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/arrayLikeToArray.js ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length) len = arr.length;
  for (var i = 0, arr2 = new Array(len); i < len; i++) {
    arr2[i] = arr[i];
  }
  return arr2;
}
module.exports = _arrayLikeToArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 46 */
/*!****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/nonIterableRest.js ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
module.exports = _nonIterableRest, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 47 */
/*!**********************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/assertThisInitialized.js ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return self;
}
module.exports = _assertThisInitialized, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 48 */
/*!*********************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/inherits.js ***!
  \*********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var setPrototypeOf = __webpack_require__(/*! ./setPrototypeOf.js */ 49);
function _inherits(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function");
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, {
    constructor: {
      value: subClass,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(subClass, "prototype", {
    writable: false
  });
  if (superClass) setPrototypeOf(subClass, superClass);
}
module.exports = _inherits, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 49 */
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/setPrototypeOf.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _setPrototypeOf(o, p) {
  module.exports = _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) {
    o.__proto__ = p;
    return o;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports;
  return _setPrototypeOf(o, p);
}
module.exports = _setPrototypeOf, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 50 */
/*!**************************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/possibleConstructorReturn.js ***!
  \**************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ./typeof.js */ 4)["default"];
var assertThisInitialized = __webpack_require__(/*! ./assertThisInitialized.js */ 47);
function _possibleConstructorReturn(self, call) {
  if (call && (_typeof(call) === "object" || typeof call === "function")) {
    return call;
  } else if (call !== void 0) {
    throw new TypeError("Derived constructors may only return object or undefined");
  }
  return assertThisInitialized(self);
}
module.exports = _possibleConstructorReturn, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 51 */
/*!***************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/getPrototypeOf.js ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _getPrototypeOf(o) {
  module.exports = _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) {
    return o.__proto__ || Object.getPrototypeOf(o);
  }, module.exports.__esModule = true, module.exports["default"] = module.exports;
  return _getPrototypeOf(o);
}
module.exports = _getPrototypeOf, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 52 */
/*!****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/wrapNativeSuper.js ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var getPrototypeOf = __webpack_require__(/*! ./getPrototypeOf.js */ 51);
var setPrototypeOf = __webpack_require__(/*! ./setPrototypeOf.js */ 49);
var isNativeFunction = __webpack_require__(/*! ./isNativeFunction.js */ 53);
var construct = __webpack_require__(/*! ./construct.js */ 54);
function _wrapNativeSuper(Class) {
  var _cache = typeof Map === "function" ? new Map() : undefined;
  module.exports = _wrapNativeSuper = function _wrapNativeSuper(Class) {
    if (Class === null || !isNativeFunction(Class)) return Class;
    if (typeof Class !== "function") {
      throw new TypeError("Super expression must either be null or a function");
    }
    if (typeof _cache !== "undefined") {
      if (_cache.has(Class)) return _cache.get(Class);
      _cache.set(Class, Wrapper);
    }
    function Wrapper() {
      return construct(Class, arguments, getPrototypeOf(this).constructor);
    }
    Wrapper.prototype = Object.create(Class.prototype, {
      constructor: {
        value: Wrapper,
        enumerable: false,
        writable: true,
        configurable: true
      }
    });
    return setPrototypeOf(Wrapper, Class);
  }, module.exports.__esModule = true, module.exports["default"] = module.exports;
  return _wrapNativeSuper(Class);
}
module.exports = _wrapNativeSuper, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 53 */
/*!*****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/isNativeFunction.js ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _isNativeFunction(fn) {
  try {
    return Function.toString.call(fn).indexOf("[native code]") !== -1;
  } catch (e) {
    return typeof fn === "function";
  }
}
module.exports = _isNativeFunction, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 54 */
/*!**********************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/construct.js ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var setPrototypeOf = __webpack_require__(/*! ./setPrototypeOf.js */ 49);
var isNativeReflectConstruct = __webpack_require__(/*! ./isNativeReflectConstruct.js */ 55);
function _construct(t, e, r) {
  if (isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
  var o = [null];
  o.push.apply(o, e);
  var p = new (t.bind.apply(t, o))();
  return r && setPrototypeOf(p, r.prototype), p;
}
module.exports = _construct, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 55 */
/*!*************************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/isNativeReflectConstruct.js ***!
  \*************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch (t) {}
  return (module.exports = _isNativeReflectConstruct = function _isNativeReflectConstruct() {
    return !!t;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports)();
}
module.exports = _isNativeReflectConstruct, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 56 */
/*!******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/toConsumableArray.js ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var arrayWithoutHoles = __webpack_require__(/*! ./arrayWithoutHoles.js */ 57);
var iterableToArray = __webpack_require__(/*! ./iterableToArray.js */ 58);
var unsupportedIterableToArray = __webpack_require__(/*! ./unsupportedIterableToArray.js */ 44);
var nonIterableSpread = __webpack_require__(/*! ./nonIterableSpread.js */ 59);
function _toConsumableArray(arr) {
  return arrayWithoutHoles(arr) || iterableToArray(arr) || unsupportedIterableToArray(arr) || nonIterableSpread();
}
module.exports = _toConsumableArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 57 */
/*!******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/arrayWithoutHoles.js ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var arrayLikeToArray = __webpack_require__(/*! ./arrayLikeToArray.js */ 45);
function _arrayWithoutHoles(arr) {
  if (Array.isArray(arr)) return arrayLikeToArray(arr);
}
module.exports = _arrayWithoutHoles, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 58 */
/*!****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/iterableToArray.js ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _iterableToArray(iter) {
  if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
module.exports = _iterableToArray, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 59 */
/*!******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/nonIterableSpread.js ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
module.exports = _nonIterableSpread, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 60 */
/*!*****************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages.json?{"type":"style"} ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = {
  "pages": [{
    "path": "pages/index/index",
    "style": {
      "navigationBarTitleText": "电瞳 | 王杰出品，必属精品",
      "navigationBarBackgroundColor": "#080b11",
      "navigationBarTextStyle": "white",
      "backgroundColor": "#080b11",
      "enablePullDownRefresh": false
    }
  }, {
    "path": "pages/records/list",
    "style": {
      "navigationBarTitleText": "记录",
      "navigationBarBackgroundColor": "#080b11",
      "navigationBarTextStyle": "white",
      "backgroundColor": "#080b11"
    }
  }, {
    "path": "pages/records/detail",
    "style": {
      "navigationBarTitleText": "记录详情",
      "navigationBarBackgroundColor": "#080b11",
      "navigationBarTextStyle": "white",
      "backgroundColor": "#080b11"
    }
  }, {
    "path": "pages/settings/settings",
    "style": {
      "navigationBarTitleText": "协议与说明",
      "navigationBarBackgroundColor": "#080b11",
      "navigationBarTextStyle": "white",
      "backgroundColor": "#080b11"
    }
  }],
  "globalStyle": {
    "navigationBarTextStyle": "white",
    "navigationBarTitleText": "电瞳",
    "navigationBarBackgroundColor": "#080b11",
    "backgroundColor": "#080b11"
  }
};
exports.default = _default;

/***/ }),
/* 61 */
/*!**********************!*\
  !*** external "Vue" ***!
  \**********************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = Vue;

/***/ }),
/* 62 */
/*!*********************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/App.vue ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=js& */ 63);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 23);\nvar render, staticRenderFns, recyclableRender, components\nvar renderjs\n\n\n\n\n/* normalize component */\n\nvar component = Object(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(\n  _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[\"default\"],\n  render,\n  staticRenderFns,\n  false,\n  null,\n  null,\n  null,\n  false,\n  components,\n  renderjs\n)\n\ncomponent.options.__file = \"App.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFDQTtBQUN1RDtBQUNMOzs7QUFHbEQ7QUFDME07QUFDMU0sZ0JBQWdCLDRNQUFVO0FBQzFCLEVBQUUseUVBQU07QUFDUjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNlLGdGIiwiZmlsZSI6IjYyLmpzIiwic291cmNlc0NvbnRlbnQiOlsidmFyIHJlbmRlciwgc3RhdGljUmVuZGVyRm5zLCByZWN5Y2xhYmxlUmVuZGVyLCBjb21wb25lbnRzXG52YXIgcmVuZGVyanNcbmltcG9ydCBzY3JpcHQgZnJvbSBcIi4vQXBwLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIlxuZXhwb3J0ICogZnJvbSBcIi4vQXBwLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIlxuXG5cbi8qIG5vcm1hbGl6ZSBjb21wb25lbnQgKi9cbmltcG9ydCBub3JtYWxpemVyIGZyb20gXCIhLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3Z1ZS1sb2FkZXIvbGliL3J1bnRpbWUvY29tcG9uZW50Tm9ybWFsaXplci5qc1wiXG52YXIgY29tcG9uZW50ID0gbm9ybWFsaXplcihcbiAgc2NyaXB0LFxuICByZW5kZXIsXG4gIHN0YXRpY1JlbmRlckZucyxcbiAgZmFsc2UsXG4gIG51bGwsXG4gIG51bGwsXG4gIG51bGwsXG4gIGZhbHNlLFxuICBjb21wb25lbnRzLFxuICByZW5kZXJqc1xuKVxuXG5jb21wb25lbnQub3B0aW9ucy5fX2ZpbGUgPSBcIkFwcC52dWVcIlxuZXhwb3J0IGRlZmF1bHQgY29tcG9uZW50LmV4cG9ydHMiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///62\n");

/***/ }),
/* 63 */
/*!**********************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/App.vue?vue&type=script&lang=js& ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./App.vue?vue&type=script&lang=js& */ 64);\n/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_7_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQTJyQixDQUFnQixxckJBQUcsRUFBQyIsImZpbGUiOiI2My5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb2QgZnJvbSBcIi0hLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzIS4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyL2luZGV4LmpzPz9yZWYtLTctMSEuLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvd2VicGFjay11bmktYXBwLWxvYWRlci91c2luZy1jb21wb25lbnRzLmpzIS4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9pbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vQXBwLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIjsgZXhwb3J0IGRlZmF1bHQgbW9kOyBleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi8uLi9BYTEx6Zi/5p6tL+WFjeWuieijhei9r+S7ti9IQnVpbGRlclguNS4zNC4yMDI2MTAyOTA5L0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanMhLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3dlYnBhY2stcHJlcHJvY2Vzcy1sb2FkZXIvaW5kZXguanM/P3JlZi0tNy0xIS4uLy4uLy4uLy4uL0FhMTHpmL/mnq0v5YWN5a6J6KOF6L2v5Lu2L0hCdWlsZGVyWC41LjM0LjIwMjYxMDI5MDkvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXVuaS1hcHAtbG9hZGVyL3VzaW5nLWNvbXBvbmVudHMuanMhLi4vLi4vLi4vLi4vQWExMemYv+aerS/lhY3lronoo4Xova/ku7YvSEJ1aWxkZXJYLjUuMzQuMjAyNjEwMjkwOS9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3Z1ZS1sb2FkZXIvbGliL2luZGV4LmpzPz92dWUtbG9hZGVyLW9wdGlvbnMhLi9BcHAudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJlwiIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///63\n");

/***/ }),
/* 64 */
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--7-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/Github/杂七杂八/控控乐/WattEye手机版/App.vue?vue&type=script&lang=js& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _default = {\n  onLaunch: function onLaunch() {\n    // 应用启动\n  },\n  onShow: function onShow() {\n    // 回到前台\n  },\n  onHide: function onHide() {\n    // 退到后台：通知首页把当前数据落一份，防止被系统杀掉丢数据\n    uni.$emit('app-hide');\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vQXBwLnZ1ZSJdLCJuYW1lcyI6WyJvbkxhdW5jaCIsIm9uU2hvdyIsIm9uSGlkZSIsInVuaSIsIiRlbWl0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7ZUFDZTtFQUNkQSxRQUFRLHNCQUFHO0lBQ1Y7RUFBQSxDQUNBO0VBQ0RDLE1BQU0sb0JBQUc7SUFDUjtFQUFBLENBQ0E7RUFDREMsTUFBTSxvQkFBRztJQUNSO0lBQ0FDLEdBQUcsQ0FBQ0MsS0FBSyxDQUFDLFVBQVUsQ0FBQztFQUN0QjtBQUNELENBQUM7QUFBQSIsImZpbGUiOiI2NC5qcyIsInNvdXJjZXNDb250ZW50IjpbIlxuZXhwb3J0IGRlZmF1bHQge1xuXHRvbkxhdW5jaCgpIHtcblx0XHQvLyDlupTnlKjlkK/liqhcblx0fSxcblx0b25TaG93KCkge1xuXHRcdC8vIOWbnuWIsOWJjeWPsFxuXHR9LFxuXHRvbkhpZGUoKSB7XG5cdFx0Ly8g6YCA5Yiw5ZCO5Y+w77ya6YCa55+l6aaW6aG15oqK5b2T5YmN5pWw5o2u6JC95LiA5Lu977yM6Ziy5q2i6KKr57O757uf5p2A5o6J5Lii5pWw5o2uXG5cdFx0dW5pLiRlbWl0KCdhcHAtaGlkZScpXG5cdH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///64\n");

/***/ }),
/* 65 */
/*!*********************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/lib/format-log.js ***!
  \*********************************************************************/
/*! exports provided: log, default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "log", function() { return log; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return formatLog; });
function typof (v) {
  var s = Object.prototype.toString.call(v)
  return s.substring(8, s.length - 1)
}

function isDebugMode () {
  /* eslint-disable no-undef */
  return typeof __channelId__ === 'string' && __channelId__
}

function jsonStringifyReplacer (k, p) {
  switch (typof(p)) {
    case 'Function':
      return 'function() { [native code] }'
    default :
      return p
  }
}

function log (type) {
  for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    args[_key - 1] = arguments[_key]
  }
  console[type].apply(console, args)
}

function formatLog () {
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key]
  }
  var type = args.shift()
  if (isDebugMode()) {
    args.push(args.pop().replace('at ', 'uni-app:///'))
    return console[type].apply(console, args)
  }

  var msgs = args.map(function (v) {
    var type = Object.prototype.toString.call(v).toLowerCase()

    if (type === '[object object]' || type === '[object array]') {
      try {
        v = '---BEGIN:JSON---' + JSON.stringify(v, jsonStringifyReplacer) + '---END:JSON---'
      } catch (e) {
        v = type
      }
    } else {
      if (v === null) {
        v = '---NULL---'
      } else if (v === undefined) {
        v = '---UNDEFINED---'
      } else {
        var vType = typof(v).toUpperCase()

        if (vType === 'NUMBER' || vType === 'BOOLEAN') {
          v = '---BEGIN:' + vType + '---' + v + '---END:' + vType + '---'
        } else {
          v = String(v)
        }
      }
    }

    return v
  })
  var msg = ''

  if (msgs.length > 1) {
    var lastMsg = msgs.pop()
    msg = msgs.join('---COMMA---')

    if (lastMsg.indexOf(' at ') === 0) {
      msg += lastMsg
    } else {
      msg += '---COMMA---' + lastMsg
    }
  } else {
    msg = msgs[0]
  }

  console[type](msg)
}


/***/ })
],[[0,"app-config"]]]);