$gwx_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_46 || [];
function gz$gwx_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_46=true;
var x=['./uni_modules/uview-ui/components/u-status-bar/u-status-bar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_46_1()
var eTW=_n('slot')
_(r,eTW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['uni_modules/uview-ui/components/u-status-bar/u-status-bar.wxml'] = [$gwx_XC_46, './uni_modules/uview-ui/components/u-status-bar/u-status-bar.wxml'];else __wxAppCode__['uni_modules/uview-ui/components/u-status-bar/u-status-bar.wxml'] = $gwx_XC_46( './uni_modules/uview-ui/components/u-status-bar/u-status-bar.wxml' );
	;__wxRoute = "uni_modules/uview-ui/components/u-status-bar/u-status-bar";__wxRouteBegin = true;__wxAppCurrentFile__="uni_modules/uview-ui/components/u-status-bar/u-status-bar.js";define("uni_modules/uview-ui/components/u-status-bar/u-status-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["uni_modules/uview-ui/components/u-status-bar/u-status-bar"],{2569:function(t,u,n){n.r(u);var e=n("80a0"),a=n.n(e);for(var o in e)["default"].indexOf(o)<0&&function(t){n.d(u,t,(function(){return e[t]}))}(o);u.default=a.a},"400a":function(t,u,n){var e=n("6821"),a=n.n(e);a.a},"475c":function(t,u,n){n.d(u,"b",(function(){return e})),n.d(u,"c",(function(){return a})),n.d(u,"a",(function(){}));var e=function(){this.$createElement;var t=(this._self._c,this.__get_style([this.style]));this.$mp.data=Object.assign({},{$root:{s0:t}})},a=[]},6821:function(t,u,n){},"80a0":function(t,u,n){(function(t){var e=n("47a9");Object.defineProperty(u,"__esModule",{value:!0}),u.default=void 0;var a=e(n("ea90")),o={name:"u-status-bar",mixins:[t.$u.mpMixin,t.$u.mixin,a.default],data:function(){return{}},computed:{style:function(){var u={};return u.height=t.$u.addUnit(t.$u.sys().statusBarHeight,"px"),u.backgroundColor=this.bgColor,t.$u.deepMerge(u,t.$u.addStyle(this.customStyle))}}};u.default=o}).call(this,n("df3c").default)},dd3b:function(t,u,n){n.r(u);var e=n("475c"),a=n("2569");for(var o in a)["default"].indexOf(o)<0&&function(t){n.d(u,t,(function(){return a[t]}))}(o);n("400a");var s=n("828b"),i=Object(s.a)(a.default,e.b,e.c,!1,null,"2292e5f5",null,!1,e.a,void 0);u.default=i.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["uni_modules/uview-ui/components/u-status-bar/u-status-bar-create-component",{"uni_modules/uview-ui/components/u-status-bar/u-status-bar-create-component":function(t,u,n){n("df3c").createComponent(n("dd3b"))}},[["uni_modules/uview-ui/components/u-status-bar/u-status-bar-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'uni_modules/uview-ui/components/u-status-bar/u-status-bar.js'});require("uni_modules/uview-ui/components/u-status-bar/u-status-bar.js");