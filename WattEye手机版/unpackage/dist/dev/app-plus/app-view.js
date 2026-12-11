/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "./";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 0);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/*!*********************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/main.js ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


__webpack_require__(/*! uni-pages?{"type":"view"} */ 1);
// @ts-nocheck

function initView() {
  function injectStyles(context) {
    var style0 = __webpack_require__(/*! ./App.vue?vue&type=style&index=0&lang=css& */ 39);
    if (style0.__inject__) style0.__inject__(context);
  }
  typeof injectStyles === 'function' && injectStyles();
  UniViewJSBridge.publishHandler('webviewReady');
}
if (typeof plus !== 'undefined') {
  initView();
} else {
  document.addEventListener('plusready', initView);
}

/***/ }),
/* 1 */
/*!****************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages.json?{"type":"view"} ***!
  \****************************************************************/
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
window.__uniConfig = {
  "window": {
    "navigationBarTextStyle": "white",
    "navigationBarTitleText": "电瞳",
    "navigationBarBackgroundColor": "#080b11",
    "backgroundColor": "#080b11"
  },
  "darkmode": false
};
if (uni.restoreGlobal) {
  uni.restoreGlobal(weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
__definePage('pages/index/index', function () {
  return Vue.extend(__webpack_require__(/*! pages/index/index.vue?mpType=page */ 2).default);
});
__definePage('pages/records/list', function () {
  return Vue.extend(__webpack_require__(/*! pages/records/list.vue?mpType=page */ 15).default);
});
__definePage('pages/records/detail', function () {
  return Vue.extend(__webpack_require__(/*! pages/records/detail.vue?mpType=page */ 23).default);
});
__definePage('pages/settings/settings', function () {
  return Vue.extend(__webpack_require__(/*! pages/settings/settings.vue?mpType=page */ 31).default);
});

/***/ }),
/* 2 */
/*!***********************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?mpType=page ***!
  \***********************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.vue?vue&type=template&id=2be84a3c&mpType=page */ 3);
/* harmony import */ var _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./index.vue?vue&type=script&lang=js&mpType=page */ 5);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _index_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./index.vue?vue&type=style&index=0&lang=css&mpType=page */ 7);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 14);

var renderjs





/* normalize component */

var component = Object(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__["default"],
  _index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"],
  _index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/index/index.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),
/* 3 */
/*!*****************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?vue&type=template&id=2be84a3c&mpType=page ***!
  \*****************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./index.vue?vue&type=template&id=2be84a3c&mpType=page */ 4);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_template_id_2be84a3c_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 4 */
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?vue&type=template&id=2be84a3c&mpType=page ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    "uni-view",
    { staticClass: _vm._$g(0, "sc"), attrs: { _i: 0 } },
    [
      _c(
        "uni-view",
        { staticClass: _vm._$g(1, "sc"), attrs: { _i: 1 } },
        [
          _c(
            "uni-view",
            { staticClass: _vm._$g(2, "sc"), attrs: { _i: 2 } },
            [
              _c(
                "uni-view",
                { staticClass: _vm._$g(3, "sc"), attrs: { _i: 3 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(4, "sc"), attrs: { _i: 4 } },
                    [_vm._v("瞳")]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(5, "sc"), attrs: { _i: 5 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(6, "sc"), attrs: { _i: 6 } },
                    [_vm._v("电瞳")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(7, "sc"), attrs: { _i: 7 } },
                    [_vm._v("王杰出品，必属精品")]
                  ),
                ],
                1
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            {
              staticClass: _vm._$g(8, "sc"),
              attrs: { _i: 8 },
              on: {
                click: function ($event) {
                  return _vm.$handleViewEvent($event)
                },
              },
            },
            [
              _c("uni-view", { class: _vm._$g(9, "c"), attrs: { _i: 9 } }),
              _c("v-uni-text", { class: _vm._$g(10, "c"), attrs: { _i: 10 } }, [
                _vm._v(_vm._$g(10, "t0-0")),
              ]),
            ],
            1
          ),
        ],
        1
      ),
      _vm._$g(11, "i")
        ? _c(
            "uni-view",
            { staticClass: _vm._$g(11, "sc"), attrs: { _i: 11 } },
            [
              _c(
                "uni-view",
                { staticClass: _vm._$g(12, "sc"), attrs: { _i: 12 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(13, "sc"), attrs: { _i: 13 } },
                    [_vm._v("连接设备")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(14, "sc"), attrs: { _i: 14 } },
                    [_vm._v("请先打开手机蓝牙")]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(15, "sc"), attrs: { _i: 15 } },
                [
                  _c(
                    "uni-view",
                    {
                      staticClass: _vm._$g(16, "sc"),
                      attrs: { _i: 16 },
                      on: {
                        click: function ($event) {
                          return _vm.$handleViewEvent($event)
                        },
                      },
                    },
                    [_vm._v(_vm._$g(16, "t0-0"))]
                  ),
                  _vm._$g(17, "i")
                    ? _c(
                        "uni-view",
                        {
                          staticClass: _vm._$g(17, "sc"),
                          attrs: { _i: 17 },
                          on: {
                            click: function ($event) {
                              return _vm.$handleViewEvent($event)
                            },
                          },
                        },
                        [_vm._v("停止")]
                      )
                    : _vm._e(),
                ],
                1
              ),
              _vm._$g(18, "i")
                ? _c(
                    "uni-view",
                    { staticClass: _vm._$g(18, "sc"), attrs: { _i: 18 } },
                    [_vm._v("正在搜索名称以 YUNM 开头的设备…")]
                  )
                : _vm._e(),
              _vm._$g(19, "i")
                ? _c(
                    "uni-view",
                    { staticClass: _vm._$g(19, "sc"), attrs: { _i: 19 } },
                    [_vm._v("点「扫描插座」，设备广播名一般以 YUNM 开头")]
                  )
                : _vm._e(),
              _vm._l(_vm._$g(20, "f"), function (d, $10, $20, $30) {
                return _c(
                  "uni-view",
                  {
                    key: d,
                    staticClass: _vm._$g("20-" + $30, "sc"),
                    attrs: { "hover-class": "dev-hover", _i: "20-" + $30 },
                    on: {
                      click: function ($event) {
                        return _vm.$handleViewEvent($event)
                      },
                    },
                  },
                  [
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g("21-" + $30, "sc"),
                        attrs: { _i: "21-" + $30 },
                      },
                      [
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g("22-" + $30, "sc"),
                            attrs: { _i: "22-" + $30 },
                          },
                          [_vm._v(_vm._$g("22-" + $30, "t0-0"))]
                        ),
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g("23-" + $30, "sc"),
                            attrs: { _i: "23-" + $30 },
                          },
                          [_vm._v(_vm._$g("23-" + $30, "t0-0"))]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "v-uni-text",
                      {
                        staticClass: _vm._$g("24-" + $30, "sc"),
                        attrs: { _i: "24-" + $30 },
                      },
                      [_vm._v(_vm._$g("24-" + $30, "t0-0") + " dBm")]
                    ),
                  ],
                  1
                )
              }),
            ],
            2
          )
        : _vm._e(),
      _vm._$g(25, "i")
        ? [
            _c(
              "uni-view",
              { staticClass: _vm._$g(26, "sc"), attrs: { _i: 26 } },
              [
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(27, "sc"), attrs: { _i: 27 } },
                  [
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(28, "sc"), attrs: { _i: 28 } },
                      [
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(29, "sc"), attrs: { _i: 29 } },
                          [_vm._v(_vm._$g(29, "t0-0"))]
                        ),
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(30, "sc"), attrs: { _i: 30 } },
                          [_vm._v("W")]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(31, "sc"), attrs: { _i: 31 } },
                      [_vm._v("实时功率")]
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(32, "sc"), attrs: { _i: 32 } },
                  [
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(33, "sc"), attrs: { _i: 33 } },
                      [
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(34, "sc"), attrs: { _i: 34 } },
                          [_vm._v(_vm._$g(34, "t0-0"))]
                        ),
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(35, "sc"), attrs: { _i: 35 } },
                          [_vm._v("V")]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(36, "sc"), attrs: { _i: 36 } },
                      [_vm._v("电压")]
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(37, "sc"), attrs: { _i: 37 } },
                  [
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(38, "sc"), attrs: { _i: 38 } },
                      [
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(39, "sc"), attrs: { _i: 39 } },
                          [_vm._v(_vm._$g(39, "t0-0"))]
                        ),
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(40, "sc"), attrs: { _i: 40 } },
                          [_vm._v("A")]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(41, "sc"), attrs: { _i: 41 } },
                      [_vm._v("电流")]
                    ),
                  ],
                  1
                ),
              ],
              1
            ),
            _c(
              "uni-view",
              { staticClass: _vm._$g(42, "sc"), attrs: { _i: 42 } },
              [
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(43, "sc"), attrs: { _i: 43 } },
                  [
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(44, "sc"), attrs: { _i: 44 } },
                      [_vm._v("实时曲线")]
                    ),
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(45, "sc"), attrs: { _i: 45 } },
                      [
                        _c(
                          "v-uni-text",
                          {
                            class: _vm._$g(46, "c"),
                            attrs: { _i: 46 },
                            on: {
                              click: function ($event) {
                                return _vm.$handleViewEvent($event)
                              },
                            },
                          },
                          [_vm._v("功率")]
                        ),
                        _c(
                          "v-uni-text",
                          {
                            class: _vm._$g(47, "c"),
                            attrs: { _i: 47 },
                            on: {
                              click: function ($event) {
                                return _vm.$handleViewEvent($event)
                              },
                            },
                          },
                          [_vm._v("电流")]
                        ),
                      ],
                      1
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(48, "sc"), attrs: { _i: 48 } },
                  _vm._l(_vm._$g(49, "f"), function (o, $11, $21, $31) {
                    return _c(
                      "v-uni-text",
                      {
                        key: o,
                        class: _vm._$g("49-" + $31, "c"),
                        attrs: { _i: "49-" + $31 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v(_vm._$g("49-" + $31, "t0-0"))]
                    )
                  }),
                  1
                ),
                _c("v-uni-canvas", {
                  staticClass: _vm._$g(50, "sc"),
                  style: _vm._$g(50, "s"),
                  attrs: { "canvas-id": "chart", id: "chart", _i: 50 },
                  on: {
                    touchstart: function ($event) {
                      return _vm.$handleViewEvent($event)
                    },
                    touchmove: function ($event) {
                      return _vm.$handleViewEvent($event, {
                        stop: true,
                        prevent: true,
                      })
                    },
                    touchend: function ($event) {
                      return _vm.$handleViewEvent($event)
                    },
                  },
                }),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(51, "sc"), attrs: { _i: 51 } },
                  [
                    _c("v-uni-text", { attrs: { _i: 52 } }, [
                      _vm._v(_vm._$g(52, "t0-0")),
                    ]),
                    _c(
                      "v-uni-text",
                      { class: _vm._$g(53, "c"), attrs: { _i: 53 } },
                      [
                        _vm._v(
                          "成功 " +
                            _vm._$g(53, "t0-0") +
                            " / 失败 " +
                            _vm._$g(53, "t0-1")
                        ),
                      ]
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(54, "sc"), attrs: { _i: 54 } },
                  [
                    _vm._$g(55, "i")
                      ? _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g(55, "sc"),
                            attrs: { _i: 55 },
                            on: {
                              click: function ($event) {
                                return _vm.$handleViewEvent($event)
                              },
                            },
                          },
                          [_vm._v("↩ 回到最新")]
                        )
                      : _vm._e(),
                    _c(
                      "v-uni-text",
                      {
                        staticClass: _vm._$g(56, "sc"),
                        attrs: { _i: 56 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("◀")]
                    ),
                    _c(
                      "v-uni-text",
                      {
                        staticClass: _vm._$g(57, "sc"),
                        attrs: { _i: 57 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("▶")]
                    ),
                    _c("v-uni-text", { attrs: { _i: 58 } }, [
                      _vm._v(
                        _vm._$g(58, "t0-0") +
                          " / " +
                          _vm._$g(58, "t0-1") +
                          " 点 · 拖动看历史"
                      ),
                    ]),
                  ],
                  1
                ),
              ],
              1
            ),
            _c(
              "uni-view",
              { staticClass: _vm._$g(59, "sc"), attrs: { _i: 59 } },
              [
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(60, "sc"), attrs: { _i: 60 } },
                  [
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(61, "sc"), attrs: { _i: 61 } },
                      [_vm._v("累计电量对比")]
                    ),
                    _c(
                      "v-uni-text",
                      {
                        staticClass: _vm._$g(62, "sc"),
                        attrs: { _i: 62 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("重置积分")]
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(63, "sc"), attrs: { _i: 63 } },
                  [
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(64, "sc"), attrs: { _i: 64 } },
                      [
                        _c(
                          "uni-view",
                          { staticClass: _vm._$g(65, "sc"), attrs: { _i: 65 } },
                          [
                            _c(
                              "v-uni-text",
                              {
                                staticClass: _vm._$g(66, "sc"),
                                attrs: { _i: 66 },
                              },
                              [_vm._v(_vm._$g(66, "t0-0"))]
                            ),
                            _c(
                              "v-uni-text",
                              {
                                staticClass: _vm._$g(67, "sc"),
                                attrs: { _i: 67 },
                              },
                              [_vm._v(_vm._$g(67, "t0-0"))]
                            ),
                          ],
                          1
                        ),
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(68, "sc"), attrs: { _i: 68 } },
                          [_vm._v("设备增量")]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(69, "sc"), attrs: { _i: 69 } },
                      [
                        _c(
                          "uni-view",
                          { staticClass: _vm._$g(70, "sc"), attrs: { _i: 70 } },
                          [
                            _c(
                              "v-uni-text",
                              {
                                staticClass: _vm._$g(71, "sc"),
                                attrs: { _i: 71 },
                              },
                              [_vm._v(_vm._$g(71, "t0-0"))]
                            ),
                            _c(
                              "v-uni-text",
                              {
                                staticClass: _vm._$g(72, "sc"),
                                attrs: { _i: 72 },
                              },
                              [_vm._v(_vm._$g(72, "t0-0"))]
                            ),
                          ],
                          1
                        ),
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(73, "sc"), attrs: { _i: 73 } },
                          [_vm._v("曲线积分")]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(74, "sc"), attrs: { _i: 74 } },
                      [
                        _c(
                          "v-uni-text",
                          { class: _vm._$g(75, "c"), attrs: { _i: 75 } },
                          [_vm._v(_vm._$g(75, "t0-0") + "%")]
                        ),
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(76, "sc"), attrs: { _i: 76 } },
                          [_vm._v("相对偏差")]
                        ),
                      ],
                      1
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(77, "sc"), attrs: { _i: 77 } },
                  [
                    _vm._v(
                      " 设备表是终身累计值，左边算的是「本次开始到现在涨了多少」，这样才和曲线积分比的是同一段时间。表只有 0.01 kWh 分辨率，小功率要很久才跳一格。 "
                    ),
                  ]
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(78, "sc"), attrs: { _i: 78 } },
                  [
                    _vm._v(
                      " 本次积分 " +
                        _vm._$g(78, "t0-0") +
                        "，折合电费 " +
                        _vm._$g(78, "t0-1") +
                        " 元；设备金额（b27，8 位、2.55 元回卷）" +
                        _vm._$g(78, "t0-2") +
                        " 元，两者口径不同，不要互相覆盖。 "
                    ),
                  ]
                ),
              ],
              1
            ),
            _c(
              "uni-view",
              { staticClass: _vm._$g(79, "sc"), attrs: { _i: 79 } },
              [
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(80, "sc"), attrs: { _i: 80 } },
                  [
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(81, "sc"), attrs: { _i: 81 } },
                      [_vm._v("设备数据")]
                    ),
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(82, "sc"), attrs: { _i: 82 } },
                      [_vm._v(_vm._$g(82, "t0-0") + " 个样本")]
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(83, "sc"), attrs: { _i: 83 } },
                  [
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(84, "sc"), attrs: { _i: 84 } },
                      [
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(85, "sc"), attrs: { _i: 85 } },
                          [_vm._v("累计时长")]
                        ),
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(86, "sc"), attrs: { _i: 86 } },
                          [_vm._v(_vm._$g(86, "t0-0"))]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(87, "sc"), attrs: { _i: 87 } },
                      [
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(88, "sc"), attrs: { _i: 88 } },
                          [_vm._v("设备金额 b27")]
                        ),
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(89, "sc"), attrs: { _i: 89 } },
                          [_vm._v(_vm._$g(89, "t0-0") + " 元")]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(90, "sc"), attrs: { _i: 90 } },
                      [
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(91, "sc"), attrs: { _i: 91 } },
                          [_vm._v("电费单价")]
                        ),
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(92, "sc"), attrs: { _i: 92 } },
                          [_vm._v(_vm._$g(92, "t0-0") + " 元/度")]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(93, "sc"), attrs: { _i: 93 } },
                      [
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(94, "sc"), attrs: { _i: 94 } },
                          [_vm._v("告警功率")]
                        ),
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(95, "sc"), attrs: { _i: 95 } },
                          [_vm._v(_vm._$g(95, "t0-0") + " W")]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(96, "sc"), attrs: { _i: 96 } },
                      [
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(97, "sc"), attrs: { _i: 97 } },
                          [_vm._v("功率因数")]
                        ),
                        _c(
                          "v-uni-text",
                          { staticClass: _vm._$g(98, "sc"), attrs: { _i: 98 } },
                          [
                            _vm._v(
                              _vm._$g(98, "t0-0") + " / " + _vm._$g(98, "t0-1")
                            ),
                          ]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(99, "sc"), attrs: { _i: 99 } },
                      [
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g(100, "sc"),
                            attrs: { _i: 100 },
                          },
                          [_vm._v("碳排放估算")]
                        ),
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g(101, "sc"),
                            attrs: { _i: 101 },
                          },
                          [_vm._v(_vm._$g(101, "t0-0") + " kg")]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(102, "sc"), attrs: { _i: 102 } },
                      [
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g(103, "sc"),
                            attrs: { _i: 103 },
                          },
                          [_vm._v("采样间隔")]
                        ),
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g(104, "sc"),
                            attrs: { _i: 104 },
                          },
                          [_vm._v(_vm._$g(104, "t0-0") + " s")]
                        ),
                      ],
                      1
                    ),
                    _c(
                      "uni-view",
                      { staticClass: _vm._$g(105, "sc"), attrs: { _i: 105 } },
                      [
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g(106, "sc"),
                            attrs: { _i: 106 },
                          },
                          [_vm._v("帧校验")]
                        ),
                        _c(
                          "v-uni-text",
                          { class: _vm._$g(107, "c"), attrs: { _i: 107 } },
                          [_vm._v(_vm._$g(107, "t0-0"))]
                        ),
                      ],
                      1
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(108, "sc"), attrs: { _i: 108 } },
                  [
                    _vm._v(
                      " 左边是设备自己上报的功率因数（b17÷100，实测 0.95），右边是 App 按 P÷(U×I) 现算的，两者应互相接近；差得多说明电压或电流采样有问题，而不是设备坏了。 "
                    ),
                  ]
                ),
              ],
              1
            ),
            _c(
              "uni-view",
              { staticClass: _vm._$g(109, "sc"), attrs: { _i: 109 } },
              [
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(110, "sc"), attrs: { _i: 110 } },
                  [
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(111, "sc"), attrs: { _i: 111 } },
                      [_vm._v("采样设置")]
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(112, "sc"), attrs: { _i: 112 } },
                  _vm._l(_vm._$g(113, "f"), function (s, $12, $22, $32) {
                    return _c(
                      "v-uni-text",
                      {
                        key: s,
                        class: _vm._$g("113-" + $32, "c"),
                        attrs: { _i: "113-" + $32 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v(_vm._$g("113-" + $32, "t0-0") + "s")]
                    )
                  }),
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(114, "sc"), attrs: { _i: 114 } },
                  [
                    _c(
                      "uni-view",
                      {
                        class: _vm._$g(115, "c"),
                        attrs: { _i: 115 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v(" " + _vm._$g(115, "t0-0") + " ")]
                    ),
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(116, "sc"),
                        attrs: { _i: 116 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v(_vm._$g(116, "t0-0"))]
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(117, "sc"), attrs: { _i: 117 } },
                  [
                    _vm._v(
                      " 插座最低支持 100ms 连接间隔，0.5 秒采样毫无压力；间隔越短，积分对比越准，但手机耗电会略增。 "
                    ),
                  ]
                ),
              ],
              1
            ),
            _c(
              "uni-view",
              { staticClass: _vm._$g(118, "sc"), attrs: { _i: 118 } },
              [
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(119, "sc"), attrs: { _i: 119 } },
                  [
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(120, "sc"), attrs: { _i: 120 } },
                      [_vm._v("本次记录")]
                    ),
                    _c(
                      "v-uni-text",
                      { class: _vm._$g(121, "c"), attrs: { _i: 121 } },
                      [_vm._v(_vm._$g(121, "t0-0"))]
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  {
                    staticClass: _vm._$g(122, "sc"),
                    attrs: { _i: 122 },
                    on: {
                      click: function ($event) {
                        return _vm.$handleViewEvent($event)
                      },
                    },
                  },
                  [
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(123, "sc"), attrs: { _i: 123 } },
                      [_vm._v(_vm._$g(123, "t0-0"))]
                    ),
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(124, "sc"), attrs: { _i: 124 } },
                      [
                        _vm._v(
                          _vm._$g(124, "t0-0") + " 个点 " + _vm._$g(124, "t0-1")
                        ),
                      ]
                    ),
                  ],
                  1
                ),
                _vm._$g(125, "i")
                  ? _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(125, "sc"),
                        attrs: { _i: 125 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g(126, "sc"),
                            attrs: { _i: 126 },
                          },
                          [
                            _vm._v(
                              "记录没建起来：" +
                                _vm._$g(126, "t0-0") +
                                "（点这里重试）"
                            ),
                          ]
                        ),
                      ],
                      1
                    )
                  : _vm._e(),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(127, "sc"), attrs: { _i: 127 } },
                  [
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(128, "sc"),
                        attrs: { _i: 128 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("改名")]
                    ),
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(129, "sc"),
                        attrs: { _i: 129 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("结束本次")]
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(130, "sc"), attrs: { _i: 130 } },
                  [
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(131, "sc"),
                        attrs: { _i: 131 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("导出本文件")]
                    ),
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(132, "sc"),
                        attrs: { _i: 132 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("全部记录")]
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(133, "sc"), attrs: { _i: 133 } },
                  [
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(134, "sc"),
                        attrs: { _i: 134 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("断开连接")]
                    ),
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(135, "sc"),
                        attrs: { _i: 135 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v(_vm._$g(135, "t0-0"))]
                    ),
                  ],
                  1
                ),
                _vm._$g(136, "i")
                  ? _c(
                      "uni-view",
                      { staticClass: _vm._$g(136, "sc"), attrs: { _i: 136 } },
                      [
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g(137, "sc"),
                            attrs: { _i: 137 },
                          },
                          [_vm._v(_vm._$g(137, "t0-0"))]
                        ),
                      ],
                      1
                    )
                  : _vm._e(),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(138, "sc"), attrs: { _i: 138 } },
                  [
                    _vm._v(
                      " 连上就自动开始写文件，每 5 个点或 10 秒落盘；改名只改文件名，数据一行不动；中途断开或杀掉 App，重连后接着往同一份里写。 "
                    ),
                  ]
                ),
                _vm._$g(139, "i")
                  ? _c(
                      "uni-view",
                      { staticClass: _vm._$g(139, "sc"), attrs: { _i: 139 } },
                      [
                        _vm._v(
                          "存储：" +
                            _vm._$g(139, "t0-0") +
                            " · 一条会话一个 CSV"
                        ),
                      ]
                    )
                  : _vm._e(),
              ],
              1
            ),
            _c(
              "uni-view",
              { staticClass: _vm._$g(140, "sc"), attrs: { _i: 140 } },
              [
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(141, "sc"), attrs: { _i: 141 } },
                  [
                    _c(
                      "v-uni-text",
                      { staticClass: _vm._$g(142, "sc"), attrs: { _i: 142 } },
                      [_vm._v("设备清零")]
                    ),
                    _vm._$g(143, "i")
                      ? _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g(143, "sc"),
                            attrs: { _i: 143 },
                          },
                          [_vm._v(_vm._$g(143, "t0-0"))]
                        )
                      : _vm._e(),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(144, "sc"), attrs: { _i: 144 } },
                  [
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(145, "sc"),
                        attrs: { _i: 145 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("电量清零")]
                    ),
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(146, "sc"),
                        attrs: { _i: 146 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("时间清零")]
                    ),
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(147, "sc"),
                        attrs: { _i: 147 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("金额清零")]
                    ),
                    _c(
                      "uni-view",
                      {
                        staticClass: _vm._$g(148, "sc"),
                        attrs: { _i: 148 },
                        on: {
                          click: function ($event) {
                            return _vm.$handleViewEvent($event)
                          },
                        },
                      },
                      [_vm._v("全部清零")]
                    ),
                  ],
                  1
                ),
                _c(
                  "uni-view",
                  { staticClass: _vm._$g(149, "sc"), attrs: { _i: 149 } },
                  [
                    _vm._v(
                      " 四类清零命令已完整逆向，功能码分别是 04 金额 / 05 时间 / 06 电量 / 07 全部，发出后设备会回一帧带校验的应答。 "
                    ),
                  ]
                ),
              ],
              1
            ),
          ]
        : _vm._e(),
      _c(
        "uni-view",
        { staticClass: _vm._$g(150, "sc"), attrs: { _i: 150 } },
        [
          _c(
            "v-uni-text",
            {
              staticClass: _vm._$g(151, "sc"),
              attrs: { _i: 151 },
              on: {
                click: function ($event) {
                  return _vm.$handleViewEvent($event)
                },
              },
            },
            [_vm._v("记录 ›")]
          ),
          _c(
            "v-uni-text",
            { staticClass: _vm._$g(152, "sc"), attrs: { _i: 152 } },
            [_vm._v("·")]
          ),
          _c(
            "v-uni-text",
            {
              staticClass: _vm._$g(153, "sc"),
              attrs: { _i: 153 },
              on: {
                click: function ($event) {
                  return _vm.$handleViewEvent($event)
                },
              },
            },
            [_vm._v("协议说明 ›")]
          ),
        ],
        1
      ),
    ],
    2
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 5 */
/*!***********************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?vue&type=script&lang=js&mpType=page ***!
  \***********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/script.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./index.vue?vue&type=script&lang=js&mpType=page */ 6);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 6 */
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?vue&type=script&lang=js&mpType=page ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = {
  data: function data() {
    return {
      wxsProps: {}
    };
  },
  components: {}
};
exports.default = _default;

/***/ }),
/* 7 */
/*!*******************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \*******************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./index.vue?vue&type=style&index=0&lang=css&mpType=page */ 8);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_index_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 8 */
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./index.vue?vue&type=style&index=0&lang=css&mpType=page */ 9);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader/lib/addStylesClient.js */ 11).default
var update = add("2f8c7301", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),
/* 9 */
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/index/index.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/runtime/api.js */ 10);
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, "\n.page {\r\n\tmin-height: 100vh;\r\n\tbackground: #080b11;\r\n\tpadding: 0 24rpx 60rpx;\r\n\tbox-sizing: border-box;\n}\r\n\r\n/* 顶栏 */\n.hdr {\r\n\tdisplay: flex;\r\n\talign-items: center;\r\n\tjustify-content: space-between;\r\n\tpadding: 32rpx 8rpx 24rpx;\n}\n.hdr-l {\r\n\tdisplay: flex;\r\n\talign-items: center;\n}\n.logo-wrap {\r\n\twidth: 64rpx;\r\n\theight: 64rpx;\r\n\tborder-radius: 18rpx;\r\n\tbackground: linear-gradient(135deg, #25e0b0, #1a9bd1);\r\n\tdisplay: flex;\r\n\talign-items: center;\r\n\tjustify-content: center;\r\n\tmargin-right: 16rpx;\n}\n.logo-txt {\r\n\tcolor: #04120e;\r\n\tfont-size: 34rpx;\r\n\tfont-weight: bold;\n}\n.hdr-t {\r\n\tdisplay: flex;\r\n\tflex-direction: column;\n}\n.brand {\r\n\tcolor: #e9f2ff;\r\n\tfont-size: 36rpx;\r\n\tfont-weight: bold;\r\n\tletter-spacing: 2rpx;\n}\n.brand-sub {\r\n\tcolor: #56657c;\r\n\tfont-size: 20rpx;\r\n\tmargin-top: 2rpx;\n}\n.hdr-r {\r\n\tdisplay: flex;\r\n\talign-items: center;\r\n\tbackground: #101725;\r\n\tpadding: 10rpx 20rpx;\r\n\tborder-radius: 30rpx;\n}\n.dot {\r\n\twidth: 12rpx;\r\n\theight: 12rpx;\r\n\tborder-radius: 6rpx;\r\n\tmargin-right: 10rpx;\n}\n.dot-on {\r\n\tbackground: #25e0b0;\n}\n.dot-off {\r\n\tbackground: #4a5666;\n}\n.state {\r\n\tcolor: #6f7f96;\r\n\tfont-size: 22rpx;\n}\n.state-on {\r\n\tcolor: #25e0b0;\n}\r\n\r\n/* 卡片 */\n.card {\r\n\tbackground: #0e141d;\r\n\tborder-radius: 24rpx;\r\n\tpadding: 24rpx;\r\n\tmargin-bottom: 20rpx;\r\n\tborder: 1rpx solid #161e2a;\n}\n.card-hd {\r\n\tdisplay: flex;\r\n\talign-items: center;\r\n\tjustify-content: space-between;\r\n\tmargin-bottom: 18rpx;\n}\n.card-title {\r\n\tcolor: #dbe6f5;\r\n\tfont-size: 28rpx;\r\n\tfont-weight: bold;\n}\n.card-note {\r\n\tcolor: #56657c;\r\n\tfont-size: 22rpx;\n}\r\n\r\n/* 主数值 */\n.metrics {\r\n\tdisplay: flex;\r\n\tmargin-bottom: 20rpx;\n}\n.m {\r\n\tflex: 1;\r\n\tbackground: #0e141d;\r\n\tborder-radius: 24rpx;\r\n\tpadding: 24rpx 18rpx;\r\n\tmargin-right: 16rpx;\r\n\tborder: 1rpx solid #161e2a;\n}\n.m:last-child {\r\n\tmargin-right: 0;\n}\n.m-main {\r\n\tflex: 1.4;\r\n\tbackground: linear-gradient(135deg, #10241f, #0e1a22);\r\n\tborder-color: #1b3b35;\n}\n.m-line {\r\n\tdisplay: flex;\r\n\talign-items: baseline;\n}\n.m-v {\r\n\tcolor: #25e0b0;\r\n\tfont-size: 62rpx;\r\n\tfont-weight: bold;\n}\n.m-v-s {\r\n\tcolor: #cfe0f5;\r\n\tfont-size: 40rpx;\r\n\tfont-weight: bold;\n}\n.m-u {\r\n\tcolor: #1f9c80;\r\n\tfont-size: 26rpx;\r\n\tmargin-left: 8rpx;\n}\n.m-u-s {\r\n\tcolor: #56657c;\r\n\tfont-size: 22rpx;\r\n\tmargin-left: 6rpx;\n}\n.m-l {\r\n\tcolor: #56657c;\r\n\tfont-size: 22rpx;\r\n\tmargin-top: 8rpx;\n}\r\n\r\n/* 曲线 */\n.chart {\r\n\tbackground: #0c1119;\r\n\tborder-radius: 16rpx;\n}\n.tabs {\r\n\tdisplay: flex;\r\n\tbackground: #0a0f17;\r\n\tborder-radius: 16rpx;\r\n\tpadding: 4rpx;\n}\n.tab {\r\n\tcolor: #56657c;\r\n\tfont-size: 22rpx;\r\n\tpadding: 8rpx 22rpx;\r\n\tborder-radius: 12rpx;\n}\n.tab-sel {\r\n\tbackground: #1a2434;\r\n\tcolor: #25e0b0;\n}\n.axis-note {\r\n\tdisplay: flex;\r\n\tjustify-content: space-between;\r\n\tmargin-top: 12rpx;\r\n\tcolor: #4c5a70;\r\n\tfont-size: 20rpx;\n}\n.rate-warn {\r\n\tcolor: #e0a13a;\n}\n.cap-note {\r\n\tmargin-top: 8rpx;\r\n\tcolor: #36435a;\r\n\tfont-size: 19rpx;\r\n\ttext-align: center;\n}\n.back-latest {\r\n\tcolor: #25e0b0;\r\n\tfont-size: 19rpx;\r\n\tmargin-right: 16rpx;\n}\n.nav-btn {\r\n\tcolor: #6f7f96;\r\n\tfont-size: 22rpx;\r\n\tbackground: #101725;\r\n\tborder-radius: 8rpx;\r\n\tpadding: 2rpx 16rpx;\r\n\tmargin-right: 12rpx;\n}\n.chips-sm {\r\n\tmargin-bottom: 4rpx;\n}\n.chip-xs {\r\n\tfont-size: 20rpx;\r\n\tpadding: 8rpx 18rpx;\r\n\tmargin: 0 10rpx 10rpx 0;\r\n\tborder-radius: 12rpx;\n}\n.cmp-line {\r\n\tdisplay: flex;\r\n\talign-items: baseline;\r\n\tjustify-content: center;\n}\n.cmp-u {\r\n\tcolor: #56657c;\r\n\tfont-size: 22rpx;\r\n\tmargin-left: 6rpx;\n}\r\n\r\n/* 对比 */\n.cmp {\r\n\tdisplay: flex;\n}\n.cmp-col {\r\n\tflex: 1;\r\n\tdisplay: flex;\r\n\tflex-direction: column;\r\n\talign-items: center;\r\n\tpadding: 12rpx 0;\n}\n.cmp-v {\r\n\tcolor: #dbe6f5;\r\n\tfont-size: 40rpx;\r\n\tfont-weight: bold;\n}\n.cmp-v2 {\r\n\tcolor: #4da3ff;\n}\n.cmp-diff {\r\n\tcolor: #25e0b0;\n}\n.cmp-diff.warn {\r\n\tcolor: #e0a13a;\n}\n.cmp-l {\r\n\tcolor: #56657c;\r\n\tfont-size: 20rpx;\r\n\tmargin-top: 6rpx;\n}\n.warn {\r\n\tcolor: #e0a13a;\n}\r\n\r\n/* 明细 */\n.grid {\r\n\tdisplay: flex;\r\n\tflex-wrap: wrap;\n}\n.g-item {\r\n\twidth: 50%;\r\n\tdisplay: flex;\r\n\tflex-direction: column;\r\n\tpadding: 10rpx 0;\n}\n.g-l {\r\n\tcolor: #56657c;\r\n\tfont-size: 22rpx;\n}\n.g-v {\r\n\tcolor: #cfe0f5;\r\n\tfont-size: 28rpx;\r\n\tmargin-top: 4rpx;\n}\n.g-v.ok {\r\n\tcolor: #25e0b0;\n}\n.g-v.bad {\r\n\tcolor: #e0593a;\n}\r\n\r\n/* 按钮 */\n.btn-row {\r\n\tdisplay: flex;\r\n\tmargin-top: 12rpx;\n}\n.btn-row-wrap {\r\n\tflex-wrap: wrap;\n}\n.btn {\r\n\tflex: 1;\r\n\ttext-align: center;\r\n\tcolor: #aebfd6;\r\n\tfont-size: 26rpx;\r\n\tbackground: #151d2a;\r\n\tborder-radius: 16rpx;\r\n\tpadding: 22rpx 0;\r\n\tmargin-right: 16rpx;\n}\n.btn:last-child {\r\n\tmargin-right: 0;\n}\n.btn-primary {\r\n\tbackground: linear-gradient(135deg, #25e0b0, #17a88b);\r\n\tcolor: #04120e;\r\n\tfont-weight: bold;\n}\n.btn-danger {\r\n\tbackground: #2a1618;\r\n\tcolor: #e0593a;\n}\n.btn-sm {\r\n\tpadding: 18rpx 0;\r\n\tfont-size: 24rpx;\r\n\tmargin-bottom: 12rpx;\n}\r\n\r\n/* 间隔 chips */\n.chips {\r\n\tdisplay: flex;\r\n\tflex-wrap: wrap;\r\n\tmargin-bottom: 6rpx;\n}\n.chip {\r\n\tcolor: #6f7f96;\r\n\tfont-size: 24rpx;\r\n\tbackground: #101725;\r\n\tborder-radius: 14rpx;\r\n\tpadding: 12rpx 24rpx;\r\n\tmargin: 0 14rpx 14rpx 0;\r\n\tborder: 1rpx solid #1a2331;\n}\n.chip-sel {\r\n\tbackground: #10241f;\r\n\tcolor: #25e0b0;\r\n\tborder-color: #1b3b35;\n}\r\n\r\n/* 设备列表 */\n.dev {\r\n\tdisplay: flex;\r\n\talign-items: center;\r\n\tjustify-content: space-between;\r\n\tbackground: #101725;\r\n\tborder-radius: 16rpx;\r\n\tpadding: 20rpx;\r\n\tmargin-top: 14rpx;\n}\n.dev-hover {\r\n\tbackground: #16202f;\n}\n.dev-l {\r\n\tdisplay: flex;\r\n\tflex-direction: column;\n}\n.dev-name {\r\n\tcolor: #dbe6f5;\r\n\tfont-size: 26rpx;\n}\n.dev-mac {\r\n\tcolor: #4c5a70;\r\n\tfont-size: 20rpx;\r\n\tmargin-top: 4rpx;\n}\n.dev-rssi {\r\n\tcolor: #25e0b0;\r\n\tfont-size: 22rpx;\n}\n.empty {\r\n\tcolor: #4c5a70;\r\n\tfont-size: 22rpx;\r\n\ttext-align: center;\r\n\tpadding: 30rpx 0;\n}\n.hint {\r\n\tcolor: #3f4c5f;\r\n\tfont-size: 20rpx;\r\n\tline-height: 1.6;\r\n\tmargin-top: 12rpx;\n}\n.rec-box {\r\n\tbackground: #121a26;\r\n\tborder: 1px solid #1d2837;\r\n\tborder-radius: 10rpx;\r\n\tpadding: 18rpx 20rpx;\r\n\tmargin-bottom: 16rpx;\r\n\tdisplay: flex;\r\n\tflex-direction: column;\n}\n.rec-name {\r\n\tcolor: #dce6f2;\r\n\tfont-size: 30rpx;\r\n\tfont-weight: 600;\r\n\tword-break: break-all;\n}\n.rec-meta {\r\n\tcolor: #54637a;\r\n\tfont-size: 20rpx;\r\n\tmargin-top: 8rpx;\n}\n.rec-err {\r\n\tbackground: #2a1718;\r\n\tborder: 1px solid #4a2224;\r\n\tborder-radius: 10rpx;\r\n\tpadding: 14rpx 18rpx;\r\n\tmargin-bottom: 16rpx;\n}\n.rec-err-t {\r\n\tcolor: #ff8a80;\r\n\tfont-size: 21rpx;\r\n\tline-height: 1.5;\n}\n.rec-live {\r\n\tcolor: #25e0b0;\n}\n.raw-box {\r\n\tbackground: #0a1018;\r\n\tborder: 1px dashed #243044;\r\n\tborder-radius: 8rpx;\r\n\tpadding: 12rpx;\r\n\tmargin-top: 12rpx;\n}\n.raw-t {\r\n\tcolor: #4da3ff;\r\n\tfont-size: 18rpx;\r\n\tfont-family: monospace;\r\n\tline-height: 1.7;\r\n\tword-break: break-all;\n}\n.foot {\r\n\tdisplay: flex;\r\n\talign-items: center;\r\n\tjustify-content: center;\r\n\tpadding: 20rpx 0 10rpx;\n}\n.foot-t {\r\n\tcolor: #3f4c5f;\r\n\tfont-size: 22rpx;\r\n\tpadding: 0 16rpx;\n}\n.foot-sep {\r\n\tcolor: #232c3a;\r\n\tfont-size: 22rpx;\n}\r\n", ""]);
// Exports
module.exports = exports;


/***/ }),
/* 10 */
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
// css base code, injected by the css-loader
// eslint-disable-next-line func-names
module.exports = function (useSourceMap) {
  var list = []; // return the list of modules as css string

  list.toString = function toString() {
    return this.map(function (item) {
      var content = cssWithMappingToString(item, useSourceMap);

      if (item[2]) {
        return "@media ".concat(item[2], " {").concat(content, "}");
      }

      return content;
    }).join('');
  }; // import a list of modules into the list
  // eslint-disable-next-line func-names


  list.i = function (modules, mediaQuery, dedupe) {
    if (typeof modules === 'string') {
      // eslint-disable-next-line no-param-reassign
      modules = [[null, modules, '']];
    }

    var alreadyImportedModules = {};

    if (dedupe) {
      for (var i = 0; i < this.length; i++) {
        // eslint-disable-next-line prefer-destructuring
        var id = this[i][0];

        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }

    for (var _i = 0; _i < modules.length; _i++) {
      var item = [].concat(modules[_i]);

      if (dedupe && alreadyImportedModules[item[0]]) {
        // eslint-disable-next-line no-continue
        continue;
      }

      if (mediaQuery) {
        if (!item[2]) {
          item[2] = mediaQuery;
        } else {
          item[2] = "".concat(mediaQuery, " and ").concat(item[2]);
        }
      }

      list.push(item);
    }
  };

  return list;
};

function cssWithMappingToString(item, useSourceMap) {
  var content = item[1] || ''; // eslint-disable-next-line prefer-destructuring

  var cssMapping = item[3];

  if (!cssMapping) {
    return content;
  }

  if (useSourceMap && typeof btoa === 'function') {
    var sourceMapping = toComment(cssMapping);
    var sourceURLs = cssMapping.sources.map(function (source) {
      return "/*# sourceURL=".concat(cssMapping.sourceRoot || '').concat(source, " */");
    });
    return [content].concat(sourceURLs).concat([sourceMapping]).join('\n');
  }

  return [content].join('\n');
} // Adapted from convert-source-map (MIT)


function toComment(sourceMap) {
  // eslint-disable-next-line no-undef
  var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap))));
  var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
  return "/*# ".concat(data, " */");
}

/***/ }),
/* 11 */
/*!********************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader/lib/addStylesClient.js ***!
  \********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return addStylesClient; });
/* harmony import */ var _listToStyles__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./listToStyles */ 13);
/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
  Modified by Evan You @yyx990803
*/
const styleUtils = __webpack_require__(/*! @dcloudio/uni-cli-shared/lib/style */ 12)



const createRpx2Unit = styleUtils.createRpx2Unit
const getRpx2Unit = styleUtils.getRpx2Unit

var hasDocument = typeof document !== 'undefined'

if (typeof DEBUG !== 'undefined' && DEBUG) {
  if (!hasDocument) {
    throw new Error(
    'vue-style-loader cannot be used in a non-browser environment. ' +
    "Use { target: 'node' } in your Webpack config to indicate a server-rendering environment."
  ) }
}

/*
type StyleObject = {
  id: number;
  parts: Array<StyleObjectPart>
}

type StyleObjectPart = {
  css: string;
  media: string;
  sourceMap: ?string
}
*/

var stylesInDom = {/*
  [id: number]: {
    id: number,
    refs: number,
    parts: Array<(obj?: StyleObjectPart) => void>
  }
*/}

var head = hasDocument && (document.head || document.getElementsByTagName('head')[0])
var singletonElement = null
var singletonCounter = 0
var isProduction = false
var noop = function () {}
var options = null
var ssrIdKey = 'data-vue-ssr-id'

// Force single-tag solution on IE6-9, which has a hard limit on the # of <style>
// tags it will allow on a page
var isOldIE = typeof navigator !== 'undefined' && /msie [6-9]\b/.test(navigator.userAgent.toLowerCase())

function addStylesClient (parentId, list, _isProduction, _options) {
  isProduction = _isProduction

  options = _options || {}

  var styles = Object(_listToStyles__WEBPACK_IMPORTED_MODULE_0__["default"])(parentId, list)
  addStylesToDom(styles)

  return function update (newList) {
    var mayRemove = []
    for (var i = 0; i < styles.length; i++) {
      var item = styles[i]
      var domStyle = stylesInDom[item.id]
      domStyle.refs--
      mayRemove.push(domStyle)
    }
    if (newList) {
      styles = Object(_listToStyles__WEBPACK_IMPORTED_MODULE_0__["default"])(parentId, newList)
      addStylesToDom(styles)
    } else {
      styles = []
    }
    for (var i = 0; i < mayRemove.length; i++) {
      var domStyle = mayRemove[i]
      if (domStyle.refs === 0) {
        for (var j = 0; j < domStyle.parts.length; j++) {
          domStyle.parts[j]()
        }
        delete stylesInDom[domStyle.id]
      }
    }
  }
}

function addStylesToDom (styles /* Array<StyleObject> */) {
  for (var i = 0; i < styles.length; i++) {
    var item = styles[i]
    var domStyle = stylesInDom[item.id]
    if (domStyle) {
      domStyle.refs++
      for (var j = 0; j < domStyle.parts.length; j++) {
        domStyle.parts[j](item.parts[j])
      }
      for (; j < item.parts.length; j++) {
        domStyle.parts.push(addStyle(item.parts[j]))
      }
      if (domStyle.parts.length > item.parts.length) {
        domStyle.parts.length = item.parts.length
      }
    } else {
      var parts = []
      for (var j = 0; j < item.parts.length; j++) {
        parts.push(addStyle(item.parts[j]))
      }
      stylesInDom[item.id] = { id: item.id, refs: 1, parts: parts }
    }
  }
}

function createStyleElement () {
  var styleElement = document.createElement('style')
  styleElement.type = 'text/css'
  head.appendChild(styleElement)
  return styleElement
}

function addStyle (obj /* StyleObjectPart */) {
  var update, remove
  var styleElement = document.querySelector('style[' + ssrIdKey + '~="' + obj.id + '"]')

  if (styleElement) {
    if (isProduction) {
      // has SSR styles and in production mode.
      // simply do nothing.
      return noop
    } else {
      // has SSR styles but in dev mode.
      // for some reason Chrome can't handle source map in server-rendered
      // style tags - source maps in <style> only works if the style tag is
      // created and inserted dynamically. So we remove the server rendered
      // styles and inject new ones.
      styleElement.parentNode.removeChild(styleElement)
    }
  }

  if (isOldIE) {
    // use singleton mode for IE9.
    var styleIndex = singletonCounter++
    styleElement = singletonElement || (singletonElement = createStyleElement())
    update = applyToSingletonTag.bind(null, styleElement, styleIndex, false)
    remove = applyToSingletonTag.bind(null, styleElement, styleIndex, true)
  } else {
    // use multi-style-tag mode in all other cases
    styleElement = createStyleElement()
    update = applyToTag.bind(null, styleElement)
    remove = function () {
      styleElement.parentNode.removeChild(styleElement)
    }
  }

  update(obj)

  return function updateStyle (newObj /* StyleObjectPart */) {
    if (newObj) {
      if (newObj.css === obj.css &&
          newObj.media === obj.media &&
          newObj.sourceMap === obj.sourceMap) {
        return
      }
      update(obj = newObj)
    } else {
      remove()
    }
  }
}

var replaceText = (function () {
  var textStore = []

  return function (index, replacement) {
    textStore[index] = replacement
    return textStore.filter(Boolean).join('\n')
  }
})()

function applyToSingletonTag (styleElement, index, remove, obj) {
  var css = remove ? '' : processCss(obj.css) // fixed by xxxxxx

  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = replaceText(index, css)
  } else {
    var cssNode = document.createTextNode(css)
    var childNodes = styleElement.childNodes
    if (childNodes[index]) styleElement.removeChild(childNodes[index])
    if (childNodes.length) {
      styleElement.insertBefore(cssNode, childNodes[index])
    } else {
      styleElement.appendChild(cssNode)
    }
  }
}

function applyToTag (styleElement, obj) {
  var css = processCss(obj.css) // fixed by xxxxxx
  var media = obj.media
  var sourceMap = obj.sourceMap

  if (media) {
    styleElement.setAttribute('media', media)
  }
  if (options.ssrId) {
    styleElement.setAttribute(ssrIdKey, obj.id)
  }

  if (sourceMap) {
    // https://developer.chrome.com/devtools/docs/javascript-debugging
    // this makes source maps inside style tags work properly in Chrome
    css += '\n/*# sourceURL=' + sourceMap.sources[0] + ' */'
    // http://stackoverflow.com/a/26603875
    css += '\n/*# sourceMappingURL=data:application/json;base64,' + btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))) + ' */'
  }

  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild)
    }
    styleElement.appendChild(document.createTextNode(css))
  }
}

//fixed by xxxxxx
var UPX_RE = /\b([+-]?\d+(\.\d+)?)[r|u]px\b/g
var VAR_STATUS_BAR_HEIGHT = /var\(--status-bar-height\)/gi
var VAR_WINDOW_TOP = /var\(--window-top\)/gi
var VAR_WINDOW_BOTTOM = /var\(--window-bottom\)/gi
var VAR_WINDOW_LEFT = /var\(--window-left\)/gi
var VAR_WINDOW_RIGHT = /var\(--window-right\)/gi

var statusBarHeight = false
var rpx2unit = createRpx2Unit(getRpx2Unit().unit, getRpx2Unit().unitRatio, getRpx2Unit().unitPrecision)

function processCss(css) {
	if (!uni.canIUse('css.var')) { //不支持 css 变量
    if (statusBarHeight === false) {
      statusBarHeight = plus.navigator.getStatusbarHeight()
    }
		var offset = {
            statusBarHeight: statusBarHeight,
            top: window.__WINDOW_TOP || 0,
            bottom: window.__WINDOW_BOTTOM || 0
        }
		css = css.replace(VAR_STATUS_BAR_HEIGHT, offset.statusBarHeight + 'px')
			.replace(VAR_WINDOW_TOP, offset.top + 'px')
			.replace(VAR_WINDOW_BOTTOM, offset.bottom + 'px')
            .replace(VAR_WINDOW_LEFT, '0px')
            .replace(VAR_WINDOW_RIGHT, '0px')
	}
  const dynamicRpx = (__uniConfig.globalStyle || __uniConfig.window || {}).dynamicRpx === true
  return css.replace(/\{[\s\S]+?\}|@media.+?\{/g, function (css) {
    return css.replace(UPX_RE, function (a, b) {
      return dynamicRpx ? rpx2unit(b) : uni.upx2px(b) + 'px'
    })
  })
}


/***/ }),
/* 12 */
/*!************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-cli-shared/lib/style.js ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

const unitRE = new RegExp('"[^"]+"|\'[^\']+\'|url\\([^)]+\\)|(\\d*\\.?\\d+)[r|u]px', 'g')

function toFixed (number, precision) {
  const multiplier = Math.pow(10, precision + 1)
  const wholeNumber = Math.floor(number * multiplier)
  return (Math.round(wholeNumber / 10) * 10) / multiplier
}

const defaultRpx2Unit = {
  unit: 'rem',
  unitRatio: 10 / 320,
  unitPrecision: 5
}

const Rpx2Unit = Object.assign({}, defaultRpx2Unit)

function setRpx2Unit (config) {
  return Object.assign(config, defaultRpx2Unit)
}

function getRpx2Unit () {
  return Rpx2Unit
}

function _rpx2Unit (rpx, unit, unitRatio, unitPrecision) {
  if (unitRatio === 1) {
    return `${rpx}${unit}`
  }
  const value = toFixed(rpx * unitRatio, unitPrecision)
  return value === 0 ? '0' : `${value}${unit}`
}

function createRpx2Unit (unit, unitRatio, unitPrecision) {
  // ignore: rpxCalcIncludeWidth
  /**
   * @param {string | number} val
   * @returns {string}
   */
  return function (val) {
    if (unitRE.test(val)) {
      return val.replace(unitRE, function (m, $1) {
        if (!$1) {
          return m
        }

        return _rpx2Unit(parseFloat($1), unit, unitRatio, unitPrecision)
      })
    } else {
      return _rpx2Unit(parseFloat(val), unit, unitRatio, unitPrecision)
    }
  }
}

module.exports = {
  unitRE,
  defaultRpx2Unit,
  setRpx2Unit,
  getRpx2Unit,
  createRpx2Unit
}


/***/ }),
/* 13 */
/*!*****************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader/lib/listToStyles.js ***!
  \*****************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return listToStyles; });
/**
 * Translates the list format produced by css-loader into something
 * easier to manipulate.
 */
function listToStyles (parentId, list) {
  var styles = []
  var newStyles = {}
  for (var i = 0; i < list.length; i++) {
    var item = list[i]
    var id = item[0]
    var css = item[1]
    var media = item[2]
    var sourceMap = item[3]
    var part = {
      id: parentId + ':' + i,
      css: css,
      media: media,
      sourceMap: sourceMap
    }
    if (!newStyles[id]) {
      styles.push(newStyles[id] = { id: id, parts: [part] })
    } else {
      newStyles[id].parts.push(part)
    }
  }
  return styles
}


/***/ }),
/* 14 */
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
/* 15 */
/*!************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?mpType=page ***!
  \************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./list.vue?vue&type=template&id=0c7789d8&mpType=page */ 16);
/* harmony import */ var _list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./list.vue?vue&type=script&lang=js&mpType=page */ 18);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _list_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./list.vue?vue&type=style&index=0&lang=css&mpType=page */ 20);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 14);

var renderjs





/* normalize component */

var component = Object(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__["default"],
  _list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"],
  _list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/records/list.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),
/* 16 */
/*!******************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?vue&type=template&id=0c7789d8&mpType=page ***!
  \******************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./list.vue?vue&type=template&id=0c7789d8&mpType=page */ 17);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_template_id_0c7789d8_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 17 */
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?vue&type=template&id=0c7789d8&mpType=page ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    "uni-view",
    { staticClass: _vm._$g(0, "sc"), attrs: { _i: 0 } },
    [
      _c(
        "uni-view",
        { staticClass: _vm._$g(1, "sc"), attrs: { _i: 1 } },
        [
          _c(
            "v-uni-text",
            { staticClass: _vm._$g(2, "sc"), attrs: { _i: 2 } },
            [_vm._v("共 " + _vm._$g(2, "t0-0") + " 条 · " + _vm._$g(2, "t0-1"))]
          ),
          _c(
            "v-uni-text",
            {
              staticClass: _vm._$g(3, "sc"),
              attrs: { _i: 3 },
              on: {
                click: function ($event) {
                  return _vm.$handleViewEvent($event)
                },
              },
            },
            [_vm._v("导出全部")]
          ),
        ],
        1
      ),
      _vm._$g(4, "i")
        ? _c("uni-view", { staticClass: _vm._$g(4, "sc"), attrs: { _i: 4 } }, [
            _vm._v(
              " 当前没有文件读写权限，记录暂存在应用内置存储里；装上正式包后会自动落到文件。 "
            ),
          ])
        : _vm._e(),
      _vm._$g(5, "i")
        ? _c(
            "uni-view",
            { staticClass: _vm._$g(5, "sc"), attrs: { _i: 5 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(6, "sc"), attrs: { _i: 6 } },
                [_vm._v("还没有记录")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(7, "sc"), attrs: { _i: 7 } },
                [_vm._v("回首页连上插座，连上的那一刻就开始自动记录")]
              ),
            ],
            1
          )
        : _vm._e(),
      _vm._l(_vm._$g(8, "f"), function (it, $10, $20, $30) {
        return _c(
          "uni-view",
          {
            key: it,
            staticClass: _vm._$g("8-" + $30, "sc"),
            attrs: { "hover-class": "rec-hover", _i: "8-" + $30 },
            on: {
              longpress: function ($event) {
                return _vm.$handleViewEvent($event)
              },
              click: function ($event) {
                return _vm.$handleViewEvent($event)
              },
            },
          },
          [
            _c(
              "uni-view",
              {
                staticClass: _vm._$g("9-" + $30, "sc"),
                attrs: { _i: "9-" + $30 },
              },
              [
                _c(
                  "v-uni-text",
                  {
                    staticClass: _vm._$g("10-" + $30, "sc"),
                    attrs: { _i: "10-" + $30 },
                  },
                  [_vm._v(_vm._$g("10-" + $30, "t0-0"))]
                ),
                _c(
                  "v-uni-text",
                  {
                    class: _vm._$g("11-" + $30, "c"),
                    attrs: { _i: "11-" + $30 },
                  },
                  [_vm._v(_vm._$g("11-" + $30, "t0-0"))]
                ),
              ],
              1
            ),
            _c(
              "uni-view",
              {
                staticClass: _vm._$g("12-" + $30, "sc"),
                attrs: { _i: "12-" + $30 },
              },
              [
                _c(
                  "v-uni-text",
                  {
                    staticClass: _vm._$g("13-" + $30, "sc"),
                    attrs: { _i: "13-" + $30 },
                  },
                  [
                    _vm._v(
                      _vm._$g("13-" + $30, "t0-0") +
                        " 起 · " +
                        _vm._$g("13-" + $30, "t0-1")
                    ),
                  ]
                ),
              ],
              1
            ),
            _c(
              "uni-view",
              {
                staticClass: _vm._$g("14-" + $30, "sc"),
                attrs: { _i: "14-" + $30 },
              },
              [
                _c(
                  "v-uni-text",
                  {
                    staticClass: _vm._$g("15-" + $30, "sc"),
                    attrs: { _i: "15-" + $30 },
                  },
                  [_vm._v(_vm._$g("15-" + $30, "t0-0") + " 点")]
                ),
                _c(
                  "v-uni-text",
                  {
                    staticClass: _vm._$g("16-" + $30, "sc"),
                    attrs: { _i: "16-" + $30 },
                  },
                  [_vm._v("峰 " + _vm._$g("16-" + $30, "t0-0") + " W")]
                ),
                _c(
                  "v-uni-text",
                  {
                    staticClass: _vm._$g("17-" + $30, "sc"),
                    attrs: { _i: "17-" + $30 },
                  },
                  [_vm._v("均 " + _vm._$g("17-" + $30, "t0-0") + " W")]
                ),
                _vm._$g("18-" + $30, "i")
                  ? _c(
                      "v-uni-text",
                      {
                        staticClass: _vm._$g("18-" + $30, "sc"),
                        attrs: { _i: "18-" + $30 },
                      },
                      [_vm._v("表 " + _vm._$g("18-" + $30, "t0-0") + " 度")]
                    )
                  : _vm._e(),
              ],
              1
            ),
            _vm._$g("19-" + $30, "i")
              ? _c(
                  "uni-view",
                  {
                    staticClass: _vm._$g("19-" + $30, "sc"),
                    attrs: { _i: "19-" + $30 },
                  },
                  _vm._l(
                    _vm._$g(20 + "-" + $30, "f"),
                    function (f, i, $21, $31) {
                      return _c(
                        "v-uni-text",
                        {
                          key: f,
                          staticClass: _vm._$g("20-" + $30 + "-" + $31, "sc"),
                          attrs: { _i: "20-" + $30 + "-" + $31 },
                        },
                        [_vm._v(_vm._$g("20-" + $30 + "-" + $31, "t0-0"))]
                      )
                    }
                  ),
                  1
                )
              : _vm._e(),
          ],
          1
        )
      }),
      _vm._$g(21, "i")
        ? _c(
            "uni-view",
            { staticClass: _vm._$g(21, "sc"), attrs: { _i: 21 } },
            [_vm._v("点开看曲线 · 长按改名、删除、导出这一条")]
          )
        : _vm._e(),
    ],
    2
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 18 */
/*!************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?vue&type=script&lang=js&mpType=page ***!
  \************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/script.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./list.vue?vue&type=script&lang=js&mpType=page */ 19);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 19 */
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?vue&type=script&lang=js&mpType=page ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = {
  data: function data() {
    return {
      wxsProps: {}
    };
  },
  components: {}
};
exports.default = _default;

/***/ }),
/* 20 */
/*!********************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./list.vue?vue&type=style&index=0&lang=css&mpType=page */ 21);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_list_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 21 */
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./list.vue?vue&type=style&index=0&lang=css&mpType=page */ 22);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader/lib/addStylesClient.js */ 11).default
var update = add("4b605ba2", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),
/* 22 */
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/list.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/runtime/api.js */ 10);
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, "\n.page {\n\tmin-height: 100vh;\n\tbackground: #080b11;\n\tpadding: 20rpx 24rpx 60rpx;\n\tbox-sizing: border-box;\n}\n.top {\n\tdisplay: flex;\n\talign-items: center;\n\tjustify-content: space-between;\n\tpadding: 8rpx 8rpx 20rpx;\n}\n.top-n {\n\tcolor: #6f7f96;\n\tfont-size: 22rpx;\n}\n.top-a {\n\tcolor: #25e0b0;\n\tfont-size: 22rpx;\n\tpadding: 6rpx 4rpx;\n}\n.warn-bar {\n\tbackground: #1d1a10;\n\tborder: 1rpx solid #3d3418;\n\tcolor: #c9a24a;\n\tfont-size: 20rpx;\n\tline-height: 1.6;\n\tpadding: 14rpx 18rpx;\n\tborder-radius: 12rpx;\n\tmargin-bottom: 16rpx;\n}\n.empty {\n\tpadding: 140rpx 0;\n\ttext-align: center;\n}\n.empty-t {\n\tdisplay: block;\n\tcolor: #56657c;\n\tfont-size: 28rpx;\n}\n.empty-s {\n\tdisplay: block;\n\tcolor: #36435a;\n\tfont-size: 22rpx;\n\tmargin-top: 14rpx;\n}\n.rec {\n\tbackground: #0e141d;\n\tborder-radius: 24rpx;\n\tpadding: 24rpx;\n\tmargin-bottom: 18rpx;\n\tborder: 1rpx solid #161e2a;\n}\n.rec-hover {\n\tbackground: #131b26;\n}\n.rec-top {\n\tdisplay: flex;\n\talign-items: baseline;\n\tjustify-content: space-between;\n}\n.rec-name {\n\tcolor: #e9f2ff;\n\tfont-size: 30rpx;\n\tfont-weight: bold;\n\tmax-width: 440rpx;\n\toverflow: hidden;\n\twhite-space: nowrap;\n\ttext-overflow: ellipsis;\n}\n.rec-energy {\n\tcolor: #25e0b0;\n\tfont-size: 30rpx;\n\tfont-weight: bold;\n}\n.rec-open {\n\tcolor: #c9a24a;\n}\n.rec-mid {\n\tmargin-top: 10rpx;\n}\n.rec-time {\n\tcolor: #56657c;\n\tfont-size: 22rpx;\n}\n.rec-bot {\n\tdisplay: flex;\n\tflex-wrap: wrap;\n\tmargin-top: 14rpx;\n}\n.rec-tag {\n\tcolor: #4c5a70;\n\tfont-size: 20rpx;\n\tbackground: #101725;\n\tborder-radius: 10rpx;\n\tpadding: 6rpx 14rpx;\n\tmargin: 0 12rpx 8rpx 0;\n}\n.rec-flags {\n\tdisplay: flex;\n\tflex-wrap: wrap;\n\tmargin-top: 6rpx;\n}\n.flag {\n\tcolor: #c9a24a;\n\tbackground: #1a1710;\n\tborder: 1rpx solid #3d3418;\n\tfont-size: 18rpx;\n\tborder-radius: 8rpx;\n\tpadding: 4rpx 10rpx;\n\tmargin: 0 10rpx 8rpx 0;\n}\n.tip {\n\tcolor: #36435a;\n\tfont-size: 20rpx;\n\ttext-align: center;\n\tmargin-top: 24rpx;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),
/* 23 */
/*!**************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?mpType=page ***!
  \**************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./detail.vue?vue&type=template&id=6cd37147&mpType=page */ 24);
/* harmony import */ var _detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./detail.vue?vue&type=script&lang=js&mpType=page */ 26);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _detail_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./detail.vue?vue&type=style&index=0&lang=css&mpType=page */ 28);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 14);

var renderjs





/* normalize component */

var component = Object(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__["default"],
  _detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"],
  _detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/records/detail.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),
/* 24 */
/*!********************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?vue&type=template&id=6cd37147&mpType=page ***!
  \********************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./detail.vue?vue&type=template&id=6cd37147&mpType=page */ 25);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_template_id_6cd37147_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 25 */
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?vue&type=template&id=6cd37147&mpType=page ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
  return _vm._$g(0, "i")
    ? _c(
        "uni-view",
        { staticClass: _vm._$g(0, "sc"), attrs: { _i: 0 } },
        [
          _c(
            "uni-view",
            { staticClass: _vm._$g(1, "sc"), attrs: { _i: 1 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(2, "sc"), attrs: { _i: 2 } },
                [_vm._v(_vm._$g(2, "t0-0"))]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(3, "sc"), attrs: { _i: 3 } },
                [
                  _vm._v(
                    _vm._$g(3, "t0-0") +
                      " → " +
                      _vm._$g(3, "t0-1") +
                      " · " +
                      _vm._$g(3, "t0-2")
                  ),
                ]
              ),
            ],
            1
          ),
          _vm._$g(4, "i")
            ? _c(
                "uni-view",
                { staticClass: _vm._$g(4, "sc"), attrs: { _i: 4 } },
                [
                  _vm._v(
                    "这份记录还没写收尾行（上次可能被杀掉），数据已全部保留。"
                  ),
                ]
              )
            : _vm._e(),
          _c(
            "uni-view",
            { staticClass: _vm._$g(5, "sc"), attrs: { _i: 5 } },
            [
              _c(
                "uni-view",
                { staticClass: _vm._$g(6, "sc"), attrs: { _i: 6 } },
                [
                  _c(
                    "uni-view",
                    { staticClass: _vm._$g(7, "sc"), attrs: { _i: 7 } },
                    [
                      _c(
                        "v-uni-text",
                        { staticClass: _vm._$g(8, "sc"), attrs: { _i: 8 } },
                        [_vm._v(_vm._$g(8, "t0-0"))]
                      ),
                      _c(
                        "v-uni-text",
                        { staticClass: _vm._$g(9, "sc"), attrs: { _i: 9 } },
                        [_vm._v(_vm._$g(9, "t0-0"))]
                      ),
                    ],
                    1
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(10, "sc"), attrs: { _i: 10 } },
                    [_vm._v("曲线积分用电量")]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(11, "sc"), attrs: { _i: 11 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(12, "sc"), attrs: { _i: 12 } },
                    [_vm._v(_vm._$g(12, "t0-0"))]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(13, "sc"), attrs: { _i: 13 } },
                    [_vm._v("时长")]
                  ),
                ],
                1
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(14, "sc"), attrs: { _i: 14 } },
            [
              _c(
                "uni-view",
                { staticClass: _vm._$g(15, "sc"), attrs: { _i: 15 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(16, "sc"), attrs: { _i: 16 } },
                    [_vm._v("功率曲线")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(17, "sc"), attrs: { _i: 17 } },
                    [_vm._v("峰值 " + _vm._$g(17, "t0-0") + " W")]
                  ),
                ],
                1
              ),
              _c("v-uni-canvas", {
                staticClass: _vm._$g(18, "sc"),
                style: _vm._$g(18, "s"),
                attrs: { "canvas-id": "cp", id: "cp", _i: 18 },
              }),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(19, "sc"), attrs: { _i: 19 } },
            [
              _c(
                "uni-view",
                { staticClass: _vm._$g(20, "sc"), attrs: { _i: 20 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(21, "sc"), attrs: { _i: 21 } },
                    [_vm._v("累计用电量")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(22, "sc"), attrs: { _i: 22 } },
                    [_vm._v(_vm._$g(22, "t0-0") + " " + _vm._$g(22, "t0-1"))]
                  ),
                ],
                1
              ),
              _c("v-uni-canvas", {
                staticClass: _vm._$g(23, "sc"),
                style: _vm._$g(23, "s"),
                attrs: { "canvas-id": "ce", id: "ce", _i: 23 },
              }),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(24, "sc"), attrs: { _i: 24 } },
            [
              _c(
                "uni-view",
                { staticClass: _vm._$g(25, "sc"), attrs: { _i: 25 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(26, "sc"), attrs: { _i: 26 } },
                    [_vm._v("三方对照")]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(27, "sc"), attrs: { _i: 27 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(28, "sc"), attrs: { _i: 28 } },
                    [_vm._v("曲线积分")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(29, "sc"), attrs: { _i: 29 } },
                    [_vm._v(_vm._$g(29, "t0-0") + " kWh")]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(30, "sc"), attrs: { _i: 30 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(31, "sc"), attrs: { _i: 31 } },
                    [_vm._v("设备表读数增量")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(32, "sc"), attrs: { _i: 32 } },
                    [_vm._v(_vm._$g(32, "t0-0"))]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(33, "sc"), attrs: { _i: 33 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(34, "sc"), attrs: { _i: 34 } },
                    [_vm._v("相对偏差")]
                  ),
                  _c(
                    "v-uni-text",
                    { class: _vm._$g(35, "c"), attrs: { _i: 35 } },
                    [_vm._v(_vm._$g(35, "t0-0"))]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(36, "sc"), attrs: { _i: 36 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(37, "sc"), attrs: { _i: 37 } },
                    [_vm._v("折算电费")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(38, "sc"), attrs: { _i: 38 } },
                    [_vm._v(_vm._$g(38, "t0-0"))]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(39, "sc"), attrs: { _i: 39 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(40, "sc"), attrs: { _i: 40 } },
                    [_vm._v("设备金额 b27")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(41, "sc"), attrs: { _i: 41 } },
                    [_vm._v(_vm._$g(41, "t0-0"))]
                  ),
                ],
                1
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(42, "sc"), attrs: { _i: 42 } },
            [
              _c(
                "uni-view",
                { staticClass: _vm._$g(43, "sc"), attrs: { _i: 43 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(44, "sc"), attrs: { _i: 44 } },
                    [_vm._v("明细")]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(45, "sc"), attrs: { _i: 45 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(46, "sc"), attrs: { _i: 46 } },
                    [_vm._v("平均 / 峰值功率")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(47, "sc"), attrs: { _i: 47 } },
                    [
                      _vm._v(
                        _vm._$g(47, "t0-0") + " / " + _vm._$g(47, "t0-1") + " W"
                      ),
                    ]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(48, "sc"), attrs: { _i: 48 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(49, "sc"), attrs: { _i: 49 } },
                    [_vm._v("功率因数（设备 / 自算）")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(50, "sc"), attrs: { _i: 50 } },
                    [_vm._v(_vm._$g(50, "t0-0") + " / " + _vm._$g(50, "t0-1"))]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(51, "sc"), attrs: { _i: 51 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(52, "sc"), attrs: { _i: 52 } },
                    [_vm._v("采样点")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(53, "sc"), attrs: { _i: 53 } },
                    [
                      _vm._v(
                        _vm._$g(53, "t0-0") +
                          " 个（约 " +
                          _vm._$g(53, "t0-1") +
                          " 秒一个）"
                      ),
                    ]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(54, "sc"), attrs: { _i: 54 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(55, "sc"), attrs: { _i: 55 } },
                    [_vm._v("设备累计时长")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(56, "sc"), attrs: { _i: 56 } },
                    [_vm._v(_vm._$g(56, "t0-0"))]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(57, "sc"), attrs: { _i: 57 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(58, "sc"), attrs: { _i: 58 } },
                    [_vm._v("成功 / 失败帧")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(59, "sc"), attrs: { _i: 59 } },
                    [_vm._v(_vm._$g(59, "t0-0") + " / " + _vm._$g(59, "t0-1"))]
                  ),
                ],
                1
              ),
              _c(
                "uni-view",
                { staticClass: _vm._$g(60, "sc"), attrs: { _i: 60 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(61, "sc"), attrs: { _i: 61 } },
                    [_vm._v("断档")]
                  ),
                  _c(
                    "v-uni-text",
                    { class: _vm._$g(62, "c"), attrs: { _i: 62 } },
                    [_vm._v(_vm._$g(62, "t0-0"))]
                  ),
                ],
                1
              ),
              _vm._$g(63, "i")
                ? _c(
                    "uni-view",
                    { staticClass: _vm._$g(63, "sc"), attrs: { _i: 63 } },
                    [
                      _c(
                        "v-uni-text",
                        { staticClass: _vm._$g(64, "sc"), attrs: { _i: 64 } },
                        [_vm._v("坏行（已跳过）")]
                      ),
                      _c(
                        "v-uni-text",
                        { staticClass: _vm._$g(65, "sc"), attrs: { _i: 65 } },
                        [_vm._v(_vm._$g(65, "t0-0"))]
                      ),
                    ],
                    1
                  )
                : _vm._e(),
              _c(
                "uni-view",
                { staticClass: _vm._$g(66, "sc"), attrs: { _i: 66 } },
                [
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(67, "sc"), attrs: { _i: 67 } },
                    [_vm._v("采样间隔")]
                  ),
                  _c(
                    "v-uni-text",
                    { staticClass: _vm._$g(68, "sc"), attrs: { _i: 68 } },
                    [_vm._v(_vm._$g(68, "t0-0") + " 秒")]
                  ),
                ],
                1
              ),
            ],
            1
          ),
          _vm._$g(69, "i")
            ? _c(
                "uni-view",
                { staticClass: _vm._$g(69, "sc"), attrs: { _i: 69 } },
                [
                  _c(
                    "uni-view",
                    { staticClass: _vm._$g(70, "sc"), attrs: { _i: 70 } },
                    [
                      _c(
                        "v-uni-text",
                        { staticClass: _vm._$g(71, "sc"), attrs: { _i: 71 } },
                        [_vm._v("事件")]
                      ),
                      _c(
                        "v-uni-text",
                        { staticClass: _vm._$g(72, "sc"), attrs: { _i: 72 } },
                        [_vm._v(_vm._$g(72, "t0-0") + " 条")]
                      ),
                    ],
                    1
                  ),
                  _vm._l(_vm._$g(73, "f"), function (e, i, $20, $30) {
                    return _c(
                      "uni-view",
                      {
                        key: e,
                        staticClass: _vm._$g("73-" + $30, "sc"),
                        attrs: { _i: "73-" + $30 },
                      },
                      [
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g("74-" + $30, "sc"),
                            attrs: { _i: "74-" + $30 },
                          },
                          [_vm._v(_vm._$g("74-" + $30, "t0-0"))]
                        ),
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g("75-" + $30, "sc"),
                            attrs: { _i: "75-" + $30 },
                          },
                          [_vm._v(_vm._$g("75-" + $30, "t0-0"))]
                        ),
                        _c(
                          "v-uni-text",
                          {
                            staticClass: _vm._$g("76-" + $30, "sc"),
                            attrs: { _i: "76-" + $30 },
                          },
                          [_vm._v(_vm._$g("76-" + $30, "t0-0"))]
                        ),
                      ],
                      1
                    )
                  }),
                ],
                2
              )
            : _vm._e(),
          _c(
            "uni-view",
            { staticClass: _vm._$g(77, "sc"), attrs: { _i: 77 } },
            [
              _c(
                "uni-view",
                {
                  staticClass: _vm._$g(78, "sc"),
                  attrs: { _i: 78 },
                  on: {
                    click: function ($event) {
                      return _vm.$handleViewEvent($event)
                    },
                  },
                },
                [_vm._v("导出这个文件")]
              ),
              _c(
                "uni-view",
                {
                  staticClass: _vm._$g(79, "sc"),
                  attrs: { _i: 79 },
                  on: {
                    click: function ($event) {
                      return _vm.$handleViewEvent($event)
                    },
                  },
                },
                [_vm._v("文件在哪")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(80, "sc"), attrs: { _i: 80 } },
            [
              _vm._v(
                " 积分为梯形法累加，只跳过超过 2.5 倍采样间隔的断档；设备表只到 0.01 kWh，小功率跑几十分钟可能根本不跳格，所以偏差大不等于积分错。 "
              ),
            ]
          ),
        ],
        1
      )
    : _vm._e()
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 26 */
/*!**************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?vue&type=script&lang=js&mpType=page ***!
  \**************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/script.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./detail.vue?vue&type=script&lang=js&mpType=page */ 27);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 27 */
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?vue&type=script&lang=js&mpType=page ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = {
  data: function data() {
    return {
      wxsProps: {}
    };
  },
  components: {}
};
exports.default = _default;

/***/ }),
/* 28 */
/*!**********************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \**********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./detail.vue?vue&type=style&index=0&lang=css&mpType=page */ 29);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_detail_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 29 */
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./detail.vue?vue&type=style&index=0&lang=css&mpType=page */ 30);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader/lib/addStylesClient.js */ 11).default
var update = add("2b1328cf", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),
/* 30 */
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/records/detail.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/runtime/api.js */ 10);
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, "\n.page {\n\tmin-height: 100vh;\n\tbackground: #080b11;\n\tpadding: 20rpx 24rpx 60rpx;\n\tbox-sizing: border-box;\n}\n.head {\n\tpadding: 8rpx 8rpx 22rpx;\n}\n.h-name {\n\tdisplay: block;\n\tcolor: #e9f2ff;\n\tfont-size: 36rpx;\n\tfont-weight: bold;\n\tword-break: break-all;\n}\n.h-time {\n\tdisplay: block;\n\tcolor: #56657c;\n\tfont-size: 22rpx;\n\tmargin-top: 8rpx;\n}\n.warn-bar {\n\tbackground: #1d1a10;\n\tborder: 1rpx solid #3d3418;\n\tcolor: #c9a24a;\n\tfont-size: 20rpx;\n\tline-height: 1.6;\n\tpadding: 14rpx 18rpx;\n\tborder-radius: 12rpx;\n\tmargin-bottom: 16rpx;\n}\n.sum {\n\tdisplay: flex;\n\tmargin-bottom: 20rpx;\n}\n.s-item {\n\tflex: 1;\n\tbackground: #0e141d;\n\tborder-radius: 24rpx;\n\tpadding: 26rpx 20rpx;\n\tmargin-right: 16rpx;\n\tborder: 1rpx solid #161e2a;\n\ttext-align: center;\n}\n.s-item:last-child {\n\tmargin-right: 0;\n}\n.s-main {\n\tflex: 1.6;\n\tbackground: linear-gradient(135deg, #10241f, #0e1a22);\n\tborder-color: #1b3b35;\n}\n.s-line {\n\tdisplay: flex;\n\talign-items: baseline;\n\tjustify-content: center;\n}\n.s-v {\n\tcolor: #25e0b0;\n\tfont-size: 56rpx;\n\tfont-weight: bold;\n}\n.s-u {\n\tcolor: #25e0b0;\n\tfont-size: 24rpx;\n\tmargin-left: 8rpx;\n\topacity: 0.75;\n}\n.s-v-s {\n\tcolor: #dbe6f5;\n\tfont-size: 30rpx;\n\tfont-weight: bold;\n}\n.s-l {\n\tdisplay: block;\n\tcolor: #56657c;\n\tfont-size: 20rpx;\n\tmargin-top: 8rpx;\n}\n.card {\n\tbackground: #0e141d;\n\tborder-radius: 24rpx;\n\tpadding: 24rpx;\n\tmargin-bottom: 20rpx;\n\tborder: 1rpx solid #161e2a;\n}\n.card-hd {\n\tdisplay: flex;\n\talign-items: center;\n\tjustify-content: space-between;\n\tmargin-bottom: 16rpx;\n}\n.card-title {\n\tcolor: #dbe6f5;\n\tfont-size: 28rpx;\n\tfont-weight: bold;\n}\n.card-note {\n\tcolor: #56657c;\n\tfont-size: 22rpx;\n}\n.cv {\n\tbackground: #0c1119;\n\tborder-radius: 16rpx;\n}\n.kv {\n\tdisplay: flex;\n\tjustify-content: space-between;\n\tpadding: 12rpx 0;\n\tborder-bottom: 1rpx solid #131a24;\n}\n.k {\n\tcolor: #56657c;\n\tfont-size: 23rpx;\n\tflex: 0 0 300rpx;\n}\n.v {\n\tcolor: #a9bdd6;\n\tfont-size: 23rpx;\n\tflex: 1;\n\ttext-align: right;\n}\n.bad {\n\tcolor: #e0593a;\n}\n.ev {\n\tdisplay: flex;\n\talign-items: baseline;\n\tpadding: 10rpx 0;\n\tborder-bottom: 1rpx solid #131a24;\n}\n.ev-t {\n\tcolor: #56657c;\n\tfont-size: 21rpx;\n\twidth: 130rpx;\n}\n.ev-k {\n\tcolor: #c9a24a;\n\tfont-size: 21rpx;\n\twidth: 170rpx;\n}\n.ev-d {\n\tcolor: #7c8ba1;\n\tfont-size: 21rpx;\n\tflex: 1;\n}\n.btn-row {\n\tdisplay: flex;\n\tmargin-bottom: 16rpx;\n}\n.btn {\n\tflex: 1;\n\tbackground: #121a26;\n\tborder: 1rpx solid #1d2837;\n\tborder-radius: 14rpx;\n\tcolor: #a9bdd6;\n\tfont-size: 26rpx;\n\ttext-align: center;\n\tpadding: 22rpx 0;\n\tmargin-right: 16rpx;\n}\n.btn:last-child {\n\tmargin-right: 0;\n}\n.btn-primary {\n\tbackground: #17352e;\n\tborder-color: #1f574a;\n\tcolor: #25e0b0;\n}\n.hint {\n\tcolor: #3f4c5f;\n\tfont-size: 20rpx;\n\tline-height: 1.7;\n\tpadding: 4rpx 8rpx;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),
/* 31 */
/*!*****************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?mpType=page ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./settings.vue?vue&type=template&id=e4567b94&mpType=page */ 32);
/* harmony import */ var _settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./settings.vue?vue&type=script&lang=js&mpType=page */ 34);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _settings_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./settings.vue?vue&type=style&index=0&lang=css&mpType=page */ 36);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 14);

var renderjs





/* normalize component */

var component = Object(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__["default"],
  _settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"],
  _settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/settings/settings.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),
/* 32 */
/*!***********************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?vue&type=template&id=e4567b94&mpType=page ***!
  \***********************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./settings.vue?vue&type=template&id=e4567b94&mpType=page */ 33);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_filter_modules_template_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_template_id_e4567b94_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 33 */
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/filter-modules-template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?vue&type=template&id=e4567b94&mpType=page ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    "uni-view",
    { staticClass: _vm._$g(0, "sc"), attrs: { _i: 0 } },
    [
      _c(
        "uni-view",
        { staticClass: _vm._$g(1, "sc"), attrs: { _i: 1 } },
        [
          _c(
            "v-uni-text",
            { staticClass: _vm._$g(2, "sc"), attrs: { _i: 2 } },
            [_vm._v("关于电瞳")]
          ),
          _c("uni-view", { staticClass: _vm._$g(3, "sc"), attrs: { _i: 3 } }, [
            _vm._v(
              " 电瞳是一个独立于官方小程序的蓝牙计量插座客户端。官方小程序只能手动点刷新，这里可以按自定义间隔连续采样、画实时曲线、并把「设备累计电量」和「曲线积分电量」放在一起对照。 "
            ),
          ]),
          _c("uni-view", { staticClass: _vm._$g(4, "sc"), attrs: { _i: 4 } }, [
            _vm._v(
              " 协议全部由抓包逆推得到，未修改设备任何固件。读取是纯被动查询，清零命令带确认弹窗。 "
            ),
          ]),
        ],
        1
      ),
      _c(
        "uni-view",
        { staticClass: _vm._$g(5, "sc"), attrs: { _i: 5 } },
        [
          _c(
            "v-uni-text",
            { staticClass: _vm._$g(6, "sc"), attrs: { _i: 6 } },
            [_vm._v("协议速查")]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(7, "sc"), attrs: { _i: 7 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(8, "sc"), attrs: { _i: 8 } },
                [_vm._v("帧结构")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(9, "sc"), attrs: { _i: 9 } },
                [_vm._v("EC ED | len(2) | payload | CRC16(2)")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(10, "sc"), attrs: { _i: 10 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(11, "sc"), attrs: { _i: 11 } },
                [_vm._v("整帧混淆")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(12, "sc"), attrs: { _i: 12 } },
                [_vm._v("XOR key，key = MAC 六字节和 & 0xFF")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(13, "sc"), attrs: { _i: 13 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(14, "sc"), attrs: { _i: 14 } },
                [_vm._v("CRC16")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(15, "sc"), attrs: { _i: 15 } },
                [_vm._v("反射，init 0x012F，poly 0x3DF3")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(16, "sc"), attrs: { _i: 16 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(17, "sc"), attrs: { _i: 17 } },
                [_vm._v("payload 混淆")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(18, "sc"), attrs: { _i: 18 } },
                [_vm._v("每字节 XOR 0x8C")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(19, "sc"), attrs: { _i: 19 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(20, "sc"), attrs: { _i: 20 } },
                [_vm._v("数据帧校验")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(21, "sc"), attrs: { _i: 21 } },
                [_vm._v("b31 = 前 31 字节累加和")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(22, "sc"), attrs: { _i: 22 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(23, "sc"), attrs: { _i: 23 } },
                [_vm._v("读数命令")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(24, "sc"), attrs: { _i: 24 } },
                [_vm._v("payload 83 8B 83")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(25, "sc"), attrs: { _i: 25 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(26, "sc"), attrs: { _i: 26 } },
                [_vm._v("清零命令")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(27, "sc"), attrs: { _i: 27 } },
                [_vm._v("00 05 [k] [~k] 0F")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(28, "sc"), attrs: { _i: 28 } },
            [
              _vm._v(
                " 功能码 k：04 金额 / 05 时间 / 06 电量 / 07 全部。k 与它的反码之和恒为 0xFF，是设备自带的冗余校验。 "
              ),
            ]
          ),
        ],
        1
      ),
      _c(
        "uni-view",
        { staticClass: _vm._$g(29, "sc"), attrs: { _i: 29 } },
        [
          _c(
            "v-uni-text",
            { staticClass: _vm._$g(30, "sc"), attrs: { _i: 30 } },
            [_vm._v("字段映射")]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(31, "sc"), attrs: { _i: 31 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(32, "sc"), attrs: { _i: 32 } },
                [_vm._v("b5:b6")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(33, "sc"), attrs: { _i: 33 } },
                [_vm._v("累计电量 ÷ 100 → kWh（16 位，最大 655.35）")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(34, "sc"), attrs: { _i: 34 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(35, "sc"), attrs: { _i: 35 } },
                [_vm._v("b9:b10")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(36, "sc"), attrs: { _i: 36 } },
                [_vm._v("累计时长 → 分钟（16 位，最大 65535）")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(37, "sc"), attrs: { _i: 37 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(38, "sc"), attrs: { _i: 38 } },
                [_vm._v("b11:b12")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(39, "sc"), attrs: { _i: 39 } },
                [_vm._v("有功功率 ÷ 10 → W")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(40, "sc"), attrs: { _i: 40 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(41, "sc"), attrs: { _i: 41 } },
                [_vm._v("b13:b14")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(42, "sc"), attrs: { _i: 42 } },
                [_vm._v("电压 ÷ 10 → V")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(43, "sc"), attrs: { _i: 43 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(44, "sc"), attrs: { _i: 44 } },
                [_vm._v("b15:b16")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(45, "sc"), attrs: { _i: 45 } },
                [_vm._v("电流 ÷ 1000 → A")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(46, "sc"), attrs: { _i: 46 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(47, "sc"), attrs: { _i: 47 } },
                [_vm._v("b17")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(48, "sc"), attrs: { _i: 48 } },
                [_vm._v("功率因数 ÷ 100（实测 0.95）")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(49, "sc"), attrs: { _i: 49 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(50, "sc"), attrs: { _i: 50 } },
                [_vm._v("b18:b19")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(51, "sc"), attrs: { _i: 51 } },
                [_vm._v("告警功率 → W")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(52, "sc"), attrs: { _i: 52 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(53, "sc"), attrs: { _i: 53 } },
                [_vm._v("b20:b21")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(54, "sc"), attrs: { _i: 54 } },
                [_vm._v("恒为 0，已排除功率因数")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(55, "sc"), attrs: { _i: 55 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(56, "sc"), attrs: { _i: 56 } },
                [_vm._v("b22:b23")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(57, "sc"), attrs: { _i: 57 } },
                [_vm._v("电费单价 ÷ 100 → 元/度")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(58, "sc"), attrs: { _i: 58 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(59, "sc"), attrs: { _i: 59 } },
                [_vm._v("b27")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(60, "sc"), attrs: { _i: 60 } },
                [_vm._v("累计金额 ÷ 100 元（8 位，2.55 元回卷，派生量）")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(61, "sc"), attrs: { _i: 61 } },
            [
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(62, "sc"), attrs: { _i: 62 } },
                [_vm._v("b31")]
              ),
              _c(
                "v-uni-text",
                { staticClass: _vm._$g(63, "sc"), attrs: { _i: 63 } },
                [_vm._v("校验和")]
              ),
            ],
            1
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(64, "sc"), attrs: { _i: 64 } },
            [
              _vm._v(
                " 多字节字段均为大端。功率因数取设备上报的 b17，同时按 P÷(U×I) 现算一份做互检，两个值都进 CSV，谁也不算覆盖谁。 "
              ),
            ]
          ),
        ],
        1
      ),
      _c(
        "uni-view",
        { staticClass: _vm._$g(65, "sc"), attrs: { _i: 65 } },
        [
          _c(
            "v-uni-text",
            { staticClass: _vm._$g(66, "sc"), attrs: { _i: 66 } },
            [_vm._v("已知的坑")]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(67, "sc"), attrs: { _i: 67 } },
            [
              _vm._v(
                "设备计时是准的：实测 260 分对 261.9 分。「计时慢 25%」是早期只读 b10 得出的伪结论，已废弃。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(68, "sc"), attrs: { _i: 68 } },
            [
              _vm._v(
                "电量是 16 位的，b5 进位、b6 回卷。只取 b6 会在 655.35 kWh 后归零，也会在刚进位时读成 0.76 这种鬼数。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(69, "sc"), attrs: { _i: 69 } },
            [
              _vm._v(
                "累计金额只有 b27 一个字节，2.55 元就回卷，而且和「电量×单价」未必对得上，所以只当参考值展示。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(70, "sc"), attrs: { _i: 70 } },
            [
              _vm._v(
                "插座同一时刻只允许一个中心连接。手机连着时，电脑端的采集脚本会连不上，反之亦然。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(71, "sc"), attrs: { _i: 71 } },
            [
              _vm._v(
                "碳排放不是设备存的，是小程序用电量乘 0.785 算出来的，本 App 同样按此估算。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(72, "sc"), attrs: { _i: 72 } },
            [_vm._v("清零命令带确认弹窗，且已验证幂等，重复发送不会出错。")]
          ),
        ],
        1
      ),
      _c(
        "uni-view",
        { staticClass: _vm._$g(73, "sc"), attrs: { _i: 73 } },
        [
          _c(
            "v-uni-text",
            { staticClass: _vm._$g(74, "sc"), attrs: { _i: 74 } },
            [_vm._v("记录文件")]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(75, "sc"), attrs: { _i: 75 } },
            [
              _vm._v(
                "连上设备就自动开始记录，一条会话一个 CSV，存在应用私有目录 records/ 下。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(76, "sc"), attrs: { _i: 76 } },
            [
              _vm._v(
                "改名只改文件名，数据不搬家，所以同一个会话永远只有一个文件。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(77, "sc"), attrs: { _i: 77 } },
            [
              _vm._v(
                "每 5 个点或 10 秒落盘一次，中途断开、息屏、被杀，重连后接着往同一份里写。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(78, "sc"), attrs: { _i: 78 } },
            [
              _vm._v(
                "文件头 #EVEYE1 记设备 MAC 与开始时间；#EVENT 记断开、重连、清零；#STATE closed 表示这份已收尾。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(79, "sc"), attrs: { _i: 79 } },
            [
              _vm._v(
                "导出走「下载/电瞳/」，数据线插电脑就能拷；安卓 11 以后分区存储可能拦，失败会明确报错。"
              ),
            ]
          ),
        ],
        1
      ),
      _c(
        "uni-view",
        { staticClass: _vm._$g(80, "sc"), attrs: { _i: 80 } },
        [
          _c(
            "v-uni-text",
            { staticClass: _vm._$g(81, "sc"), attrs: { _i: 81 } },
            [_vm._v("使用提示")]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(82, "sc"), attrs: { _i: 82 } },
            [
              _vm._v(
                "首次使用请在手机系统里打开蓝牙，App 会申请扫描与连接权限。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(83, "sc"), attrs: { _i: 83 } },
            [
              _vm._v(
                "搜索时只显示广播名以 YUNM 开头的设备，避免被一堆耳机手环淹没。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(84, "sc"), attrs: { _i: 84 } },
            [
              _vm._v(
                "观察长时间曲线时建议打开「常亮」，否则息屏后系统可能限制蓝牙回调。"
              ),
            ]
          ),
          _c(
            "uni-view",
            { staticClass: _vm._$g(85, "sc"), attrs: { _i: 85 } },
            [
              _vm._v(
                "「诊断模式」会在 CSV 里多存一列原始帧，平时关着，排查问题时再开。"
              ),
            ]
          ),
        ],
        1
      ),
      _c("uni-view", { staticClass: _vm._$g(86, "sc"), attrs: { _i: 86 } }, [
        _vm._v("电瞳 WattEye 1.3.1 · 协议逆向 by 控控乐项目"),
      ]),
    ],
    1
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 34 */
/*!*****************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?vue&type=script&lang=js&mpType=page ***!
  \*****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/script.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./settings.vue?vue&type=script&lang=js&mpType=page */ 35);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_script_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_using_components_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 35 */
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/using-components.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?vue&type=script&lang=js&mpType=page ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = {
  data: function data() {
    return {
      wxsProps: {}
    };
  },
  components: {}
};
exports.default = _default;

/***/ }),
/* 36 */
/*!*************************************************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \*************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./settings.vue?vue&type=style&index=0&lang=css&mpType=page */ 37);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_settings_vue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 37 */
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./settings.vue?vue&type=style&index=0&lang=css&mpType=page */ 38);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader/lib/addStylesClient.js */ 11).default
var update = add("7810fbe0", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),
/* 38 */
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/pages/settings/settings.vue?vue&type=style&index=0&lang=css&mpType=page ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/runtime/api.js */ 10);
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, "\n.page {\n\tmin-height: 100vh;\n\tbackground: #080b11;\n\tpadding: 24rpx 24rpx 60rpx;\n\tbox-sizing: border-box;\n}\n.card {\n\tbackground: #0e141d;\n\tborder-radius: 24rpx;\n\tpadding: 24rpx;\n\tmargin-bottom: 20rpx;\n\tborder: 1rpx solid #161e2a;\n}\n.card-title {\n\tcolor: #dbe6f5;\n\tfont-size: 28rpx;\n\tfont-weight: bold;\n\tdisplay: block;\n\tmargin-bottom: 16rpx;\n}\n.kv {\n\tdisplay: flex;\n\tpadding: 10rpx 0;\n\tborder-bottom: 1rpx solid #121924;\n}\n.k {\n\twidth: 200rpx;\n\tcolor: #56657c;\n\tfont-size: 22rpx;\n\tflex-shrink: 0;\n}\n.v {\n\tcolor: #cfe0f5;\n\tfont-size: 22rpx;\n\tflex: 1;\n}\n.hint {\n\tcolor: #4c5a70;\n\tfont-size: 21rpx;\n\tline-height: 1.65;\n\tmargin-top: 14rpx;\n}\n.bullet {\n\tcolor: #6f7f96;\n\tfont-size: 22rpx;\n\tline-height: 1.65;\n\tmargin-top: 10rpx;\n\tpadding-left: 22rpx;\n\tposition: relative;\n}\n.bullet::before {\n\tcontent: '·';\n\tposition: absolute;\n\tleft: 6rpx;\n\tcolor: #25e0b0;\n}\n.ver {\n\ttext-align: center;\n\tcolor: #2f3a4a;\n\tfont-size: 20rpx;\n\tpadding: 24rpx 0;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ }),
/* 39 */
/*!******************************************************************************!*\
  !*** D:/Github/杂七杂八/控控乐/WattEye手机版/App.vue?vue&type=style&index=0&lang=css& ***!
  \******************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./App.vue?vue&type=style&index=0&lang=css& */ 40);
/* harmony import */ var _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_Aa11_HBuilderX_5_34_2026102909_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 40 */
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/App.vue?vue&type=style&index=0&lang=css& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./App.vue?vue&type=style&index=0&lang=css& */ 41);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader/lib/addStylesClient.js */ 11).default
var update = add("d78aa0ac", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),
/* 41 */
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/Github/杂七杂八/控控乐/WattEye手机版/App.vue?vue&type=style&index=0&lang=css& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../Aa11阿枭/免安装软件/HBuilderX.5.34.2026102909/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/runtime/api.js */ 10);
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, "\nbody {\n\tbackground-color: #080b11;\n\tcolor: #dbe6f5;\n\tfont-family: -apple-system, \"PingFang SC\", \"Helvetica Neue\", Helvetica, sans-serif;\n}\n", ""]);
// Exports
module.exports = exports;


/***/ })
/******/ ]);