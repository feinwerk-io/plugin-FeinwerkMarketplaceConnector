(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("CoreHome"), require("vue"));
	else if(typeof define === 'function' && define.amd)
		define(["CoreHome", ], factory);
	else if(typeof exports === 'object')
		exports["FeinwerkMarketplaceConnector"] = factory(require("CoreHome"), require("vue"));
	else
		root["FeinwerkMarketplaceConnector"] = factory(root["CoreHome"], root["Vue"]);
})((typeof self !== 'undefined' ? self : this), function(__WEBPACK_EXTERNAL_MODULE__19dc__, __WEBPACK_EXTERNAL_MODULE__8bbf__) {
return /******/ (function(modules) { // webpackBootstrap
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
/******/ 	__webpack_require__.p = "plugins/FeinwerkMarketplaceConnector/vue/dist/";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "fae3");
/******/ })
/************************************************************************/
/******/ ({

/***/ "19dc":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__19dc__;

/***/ }),

/***/ "8bbf":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__8bbf__;

/***/ }),

/***/ "fae3":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, "PluginsPage", function() { return /* reexport */ PluginsPage; });
__webpack_require__.d(__webpack_exports__, "PromoBanner", function() { return /* reexport */ PromoBanner; });

// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/setPublicPath.js
// This file is imported into lib/wc client bundles.

if (typeof window !== 'undefined') {
  var currentScript = window.document.currentScript
  if (false) { var getCurrentScript; }

  var src = currentScript && currentScript.src.match(/(.+\/)[^/]+\.js(\?.*)?$/)
  if (src) {
    __webpack_require__.p = src[1] // eslint-disable-line
  }
}

// Indicate to webpack that this file can be concatenated
/* harmony default export */ var setPublicPath = (null);

// EXTERNAL MODULE: external {"commonjs":"vue","commonjs2":"vue","root":"Vue"}
var external_commonjs_vue_commonjs2_vue_root_Vue_ = __webpack_require__("8bbf");

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/PluginsPage/PluginsPage.vue?vue&type=template&id=a533b718

const _hoisted_1 = ["data-tab"];
const _hoisted_2 = {
  class: "fwmc-head"
};
const _hoisted_3 = {
  key: 0,
  class: "fwmc-head-actions"
};
const _hoisted_4 = ["action"];
const _hoisted_5 = ["value"];
const _hoisted_6 = ["disabled"];
const _hoisted_7 = {
  key: 1,
  class: "fwmc-head-actions"
};
const _hoisted_8 = {
  key: 0,
  class: "fwmc-meta"
};
const _hoisted_9 = ["action"];
const _hoisted_10 = ["value"];
const _hoisted_11 = ["disabled"];
const _hoisted_12 = {
  key: 0,
  class: "fwmc-wp-note",
  role: "note"
};
const _hoisted_13 = {
  key: 0
};
const _hoisted_14 = {
  key: 1
};
const _hoisted_15 = ["href"];
const _hoisted_16 = {
  key: 0,
  class: "fwmc-connect"
};
const _hoisted_17 = ["action"];
const _hoisted_18 = ["value"];
const _hoisted_19 = ["disabled"];
const _hoisted_20 = {
  class: "fwmc-meta"
};
const _hoisted_21 = {
  key: 0
};
const _hoisted_22 = ["action"];
const _hoisted_23 = ["value"];
const _hoisted_24 = ["disabled"];
const _hoisted_25 = {
  class: "fwmc-meta"
};
const _hoisted_26 = ["href"];
const _hoisted_27 = {
  key: 2,
  class: "fwmc-browse-offer"
};
const _hoisted_28 = ["action"];
const _hoisted_29 = ["value"];
const _hoisted_30 = ["disabled"];
const _hoisted_31 = {
  class: "fwmc-meta"
};
const _hoisted_32 = {
  key: 1,
  class: "fwmc-public"
};
const _hoisted_33 = ["action"];
const _hoisted_34 = ["value"];
const _hoisted_35 = ["disabled"];
const _hoisted_36 = {
  key: 0,
  class: "fwmc-meta"
};
const _hoisted_37 = ["href"];
const _hoisted_38 = {
  key: 0,
  class: "fwmc-note",
  "aria-live": "polite"
};
const _hoisted_39 = {
  key: 1,
  class: "fwmc-selfupdate"
};
const _hoisted_40 = ["title"];
const _hoisted_41 = ["action"];
const _hoisted_42 = ["value"];
const _hoisted_43 = ["value"];
const _hoisted_44 = ["value"];
const _hoisted_45 = ["disabled"];
const _hoisted_46 = {
  key: 2,
  class: "fwmc-note"
};
const _hoisted_47 = {
  key: 3,
  class: "fwmc-note"
};
const _hoisted_48 = ["href"];
const _hoisted_49 = ["action"];
const _hoisted_50 = ["value"];
const _hoisted_51 = {
  type: "submit",
  class: "btn fwmc-primary"
};
const _hoisted_52 = {
  key: 3,
  class: "fwmc-note-more"
};
const _hoisted_53 = ["href"];
const _hoisted_54 = {
  class: "fwmc-tabs"
};
const _hoisted_55 = ["href", "aria-current"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_BrowseGrid = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("BrowseGrid");
  const _component_NewTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("NewTab");
  const _component_TaskList = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("TaskList");
  const _component_StarterCard = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("StarterCard");
  const _component_PromoBanner = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PromoBanner");
  const _component_LicenseTable = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("LicenseTable");
  const _component_ManageTable = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ManageTable");
  const _component_FeedbackBar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeedbackBar");
  const _component_DetailModal = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("DetailModal");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: "fwmc",
    "data-tab": _ctx.tab
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h2", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_MenuTitle')), 1)]), !_ctx.isConnected && _ctx.browseInfo.loaded && !_ctx.isWordPress ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("form", {
    method: "post",
    action: _ctx.connectUrl,
    onSubmit: _cache[0] || (_cache[0] = $event => _ctx.onFormSubmit($event, 'connect'))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.formNonce
  }, null, 8, _hoisted_5), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "submit",
    class: "btn btn-outline",
    disabled: _ctx.busyForm === 'connect'
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectButton')), 9, _hoisted_6)], 40, _hoisted_4)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.isConnected ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_7, [_ctx.lastUpdated ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Updated', _ctx.formatMoment(_ctx.lastUpdated))), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("form", {
    method: "post",
    action: _ctx.refreshUrl,
    onSubmit: _cache[1] || (_cache[1] = $event => _ctx.onFormSubmit($event, 'refresh'))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.formNonce
  }, null, 8, _hoisted_10), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "submit",
    class: "btn btn-outline",
    disabled: _ctx.busyForm === 'refresh'
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.busyForm === 'refresh' ? _ctx.translate('FeinwerkMarketplaceConnector_Working') : _ctx.translate('FeinwerkMarketplaceConnector_Refresh')), 9, _hoisted_11)], 40, _hoisted_9)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.wordpress && _ctx.wordpress.detected ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_12, [_ctx.wordpress.available && _ctx.wordpress.available.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_WordPressMode')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_WordPressNote')), 1)), _ctx.wordpressMarketplaceUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 2,
    href: _ctx.wordpressMarketplaceUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_WordPressMarketplace')), 9, _hoisted_15)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.isConnected ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [!_ctx.browseInfo.loaded || _ctx.isWordPress ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_16, [!_ctx.isWordPress ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_StartTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_StartIntro')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("form", {
    method: "post",
    action: _ctx.browseInfo.url,
    onSubmit: _cache[2] || (_cache[2] = $event => _ctx.onFormSubmit($event, 'browse'))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.formNonce
  }, null, 8, _hoisted_18), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "submit",
    class: "btn fwmc-primary",
    disabled: _ctx.busyForm === 'browse'
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(_ctx.busyForm === 'browse' ? 'FeinwerkMarketplaceConnector_Working' : 'FeinwerkMarketplaceConnector_BrowseButton')), 9, _hoisted_19)], 40, _hoisted_17), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", _hoisted_20, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_BrowseHint')), 1)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectIntro')), 1)], 64)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({
      'fwmc-browse-offer': !_ctx.isWordPress
    })
  }, [!_ctx.isWordPress ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_21, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_StartAccount')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("form", {
    method: "post",
    action: _ctx.connectUrl,
    onSubmit: _cache[3] || (_cache[3] = $event => _ctx.onFormSubmit($event, 'connect'))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.formNonce
  }, null, 8, _hoisted_23), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "submit",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(_ctx.isWordPress ? 'btn fwmc-primary' : 'btn btn-outline'),
    disabled: _ctx.busyForm === 'connect'
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectButton')), 11, _hoisted_24)], 40, _hoisted_22), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", _hoisted_25, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectManual')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.settingsUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectManualLink')), 9, _hoisted_26)])], 2), _ctx.isWordPress && !_ctx.browseInfo.loaded ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_27, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("form", {
    method: "post",
    action: _ctx.browseInfo.url,
    onSubmit: _cache[4] || (_cache[4] = $event => _ctx.onFormSubmit($event, 'browse'))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.formNonce
  }, null, 8, _hoisted_29), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "submit",
    class: "btn btn-outline",
    disabled: _ctx.busyForm === 'browse'
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(_ctx.busyForm === 'browse' ? 'FeinwerkMarketplaceConnector_Working' : 'FeinwerkMarketplaceConnector_BrowseButton')), 9, _hoisted_30)], 40, _hoisted_28), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", _hoisted_31, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_BrowseHint')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.browseInfo.loaded ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_32, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(_ctx.isWordPress ? 'FeinwerkMarketplaceConnector_BrowseIntroWordPress' : 'FeinwerkMarketplaceConnector_BrowseIntro')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_BrowseGrid, {
    rows: _ctx.browseRows,
    browsing: "",
    onOpen: _cache[6] || (_cache[6] = $event => _ctx.isWordPress ? _ctx.openStorePage($event) : _ctx.openDetail($event))
  }, {
    count: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" · " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Updated', _ctx.formatMoment(_ctx.browseInfo.fetchedAt))) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("form", {
      method: "post",
      action: _ctx.browseInfo.url,
      onSubmit: _cache[5] || (_cache[5] = $event => _ctx.onFormSubmit($event, 'browse'))
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      type: "hidden",
      name: "nonce",
      value: _ctx.formNonce
    }, null, 8, _hoisted_34), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "submit",
      class: "fwmc-textbtn",
      disabled: _ctx.busyForm === 'browse'
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(_ctx.busyForm === 'browse' ? 'FeinwerkMarketplaceConnector_Working' : 'FeinwerkMarketplaceConnector_BrowseRefresh')), 9, _hoisted_35)], 40, _hoisted_33)]),
    _: 1
  }, 8, ["rows"]), !_ctx.isWordPress ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_36, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectManual')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.settingsUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectManualLink')), 9, _hoisted_37)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 2
  }, [_ctx.stateChanged ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_38, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_StateChanged')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: "",
    onClick: _cache[7] || (_cache[7] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])((...args) => _ctx.reload && _ctx.reload(...args), ["prevent"]))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_StateReload')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.selfUpdate && !_ctx.hasTask('self_update') ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_39, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_SelfUpdateAvailable', _ctx.selfUpdate.installedVersion, _ctx.selfUpdate.latestVersion)), 1), _ctx.isWordPress ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    key: 0,
    class: "fwmc-badge fwmc-status--not_installed fwmc-wp-action",
    title: _ctx.translate('FeinwerkMarketplaceConnector_WordPressDelay')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_WordPressUpdateTo', _ctx.selfUpdate.latestVersion)), 9, _hoisted_40)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
    key: 1,
    method: "post",
    action: _ctx.updateUrl,
    onSubmit: _cache[8] || (_cache[8] = $event => _ctx.onFormSubmit($event, 'self'))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.formNonce
  }, null, 8, _hoisted_42), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "slug",
    value: _ctx.selfUpdate.slug
  }, null, 8, _hoisted_43), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "version",
    value: _ctx.selfUpdate.latestVersion
  }, null, 8, _hoisted_44), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "submit",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(_ctx.tab === 'verwaltung' ? 'btn btn-outline' : 'btn fwmc-primary'),
    disabled: _ctx.busyForm === 'self'
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.busyForm === 'self' ? _ctx.translate('FeinwerkMarketplaceConnector_Working') : _ctx.translate('FeinwerkMarketplaceConnector_UpdateTo', _ctx.selfUpdate.latestVersion)), 11, _hoisted_45)], 40, _hoisted_41))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.isInternetOff ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_46, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_InternetOffNote')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.refreshError && !_ctx.hasTask(`connection_${_ctx.refreshErrorKind}`) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_47, [_ctx.refreshErrorKind === 'offline' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_OfflineNote')) + " ", 1), _ctx.safeOfflineDocsUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.safeOfflineDocsUrl,
    target: "_blank",
    rel: "noreferrer noopener"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_OfflineLink')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, _hoisted_48)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(_ctx.refreshErrorKind === 'auth' ? 'FeinwerkMarketplaceConnector_AuthErrorNote' : 'FeinwerkMarketplaceConnector_CachedNote')), 1)], 64)), _ctx.refreshErrorKind === 'auth' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
    key: 2,
    method: "post",
    action: _ctx.connectUrl,
    class: "fwmc-note-action"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.formNonce
  }, null, 8, _hoisted_50), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", _hoisted_51, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectAgain')), 1)], 8, _hoisted_49)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.refreshErrorKind === 'auth' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_52, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectManual')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.settingsUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectManualLink')), 9, _hoisted_53)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", _hoisted_54, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.tabs, t => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: t.id,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({
        active: _ctx.tab === t.id
      })
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      href: t.url,
      "aria-current": _ctx.tab === t.id ? 'page' : undefined
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(t.label)), 1), t.id === 'aufgaben' && _ctx.actionItems.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" (" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.actionItems.length) + ")", 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, _hoisted_55)], 2);
  }), 128))]), _ctx.tab === 'aufgaben' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TaskList, {
    key: 4,
    items: _ctx.actionItems,
    rows: _ctx.rows,
    nonce: _ctx.formNonce,
    "update-url": _ctx.updateUrl,
    "claim-url": _ctx.claimUrl,
    "buy-url": _ctx.buyUrl,
    "connect-url": _ctx.connectUrl,
    "switch-now-url": _ctx.switchNowUrl,
    "account-url": _ctx.accountUrl,
    "offline-docs-url": _ctx.safeOfflineDocsUrl,
    "discover-url": _ctx.discoverUrl,
    "settings-url": _ctx.settingsUrl,
    "console-command": _ctx.consoleCommand,
    "licensing-available": _ctx.licensingOn,
    "self-slug": _ctx.selfSlug,
    "batch-nonce": _ctx.batchNonce,
    "batch-update-url": _ctx.batchUpdateUrl,
    "batch-finish-url": _ctx.batchFinishUrl,
    onOpen: _ctx.openDetail
  }, null, 8, ["items", "rows", "nonce", "update-url", "claim-url", "buy-url", "connect-url", "switch-now-url", "account-url", "offline-docs-url", "discover-url", "settings-url", "console-command", "licensing-available", "self-slug", "batch-nonce", "batch-update-url", "batch-finish-url", "onOpen"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.tab === 'entdecken' && _ctx.starter ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_StarterCard, {
    key: 5,
    starter: _ctx.starter,
    "install-url": _ctx.installUrl,
    nonce: _ctx.formNonce
  }, null, 8, ["starter", "install-url", "nonce"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.tab === 'entdecken' && _ctx.promo ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PromoBanner, {
    key: 6,
    promo: _ctx.promo,
    inline: "",
    onOpen: _ctx.openDetail
  }, null, 8, ["promo", "onOpen"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.tab === 'entdecken' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_BrowseGrid, {
    key: 7,
    rows: _ctx.browseRows,
    onOpen: _ctx.openDetail
  }, null, 8, ["rows", "onOpen"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.tab === 'lizenzen' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseTable, {
    key: 8,
    rows: _ctx.browseRows,
    nonce: _ctx.formNonce,
    "claim-url": _ctx.claimUrl,
    "buy-url": _ctx.buyUrl,
    "trial-url": _ctx.trialUrl,
    "account-url": _ctx.accountUrl,
    "licensing-available": _ctx.licensingOn,
    onOpen: _ctx.openDetail
  }, null, 8, ["rows", "nonce", "claim-url", "buy-url", "trial-url", "account-url", "licensing-available", "onOpen"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.tab === 'verwaltung' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_ManageTable, {
    key: 9,
    rows: _ctx.rows,
    nonce: _ctx.formNonce,
    "install-url": _ctx.installUrl,
    "update-url": _ctx.updateUrl,
    "activate-url": _ctx.activateUrl,
    "db-held": _ctx.dbHeld,
    "token-rejected": !!_ctx.refreshError && _ctx.refreshErrorKind === 'auth',
    "claim-url": _ctx.claimUrl,
    "buy-url": _ctx.buyUrl,
    "trial-url": _ctx.trialUrl,
    "licensing-available": _ctx.licensingOn,
    "self-slug": _ctx.selfSlug,
    "batch-nonce": _ctx.batchNonce,
    "batch-update-url": _ctx.batchUpdateUrl,
    "batch-finish-url": _ctx.batchFinishUrl
  }, null, 8, ["rows", "nonce", "install-url", "update-url", "activate-url", "db-held", "token-rejected", "claim-url", "buy-url", "trial-url", "licensing-available", "self-slug", "batch-nonce", "batch-update-url", "batch-finish-url"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FeedbackBar, {
    key: _ctx.feedbackTopic,
    topic: _ctx.feedbackTopic,
    question: _ctx.translate(`FeinwerkMarketplaceConnector_FeedbackQuestion_${_ctx.feedbackTopic}`),
    nonce: _ctx.formNonce,
    feedback: _ctx.feedback
  }, null, 8, ["topic", "question", "nonce", "feedback"]))], 64)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_DetailModal, {
    slug: _ctx.detailSlug || undefined,
    row: _ctx.detailRow,
    nonce: _ctx.formNonce,
    "install-url": _ctx.installUrl,
    "update-url": _ctx.updateUrl,
    "activate-url": _ctx.activateUrl,
    "claim-url": _ctx.claimUrl,
    "buy-url": _ctx.buyUrl,
    "trial-url": _ctx.trialUrl,
    "licensing-available": _ctx.licensingOn,
    notice: _ctx.detailSlug && _ctx.detailSlug === _ctx.openSlug ? _ctx.pageNotice : null,
    "connect-url": _ctx.connectUrl,
    connected: _ctx.isConnected,
    "account-url": _ctx.accountUrl,
    "internet-off": _ctx.isInternetOff,
    onClose: _ctx.closeDetail,
    onOutdated: _ctx.reopen
  }, null, 8, ["slug", "row", "nonce", "install-url", "update-url", "activate-url", "claim-url", "buy-url", "trial-url", "licensing-available", "notice", "connect-url", "connected", "account-url", "internet-off", "onClose", "onOutdated"])], 8, _hoisted_1);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PluginsPage/PluginsPage.vue?vue&type=template&id=a533b718

// EXTERNAL MODULE: external "CoreHome"
var external_CoreHome_ = __webpack_require__("19dc");

// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/actionContext.ts
// Where the admin is on the Feinwerk Plugins screen. Every action form sends it right before it
// goes out (fwmc_tab, fwmc_return_open), so the server brings them back to the same tab and plugin
// window (Controller::backToScreen).
const TAB_MANAGE = 'verwaltung';
// The tab the screen shows (PluginsPage sets data-tab; one action per tab since 5.1.0).
function currentTab() {
  const page = document.querySelector('.fwmc[data-tab]');
  return page ? String(page.dataset.tab || '') : '';
}
function setField(form, name, value) {
  let input = form.querySelector(`input[name="${name}"]`);
  if (!input) {
    input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    form.appendChild(input);
  }
  input.value = value;
}
// returnOpen: the plugin whose window the form sits in, '' outside a window.
function addActionContext(form, returnOpen = '') {
  setField(form, 'fwmc_tab', currentTab());
  setField(form, 'fwmc_return_open', returnOpen);
}
// One action at a time on the whole screen: the forms share one nonce, so a second form sent before
// the page changes would end in Matomo's security-check error. Reset by leaving the page (a page
// restored from the browser's back cache reloads, PluginsPage).
let sent = false;
// Whether this page has sent an action (the page is about to change).
function submitted() {
  return sent;
}
function claimSubmit() {
  if (sent) {
    return false;
  }
  sent = true;
  return true;
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/ManageTable/ManageTable.vue?vue&type=template&id=284c6c7a

const ManageTablevue_type_template_id_284c6c7a_hoisted_1 = {
  class: "fwmc-manage"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_2 = {
  class: "fwmc-tablewrap"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_3 = {
  class: "fwmc-table entityTable"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_4 = {
  key: 0,
  class: "fwmc-select"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_5 = ["checked", "aria-label"];
const ManageTablevue_type_template_id_284c6c7a_hoisted_6 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, null, -1);
const ManageTablevue_type_template_id_284c6c7a_hoisted_7 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, null, -1);
const ManageTablevue_type_template_id_284c6c7a_hoisted_8 = {
  key: 0,
  class: "fwmc-group"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_9 = ["colspan"];
const ManageTablevue_type_template_id_284c6c7a_hoisted_10 = {
  key: 0,
  class: "fwmc-select"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_11 = {
  key: 0
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_12 = ["value", "aria-label"];
const ManageTablevue_type_template_id_284c6c7a_hoisted_13 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, null, -1);
const ManageTablevue_type_template_id_284c6c7a_hoisted_14 = {
  class: "fwmc-col-plugin"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_15 = {
  class: "fwmc-plugin-cell"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_16 = {
  class: "fwmc-avatar",
  "aria-hidden": "true"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_17 = {
  class: "fwmc-name"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_18 = ["title"];
const ManageTablevue_type_template_id_284c6c7a_hoisted_19 = ["href"];
const ManageTablevue_type_template_id_284c6c7a_hoisted_20 = {
  key: 0,
  class: "fwmc-badge fwmc-badge--trial"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_21 = {
  key: 1,
  class: "fwmc-badge fwmc-badge--license-ok"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_22 = {
  key: 2,
  class: "fwmc-badge fwmc-badge--license-missing"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_23 = {
  key: 3,
  class: "fwmc-badge fwmc-badge--license-missing"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_24 = {
  key: 4,
  class: "fwmc-badge fwmc-badge--license-missing"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_25 = {
  key: 5,
  class: "fwmc-meta"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_26 = {
  key: 6
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_27 = {
  class: "fwmc-version"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_28 = ["title"];
const ManageTablevue_type_template_id_284c6c7a_hoisted_29 = ["title"];
const ManageTablevue_type_template_id_284c6c7a_hoisted_30 = ["title"];
const ManageTablevue_type_template_id_284c6c7a_hoisted_31 = {
  key: 2,
  class: "fwmc-actions"
};
const ManageTablevue_type_template_id_284c6c7a_hoisted_32 = ["href", "title"];
const ManageTablevue_type_template_id_284c6c7a_hoisted_33 = ["title"];
const ManageTablevue_type_template_id_284c6c7a_hoisted_34 = {
  key: 5,
  class: "fwmc-meta"
};
function ManageTablevue_type_template_id_284c6c7a_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_BatchUpdate = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("BatchUpdate");
  const _component_NewTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("NewTab");
  const _component_InstallForm = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("InstallForm");
  const _component_LicenseActions = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("LicenseActions");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", ManageTablevue_type_template_id_284c6c7a_hoisted_1, [_ctx.batchShown ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_BatchUpdate, {
    key: 0,
    candidates: _ctx.batchCandidates,
    quiet: _ctx.tokenRejected,
    selected: _ctx.selected,
    nonce: _ctx.batchNonce,
    "update-url": _ctx.batchUpdateUrl,
    "finish-url": _ctx.batchFinishUrl
  }, null, 8, ["candidates", "quiet", "selected", "nonce", "update-url", "finish-url"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", ManageTablevue_type_template_id_284c6c7a_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", ManageTablevue_type_template_id_284c6c7a_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [_ctx.batchCandidates.length > 1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("th", ManageTablevue_type_template_id_284c6c7a_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "checkbox",
    checked: _ctx.allSelected,
    "aria-label": _ctx.translate('FeinwerkMarketplaceConnector_BatchSelectAll'),
    onChange: _cache[0] || (_cache[0] = (...args) => _ctx.toggleAll && _ctx.toggleAll(...args))
  }, null, 40, ManageTablevue_type_template_id_284c6c7a_hoisted_5), ManageTablevue_type_template_id_284c6c7a_hoisted_6])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ColumnPlugin')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ColumnLicense')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ColumnVersion')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ColumnStatus')), 1), ManageTablevue_type_template_id_284c6c7a_hoisted_7])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.groups, group => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: group.key
    }, [group.heading ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", ManageTablevue_type_template_id_284c6c7a_hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", {
      colspan: _ctx.columnCount,
      scope: "rowgroup"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(group.heading), 9, ManageTablevue_type_template_id_284c6c7a_hoisted_9)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(group.rows, row => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
        key: row.slug
      }, [_ctx.batchCandidates.length > 1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", ManageTablevue_type_template_id_284c6c7a_hoisted_10, [_ctx.canBatch(row) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("label", ManageTablevue_type_template_id_284c6c7a_hoisted_11, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.selected = $event),
        type: "checkbox",
        value: row.slug,
        "aria-label": _ctx.translate('FeinwerkMarketplaceConnector_BatchSelect', row.displayName)
      }, null, 8, ManageTablevue_type_template_id_284c6c7a_hoisted_12), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelCheckbox"], _ctx.selected]]), ManageTablevue_type_template_id_284c6c7a_hoisted_13])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", ManageTablevue_type_template_id_284c6c7a_hoisted_14, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", ManageTablevue_type_template_id_284c6c7a_hoisted_15, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", ManageTablevue_type_template_id_284c6c7a_hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.monogram(row.displayName)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", ManageTablevue_type_template_id_284c6c7a_hoisted_17, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.displayName), 1), row.description ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
        key: 0,
        class: "fwmc-desc",
        title: row.description
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.description), 9, ManageTablevue_type_template_id_284c6c7a_hoisted_18)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), row.url ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
        key: 1,
        href: row.url,
        target: "_blank",
        rel: "noreferrer noopener",
        class: "fwmc-learn"
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_LearnMore')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, ManageTablevue_type_template_id_284c6c7a_hoisted_19)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [row.license && _ctx.trialText(row) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ManageTablevue_type_template_id_284c6c7a_hoisted_20, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.trialText(row)), 1)) : row.license ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ManageTablevue_type_template_id_284c6c7a_hoisted_21, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_LicenseActive')) + " ", 1), row.license.valid_until ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 0
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" · " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_LicenseUntil', _ctx.formatDay(row.license.valid_until))), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : row.trial && row.trial.state === 'paused' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ManageTablevue_type_template_id_284c6c7a_hoisted_22, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_TrialPaused')), 1)) : row.needsLicense && row.trialEndedOn ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ManageTablevue_type_template_id_284c6c7a_hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_TrialEnded', _ctx.formatDay(row.trialEndedOn))), 1)) : row.needsLicense ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ManageTablevue_type_template_id_284c6c7a_hoisted_24, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_NoLicense')), 1)) : row.tier !== 'paid' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ManageTablevue_type_template_id_284c6c7a_hoisted_25, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tierLabel(row.tier)), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ManageTablevue_type_template_id_284c6c7a_hoisted_26, "-"))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", ManageTablevue_type_template_id_284c6c7a_hoisted_27, [row.installedVersion ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 0
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.installedVersion), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), row.installedVersion && row.status === 'update_available' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 1
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" → ")], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !row.installedVersion || row.status === 'update_available' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 2
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.latestVersion || '-'), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), row.beta ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
        key: 3,
        class: "fwmc-badge fwmc-badge--beta",
        title: _ctx.translate('FeinwerkMarketplaceConnector_BetaHint')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Beta')), 9, ManageTablevue_type_template_id_284c6c7a_hoisted_28)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [row.switching ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
        key: 0,
        class: "fwmc-badge fwmc-status--not_installed",
        title: _ctx.translate('FeinwerkMarketplaceConnector_SwitchingHint')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Switching')), 9, ManageTablevue_type_template_id_284c6c7a_hoisted_29)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
        key: 1,
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwmc-badge", 'fwmc-status--' + row.status])
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.statusLabel(row.status)), 3)), row.inactive ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
        key: 2,
        class: "fwmc-badge fwmc-status--inactive",
        title: _ctx.translate('FeinwerkMarketplaceConnector_StatusInactiveHint')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_StatusInactive')), 9, ManageTablevue_type_template_id_284c6c7a_hoisted_30)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [_ctx.actionFor(row) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_InstallForm, {
        key: 0,
        "action-url": _ctx.actionUrl(row),
        nonce: _ctx.nonce,
        slug: row.slug,
        version: row.latestVersion || '',
        label: _ctx.actionFor(row) || '',
        "plugin-name": row.displayName,
        "is-update": row.status === 'update_available',
        quiet: _ctx.tokenRejected || _ctx.batchShown || row.status !== 'update_available',
        "db-change": row.dbChange || null,
        held: _ctx.dbHeld.includes(row.slug) && row.status === 'update_available'
      }, null, 8, ["action-url", "nonce", "slug", "version", "label", "plugin-name", "is-update", "quiet", "db-change", "held"])) : _ctx.licensingAvailable && row.licenseClaimable ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
        key: 1,
        kind: "claim",
        url: _ctx.claimUrl,
        nonce: _ctx.nonce,
        slug: row.slug,
        quiet: _ctx.tokenRejected
      }, null, 8, ["url", "nonce", "slug", "quiet"])) : _ctx.canBuy(row) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", ManageTablevue_type_template_id_284c6c7a_hoisted_31, [row.trialAvailable && _ctx.trialUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
        key: 0,
        kind: "trial",
        url: _ctx.trialUrl,
        nonce: _ctx.nonce,
        slug: row.slug
      }, null, 8, ["url", "nonce", "slug"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_LicenseActions, {
        kind: "buy",
        url: _ctx.buyUrl,
        nonce: _ctx.nonce,
        slug: row.slug,
        quiet: _ctx.quietBuy(row, !!_ctx.trialUrl)
      }, null, 8, ["url", "nonce", "slug", "quiet"])])) : row.inactive && _ctx.activateUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
        key: 3,
        class: "btn fwmc-primary",
        href: _ctx.activateLink(_ctx.activateUrl, row.slug),
        title: _ctx.translate('FeinwerkMarketplaceConnector_StatusInactiveHint')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Activate')), 9, ManageTablevue_type_template_id_284c6c7a_hoisted_32)) : row.devCheckout && row.status === 'update_available' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
        key: 4,
        class: "fwmc-badge fwmc-status--not_installed",
        title: _ctx.translate('FeinwerkMarketplaceConnector_DevCheckoutHint')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DevCheckout')), 9, ManageTablevue_type_template_id_284c6c7a_hoisted_33)) : !row.latestVersion ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ManageTablevue_type_template_id_284c6c7a_hoisted_34, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_NoVersionYet')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]);
    }), 128))], 64);
  }), 128))])])])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/ManageTable/ManageTable.vue?vue&type=template&id=284c6c7a

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/InstallForm/InstallForm.vue?vue&type=template&id=3ad33a5e

const InstallFormvue_type_template_id_3ad33a5e_hoisted_1 = ["title"];
const InstallFormvue_type_template_id_3ad33a5e_hoisted_2 = ["action"];
const InstallFormvue_type_template_id_3ad33a5e_hoisted_3 = ["value"];
const InstallFormvue_type_template_id_3ad33a5e_hoisted_4 = ["value"];
const InstallFormvue_type_template_id_3ad33a5e_hoisted_5 = ["value"];
const InstallFormvue_type_template_id_3ad33a5e_hoisted_6 = {
  key: 0,
  type: "hidden",
  name: "activate",
  value: "0"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_7 = ["value"];
const InstallFormvue_type_template_id_3ad33a5e_hoisted_8 = ["disabled", "aria-busy"];
const InstallFormvue_type_template_id_3ad33a5e_hoisted_9 = ["title"];
const InstallFormvue_type_template_id_3ad33a5e_hoisted_10 = ["aria-label"];
const InstallFormvue_type_template_id_3ad33a5e_hoisted_11 = {
  class: "fwmc-dbdialog-head"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_12 = {
  key: 0,
  "aria-hidden": "true"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_13 = {
  class: "fwmc-dbdialog-body"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_14 = {
  class: "fwmc-dbdialog-plugin"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_15 = {
  key: 0
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_16 = {
  key: 0
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_17 = {
  key: 1
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_18 = {
  key: 2
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_19 = {
  key: 3
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_20 = {
  class: "fwmc-dbdialog-duration"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_21 = {
  key: 1,
  class: "fwmc-dbdialog-large"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_22 = {
  key: 0
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_23 = {
  key: 1
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_24 = {
  class: "fwmc-dbdialog-ack"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_25 = {
  key: 2,
  class: "fwmc-dbdialog-option"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_26 = {
  class: "fwmc-dbdialog-ack"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_27 = {
  key: 0
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_28 = {
  key: 3,
  class: "fwmc-meta"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_29 = {
  class: "fwmc-dbdialog-actions"
};
const InstallFormvue_type_template_id_3ad33a5e_hoisted_30 = ["disabled"];
function InstallFormvue_type_template_id_3ad33a5e_render(_ctx, _cache, $props, $setup, $data, $options) {
  return _ctx.wordpressElsewhere ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    key: 0,
    class: "fwmc-badge fwmc-status--not_installed fwmc-wp-action",
    title: _ctx.wordpressHint
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.wordpressLabel), 9, InstallFormvue_type_template_id_3ad33a5e_hoisted_1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
    key: 1,
    method: "post",
    action: _ctx.actionUrl,
    class: "fwmc-install",
    ref: "form",
    onSubmit: _cache[6] || (_cache[6] = (...args) => _ctx.onSubmit && _ctx.onSubmit(...args))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.nonce
  }, null, 8, InstallFormvue_type_template_id_3ad33a5e_hoisted_3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "slug",
    value: _ctx.slug
  }, null, 8, InstallFormvue_type_template_id_3ad33a5e_hoisted_4), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "version",
    value: _ctx.version
  }, null, 8, InstallFormvue_type_template_id_3ad33a5e_hoisted_5), _ctx.activateOnConsole ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("input", InstallFormvue_type_template_id_3ad33a5e_hoisted_6)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.then ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("input", {
    key: 1,
    type: "hidden",
    name: "fwmc_then",
    value: _ctx.then
  }, null, 8, InstallFormvue_type_template_id_3ad33a5e_hoisted_7)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "submit",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(_ctx.quiet ? 'btn btn-outline' : 'btn fwmc-primary'),
    disabled: _ctx.busy,
    "aria-busy": _ctx.busy,
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.onClick && _ctx.onClick(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.busy ? _ctx.translate('FeinwerkMarketplaceConnector_Working') : _ctx.label), 11, InstallFormvue_type_template_id_3ad33a5e_hoisted_8), _ctx.dbChange || _ctx.held ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    key: 2,
    class: "fwmc-badge fwmc-badge--dbwarn",
    title: _ctx.badgeHint
  }, " ⚠ " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DbHeld')), 9, InstallFormvue_type_template_id_3ad33a5e_hoisted_9)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Teleport"], {
    to: "body"
  }, [_ctx.confirming ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    ref: "dialog",
    class: "fwmc fwmc-dbdialog",
    role: "alertdialog",
    "aria-modal": "true",
    "aria-label": _ctx.title,
    onClick: _cache[5] || (_cache[5] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.confirming = false, ["self"]))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwmc-dbdialog-box", {
      'fwmc-dbdialog-box--light': !_ctx.serious
    }])
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", InstallFormvue_type_template_id_3ad33a5e_hoisted_11, [_ctx.serious ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", InstallFormvue_type_template_id_3ad33a5e_hoisted_12, "⚠")) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.title), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", InstallFormvue_type_template_id_3ad33a5e_hoisted_13, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", InstallFormvue_type_template_id_3ad33a5e_hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.pluginName || _ctx.slug) + " " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.version), 1), _ctx.dbChange ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", InstallFormvue_type_template_id_3ad33a5e_hoisted_15, [_ctx.dbChange.migrations.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", InstallFormvue_type_template_id_3ad33a5e_hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.migrationsText), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.dbChange.columns.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", InstallFormvue_type_template_id_3ad33a5e_hoisted_17, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.columnsText), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.changedColumns.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", InstallFormvue_type_template_id_3ad33a5e_hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.changedText), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.dbChange.note ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", InstallFormvue_type_template_id_3ad33a5e_hoisted_19, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.dbChange.note), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", InstallFormvue_type_template_id_3ad33a5e_hoisted_20, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(_ctx.serious ? 'FeinwerkMarketplaceConnector_DbChangeDuration' : 'FeinwerkMarketplaceConnector_DbChangeOwnTables')), 1), _ctx.large ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", InstallFormvue_type_template_id_3ad33a5e_hoisted_21, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.largeIntro), 1)]), _ctx.activateOnConsole ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ol", InstallFormvue_type_template_id_3ad33a5e_hoisted_22, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DbChangeStepInstallOnly')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DbChangeStepActivate')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.consoleCmd) + " plugin:activate " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.slug), 1)])])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ol", InstallFormvue_type_template_id_3ad33a5e_hoisted_23, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.stepClick), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DbChangeStepConsole')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.consoleCmd) + " core:update", 1)])])), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", InstallFormvue_type_template_id_3ad33a5e_hoisted_24, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "checkbox",
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.acknowledged = $event)
  }, null, 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelCheckbox"], _ctx.acknowledged]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.ackLabel), 1)])])) : _ctx.addsColumns ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", InstallFormvue_type_template_id_3ad33a5e_hoisted_25, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", InstallFormvue_type_template_id_3ad33a5e_hoisted_26, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "checkbox",
    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.consoleActivate = $event)
  }, null, 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelCheckbox"], _ctx.consoleActivate]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DbChangeOptConsoleActivate')), 1)]), _ctx.consoleActivate ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("code", InstallFormvue_type_template_id_3ad33a5e_hoisted_27, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.consoleCmd) + " plugin:activate " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.slug), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : _ctx.serious ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", InstallFormvue_type_template_id_3ad33a5e_hoisted_28, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DbChangeCliHint')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.consoleCmd) + " core:update", 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", InstallFormvue_type_template_id_3ad33a5e_hoisted_29, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn fwmc-primary",
    disabled: _ctx.large && !_ctx.acknowledged,
    onClick: _cache[3] || (_cache[3] = (...args) => _ctx.submit && _ctx.submit(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.confirmLabel), 9, InstallFormvue_type_template_id_3ad33a5e_hoisted_30), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "cancel",
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[4] || (_cache[4] = $event => _ctx.confirming = false)
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DbChangeCancel')), 513)])], 2)], 8, InstallFormvue_type_template_id_3ad33a5e_hoisted_10)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]))], 40, InstallFormvue_type_template_id_3ad33a5e_hoisted_2));
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/InstallForm/InstallForm.vue?vue&type=template&id=3ad33a5e

// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/dialogFocus.ts
function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
// Keyboard handling of the connector's own dialogs (database change):
// focus moves into the dialog, Tab stays inside it, Escape closes it, and focus returns to the
// opener. The dialogs are teleported to <body>, outside the plugin window's Materialize modal,
// which pulls focus back into itself on every focus event (5.0 to 6). A capture listener on
// window runs before the modal's one on document and stops it for targets inside the dialog.
const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';
class DialogFocus {
  constructor() {
    _defineProperty(this, "dialog", null);
    _defineProperty(this, "opener", null);
    _defineProperty(this, "close", () => undefined);
    _defineProperty(this, "onFocus", event => {
      if (this.dialog && event.target instanceof Node && this.dialog.contains(event.target)) {
        event.stopPropagation();
      }
    });
    _defineProperty(this, "onKey", event => {
      if (!this.dialog) return;
      if (event.key === 'Escape') {
        event.stopPropagation();
        event.preventDefault();
        this.close();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = Array.from(this.dialog.querySelectorAll(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !this.dialog.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !this.dialog.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    });
  }
  open(dialog, start, close) {
    this.release(false);
    this.dialog = dialog;
    this.close = close;
    this.opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    window.addEventListener('focus', this.onFocus, true);
    document.addEventListener('keydown', this.onKey, true);
    const target = start || dialog.querySelector(FOCUSABLE);
    if (target) target.focus();
  }
  release(restore = true) {
    if (!this.dialog) return;
    window.removeEventListener('focus', this.onFocus, true);
    document.removeEventListener('keydown', this.onKey, true);
    this.dialog = null;
    if (restore && this.opener && document.contains(this.opener)) {
      this.opener.focus();
    }
    this.opener = null;
  }
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/InstallForm/InstallForm.vue?vue&type=script&lang=ts




// Install/Update button. When the install changes the database (row.dbChange from the
// marketplace's db_changes, see Core/DbChangePlan), the click opens a dialog: what changes, that
// it can take long, and on a large instance (InstanceSizeProbe) the console way, confirmed with a
// checkbox. Only the dialog's button installs.
/* harmony default export */ var InstallFormvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    // A quiet outline button where many of them stand together (Manage: Install).
    quiet: {
      type: Boolean,
      default: false
    },
    actionUrl: {
      type: String,
      required: true
    },
    nonce: {
      type: String,
      required: true
    },
    slug: {
      type: String,
      required: true
    },
    version: {
      type: String,
      required: true
    },
    label: {
      type: String,
      required: true
    },
    pluginName: {
      type: String,
      default: ''
    },
    isUpdate: {
      type: Boolean,
      default: false
    },
    dbChange: {
      type: Object,
      default: null
    },
    // Held back by the automatic updates for database changes (older marketplace answers
    // without db_changes).
    held: {
      type: Boolean,
      default: false
    },
    // "starter": sent from the first-step card; the server then opens the plugin's own first page.
    then: {
      type: String,
      default: ''
    }
  },
  inject: {
    instance: {
      from: 'fwmcInstance',
      default: null
    },
    // Inside a plugin window: the server reopens it after the action.
    inWindow: {
      from: 'fwmcInWindow',
      default: false
    },
    wordpress: {
      from: 'fwmcWordPress',
      default: false
    },
    // WordPress mode: these install and update through WordPress from this screen (WordPressMode).
    wordpressAvailable: {
      from: 'fwmcWordPressAvailable',
      default: () => []
    },
    wordpressNever: {
      from: 'fwmcWordPressNever',
      default: () => []
    },
    wordpressNotYet: {
      from: 'fwmcWordPressNotYet',
      default: () => []
    }
  },
  data() {
    // busy: sent once, the button stays off so a double click cannot spend the nonce twice.
    return {
      confirming: false,
      acknowledged: false,
      consoleActivate: false,
      busy: false
    };
  },
  computed: {
    // Matomo for WordPress, and this plugin does not install from this screen there.
    wordpressElsewhere() {
      return this.wordpress === true && !this.wordpressAvailable.includes(this.slug);
    },
    // Matomo for WordPress, a plugin that does not install from this screen: why not.
    wordpressKind() {
      if (this.isUpdate) {
        return 'update';
      }
      if (this.wordpressNever.includes(this.slug)) {
        return 'never';
      }
      return this.wordpressNotYet.includes(this.slug) ? 'notYet' : 'install';
    },
    wordpressLabel() {
      const labels = {
        update: Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_WordPressUpdateTo', this.version),
        never: Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_WordPressNever'),
        notYet: Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_WordPressNotYet'),
        install: Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_WordPressInstall')
      };
      return labels[this.wordpressKind];
    },
    wordpressHint() {
      const hints = {
        update: 'FeinwerkMarketplaceConnector_WordPressDelay',
        never: 'FeinwerkMarketplaceConnector_WordPressNeverHint',
        notYet: 'FeinwerkMarketplaceConnector_WordPressNotYetHint',
        install: 'FeinwerkMarketplaceConnector_WordPressNote'
      };
      return Object(external_CoreHome_["translate"])(hints[this.wordpressKind]);
    },
    info() {
      return this.instance;
    },
    // The console way only matters when Matomo really runs something: update files or new
    // log columns (a plan with only the author's note needs no core:update).
    // Raw data tables change: a new log table column, or an update file the store marks as
    // major (`heavy` from DbChangePlan; an older plan without it counts as heavy). An update
    // of the plugin's own tables is a short step and gets a light note.
    heavy() {
      return !!this.dbChange && this.dbChange.heavy !== false;
    },
    // The light wording ("only the plugin's own tables, a moment") never stands next to the
    // author's own warning note: with a note the dialog keeps its serious wording.
    serious() {
      var _this$dbChange;
      return this.heavy || !!((_this$dbChange = this.dbChange) !== null && _this$dbChange !== void 0 && _this$dbChange.note);
    },
    // The console way only matters when Matomo really runs something: update files, new or
    // changed log columns (a plan with only the author's note needs no core:update).
    large() {
      var _this$info;
      const change = this.dbChange;
      return !!((_this$info = this.info) !== null && _this$info !== void 0 && _this$info.large) && this.heavy && !!change && (change.migrations.length > 0 || change.columns.length > 0 || this.changedColumns.length > 0);
    },
    // A fresh install whose dimensions add log table columns: on a large instance the
    // ALTER TABLE runs on the console.
    addsColumns() {
      return !this.isUpdate && !!this.dbChange && this.dbChange.columns.length > 0;
    },
    activateOnConsole() {
      return this.addsColumns && (this.large || this.consoleActivate);
    },
    consoleCmd() {
      var _this$info2;
      return ((_this$info2 = this.info) === null || _this$info2 === void 0 ? void 0 : _this$info2.console) || './console';
    },
    badgeHint() {
      return Object(external_CoreHome_["translate"])(this.dbChange ? 'FeinwerkMarketplaceConnector_DbChangeBadgeHint' : 'FeinwerkMarketplaceConnector_DbHeldHint');
    },
    migrationsText() {
      var _this$dbChange2;
      const versions = (((_this$dbChange2 = this.dbChange) === null || _this$dbChange2 === void 0 ? void 0 : _this$dbChange2.migrations) || []).join(', ');
      return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_DbChangeMigrations', versions);
    },
    changedColumns() {
      var _this$dbChange3;
      return ((_this$dbChange3 = this.dbChange) === null || _this$dbChange3 === void 0 ? void 0 : _this$dbChange3.changed) || [];
    },
    changedText() {
      return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_DbChangeColumnsChanged', this.changedColumns.join(', '));
    },
    columnsText() {
      var _this$dbChange4;
      const columns = (((_this$dbChange4 = this.dbChange) === null || _this$dbChange4 === void 0 ? void 0 : _this$dbChange4.columns) || []).join(', ');
      return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_DbChangeColumns', columns);
    },
    stepClick() {
      return Object(external_CoreHome_["translate"])(this.isUpdate ? 'FeinwerkMarketplaceConnector_DbChangeStepClickUpdate' : 'FeinwerkMarketplaceConnector_DbChangeStepClickInstall');
    },
    ackLabel() {
      return Object(external_CoreHome_["translate"])(this.activateOnConsole ? 'FeinwerkMarketplaceConnector_DbChangeAckActivate' : 'FeinwerkMarketplaceConnector_DbChangeAckConsole');
    },
    confirmLabel() {
      return Object(external_CoreHome_["translate"])(this.isUpdate ? 'FeinwerkMarketplaceConnector_DbChangeConfirmUpdate' : 'FeinwerkMarketplaceConnector_DbChangeConfirmInstall');
    },
    // Update files alone may only re-archive reports (no table change): then "needs a database
    // update", with new log columns "changes the database".
    title() {
      if (this.isUpdate && this.dbChange && !this.dbChange.columns.length && this.dbChange.migrations.length) {
        return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_DbChangeTitleMigration');
      }
      return Object(external_CoreHome_["translate"])(this.isUpdate ? 'FeinwerkMarketplaceConnector_DbChangeTitleUpdate' : 'FeinwerkMarketplaceConnector_DbChangeTitleInstall');
    },
    largeIntro() {
      var _this$info3, _this$info4;
      const visits = (_this$info3 = this.info) === null || _this$info3 === void 0 ? void 0 : _this$info3.visits;
      if (!visits) {
        return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_DbChangeLargeUnknown');
      }
      // Formatted by Matomo in the admin's language (Controller::instanceInfo).
      const count = ((_this$info4 = this.info) === null || _this$info4 === void 0 ? void 0 : _this$info4.visitsLabel) || String(visits);
      return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_DbChangeLarge', count);
    }
  },
  methods: {
    translate: external_CoreHome_["translate"],
    onClick(event) {
      if (this.busy) {
        event.preventDefault();
        return;
      }
      if (this.dbChange) {
        event.preventDefault();
        this.acknowledged = false;
        this.consoleActivate = false;
        this.confirming = true;
      }
    },
    onSubmit(event) {
      if (this.busy || !claimSubmit()) {
        event.preventDefault();
        return;
      }
      this.prepare();
    },
    prepare() {
      const {
        inWindow
      } = this;
      addActionContext(this.$refs.form, inWindow ? this.slug : '');
      this.busy = true;
    },
    submit() {
      if (this.busy || this.large && !this.acknowledged || !claimSubmit()) {
        return;
      }
      this.confirming = false;
      this.prepare();
      // form.submit() fires no submit event, so onSubmit() does not run twice.
      this.$refs.form.submit();
    }
  },
  // A dialog that is still open when the component goes leaves no listener behind.
  beforeUnmount() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const trap = this.focusTrap;
    if (trap) trap.release(false);
  },
  watch: {
    // Focus into the dialog, Tab inside, Escape closes, focus back to the button.
    confirming(open) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const self = this;
      self.focusTrap = self.focusTrap || new DialogFocus();
      if (open) {
        this.$nextTick(() => {
          const dialog = this.$refs.dialog;
          if (dialog) {
            self.focusTrap.open(dialog, this.$refs.cancel, () => {
              this.confirming = false;
            });
          }
        });
      } else {
        self.focusTrap.release();
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/InstallForm/InstallForm.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/InstallForm/InstallForm.vue



InstallFormvue_type_script_lang_ts.render = InstallFormvue_type_template_id_3ad33a5e_render

/* harmony default export */ var InstallForm = (InstallFormvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/LicenseActions/LicenseActions.vue?vue&type=template&id=fd9d099c

const LicenseActionsvue_type_template_id_fd9d099c_hoisted_1 = ["action"];
const LicenseActionsvue_type_template_id_fd9d099c_hoisted_2 = ["value"];
const LicenseActionsvue_type_template_id_fd9d099c_hoisted_3 = ["value"];
const LicenseActionsvue_type_template_id_fd9d099c_hoisted_4 = ["title", "disabled", "aria-busy"];
const LicenseActionsvue_type_template_id_fd9d099c_hoisted_5 = ["title"];
function LicenseActionsvue_type_template_id_fd9d099c_render(_ctx, _cache, $props, $setup, $data, $options) {
  return !_ctx.hiddenInWordPress ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
    key: 0,
    method: "post",
    action: _ctx.url,
    class: "fwmc-license-action",
    onSubmit: _cache[0] || (_cache[0] = (...args) => _ctx.onSubmit && _ctx.onSubmit(...args))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.nonce
  }, null, 8, LicenseActionsvue_type_template_id_fd9d099c_hoisted_2), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "slug",
    value: _ctx.slug
  }, null, 8, LicenseActionsvue_type_template_id_fd9d099c_hoisted_3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "submit",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(_ctx.quiet ? 'btn btn-outline' : 'btn fwmc-primary'),
    title: _ctx.hint,
    disabled: _ctx.busy,
    "aria-busy": _ctx.busy
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.busy ? _ctx.translate('FeinwerkMarketplaceConnector_Working') : _ctx.label), 11, LicenseActionsvue_type_template_id_fd9d099c_hoisted_4)], 40, LicenseActionsvue_type_template_id_fd9d099c_hoisted_1)) : _ctx.kind === 'buy' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    key: 1,
    class: "fwmc-badge fwmc-status--not_installed fwmc-wp-action",
    title: _ctx.translate(_ctx.never ? 'FeinwerkMarketplaceConnector_WordPressNeverHint' : 'FeinwerkMarketplaceConnector_WordPressNotYetHint')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(_ctx.never ? 'FeinwerkMarketplaceConnector_WordPressNever' : 'FeinwerkMarketplaceConnector_WordPressNotYet')), 9, LicenseActionsvue_type_template_id_fd9d099c_hoisted_5)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/LicenseActions/LicenseActions.vue?vue&type=template&id=fd9d099c

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/LicenseActions/LicenseActions.vue?vue&type=script&lang=ts



// "Use an existing license" (kind claim), "Buy a license" (kind buy) and "Try it free"
// (kind trial): one POST form to the connector's claimLicense, buy or startTrial action. The
// server decides; the nonce is checked there.
/* harmony default export */ var LicenseActionsvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    kind: {
      type: String,
      required: true
    },
    url: {
      type: String,
      required: true
    },
    nonce: {
      type: String,
      required: true
    },
    slug: {
      type: String,
      required: true
    },
    // The second of two actions: an outline button (the window's buy next to its trial).
    quiet: {
      type: Boolean,
      default: false
    },
    // How long the free trial lasts, when the store says so.
    days: {
      type: Number,
      default: 0
    }
  },
  inject: {
    inWindow: {
      from: 'fwmcInWindow',
      default: false
    },
    // Matomo for WordPress: buy and trial only for the plugins that install through WordPress
    // here (WordPress mode); the others could not be installed there.
    wordpress: {
      from: 'fwmcWordPress',
      default: false
    },
    wordpressAvailable: {
      from: 'fwmcWordPressAvailable',
      default: () => []
    },
    wordpressNever: {
      from: 'fwmcWordPressNever',
      default: () => []
    }
  },
  data() {
    return {
      busy: false
    };
  },
  methods: {
    translate: external_CoreHome_["translate"],
    // Sent once: a double click cannot spend the nonce twice. The server returns to this tab
    // and window.
    onSubmit(event) {
      if (this.busy || !claimSubmit()) {
        event.preventDefault();
        return;
      }
      const {
        inWindow
      } = this;
      addActionContext(event.target, inWindow ? this.slug : '');
      this.busy = true;
    }
  },
  computed: {
    hiddenInWordPress() {
      return !!this.wordpress && this.kind !== 'claim' && !this.wordpressAvailable.includes(this.slug);
    },
    never() {
      return this.wordpressNever.includes(this.slug);
    },
    label() {
      if (this.kind === 'trial' && this.days) {
        return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_TrialStartDays', String(this.days));
      }
      return Object(external_CoreHome_["translate"])({
        claim: 'FeinwerkMarketplaceConnector_ClaimLicense',
        buy: 'FeinwerkMarketplaceConnector_BuyLicense',
        trial: 'FeinwerkMarketplaceConnector_TrialStart'
      }[this.kind]);
    },
    hint() {
      return Object(external_CoreHome_["translate"])({
        claim: 'FeinwerkMarketplaceConnector_ClaimLicenseHint',
        buy: 'FeinwerkMarketplaceConnector_BuyLicenseHint',
        trial: 'FeinwerkMarketplaceConnector_TrialStartHint'
      }[this.kind]);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/LicenseActions/LicenseActions.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/LicenseActions/LicenseActions.vue



LicenseActionsvue_type_script_lang_ts.render = LicenseActionsvue_type_template_id_fd9d099c_render

/* harmony default export */ var LicenseActions = (LicenseActionsvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/BatchUpdate/BatchUpdate.vue?vue&type=template&id=f07c0a04

const BatchUpdatevue_type_template_id_f07c0a04_hoisted_1 = {
  key: 0,
  class: "fwmc-batch"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_2 = {
  key: 0,
  class: "fwmc-batch-buttons"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_3 = {
  key: 1,
  ref: "progress",
  class: "fwmc-batch-progress",
  tabindex: "-1",
  "aria-live": "polite"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_4 = {
  class: "fwmc-batch-head"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_5 = {
  key: 0,
  class: "fwmc-batch-message"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_6 = {
  class: "fwmc-batch-name"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_7 = {
  class: "fwmc-batch-state"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_8 = {
  key: 0,
  class: "fwmc-batch-message"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_9 = ["action"];
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_10 = ["value"];
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_11 = ["value"];
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_12 = ["value"];
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_13 = ["value"];
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_14 = ["aria-label"];
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_15 = {
  class: "fwmc-dbdialog-head"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_16 = {
  key: 0,
  "aria-hidden": "true"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_17 = {
  class: "fwmc-dbdialog-body"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_18 = {
  class: "fwmc-dbdialog-duration"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_19 = {
  key: 0,
  class: "fwmc-dbdialog-large"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_20 = {
  class: "fwmc-dbdialog-ack"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_21 = {
  class: "fwmc-dbdialog-actions"
};
const BatchUpdatevue_type_template_id_f07c0a04_hoisted_22 = ["disabled"];
function BatchUpdatevue_type_template_id_f07c0a04_render(_ctx, _cache, $props, $setup, $data, $options) {
  return !_ctx.inWordPress ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BatchUpdatevue_type_template_id_f07c0a04_hoisted_1, [!_ctx.running ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BatchUpdatevue_type_template_id_f07c0a04_hoisted_2, [_ctx.selected.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(_ctx.quiet ? 'btn btn-outline' : 'btn fwmc-primary'),
    onClick: _cache[0] || (_cache[0] = $event => _ctx.start(_ctx.selectedRows))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.label('BatchUpdateSelected', _ctx.selected.length)), 3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.candidates.length > 1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 1,
    type: "button",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(_ctx.selected.length || _ctx.quiet ? 'btn btn-outline' : 'btn fwmc-primary'),
    onClick: _cache[1] || (_cache[1] = $event => _ctx.start(_ctx.candidates))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.label('BatchUpdateAll', _ctx.candidates.length)), 3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BatchUpdatevue_type_template_id_f07c0a04_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", BatchUpdatevue_type_template_id_f07c0a04_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.progressText), 1), _ctx.expired ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", BatchUpdatevue_type_template_id_f07c0a04_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.expired) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: "",
    class: "btn btn-outline",
    onClick: _cache[2] || (_cache[2] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])((...args) => _ctx.reload && _ctx.reload(...args), ["prevent"]))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_BatchReload')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.steps, step => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: step.slug,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])('fwmc-batch-' + step.state)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", BatchUpdatevue_type_template_id_f07c0a04_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(step.name) + " " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(step.version), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", BatchUpdatevue_type_template_id_f07c0a04_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.stateLabel(step.state)), 1), step.state === 'fail' && step.message ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", BatchUpdatevue_type_template_id_f07c0a04_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(step.message), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2);
  }), 128))])], 512)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("form", {
    ref: "finish",
    method: "post",
    action: _ctx.finishUrl,
    class: "fwmc-batch-finish"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.nonce
  }, null, 8, BatchUpdatevue_type_template_id_f07c0a04_hoisted_10), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "held",
    value: _ctx.slugsIn('held')
  }, null, 8, BatchUpdatevue_type_template_id_f07c0a04_hoisted_11), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "no_answer",
    value: _ctx.slugsIn('noanswer')
  }, null, 8, BatchUpdatevue_type_template_id_f07c0a04_hoisted_12), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "not_started",
    value: _ctx.slugsIn('notstarted')
  }, null, 8, BatchUpdatevue_type_template_id_f07c0a04_hoisted_13)], 8, BatchUpdatevue_type_template_id_f07c0a04_hoisted_9), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Teleport"], {
    to: "body"
  }, [_ctx.confirming ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    ref: "dialog",
    class: "fwmc fwmc-dbdialog",
    role: "alertdialog",
    "aria-modal": "true",
    "aria-label": _ctx.translate('FeinwerkMarketplaceConnector_BatchDbTitle'),
    onClick: _cache[6] || (_cache[6] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.confirming = false, ["self"]))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwmc-dbdialog-box", {
      'fwmc-dbdialog-box--light': !_ctx.serious
    }])
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", BatchUpdatevue_type_template_id_f07c0a04_hoisted_15, [_ctx.serious ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", BatchUpdatevue_type_template_id_f07c0a04_hoisted_16, "⚠")) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_BatchDbTitle')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", BatchUpdatevue_type_template_id_f07c0a04_hoisted_17, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_BatchDbIntro')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.dbRows, row => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: row.slug
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.displayName) + " " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.latestVersion), 1);
  }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", BatchUpdatevue_type_template_id_f07c0a04_hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(_ctx.serious ? 'FeinwerkMarketplaceConnector_DbChangeDuration' : 'FeinwerkMarketplaceConnector_DbChangeOwnTables')), 1), _ctx.large ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BatchUpdatevue_type_template_id_f07c0a04_hoisted_19, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.largeIntro), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ol", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_BatchDbStepClick')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DbChangeStepConsole')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.consoleCmd) + " core:update", 1)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", BatchUpdatevue_type_template_id_f07c0a04_hoisted_20, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "checkbox",
    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.acknowledged = $event)
  }, null, 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelCheckbox"], _ctx.acknowledged]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DbChangeAckConsole')), 1)])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", BatchUpdatevue_type_template_id_f07c0a04_hoisted_21, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn fwmc-primary",
    disabled: _ctx.large && !_ctx.acknowledged,
    onClick: _cache[4] || (_cache[4] = (...args) => _ctx.confirm && _ctx.confirm(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_BatchDbConfirm')), 9, BatchUpdatevue_type_template_id_f07c0a04_hoisted_22), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "cancel",
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[5] || (_cache[5] = $event => _ctx.confirming = false)
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DbChangeCancel')), 513)])], 2)], 8, BatchUpdatevue_type_template_id_f07c0a04_hoisted_14)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/BatchUpdate/BatchUpdate.vue?vue&type=template&id=f07c0a04

// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/failure.ts

// One readable sentence for a request that failed in the browser,
// instead of the browser's own exception text: a timeout, an answer that is no JSON (logged
// out, or the page is outdated) or a broken connection.
function failureText(error, status) {
  const name = error && typeof error === 'object' && 'name' in error ? String(error.name) : '';
  if (name === 'AbortError') {
    return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_FailureTimeout');
  }
  if (name === 'SyntaxError' || status !== undefined && status > 0) {
    return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_FailureReload');
  }
  return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_FailureConnection');
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/BatchUpdate/BatchUpdate.vue?vue&type=script&lang=ts





function changesDatabase(row) {
  const change = row.dbChange;
  return !!change && ((change.migrations || []).length > 0 || (change.columns || []).length > 0 || (change.changed || []).length > 0);
}
// Raw data tables change (a new or changed log table column or a major update file), not
// only the plugin's own tables; a plan without the flag counts as heavy.
function changesRawData(row) {
  return changesDatabase(row) && row.dbChange.heavy !== false;
}
/* harmony default export */ var BatchUpdatevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    // Every row that can be updated this way (Manage and Aufgaben tabs).
    candidates: {
      type: Array,
      required: true
    },
    // The slugs the admin ticked on the Manage tab.
    selected: {
      type: Array,
      default: () => []
    },
    // Another button of the page comes first ("Connect again").
    quiet: {
      type: Boolean,
      default: false
    },
    nonce: {
      type: String,
      required: true
    },
    updateUrl: {
      type: String,
      required: true
    },
    finishUrl: {
      type: String,
      required: true
    }
  },
  inject: {
    instance: {
      from: 'fwmcInstance',
      default: null
    },
    wordpress: {
      from: 'fwmcWordPress',
      default: false
    }
  },
  data() {
    return {
      running: false,
      confirming: false,
      acknowledged: false,
      pending: [],
      steps: [],
      // The batch nonce expired (an hour old page, or finished in another tab): stop and ask
      // to reload.
      expired: ''
    };
  },
  computed: {
    // Matomo for WordPress updates one plugin at a time.
    inWordPress() {
      return this.wordpress === true;
    },
    info() {
      return this.instance;
    },
    selectedRows() {
      return this.candidates.filter(r => this.selected.includes(r.slug));
    },
    dbRows() {
      return this.pending.filter(changesDatabase);
    },
    heavy() {
      return this.dbRows.some(changesRawData);
    },
    // With an author's warning note on one of them the dialog keeps its serious wording.
    serious() {
      return this.heavy || this.dbRows.some(r => !!r.dbChange.note);
    },
    large() {
      var _this$info;
      return !!((_this$info = this.info) !== null && _this$info !== void 0 && _this$info.large) && this.heavy;
    },
    largeIntro() {
      var _this$info2, _this$info3;
      const visits = (_this$info2 = this.info) === null || _this$info2 === void 0 ? void 0 : _this$info2.visits;
      if (!visits) {
        return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_DbChangeLargeUnknown');
      }
      return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_DbChangeLarge', ((_this$info3 = this.info) === null || _this$info3 === void 0 ? void 0 : _this$info3.visitsLabel) || String(visits));
    },
    consoleCmd() {
      var _this$info4;
      return ((_this$info4 = this.info) === null || _this$info4 === void 0 ? void 0 : _this$info4.console) || './console';
    },
    progressText() {
      const done = this.steps.filter(s => s.state !== 'waiting' && s.state !== 'running').length;
      if (done === this.steps.length) {
        return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_BatchFinishing');
      }
      return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_BatchProgress', String(done), String(this.steps.length));
    }
  },
  // A dialog that is still open when the component goes leaves no listener behind.
  beforeUnmount() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const trap = this.focusTrap;
    if (trap) trap.release(false);
  },
  watch: {
    // Focus into the dialog, Tab inside, Escape closes, focus back to the button.
    confirming(open) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const self = this;
      self.focusTrap = self.focusTrap || new DialogFocus();
      if (open) {
        this.$nextTick(() => {
          const dialog = this.$refs.dialog;
          if (dialog) {
            self.focusTrap.open(dialog, this.$refs.cancel, () => {
              this.confirming = false;
            });
          }
        });
      } else {
        self.focusTrap.release();
      }
    }
  },
  methods: {
    translate: external_CoreHome_["translate"],
    label(key, count) {
      return Object(external_CoreHome_["translate"])(`FeinwerkMarketplaceConnector_${key}`, String(count));
    },
    stateLabel(state) {
      const keys = {
        waiting: 'BatchWaiting',
        running: 'BatchRunning',
        ok: 'BatchOk',
        fail: 'BatchFail',
        held: 'BatchHeldState',
        noanswer: 'BatchNoAnswerState',
        notstarted: 'BatchNotStartedState'
      };
      return Object(external_CoreHome_["translate"])(`FeinwerkMarketplaceConnector_${keys[state]}`);
    },
    slugsIn(state) {
      return this.steps.filter(s => s.state === state).map(s => s.slug).join(',');
    },
    reload() {
      window.location.reload();
    },
    start(rows) {
      if (!rows.length || this.running) {
        return;
      }
      this.pending = rows;
      if (this.dbRows.length) {
        this.acknowledged = false;
        this.confirming = true;
        return;
      }
      this.run();
    },
    confirm() {
      if (this.large && !this.acknowledged) {
        return;
      }
      // The buttons that opened the dialog go away while the batch runs: focus moves to the
      // progress instead of back to them.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const trap = this.focusTrap;
      if (trap) trap.release(false);
      this.confirming = false;
      this.run();
      this.$nextTick(() => {
        const progress = this.$refs.progress;
        if (progress) progress.focus();
      });
    },
    async run() {
      // The page's other forms share a nonce: nothing else may be sent while this runs.
      if (!claimSubmit()) {
        return;
      }
      this.running = true;
      // Updates without a database change first: once one leaves a database update pending, Matomo
      // sends every further request to its update page, and the rest waits for it.
      const ordered = [...this.pending.filter(r => !changesDatabase(r)), ...this.dbRows];
      this.steps = ordered.map(r => ({
        slug: r.slug,
        name: r.displayName,
        version: r.latestVersion || '',
        state: 'waiting',
        message: ''
      }));
      for (let i = 0; i < this.steps.length; i += 1) {
        const step = this.steps[i];
        const restSlugs = this.steps.slice(i + 1).map(s => s.slug).join(',');
        step.state = 'running';
        let stop = false;
        let rest = 'held';
        try {
          // One request per plugin, in order: never several installs at once.
          // eslint-disable-next-line no-await-in-loop
          const response = await fetch(this.updateUrl, {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
              Accept: 'application/json'
            },
            body: new URLSearchParams({
              nonce: this.nonce,
              slug: step.slug,
              version: step.version,
              first: i === 0 ? '1' : '0',
              rest: restSlugs
            })
          });
          const json = (response.headers.get('Content-Type') || '').includes('json');
          if (response.redirected && /module=CoreUpdater|action=consoleUpdate/.test(response.url)) {
            // Matomo's update page answered instead: nothing more can be installed before it ran.
            step.state = 'held';
            stop = true;
          } else if (!json) {
            // No answer of ours (Bad Gateway, an error page, the login page): the update may
            // still run on the server, so nothing more is started next to it.
            step.state = 'noanswer';
            step.message = failureText(null, response.status);
            rest = 'notstarted';
            stop = true;
          } else {
            // eslint-disable-next-line no-await-in-loop
            const result = await response.json();
            if (result && result.expired) {
              step.state = 'notstarted';
              this.steps.slice(i + 1).forEach(s => {
                s.state = 'notstarted';
              });
              this.expired = String(result.message || '');
              return;
            }
            step.state = result && result.ok ? 'ok' : 'fail';
            step.message = result && !result.ok ? String(result.message || '') : '';
            stop = !!(result && result.stop);
          }
        } catch (e) {
          // The connection broke: as with no answer, nothing more is started.
          step.state = 'noanswer';
          step.message = failureText(e);
          rest = 'notstarted';
          stop = true;
        }
        if (stop) {
          this.steps.slice(i + 1).forEach(s => {
            s.state = rest;
          });
          break;
        }
      }
      // The hidden fields read the step states: let Vue write them before the form goes.
      await this.$nextTick();
      const form = this.$refs.finish;
      addActionContext(form);
      form.submit();
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/BatchUpdate/BatchUpdate.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/BatchUpdate/BatchUpdate.vue



BatchUpdatevue_type_script_lang_ts.render = BatchUpdatevue_type_template_id_f07c0a04_render

/* harmony default export */ var BatchUpdate = (BatchUpdatevue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/NewTab/NewTab.vue?vue&type=template&id=473addc8

const NewTabvue_type_template_id_473addc8_hoisted_1 = {
  class: "fwmc-newtab"
};
const NewTabvue_type_template_id_473addc8_hoisted_2 = {
  key: 0,
  "aria-hidden": "true"
};
const NewTabvue_type_template_id_473addc8_hoisted_3 = {
  class: "fwmc-sr"
};
function NewTabvue_type_template_id_473addc8_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", NewTabvue_type_template_id_473addc8_hoisted_1, [!_ctx.wordsOnly ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", NewTabvue_type_template_id_473addc8_hoisted_2, "↗")) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", NewTabvue_type_template_id_473addc8_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_OpensNewTab')), 1)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/NewTab/NewTab.vue?vue&type=template&id=473addc8

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/NewTab/NewTab.vue?vue&type=script&lang=ts


/* harmony default export */ var NewTabvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    // a whole card as the link: no arrow in it
    wordsOnly: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    translate: external_CoreHome_["translate"]
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/NewTab/NewTab.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/NewTab/NewTab.vue



NewTabvue_type_script_lang_ts.render = NewTabvue_type_template_id_473addc8_render

/* harmony default export */ var NewTab = (NewTabvue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/batch.ts
// Which rows "update several at once" may take (BatchUpdate): an update the admin could also
// install with a click, never the connector itself (its update replaces the code that runs the
// batch), a development checkout, a plugin a Matomo switch is still handling, one without a
// license, or a beta (installed only by its own click).
function canBatch(row, selfSlug) {
  return row.status === 'update_available' && !!row.latestVersion && row.slug !== selfSlug && !row.devCheckout && !row.switching && !row.beta && !(row.needsLicense && !row.license);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/activate.ts
/** Matomo's own activate link (Controller::activateUrl) for one plugin; '' when not allowed. */
function activateLink(base, slug) {
  return base ? `${base}&pluginName=${encodeURIComponent(slug)}` : '';
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/trial.ts

function trialLabel(license, formatDate) {
  const until = license && (license.ends_at || license.valid_until);
  if (!license || license.trial !== true || !until) {
    return '';
  }
  const value = String(until);
  const day = value.slice(0, 10);
  // A full timestamp counts to its time of day, a bare date (older stores) to 00:00 UTC.
  const end = Date.parse(/^\d{4}-\d{2}-\d{2}T/.test(value) ? value : `${day}T00:00:00Z`);
  if (Number.isNaN(end)) {
    return '';
  }
  const days = Math.max(0, Math.ceil((end - Date.now()) / 86400000));
  return days <= 1 ? Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_TrialLastDay', formatDate(day)) : Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_TrialUntil', formatDate(day), String(days));
}
// A free trial runs: "Buy a license" is offered during it too,
// never for a bought licence.
function trialRunning(license) {
  return !!license && license.trial === true;
}
// Buying is the quiet second button while something free is at hand: a trial to start, one that
// runs, or one that goes on once the account's address is confirmed.
function quietBuy(row, trialPossible) {
  var _row$trial;
  return !!row.trialAvailable && trialPossible || trialRunning(row.license) || ((_row$trial = row.trial) === null || _row$trial === void 0 ? void 0 : _row$trial.state) === 'paused';
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/labels.ts

// Store codes shown to people: the tier, category and release channel
// arrive as codes ("paid", "seo", "beta") and are translated here, never shown raw.
// Only keys in Matomo's table are translated: translate() answers an unknown key with "The
// string ... was not loaded" (5.0 to 6).
function known(key) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = window.piwik_translations || {};
  return typeof table[key] === 'string';
}
function tierLabel(tier) {
  return Object(external_CoreHome_["translate"])(tier === 'paid' ? 'FeinwerkMarketplaceConnector_TierPaid' : 'FeinwerkMarketplaceConnector_TierFree');
}
function categoryLabel(code) {
  if (!code) return '';
  const key = `FeinwerkMarketplaceConnector_Category_${String(code).toLowerCase()}`;
  if (known(key)) {
    return Object(external_CoreHome_["translate"])(key);
  }
  const text = String(code);
  return text.charAt(0).toUpperCase() + text.slice(1);
}
function channelLabel(channel) {
  return Object(external_CoreHome_["translate"])(channel === 'beta' ? 'FeinwerkMarketplaceConnector_Beta' : 'FeinwerkMarketplaceConnector_ChannelStable');
}
// The locale for dates. A browser that does not know the Matomo language (Basque in Chrome) would
// take its own, often the American 12/23/2026: then the date is written as 2026-12-23.
function dateLocale() {
  const {
    language
  } = external_CoreHome_["Matomo"];
  if (!language) {
    return undefined;
  }
  try {
    return Intl.DateTimeFormat.supportedLocalesOf([language]).length ? language : 'sv-SE';
  } catch (e) {
    return undefined;
  }
}
// "2026-11-24 00:36" from the server (UTC: Matomo runs PHP in UTC) as date and time in the user's
// Matomo language and the browser's time zone.
function formatMoment(value) {
  const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(String(value || ''));
  if (!m) {
    return String(value || '');
  }
  try {
    const at = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]));
    return at.toLocaleString(dateLocale(), {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (e) {
    return String(value);
  }
}
// A store text in the admin's language: the German field in a German Matomo when the store
// sends one, else the English one.
function inAdminLanguage(english, german) {
  return (external_CoreHome_["Matomo"].language || '').slice(0, 2) === 'de' && german ? german : english;
}
// A day (YYYY-MM-DD, or the date part of an ISO timestamp) in the user's language: the
// page names it, so Intl does not fall back to the browser's language.
function formatDay(value) {
  const day = String(value || '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) {
    return String(value || '');
  }
  try {
    return new Date(`${day}T12:00:00`).toLocaleDateString(dateLocale());
  } catch (e) {
    return day;
  }
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/ManageTable/ManageTable.vue?vue&type=script&lang=ts










/* harmony default export */ var ManageTablevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    InstallForm: InstallForm,
    LicenseActions: LicenseActions,
    BatchUpdate: BatchUpdate,
    NewTab: NewTab
  },
  inject: {
    wordpress: {
      from: 'fwmcWordPress',
      default: false
    }
  },
  props: {
    rows: {
      type: Array,
      required: true
    },
    nonce: {
      type: String,
      required: true
    },
    // Base URLs for the install/update actions, built server-side with linkTo()
    // so they keep whatever idSite/period/date params the admin page carries.
    // slug/version travel as hidden POST fields, mirroring the pre-Vue twig forms.
    installUrl: {
      type: String,
      required: true
    },
    updateUrl: {
      type: String,
      required: true
    },
    activateUrl: {
      type: String,
      default: ''
    },
    dbHeld: {
      type: Array,
      default: () => []
    },
    // No update gets through then: "Connect again" in the note above is the filled button.
    tokenRejected: {
      type: Boolean,
      default: false
    },
    claimUrl: {
      type: String,
      default: ''
    },
    buyUrl: {
      type: String,
      default: ''
    },
    trialUrl: {
      type: String,
      default: ''
    },
    licensingAvailable: {
      type: Boolean,
      default: false
    },
    // "Update several at once" (BatchUpdate).
    selfSlug: {
      type: String,
      default: 'FeinwerkMarketplaceConnector'
    },
    batchNonce: {
      type: String,
      default: ''
    },
    batchUpdateUrl: {
      type: String,
      default: ''
    },
    batchFinishUrl: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      selected: []
    };
  },
  computed: {
    // "Update all" is the one filled button then, the single updates are quiet.
    batchShown() {
      return this.batchCandidates.length > 1 && !!this.batchNonce;
    },
    // Matomo for WordPress updates one plugin at a time: no selection column there.
    batchCandidates() {
      if (this.wordpress === true) return [];
      return this.rows.filter(r => canBatch(r, this.selfSlug));
    },
    // The installed plugins, those that need the admin first (an update, a missing licence, an
    // inactive plugin), else in the store's order; then the plugins not installed here.
    groups() {
      const installed = this.rows.filter(r => r.installedVersion !== null);
      const rank = r => this.needsAdmin(r) ? 0 : 1;
      const sorted = installed.map((r, i) => ({
        r,
        i
      })).sort((a, b) => rank(a.r) - rank(b.r) || a.i - b.i).map(x => x.r);
      const others = this.rows.filter(r => r.installedVersion === null);
      const groups = [{
        key: 'installed',
        heading: '',
        rows: sorted
      }];
      if (others.length) {
        groups.push({
          key: 'other',
          heading: Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_ManageNotInstalled', String(others.length)),
          rows: others
        });
      }
      return groups;
    },
    columnCount() {
      return this.batchCandidates.length > 1 ? 6 : 5;
    },
    allSelected() {
      const all = this.batchCandidates.length;
      return all > 0 && this.selected.length === all;
    }
  },
  methods: {
    quietBuy: quietBuy,
    translate: external_CoreHome_["translate"],
    tierLabel: tierLabel,
    formatDay: formatDay,
    activateLink: activateLink,
    trialText(row) {
      return trialLabel(row.license, formatDay);
    },
    canBatch(row) {
      // Matomo for WordPress: no "update several at once" (WordPress updates the plugins there).
      return !this.wordpress && canBatch(row, this.selfSlug);
    },
    toggleAll() {
      this.selected = this.allSelected ? [] : this.batchCandidates.map(r => r.slug);
    },
    monogram(name) {
      return (name || '?').trim().charAt(0).toUpperCase();
    },
    statusLabel(status) {
      const map = {
        installed: 'FeinwerkMarketplaceConnector_StatusInstalled',
        update_available: 'FeinwerkMarketplaceConnector_StatusUpdate',
        not_installed: 'FeinwerkMarketplaceConnector_StatusNotInstalled'
      };
      return Object(external_CoreHome_["translate"])(map[status] || 'FeinwerkMarketplaceConnector_StatusNotInstalled');
    },
    // A paid plugin without a license that the account cannot claim: buy it from the store.
    canBuy(row) {
      // Without a licence, or during a free trial.
      return this.licensingAvailable && !row.licenseClaimable && (row.needsLicense && !row.license || trialRunning(row.license)) && !!row.latestVersion && !row.devCheckout;
    },
    needsAdmin(row) {
      return this.actionFor(row) !== null || !!row.inactive || row.needsLicense && !row.license;
    },
    actionFor(row) {
      if (!row.latestVersion) return null;
      if (row.devCheckout) return null;
      if (row.switching) return null;
      if (row.needsLicense && !row.license) return null;
      if (row.status === 'not_installed') return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_Install');
      if (row.status === 'update_available') {
        return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_UpdateTo', row.latestVersion);
      }
      return null;
    },
    actionUrl(row) {
      return row.status === 'update_available' ? this.updateUrl : this.installUrl;
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/ManageTable/ManageTable.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/ManageTable/ManageTable.vue



ManageTablevue_type_script_lang_ts.render = ManageTablevue_type_template_id_284c6c7a_render

/* harmony default export */ var ManageTable = (ManageTablevue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/BrowseGrid/BrowseGrid.vue?vue&type=template&id=64982770

const BrowseGridvue_type_template_id_64982770_hoisted_1 = {
  class: "fwmc-browse"
};
const BrowseGridvue_type_template_id_64982770_hoisted_2 = {
  class: "fwmc-filters"
};
const BrowseGridvue_type_template_id_64982770_hoisted_3 = ["placeholder", "aria-label"];
const BrowseGridvue_type_template_id_64982770_hoisted_4 = ["aria-label"];
const BrowseGridvue_type_template_id_64982770_hoisted_5 = {
  value: ""
};
const BrowseGridvue_type_template_id_64982770_hoisted_6 = ["value"];
const BrowseGridvue_type_template_id_64982770_hoisted_7 = ["aria-label"];
const BrowseGridvue_type_template_id_64982770_hoisted_8 = {
  value: ""
};
const BrowseGridvue_type_template_id_64982770_hoisted_9 = {
  value: "free"
};
const BrowseGridvue_type_template_id_64982770_hoisted_10 = {
  value: "paid"
};
const BrowseGridvue_type_template_id_64982770_hoisted_11 = ["aria-label"];
const BrowseGridvue_type_template_id_64982770_hoisted_12 = {
  value: ""
};
const BrowseGridvue_type_template_id_64982770_hoisted_13 = {
  value: "name"
};
const BrowseGridvue_type_template_id_64982770_hoisted_14 = {
  value: "recent"
};
const BrowseGridvue_type_template_id_64982770_hoisted_15 = {
  class: "fwmc-count"
};
const BrowseGridvue_type_template_id_64982770_hoisted_16 = {
  "aria-live": "polite"
};
const BrowseGridvue_type_template_id_64982770_hoisted_17 = {
  key: 0,
  class: "fwmc-grid"
};
const BrowseGridvue_type_template_id_64982770_hoisted_18 = {
  key: 1,
  class: "fwmc-empty"
};
function BrowseGridvue_type_template_id_64982770_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_PluginCard = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PluginCard");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BrowseGridvue_type_template_id_64982770_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", BrowseGridvue_type_template_id_64982770_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "search",
    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.search = $event),
    placeholder: _ctx.translate('FeinwerkMarketplaceConnector_SearchPlaceholder'),
    "aria-label": _ctx.translate('FeinwerkMarketplaceConnector_SearchPlaceholder'),
    class: "fwmc-search"
  }, null, 8, BrowseGridvue_type_template_id_64982770_hoisted_3), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.search]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.category = $event),
    class: "fwmc-filter",
    "aria-label": _ctx.translate('FeinwerkMarketplaceConnector_FilterCategory')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", BrowseGridvue_type_template_id_64982770_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_AllCategories')), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.categories, c => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
      key: c,
      value: c
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.categoryLabel(c)), 9, BrowseGridvue_type_template_id_64982770_hoisted_6);
  }), 128))], 8, BrowseGridvue_type_template_id_64982770_hoisted_4), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.category]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.tier = $event),
    class: "fwmc-filter",
    "aria-label": _ctx.translate('FeinwerkMarketplaceConnector_FilterTier')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", BrowseGridvue_type_template_id_64982770_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_AllTiers')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", BrowseGridvue_type_template_id_64982770_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_TierFree')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", BrowseGridvue_type_template_id_64982770_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_TierPaid')), 1)], 8, BrowseGridvue_type_template_id_64982770_hoisted_7), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.tier]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.sort = $event),
    class: "fwmc-filter",
    "aria-label": _ctx.translate('FeinwerkMarketplaceConnector_SortLabel')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", BrowseGridvue_type_template_id_64982770_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_SortRecommended')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", BrowseGridvue_type_template_id_64982770_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_SortName')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", BrowseGridvue_type_template_id_64982770_hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_SortRecent')), 1)], 8, BrowseGridvue_type_template_id_64982770_hoisted_11), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.sort]])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", BrowseGridvue_type_template_id_64982770_hoisted_15, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", BrowseGridvue_type_template_id_64982770_hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.countText), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "count")]), _ctx.filtered.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BrowseGridvue_type_template_id_64982770_hoisted_17, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.filtered, row => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PluginCard, {
      key: row.slug,
      row: row,
      "category-label": _ctx.categoryLabel(row.category),
      browsing: _ctx.browsing,
      onOpen: $event => _ctx.$emit('open', row.slug)
    }, null, 8, ["row", "category-label", "browsing", "onOpen"]);
  }), 128))])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BrowseGridvue_type_template_id_64982770_hoisted_18, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_NoResults')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[4] || (_cache[4] = (...args) => _ctx.reset && _ctx.reset(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ResetFilters')), 1)]))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/BrowseGrid/BrowseGrid.vue?vue&type=template&id=64982770

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/PluginCard/PluginCard.vue?vue&type=template&id=277148cd

const PluginCardvue_type_template_id_277148cd_hoisted_1 = {
  class: "fwmc-card"
};
const PluginCardvue_type_template_id_277148cd_hoisted_2 = {
  class: "fwmc-card-media"
};
const PluginCardvue_type_template_id_277148cd_hoisted_3 = ["src"];
const PluginCardvue_type_template_id_277148cd_hoisted_4 = {
  key: 1,
  class: "fwmc-avatar fwmc-avatar--lg",
  "aria-hidden": "true"
};
const PluginCardvue_type_template_id_277148cd_hoisted_5 = {
  class: "fwmc-card-body"
};
const PluginCardvue_type_template_id_277148cd_hoisted_6 = {
  class: "fwmc-card-title"
};
const PluginCardvue_type_template_id_277148cd_hoisted_7 = {
  key: 0,
  class: "fwmc-card-desc"
};
const PluginCardvue_type_template_id_277148cd_hoisted_8 = {
  class: "fwmc-card-foot"
};
const PluginCardvue_type_template_id_277148cd_hoisted_9 = {
  key: 0,
  class: "fwmc-meta"
};
const PluginCardvue_type_template_id_277148cd_hoisted_10 = {
  key: 1,
  class: "fwmc-badge fwmc-badge--license-ok"
};
const PluginCardvue_type_template_id_277148cd_hoisted_11 = {
  key: 2,
  class: "fwmc-price"
};
const PluginCardvue_type_template_id_277148cd_hoisted_12 = {
  key: 3,
  class: "fwmc-meta fwmc-card-na"
};
const PluginCardvue_type_template_id_277148cd_hoisted_13 = {
  key: 4,
  class: "fwmc-badge fwmc-status--installed"
};
const PluginCardvue_type_template_id_277148cd_hoisted_14 = ["title"];
const PluginCardvue_type_template_id_277148cd_hoisted_15 = {
  key: 6,
  class: "fwmc-badge fwmc-status--update_available"
};
const PluginCardvue_type_template_id_277148cd_hoisted_16 = ["title"];
const PluginCardvue_type_template_id_277148cd_hoisted_17 = ["title"];
function PluginCardvue_type_template_id_277148cd_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PluginCardvue_type_template_id_277148cd_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PluginCardvue_type_template_id_277148cd_hoisted_2, [_ctx.row.artworkUrl && !_ctx.artworkFailed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
    key: 0,
    src: _ctx.proxied(_ctx.row.artworkUrl),
    alt: "",
    loading: "lazy",
    onError: _cache[0] || (_cache[0] = $event => _ctx.artworkFailed = true)
  }, null, 40, PluginCardvue_type_template_id_277148cd_hoisted_3)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PluginCardvue_type_template_id_277148cd_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.monogram), 1))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PluginCardvue_type_template_id_277148cd_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", PluginCardvue_type_template_id_277148cd_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwmc-card-link",
    onClick: _cache[1] || (_cache[1] = $event => _ctx.$emit('open'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.row.displayName), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwmc-badge", 'fwmc-badge--' + _ctx.row.tier])
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tierLabel), 3)]), _ctx.row.description ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PluginCardvue_type_template_id_277148cd_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.row.description), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PluginCardvue_type_template_id_277148cd_hoisted_8, [_ctx.row.category ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PluginCardvue_type_template_id_277148cd_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.categoryLabel || _ctx.row.category), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.licensed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PluginCardvue_type_template_id_277148cd_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_LicenseActive')), 1)) : _ctx.price ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PluginCardvue_type_template_id_277148cd_hoisted_11, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.price), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.row.availableHere === false ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PluginCardvue_type_template_id_277148cd_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_NotAvailableHere')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.row.status === 'installed' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PluginCardvue_type_template_id_277148cd_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_StatusInstalled')), 1)) : _ctx.row.switching ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    key: 5,
    class: "fwmc-badge fwmc-status--not_installed",
    title: _ctx.translate('FeinwerkMarketplaceConnector_SwitchingHint')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Switching')), 9, PluginCardvue_type_template_id_277148cd_hoisted_14)) : _ctx.row.status === 'update_available' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PluginCardvue_type_template_id_277148cd_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_StatusUpdate')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.trialText ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    key: 7,
    class: "fwmc-badge fwmc-badge--trial",
    title: _ctx.translate('FeinwerkMarketplaceConnector_TrialPitch')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.trialText), 9, PluginCardvue_type_template_id_277148cd_hoisted_16)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.row.beta && _ctx.row.status !== 'installed' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    key: 8,
    class: "fwmc-badge fwmc-badge--beta",
    title: _ctx.translate('FeinwerkMarketplaceConnector_BetaHint')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Beta')), 9, PluginCardvue_type_template_id_277148cd_hoisted_17)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PluginCard/PluginCard.vue?vue&type=template&id=277148cd

// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/proxied.ts
/** Rewrite a marketplace image URL through the CSP-safe connector proxy. */
function proxied(url) {
  if (!url) return undefined;
  return `index.php?module=FeinwerkMarketplaceConnector&action=image&src=${encodeURIComponent(url)}`;
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/amount.ts
/**
 * A euro amount from the store ("1299.00") in the admin's number format ("1.299,00" in
 * German), through Matomo's own global NumberFormatter (5.0 to 6), which follows the user's
 * Matomo language. Without it: the plain amount.
 */
function amount(value) {
  if (value === null || value === undefined) {
    return '';
  }
  const n = Number(value);
  if (value === '' || !Number.isFinite(n)) {
    return String(value);
  }
  try {
    const formatter = window.NumberFormatter;
    if (formatter && typeof formatter.formatNumber === 'function') {
      const formatted = formatter.formatNumber(n, 2, 2);
      if (typeof formatted === 'string' && formatted !== '') {
        return formatted;
      }
    }
  } catch (e) {
    // fall back to the plain amount
  }
  return n.toFixed(2);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/intervals.ts

/** Label of a plan interval (monthly | yearly | two_years | once), '' for one unknown here. */
function intervalLabel(interval) {
  const map = {
    monthly: 'FeinwerkMarketplaceConnector_IntervalMonthly',
    yearly: 'FeinwerkMarketplaceConnector_IntervalYearly',
    two_years: 'FeinwerkMarketplaceConnector_IntervalTwoYears',
    once: 'FeinwerkMarketplaceConnector_IntervalOnce'
  };
  return map[interval] ? Object(external_CoreHome_["translate"])(map[interval]) : '';
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/vat.ts



function numeric(value) {
  return value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value));
}
function vatRate(price) {
  const rate = Number(price === null || price === void 0 ? void 0 : price.vat_rate);
  return Number.isFinite(rate) && rate > 0 && rate < 100 ? rate : null;
}
// "19 %" in the user's Matomo language, through Matomo's global NumberFormatter (5.0 to 6).
function percent(rate) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const formatter = window.NumberFormatter;
    if (formatter && typeof formatter.formatPercent === 'function') {
      const formatted = formatter.formatPercent(rate);
      if (typeof formatted === 'string' && formatted !== '') {
        // no line break inside "19 %"
        return formatted.replace(/ /g, '\u00a0');
      }
    }
  } catch (e) {
    // fall back to the plain rate
  }
  return `${rate}\u00a0%`;
}
// "from 590,00 € / year plus VAT" with the store's VAT rate and net amount, as the store shows it
// (net large, gross small); a rate without a net amount: the gross "incl.
// VAT"; no rate (an older store): the plain amount. '' for a period unknown here: a price for the
// wrong period would be a false offer.
function priceFromText(price) {
  const interval = price ? intervalLabel(String(price.interval || '')) : '';
  if (!price || !interval) {
    return '';
  }
  const vat = vatRate(price) !== null;
  const net = vat && numeric(price.amount_net_eur);
  let key = 'PriceFrom';
  if (net) {
    key = 'PriceFromNet';
  } else if (vat) {
    key = 'PriceFromVat';
  }
  return Object(external_CoreHome_["translate"])(`FeinwerkMarketplaceConnector_${key}`, amount(net ? price.amount_net_eur : price.amount_eur), interval);
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/PluginCard/PluginCard.vue?vue&type=script&lang=ts




/* harmony default export */ var PluginCardvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  emits: ['open'],
  props: {
    row: {
      type: Object,
      required: true
    },
    categoryLabel: {
      type: String,
      default: ''
    },
    // The public list of a Matomo without a connection.
    browsing: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      artworkFailed: false
    };
  },
  computed: {
    monogram() {
      return (this.row.displayName || '?').trim().charAt(0).toUpperCase();
    },
    licensed() {
      return !!this.row.license && this.row.license.trial !== true;
    },
    price() {
      return priceFromText(this.row.priceFrom);
    },
    // Offered to this Matomo, or, without a connection, named by the public list for its version.
    trialText() {
      const {
        row
      } = this;
      if (row.status !== 'not_installed' || !(row.trialAvailable || this.browsing && row.trialDays)) {
        return '';
      }
      return row.trialDays ? Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_CardTrialDays', String(row.trialDays)) : Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_CardTrial');
    },
    tierLabel() {
      return Object(external_CoreHome_["translate"])(this.row.tier === 'paid' ? 'FeinwerkMarketplaceConnector_TierPaid' : 'FeinwerkMarketplaceConnector_TierFree');
    }
  },
  methods: {
    translate: external_CoreHome_["translate"],
    proxied: proxied
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PluginCard/PluginCard.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PluginCard/PluginCard.vue



PluginCardvue_type_script_lang_ts.render = PluginCardvue_type_template_id_277148cd_render

/* harmony default export */ var PluginCard = (PluginCardvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/BrowseGrid/BrowseGrid.vue?vue&type=script&lang=ts




/* harmony default export */ var BrowseGridvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    PluginCard: PluginCard
  },
  emits: ['open'],
  props: {
    rows: {
      type: Array,
      required: true
    },
    browsing: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      search: '',
      category: '',
      tier: '',
      sort: ''
    };
  },
  computed: {
    categories() {
      return [...new Set(this.rows.map(r => r.category).filter(Boolean))].sort((a, b) => this.categoryLabel(a).localeCompare(this.categoryLabel(b)));
    },
    filtered() {
      const q = this.search.trim().toLowerCase();
      const rows = this.rows.filter(r => {
        if (this.category && r.category !== this.category) return false;
        if (this.tier && r.tier !== this.tier) return false;
        if (!q) return true;
        const haystack = [r.displayName, r.description, r.slug, r.category, r.category ? this.categoryLabel(r.category) : ''].join(' ').toLowerCase();
        return haystack.includes(q);
      });
      if (this.sort === 'name') {
        return [...rows].sort((a, b) => String(a.displayName).localeCompare(String(b.displayName)));
      }
      if (this.sort === 'recent') {
        // ISO 8601 dates sort as strings; plugins without a date go last.
        return [...rows].sort((a, b) => String(b.releasedAt || '').localeCompare(String(a.releasedAt || '')));
      }
      return rows;
    },
    countText() {
      const n = this.filtered.length;
      return n === 1 ? Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_ResultCountOne') : Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_ResultCount', String(n));
    }
  },
  methods: {
    translate: external_CoreHome_["translate"],
    categoryLabel: categoryLabel,
    reset() {
      this.search = '';
      this.category = '';
      this.tier = '';
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/BrowseGrid/BrowseGrid.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/BrowseGrid/BrowseGrid.vue



BrowseGridvue_type_script_lang_ts.render = BrowseGridvue_type_template_id_64982770_render

/* harmony default export */ var BrowseGrid = (BrowseGridvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/TaskList/TaskList.vue?vue&type=template&id=3d72e485

const TaskListvue_type_template_id_3d72e485_hoisted_1 = {
  class: "fwmc-tasks"
};
const TaskListvue_type_template_id_3d72e485_hoisted_2 = {
  key: 1,
  class: "fwmc-empty"
};
const TaskListvue_type_template_id_3d72e485_hoisted_3 = ["href"];
const TaskListvue_type_template_id_3d72e485_hoisted_4 = {
  key: 2,
  class: "fwmc-empty"
};
const TaskListvue_type_template_id_3d72e485_hoisted_5 = {
  key: 3,
  class: "fwmc-task-list"
};
const TaskListvue_type_template_id_3d72e485_hoisted_6 = {
  class: "fwmc-task-text"
};
const TaskListvue_type_template_id_3d72e485_hoisted_7 = ["title"];
const TaskListvue_type_template_id_3d72e485_hoisted_8 = {
  key: 1,
  class: "fwmc-task-code"
};
const TaskListvue_type_template_id_3d72e485_hoisted_9 = {
  key: 2,
  class: "fwmc-meta fwmc-task-more"
};
const TaskListvue_type_template_id_3d72e485_hoisted_10 = ["href"];
const TaskListvue_type_template_id_3d72e485_hoisted_11 = {
  class: "fwmc-task-action"
};
const TaskListvue_type_template_id_3d72e485_hoisted_12 = ["action"];
const TaskListvue_type_template_id_3d72e485_hoisted_13 = ["value"];
const TaskListvue_type_template_id_3d72e485_hoisted_14 = {
  type: "submit",
  class: "btn fwmc-primary"
};
const TaskListvue_type_template_id_3d72e485_hoisted_15 = ["href"];
const TaskListvue_type_template_id_3d72e485_hoisted_16 = {
  key: 2,
  class: "btn fwmc-primary",
  href: "index.php?module=CoreUpdater"
};
const TaskListvue_type_template_id_3d72e485_hoisted_17 = ["href", "aria-disabled"];
const TaskListvue_type_template_id_3d72e485_hoisted_18 = ["href"];
const TaskListvue_type_template_id_3d72e485_hoisted_19 = ["href"];
const TaskListvue_type_template_id_3d72e485_hoisted_20 = ["href"];
const TaskListvue_type_template_id_3d72e485_hoisted_21 = ["onClick"];
function TaskListvue_type_template_id_3d72e485_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_BatchUpdate = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("BatchUpdate");
  const _component_TrialNote = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("TrialNote");
  const _component_NewTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("NewTab");
  const _component_InstallForm = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("InstallForm");
  const _component_LicenseActions = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("LicenseActions");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TaskListvue_type_template_id_3d72e485_hoisted_1, [_ctx.batchShown ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_BatchUpdate, {
    key: 0,
    candidates: _ctx.batchCandidates,
    quiet: _ctx.tokenRejected,
    nonce: _ctx.batchNonce,
    "update-url": _ctx.batchUpdateUrl,
    "finish-url": _ctx.batchFinishUrl
  }, null, 8, ["candidates", "quiet", "nonce", "update-url", "finish-url"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.items.length && _ctx.noneInstalled ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", TaskListvue_type_template_id_3d72e485_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TasksNone')) + " ", 1), _ctx.discoverUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.discoverUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BrowseButton')), 9, TaskListvue_type_template_id_3d72e485_hoisted_3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : !_ctx.items.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", TaskListvue_type_template_id_3d72e485_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TasksEmpty')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", TaskListvue_type_template_id_3d72e485_hoisted_5, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.entries, ({
    item,
    plugin
  }) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: item.kind + ':' + (item.slug || ''),
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwmc-task", 'fwmc-task--' + item.severity])
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", TaskListvue_type_template_id_3d72e485_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.text(item)), 1), item.kind === 'update' && plugin && plugin.beta ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: 0,
      class: "fwmc-badge fwmc-badge--beta",
      title: _ctx.tr('BetaHint')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Beta')), 9, TaskListvue_type_template_id_3d72e485_hoisted_7)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), item.kind === 'db_update' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("code", TaskListvue_type_template_id_3d72e485_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.consoleCommand), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), item.kind === 'connection_auth' && _ctx.settingsUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TaskListvue_type_template_id_3d72e485_hoisted_9, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ConnectManual')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      href: _ctx.settingsUrl
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ConnectManualLink')), 9, TaskListvue_type_template_id_3d72e485_hoisted_10)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), plugin && plugin.trial && item.kind.startsWith('trial_') ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TrialNote, {
      key: 3,
      brief: "",
      row: plugin,
      trial: plugin.trial
    }, null, 8, ["row", "trial"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", TaskListvue_type_template_id_3d72e485_hoisted_11, [item.kind === 'connection_auth' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
      key: 0,
      method: "post",
      action: _ctx.connectUrl
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      type: "hidden",
      name: "nonce",
      value: _ctx.nonce
    }, null, 8, TaskListvue_type_template_id_3d72e485_hoisted_13), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", TaskListvue_type_template_id_3d72e485_hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ConnectAgain')), 1)], 8, TaskListvue_type_template_id_3d72e485_hoisted_12)) : item.kind === 'connection_offline' && _ctx.safe(_ctx.offlineDocsUrl) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 1,
      href: _ctx.offlineDocsUrl,
      target: "_blank",
      rel: "noreferrer noopener"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('OfflineLink')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, TaskListvue_type_template_id_3d72e485_hoisted_15)) : item.kind === 'db_update' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", TaskListvue_type_template_id_3d72e485_hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Task_db_update_page')), 1)) : item.kind === 'switch_pending' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 3,
      class: "btn fwmc-primary",
      href: _ctx.switchNowUrl,
      "aria-disabled": _ctx.switching,
      onClick: _cache[0] || (_cache[0] = (...args) => _ctx.onSwitchNow && _ctx.onSwitchNow(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.switching ? _ctx.tr('Working') : _ctx.tr('SwapNow')), 9, TaskListvue_type_template_id_3d72e485_hoisted_17)) : ['update', 'self_update', 'db_held'].includes(item.kind) && plugin ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_InstallForm, {
      key: 4,
      "action-url": _ctx.updateUrl,
      nonce: _ctx.nonce,
      slug: plugin.slug,
      version: plugin.latestVersion || '',
      label: _ctx.tr('UpdateTo', plugin.latestVersion || ''),
      "plugin-name": plugin.displayName,
      "is-update": true,
      "db-change": plugin.dbChange || null,
      held: item.kind === 'db_held',
      quiet: _ctx.batchShown || _ctx.tokenRejected
    }, null, 8, ["action-url", "nonce", "slug", "version", "label", "plugin-name", "db-change", "held", "quiet"])) : ['trial_confirm', 'trial_paused'].includes(item.kind) && _ctx.safe(_ctx.accountUrl) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 5,
      class: "btn fwmc-primary",
      href: _ctx.accountUrl,
      target: "_blank",
      rel: "noreferrer noopener"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Task_confirm_address')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, TaskListvue_type_template_id_3d72e485_hoisted_18)) : _ctx.buyKinds.includes(item.kind) && plugin ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 6
    }, [_ctx.licensingAvailable && plugin.licenseClaimable ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
      key: 0,
      kind: "claim",
      url: _ctx.claimUrl,
      nonce: _ctx.nonce,
      slug: plugin.slug,
      quiet: _ctx.tokenRejected
    }, null, 8, ["url", "nonce", "slug", "quiet"])) : _ctx.licensingAvailable ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
      key: 1,
      kind: "buy",
      url: _ctx.buyUrl,
      nonce: _ctx.nonce,
      slug: plugin.slug,
      quiet: _ctx.tokenRejected || item.kind === 'trial_ending'
    }, null, 8, ["url", "nonce", "slug", "quiet"])) : plugin.url && _ctx.safe(plugin.url) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 2,
      href: plugin.url,
      target: "_blank",
      rel: "noreferrer noopener"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LearnMore')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, TaskListvue_type_template_id_3d72e485_hoisted_19)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : item.kind === 'license_expiring' && _ctx.safe(_ctx.accountUrl) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 7,
      href: _ctx.accountUrl,
      target: "_blank",
      rel: "noreferrer noopener"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Task_renew')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, TaskListvue_type_template_id_3d72e485_hoisted_20)) : item.kind === 'license_claimable' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 8,
      type: "button",
      class: "btn btn-outline",
      onClick: $event => _ctx.$emit('open', item.slug)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Task_view')), 9, TaskListvue_type_template_id_3d72e485_hoisted_21)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 2);
  }), 128))]))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/TaskList/TaskList.vue?vue&type=template&id=3d72e485

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/TrialNote/TrialNote.vue?vue&type=template&id=782eb710

const TrialNotevue_type_template_id_782eb710_hoisted_1 = {
  key: 0,
  class: "fwmc-trial-note"
};
const TrialNotevue_type_template_id_782eb710_hoisted_2 = {
  key: 0
};
const TrialNotevue_type_template_id_782eb710_hoisted_3 = ["href"];
function TrialNotevue_type_template_id_782eb710_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_NewTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("NewTab");
  return _ctx.lines.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TrialNotevue_type_template_id_782eb710_hoisted_1, [_ctx.brief ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", TrialNotevue_type_template_id_782eb710_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.lines.join(' ')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.lines, line => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", {
      key: line
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(line), 1);
  }), 128)), _ctx.needsConfirmation && _ctx.safeAccountUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 2,
    href: _ctx.safeAccountUrl,
    target: "_blank",
    rel: "noreferrer noopener"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Task_confirm_address')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, TrialNotevue_type_template_id_782eb710_hoisted_3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/TrialNote/TrialNote.vue?vue&type=template&id=782eb710

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/TrialNote/TrialNote.vue?vue&type=script&lang=ts





/* harmony default export */ var TrialNotevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    NewTab: NewTab
  },
  props: {
    row: {
      type: Object,
      required: true
    },
    // The trial as it is now (the window may know more than the page's row).
    trial: {
      type: Object,
      required: true
    },
    accountUrl: {
      type: String,
      default: ''
    },
    // The task's sentence above says already that the trial ends, paused or has to be confirmed.
    brief: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    // Paused: the window's button leads there already.
    needsConfirmation() {
      return !!this.trial.confirmBy && this.trial.state !== 'paused';
    },
    safeAccountUrl() {
      return /^https?:\/\//i.test(this.accountUrl) ? this.accountUrl : '';
    },
    lines() {
      const {
        state,
        ends,
        confirmBy
      } = this.trial;
      const tr = (key, ...args) => Object(external_CoreHome_["translate"])(`FeinwerkMarketplaceConnector_${key}`, ...args);
      if (state === 'paused') {
        return this.brief ? [] : [tr('TrialPausedNote'), tr('TrialPausedNext', formatDay(ends))];
      }
      if (state === 'running' && confirmBy) {
        return this.brief ? [] : [tr('TrialConfirmBy', formatDay(confirmBy))];
      }
      const pauses = this.row.trialPauses || '';
      const key = state === 'ended' ? 'TrialEndedNote' : 'TrialEndNote';
      const price = priceFromText(this.row.priceFrom);
      return [pauses ? tr(key, pauses) : tr(`${key}General`), tr('TrialKeeps'), ...(price ? [tr('TrialPrice', price)] : [])];
    }
  },
  methods: {
    translate: external_CoreHome_["translate"]
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/TrialNote/TrialNote.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/TrialNote/TrialNote.vue



TrialNotevue_type_script_lang_ts.render = TrialNotevue_type_template_id_782eb710_render

/* harmony default export */ var TrialNote = (TrialNotevue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/TaskList/TaskList.vue?vue&type=script&lang=ts










const PREFIX = 'FeinwerkMarketplaceConnector_';
/* harmony default export */ var TaskListvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    InstallForm: InstallForm,
    LicenseActions: LicenseActions,
    BatchUpdate: BatchUpdate,
    NewTab: NewTab,
    TrialNote: TrialNote
  },
  emits: ['open'],
  inject: {
    wordpress: {
      from: 'fwmcWordPress',
      default: false
    }
  },
  props: {
    items: {
      type: Array,
      required: true
    },
    rows: {
      type: Array,
      required: true
    },
    nonce: {
      type: String,
      required: true
    },
    updateUrl: {
      type: String,
      required: true
    },
    claimUrl: {
      type: String,
      default: ''
    },
    buyUrl: {
      type: String,
      default: ''
    },
    connectUrl: {
      type: String,
      default: ''
    },
    switchNowUrl: {
      type: String,
      default: ''
    },
    accountUrl: {
      type: String,
      default: ''
    },
    offlineDocsUrl: {
      type: String,
      default: ''
    },
    discoverUrl: {
      type: String,
      default: ''
    },
    settingsUrl: {
      type: String,
      default: ''
    },
    consoleCommand: {
      type: String,
      default: ''
    },
    licensingAvailable: {
      type: Boolean,
      default: false
    },
    selfSlug: {
      type: String,
      default: 'FeinwerkMarketplaceConnector'
    },
    batchNonce: {
      type: String,
      default: ''
    },
    batchUpdateUrl: {
      type: String,
      default: ''
    },
    batchFinishUrl: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      switching: false,
      // Tasks a licence solves: claim a free seat, else buy.
      buyKinds: ['license_missing', 'trial_ended', 'trial_ending']
    };
  },
  computed: {
    // Each item with its plugin row (null for items without one, such as the connection).
    entries() {
      return this.items.map(item => ({
        item,
        plugin: this.row(item)
      }));
    },
    // The list is there and names no installed plugin but this connector.
    noneInstalled() {
      return this.rows.length > 0 && !this.rows.some(row => row.installedVersion && row.slug !== this.selfSlug);
    },
    // No update, license or purchase gets through then: "Connect again" is the one filled button.
    tokenRejected() {
      return this.items.some(item => item.kind === 'connection_auth');
    },
    // "Update all" is the one filled button then, the single updates are quiet.
    batchShown() {
      return this.batchCandidates.length > 1 && !!this.batchNonce;
    },
    // The updates of the list (plain and held for their database change), as rows. Matomo for
    // WordPress updates one plugin at a time.
    batchCandidates() {
      if (this.wordpress === true) return [];
      const slugs = this.items.filter(i => i.kind === 'update' || i.kind === 'db_held').map(i => i.slug);
      return this.rows.filter(r => slugs.includes(r.slug) && canBatch(r, this.selfSlug));
    }
  },
  methods: {
    // "Switch now" spends the page's nonce like every action: one send per page. A click that opens
    // a new tab or window leaves this page as it is.
    onSwitchNow(event) {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }
      if (!claimSubmit()) {
        event.preventDefault();
        return;
      }
      this.switching = true;
    },
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(`${PREFIX}${key}`, ...args);
    },
    row(item) {
      return this.rows.find(r => r.slug === item.slug) || null;
    },
    name(item) {
      const row = this.row(item);
      return row ? row.displayName : String(item.slug || '');
    },
    // Only an http(s) address is bound as a link.
    safe(url) {
      return /^https?:\/\//i.test(url || '');
    },
    date(value) {
      return formatDay(value);
    },
    text(item) {
      const row = this.row(item);
      switch (item.kind) {
        case 'connection_offline':
          return this.tr('OfflineNote');
        case 'connection_auth':
        case 'switch_pending':
          return this.tr(`Task_${item.kind}`);
        case 'db_update':
          return this.tr('Task_db_update', (item.components || []).join(', '));
        case 'self_update':
          return this.tr('SelfUpdateAvailable', (row === null || row === void 0 ? void 0 : row.installedVersion) || '', (row === null || row === void 0 ? void 0 : row.latestVersion) || '');
        case 'update':
          return this.tr('Task_update', this.name(item), (row === null || row === void 0 ? void 0 : row.installedVersion) || '', (row === null || row === void 0 ? void 0 : row.latestVersion) || '');
        case 'db_held':
          return this.tr('Task_db_held', this.name(item), (row === null || row === void 0 ? void 0 : row.latestVersion) || '');
        case 'license_expiring':
          return this.tr('Task_license_expiring', this.name(item), this.date(item.date || ''));
        case 'trial_ending':
        case 'trial_ended':
        case 'trial_paused':
        case 'trial_confirm':
          return this.tr(`Task_${item.kind}`, this.name(item), this.date(item.date || ''));
        default:
          return this.tr(`Task_${item.kind}`, this.name(item));
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/TaskList/TaskList.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/TaskList/TaskList.vue



TaskListvue_type_script_lang_ts.render = TaskListvue_type_template_id_3d72e485_render

/* harmony default export */ var TaskList = (TaskListvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/LicenseTable/LicenseTable.vue?vue&type=template&id=ec3b8ad0

const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_1 = {
  class: "fwmc-licenses"
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_2 = {
  class: "fwmc-licenses-intro"
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_3 = ["href"];
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_4 = {
  key: 0,
  class: "fwmc-empty"
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_5 = {
  key: 1,
  class: "fwmc-tablewrap"
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_6 = {
  class: "fwmc-table entityTable"
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_7 = {
  key: 0
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_8 = ["onClick"];
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_9 = {
  key: 0,
  class: "fwmc-badge fwmc-badge--trial"
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_10 = {
  key: 1,
  class: "fwmc-badge fwmc-badge--license-ok"
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_11 = {
  key: 2,
  class: "fwmc-badge fwmc-badge--license-missing"
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_12 = {
  key: 3,
  class: "fwmc-badge fwmc-badge--license-missing"
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_13 = {
  key: 4,
  class: "fwmc-badge fwmc-badge--license-missing"
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_14 = {
  key: 5
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_15 = {
  key: 1,
  class: "fwmc-badge fwmc-status--not_installed"
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_16 = {
  key: 0
};
const LicenseTablevue_type_template_id_ec3b8ad0_hoisted_17 = {
  key: 1,
  class: "fwmc-actions"
};
function LicenseTablevue_type_template_id_ec3b8ad0_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_NewTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("NewTab");
  const _component_LicenseActions = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("LicenseActions");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_LicensesIntro')) + " ", 1), _ctx.safeAccountUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.safeAccountUrl,
    target: "_blank",
    rel: "noreferrer noopener"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_LicensesAccount')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, LicenseTablevue_type_template_id_ec3b8ad0_hoisted_3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), !_ctx.paid.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_LicensesEmpty')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ColumnPlugin')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ColumnLicense')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ColumnInstalled')), 1), _ctx.hasActions ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("th", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_7)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.paid, row => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
      key: row.slug
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwmc-link-button",
      onClick: $event => _ctx.$emit('open', row.slug)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.displayName), 9, LicenseTablevue_type_template_id_ec3b8ad0_hoisted_8)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [row.license && _ctx.trialText(row) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.trialText(row)), 1)) : row.license ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_LicenseActive')) + " ", 1), row.license.valid_until ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" · " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_LicenseUntil', _ctx.date(row.license.valid_until))), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : row.trial && row.trial.state === 'paused' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_11, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_TrialPaused')), 1)) : row.needsLicense && row.trialEndedOn ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_TrialEnded', _ctx.date(row.trialEndedOn))), 1)) : row.needsLicense ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_NoLicense')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_14, "-"))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [row.installedVersion ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.installedVersion), 1)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_StatusNotInstalled')), 1))]), _ctx.hasActions ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_16, [_ctx.licensingAvailable && row.needsLicense && row.licenseClaimable ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
      key: 0,
      kind: "claim",
      url: _ctx.claimUrl,
      nonce: _ctx.nonce,
      slug: row.slug
    }, null, 8, ["url", "nonce", "slug"])) : _ctx.licensingAvailable && (row.needsLicense || _ctx.trialRunning(row.license)) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LicenseTablevue_type_template_id_ec3b8ad0_hoisted_17, [row.trialAvailable && _ctx.trialUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
      key: 0,
      kind: "trial",
      url: _ctx.trialUrl,
      nonce: _ctx.nonce,
      slug: row.slug
    }, null, 8, ["url", "nonce", "slug"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_LicenseActions, {
      kind: "buy",
      url: _ctx.buyUrl,
      nonce: _ctx.nonce,
      slug: row.slug,
      quiet: _ctx.quietBuy(row, !!_ctx.trialUrl)
    }, null, 8, ["url", "nonce", "slug", "quiet"])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
  }), 128))])])]))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/LicenseTable/LicenseTable.vue?vue&type=template&id=ec3b8ad0

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/LicenseTable/LicenseTable.vue?vue&type=script&lang=ts






/* harmony default export */ var LicenseTablevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    LicenseActions: LicenseActions,
    NewTab: NewTab
  },
  emits: ['open'],
  props: {
    rows: {
      type: Array,
      required: true
    },
    nonce: {
      type: String,
      required: true
    },
    claimUrl: {
      type: String,
      default: ''
    },
    buyUrl: {
      type: String,
      default: ''
    },
    trialUrl: {
      type: String,
      default: ''
    },
    accountUrl: {
      type: String,
      default: ''
    },
    licensingAvailable: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    paid() {
      return this.rows.filter(r => r.tier === 'paid' || r.needsLicense || r.license);
    },
    hasActions() {
      return this.licensingAvailable === true && this.paid.some(r => r.needsLicense || trialRunning(r.license));
    },
    safeAccountUrl() {
      return /^https?:\/\//i.test(this.accountUrl) ? this.accountUrl : '';
    }
  },
  methods: {
    quietBuy: quietBuy,
    trialRunning: trialRunning,
    translate: external_CoreHome_["translate"],
    trialText(row) {
      return trialLabel(row.license, day => this.date(day));
    },
    date(value) {
      return formatDay(value);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/LicenseTable/LicenseTable.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/LicenseTable/LicenseTable.vue



LicenseTablevue_type_script_lang_ts.render = LicenseTablevue_type_template_id_ec3b8ad0_render

/* harmony default export */ var LicenseTable = (LicenseTablevue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/PromoBanner/PromoBanner.vue?vue&type=template&id=8061b562

const PromoBannervue_type_template_id_8061b562_hoisted_1 = {
  key: 0,
  class: "fwmc-promo-offnote",
  "aria-live": "polite"
};
const PromoBannervue_type_template_id_8061b562_hoisted_2 = ["href"];
const PromoBannervue_type_template_id_8061b562_hoisted_3 = ["aria-label"];
const PromoBannervue_type_template_id_8061b562_hoisted_4 = ["src"];
const PromoBannervue_type_template_id_8061b562_hoisted_5 = {
  key: 1,
  class: "fwmc-avatar fwmc-avatar--lg",
  "aria-hidden": "true"
};
const PromoBannervue_type_template_id_8061b562_hoisted_6 = {
  class: "fwmc-promo-body"
};
const PromoBannervue_type_template_id_8061b562_hoisted_7 = {
  class: "fwmc-promo-label"
};
const PromoBannervue_type_template_id_8061b562_hoisted_8 = {
  class: "fwmc-promo-title"
};
const PromoBannervue_type_template_id_8061b562_hoisted_9 = {
  key: 0,
  class: "fwmc-promo-text"
};
const PromoBannervue_type_template_id_8061b562_hoisted_10 = {
  key: 1,
  class: "fwmc-promo-trial"
};
const PromoBannervue_type_template_id_8061b562_hoisted_11 = {
  class: "fwmc-promo-trial-text"
};
const PromoBannervue_type_template_id_8061b562_hoisted_12 = {
  key: 0,
  class: "fwmc-promo-price fwmc-promo-price--small"
};
const PromoBannervue_type_template_id_8061b562_hoisted_13 = {
  class: "fwmc-promo-actions"
};
const PromoBannervue_type_template_id_8061b562_hoisted_14 = ["href"];
const PromoBannervue_type_template_id_8061b562_hoisted_15 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "→", -1);
const PromoBannervue_type_template_id_8061b562_hoisted_16 = ["href"];
const PromoBannervue_type_template_id_8061b562_hoisted_17 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "→", -1);
const PromoBannervue_type_template_id_8061b562_hoisted_18 = {
  key: 4,
  class: "fwmc-promo-price"
};
const PromoBannervue_type_template_id_8061b562_hoisted_19 = {
  key: 5,
  class: "fwmc-promo-note"
};
const PromoBannervue_type_template_id_8061b562_hoisted_20 = ["disabled"];
const PromoBannervue_type_template_id_8061b562_hoisted_21 = ["href"];
const PromoBannervue_type_template_id_8061b562_hoisted_22 = {
  key: 2,
  class: "fwmc-sr",
  role: "status"
};
const PromoBannervue_type_template_id_8061b562_hoisted_23 = {
  key: 3,
  class: "fwmc-promo-note fwmc-promo-for"
};
const PromoBannervue_type_template_id_8061b562_hoisted_24 = {
  key: 4,
  class: "fwmc-promo-link"
};
const PromoBannervue_type_template_id_8061b562_hoisted_25 = ["value"];
const PromoBannervue_type_template_id_8061b562_hoisted_26 = ["aria-label", "title"];
const PromoBannervue_type_template_id_8061b562_hoisted_27 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "×", -1);
const PromoBannervue_type_template_id_8061b562_hoisted_28 = [PromoBannervue_type_template_id_8061b562_hoisted_27];
function PromoBannervue_type_template_id_8061b562_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_NewTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("NewTab");
  const _component_FeinwerkLogo = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeinwerkLogo");
  return _ctx.switchedOff ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PromoBannervue_type_template_id_8061b562_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoOffDone')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.settingsUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoOffUndo')), 9, PromoBannervue_type_template_id_8061b562_hoisted_2)])) : _ctx.promo && _ctx.promo.slug && !_ctx.hidden ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("aside", {
    key: 1,
    class: "fwmc-promo",
    "aria-label": _ctx.tr('PromoLabel')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwmc-promo-art", {
      'fwmc-promo-art--none': !_ctx.hasArtwork
    }])
  }, [_ctx.hasArtwork ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
    key: 0,
    src: _ctx.proxied(_ctx.promo.artworkUrl),
    alt: "",
    onError: _cache[0] || (_cache[0] = $event => _ctx.artworkFailed = true)
  }, null, 40, PromoBannervue_type_template_id_8061b562_hoisted_4)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PromoBannervue_type_template_id_8061b562_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.monogram), 1))], 2), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PromoBannervue_type_template_id_8061b562_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PromoBannervue_type_template_id_8061b562_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoLabel')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", PromoBannervue_type_template_id_8061b562_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.promo.name), 1), _ctx.promo.description ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PromoBannervue_type_template_id_8061b562_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.promo.description), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.promo.trialDays ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PromoBannervue_type_template_id_8061b562_hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PromoBannervue_type_template_id_8061b562_hoisted_11, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.promo.forAdmin ? _ctx.tr('PromoTrialAdmin', String(_ctx.promo.trialDays)) : _ctx.tr('PromoTrial', String(_ctx.promo.trialDays))), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(' ') + " "), _ctx.price ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PromoBannervue_type_template_id_8061b562_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.price), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PromoBannervue_type_template_id_8061b562_hoisted_13, [_ctx.promo.forAdmin && _ctx.safeStoreUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    class: "btn fwmc-promo-cta",
    href: _ctx.safeStoreUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoStoreCta')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, PromoBannervue_type_template_id_8061b562_hoisted_14)) : _ctx.inline ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 1,
    type: "button",
    class: "btn fwmc-promo-cta",
    onClick: _cache[1] || (_cache[1] = $event => _ctx.$emit('open', _ctx.promo.slug))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoCta')) + " ", 1), PromoBannervue_type_template_id_8061b562_hoisted_15])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 2,
    class: "btn fwmc-promo-cta",
    href: _ctx.screenUrl
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoCta')) + " ", 1), PromoBannervue_type_template_id_8061b562_hoisted_17], 8, PromoBannervue_type_template_id_8061b562_hoisted_16)), _ctx.promo.forAdmin ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 3,
    type: "button",
    class: "btn btn-outline fwmc-promo-copy",
    onClick: _cache[2] || (_cache[2] = (...args) => _ctx.copyLink && _ctx.copyLink(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.copied ? _ctx.tr('PromoLinkCopied') : _ctx.tr('PromoCopyLink')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.price && !_ctx.promo.trialDays ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PromoBannervue_type_template_id_8061b562_hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.price), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.promo.forAdmin && !_ctx.promo.trialDays ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PromoBannervue_type_template_id_8061b562_hoisted_19, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoAdminNote')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.promo.forAdmin && _ctx.promo.offUrl && _ctx.promo.offNonce ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 6,
    type: "button",
    class: "fwmc-promo-off",
    disabled: _ctx.switching,
    onClick: _cache[3] || (_cache[3] = (...args) => _ctx.switchOff && _ctx.switchOff(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.switching ? _ctx.tr('Working') : _ctx.tr('PromoSettings')), 9, PromoBannervue_type_template_id_8061b562_hoisted_20)) : !_ctx.promo.forAdmin ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 7,
    class: "fwmc-promo-off",
    href: _ctx.settingsUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoSettings')), 9, PromoBannervue_type_template_id_8061b562_hoisted_21)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FeinwerkLogo, {
    class: "fwmc-promo-logo"
  })]), _ctx.promo.forAdmin ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PromoBannervue_type_template_id_8061b562_hoisted_22, [_ctx.copied ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoLinkCopied')) + ". " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoLinkFor')), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.linkGiven ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PromoBannervue_type_template_id_8061b562_hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoLinkFor')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.copyByHand ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("label", PromoBannervue_type_template_id_8061b562_hoisted_24, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PromoCopyByHand')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    ref: "address",
    type: "text",
    class: "browser-default",
    readonly: "",
    value: _ctx.windowAddress,
    onFocus: _cache[4] || (_cache[4] = (...args) => _ctx.selectAll && _ctx.selectAll(...args))
  }, null, 40, PromoBannervue_type_template_id_8061b562_hoisted_25)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwmc-promo-close",
    "aria-label": _ctx.tr('PromoClose'),
    title: _ctx.tr('PromoClose'),
    onClick: _cache[5] || (_cache[5] = (...args) => _ctx.dismiss && _ctx.dismiss(...args))
  }, PromoBannervue_type_template_id_8061b562_hoisted_28, 8, PromoBannervue_type_template_id_8061b562_hoisted_26)], 8, PromoBannervue_type_template_id_8061b562_hoisted_3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PromoBanner/PromoBanner.vue?vue&type=template&id=8061b562

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/FeinwerkLogo/FeinwerkLogo.vue?vue&type=template&id=2e742a82

const FeinwerkLogovue_type_template_id_2e742a82_hoisted_1 = {
  class: "fwlogo",
  "aria-hidden": "true"
};
const FeinwerkLogovue_type_template_id_2e742a82_hoisted_2 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("svg", {
  class: "fwlogo__mark",
  viewBox: "0 0 48 48",
  width: "18",
  height: "18",
  focusable: "false"
}, [/*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  class: "fwlogo__core",
  cx: "24",
  cy: "24",
  r: "5.4"
}), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("g", {
  class: "fwlogo__dots",
  opacity: "0.9"
}, [/*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "16",
  cy: "24",
  r: "2.9"
}), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "32",
  cy: "24",
  r: "2.9"
}), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "24",
  cy: "16",
  r: "2.9"
}), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "24",
  cy: "32",
  r: "2.9"
})]), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("g", {
  class: "fwlogo__dots",
  opacity: "0.55"
}, [/*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "16",
  cy: "16",
  r: "2.5"
}), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "32",
  cy: "16",
  r: "2.5"
}), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "16",
  cy: "32",
  r: "2.5"
}), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "32",
  cy: "32",
  r: "2.5"
})]), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("g", {
  class: "fwlogo__dots",
  opacity: "0.35"
}, [/*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "8",
  cy: "24",
  r: "2.1"
}), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "40",
  cy: "24",
  r: "2.1"
}), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "24",
  cy: "8",
  r: "2.1"
}), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "24",
  cy: "40",
  r: "2.1"
})])], -1);
const FeinwerkLogovue_type_template_id_2e742a82_hoisted_3 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwlogo__word"
}, [/*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("feinwerk"), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwlogo__sub"
}, " plugins")], -1);
const FeinwerkLogovue_type_template_id_2e742a82_hoisted_4 = [FeinwerkLogovue_type_template_id_2e742a82_hoisted_2, FeinwerkLogovue_type_template_id_2e742a82_hoisted_3];
function FeinwerkLogovue_type_template_id_2e742a82_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", FeinwerkLogovue_type_template_id_2e742a82_hoisted_1, FeinwerkLogovue_type_template_id_2e742a82_hoisted_4);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/FeinwerkLogo/FeinwerkLogo.vue?vue&type=template&id=2e742a82

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/FeinwerkLogo/FeinwerkLogo.vue?vue&type=script&lang=ts

/* harmony default export */ var FeinwerkLogovue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/FeinwerkLogo/FeinwerkLogo.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/FeinwerkLogo/FeinwerkLogo.vue



FeinwerkLogovue_type_script_lang_ts.render = FeinwerkLogovue_type_template_id_2e742a82_render

/* harmony default export */ var FeinwerkLogo = (FeinwerkLogovue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/copyText.ts
/**
 * Copies a text to the clipboard. False when the browser refuses; the caller then shows the text to
 * copy by hand. navigator.clipboard exists only on https, so Matomo on http takes the older way.
 */
async function copyText(text) {
  if (window.isSecureContext && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      // not allowed here: the older way
    }
  }
  const focused = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.setAttribute('aria-hidden', 'true');
  field.style.cssText = 'position:fixed;top:0;left:-9999px;';
  document.body.appendChild(field);
  let copied = false;
  try {
    field.select();
    copied = document.execCommand('copy');
  } catch (e) {
    copied = false;
  }
  field.remove();
  if (focused) {
    focused.focus({
      preventScroll: true
    });
  }
  return copied;
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/PromoBanner/PromoBanner.vue?vue&type=script&lang=ts







const HIDE_DAYS = 30;
const COPIED_MS = 4000;
function storageKey(slug) {
  return `fwmc.promo.hidden.${slug}`;
}
/* harmony default export */ var PromoBannervue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    FeinwerkLogo: FeinwerkLogo,
    NewTab: NewTab
  },
  emits: ['open'],
  props: {
    promo: {
      type: Object,
      default: null
    },
    // On the Discover tab the button opens the plugin window right there.
    inline: {
      type: Boolean,
      default: false
    }
  },
  data() {
    let hidden = false;
    try {
      var _this$promo;
      const at = Number(window.localStorage.getItem(storageKey(((_this$promo = this.promo) === null || _this$promo === void 0 ? void 0 : _this$promo.slug) || '')) || 0);
      hidden = at > 0 && Date.now() - at < HIDE_DAYS * 86400000;
    } catch (e) {
      // blocked storage: the banner shows
    }
    return {
      hidden,
      artworkFailed: false,
      switching: false,
      switchedOff: false,
      copied: false,
      copiedTimer: 0,
      copyByHand: false,
      linkGiven: false
    };
  },
  beforeUnmount() {
    window.clearTimeout(this.copiedTimer);
  },
  computed: {
    hasArtwork() {
      var _this$promo2;
      return !!((_this$promo2 = this.promo) !== null && _this$promo2 !== void 0 && _this$promo2.artworkUrl) && !this.artworkFailed;
    },
    monogram() {
      var _this$promo3;
      return (((_this$promo3 = this.promo) === null || _this$promo3 === void 0 ? void 0 : _this$promo3.name) || '?').trim().charAt(0).toUpperCase();
    },
    price() {
      var _this$promo4;
      return priceFromText((_this$promo4 = this.promo) === null || _this$promo4 === void 0 ? void 0 : _this$promo4.priceFrom);
    },
    // Store-controlled URL: bound as an href only when it is http(s).
    safeStoreUrl() {
      var _this$promo5;
      const url = ((_this$promo5 = this.promo) === null || _this$promo5 === void 0 ? void 0 : _this$promo5.storeUrl) || '';
      return /^https?:\/\//i.test(url) ? url : '';
    },
    screenUrl() {
      var _this$promo6;
      const slug = encodeURIComponent(((_this$promo6 = this.promo) === null || _this$promo6 === void 0 ? void 0 : _this$promo6.slug) || '');
      return `index.php?module=FeinwerkMarketplaceConnector&action=index&fwmc_open=${slug}`;
    },
    // The same page as an absolute address: as this browser reaches Matomo, so also behind a proxy.
    windowAddress() {
      return new URL(this.screenUrl, window.location.href).href;
    },
    settingsUrl() {
      return 'index.php?module=CoreAdminHome&action=generalSettings#/FeinwerkMarketplaceConnector';
    }
  },
  methods: {
    proxied: proxied,
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(`FeinwerkMarketplaceConnector_${key}`, ...args);
    },
    // One click switches all recommendations off (the setting "Show recommendations"); General
    // settings switch them on again. If that fails, the settings page opens instead.
    async switchOff() {
      var _this$promo7;
      const url = ((_this$promo7 = this.promo) === null || _this$promo7 === void 0 ? void 0 : _this$promo7.offUrl) || '';
      if (this.switching || !url) {
        return;
      }
      this.switching = true;
      try {
        var _this$promo8;
        const response = await fetch(url, {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Accept: 'application/json'
          },
          body: new URLSearchParams({
            nonce: ((_this$promo8 = this.promo) === null || _this$promo8 === void 0 ? void 0 : _this$promo8.offNonce) || ''
          })
        });
        const result = await response.json();
        if (result && result.off) {
          this.switchedOff = true;
          return;
        }
      } catch (e) {
        // no answer of ours: fall back to the settings page
      }
      window.location.href = this.settingsUrl;
    },
    async copyLink(event) {
      const button = event.currentTarget;
      window.clearTimeout(this.copiedTimer);
      // a second click is said again
      this.copied = false;
      // "Link copied" is shorter, on a phone by two lines: everything keeps its place.
      button.style.minWidth = `${button.offsetWidth}px`;
      button.style.minHeight = `${button.offsetHeight}px`;
      this.copied = await copyText(this.windowAddress);
      this.copyByHand = !this.copied;
      this.linkGiven = true;
      if (this.copied) {
        this.copiedTimer = window.setTimeout(() => {
          this.copied = false;
          button.style.minWidth = '';
          button.style.minHeight = '';
        }, COPIED_MS);
        return;
      }
      button.style.minWidth = '';
      button.style.minHeight = '';
      this.$nextTick(() => {
        const address = this.$refs.address;
        if (address) {
          address.focus();
        }
      });
    },
    selectAll(event) {
      const field = event.target;
      field.select();
      // the browser scrolls to the end of the selection: show the start of the address
      window.requestAnimationFrame(() => {
        field.scrollLeft = 0;
      });
    },
    dismiss() {
      this.hidden = true;
      try {
        var _this$promo9;
        window.localStorage.setItem(storageKey(((_this$promo9 = this.promo) === null || _this$promo9 === void 0 ? void 0 : _this$promo9.slug) || ''), String(Date.now()));
      } catch (e) {
        // blocked storage: hidden until the page reloads
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PromoBanner/PromoBanner.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PromoBanner/PromoBanner.vue



PromoBannervue_type_script_lang_ts.render = PromoBannervue_type_template_id_8061b562_render

/* harmony default export */ var PromoBanner = (PromoBannervue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/StarterCard/StarterCard.vue?vue&type=template&id=85d2b726

const StarterCardvue_type_template_id_85d2b726_hoisted_1 = ["aria-label"];
const StarterCardvue_type_template_id_85d2b726_hoisted_2 = {
  class: "fwmc-promo-art"
};
const StarterCardvue_type_template_id_85d2b726_hoisted_3 = ["src"];
const StarterCardvue_type_template_id_85d2b726_hoisted_4 = {
  key: 1,
  class: "fwmc-avatar fwmc-avatar--lg",
  "aria-hidden": "true"
};
const StarterCardvue_type_template_id_85d2b726_hoisted_5 = {
  class: "fwmc-promo-body"
};
const StarterCardvue_type_template_id_85d2b726_hoisted_6 = {
  class: "fwmc-promo-label"
};
const StarterCardvue_type_template_id_85d2b726_hoisted_7 = {
  class: "fwmc-promo-title"
};
const StarterCardvue_type_template_id_85d2b726_hoisted_8 = {
  class: "fwmc-promo-text"
};
const StarterCardvue_type_template_id_85d2b726_hoisted_9 = {
  class: "fwmc-promo-actions"
};
const StarterCardvue_type_template_id_85d2b726_hoisted_10 = ["aria-label", "title"];
const StarterCardvue_type_template_id_85d2b726_hoisted_11 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "×", -1);
const StarterCardvue_type_template_id_85d2b726_hoisted_12 = [StarterCardvue_type_template_id_85d2b726_hoisted_11];
function StarterCardvue_type_template_id_85d2b726_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_InstallForm = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("InstallForm");
  const _component_FeinwerkLogo = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeinwerkLogo");
  return !_ctx.closed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("aside", {
    key: 0,
    class: "fwmc-promo fwmc-starter",
    "aria-label": _ctx.tr('StarterLabel')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", StarterCardvue_type_template_id_85d2b726_hoisted_2, [_ctx.starter.artworkUrl && !_ctx.artworkFailed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
    key: 0,
    src: _ctx.proxied(_ctx.starter.artworkUrl),
    alt: "",
    onError: _cache[0] || (_cache[0] = $event => _ctx.artworkFailed = true)
  }, null, 40, StarterCardvue_type_template_id_85d2b726_hoisted_3)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", StarterCardvue_type_template_id_85d2b726_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.monogram), 1))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", StarterCardvue_type_template_id_85d2b726_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", StarterCardvue_type_template_id_85d2b726_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StarterLabel')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", StarterCardvue_type_template_id_85d2b726_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.starter.name), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", StarterCardvue_type_template_id_85d2b726_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.starter.line), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", StarterCardvue_type_template_id_85d2b726_hoisted_9, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_InstallForm, {
    "action-url": _ctx.installUrl,
    nonce: _ctx.nonce,
    slug: _ctx.starter.slug,
    version: _ctx.starter.version,
    label: _ctx.tr('StarterInstall'),
    "plugin-name": _ctx.starter.name,
    then: "starter"
  }, null, 8, ["action-url", "nonce", "slug", "version", "label", "plugin-name"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FeinwerkLogo, {
    class: "fwmc-promo-logo"
  })])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwmc-promo-close",
    "aria-label": _ctx.tr('StarterClose'),
    title: _ctx.tr('StarterClose'),
    onClick: _cache[1] || (_cache[1] = (...args) => _ctx.close && _ctx.close(...args))
  }, StarterCardvue_type_template_id_85d2b726_hoisted_12, 8, StarterCardvue_type_template_id_85d2b726_hoisted_10)], 8, StarterCardvue_type_template_id_85d2b726_hoisted_1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/StarterCard/StarterCard.vue?vue&type=template&id=85d2b726

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/StarterCard/StarterCard.vue?vue&type=script&lang=ts





/* harmony default export */ var StarterCardvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    InstallForm: InstallForm,
    FeinwerkLogo: FeinwerkLogo
  },
  props: {
    starter: {
      type: Object,
      required: true
    },
    installUrl: {
      type: String,
      required: true
    },
    nonce: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      closed: false,
      artworkFailed: false
    };
  },
  computed: {
    monogram() {
      return (this.starter.name || '?').trim().charAt(0).toUpperCase();
    }
  },
  methods: {
    proxied: proxied,
    tr(key) {
      return Object(external_CoreHome_["translate"])(`FeinwerkMarketplaceConnector_${key}`);
    },
    // Closed at once; the server forgets the card (StarterCard::close), so it does not come back.
    async close() {
      this.closed = true;
      try {
        await fetch(this.starter.closeUrl, {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Accept: 'application/json'
          },
          body: new URLSearchParams({
            nonce: this.starter.closeNonce
          })
        });
      } catch (e) {
        // no answer: the card may show again on the next visit
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/StarterCard/StarterCard.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/StarterCard/StarterCard.vue



StarterCardvue_type_script_lang_ts.render = StarterCardvue_type_template_id_85d2b726_render

/* harmony default export */ var StarterCard = (StarterCardvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/DetailModal/DetailModal.vue?vue&type=template&id=09f12a66

const DetailModalvue_type_template_id_09f12a66_hoisted_1 = {
  class: "fwmc fwmc-modal uiControl"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_2 = {
  key: 0
};
const DetailModalvue_type_template_id_09f12a66_hoisted_3 = ["action"];
const DetailModalvue_type_template_id_09f12a66_hoisted_4 = ["value"];
const DetailModalvue_type_template_id_09f12a66_hoisted_5 = {
  type: "submit",
  class: "btn fwmc-primary"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_6 = {
  key: 1,
  class: "loadingPiwik"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_7 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("img", {
  src: "plugins/Morpheus/images/loading-blue.gif",
  alt: ""
}, null, -1);
const DetailModalvue_type_template_id_09f12a66_hoisted_8 = {
  key: 2,
  class: "alert alert-warning"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_9 = {
  key: 0,
  class: "fwmc-note"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_10 = {
  class: "fwmc-modal-head"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_11 = {
  class: "fwmc-card-media fwmc-card-media--modal"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_12 = ["src", "alt"];
const DetailModalvue_type_template_id_09f12a66_hoisted_13 = {
  key: 1,
  class: "fwmc-avatar fwmc-avatar--lg"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_14 = {
  class: "fwmc-modal-headtext"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_15 = {
  tabindex: "-1",
  class: "fwmc-modal-title"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_16 = {
  key: 0,
  class: "fwmc-sub"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_17 = {
  class: "fwmc-meta"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_18 = {
  key: 0,
  class: "fwmc-badge fwmc-badge--category"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_19 = {
  class: "fwmc-cta fwmc-cta--top"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_20 = ["href"];
const DetailModalvue_type_template_id_09f12a66_hoisted_21 = ["href"];
const DetailModalvue_type_template_id_09f12a66_hoisted_22 = ["title"];
const DetailModalvue_type_template_id_09f12a66_hoisted_23 = ["title"];
const DetailModalvue_type_template_id_09f12a66_hoisted_24 = ["href", "title"];
const DetailModalvue_type_template_id_09f12a66_hoisted_25 = ["href"];
const DetailModalvue_type_template_id_09f12a66_hoisted_26 = {
  key: 9,
  class: "fwmc-badge fwmc-status--installed"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_27 = {
  key: 10,
  class: "fwmc-meta"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_28 = {
  key: 12,
  class: "fwmc-license-state"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_29 = {
  key: 0,
  class: "fwmc-badge fwmc-badge--trial"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_30 = {
  key: 1,
  class: "fwmc-badge fwmc-badge--license-ok"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_31 = {
  key: 2,
  class: "fwmc-badge fwmc-badge--license-missing"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_32 = {
  key: 3,
  class: "fwmc-badge fwmc-badge--license-missing"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_33 = {
  key: 4,
  class: "fwmc-badge fwmc-badge--license-missing"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_34 = {
  key: 2,
  class: "fwmc-trial-pitch"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_35 = {
  key: 0
};
const DetailModalvue_type_template_id_09f12a66_hoisted_36 = ["href"];
const DetailModalvue_type_template_id_09f12a66_hoisted_37 = {
  key: 3,
  class: "fwmc-trial-pitch"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_38 = {
  key: 4,
  class: "fwmc-trial-pitch"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_39 = ["href"];
const DetailModalvue_type_template_id_09f12a66_hoisted_40 = {
  class: "fwmc-modal-columns"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_41 = {
  class: "fwmc-modal-main"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_42 = ["innerHTML"];
const DetailModalvue_type_template_id_09f12a66_hoisted_43 = {
  class: "fwmc-shots"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_44 = ["onClick"];
const DetailModalvue_type_template_id_09f12a66_hoisted_45 = ["src", "alt"];
const DetailModalvue_type_template_id_09f12a66_hoisted_46 = {
  key: 0,
  class: "fwmc-modal-side"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_47 = {
  class: "fwmc-features"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_48 = ["action", "onSubmit"];
const DetailModalvue_type_template_id_09f12a66_hoisted_49 = ["value"];
const DetailModalvue_type_template_id_09f12a66_hoisted_50 = ["value"];
const DetailModalvue_type_template_id_09f12a66_hoisted_51 = ["value"];
const DetailModalvue_type_template_id_09f12a66_hoisted_52 = ["disabled", "aria-busy"];
const DetailModalvue_type_template_id_09f12a66_hoisted_53 = ["href"];
const DetailModalvue_type_template_id_09f12a66_hoisted_54 = {
  class: "fwmc-modal-foot"
};
const DetailModalvue_type_template_id_09f12a66_hoisted_55 = {
  key: 0,
  class: "fwmc-versions fwmc-plans-fold"
};
const _hoisted_56 = {
  class: "fwmc-plans-folded"
};
const _hoisted_57 = {
  key: 1,
  class: "fwmc-versions"
};
const _hoisted_58 = {
  class: "fwmc-tablewrap"
};
const _hoisted_59 = {
  class: "fwmc-table entityTable"
};
const _hoisted_60 = {
  key: 0,
  class: "fwmc-badge fwmc-badge--dbwarn"
};
const _hoisted_61 = {
  class: "fwmc-cta"
};
const _hoisted_62 = ["href"];
const _hoisted_63 = ["href"];
const _hoisted_64 = ["title"];
const _hoisted_65 = ["title"];
const _hoisted_66 = ["href", "title"];
const _hoisted_67 = ["href"];
const _hoisted_68 = {
  key: 9,
  class: "fwmc-badge fwmc-status--installed"
};
const _hoisted_69 = {
  key: 10,
  class: "fwmc-meta"
};
const _hoisted_70 = ["aria-label"];
const _hoisted_71 = ["src", "alt"];
function DetailModalvue_type_template_id_09f12a66_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ConnectActions = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ConnectActions");
  const _component_InstallForm = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("InstallForm");
  const _component_LicenseActions = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("LicenseActions");
  const _component_NewTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("NewTab");
  const _component_TrialNote = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("TrialNote");
  const _component_PlanCard = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PlanCard");
  const _component_BugReportForm = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("BugReportForm");
  const _component_MatomoDialog = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("MatomoDialog");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_MatomoDialog, {
    modelValue: _ctx.opened,
    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => _ctx.opened = $event),
    onClose: _cache[7] || (_cache[7] = $event => _ctx.$emit('close'))
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_1, [_ctx.notice && _ctx.notice.message ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
      key: 0,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["alert fwmc-window-notice", _ctx.noticeClass])
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.notice.message), 1), _ctx.notice.connect ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", DetailModalvue_type_template_id_09f12a66_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_NoAccountNext')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.notice.connect && _ctx.connectUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
      key: 1,
      method: "post",
      action: _ctx.connectUrl,
      onSubmit: _cache[0] || (_cache[0] = (...args) => _ctx.onConnectSubmit && _ctx.onConnectSubmit(...args))
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      type: "hidden",
      name: "nonce",
      value: _ctx.nonce
    }, null, 8, DetailModalvue_type_template_id_09f12a66_hoisted_4), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", DetailModalvue_type_template_id_09f12a66_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ConnectButton')), 1)], 40, DetailModalvue_type_template_id_09f12a66_hoisted_3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.loading ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_6, [DetailModalvue_type_template_id_09f12a66_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('General_Loading')), 1)])) : _ctx.errorMessage !== null ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DetailError')) + " " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.errorMessage) + " ", 1), _ctx.slug ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 0,
      type: "button",
      class: "btn btn-outline fwmc-retry",
      onClick: _cache[1] || (_cache[1] = $event => _ctx.open(_ctx.slug))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_TryAgain')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : _ctx.detail ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 3
    }, [_ctx.stale ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(_ctx.errorKind === 'auth' ? 'FeinwerkMarketplaceConnector_AuthErrorNote' : 'FeinwerkMarketplaceConnector_CachedNote')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_11, [_ctx.detail.artwork_url && !_ctx.artworkFailed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("img", {
      key: 0,
      src: _ctx.proxied(_ctx.detail.artwork_url),
      alt: _ctx.detail.display_name,
      onError: _cache[2] || (_cache[2] = $event => _ctx.artworkFailed = true)
    }, null, 40, DetailModalvue_type_template_id_09f12a66_hoisted_12)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", DetailModalvue_type_template_id_09f12a66_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.monogram), 1))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_14, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h2", DetailModalvue_type_template_id_09f12a66_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.detail.display_name), 1), _ctx.description ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", DetailModalvue_type_template_id_09f12a66_hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.description), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", DetailModalvue_type_template_id_09f12a66_hoisted_17, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwmc-badge", 'fwmc-badge--' + _ctx.detail.tier])
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tierLabel(_ctx.detail.tier)), 3), _ctx.detail.category ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", DetailModalvue_type_template_id_09f12a66_hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.categoryLabel(_ctx.detail.category)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.latestVersionInfo ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" · v" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.latestVersionInfo.version) + " ", 1), _ctx.latestVersionInfo.matomo_min ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" · Matomo ≥ " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.latestVersionInfo.matomo_min), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.latestVersionInfo.php_min ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" · PHP ≥ " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.latestVersionInfo.php_min), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_19, [_ctx.cta === 'connect' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_ConnectActions, {
      key: 0,
      "connect-url": _ctx.connectUrl,
      nonce: _ctx.nonce,
      row: _ctx.row
    }, null, 8, ["connect-url", "nonce", "row"])) : _ctx.cta === 'install' || _ctx.cta === 'update' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_InstallForm, {
      key: 1,
      "action-url": _ctx.actionUrl,
      nonce: _ctx.nonce,
      slug: _ctx.slug,
      version: _ctx.row.latestVersion,
      label: _ctx.cta === 'install' ? _ctx.translate('FeinwerkMarketplaceConnector_Install') : _ctx.translate('FeinwerkMarketplaceConnector_UpdateTo', _ctx.row.latestVersion),
      "plugin-name": _ctx.row.displayName,
      "is-update": _ctx.cta === 'update',
      "db-change": _ctx.row.dbChange || null,
      held: _ctx.cta === 'update' && _ctx.targetHasDbWarning
    }, null, 8, ["action-url", "nonce", "slug", "version", "label", "plugin-name", "is-update", "db-change", "held"])) : _ctx.cta === 'claim' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
      key: 2,
      kind: "claim",
      url: _ctx.claimUrl,
      nonce: _ctx.nonce,
      slug: _ctx.slug
    }, null, 8, ["url", "nonce", "slug"])) : _ctx.cta === 'buyhere' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 3
    }, [_ctx.trialOffered ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
      key: 0,
      kind: "trial",
      url: _ctx.trialUrl,
      nonce: _ctx.nonce,
      slug: _ctx.slug,
      days: _ctx.row.trialDays || 0
    }, null, 8, ["url", "nonce", "slug", "days"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.paused ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 1,
      class: "btn fwmc-primary",
      href: _ctx.safeAccountUrl,
      target: "_blank",
      rel: "noreferrer noopener"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Task_confirm_address')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, DetailModalvue_type_template_id_09f12a66_hoisted_20)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_LicenseActions, {
      kind: "buy",
      url: _ctx.buyUrl,
      nonce: _ctx.nonce,
      slug: _ctx.slug,
      quiet: _ctx.trialOffered || _ctx.paused
    }, null, 8, ["url", "nonce", "slug", "quiet"])], 64)) : _ctx.cta === 'buy' && _ctx.safeStorefrontUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 4,
      href: _ctx.safeStorefrontUrl,
      target: "_blank",
      rel: "noreferrer noopener",
      class: "fwmc-buy-link"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_BuyOnMarketplace')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, DetailModalvue_type_template_id_09f12a66_hoisted_21)) : _ctx.cta === 'dev' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: 5,
      class: "fwmc-badge fwmc-status--not_installed",
      title: _ctx.translate('FeinwerkMarketplaceConnector_DevCheckoutHint')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DevCheckout')), 9, DetailModalvue_type_template_id_09f12a66_hoisted_22)) : _ctx.cta === 'switching' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: 6,
      class: "fwmc-badge fwmc-status--not_installed",
      title: _ctx.translate('FeinwerkMarketplaceConnector_SwitchingHint')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Switching')), 9, DetailModalvue_type_template_id_09f12a66_hoisted_23)) : _ctx.cta === 'activate' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 7,
      class: "btn fwmc-primary",
      href: _ctx.activateHref,
      title: _ctx.translate('FeinwerkMarketplaceConnector_StatusInactiveHint')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Activate')), 9, DetailModalvue_type_template_id_09f12a66_hoisted_24)) : _ctx.cta === 'current' && _ctx.row.openUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 8,
      class: "btn fwmc-primary",
      href: _ctx.row.openUrl
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_OpenPlugin')), 9, DetailModalvue_type_template_id_09f12a66_hoisted_25)) : _ctx.cta === 'current' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", DetailModalvue_type_template_id_09f12a66_hoisted_26, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_StatusCurrent')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", DetailModalvue_type_template_id_09f12a66_hoisted_27, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.noVersionText), 1)), _ctx.buyDuringTrial ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
      key: 11,
      kind: "buy",
      quiet: "",
      url: _ctx.buyUrl,
      nonce: _ctx.nonce,
      slug: _ctx.slug
    }, null, 8, ["url", "nonce", "slug"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.licenseState ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_28, [_ctx.row && _ctx.row.license && _ctx.trialText ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", DetailModalvue_type_template_id_09f12a66_hoisted_29, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.trialText), 1)) : _ctx.row && _ctx.row.license ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", DetailModalvue_type_template_id_09f12a66_hoisted_30, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_LicenseActive')) + " ", 1), _ctx.row.license.valid_until ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" · " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_LicenseUntil', _ctx.formatDay(_ctx.row.license.valid_until))), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : _ctx.trial && _ctx.trial.state === 'paused' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", DetailModalvue_type_template_id_09f12a66_hoisted_31, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_TrialPaused')), 1)) : _ctx.row && _ctx.row.needsLicense && _ctx.row.trialEndedOn ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", DetailModalvue_type_template_id_09f12a66_hoisted_32, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_TrialEnded', _ctx.formatDay(_ctx.row.trialEndedOn))), 1)) : _ctx.row && _ctx.row.needsLicense ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", DetailModalvue_type_template_id_09f12a66_hoisted_33, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_NoLicense')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.trial && _ctx.trialNote ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TrialNote, {
      key: 1,
      row: _ctx.row,
      trial: _ctx.trial,
      "account-url": _ctx.accountUrl
    }, null, 8, ["row", "trial", "account-url"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.cta === 'connect' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_34, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.connectPitch), 1), _ctx.priceLine ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", DetailModalvue_type_template_id_09f12a66_hoisted_35, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.priceLine), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.safeStorefrontUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 1,
      href: _ctx.safeStorefrontUrl,
      target: "_blank",
      rel: "noreferrer noopener"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ViewInStore')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, DetailModalvue_type_template_id_09f12a66_hoisted_36)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : _ctx.cta === 'buyhere' && _ctx.trialOffered ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", DetailModalvue_type_template_id_09f12a66_hoisted_37, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_TrialPitch')), 1)) : _ctx.cta === 'buyhere' && _ctx.trialReasonText ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", DetailModalvue_type_template_id_09f12a66_hoisted_38, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.trialReasonText) + " ", 1), _ctx.trialReasonAccount ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 0,
      href: _ctx.trialReasonAccount,
      target: "_blank",
      rel: "noreferrer noopener"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Task_confirm_address')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, DetailModalvue_type_template_id_09f12a66_hoisted_39)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_40, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_41, [_ctx.longDescription ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
      key: 0,
      ref: "description",
      innerHTML: _ctx.$sanitize(_ctx.longDescription)
    }, null, 8, DetailModalvue_type_template_id_09f12a66_hoisted_42)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.screenshots.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Screenshots')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_43, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.screenshots, (shot, i) => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: shot,
        type: "button",
        class: "fwmc-shot",
        onClick: $event => _ctx.lightbox = shot
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("img", {
        src: _ctx.proxied(shot),
        onError: _cache[3] || (_cache[3] = (...args) => _ctx.hideImage && _ctx.hideImage(...args)),
        alt: `${_ctx.translate('FeinwerkMarketplaceConnector_Screenshots')} ${i + 1}`
      }, null, 40, DetailModalvue_type_template_id_09f12a66_hoisted_45)], 8, DetailModalvue_type_template_id_09f12a66_hoisted_44);
    }), 128))])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.features.length || _ctx.plans.length && !_ctx.ownsLicense ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_46, [_ctx.features.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Features')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", DetailModalvue_type_template_id_09f12a66_hoisted_47, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.features, f => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: f
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(f), 1);
    }), 128))])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.plans.length && !_ctx.ownsLicense ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Plans')), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.plans, plan => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: plan.name_en
      }, [_ctx.planCheckout(plan) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
        key: 0,
        method: "post",
        action: _ctx.buyUrl,
        class: "fwmc-plan-form",
        onSubmit: $event => _ctx.onPlanSubmit($event, plan)
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        type: "hidden",
        name: "nonce",
        value: _ctx.nonce
      }, null, 8, DetailModalvue_type_template_id_09f12a66_hoisted_49), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        type: "hidden",
        name: "slug",
        value: _ctx.slug
      }, null, 8, DetailModalvue_type_template_id_09f12a66_hoisted_50), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        type: "hidden",
        name: "plan",
        value: plan.id
      }, null, 8, DetailModalvue_type_template_id_09f12a66_hoisted_51), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "submit",
        class: "fwmc-plan-link fwmc-plan-button",
        disabled: _ctx.planBusy !== null,
        "aria-busy": _ctx.planBusy === plan.id
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PlanCard, {
        plan: plan,
        buy: "",
        busy: _ctx.planBusy === plan.id
      }, null, 8, ["plan", "busy"])], 8, DetailModalvue_type_template_id_09f12a66_hoisted_52)], 40, DetailModalvue_type_template_id_09f12a66_hoisted_48)) : _ctx.safeStorefrontUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
        key: 1,
        href: _ctx.safeStorefrontUrl,
        target: "_blank",
        rel: "noreferrer noopener",
        class: "fwmc-plan-link"
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PlanCard, {
        plan: plan
      }, null, 8, ["plan"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab, {
        "words-only": ""
      })], 8, DetailModalvue_type_template_id_09f12a66_hoisted_53)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PlanCard, {
        key: 2,
        plan: plan
      }, null, 8, ["plan"]))], 64);
    }), 128))], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DetailModalvue_type_template_id_09f12a66_hoisted_54, [_ctx.plans.length && _ctx.ownsLicense ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("details", DetailModalvue_type_template_id_09f12a66_hoisted_55, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Plans')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_56, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.plans, plan => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PlanCard, {
        key: plan.name_en,
        plan: plan
      }, null, 8, ["plan"]);
    }), 128))])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.connected && _ctx.detail.versions && _ctx.detail.versions.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("details", _hoisted_57, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Versions')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_58, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", _hoisted_59, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.detail.versions, v => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
        key: v.version
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, "v" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(v.version), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.formatDay(v.released_at)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.channelLabel(v.channel)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [v.matomo_min ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 0
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Matomo ≥ " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(v.matomo_min), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), v.php_min ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 1
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" · PHP ≥ " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(v.php_min), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [v.db_warning ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_60, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DbWarning')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]);
    }), 128))])])])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_61, [_ctx.cta === 'connect' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_ConnectActions, {
      key: 0,
      "connect-url": _ctx.connectUrl,
      nonce: _ctx.nonce,
      row: _ctx.row
    }, null, 8, ["connect-url", "nonce", "row"])) : _ctx.cta === 'install' || _ctx.cta === 'update' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_InstallForm, {
      key: 1,
      "action-url": _ctx.actionUrl,
      nonce: _ctx.nonce,
      slug: _ctx.slug,
      version: _ctx.row.latestVersion,
      label: _ctx.cta === 'install' ? _ctx.translate('FeinwerkMarketplaceConnector_Install') : _ctx.translate('FeinwerkMarketplaceConnector_UpdateTo', _ctx.row.latestVersion),
      "plugin-name": _ctx.row.displayName,
      "is-update": _ctx.cta === 'update',
      "db-change": _ctx.row.dbChange || null,
      held: _ctx.cta === 'update' && _ctx.targetHasDbWarning
    }, null, 8, ["action-url", "nonce", "slug", "version", "label", "plugin-name", "is-update", "db-change", "held"])) : _ctx.cta === 'claim' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
      key: 2,
      kind: "claim",
      url: _ctx.claimUrl,
      nonce: _ctx.nonce,
      slug: _ctx.slug
    }, null, 8, ["url", "nonce", "slug"])) : _ctx.cta === 'buyhere' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 3
    }, [_ctx.trialOffered ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
      key: 0,
      kind: "trial",
      url: _ctx.trialUrl,
      nonce: _ctx.nonce,
      slug: _ctx.slug,
      days: _ctx.row.trialDays || 0
    }, null, 8, ["url", "nonce", "slug", "days"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.paused ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 1,
      class: "btn fwmc-primary",
      href: _ctx.safeAccountUrl,
      target: "_blank",
      rel: "noreferrer noopener"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Task_confirm_address')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, _hoisted_62)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_LicenseActions, {
      kind: "buy",
      url: _ctx.buyUrl,
      nonce: _ctx.nonce,
      slug: _ctx.slug,
      quiet: _ctx.trialOffered || _ctx.paused
    }, null, 8, ["url", "nonce", "slug", "quiet"])], 64)) : _ctx.cta === 'buy' && _ctx.safeStorefrontUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 4,
      href: _ctx.safeStorefrontUrl,
      target: "_blank",
      rel: "noreferrer noopener",
      class: "fwmc-buy-link"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_BuyOnMarketplace')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_NewTab)], 8, _hoisted_63)) : _ctx.cta === 'dev' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: 5,
      class: "fwmc-badge fwmc-status--not_installed",
      title: _ctx.translate('FeinwerkMarketplaceConnector_DevCheckoutHint')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_DevCheckout')), 9, _hoisted_64)) : _ctx.cta === 'switching' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: 6,
      class: "fwmc-badge fwmc-status--not_installed",
      title: _ctx.translate('FeinwerkMarketplaceConnector_SwitchingHint')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Switching')), 9, _hoisted_65)) : _ctx.cta === 'activate' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 7,
      class: "btn fwmc-primary",
      href: _ctx.activateHref,
      title: _ctx.translate('FeinwerkMarketplaceConnector_StatusInactiveHint')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_Activate')), 9, _hoisted_66)) : _ctx.cta === 'current' && _ctx.row.openUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 8,
      class: "btn fwmc-primary",
      href: _ctx.row.openUrl
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_OpenPlugin')), 9, _hoisted_67)) : _ctx.cta === 'current' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_68, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_StatusCurrent')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_69, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.noVersionText), 1)), _ctx.buyDuringTrial ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LicenseActions, {
      key: 11,
      kind: "buy",
      quiet: "",
      url: _ctx.buyUrl,
      nonce: _ctx.nonce,
      slug: _ctx.slug
    }, null, 8, ["url", "nonce", "slug"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.slug && _ctx.connected ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_BugReportForm, {
      key: 2,
      slug: _ctx.slug,
      nonce: _ctx.nonce
    }, null, 8, ["slug", "nonce"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Teleport"], {
      to: "body"
    }, [_ctx.lightbox ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
      key: 0,
      class: "fwmc fwmc-lightbox",
      ref: "lightboxEl",
      onClick: _cache[4] || (_cache[4] = $event => _ctx.lightbox = null),
      onKeydown: _cache[5] || (_cache[5] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])($event => _ctx.lightbox = null, ["enter"])),
      role: "button",
      tabindex: "0",
      "aria-label": _ctx.translate('FeinwerkMarketplaceConnector_CloseImage')
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("img", {
      src: _ctx.proxied(_ctx.lightbox),
      alt: _ctx.translate('FeinwerkMarketplaceConnector_Screenshots')
    }, null, 8, _hoisted_71)], 40, _hoisted_70)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]))], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]),
    _: 1
  }, 8, ["modelValue"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/DetailModal/DetailModal.vue?vue&type=template&id=09f12a66

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/BugReportForm/BugReportForm.vue?vue&type=template&id=f4751b58

const BugReportFormvue_type_template_id_f4751b58_hoisted_1 = {
  class: "fwmc-bugreport"
};
const BugReportFormvue_type_template_id_f4751b58_hoisted_2 = ["aria-expanded"];
const BugReportFormvue_type_template_id_f4751b58_hoisted_3 = ["disabled"];
const BugReportFormvue_type_template_id_f4751b58_hoisted_4 = ["disabled"];
const BugReportFormvue_type_template_id_f4751b58_hoisted_5 = ["disabled"];
const BugReportFormvue_type_template_id_f4751b58_hoisted_6 = {
  key: 0,
  class: "fwmc-bugreport-files"
};
const BugReportFormvue_type_template_id_f4751b58_hoisted_7 = {
  key: 1,
  class: "alert alert-success"
};
const BugReportFormvue_type_template_id_f4751b58_hoisted_8 = {
  key: 2,
  class: "alert alert-warning"
};
const BugReportFormvue_type_template_id_f4751b58_hoisted_9 = ["disabled"];
function BugReportFormvue_type_template_id_f4751b58_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BugReportFormvue_type_template_id_f4751b58_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwmc-bugreport-toggle",
    "aria-expanded": _ctx.open ? 'true' : 'false',
    onClick: _cache[0] || (_cache[0] = $event => _ctx.open = !_ctx.open)
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ReportBug')), 9, BugReportFormvue_type_template_id_f4751b58_hoisted_2), _ctx.open ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
    key: 0,
    class: "fwmc-bugreport-form",
    onSubmit: _cache[4] || (_cache[4] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])((...args) => _ctx.submit && _ctx.submit(...args), ["prevent"]))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ReportBugTitle')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "text",
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.title = $event),
    maxlength: "120",
    disabled: _ctx.sending
  }, null, 8, BugReportFormvue_type_template_id_f4751b58_hoisted_3), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.title, void 0, {
    trim: true
  }]])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ReportBugDescription')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.description = $event),
    rows: "4",
    maxlength: "5000",
    disabled: _ctx.sending
  }, null, 8, BugReportFormvue_type_template_id_f4751b58_hoisted_4), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.description, void 0, {
    trim: true
  }]])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_ReportBugScreenshots')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "file",
    accept: "image/png,image/jpeg,image/webp",
    multiple: "",
    disabled: _ctx.sending,
    onChange: _cache[3] || (_cache[3] = (...args) => _ctx.pickFiles && _ctx.pickFiles(...args))
  }, null, 40, BugReportFormvue_type_template_id_f4751b58_hoisted_5)]), _ctx.files.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", BugReportFormvue_type_template_id_f4751b58_hoisted_6, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.files, f => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: f.name
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(f.name) + " (" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(Math.round(f.size / 1024)) + " KB)", 1);
  }), 128))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.successMessage ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BugReportFormvue_type_template_id_f4751b58_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.successMessage), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.errorMessage ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BugReportFormvue_type_template_id_f4751b58_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.errorMessage), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "submit",
    class: "btn fwmc-primary",
    disabled: _ctx.sending
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate(_ctx.sending ? 'FeinwerkMarketplaceConnector_ReportBugSending' : 'FeinwerkMarketplaceConnector_ReportBugSubmit')), 9, BugReportFormvue_type_template_id_f4751b58_hoisted_9)], 32)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/BugReportForm/BugReportForm.vue?vue&type=template&id=f4751b58

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/BugReportForm/BugReportForm.vue?vue&type=script&lang=ts



const MAX_FILES = 3;
const MAX_BYTES = 4 * 1024 * 1024;
const TYPES = ['image/png', 'image/jpeg', 'image/webp'];
/* harmony default export */ var BugReportFormvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    slug: {
      type: String,
      required: true
    },
    nonce: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      open: false,
      title: '',
      description: '',
      files: [],
      sending: false,
      successMessage: null,
      errorMessage: null
    };
  },
  methods: {
    translate: external_CoreHome_["translate"],
    pickFiles(event) {
      this.errorMessage = null;
      const list = Array.from(event.target.files || []);
      if (list.length > MAX_FILES) {
        this.errorMessage = Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_ReportBugTooMany');
        this.files = [];
        return;
      }
      // The first file that does not fit, in the order picked: wrong type, else too large.
      const bad = list.find(f => !TYPES.includes(f.type) || f.size > MAX_BYTES);
      if (bad) {
        this.errorMessage = Object(external_CoreHome_["translate"])(TYPES.includes(bad.type) ? 'FeinwerkMarketplaceConnector_ReportBugFileTooLarge' : 'FeinwerkMarketplaceConnector_ReportBugFileWrongType', bad.name);
        this.files = [];
        return;
      }
      this.files = list;
    },
    async post(action, fields) {
      const body = new URLSearchParams(Object.assign({
        nonce: this.nonce
      }, fields));
      const response = await fetch(`index.php?module=FeinwerkMarketplaceConnector&action=${action}`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json'
        },
        body
      });
      return response.json();
    },
    fileToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',', 2)[1] || '');
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    },
    async submit() {
      this.successMessage = null;
      this.errorMessage = null;
      if (!this.title || !this.description) {
        this.errorMessage = Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_ReportBugRequired');
        return;
      }
      this.sending = true;
      try {
        const created = await this.post('reportBug', {
          slug: this.slug,
          title: this.title,
          description: this.description
        });
        if (!created.ok) {
          this.errorMessage = Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_ReportBugFailed', created.error || '');
          return;
        }
        const failed = [];
        // One screenshot per request, one after the other: no request bursts the PHP body limits.
        for (let i = 0; i < this.files.length; i += 1) {
          const f = this.files[i];
          // eslint-disable-next-line no-await-in-loop
          const b64 = await this.fileToBase64(f);
          // eslint-disable-next-line no-await-in-loop
          const attached = await this.post('reportBugScreenshot', {
            id: String(created.id),
            image_base64: b64,
            mime: f.type
          });
          if (!attached.ok) failed.push(f.name);
        }
        if (failed.length) {
          this.errorMessage = Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_ReportBugAttachFailed', failed.join(', '));
        } else {
          this.successMessage = Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_ReportBugSuccess');
          this.title = '';
          this.description = '';
          this.files = [];
        }
      } catch (e) {
        this.errorMessage = Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_ReportBugFailed', failureText(e));
      } finally {
        this.sending = false;
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/BugReportForm/BugReportForm.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/BugReportForm/BugReportForm.vue



BugReportFormvue_type_script_lang_ts.render = BugReportFormvue_type_template_id_f4751b58_render

/* harmony default export */ var BugReportForm = (BugReportFormvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/ConnectActions/ConnectActions.vue?vue&type=template&id=e874275a

const ConnectActionsvue_type_template_id_e874275a_hoisted_1 = ["action"];
const ConnectActionsvue_type_template_id_e874275a_hoisted_2 = ["value"];
const ConnectActionsvue_type_template_id_e874275a_hoisted_3 = ["value"];
const ConnectActionsvue_type_template_id_e874275a_hoisted_4 = ["value"];
const ConnectActionsvue_type_template_id_e874275a_hoisted_5 = ["disabled", "aria-busy"];
function ConnectActionsvue_type_template_id_e874275a_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
    method: "post",
    action: _ctx.connectUrl,
    class: "fwmc-license-action",
    onSubmit: _cache[0] || (_cache[0] = (...args) => _ctx.onSubmit && _ctx.onSubmit(...args))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.nonce
  }, null, 8, ConnectActionsvue_type_template_id_e874275a_hoisted_2), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "intent",
    value: _ctx.trial ? 'trial' : 'open'
  }, null, 8, ConnectActionsvue_type_template_id_e874275a_hoisted_3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "plugin",
    value: _ctx.row.slug
  }, null, 8, ConnectActionsvue_type_template_id_e874275a_hoisted_4), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "submit",
    class: "btn fwmc-primary",
    disabled: _ctx.busy,
    "aria-busy": _ctx.busy
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.busy ? _ctx.translate('FeinwerkMarketplaceConnector_Working') : _ctx.label), 9, ConnectActionsvue_type_template_id_e874275a_hoisted_5)], 40, ConnectActionsvue_type_template_id_e874275a_hoisted_1);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/ConnectActions/ConnectActions.vue?vue&type=template&id=e874275a

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/ConnectActions/ConnectActions.vue?vue&type=script&lang=ts



/* harmony default export */ var ConnectActionsvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    connectUrl: {
      type: String,
      required: true
    },
    nonce: {
      type: String,
      required: true
    },
    row: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      busy: false
    };
  },
  computed: {
    // Installed already: connecting is all there is to do, the window then knows its licence.
    trial() {
      return !!this.row.trialDays && this.row.status === 'not_installed';
    },
    label() {
      if (this.trial) {
        return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_TrialStartDays', String(this.row.trialDays));
      }
      return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_ConnectButton');
    }
  },
  methods: {
    translate: external_CoreHome_["translate"],
    onSubmit(event) {
      if (this.busy || !claimSubmit()) {
        event.preventDefault();
        return;
      }
      this.busy = true;
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/ConnectActions/ConnectActions.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/ConnectActions/ConnectActions.vue



ConnectActionsvue_type_script_lang_ts.render = ConnectActionsvue_type_template_id_e874275a_render

/* harmony default export */ var ConnectActions = (ConnectActionsvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/PlanCard/PlanCard.vue?vue&type=template&id=1c5b36b6

const PlanCardvue_type_template_id_1c5b36b6_hoisted_1 = {
  class: "fwmc-plan-name"
};
const PlanCardvue_type_template_id_1c5b36b6_hoisted_2 = {
  key: 0,
  class: "fwmc-plan-price"
};
const PlanCardvue_type_template_id_1c5b36b6_hoisted_3 = {
  key: 1,
  class: "fwmc-meta"
};
const PlanCardvue_type_template_id_1c5b36b6_hoisted_4 = {
  key: 2,
  class: "fwmc-meta"
};
const PlanCardvue_type_template_id_1c5b36b6_hoisted_5 = {
  key: 3,
  class: "fwmc-meta"
};
const PlanCardvue_type_template_id_1c5b36b6_hoisted_6 = {
  key: 4,
  class: "fwmc-plan-buy-cue"
};
function PlanCardvue_type_template_id_1c5b36b6_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwmc-plan", {
      'fwmc-plan--highlight': _ctx.plan.highlight,
      'fwmc-plan--busy': _ctx.busy
    }])
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PlanCardvue_type_template_id_1c5b36b6_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.name), 1), _ctx.period ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PlanCardvue_type_template_id_1c5b36b6_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_PlanPrice', _ctx.amount(_ctx.shownPrice), _ctx.period)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.period && _ctx.vatLine ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PlanCardvue_type_template_id_1c5b36b6_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.vatLine), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.plan.max_users ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PlanCardvue_type_template_id_1c5b36b6_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.translate('FeinwerkMarketplaceConnector_MaxUsers', _ctx.plan.max_users)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.note ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PlanCardvue_type_template_id_1c5b36b6_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.note), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.buy ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PlanCardvue_type_template_id_1c5b36b6_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.busy ? _ctx.translate('FeinwerkMarketplaceConnector_Working') : _ctx.translate(`FeinwerkMarketplaceConnector_${_ctx.period ? 'PlanBuy' : 'ViewInStore'}`)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PlanCard/PlanCard.vue?vue&type=template&id=1c5b36b6

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/PlanCard/PlanCard.vue?vue&type=script&lang=ts






/* harmony default export */ var PlanCardvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    plan: {
      type: Object,
      required: true
    },
    // A click opens this plan's checkout: the card says so.
    buy: {
      type: Boolean,
      default: false
    },
    busy: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    name() {
      return inAdminLanguage(this.plan.name_en, this.plan.name_de);
    },
    period() {
      return intervalLabel(String(this.plan.interval || ''));
    },
    note() {
      return inAdminLanguage(this.plan.note_en, this.plan.note_de);
    },
    // With the store's rate and net price the card shows the net price large and the gross small,
    // as the store does.
    netShown() {
      const net = this.plan.price_net_eur;
      return vatRate(this.plan) !== null && net !== null && net !== undefined && net !== '' && Number.isFinite(Number(net));
    },
    shownPrice() {
      return this.netShown ? this.plan.price_net_eur : this.plan.price_eur;
    },
    // "plus VAT · 70,21 € incl. 19 % VAT"
    vatLine() {
      const rate = vatRate(this.plan);
      if (!this.netShown || rate === null) {
        return '';
      }
      return Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_PlanGross', amount(this.plan.price_eur), percent(rate));
    }
  },
  methods: {
    translate: external_CoreHome_["translate"],
    amount: amount
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PlanCard/PlanCard.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PlanCard/PlanCard.vue



PlanCardvue_type_script_lang_ts.render = PlanCardvue_type_template_id_1c5b36b6_render

/* harmony default export */ var PlanCard = (PlanCardvue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/newTabLinks.ts

/**
 * Links in the store's descriptions lead out of Matomo: each opens a new tab and says so, with the
 * same markup as NewTab. The descriptions arrive as HTML, so this works on the finished elements.
 */
function newTabLinks(root) {
  if (!root) {
    return;
  }
  root.querySelectorAll('a[href^="http"]:not([target])').forEach(link => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
    const hint = document.createElement('span');
    hint.className = 'fwmc-newtab';
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '\u2197';
    const words = document.createElement('span');
    words.className = 'fwmc-sr';
    words.textContent = Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_OpensNewTab');
    hint.append(arrow, words);
    // no-break space: the arrow never stands alone on the next line
    link.append('\u00a0', hint);
  });
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/DetailModal/DetailModal.vue?vue&type=script&lang=ts

















/* harmony default export */ var DetailModalvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    MatomoDialog: external_CoreHome_["MatomoDialog"],
    BugReportForm: BugReportForm,
    ConnectActions: ConnectActions,
    InstallForm: InstallForm,
    LicenseActions: LicenseActions,
    NewTab: NewTab,
    PlanCard: PlanCard,
    TrialNote: TrialNote
  },
  // Forms in this window tell the server to reopen it after their action (actionContext.ts).
  provide: {
    fwmcInWindow: true
  },
  // Matomo for WordPress buys only what installs through WordPress here (as LicenseActions).
  inject: {
    wordpress: {
      from: 'fwmcWordPress',
      default: false
    },
    wordpressAvailable: {
      from: 'fwmcWordPressAvailable',
      default: () => []
    }
  },
  emits: ['close', 'outdated'],
  props: {
    slug: {
      type: String,
      default: null
    },
    // {context, message, connect} from the page (Controller::takeResultNotice), or null.
    notice: {
      type: Object,
      default: null
    },
    connectUrl: {
      type: String,
      default: ''
    },
    // false: no instance token yet, the window shows the public details and connects.
    connected: {
      type: Boolean,
      default: true
    },
    accountUrl: {
      type: String,
      default: ''
    },
    row: {
      type: Object,
      default: null
    },
    nonce: {
      type: String,
      required: true
    },
    // Base URLs for the install/update actions, built server-side with linkTo()
    // and passed down from PluginsPage — mirrors ManageTable's pattern so slug/version
    // travel as hidden POST fields instead of a hand-built index.php query string.
    installUrl: {
      type: String,
      required: true
    },
    updateUrl: {
      type: String,
      required: true
    },
    // Matomo's own activate link (PluginsPage), '' when Matomo does not allow it.
    activateUrl: {
      type: String,
      default: ''
    },
    claimUrl: {
      type: String,
      default: ''
    },
    buyUrl: {
      type: String,
      default: ''
    },
    trialUrl: {
      type: String,
      default: ''
    },
    licensingAvailable: {
      type: Boolean,
      default: false
    },
    // Matomo's internet features are off: the window asks the store only on a click.
    internetOff: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      // The id of the plan whose checkout is being opened (one send per page).
      planBusy: null,
      opened: false,
      loading: false,
      detail: null,
      stale: false,
      errorKind: null,
      errorMessage: null,
      lightbox: null,
      artworkFailed: false,
      requestSeq: 0,
      trialCheckedAt: 0
    };
  },
  watch: {
    slug(newSlug) {
      if (newSlug) this.open(newSlug);else {
        this.opened = false;
        this.lightbox = null;
      }
    },
    longDescription() {
      this.$nextTick(() => newTabLinks(this.$refs.description));
    },
    lightbox(src) {
      // Materialize closes the whole modal on Escape via a bubbling document listener;
      // a capture-phase listener lets Escape close just the lightbox first.
      if (src) {
        window.addEventListener('keydown', this.onLightboxKeydown, true);
        this.$nextTick(() => {
          var _this$$refs$lightboxE;
          return (_this$$refs$lightboxE = this.$refs.lightboxEl) === null || _this$$refs$lightboxE === void 0 ? void 0 : _this$$refs$lightboxE.focus();
        });
      } else {
        window.removeEventListener('keydown', this.onLightboxKeydown, true);
      }
    }
  },
  mounted() {
    window.addEventListener('focus', this.recheckTrial);
  },
  beforeUnmount() {
    window.removeEventListener('focus', this.recheckTrial);
    this.stopGuard();
    window.removeEventListener('keydown', this.onLightboxKeydown, true);
  },
  computed: {
    // The store's texts in a German Matomo in German when it sends them: description_de,
    // listing.long_description_html_de; else the English ones.
    description() {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const d = this.detail;
      return d ? inAdminLanguage(d.description || '', d.description_de) : '';
    },
    longDescription() {
      var _this$detail;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const listing = (_this$detail = this.detail) === null || _this$detail === void 0 ? void 0 : _this$detail.listing;
      return listing ? inAdminLanguage(listing.long_description_html || '', listing.long_description_html_de) : '';
    },
    monogram() {
      var _this$detail2;
      return (((_this$detail2 = this.detail) === null || _this$detail2 === void 0 ? void 0 : _this$detail2.display_name) || '?').trim().charAt(0).toUpperCase();
    },
    features() {
      var _this$detail3;
      return ((_this$detail3 = this.detail) === null || _this$detail3 === void 0 || (_this$detail3 = _this$detail3.listing) === null || _this$detail3 === void 0 ? void 0 : _this$detail3.features) || [];
    },
    screenshots() {
      var _this$detail4;
      return ((_this$detail4 = this.detail) === null || _this$detail4 === void 0 || (_this$detail4 = _this$detail4.listing) === null || _this$detail4 === void 0 ? void 0 : _this$detail4.screenshots) || [];
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    plans() {
      var _this$detail5;
      return Array.isArray((_this$detail5 = this.detail) === null || _this$detail5 === void 0 ? void 0 : _this$detail5.plans) ? this.detail.plans : [];
    },
    // Something to say about the licence next to the button: a licence, a trial or none yet.
    licenseState() {
      const {
        row
      } = this;
      return !!row && (!!row.license || !!row.needsLicense);
    },
    // Without a connection the store cannot know this Matomo's build: no version then.
    latestVersionInfo() {
      var _this$detail6;
      if (!this.connected) return null;
      return (((_this$detail6 = this.detail) === null || _this$detail6 === void 0 ? void 0 : _this$detail6.versions) || [])[0] || null;
    },
    targetHasDbWarning() {
      var _this$detail7;
      const target = (((_this$detail7 = this.detail) === null || _this$detail7 === void 0 ? void 0 : _this$detail7.versions) || []).find(v => {
        var _this$row;
        return v.version === ((_this$row = this.row) === null || _this$row === void 0 ? void 0 : _this$row.latestVersion);
      });
      return !!(target !== null && target !== void 0 && target.db_warning);
    },
    trialText() {
      return trialLabel(this.row ? this.row.license : null, formatDay);
    },
    // During a free trial "Buy a license" stands next to the action.
    // Buying is offered here (the window's own buy button shows) and this Matomo may buy the
    // plugin; then a plan card opens that plan's checkout.
    canBuyPlans() {
      if (!this.buyUrl || !this.slug) return false;
      const {
        wordpress,
        wordpressAvailable
      } = this;
      if (wordpress && !wordpressAvailable.includes(this.slug)) return false;
      return this.cta === 'buyhere' || this.buyDuringTrial;
    },
    noticeClass() {
      var _this$notice;
      const context = ((_this$notice = this.notice) === null || _this$notice === void 0 ? void 0 : _this$notice.context) || 'info';
      return {
        error: 'alert-danger',
        warning: 'alert-warning',
        success: 'alert-success'
      }[context] || 'alert-info';
    },
    // Why the store offers no trial here, as one sentence, only where the admin can act on it.
    trialReasonText() {
      var _this$detail8;
      const key = {
        email_unverified: 'TrialReasonEmailUnverified',
        no_account: 'TrialReasonNoAccount',
        trial_used: 'TrialReasonUsed',
        test_instance: 'TrialReasonTestInstance'
      }[String(((_this$detail8 = this.detail) === null || _this$detail8 === void 0 ? void 0 : _this$detail8.trial_unavailable_reason) || '')];
      // A trial that ran here says more itself (TrialNote).
      return key && !this.trialNote ? Object(external_CoreHome_["translate"])(`FeinwerkMarketplaceConnector_${key}`) : '';
    },
    // Paused until the address is confirmed: that is free, so it is the button, not buying.
    paused() {
      var _this$trial;
      return ((_this$trial = this.trial) === null || _this$trial === void 0 ? void 0 : _this$trial.state) === 'paused' && this.safeAccountUrl !== '';
    },
    safeAccountUrl() {
      return /^https?:\/\//i.test(this.accountUrl) ? this.accountUrl : '';
    },
    // Without the plan cards (a store without public details) the price of the list.
    priceLine() {
      var _this$row2;
      const price = this.plans.length ? '' : priceFromText((_this$row2 = this.row) === null || _this$row2 === void 0 ? void 0 : _this$row2.priceFrom);
      return price ? Object(external_CoreHome_["translate"])('FeinwerkMarketplaceConnector_TrialPrice', price) : '';
    },
    // Nothing pauses where the plugin was never installed: after such a trial the reason line
    // says that it is over.
    trialNote() {
      var _this$row3;
      return !!this.trial && (this.trial.state !== 'ended' || !!((_this$row3 = this.row) !== null && _this$row3 !== void 0 && _this$row3.installedVersion));
    },
    // The trial of this plugin: the page's row, or running on when the window already knows that
    // the address is confirmed.
    trial() {
      var _this$row4, _this$detail9;
      const trial = ((_this$row4 = this.row) === null || _this$row4 === void 0 ? void 0 : _this$row4.trial) || null;
      const license = this.stale ? null : (_this$detail9 = this.detail) === null || _this$detail9 === void 0 ? void 0 : _this$detail9.license;
      return trial && trial.confirmBy && license && license.status === 'active' && !license.confirm_by ? Object.assign(Object.assign({}, trial), {}, {
        state: 'running',
        confirmBy: null
      }) : trial;
    },
    trialReasonAccount() {
      var _this$detail10;
      return ((_this$detail10 = this.detail) === null || _this$detail10 === void 0 ? void 0 : _this$detail10.trial_unavailable_reason) === 'email_unverified' && /^https?:\/\//i.test(this.accountUrl) ? this.accountUrl : '';
    },
    // The store offers a free trial of this plugin here. The window's own answer may be newer than
    // the page's row (in WordPress the row decides: it knows what installs there).
    trialOffered() {
      var _this$detail11;
      const {
        wordpress
      } = this;
      const fresh = !wordpress && !this.stale && ((_this$detail11 = this.detail) === null || _this$detail11 === void 0 ? void 0 : _this$detail11.trial_available) === true;
      return !!(this.row && this.trialUrl && (this.row.trialAvailable || fresh));
    },
    // A bought licence is active (a row carries only an active one, UpdateMapper): the plans
    // are information only.
    ownsLicense() {
      var _this$row5;
      const license = (_this$row5 = this.row) === null || _this$row5 === void 0 ? void 0 : _this$row5.license;
      return !!license && !trialRunning(license);
    },
    buyDuringTrial() {
      const {
        row
      } = this;
      return !!this.licensingAvailable && !!row && trialRunning(row.license) && !row.licenseClaimable;
    },
    cta() {
      const {
        row
      } = this;
      if (!row || !row.latestVersion || row.availableHere === false) return 'none';
      if (!this.connected) return 'connect';
      if (row.devCheckout && row.status !== 'not_installed') return row.status === 'update_available' ? 'dev' : 'current';
      if (row.switching) return 'switching';
      if (this.licensingAvailable && row.licenseClaimable) return 'claim';
      if (row.needsLicense && !row.license) return this.licensingAvailable ? 'buyhere' : 'buy';
      if (row.status === 'not_installed') return 'install';
      if (row.status === 'update_available') return 'update';
      if (row.inactive && this.activateUrl) return 'activate';
      return 'current';
    },
    noVersionText() {
      return Object(external_CoreHome_["translate"])(this.row && this.row.latestVersion && this.row.availableHere === false ? 'FeinwerkMarketplaceConnector_NotAvailableHere' : 'FeinwerkMarketplaceConnector_NoVersionYet');
    },
    // What the connect button leads to, said before the click.
    connectPitch() {
      const {
        row
      } = this;
      let key = (row === null || row === void 0 ? void 0 : row.tier) === 'free' ? 'ConnectPitchFree' : 'ConnectPitchPaid';
      if (row && row.status !== 'not_installed') {
        key = 'ConnectIntro';
      } else if (row !== null && row !== void 0 && row.trialDays) {
        key = 'ConnectPitchTrial';
      }
      return Object(external_CoreHome_["translate"])(`FeinwerkMarketplaceConnector_${key}`);
    },
    activateHref() {
      return activateLink(this.activateUrl, this.slug || '');
    },
    actionUrl() {
      return this.cta === 'update' ? this.updateUrl : this.installUrl;
    },
    // Marketplace-controlled URL: only bind it as an href when it's http(s), so a
    // crafted storefront_url can't smuggle a javascript: URI into the DOM.
    safeStorefrontUrl() {
      var _this$detail12;
      const u = ((_this$detail12 = this.detail) === null || _this$detail12 === void 0 ? void 0 : _this$detail12.storefront_url) || '';
      return /^https?:\/\//i.test(u) ? u : null;
    }
  },
  methods: {
    translate: external_CoreHome_["translate"],
    tierLabel: tierLabel,
    categoryLabel: categoryLabel,
    channelLabel: channelLabel,
    formatDay: formatDay,
    async open(slug) {
      this.opened = true;
      this.loading = true;
      this.errorMessage = null;
      this.detail = null;
      this.artworkFailed = false;
      this.lightbox = null;
      // Guard against out-of-order responses when plugins are opened in quick
      // succession: only the newest request may write the state.
      this.requestSeq += 1;
      const seq = this.requestSeq;
      // The server answers from its cache within seconds; a hanging connection must not leave the
      // window loading forever.
      const abort = new AbortController();
      const timer = window.setTimeout(() => abort.abort(), 20000);
      try {
        const response = await fetch(`index.php?module=FeinwerkMarketplaceConnector&action=detail&slug=${encodeURIComponent(slug)}`, {
          credentials: 'same-origin',
          headers: {
            Accept: 'application/json'
          },
          signal: abort.signal
        });
        const payload = await response.json();
        if (seq !== this.requestSeq) return;
        if (payload.data) {
          this.detail = payload.data;
          this.stale = !!payload.stale;
          this.errorKind = payload.errorKind || null;
          this.showTop();
          this.checkRow();
        } else {
          this.errorMessage = payload.error || '';
        }
      } catch (e) {
        if (seq !== this.requestSeq) return;
        this.errorMessage = failureText(e);
      } finally {
        window.clearTimeout(timer);
        if (seq === this.requestSeq) this.loading = false;
      }
    },
    // The store knows a licence the page's row lacks (a trial that goes on, a purchase elsewhere):
    // the page loads again with this window, so that its buttons fit.
    checkRow() {
      var _this$detail13;
      if (this.connected && !this.stale && this.row && !this.row.license && ((_this$detail13 = this.detail) === null || _this$detail13 === void 0 || (_this$detail13 = _this$detail13.license) === null || _this$detail13 === void 0 ? void 0 : _this$detail13.status) === 'active') {
        this.$emit('outdated', this.slug);
      }
    },
    // Back from the customer account, where the e-mail address was to be confirmed: ask the store
    // again, so that the free trial shows without reloading the page.
    async recheckTrial() {
      var _this$detail14, _this$detail15;
      const {
        slug
      } = this;
      const waiting = ((_this$detail14 = this.detail) === null || _this$detail14 === void 0 ? void 0 : _this$detail14.trial_unavailable_reason) === 'email_unverified' || !!((_this$detail15 = this.detail) !== null && _this$detail15 !== void 0 && (_this$detail15 = _this$detail15.license) !== null && _this$detail15 !== void 0 && _this$detail15.confirm_by);
      if (!slug || !waiting || this.loading || this.internetOff || Date.now() - this.trialCheckedAt < 10000) {
        return;
      }
      this.trialCheckedAt = Date.now();
      const seq = this.requestSeq;
      try {
        const response = await fetch(`index.php?module=FeinwerkMarketplaceConnector&action=detail&slug=${encodeURIComponent(slug)}`, {
          credentials: 'same-origin',
          headers: {
            Accept: 'application/json'
          }
        });
        const payload = await response.json();
        if (seq === this.requestSeq && this.slug === slug && payload.data && !payload.stale) {
          this.detail = payload.data;
          this.stale = false;
          this.errorKind = null;
          this.checkRow();
        }
      } catch (e) {
        // offline or logged out: the window stays as it is
      }
    },
    // The window starts at the plugin's name. Matomo focuses every
    // link of the open modal when its opening ends ($('.modal.open a').focus(), the last one
    // wins), at a moment no fixed delay hits; Matomo 6 scrolls .modal-content, 5.x the .modal.
    // The heading is looked up in the page: the window lives in
    // Matomo's modal.
    windowHeading() {
      return document.querySelector('.modal.open .fwmc-modal-title');
    },
    toTop(heading) {
      heading.focus({
        preventScroll: true
      });
      [heading.closest('.modal-content'), heading.closest('.modal')].forEach(box => {
        if (box) box.scrollTop = 0;
      });
    },
    showTop() {
      let tries = 0;
      const attempt = () => {
        const heading = this.windowHeading();
        if (heading) {
          this.toTop(heading);
        } else if (tries < 30) {
          tries += 1;
          window.setTimeout(attempt, 50);
        }
      };
      attempt();
      this.guardTop();
    },
    // For four seconds, until the admin presses a key, clicks or scrolls, a focus that lands
    // elsewhere in the window goes back to the heading at the top.
    guardTop() {
      this.stopGuard();
      const stop = () => this.stopGuard();
      const onFocus = event => {
        const heading = this.windowHeading();
        const modal = heading ? heading.closest('.modal') : null;
        const {
          target
        } = event;
        const inWindow = !!modal && target instanceof Node && modal.contains(target);
        if (heading && inWindow && target !== heading) {
          this.toTop(heading);
          // Matomo focuses its links in one go: once that has passed, the guard ends, so a
          // screen reader moving focus without key events is not pulled back.
          window.setTimeout(stop, 300);
        }
      };
      const inputs = ['keydown', 'pointerdown', 'wheel', 'touchstart'];
      document.addEventListener('focusin', onFocus, true);
      inputs.forEach(type => document.addEventListener(type, stop, true));
      const timer = window.setTimeout(stop, 4000);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      this.topGuard = () => {
        document.removeEventListener('focusin', onFocus, true);
        inputs.forEach(type => document.removeEventListener(type, stop, true));
        window.clearTimeout(timer);
      };
    },
    stopGuard() {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const self = this;
      if (self.topGuard) {
        self.topGuard();
        self.topGuard = null;
      }
    },
    onConnectSubmit(event) {
      if (!claimSubmit()) {
        event.preventDefault();
      }
    },
    // Only with an id from a store that offers the plan checkout, and not
    // for a plan the store lists but does not sell yet (`buyable: false`; missing = true).
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    planCheckout(plan) {
      return this.canBuyPlans && Number.isInteger(plan.id) && plan.id > 0 && plan.buyable !== false;
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onPlanSubmit(event, plan) {
      if (this.planBusy !== null || !claimSubmit()) {
        event.preventDefault();
        return;
      }
      addActionContext(event.target, this.slug || '');
      this.planBusy = plan.id;
    },
    proxied: proxied,
    onLightboxKeydown(event) {
      if (event.key === 'Escape' && this.lightbox) {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.lightbox = null;
      }
    },
    hideImage(event) {
      // A screenshot goes with its button, any other image on its own.
      const image = event.target;
      (image.closest('.fwmc-shot') || image).style.display = 'none';
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/DetailModal/DetailModal.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/DetailModal/DetailModal.vue



DetailModalvue_type_script_lang_ts.render = DetailModalvue_type_template_id_09f12a66_render

/* harmony default export */ var DetailModal = (DetailModalvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/FeedbackBar/FeedbackBar.vue?vue&type=template&id=04f55cdc

const FeedbackBarvue_type_template_id_04f55cdc_hoisted_1 = ["title"];
const FeedbackBarvue_type_template_id_04f55cdc_hoisted_2 = ["title", "aria-label", "aria-pressed", "onClick"];
const FeedbackBarvue_type_template_id_04f55cdc_hoisted_3 = ["d"];
const FeedbackBarvue_type_template_id_04f55cdc_hoisted_4 = {
  class: "fwmc-feedback-thanks",
  role: "status"
};
const FeedbackBarvue_type_template_id_04f55cdc_hoisted_5 = ["href", "title"];
const FeedbackBarvue_type_template_id_04f55cdc_hoisted_6 = ["href", "title"];
const FeedbackBarvue_type_template_id_04f55cdc_hoisted_7 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("svg", {
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  "aria-hidden": "true",
  focusable: "false"
}, [/*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "12",
  cy: "12",
  r: "9"
}), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", {
  d: "M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01"
})], -1);
function FeedbackBarvue_type_template_id_04f55cdc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return _ctx.feedback.enabled || _ctx.feedback.supportUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwmc-feedback", {
      'is-voted': _ctx.vote !== '',
      'has-write-link': _ctx.writeLink
    }])
  }, [_ctx.feedback.enabled ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwmc-feedback-question",
    title: _ctx.question
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.question), 9, FeedbackBarvue_type_template_id_04f55cdc_hoisted_1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.choices, choice => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: choice,
      type: "button",
      class: "fwmc-feedback-thumb",
      title: _ctx.label(choice),
      "aria-label": _ctx.label(choice),
      "aria-pressed": _ctx.vote === choice ? 'true' : 'false',
      onClick: $event => _ctx.send(choice, $event)
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", {
      viewBox: "0 0 24 24",
      width: "14",
      height: "14",
      "aria-hidden": "true",
      focusable: "false",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwmc-feedback-icon-${choice}`)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", {
      d: _ctx.thumbPath
    }, null, 8, FeedbackBarvue_type_template_id_04f55cdc_hoisted_3)], 2))], 8, FeedbackBarvue_type_template_id_04f55cdc_hoisted_2);
  }), 128)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", FeedbackBarvue_type_template_id_04f55cdc_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.thanks), 1), _ctx.writeLink ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(' ')), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    ref: "write",
    class: "fwmc-feedback-write",
    href: _ctx.feedback.supportUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    title: _ctx.tr('SupportTitle')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FeedbackThanksDownLink')), 9, FeedbackBarvue_type_template_id_04f55cdc_hoisted_5)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.feedback.supportUrl && !_ctx.writeLink ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 1,
    ref: "support",
    class: "fwmc-feedback-support",
    href: _ctx.feedback.supportUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    title: _ctx.tr('SupportTitle')
  }, [FeedbackBarvue_type_template_id_04f55cdc_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Support')), 1)], 8, FeedbackBarvue_type_template_id_04f55cdc_hoisted_6)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/FeedbackBar/FeedbackBar.vue?vue&type=template&id=04f55cdc

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/FeedbackBar/FeedbackBar.vue?vue&type=script&lang=ts


const PLUGIN = 'FeinwerkMarketplaceConnector';
/** a thumb outline (24 x 24); the down thumb is the same, rotated */
const THUMB_PATH = 'M3 10h4v10H3zM7 10l4-7c1.3 0 2.2 1.1 2 2.4L12.4 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7';
/** from Controller::index: switch, support URL, connector version */
/** localStorage: this browser's vote per question and connector version (a convenience only) */
function FeedbackBarvue_type_script_lang_ts_storageKey(topic) {
  return `fwmc.feedback.${topic}`;
}
function storedVote(topic, version) {
  try {
    const stored = JSON.parse(window.localStorage.getItem(FeedbackBarvue_type_script_lang_ts_storageKey(topic)) || '{}');
    return stored.version === version && (stored.vote === 'up' || stored.vote === 'down') ? stored.vote : '';
  } catch (e) {
    return '';
  }
}
/* harmony default export */ var FeedbackBarvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    /** the store "topic": one of Core/FeedbackVote::TOPICS */
    topic: {
      type: String,
      required: true
    },
    /** the question, already translated */
    question: {
      type: String,
      required: true
    },
    nonce: {
      type: String,
      required: true
    },
    feedback: {
      type: Object,
      default: () => ({
        enabled: false,
        supportUrl: '',
        version: ''
      })
    }
  },
  data() {
    return {
      vote: storedVote(this.topic, this.feedback.version)
    };
  },
  computed: {
    choices() {
      return ['up', 'down'];
    },
    thumbPath() {
      return THUMB_PATH;
    },
    thanks() {
      if (!this.vote) {
        return '';
      }
      // "What is missing?" only with the link that takes the answer.
      return this.writeLink ? this.tr('FeedbackThanksDown') : this.tr('FeedbackThanks');
    },
    writeLink() {
      return this.vote === 'down' && !!this.feedback.supportUrl;
    }
  },
  methods: {
    tr(key) {
      return Object(external_CoreHome_["translate"])(`${PLUGIN}_${key}`);
    },
    label(choice) {
      return choice === 'up' ? this.tr('FeedbackYes') : this.tr('FeedbackNo');
    },
    send(vote, event) {
      if (this.vote) {
        return;
      }
      this.vote = vote;
      // The thumb is gone now: who voted by keyboard goes on at the link to Feinwerk, not at the
      // top of the page. A click by keyboard counts no mouse clicks, one by a screen reader names
      // no pointer.
      if (event.detail === 0 || event.pointerType === '') {
        this.$nextTick(() => {
          const link = this.$refs.write || this.$refs.support;
          if (link) {
            link.focus({
              preventScroll: true
            });
          }
        });
      }
      try {
        const stored = {
          version: this.feedback.version,
          vote
        };
        window.localStorage.setItem(FeedbackBarvue_type_script_lang_ts_storageKey(this.topic), JSON.stringify(stored));
      } catch (e) {
        // private mode or blocked storage: the thanks is shown anyway
      }
      // Best effort: the vote is a hint for Feinwerk, a failed request needs no error message.
      const body = new URLSearchParams({
        nonce: this.nonce,
        topic: this.topic,
        vote
      });
      fetch(`index.php?module=${PLUGIN}&action=sendFeedback`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json'
        },
        body
      }).catch(() => undefined);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/FeedbackBar/FeedbackBar.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/FeedbackBar/FeedbackBar.vue



FeedbackBarvue_type_script_lang_ts.render = FeedbackBarvue_type_template_id_04f55cdc_render

/* harmony default export */ var FeedbackBar = (FeedbackBarvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkMarketplaceConnector/vue/src/PluginsPage/PluginsPage.vue?vue&type=script&lang=ts













/* harmony default export */ var PluginsPagevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    ManageTable: ManageTable,
    BrowseGrid: BrowseGrid,
    DetailModal: DetailModal,
    FeedbackBar: FeedbackBar,
    TaskList: TaskList,
    LicenseTable: LicenseTable,
    PromoBanner: PromoBanner,
    StarterCard: StarterCard,
    NewTab: NewTab
  },
  props: {
    rows: {
      type: Array,
      required: true
    },
    formNonce: {
      type: String,
      required: true
    },
    lastUpdated: String,
    refreshError: String,
    // [General] enable_internet_features = 0; vue-entry hands it over as a string.
    internetOff: {
      type: [Boolean, String],
      default: false
    },
    refreshErrorKind: String,
    // The connector's own plugin name: it is listed in the marketplace (so it can update itself)
    // but shown as a banner, not as a card.
    selfSlug: {
      type: String,
      default: 'FeinwerkMarketplaceConnector'
    },
    // Auto-apply updates held back because they change the database (slugs).
    dbHeld: {
      type: Array,
      default: () => []
    },
    // The feedback question under the tabs (Controller::index): switch, support URL, version.
    feedback: {
      type: Object,
      default: () => ({
        enabled: false,
        supportUrl: '',
        version: ''
      })
    },
    // The "Aufgaben" tab (Core/ActionItems) and what its buttons need.
    actionItems: {
      type: Array,
      default: () => []
    },
    consoleCommand: {
      type: String,
      default: ''
    },
    accountUrl: {
      type: String,
      default: ''
    },
    switchNowUrl: {
      type: String,
      default: ''
    },
    // The recommendation banner of the Discover tab (Recommendation, null when switched off).
    promo: {
      type: Object,
      default: null
    },
    // The first-step card right after Connect (StarterCard; in place of the recommendation).
    starter: {
      type: Object,
      default: null
    },
    // Matomo for WordPress: {detected, marketplaceUrl} (MatomoForWordPress).
    wordpress: {
      type: Object,
      default: () => ({
        detected: false,
        marketplaceUrl: null
      })
    },
    // "Update several at once" (BatchUpdate): its own nonce and the two actions.
    batchNonce: {
      type: String,
      default: ''
    },
    batchUpdateUrl: {
      type: String,
      default: ''
    },
    batchFinishUrl: {
      type: String,
      default: ''
    },
    // The menu entries of the section, one per tab.
    tasksUrl: {
      type: String,
      default: ''
    },
    discoverUrl: {
      type: String,
      default: ''
    },
    manageUrl: {
      type: String,
      default: ''
    },
    licensesUrl: {
      type: String,
      default: ''
    },
    // false until an instance token is stored; vue-entry may hand it over as a string.
    connected: {
      type: [Boolean, String],
      default: true
    },
    // Browse without an account: {loaded, fetchedAt, url} (Controller::screen).
    browse: {
      type: [Object, String],
      default: () => ({})
    },
    // Size and update settings of this Matomo for the database-update warning (InstallForm,
    // injected).
    instance: {
      type: Object,
      default: null
    },
    connectUrl: {
      type: String,
      default: ''
    },
    settingsUrl: {
      type: String,
      default: ''
    },
    // Built server-side with linkTo() so they keep the admin page's idSite/period/date
    // params, exactly like the pre-Vue twig forms did — see ManageTable for slug/version.
    refreshUrl: {
      type: String,
      required: true
    },
    installUrl: {
      type: String,
      required: true
    },
    updateUrl: {
      type: String,
      required: true
    },
    // Matomo's own activate link for an installed plugin that is off ('' when not allowed).
    activateUrl: {
      type: String,
      default: ''
    },
    // Claim / buy actions and the licensing switch (the store knows the licensing endpoints),
    // the guide for servers without internet access, a plugin to open after returning from the
    // store.
    licensingAvailable: {
      type: [Boolean, String],
      default: false
    },
    offlineDocsUrl: {
      type: String,
      default: ''
    },
    openSlug: {
      type: String,
      default: ''
    },
    // The last action's result for the window opened with the page (Controller::takeResultNotice).
    windowNotice: {
      type: Object,
      default: null
    },
    // The tab to open after an action (fwmc_tab, Controller::backToScreen).
    initialTab: {
      type: String,
      default: ''
    },
    claimUrl: {
      type: String,
      default: ''
    },
    buyUrl: {
      type: String,
      default: ''
    },
    // "Try it free" (Controller::startTrial): shown only where the store offers a trial.
    trialUrl: {
      type: String,
      default: ''
    },
    // What the page shows and where to ask for the current state (ScreenState).
    screenState: {
      type: String,
      default: ''
    },
    stateUrl: {
      type: String,
      default: ''
    }
  },
  provide() {
    var _this$wordpress, _this$wordpress2, _this$wordpress3;
    return {
      fwmcInstance: this.instance,
      fwmcWordPress: !!(this.wordpress && this.wordpress.detected),
      // WordPress mode: the plugins that install and update through WordPress here (WordPressMode).
      fwmcWordPressAvailable: ((_this$wordpress = this.wordpress) === null || _this$wordpress === void 0 ? void 0 : _this$wordpress.available) || [],
      // Labels for the others: Auth SAML never runs there, paid ones have no WordPress version yet.
      fwmcWordPressNever: ((_this$wordpress2 = this.wordpress) === null || _this$wordpress2 === void 0 ? void 0 : _this$wordpress2.never) || [],
      fwmcWordPressNotYet: ((_this$wordpress3 = this.wordpress) === null || _this$wordpress3 === void 0 ? void 0 : _this$wordpress3.notYet) || []
    };
  },
  data() {
    return {
      // Shown once, in the window the page opens; gone when that window closes.
      pageNotice: this.windowNotice,
      // The server says which tab (one action per tab); index#verwaltung is an old bookmark.
      tab: window.location.hash === `#${TAB_MANAGE}` && (this.initialTab || 'entdecken') === 'entdecken' ? TAB_MANAGE : this.initialTab || 'entdecken',
      detailSlug: null,
      // The header form just sent (refresh, self-update): its button stays off, so a double
      // click sends nothing.
      busyForm: null,
      // The state changed while something was open here: a note offers to load the page again.
      stateChanged: false,
      stateChecking: false,
      stateCheckedAt: Date.now()
    };
  },
  mounted() {
    if (this.openSlug) {
      // Matomo moves the page's notices into a modal that is open while it places them
      // (Notifications.store parseNotificationDivs, on DOM ready): the window opens after that,
      // so the HTTPS or update notices stay on the page.
      const slug = this.openSlug;
      let waited = 0;
      const openWhenPlaced = () => {
        if (document.querySelector('[data-role="notification"]') && waited < 3000) {
          waited += 50;
          window.setTimeout(openWhenPlaced, 50);
          return;
        }
        if (this.detailSlug === null) this.detailSlug = slug;
      };
      openWhenPlaced();
    }
    this.tidyUrl();
    window.addEventListener('pageshow', this.onPageShow);
    window.addEventListener('popstate', this.onPopState);
    if (this.screenState && this.stateUrl) {
      // Only when the admin comes back, never on a timer: a timer would keep a forgotten page's
      // session alive past Matomo's idle logout.
      window.addEventListener('focus', this.checkState);
      document.addEventListener('visibilitychange', this.checkState);
    }
  },
  beforeUnmount() {
    window.removeEventListener('pageshow', this.onPageShow);
    window.removeEventListener('popstate', this.onPopState);
    window.removeEventListener('focus', this.checkState);
    document.removeEventListener('visibilitychange', this.checkState);
  },
  computed: {
    isWordPress() {
      return !!(this.wordpress && this.wordpress.detected);
    },
    // WordPress admin URL from the server: bound as an href only when it is http(s).
    wordpressMarketplaceUrl() {
      var _this$wordpress4;
      const url = ((_this$wordpress4 = this.wordpress) === null || _this$wordpress4 === void 0 ? void 0 : _this$wordpress4.marketplaceUrl) || '';
      return /^https?:\/\//i.test(url) ? url : '';
    },
    // One question per tab (Core/FeedbackVote::TOPICS).
    feedbackTopic() {
      const topics = {
        aufgaben: 'tasks',
        entdecken: 'discover',
        verwaltung: 'manage',
        lizenzen: 'licenses'
      };
      return topics[this.tab] || 'discover';
    },
    tabs() {
      const label = key => `FeinwerkMarketplaceConnector_${key}`;
      return [{
        id: 'aufgaben',
        label: label('TabTasks'),
        url: this.tasksUrl
      }, {
        id: 'entdecken',
        label: label('TabDiscover'),
        url: this.discoverUrl
      }, {
        id: TAB_MANAGE,
        label: label('TabManage'),
        url: this.manageUrl
      }, {
        id: 'lizenzen',
        label: label('TabLicenses'),
        url: this.licensesUrl
      }];
    },
    licensingOn() {
      return this.licensingAvailable === true || this.licensingAvailable === 'true';
    },
    // Only an http(s) address is bound as a link.
    safeOfflineDocsUrl() {
      return /^https?:\/\//i.test(this.offlineDocsUrl) ? this.offlineDocsUrl : '';
    },
    browseInfo() {
      const b = typeof this.browse === 'object' && this.browse ? this.browse : {};
      return {
        loaded: !!b.loaded,
        fetchedAt: b.fetchedAt || null,
        url: String(b.url || '')
      };
    },
    isConnected() {
      return this.connected === true || this.connected === 'true' || this.connected === '1';
    },
    isInternetOff() {
      return this.internetOff === true || this.internetOff === 'true';
    },
    browseRows() {
      return this.rows.filter(r => r.slug !== this.selfSlug);
    },
    selfUpdate() {
      const self = this.rows.find(r => r.slug === this.selfSlug);
      return self && self.status === 'update_available' && !self.devCheckout ? self : null;
    },
    detailRow() {
      return this.rows.find(r => r.slug === this.detailSlug) || null;
    }
  },
  methods: {
    // The Tasks tab has this step as a task with its own button: not a second one above the list.
    hasTask(kind) {
      return this.tab === 'aufgaben' && this.actionItems.some(item => item.kind === kind);
    },
    formatMoment: formatMoment,
    translate: external_CoreHome_["translate"],
    // The plugin window gets its own history entry (same address), so the browser's Back button
    // closes it instead of leaving the screen.
    openDetail(slug) {
      this.detailSlug = slug;
      try {
        window.history.pushState(Object.assign(Object.assign({}, window.history.state || {}), {}, {
          fwmcOpen: slug
        }), '');
      } catch (e) {
        // no history API: the window still opens
      }
    },
    // Matomo for WordPress without a connection: the card opens the store page.
    openStorePage(slug) {
      const row = this.rows.find(r => r.slug === slug);
      if (row && typeof row.url === 'string' && /^https?:\/\//.test(row.url)) {
        window.open(row.url, '_blank', 'noopener');
      }
    },
    closeDetail() {
      this.pageNotice = null;
      this.detailSlug = null;
      const {
        state
      } = window.history;
      if (state && state.fwmcOpen) {
        window.history.back();
      }
    },
    onPopState(event) {
      if (this.detailSlug && !(event.state && event.state.fwmcOpen)) {
        this.detailSlug = null;
      }
    },
    onFormSubmit(event, form) {
      if (this.busyForm || !claimSubmit()) {
        event.preventDefault();
        return;
      }
      addActionContext(event.target);
      this.busyForm = form;
    },
    // Back to this page through the browser's back cache: the nonce of a sent form is spent and the
    // rows may be outdated, so load the screen again instead of enabling the buttons.
    onPageShow(event) {
      if (event.persisted) {
        window.location.reload();
      }
    },
    // Back on the page (window focus, tab shown again): has what it shows changed,
    // e.g. a database update that ran on the console? Then load it again, unless
    // something is open here; that gets a note instead.
    async checkState() {
      if (document.visibilityState === 'hidden' || this.stateChecking || this.stateChanged || Date.now() - this.stateCheckedAt < 10000) {
        return;
      }
      this.stateChecking = true;
      this.stateCheckedAt = Date.now();
      try {
        const response = await fetch(this.stateUrl, {
          credentials: 'same-origin',
          cache: 'no-store',
          headers: {
            Accept: 'application/json'
          }
        });
        const result = await response.json();
        const state = result && typeof result.state === 'string' ? result.state : '';
        if (state && state !== this.screenState) {
          if (this.somethingOpen() || !this.mayReload()) {
            this.stateChanged = true;
          } else {
            this.reload();
          }
        }
      } catch (e) {
        // no answer of ours (offline, logged out): the page stays as it is
      } finally {
        this.stateChecking = false;
      }
    },
    somethingOpen() {
      const search = document.querySelector('.fwmc input[type="search"]');
      return !!this.detailSlug || !!this.busyForm || submitted() || !!document.querySelector('.fwmc-dbdialog') || !!(search && search.value.trim());
    },
    // At most one automatic reload every two minutes: a state that differs right after loading
    // must not reload the page over and over.
    mayReload() {
      try {
        const last = Number(window.sessionStorage.getItem('fwmc.stateReloadAt') || 0);
        if (Date.now() - last < 120000) {
          return false;
        }
        window.sessionStorage.setItem('fwmc.stateReloadAt', String(Date.now()));
      } catch (e) {
        // blocked storage: no limit can be kept, so the note offers it instead
        return false;
      }
      return true;
    },
    reload() {
      window.location.reload();
    },
    // The window learned something the page's rows do not know: load the page with it open. A
    // form just sent brings a new page anyway; a bug report being written is never thrown away,
    // the page's note offers to load it again then.
    reopen(slug) {
      if (submitted()) return;
      if (document.querySelector('.fwmc-bugreport-form') || !this.mayReload()) {
        this.stateChanged = true;
        return;
      }
      const url = new URL(window.location.href);
      url.searchParams.set('fwmc_open', slug);
      window.location.replace(url.toString());
    },
    // After an action the address carries fwmc_open (and old links fwmc_tab): drop them, so a
    // reload does not reopen the window. The tab is the page's own action since 5.1.0.
    tidyUrl() {
      const url = new URL(window.location.href);
      if (!url.searchParams.has('fwmc_tab') && !url.searchParams.has('fwmc_open')) {
        return;
      }
      url.searchParams.delete('fwmc_tab');
      url.searchParams.delete('fwmc_open');
      window.history.replaceState(window.history.state, '', url.toString());
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PluginsPage/PluginsPage.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/PluginsPage/PluginsPage.vue



PluginsPagevue_type_script_lang_ts.render = render

/* harmony default export */ var PluginsPage = (PluginsPagevue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkMarketplaceConnector/vue/src/index.ts


// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/entry-lib-no-default.js




/***/ })

/******/ });
});
//# sourceMappingURL=FeinwerkMarketplaceConnector.umd.js.map