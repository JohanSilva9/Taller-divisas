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

/***/ "./src/components/footer.js":
/*!**********************************!*\
  !*** ./src/components/footer.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ footer)\n/* harmony export */ });\nfunction footer() {\r\n  const footerEl = document.createElement(\"footer\");\r\n  footerEl.classList.add(\"main-footer\");\r\n  footerEl.textContent = \"2025 Conversor de Divisas\";\r\n  return footerEl;\r\n}\r\n\n\n//# sourceURL=webpack://converciondivisas/./src/components/footer.js?\n}");

/***/ }),

/***/ "./src/components/header.js":
/*!**********************************!*\
  !*** ./src/components/header.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ header)\n/* harmony export */ });\nfunction header() {\r\n  const headerEl = document.createElement(\"header\");\r\n  headerEl.classList.add(\"main-header\");\r\n\r\n  const nav = document.createElement(\"nav\");\r\n\r\n  const links = [\r\n    { text: \"Inicio\", route: \"#inicio\" },\r\n    { text: \"Conversor\", route: \"#conversor\" },\r\n    { text: \"Configuración\", route: \"#config\" },\r\n    { text: \"Acerca\", route: \"#acerca\" }\r\n  ];\r\n\r\n  links.forEach(link => {\r\n    const a = document.createElement(\"a\");\r\n    a.href = link.route;\r\n    a.textContent = link.text;\r\n    nav.appendChild(a);\r\n  });\r\n\r\n  headerEl.appendChild(nav);\r\n  return headerEl;\r\n}\r\n\n\n//# sourceURL=webpack://converciondivisas/./src/components/header.js?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _sass_app_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sass/app.scss */ \"./src/sass/app.scss\");\n/* harmony import */ var _components_header_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/header.js */ \"./src/components/header.js\");\n/* harmony import */ var _components_footer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/footer.js */ \"./src/components/footer.js\");\n/* harmony import */ var _pages_inicioPage_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./pages/inicioPage.js */ \"./src/pages/inicioPage.js\");\n/* harmony import */ var _pages_conversorPage_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./pages/conversorPage.js */ \"./src/pages/conversorPage.js\");\n/* harmony import */ var _pages_configPage_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./pages/configPage.js */ \"./src/pages/configPage.js\");\n/* harmony import */ var _pages_acercaPage_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./pages/acercaPage.js */ \"./src/pages/acercaPage.js\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nconst app = document.getElementById(\"app\");\r\n\r\nfunction renderPage(page) {\r\n  app.innerHTML = \"\";\r\n  app.appendChild((0,_components_header_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])());\r\n  app.appendChild(page()); \r\n  app.appendChild((0,_components_footer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])());\r\n}\r\n\r\nfunction navigate(route) {\r\n  switch (route) {\r\n    case \"inicio\":\r\n      renderPage(_pages_inicioPage_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"]);\r\n      break;\r\n    case \"conversor\":\r\n      renderPage(_pages_conversorPage_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"]);\r\n      break;\r\n    case \"config\":\r\n      renderPage(_pages_configPage_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"]);\r\n      break;\r\n    case \"acerca\":\r\n      renderPage(_pages_acercaPage_js__WEBPACK_IMPORTED_MODULE_6__[\"default\"]);\r\n      break;\r\n    default:\r\n      renderPage(_pages_inicioPage_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"]);\r\n  }\r\n}\r\n\r\nwindow.addEventListener(\"hashchange\", () => {\r\n  const route = location.hash.slice(1);\r\n  navigate(route);\r\n});\r\n\r\n\r\nnavigate(location.hash.slice(1) || \"inicio\");\r\n\r\n\n\n//# sourceURL=webpack://converciondivisas/./src/index.js?\n}");

/***/ }),

/***/ "./src/pages/acercaPage.js":
/*!*********************************!*\
  !*** ./src/pages/acercaPage.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ acercaPage)\n/* harmony export */ });\nfunction acercaPage() {\r\n    const section = document.createElement('section');\r\n    section.classList.add('acerca-page');\r\n\r\n    const title = document.createElement('h2');\r\n    title.textContent = \"Acerca de la aplicación\";\r\n    section.appendChild(title);\r\n\r\n    const p = document.createElement('p');\r\n    p.textContent = \"Esta aplicación es un conversor de divisas sencillo y práctico que permite calcular el valor de una moneda en otra en tiempo real. Su diseño ligero y fácil de usar incluye un menú de navegación, opciones de configuración y una interfaz intuitiva con colores neutros que brindan una experiencia clara y agradable\";\r\n    section.appendChild(p);\r\n\r\n    return section;\r\n}\r\n\n\n//# sourceURL=webpack://converciondivisas/./src/pages/acercaPage.js?\n}");

/***/ }),

/***/ "./src/pages/configPage.js":
/*!*********************************!*\
  !*** ./src/pages/configPage.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ configPage)\n/* harmony export */ });\nfunction configPage() {\r\n    const section = document.createElement('section');\r\n    section.classList.add('config-page');\r\n\r\n    const title = document.createElement('h2');\r\n    title.textContent = \"Configuración de Tasas\";\r\n    section.appendChild(title);\r\n\r\n\r\n    let tasas = {\r\n        \"USD\": { \"EUR\": 0.9, \"COP\": 4000 },\r\n        \"EUR\": { \"USD\": 1.1, \"COP\": 4500 },\r\n        \"COP\": { \"USD\": 0.00025, \"EUR\": 0.00022 }\r\n    };\r\n    const guardadas = localStorage.getItem(\"tasasDivisas\");\r\n    if (guardadas) {\r\n        tasas = JSON.parse(guardadas);\r\n    }\r\n\r\n    const lista = document.createElement('div');\r\n    lista.classList.add('lista-tasas');\r\n\r\n    Object.keys(tasas).forEach(origen => {\r\n        Object.keys(tasas[origen]).forEach(destino => {\r\n            const div = document.createElement('div');\r\n            div.classList.add('tasa-item');\r\n\r\n            const label = document.createElement('label');\r\n            label.textContent = `${origen} → ${destino}`;\r\n            div.appendChild(label);\r\n\r\n            const input = document.createElement('input');\r\n            input.type = \"number\";\r\n            input.value = tasas[origen][destino];\r\n            input.step = \"any\";\r\n            input.onchange = (e) => {\r\n                tasas[origen][destino] = parseFloat(e.target.value);\r\n            };\r\n            div.appendChild(input);\r\n\r\n            // Botón eliminar\r\n            const btnEliminar = document.createElement('button');\r\n            btnEliminar.textContent = \"Eliminar\";\r\n            btnEliminar.onclick = () => {\r\n                delete tasas[origen][destino];\r\n                if (Object.keys(tasas[origen]).length === 0) {\r\n                    delete tasas[origen]; \r\n                }\r\n                localStorage.setItem(\"tasasDivisas\", JSON.stringify(tasas));\r\n                alert(`Tasa ${origen} → ${destino} eliminada`);\r\n                location.reload(); \r\n            };\r\n            div.appendChild(btnEliminar);\r\n\r\n            lista.appendChild(div);\r\n        });\r\n    });\r\n\r\n    section.appendChild(lista);\r\n\r\n    // Botón guardar\r\n    const btnGuardar = document.createElement('button');\r\n    btnGuardar.textContent = \"Guardar Cambios\";\r\n    btnGuardar.onclick = () => {\r\n        localStorage.setItem(\"tasasDivisas\", JSON.stringify(tasas));\r\n        alert(\"Tasas actualizadas ✅\");\r\n    };\r\n    section.appendChild(btnGuardar);\r\n\r\n    return section;\r\n}\r\n\n\n//# sourceURL=webpack://converciondivisas/./src/pages/configPage.js?\n}");

/***/ }),

/***/ "./src/pages/conversorPage.js":
/*!************************************!*\
  !*** ./src/pages/conversorPage.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ conversorPage)\n/* harmony export */ });\nlet tasas = {\r\n  \"USD\": { \"EUR\": 0.9, \"COP\": 4000 },\r\n  \"EUR\": { \"USD\": 1.1, \"COP\": 4500 },\r\n  \"COP\": { \"USD\": 0.00025, \"EUR\": 0.00022 }\r\n};\r\n\r\n// Cargar tasas guardadas en localStorage\r\nfunction cargarTasas() {\r\n  const guardadas = localStorage.getItem(\"tasasDivisas\");\r\n  if (guardadas) {\r\n    tasas = JSON.parse(guardadas);\r\n  }\r\n}\r\ncargarTasas();\r\n\r\nfunction conversorPage() {\r\n  const section = document.createElement(\"section\");\r\n  section.classList.add(\"conversor-page\");\r\n\r\n  const title = document.createElement(\"h2\");\r\n  title.textContent = \"Conversor de Divisas\";\r\n  section.appendChild(title);\r\n\r\n  const inputMonto = document.createElement(\"input\");\r\n  inputMonto.type = \"number\";\r\n  inputMonto.placeholder = \"Ingrese monto\";\r\n  section.appendChild(inputMonto);\r\n\r\n  const selectOrigen = document.createElement(\"select\");\r\n  Object.keys(tasas).forEach(moneda => {\r\n    const option = document.createElement(\"option\");\r\n    option.value = moneda;\r\n    option.textContent = moneda;\r\n    selectOrigen.appendChild(option);\r\n  });\r\n  section.appendChild(selectOrigen);\r\n\r\n  const selectDestino = document.createElement(\"select\");\r\n  Object.keys(tasas).forEach(moneda => {\r\n    const option = document.createElement(\"option\");\r\n    option.value = moneda;\r\n    option.textContent = moneda;\r\n    selectDestino.appendChild(option);\r\n  });\r\n  section.appendChild(selectDestino);\r\n\r\n  const resultadoDiv = document.createElement(\"div\");\r\n  resultadoDiv.classList.add(\"resultado\");\r\n  section.appendChild(resultadoDiv);\r\n\r\n  \r\n  const btnConvertir = document.createElement(\"button\");\r\n  btnConvertir.textContent = \"Convertir\";\r\n  btnConvertir.classList.add(\"btn-primary\");\r\n\r\n  btnConvertir.addEventListener(\"click\", () => {\r\n    const monto = parseFloat(inputMonto.value);\r\n    const origen = selectOrigen.value;\r\n    const destino = selectDestino.value;\r\n\r\n    resultadoDiv.textContent = \"\";\r\n\r\n    if (!monto || monto <= 0) {\r\n      resultadoDiv.textContent = \" El monto debe ser mayor a 0.\";\r\n      return;\r\n    }\r\n    if (origen === destino) {\r\n      resultadoDiv.textContent = \" La moneda de origen y destino no pueden ser iguales.\";\r\n      return;\r\n    }\r\n\r\n    const tasa = tasas[origen]?.[destino];\r\n    if (!tasa) {\r\n      resultadoDiv.textContent = \" No existe tasa de conversión definida.\";\r\n      return;\r\n    }\r\n\r\n    const resultado = monto * tasa;\r\n    resultadoDiv.textContent = `${monto} ${origen} = ${resultado.toLocaleString()} ${destino}`;\r\n  });\r\n\r\n  section.appendChild(btnConvertir);\r\n\r\n  return section;\r\n}\r\n\n\n//# sourceURL=webpack://converciondivisas/./src/pages/conversorPage.js?\n}");

/***/ }),

/***/ "./src/pages/inicioPage.js":
/*!*********************************!*\
  !*** ./src/pages/inicioPage.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ inicioPage)\n/* harmony export */ });\nfunction inicioPage() {\r\n  const section = document.createElement(\"section\");\r\n  section.classList.add(\"inicio-page\");\r\n\r\n  const title = document.createElement(\"h2\");\r\n  title.textContent = \"Bienvenido al Conversor de Divisas\";\r\n  section.appendChild(title);\r\n\r\n  const p = document.createElement(\"p\");\r\n  p.textContent = \"Usa el menú superior para navegar al conversor o configurar tasas.\";\r\n  section.appendChild(p);\r\n\r\n  return section;\r\n}\r\n\n\n//# sourceURL=webpack://converciondivisas/./src/pages/inicioPage.js?\n}");

/***/ }),

/***/ "./src/sass/app.scss":
/*!***************************!*\
  !*** ./src/sass/app.scss ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://converciondivisas/./src/sass/app.scss?\n}");

/***/ })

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
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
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
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;