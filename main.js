/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,400&family=Oswald:wght@500;700&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `*, *::before, *::after {\r\n  box-sizing: border-box;\r\n  margin: 0;\r\n  padding: 0;\r\n}\r\n\r\nbody {\r\n  background-color: #1a1008;\r\n  color: #f0e6d0;\r\n  font-family: 'Noto Serif', serif;\r\n  min-height: 100vh;\r\n}\r\n\r\nheader {\r\n  background-color: #0d0804;\r\n  border-bottom: 3px solid #c8860a;\r\n  padding: 1.5rem 2rem;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n}\r\n\r\nheader h1 {\r\n  font-family: 'Oswald', sans-serif;\r\n  font-size: 2rem;\r\n  color: #c8860a;\r\n  letter-spacing: 2px;\r\n  text-transform: uppercase;\r\n}\r\n\r\nnav {\r\n  display: flex;\r\n  gap: 1rem;\r\n}\r\n\r\nnav button {\r\n  background: transparent;\r\n  border: 2px solid #c8860a;\r\n  color: #f0e6d0;\r\n  font-family: 'Oswald', sans-serif;\r\n  font-size: 1rem;\r\n  letter-spacing: 1px;\r\n  text-transform: uppercase;\r\n  padding: 0.5rem 1.5rem;\r\n  cursor: pointer;\r\n  transition: background-color 0.2s ease, color 0.2s ease;\r\n}\r\n\r\nnav button:hover {\r\n  background-color: #c8860a;\r\n  color: #0d0804;\r\n}\r\n\r\n#content {\r\n  max-width: 860px;\r\n  margin: 3rem auto;\r\n  padding: 0 2rem;\r\n}\r\n\r\n#content h2 {\r\n  font-family: 'Oswald', sans-serif;\r\n  font-size: 2.5rem;\r\n  color: #c8860a;\r\n  text-transform: uppercase;\r\n  letter-spacing: 2px;\r\n  margin-bottom: 1.5rem;\r\n  border-bottom: 1px solid #c8860a44;\r\n  padding-bottom: 0.75rem;\r\n}\r\n\r\n#content p {\r\n  line-height: 1.8;\r\n  margin-bottom: 1rem;\r\n  font-size: 1.05rem;\r\n  color: #d4c5a9;\r\n}\r\n\r\n#content h3 {\r\n  font-family: 'Oswald', sans-serif;\r\n  font-size: 1.3rem;\r\n  color: #f0e6d0;\r\n  margin-top: 1.5rem;\r\n  margin-bottom: 0.35rem;\r\n}\r\n\r\nnav button.active {\r\n  background-color: #c8860a;\r\n  color: #0d0804;\r\n}\r\n\r\n#contact-name,\r\n#contact-email,\r\n#contact-message {\r\n  display: block;\r\n  width: 100%;\r\n  max-width: 500px;\r\n  background-color: #0d0804;\r\n  border: 2px solid #c8860a44;\r\n  color: #f0e6d0;\r\n  font-family: 'Noto Serif', serif;\r\n  font-size: 1rem;\r\n  padding: 0.75rem 1rem;\r\n  margin-top: 1rem;\r\n  outline: none;\r\n  transition: border-color 0.2s ease;\r\n}\r\n\r\n#contact-name:focus,\r\n#contact-email:focus,\r\n#contact-message:focus {\r\n  border-color: #c8860a;\r\n}\r\n\r\n#contact-message {\r\n  height: 150px;\r\n  resize: vertical;\r\n}\r\n\r\n#content button {\r\n  margin-top: 1rem;\r\n  background: transparent;\r\n  border: 2px solid #c8860a;\r\n  color: #f0e6d0;\r\n  font-family: 'Oswald', sans-serif;\r\n  font-size: 1rem;\r\n  letter-spacing: 1px;\r\n  text-transform: uppercase;\r\n  padding: 0.5rem 1.5rem;\r\n  cursor: pointer;\r\n  transition: background-color 0.2s ease, color 0.2s ease;\r\n}\r\n\r\n#content button:hover {\r\n  background-color: #c8860a;\r\n  color: #0d0804;\r\n}\r\n\r\n#success-msg {\r\n  display: none;\r\n  margin-top: 1rem;\r\n  font-size: 1rem;\r\n}\r\n\r\n#panda-img {\r\n  width: 100%;\r\n  max-width: 500px;\r\n  display: block;\r\n  margin: 1.5rem 0;\r\n  border: 3px solid #c8860a44;\r\n}\r\n\r\n.menu-item {\r\n  border-bottom: 1px solid #c8860a22;\r\n  padding: 1rem 0;\r\n}\r\n\r\n.menu-name-price {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: baseline;\r\n  max-width: 500px;\r\n}\r\n\r\n.menu-price {\r\n  font-family: 'Oswald', sans-serif;\r\n  color: #c8860a;\r\n  font-size: 1.1rem;\r\n}\r\n\r\n#booking-name,\r\n#booking-date,\r\n#booking-time,\r\n#booking-guests {\r\n  display: block;\r\n  width: 100%;\r\n  max-width: 500px;\r\n  background-color: #0d0804;\r\n  border: 2px solid #c8860a44;\r\n  color: #f0e6d0;\r\n  font-family: 'Noto Serif', serif;\r\n  font-size: 1rem;\r\n  padding: 0.75rem 1rem;\r\n  margin-top: 1rem;\r\n  outline: none;\r\n  transition: border-color 0.2s ease;\r\n}\r\n\r\n#booking-name:focus,\r\n#booking-date:focus,\r\n#booking-time:focus,\r\n#booking-guests:focus {\r\n  border-color: #c8860a;\r\n}\r\n\r\n#booking-success {\r\n  display: none;\r\n  margin-top: 1rem;\r\n  font-size: 1rem;\r\n}\r\n\r\nlabel {\r\n  display: block;\r\n  margin-top: 1rem;\r\n  color: #c8860a;\r\n  font-family: 'Oswald', sans-serif;\r\n  letter-spacing: 1px;\r\n  text-transform: uppercase;\r\n  font-size: 0.85rem;\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://belly-of-the-dragon/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://belly-of-the-dragon/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://belly-of-the-dragon/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://belly-of-the-dragon/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://belly-of-the-dragon/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://belly-of-the-dragon/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://belly-of-the-dragon/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://belly-of-the-dragon/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://belly-of-the-dragon/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://belly-of-the-dragon/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/booking.js"
/*!************************!*\
  !*** ./src/booking.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst loadBooking = () => {\r\n  const content = document.getElementById(\"content\");\r\n\r\n  const container = document.createElement(\"div\");\r\n\r\n  const title = document.createElement(\"h2\");\r\n  title.textContent = \"Book a Table 🥢\";\r\n\r\n  const nameInput = document.createElement(\"input\");\r\n  nameInput.type = \"text\";\r\n  nameInput.placeholder = \"Your name\";\r\n  nameInput.id = \"booking-name\";\r\n\r\n  const dateInput = document.createElement(\"input\");\r\n  dateInput.type = \"date\";\r\n  dateInput.id = \"booking-date\";\r\n\r\n  const timeInput = document.createElement(\"input\");\r\n  timeInput.type = \"time\";\r\n  timeInput.id = \"booking-time\";\r\n  timeInput.min = \"11:00\";\r\n  timeInput.max = \"22:00\";\r\n\r\n  const guestsLabel = document.createElement(\"label\");\r\n  guestsLabel.textContent = \"Number of guests\";\r\n  guestsLabel.htmlFor = \"booking-guests\";\r\n\r\n  const guestsInput = document.createElement(\"input\");\r\n  guestsInput.type = \"number\";\r\n  guestsInput.id = \"booking-guests\";\r\n  guestsInput.min = \"1\";\r\n  guestsInput.max = \"20\";\r\n  guestsInput.placeholder = \"Number of guests\";\r\n\r\n  const submitBtn = document.createElement(\"button\");\r\n  submitBtn.textContent = \"Reserve My Table\";\r\n\r\n  const successMsg = document.createElement(\"p\");\r\n  successMsg.id = \"booking-success\";\r\n\r\n  submitBtn.addEventListener(\"click\", () => {\r\n    const name = nameInput.value.trim();\r\n    const date = dateInput.value;\r\n    const time = timeInput.value;\r\n    const guests = guestsInput.value;\r\n\r\n    if (!name || !date || !time || !guests) {\r\n      successMsg.textContent = \"Please fill out all fields!\";\r\n      successMsg.style.color = \"#e05c5c\";\r\n      successMsg.style.display = \"block\";\r\n      return;\r\n    }\r\n\r\n    successMsg.textContent = `Table reserved for ${name} — ${guests} guest(s) on ${date} at ${time}. See you soon! 🐼`;\r\n    successMsg.style.color = \"#c8860a\";\r\n    successMsg.style.display = \"block\";\r\n    nameInput.value = \"\";\r\n    dateInput.value = \"\";\r\n    timeInput.value = \"\";\r\n    guestsInput.value = \"\";\r\n  });\r\n\r\n  container.appendChild(title);\r\n  container.appendChild(nameInput);\r\n  container.appendChild(dateInput);\r\n  container.appendChild(timeInput);\r\n  container.appendChild(guestsLabel);\r\n  container.appendChild(guestsInput);\r\n  container.appendChild(submitBtn);\r\n  container.appendChild(successMsg);\r\n  content.appendChild(container);\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loadBooking);\n\n//# sourceURL=webpack://belly-of-the-dragon/./src/booking.js?\n}");

/***/ },

/***/ "./src/contact.js"
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst loadContact = () => {\r\n  const content = document.getElementById(\"content\");\r\n\r\n  const container = document.createElement(\"div\");\r\n\r\n  const title = document.createElement(\"h2\");\r\n  title.textContent = \"Find Us 📍\";\r\n\r\n  const address = document.createElement(\"p\");\r\n  address.textContent = \"123 Noodle Lane, Dragon District\";\r\n\r\n  const hours = document.createElement(\"p\");\r\n  hours.textContent = \"Open daily: 11am – 10pm (the panda never sleeps)\";\r\n\r\n  const email = document.createElement(\"p\");\r\n  email.textContent = \"contact@bellyofthedragon.com\";\r\n\r\n  const formTitle = document.createElement(\"h3\");\r\n  formTitle.textContent = \"Send Us a Message\";\r\n\r\n  const nameInput = document.createElement(\"input\");\r\n  nameInput.type = \"text\";\r\n  nameInput.placeholder = \"Your name\";\r\n  nameInput.id = \"contact-name\";\r\n\r\n  const emailInput = document.createElement(\"input\");\r\n  emailInput.type = \"email\";\r\n  emailInput.placeholder = \"Your email\";\r\n  emailInput.id = \"contact-email\";\r\n\r\n  const messageInput = document.createElement(\"textarea\");\r\n  messageInput.placeholder = \"Your message\";\r\n  messageInput.id = \"contact-message\";\r\n\r\n  const submitBtn = document.createElement(\"button\");\r\n  submitBtn.textContent = \"Send Message\";\r\n\r\n  const successMsg = document.createElement(\"p\");\r\n  successMsg.id = \"success-msg\";\r\n  successMsg.textContent = \"Message sent! The panda will be in touch. 🐼\";\r\n\r\n  submitBtn.addEventListener(\"click\", () => {\r\n    const name = nameInput.value.trim();\r\n    const email = emailInput.value.trim();\r\n    const message = messageInput.value.trim();\r\n\r\n    if (!name || !email || !message) {\r\n      successMsg.textContent = \"Please fill out all fields first!\";\r\n      successMsg.style.color = \"#e05c5c\";\r\n      successMsg.style.display = \"block\";\r\n      return;\r\n    }\r\n\r\n    successMsg.textContent = \"Message sent! The panda will be in touch. 🐼\";\r\n    successMsg.style.color = \"#c8860a\";\r\n    successMsg.style.display = \"block\";\r\n    nameInput.value = \"\";\r\n    emailInput.value = \"\";\r\n    messageInput.value = \"\";\r\n  });\r\n\r\n  container.appendChild(title);\r\n  container.appendChild(address);\r\n  container.appendChild(hours);\r\n  container.appendChild(email);\r\n  container.appendChild(formTitle);\r\n  container.appendChild(nameInput);\r\n  container.appendChild(emailInput);\r\n  container.appendChild(messageInput);\r\n  container.appendChild(submitBtn);\r\n  container.appendChild(successMsg);\r\n  content.appendChild(container);\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loadContact);\n\n//# sourceURL=webpack://belly-of-the-dragon/./src/contact.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _imgs_pandaEating_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../imgs/pandaEating.jpg */ \"./imgs/pandaEating.jpg\");\n/* harmony import */ var _booking__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./booking */ \"./src/booking.js\");\n\r\n\r\n\r\nconst loadHome = () => {\r\n  const content = document.getElementById(\"content\");\r\n\r\n  const container = document.createElement(\"div\");\r\n\r\n  const hero = document.createElement(\"h2\");\r\n  hero.textContent = \"Welcome to Belly of the Dragon 🐼\";\r\n\r\n  const tagline = document.createElement(\"p\");\r\n  tagline.textContent =\r\n    \"Hand-pulled noodles. Iron-fist flavors. A panda with absolutely no self-control.\";\r\n\r\n  const description = document.createElement(\"p\");\r\n  description.textContent =\r\n    \"Nestled in the heart of the city, Belly of the Dragon has been serving legendary noodle dishes since Master Panda first discovered that kung fu and carbs go hand in hand. Come hungry. Leave waddling.\";\r\n\r\n  const img = document.createElement(\"img\");\r\n  img.src = _imgs_pandaEating_jpg__WEBPACK_IMPORTED_MODULE_0__;\r\n  img.alt = \"A very happy panda eating noodles\";\r\n  img.id = \"panda-img\";\r\n\r\n  container.appendChild(hero);\r\n  container.appendChild(img);\r\n  container.appendChild(tagline);\r\n  container.appendChild(description);\r\n  content.appendChild(container);\r\n\r\n  (0,_booking__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loadHome);\n\n//# sourceURL=webpack://belly-of-the-dragon/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _home__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home */ \"./src/home.js\");\n/* harmony import */ var _menu__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menu */ \"./src/menu.js\");\n/* harmony import */ var _contact__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./contact */ \"./src/contact.js\");\n\r\n\r\n\r\n\r\n\r\n\r\nconst clearContent = () => {\r\n  const content = document.getElementById(\"content\");\r\n  content.innerHTML = \"\";\r\n};\r\n\r\nconst btnHome = document.getElementById(\"btn-home\");\r\nconst btnMenu = document.getElementById(\"btn-menu\");\r\nconst btnContact = document.getElementById(\"btn-contact\");\r\n\r\n\r\nconst setActiveButton = (activeBtn) => {\r\n  [btnHome, btnMenu, btnContact, ].forEach((btn) => btn.classList.remove(\"active\"));\r\n  activeBtn.classList.add(\"active\");\r\n};\r\n\r\nbtnHome.addEventListener(\"click\", () => {\r\n  clearContent();\r\n  (0,_home__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\r\n  setActiveButton(btnHome);\r\n});\r\n\r\nbtnMenu.addEventListener(\"click\", () => {\r\n  clearContent();\r\n  (0,_menu__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\r\n  setActiveButton(btnMenu);\r\n});\r\n\r\nbtnContact.addEventListener(\"click\", () => {\r\n  clearContent();\r\n  (0,_contact__WEBPACK_IMPORTED_MODULE_3__[\"default\"])();\r\n  setActiveButton(btnContact);\r\n});\r\n\r\n\r\n\r\nsetActiveButton(btnHome);\r\n(0,_home__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n\n//# sourceURL=webpack://belly-of-the-dragon/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst loadMenu = () => {\r\n  const content = document.getElementById(\"content\");\r\n\r\n  const container = document.createElement(\"div\");\r\n\r\n  const title = document.createElement(\"h2\");\r\n  title.textContent = \"Our Menu 🍜\";\r\n\r\n  const dishes = [\r\n    { name: \"Dragon's Breath Ramen\", desc: \"Pork broth so hot it'll test your kung fu.\", price: \"$14.99\" },\r\n    { name: \"Panda Belly Udon\", desc: \"Thick noodles, soft belly pork, crispy shallots.\", price: \"$13.99\" },\r\n    { name: \"Iron Fist Dumplings\", desc: \"Pan-fried pork and ginger. Eight per order.\", price: \"$9.99\" },\r\n    { name: \"Noodles of Destiny\", desc: \"You don't choose the noodle. The noodle chooses you.\", price: \"$12.99\" },\r\n  ];\r\n\r\n  container.appendChild(title);\r\n\r\n  dishes.forEach((dish) => {\r\n    const item = document.createElement(\"div\");\r\n    item.classList.add(\"menu-item\");\r\n\r\n    const namePrice = document.createElement(\"div\");\r\n    namePrice.classList.add(\"menu-name-price\");\r\n\r\n    const name = document.createElement(\"h3\");\r\n    name.textContent = dish.name;\r\n\r\n    const price = document.createElement(\"span\");\r\n    price.textContent = dish.price;\r\n    price.classList.add(\"menu-price\");\r\n\r\n    const desc = document.createElement(\"p\");\r\n    desc.textContent = dish.desc;\r\n\r\n    namePrice.appendChild(name);\r\n    namePrice.appendChild(price);\r\n    item.appendChild(namePrice);\r\n    item.appendChild(desc);\r\n    container.appendChild(item);\r\n  });\r\n\r\n  content.appendChild(container);\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loadMenu);\n\n//# sourceURL=webpack://belly-of-the-dragon/./src/menu.js?\n}");

/***/ },

/***/ "./imgs/pandaEating.jpg"
/*!******************************!*\
  !*** ./imgs/pandaEating.jpg ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"f7f9ee993c2155fa8ae5.jpg\";\n\n//# sourceURL=webpack://belly-of-the-dragon/./imgs/pandaEating.jpg?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;