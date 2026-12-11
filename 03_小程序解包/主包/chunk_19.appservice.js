$gwx_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_11 || [];
function gz$gwx_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'announcement h100 data-v-2ec64028'])
Z([3,'#F6F6F6'])
Z([3,'__l'])
Z([3,'data-v-2ec64028'])
Z([1,true])
Z([3,' '])
Z(z[4])
Z(z[5])
Z([3,'4f9767ba-1'])
Z([3,'main data-v-2ec64028'])
Z([[2,'=='],[[6],[[7],[3,'noticeData']],[3,'notice_type']],[1,'text']])
Z([[2,'=='],[[6],[[7],[3,'noticeData']],[3,'notice_type']],[1,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_11=true;
var x=['./pages/announcement/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_11_1()
var e6K=_n('view')
_rz(z,e6K,'class',0,e,s,gg)
var b7K=_mz(z,'u-navbar',['bgColor',1,'bind:__l',1,'class',2,'fixed',3,'leftIcon',4,'placeholder',5,'title',6,'vueId',7],[],e,s,gg)
_(e6K,b7K)
var o8K=_n('view')
_rz(z,o8K,'class',9,e,s,gg)
var x9K=_v()
_(o8K,x9K)
if(_oz(z,10,e,s,gg)){x9K.wxVkey=1
}
else{x9K.wxVkey=2
var o0K=_v()
_(x9K,o0K)
if(_oz(z,11,e,s,gg)){o0K.wxVkey=1
}
o0K.wxXCkey=1
}
x9K.wxXCkey=1
_(e6K,o8K)
_(r,e6K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/announcement/index.wxml'] = [$gwx_XC_11, './pages/announcement/index.wxml'];else __wxAppCode__['pages/announcement/index.wxml'] = $gwx_XC_11( './pages/announcement/index.wxml' );
	;__wxRoute = "pages/announcement/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/announcement/index.js";define("pages/announcement/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/announcement/index"],{3623:function(n,e,t){t.d(e,"b",(function(){return u})),t.d(e,"c",(function(){return c})),t.d(e,"a",(function(){return a}));var a={uNavbar:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-navbar/u-navbar")]).then(t.bind(null,"77a4"))}},u=function(){this.$createElement;this._self._c},c=[]},"3f98":function(n,e,t){(function(n,e){var a=t("47a9");t("1844"),a(t("3240"));var u=a(t("f743"));n.__webpack_require_UNI_MP_PLUGIN__=t,e(u.default)}).call(this,t("3223").default,t("df3c").createPage)},"5a4a":function(n,e,t){(function(n){var a=t("47a9");Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var u=a(t("7eb4")),c=a(t("ee10")),o=t("2a19"),i={data:function(){return{noticeData:{notice_type:"text",notice_content:"我们将在完成更新后尽快恢复服务，请稍后再试",notice_enable:0,notice_path:null,notice_url:null}}},methods:{init:function(n){if(n.enabled&&n.data){var e=n.data;"text"===e.notice_type&&(e.notice_content=e.notice_content.split(/[;；]/).join("\n")),this.noticeData=e}}},onLoad:function(){var e=this;return(0,c.default)(u.default.mark((function t(){var a,c;return u.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n.hideToast(),!(a=n.$w._announcementData)){t.next=6;break}return e.init(a),n.$w._announcementData=null,t.abrupt("return");case 6:return t.next=8,(0,o.fetchAnnouncement)(n.$w.$brand.name);case 8:c=t.sent,e.init(c);case 10:case"end":return t.stop()}}),t)})))()}};e.default=i}).call(this,t("df3c").default)},"78d6":function(n,e,t){},"901c":function(n,e,t){var a=t("78d6");t.n(a).a},ce6e:function(n,e,t){t.r(e);var a=t("5a4a"),u=t.n(a);for(var c in a)["default"].indexOf(c)<0&&function(n){t.d(e,n,(function(){return a[n]}))}(c);e.default=u.a},f743:function(n,e,t){t.r(e);var a=t("3623"),u=t("ce6e");for(var c in u)["default"].indexOf(c)<0&&function(n){t.d(e,n,(function(){return u[n]}))}(c);t("901c");var o=t("828b"),i=Object(o.a)(u.default,a.b,a.c,!1,null,"2ec64028",null,!1,a.a,void 0);e.default=i.exports}},[["3f98","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/announcement/index.js'});require("pages/announcement/index.js");