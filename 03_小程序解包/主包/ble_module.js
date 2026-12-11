(n){e.fail({offset:u[e.sn],msg:n})}})},UPGRADE_ClearAll:function(){t={},a={},u={},i={},l={},_={},c={},d={}}};
 
 			});
 
		define("utils/ble.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";
			
"use strict";
var e=require("../@babel/runtime/helpers/regeneratorRuntime"),n=require("../@babel/runtime/helpers/asyncToGenerator");
require("../@babel/runtime/helpers/Arrayincludes");
var t=require("../@babel/runtime/helpers/toConsumableArray"),c=require("config.js"),s=(require("remote.js"),require("event.js")),i=require("./aes"),o=require("./net"),r=c.ymDevLog,a={},u={},l={},f={},d={},v={},m=void 0,y={},B={},h={},p={},C={},g={},D={},b={},I={},w={},A=0,S=[],x=[],E={},L=0,k=["YUNM"],F=-1e3,N={},G={},O={};
function M(e,n){1===N[e]&&o.ymNetAsyncAckInfoParse({sn:e,msg:n,success:function(n){return G[e](n)},fail:function(n){return G[e](n)}})}
function _(e){return null==e?"":e.toUpperCase()}
function W(){a={},u={},l={},f={},d={},v={},y={},B={},h={},p={},C={},g={},D={},b={},I={},w={},A=0,S=[],x=[],E={}}
function R(e,n,t){return _(n)===V(c.CFG_BLE_HEAD[e],c.CFG_MAC[e])||_(t)===V(c.CFG_BLE_HEAD[e],c.CFG_MAC[e])}
function P(e){return v[e]}
function K(e){y[e]=0,B[e]=0,h[e]=0,p[e]=0,C[e]=0,g[e]=0,D[e]=[],b[e]=0,E[e]=0}
function U(e,n){var t=h[e];
r("BLE_CRC16",h[e],p[e]);
for(var c=0;
c<n.length;
c++){t^=255&n[c];
for(var s=0;
s<8;
s++)(1&t)>0?(t>>=1,t^=p[e]):t>>=1}return t}
function V(e,n){if(!n)return null;
var t=n.split(":");
return _(e+t[5]+t[4]+t[3]+t[2]+t[1]+t[0])}
function T(e){r("ymAesPadingTxBuf 1",e);
var n=[];
n[0]=e.length>>8&255,n[1]=255&e.length,n.push.apply(n,t(e));
var c=e.length+2;
c%16&&(c=16*(Math.floor(c/16)+1));
for(var s=e.length+2;
s<c;
s++)n[s]=0;
return r("ymAesPadingTxBuf 2",n),n}
function Y(e,n){r("ymAesEcbDecrypt 0",n);
var t=function(e,n){var t=[],s=[];
if(s[0]=e.key>>24&255,s[1]=e.key>>16&255,s[2]=e.key>>8&255,s[3]=255&e.key,!c.CFG_MAC[e.sn])return 0;
var i=c.CFG_MAC[e.sn].split(":"),o=0;
for(o=0;
o<6;
o++)t[o]=parseInt(i[o],16);
i=6;
var a=[],u=0,l=0;
r("ymAesGetEcbRxKey data.length",n.length);
for(var f=0;
f<n.length;
f++)i<16?u?(u=0,t[i++]=n[f]):(u=1,a[l++]=n[f]):a[l++]=n[f];
r("ymAesGetEcbRxKey 1",t,n);
var d=0;
for(o=0;
o<16;
o++)d>=4&&(d=0),t[o]=t[o]^s[d++];
return r("ymAesGetEcbRxKey",t,a),{key:t,dataNew:a}}(e,n),s=t.key,o=t.dataNew,a=new i.ModeOfOperation.ecb(s);
r("ymAesEcbDecrypt 1",o);
var u=a.decrypt(o);
r("ymAesEcbDecrypt 2",Array.from(u));
var l=u[0];
return l<<=8,l|=u[1],Array.from(u.slice(2,l+2))}
function q(e){r("YmOnBLECharacteristicValueChange",e,e.characteristicId);
var n=P(e.deviceId);
B[n]?function(e,n){r("ymBleLongBufRxCheck",e,b[e],n);
for(var c=0;
c<n.length;
c++)n[c]^=b[e];
if(!(0==C[e]&&n.length<4))if(0!=C[e]||n[0]==I[e]&&n[1]==w[e])if(0==C[e]&&0==g[e]&&(g[e]=n[2],g[e]=g[e]<<8,g[e]|=n[3],r("bufLength 2",g[e])),null!=g[e]){r("bufLength 2.1",g[e],n.length);
for(var i=0;
i<n.length;
i++)D[e].push(n[i]),C[e]++;
if(r("bufLength 2.2",g[e],n.length),C[e]<g[e]+6)r("bufLength 3",C[e],g[e]);
else{r("bufLength 2.3",g[e],n.length);
var o=U(e,D[e].slice(4,4+g[e])),a=D[e][4+g[e]];
a<<=8,a&=65535,a|=D[e][5+g[e]],r("bufLength 2.4",a&=65535,o),a==o&&(r(g[e],D[e]),1==N[e]?(M(e,t(D[e].slice(4,4+g[e]))),D[e]=[],g[e]=0,C[e]=0):s.ymEventEmit({event:e+"/devrecvbuf",data:D[e].slice(4,4+g[e])}))}}else r("bufLength 1.1",e);
else r("bufLength 1",I[e],w[e],n[0],n[1])}(n,Array.from(new Uint8Array(e.value))):1==N[n]?M(n,t(Array.from(new Uint8Array(e.value)))):s.ymEventEmit({event:n+"/devrecvbuf",data:Array.from(new Uint8Array(e.value))})}
function H(e,n,t){var c="",s="";
return n&&16==n.length?0==(s=_(n)).indexOf(e)&&(c=s.slice(14,16)+":"+s.slice(12,14)+":"+s.slice(10,12)+":",c+=s.slice(8,10)+":"+s.slice(6,8)+":"+s.slice(4,6)):t&&16==t.length&&0==(s=_(t)).indexOf(e)&&(c=s.slice(14,16)+":"+s.slice(12,14)+":"+s.slice(10,12)+":",c+=s.slice(8,10)+":"+s.slice(6,8)+":"+s.slice(4,6)),17!==c.length?"":c}
function j(e){r("ymBleStartScan",e),wx.getBluetoothAdapterState({success:function(n){r("ymBleStartScan 1",n),n.available?n.discovering||(r("ymBleStartScan 2"),x=[],m=e,wx.startBluetoothDevicesDiscovery({allowDuplicatesKey:!0,interval:0})):wx.closeBluetoothAdapter({complete:function(n){setTimeout((function(){wx.openBluetoothAdapter({success:function(n){r("ymBleStartScan 3"),x=[],m=e,wx.startBluetoothDevicesDiscovery({allowDuplicatesKey:!0,interval:0})}})}),200)}})},fail:function(n){r("ymBleStartScan 4"),wx.closeBluetoothAdapter({complete:function(n){setTimeout((function(){wx.openBluetoothAdapter({success:function(n){r("ymBleStartScan 5"),x=[],m=e,wx.startBluetoothDevicesDiscovery({allowDuplicatesKey:!0,interval:0})}})}),200)}})}})}
function z(e,n){return null==l[e]&&(l[e]="49535343-fe7d-4ae5-8fa9-9fafd205e455"),null==f[e]&&(f[e]="49535343-8841-43f4-a8d4-ecbe34729bb3"),new Promise((function(t,c){!function(e){var n={platform:"ios"};
try{n=wx.getDeviceInfo?wx.getDeviceInfo():wx.getSystemInfoSync()}catch(e){}r("ymWriteBLECharacteristicValue",n.platform,e),"ohos"===n.platform?wx.writeBLECharacteristicValue({deviceId:e.deviceId,serviceId:e.serviceId,characteristicId:e.characteristicId,writeType:"writeNoResponse",value:e.value,success:function(n){e.success(n)},fail:function(n){wx.writeBLECharacteristicValue({deviceId:e.deviceId,serviceId:e.serviceId,characteristicId:e.characteristicId,value:e.value,success:function(n){e.success(n)},fail:function(n){e.fail(n)}})}}):wx.writeBLECharacteristicValue({deviceId:e.deviceId,serviceId:e.serviceId,characteristicId:e.characteristicId,value:e.value,success:function(n){e.success(n)},fail:function(n){wx.writeBLECharacteristicValue({deviceId:e.deviceId,serviceId:e.serviceId,characteristicId:e.characteristicId,writeType:"writeNoResponse",value:e.value,success:function(n){e.success(n)},fail:function(n){e.fail(n)}})}})}({deviceId:u[e],serviceId:l[e],characteristicId:f[e],value:new Int8Array(n).buffer,success:t,fail:c})}))}
function J(e){return new Promise((function(n){return setTimeout(n,e)}))}
function Q(e){return X.apply(this,arguments)}
function X(){return(X=n(e().mark((function n(t){return e().wrap((function(e){for(;
;
)switch(e.prev=e.next){case 0:return A=0,r("ymBleWriteBuf",u[t.sn],l[t.sn],f[t.sn],t),K(t.sn),e.next=5,J(200);
case 5:return e.next=7,z(t.sn,t.buf).then((function(e){1===N[t.sn]?t.success("async send ok"):s.ymEventOn({event:"".concat(t.sn,"/devrecvbuf"),timeout:t.timeout,success:function(e){wx.stopBluetoothDevicesDiscovery({}),r("ymBleWriteBuf 1 devciceId=",e),t.success(e.data)},fail:function(e){a[t.sn]=0,"请求响应超时"===e.msg&&(e.msg="设备响应超时"),t.fail(e)}})})).catch((function(e){r("ymBleWriteBuf 2 fail",t.buf,e),a[t.sn]=0,t.fail(e)}));
case 7:case"end":return e.stop()}}),n)})))).apply(this,arguments)}
function Z(e){r("ymBleConnectDev",e),wx.closeBLEConnection({deviceId:e.deviceId,complete:function(n){r("ymBleConnectDev 1",n),setTimeout((function(){wx.createBLEConnection({deviceId:e.deviceId,timeout:1e4,success:function(n){r("ymBleConnectDev 2",n),a[e.sn]=1,wx.stopBluetoothDevicesDiscovery({complete:function(n){wx.getBLEDeviceServices({deviceId:e.deviceId,success:function(n){var t=0;
for(t=0;
t<n.services.length&&-1===n.services[t].uuid.search("49535343");
t++);
r("ymBleConnectDev 3",t,e.deviceId,n,n.services[t].uuid);
var c=n.services[t].uuid;
l[e.sn]=c,wx.getBLEDeviceCharacteristics({deviceId:e.deviceId,serviceId:c,success:function(n){var t,s;
r("ymBleConnectDev 3.1",n),t=n.characteristics[0].uuid,s=n.characteristics[1].uuid,r("ymBleConnectDev 4",e.deviceId,c,t,s),u[e.sn]=e.deviceId,v[e.deviceId]=e.sn,f[e.sn]=s,wx.notifyBLECharacteristicValueChange({state:!0,deviceId:e.deviceId,serviceId:c,characteristicId:t,success:function(n){r("ymBleConnectDev 5",n),e.success(n)},fail:function(n){r("ymBleConnectDev 6",n),e.fail(n)}})}})},fail:function(n){r("ymBleConnectDev 7",n),e.fail(n)}})}})},fail:function(n){r("ymBleConnectDev 8",n),ee(e)}})}),200)}})}
function $(e){s.ymEventOn({event:"".concat(e.sn,"/scandev"),timeout:e.timeout,success:function(n){r("ymBleWaitScanResult 2",n),e.deviceId=n.data,wx.getConnectedBluetoothDevices({services:["49535343-fe7d-4ae5-8fa9-9fafd205e455"],success:function(n){r("ymBleWaitScanResult 3",n);
for(var t=0,c=0;
c<n.devices.length;
c++)if(n.devices[c].deviceId===e.deviceId){t=1;
break}t?(r("ymBleWaitScanResult 4",n),e.success(n)):(r("ymBleWaitScanResult 5",n),Z(e))},fail:function(n){r("ymBleWaitScanResult 6",n),Z(e)}})},fail:function(n){r("ymBleWaitScanResult 7",n),wx.stopBluetoothDevicesDiscovery({}),a[e.sn]=0,e.fail(n)}})}
function ee(e){a[e.sn]=0,r("ymBleScanDevNow ",e),wx.getBluetoothAdapterState({success:function(n){n.discovering?(r("ymBleScanDevNow 1"),$(e)):(r("ymBleScanDevNow 2"),x=[],m=e.sn,wx.startBluetoothDevicesDiscovery({allowDuplicatesKey:!0,interval:0,success:function(n){r("ymBleScanDevNow 3",n),$(e)},fail:function(n){r("ymBleScanDevNow 4",n),e.fail(n)}}))},fail:function(n){r("ymBleScanDevNow 5",n),wx.closeBluetoothAdapter({complete:function(n){setTimeout((function(){wx.openBluetoothAdapter({success:function(n){r("ymBleScanDevNow 5.1"),x=[],m=e.sn,wx.startBluetoothDevicesDiscovery({allowDuplicatesKey:!0,interval:0,success:function(n){r("ymBleScanDevNow 5.2",n),$(e)},fail:function(n){r("ymBleScanDevNow 5.3",n),e.fail(n)}})},fail:function(n){r("ymBleScanDevNow 5.4",n),e.fail(n)}})}),200)}})}})}
function ne(e){return r("ymBleCreateConnectAsync V0",e),new Promise((function(n,t){wx.createBLEConnection({deviceId:e.deviceId,timeout:2e3,success:n,fail:t})}))}
function te(){return(te=n(e().mark((function n(t){var c;
return e().wrap((function(e){for(;
;
)switch(e.prev=e.next){case 0:return r("ymBleConnectAndroidDevNoClose V3",t),L++,c=setTimeout((function(e){r("ymBleConnectAndroidDevNoClose timeout",L,e),L?(L=0,r("ymBleConnectAndroidDevNoClose timeout 1"),wx.closeBluetoothAdapter({complete:function(n){wx.openBluetoothAdapter({complete:function(n){r("ymBleConnectAndroidDevNoClose timeout 2"),j(e.sn),e.fail(n)}})}})):(r("ymBleConnectAndroidDevNoClose timeout 3"),e.fail("connect timeout"))}),3e3,t),e.next=5,ne(t).then((function(e){clearTimeout(c),L=0,r("ymBleConnectAndroidDevNoClose 2",e),a[t.sn]=1,wx.notifyBLECharacteristicValueChange({state:!0,deviceId:t.deviceId,serviceId:"49535343-fe7d-4ae5-8fa9-9fafd205e455",characteristicId:"49535343-1e4d-4bd9-ba61-23c647249616",success:function(e){r("ymBleConnectAndroidDevNoClose 5",e),t.success(e)},fail:function(e){r("ymBleConnectAndroidDevNoClose 6",e),wx.closeBLEConnection({deviceId:t.deviceId,complete:function(e){j(t.sn),t.fail(e)}})}})})).catch((function(e){r("ymBleConnectAndroidDevNoClose 7",e)}));
case 5:case"end":return e.stop()}}),n)})))).apply(this,arguments)}
function ce(e){r("ymBleConnectAndroidDevNow",e),wx.stopBluetoothDevicesDiscovery({complete:function(n){wx.closeBLEConnection({deviceId:e.deviceId,complete:function(n){r("ymBleConnectAndroidDevNow 3",n),setTimeout((function(){!function(e){te.apply(this,arguments)}(e)}),200)}})}})}
function se(e){a[e.sn]=0;
var n={platform:"ios"};
try{n=wx.getDeviceInfo?wx.getDeviceInfo():wx.getSystemInfoSync(),r("ymBleScanDev00",n)}catch(e){r("ymBleScanDev 0 error",e),n=wx.getSystemInfoSync()}r("ymBleScanDev",n.platform,c.CFG_MAC[e.sn]),"android"===n.platform||"ohos"===n.platform?(u[e.sn]=c.CFG_MAC[e.sn],v[c.CFG_MAC[e.sn]]=e.sn,l[e.sn]="49535343-fe7d-4ae5-8fa9-9fafd205e455",f[e.sn]="49535343-8841-43f4-a8d4-ecbe34729bb3",function(e){r("ymBleConnectAndroidDev",e),wx.getConnectedBluetoothDevices({services:["49535343-fe7d-4ae5-8fa9-9fafd205e455"],success:function(n){r("ymBleConnectAndroidDev 1",n);
for(var t=0,c=0;
c<n.devices.length;
c++)if(R(e.sn,n.devices[c].name,n.devices[c].localName)||e.deviceId===n.devices[c].deviceId){t=1,e.deviceId=n.devices[c].deviceId,u[e.sn]=n.devices[c].deviceId;
break}t?(r("ymBleConnectAndroidDev 2",n),wx.notifyBLECharacteristicValueChange({state:!0,deviceId:e.deviceId,serviceId:"49535343-fe7d-4ae5-8fa9-9fafd205e455",characteristicId:"49535343-1e4d-4bd9-ba61-23c647249616",success:function(n){r("ymBleConnectAndroidDev 3",n),e.success(n)},fail:function(n){r("ymBleConnectAndroidDev 3.1",n),ce(e)}})):(r("ymBleConnectAndroidDev 4",n),ce(e))},fail:function(n){r("ymBleConnectAndroidDev 5",n),ce(e)}})}({deviceId:c.CFG_MAC[e.sn],sn:e.sn,success:function(n){r("ymBleScanDev 1",n),e.success(n)},fail:function(n){r("ymBleScanDev 2",n),ee(e)}})):(r("ymBleScanDev 3"),ee(e))}
function ie(e){r("ymBleCheckConnectStatus"),wx.getBluetoothDevices({success:function(n){if(r("ymBleCheckConnectStatus 1",n),0===n.devices.length)r("ymBleCheckConnectStatus 2"),se(e);
else{r("ymBleCheckConnectStatus 3.1",c.CFG_MAC[e.sn],e);
var t=0,s=0;
for(s=0;
s<n.devices.length;
s++)if(R(e.sn,n.devices[s].name,n.devices[s].localName)){t=1;
break}t?(r("ymBleCheckConnectStatus 3",n.devices[s]),u[e.sn]=n.devices[s].deviceId,v[n.devices[s].deviceId]=e.sn,a[e.sn]?e.success({error:0,msg:"连接正常"}):(r("ymBleCheckConnectStatus 4"),e.deviceId=n.devices[s].deviceId,u[e.sn]=n.devices[s].deviceId,v[n.devices[s].deviceId]=e.sn,Z(e))):(r("ymBleCheckConnectStatus 4.1"),se(e))}},fail:function(n){r("ymBleCheckConnectStatus 5"),se(e)}})}
function oe(e){r("ymBleConnect",e),A=0,wx.getBluetoothAdapterState({success:function(n){r("ymBleConnect 1",n),ie({sn:e.sn,timeout:e.timeout,success:function(n){r("ymBleConnect 2",n),he({sn:e.sn,success:function(n){r("ymBleConnect 2.1",n),e.success(n)},fail:function(n){r("ymBleConnect 5.2",n),e.fail(n)}})},fail:function(n){r("ymBleConnect 3",n),e.fail(n)}})},fail:function(n){wx.openBluetoothAdapter({success:function(n){r("ymBleConnect 4",n),ie({sn:e.sn,timeout:e.timeout,success:function(n){r("ymBleConnect 5",n),he({sn:e.sn,success:function(n){r("ymBleConnect 5.1",n),e.success(n)},fail:function(n){r("ymBleConnect 5.2",n),e.fail(n)}})},fail:function(n){r("ymBleConnect 6",n),e.fail(n)}})},fail:function(n){r("ymBleConnect 7",n),e.fail(n)}})}})}
function re(e){return ae.apply(this,arguments)}
function ae(){return(ae=n(e().mark((function n(t){var c,i;
return e().wrap((function(e){for(;
;
)switch(e.prev=e.next){case 0:if(void 0===y[t.sn]&&(y[t.sn]=0),r("ymBleWriteBuf4UPgrade 1",y[t.sn],u[t.sn],l[t.sn],f[t.sn],t.buf),c=[],i=0,!(E[t.sn]>10)){e.next=9;
break}return a[t.sn]=0,E[t.sn]=0,t.fail({msg:"多次发包失败"}),e.abrupt("return");
case 9:if(!(y[t.sn]>=t.buf.length)){e.next=13;
break}return s.ymEventOn({event:"".concat(t.sn,"/devrecvbuf"),timeout:t.timeout,success:function(e){wx.stopBluetoothDevicesDiscovery({}),r("ymBleWriteBuf4UPgrade1 1 devciceId=",e),t.success(e.data)},fail:function(e){a[t.sn]=0,"请求响应超时"===e.msg&&(e.msg="设备响应超时"),t.fail(e)}}),y[t.sn]=0,e.abrupt("return");
case 13:return t.buf.length>y[t.sn]+20?(c=t.buf.slice(y[t.sn],y[t.sn]+20),i=20):(c=t.buf.slice(y[t.sn],t.buf.length),i=t.buf.length-y[t.sn]),e.next=16,z(t.sn,c).then((function(e){E[t.sn]=0,y[t.sn]+=i,r("ymBleWriteBuf4UPgrade1 success"),ue(t)})).catch((function(e){r("ymBleWriteBuf4UPgrade1 fail"),E[t.sn]++,ue(t)}));
case 16:case"end":return e.stop()}}),n)})))).apply(this,arguments)}
function ue(e){return le.apply(this,arguments)}
function le(){return(le=n(e().mark((function n(t){var c,i;
return e().wrap((function(e){for(;
;
)switch(e.prev=e.next){case 0:if(r("ymBleWriteBuf4UPgrade 2",y[t.sn],u[t.sn],l[t.sn],f[t.sn],t.buf),c=[],i=0,!(E[t.sn]>10)){e.next=8;
break}return a[t.sn]=0,E[t.sn]=0,t.fail({msg:"多次发包失败"}),e.abrupt("return");
case 8:if(!(y[t.sn]>=t.buf.length)){e.next=12;
break}return s.ymEventOn({event:"".concat(t.sn,"/devrecvbuf"),timeout:t.timeout,success:function(e){wx.stopBluetoothDevicesDiscovery({}),r("ymBleWriteBuf4UPgrade2 1 devciceId=",e),t.success(e.data)},fail:function(e){a[t.sn]=0,"请求响应超时"===e.msg&&(e.msg="设备响应超时"),t.fail(e)}}),y[t.sn]=0,e.abrupt("return");
case 12:return t.buf.length>y[t.sn]+20?(c=t.buf.slice(y[t.sn],y[t.sn]+20),i=20):(c=t.buf.slice(y[t.sn],t.buf.length),i=t.buf.length-y[t.sn]),e.next=15,z(t.sn,c).then((function(e){E[t.sn]=0,y[t.sn]+=i,r("ymBleWriteBuf4UPgrade2 success"),re(t)})).catch((function(e){E[t.sn]++,r("ymBleWriteBuf4UPgrade2 fail"),re(t)}));
case 15:case"end":return e.stop()}}),n)})))).apply(this,arguments)}
function fe(e,n,t){var s=[],i=0;
!function(e){if(!c.CFG_MAC[e])return b[e]=0,0;
var n=c.CFG_MAC[e].split(":");
b[e]=parseInt(n[5],16)+parseInt(n[4],16)+parseInt(n[3],16)+parseInt(n[2],16)+parseInt(n[1],16)+parseInt(n[0],16),b[e]&=255,h[e]=parseInt(n[5],16)+parseInt(n[4],16)+10,h[e]&=65535,p[e]=parseInt(n[5],16)+11,p[e]=p[e]<<8,p[e]|=parseInt(n[4],16),p[e]&=65535,r("ymBleGetLongBufkey",c.CFG_MAC[e],b[e],h[e],p[e]),b[e]}(e),B[e]=1,1===n?(s[i++]=236,s[i++]=237,I[e]=236,w[e]=237):2===n||3===n?(s[i++]=206,s[i++]=222,I[e]=206,w[e]=222):(s[i++]=147,s[i++]=146,I[e]=147,w[e]=146),i+=2;
for(var o=0;
o<t.length;
o++)s[i+o]=t[o];
i+=t.length;
var a=U(e,t);
s[i++]=a>>8&255,s[i++]=255&a,s[2]=i-6>>8&255,s[3]=i-6&255;
for(var u=0;
u<s.length;
u++)s[u]^=b[e];
return r("ymBleCreateLongBuf",a,s),s}
function de(e,n,t,c){var s=[],i=0;
r("ymBleCreateLongBuf4Open 0",e,n,t),s[i++]=240,s[i++]=15,I[e]=240,w[e]=15,s[i++]=c.length>>8&255,s[i++]=255&c.length;
for(var o=0;
o<c.length;
o++)s[i+o]=c[o];
i+=c.length,h[e]=n,p[e]=t,b[e]=0;
var a=U(e,c);
return s[i++]=a>>8&255,s[i++]=255&a,r("ymBleCreateLongBuf4Open",a,s),s}
function ve(e){return me.apply(this,arguments)}
function me(){return(me=n(e().mark((function n(t){var c,i,o,d;
return e().wrap((function(n){for(;
;
)switch(n.prev=n.next){case 0:if(A=0,r("ymBleWriteLongBufAsync",u[t.sn],l[t.sn],f[t.sn],t.buf),c=t.buf,i=c,B[t.sn]=1,C[t.sn]=0,g[t.sn]=0,D[t.sn]=[],!(c.length>20)){n.next=18;
break}o=e().mark((function n(o){return e().wrap((function(e){for(;
;
)switch(e.prev=e.next){case 0:if(!(o+20>=c.length)){e.next=9;
break}return i=c.slice(o,c.length),e.next=4,z(t.sn,i).then((function(e){r("ymBleWriteLongBufAsync success 1",t),1==N[t.sn]?t.success("async send ok"):s.ymEventOn({event:"".concat(t.sn,"/devrecvbuf"),timeout:t.timeout,success:function(e){wx.stopBluetoothDevicesDiscovery({}),r("ymBleWriteLongBufAsync 1 devciceId=",e),B[t.sn]=0,t.success(e.data)},fail:function(e){a[t.sn]=0,B[t.sn]=0,"请求响应超时"===e.msg&&(e.msg="设备响应超时"),t.fail(e)}})})).catch((function(e){r("ymBleWriteLongBufAsync fail 1",t),a[t.sn]=0,B[t.sn]=0,t.fail(e)}));
case 4:return r("ymBleWriteLongBufAsync sync",o),e.next=7,J(100);
case 7:e.next=15;
break;
case 9:return i=c.slice(o,o+20),r("ymBleWriteLongBuf 1.4",i.length,i),e.next=13,z(t.sn,i).then((function(e){r("ymBleWriteLongBuf success 2",o)})).catch((function(e){return B[t.sn]=0,a[t.sn]=0,r("ymBleWriteLongBuf fail 2",o),t.fail(e)}));
case 13:return e.next=15,J(100);
case 15:case"end":return e.stop()}}),n)})),d=0;
case 11:if(!(d<c.length)){n.next=16;
break}return n.delegateYield(o(d),"t0",13);
case 13:d+=20,n.next=11;
break;
case 16:n.next=21;
break;
case 18:return i=c,n.next=21,z(t.sn,i).then((function(e){r("ymBleWriteLongBuf success 3",e,t.sn,N[t.sn]),1==N[t.sn]?t.success("async send ok"):s.ymEventOn({event:"".concat(t.sn,"/devrecvbuf"),timeout:t.timeout,success:function(e){wx.stopBluetoothDevicesDiscovery({}),r("ymBleWriteLongBuf 3 ymEventOn success",e),B[t.sn]=0,t.success(e.data)},fail:function(e){r("ymBleWriteLongBuf 3 ymEventOn fail",e),a[t.sn]=0,B[t.sn]=0,"请求响应超时"===e.msg&&(e.msg="设备响应超时"),t.fail(e)}})})).catch((function(e){r("ymBleWriteLongBuf fail 3",e,t),B[t.sn]=0,a[t.sn]=0,t.fail(e)}));
case 21:case"end":return n.stop()}}),n)})))).apply(this,arguments)}
function ye(e,n){ve({sn:n.sn,timeout:n.timeout,buf:fe(n.sn,e,n.buf),success:function(t){r("ymBleWriteLongBuf 2",n.sn,N[n.sn],t),1==N[n.sn]?n.success(t):2==e?n.success(Y(n,t)):n.success(t)},fail:function(e){n.fail(e)}})}
function Be(e,n){var t=function(e){var n=[],t=[];
t[0]=e.key>>24&255,t[1]=e.key>>16&255,t[2]=e.key>>8&255,t[3]=255&e.key;
var s=[];
if(!c.CFG_MAC[e.sn])return r("ymAesGetEcbTxKey 0",c.CFG_MAC[e.sn]),0;
var i=c.CFG_MAC[e.sn].split(":"),o=0;
for(o=0;
o<6;
o++)n[o]=parseInt(i[o],16);
var a=0;
for(o=6;
o<16;
o++)n[o]=Math.floor(255*Math.random()),s[a++]=n[o];
var u=0;
for(o=0;
o<16;
o++)u>=4&&(u=0),n[o]=n[o]^t[u++];
return r("ymAesGetEcbTxKey",n,t,s),{key:n,randKey:s}}(n),s=t.key,o=t.randKey;
r("ymBleWriteLongBufV2",s,o),n.buf=function(e,n,t){r("ymAesEcbEncrypt 1",e,n);
var c=new i.ModeOfOperation.ecb(e).encrypt(T(t));
r("ymAesEcbEncrypt 2",c);
for(var s=[],o=0,a=0,u=0,l=0;
l<c.length+n.length;
l++)a<n.length?o?(o=0,s[l]=n[a++]):(o=1,s[l]=c[u++]):s[l]=c[u++];
return r("ymAesEcbEncrypt 3",s),s}(s,o,n.buf),r("ymAesEcbEncrypt",n.buf),ye(e,n)}
function he(e){r("bleCheckFalseDev 0",c.CFG_MAC[e.sn]);
var n=function(e,n){r("ymBleCalcDevCode",e,n);
var s={platform:"ios",brand:"yunmu"};
try{s=wx.getDeviceInfo?wx.getDeviceInfo():wx.getSystemInfoSync()}catch(e){}r("ymBleCalcDevCode",s);
var i=[];
i[0]=n>>8&255,i[1]=255&n,i[2]=s.platform.length,i.push.apply(i,t(Array.from(s.platform).map((function(e){return e.charCodeAt()})))),i[3+s.platform.length]=s.brand.length,i.push.apply(i,t(Array.from(s.brand).map((function(e){return e.charCodeAt()})))),r("ymBleCalcDevCode 1",i);
var o=pe(c.CFG_MAC[e],i);
return r("ymBleCalcDevCode 2",o),o}(e.sn,0);
e.success({devCode:n,macList:x})}
function pe(e,n){r("ymApiAesEcbEncrypt 1",e);
var t=[],c=[],s=e.split(":"),o=0;
for(o=0;
o<6;
o++)t[o]=parseInt(s[o],16);
var a=0;
for(o=6;
o<16;
o++)t[o]=Math.floor(255*Math.random()),c[a++]=t[o];
var u=new i.ModeOfOperation.ecb(t).encrypt(T(n));
r("ymApiAesEcbEncrypt 2",u);
for(var l=[],f=0,d=0,v=0,m=0;
m<u.length+c.length;
m++)d<c.length?f?(f=0,l[m]=c[d++]):(f=1,l[m]=u[v++]):l[m]=u[v++];
return r("ymApiAesEcbEncrypt 3",l),l}wx.onBLECharacteristicValueChange((function(e){q(e)})),wx.onBLEConnectionStateChange((function(e){r("onBLEConnectionStateChange ".concat(e.deviceId," ").concat(e.connected)),u[P(e.deviceId)]===e.deviceId&&(e.connected?a[P(e.deviceId)]=1:a[P(e.deviceId)]=0)})),wx.onBluetoothAdapterStateChange((function(e){r("onBluetoothAdapterStateChange 1",e),e.available||(r("onBluetoothAdapterStateChange 2"),W())})),module.exports={ymBleConnect:oe,ymBleOnlySendBuf:function(e){A=0,r("ymBleOnlySendBuf",e),B[e.sn]=0,Q(e)},ymBleOnlySendLongBuf:function(e){A=0,r("ymBleOnlySendLongBuf",e),ye(1,e)},ymBleOnlySendLongBufV2:function(e){A=0,r("ymBleOnlySendLongBufV2",e),Be(2,e)},ymBleOnlySendLongBufV3:function(e){A=0,r("ymBleOnlySendLongBufV3",e),ye(3,e)},ymBleOnlySendNoKeyBuf:function(e){A=0,r("ymBleOnlySendNoKeyBuf",e),ye(0,e)},ymBleOnlySendLongBuf4Open:function(e){A=0,r("ymBleOnlySendLongBuf4Open",e),function(e){r("ymBleWriteLongBuf4Open",e),ve({sn:e.sn,timeout:e.timeout,buf:de(e.sn,e.key1,e.key2,e.buf),success:function(n){e.success(n)},fail:function(n){e.fail(n)}})}(e)},ymBleSendBufAutoConnect:function(e){A=0;
var n=e;
n.sn=e.sn||function(){throw Error("缺少sn必填参数")}(),n.buf=e.buf||function(){throw Error("缺少buf必填参数")}(),n.success=e.success||function(e){},n.fail=e.fail||function(e){},oe({sn:n.sn,timeout:n.timout||30,success:function(n){Q(e)},fail:function(e){n.fail(e)}})},ymBleDisconnect:function(e){r("ymBleDisconnect",e),null==e.sn?(r("ymBleDisconnect 1"),W(),wx.closeBluetoothAdapter({success:function(n){r("ymBleDisconnect 1.1",n),e.success({errno:0,msg:"成功"})},fail:function(n){r("ymBleDisconnect 1.2",n),e.fail({errno:-1,msg:"失败"})}})):(A=0,r("ymBleDisconnect 2"),a[e.sn]=0,wx.closeBLEConnection({deviceId:u[e.sn],success:function(n){r("ymBleDisconnect 2.1",n),e.success({errno:0,msg:"成功"})},fail:function(n){r("ymBleDisconnect 2.2",n),e.fail({errno:-1,msg:"失败"})}}))},blePreConnect:function(e){A=0,r("blePreConnect",d[e.sn],e.sn),d[e.sn]!==e.sn?(d[e.sn]=e.sn,a[e.sn]=0,wx.closeBluetoothAdapter({complete:function(n){setTimeout((function(){wx.openBluetoothAdapter({success:function(n){r("blePreConnect 1"),x=[],m=e.sn,wx.startBluetoothDevicesDiscovery({allowDuplicatesKey:!0,interval:0}),e.success({errno:0,msg:"连接成功"})}})}),200)}})):1===a[e.sn]?(r("blePreConnect 2"),e.success({errno:0,msg:"连接成功"})):(r("blePreConnect 3"),j(e.sn),e.success({errno:0,msg:"连接成功"}))},ymBleSendBuf4Upgrade:function(e){A=0;
var n,t=e;
t.sn=e.sn||function(){throw Error("缺少sn必填参数")}(),t.buf=e.buf||function(){throw Error("缺少buf必填参数")}(),t.success=e.success||function(e){},t.fail=e.fail||function(e){},B[n]=0,C[n]=0,g[n]=0,D[n]=[],b[n]=0,E[n]=0,oe({sn:t.sn,timeout:t.timeout,success:function(n){re(e)},fail:function(e){t.fail(e)}})},bleSca