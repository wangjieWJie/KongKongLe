$gwx_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_1 || [];
function gz$gwx_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_1=true;
var x=['./components/blePreConn/blePreConn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/blePreConn/blePreConn.wxml'] = [$gwx_XC_1, './components/blePreConn/blePreConn.wxml'];else __wxAppCode__['components/blePreConn/blePreConn.wxml'] = $gwx_XC_1( './components/blePreConn/blePreConn.wxml' );
	;__wxRoute = "components/blePreConn/blePreConn";__wxRouteBegin = true;__wxAppCurrentFile__="components/blePreConn/blePreConn.js";define("components/blePreConn/blePreConn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["components/blePreConn/blePreConn"],{"2e8b":function(e,n,t){(function(e){var r=t("47a9");Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o=r(t("7eb4")),c=r(t("7ca3")),a=r(t("ee10"));function i(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter((function(n){return Object.getOwnPropertyDescriptor(e,n).enumerable}))),t.push.apply(t,r)}return t}function u(e){for(var n=1;n<arguments.length;n++){var t=null!=arguments[n]?arguments[n]:{};n%2?i(Object(t),!0).forEach((function(n){(0,c.default)(e,n,t[n])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):i(Object(t)).forEach((function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(t,n))}))}return e}var f={data:function(){return{pageDetail:e.$u.page()}},props:{value:{type:Object,default:function(){return{}}}},created:function(){var n=this;return(0,a.default)(o.default.mark((function t(){return o.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if((e.getStorageSync("mainItem")||{}).ble_pre_conn){t.next=3;break}return t.abrupt("return");case 3:e.showLoading({title:"连接中...",mask:!0}),n.preConnect();case 5:case"end":return t.stop()}}),t)})))()},destroyed:function(){e.$off("eventReport")},methods:{preConnect:function(){var e=this;this.$ymdev.blePreConnect().then((function(n){return e.preSuccess(n)})).catch((function(n){return e.preFail(n)}))},preSuccess:function(n){var t=this;n&&Object.hasOwnProperty(n,"onoff")&&this.$emit("input",u(u({},this.value),{},{is_onoff:!!n.onoff})),e.$on("eventReport",(function(e){if("0x80"===e.cmdType)t.$emit("input",u(u({},t.value),{},{is_onoff:!!e.relaySta}))})),e.hideLoading()},preFail:function(n){var t=this;if(e.$u.page()==this.pageDetail){var r=n.errno;switch(n.msg,r){case 1:e.showModal({title:"提示",content:"连接失败，当前蓝牙未开启，请开启后重试",confirmText:"重新连接",cancelText:"暂不连接",success:function(n){return n.confirm?t.preConnect():e.hideLoading()}});break;case 2:e.showModal({title:"提示",content:"连接失败，请返回首页后重新进入",confirmText:"返回首页",cancelText:"暂不连接",success:function(n){return n.confirm?e.switchTab({url:"/pages/home/index"}):e.hideLoading()}});break;case 3:e.showModal({title:"提示",content:"连接失败，指令下发未响应",confirmText:"重新连接",cancelText:"暂不连接",success:function(n){return n.confirm?t.preConnect():e.hideLoading()}});break;default:e.showModal({title:"提示",content:"连接失败，请重试",confirmText:"重新连接",cancelText:"暂不连接",success:function(n){return n.confirm?t.preConnect():e.hideLoading()}})}}}}};n.default=f}).call(this,t("df3c").default)},7051:function(e,n,t){t.r(n);var r=t("2e8b"),o=t.n(r);for(var c in r)["default"].indexOf(c)<0&&function(e){t.d(n,e,(function(){return r[e]}))}(c);n.default=o.a},aaa5:function(e,n,t){t.d(n,"b",(function(){return r})),t.d(n,"c",(function(){return o})),t.d(n,"a",(function(){}));var r=function(){this.$createElement;this._self._c},o=[]},c0f4:function(e,n,t){t.r(n);var r=t("aaa5"),o=t("7051");for(var c in o)["default"].indexOf(c)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(c);var a=t("828b"),i=Object(a.a)(o.default,r.b,r.c,!1,null,"2ee75969",null,!1,r.a,void 0);n.default=i.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["components/blePreConn/blePreConn-create-component",{"components/blePreConn/blePreConn-create-component":function(e,n,t){t("df3c").createComponent(t("c0f4"))}},[["components/blePreConn/blePreConn-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'components/blePreConn/blePreConn.js'});require("components/blePreConn/blePreConn.js");