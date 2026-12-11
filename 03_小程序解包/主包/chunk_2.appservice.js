$gwx_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_12 || [];
function gz$gwx_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottom-fixed data-v-d429eeb4'])
Z([[7],[3,'placeholder']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_12=true;
var x=['./components/bottomFixed/bottomFixed.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_12_1()
var cBL=_n('view')
_rz(z,cBL,'class',0,e,s,gg)
var oDL=_n('slot')
_(cBL,oDL)
var hCL=_v()
_(cBL,hCL)
if(_oz(z,1,e,s,gg)){hCL.wxVkey=1
}
hCL.wxXCkey=1
_(r,cBL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/bottomFixed/bottomFixed.wxml'] = [$gwx_XC_12, './components/bottomFixed/bottomFixed.wxml'];else __wxAppCode__['components/bottomFixed/bottomFixed.wxml'] = $gwx_XC_12( './components/bottomFixed/bottomFixed.wxml' );
	;__wxRoute = "components/bottomFixed/bottomFixed";__wxRouteBegin = true;__wxAppCurrentFile__="components/bottomFixed/bottomFixed.js";define("components/bottomFixed/bottomFixed.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["components/bottomFixed/bottomFixed"],{"029c":function(e,t,o){var n=o("7d0e");o.n(n).a},"1cb9":function(e,t,o){o.d(t,"b",(function(){return n})),o.d(t,"c",(function(){return a})),o.d(t,"a",(function(){}));var n=function(){this.$createElement;var e=(this._self._c,this.__get_style([this.bottomStyle]));this.$mp.data=Object.assign({},{$root:{s0:e}})},a=[]},"7d0e":function(e,t,o){},b98e:function(e,t,o){o.r(t);var n=o("1cb9"),a=o("e805");for(var c in a)["default"].indexOf(c)<0&&function(e){o.d(t,e,(function(){return a[e]}))}(c);o("029c");var i=o("828b"),r=Object(i.a)(a.default,n.b,n.c,!1,null,"d429eeb4",null,!1,n.a,void 0);t.default=r.exports},da64:function(e,t,o){(function(e){var n=o("47a9");Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var a=n(o("7eb4")),c=n(o("ee10")),i=n(o("f760")),r={props:{height:{type:String,default:i.default.bottomFixed},fixed:{type:Boolean,default:!0},placeholder:{type:Boolean,default:!0}},data:function(){return{placeholderHeight:0}},mounted:function(){this.setPlaceholderHeight()},computed:{updatePlaceholder:function(){return[this.fixed,this.placeholder]},bottomStyle:function(){var t={height:this.height};return e.$u.deepMerge(t,e.$u.addStyle(this.customStyle))}},watch:{updatePlaceholder:function(){this.setPlaceholderHeight()}},methods:{setPlaceholderHeight:function(){var t=this;return(0,c.default)(a.default.mark((function o(){return a.default.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(t.fixed&&t.placeholder){o.next=2;break}return o.abrupt("return");case 2:return o.next=4,e.$u.sleep(20);case 4:t.$uGetRect(".bottom-fixed__content").then((function(e){var o=e.eleHeight,n=void 0===o?i.default.bottomFixed:o;t.placeholderHeight="string"==typeof n?n:n>0?n+"px":i.default.bottomFixed}));case 5:case"end":return o.stop()}}),o)})))()}}};t.default=r}).call(this,o("df3c").default)},e805:function(e,t,o){o.r(t);var n=o("da64"),a=o.n(n);for(var c in n)["default"].indexOf(c)<0&&function(e){o.d(t,e,(function(){return n[e]}))}(c);t.default=a.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["components/bottomFixed/bottomFixed-create-component",{"components/bottomFixed/bottomFixed-create-component":function(e,t,o){o("df3c").createComponent(o("b98e"))}},[["components/bottomFixed/bottomFixed-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'components/bottomFixed/bottomFixed.js'});require("components/bottomFixed/bottomFixed.js");