var rt=globalThis,nt=rt.ShadowRoot&&(rt.ShadyCSS===void 0||rt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,gt=Symbol(),Tt=new WeakMap,G=class{constructor(i,t,e){if(this._$cssResult$=!0,e!==gt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(nt&&i===void 0){let e=t!==void 0&&t.length===1;e&&(i=Tt.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),e&&Tt.set(t,i))}return i}toString(){return this.cssText}},Ot=a=>new G(typeof a=="string"?a:a+"",void 0,gt),F=(a,...i)=>{let t=a.length===1?a[0]:i.reduce((e,s,n)=>e+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+a[n+1],a[0]);return new G(t,a,gt)},Lt=(a,i)=>{if(nt)a.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let e=document.createElement("style"),s=rt.litNonce;s!==void 0&&e.setAttribute("nonce",s),e.textContent=t.cssText,a.appendChild(e)}},ft=nt?a=>a:a=>a instanceof CSSStyleSheet?(i=>{let t="";for(let e of i.cssRules)t+=e.cssText;return Ot(t)})(a):a;var{is:te,defineProperty:ee,getOwnPropertyDescriptor:ie,getOwnPropertyNames:se,getOwnPropertySymbols:re,getPrototypeOf:ne}=Object,ot=globalThis,Dt=ot.trustedTypes,oe=Dt?Dt.emptyScript:"",ae=ot.reactiveElementPolyfillSupport,Z=(a,i)=>a,bt={toAttribute(a,i){switch(i){case Boolean:a=a?oe:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,i){let t=a;switch(i){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Ut=(a,i)=>!te(a,i),Ht={attribute:!0,type:String,converter:bt,reflect:!1,useDefault:!1,hasChanged:Ut};Symbol.metadata??=Symbol("metadata"),ot.litPropertyMetadata??=new WeakMap;var T=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=Ht){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let e=Symbol(),s=this.getPropertyDescriptor(i,e,t);s!==void 0&&ee(this.prototype,i,s)}}static getPropertyDescriptor(i,t,e){let{get:s,set:n}=ie(this.prototype,i)??{get(){return this[t]},set(o){this[t]=o}};return{get:s,set(o){let r=s?.call(this);n?.call(this,o),this.requestUpdate(i,r,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Ht}static _$Ei(){if(this.hasOwnProperty(Z("elementProperties")))return;let i=ne(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(Z("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Z("properties"))){let t=this.properties,e=[...se(t),...re(t)];for(let s of e)this.createProperty(s,t[s])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[e,s]of t)this.elementProperties.set(e,s)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let s=this._$Eu(t,e);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let e=new Set(i.flat(1/0).reverse());for(let s of e)t.unshift(ft(s))}else i!==void 0&&t.push(ft(i));return t}static _$Eu(i,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(i.set(e,this[e]),delete this[e]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Lt(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,e){this._$AK(i,e)}_$ET(i,t){let e=this.constructor.elementProperties.get(i),s=this.constructor._$Eu(i,e);if(s!==void 0&&e.reflect===!0){let n=(e.converter?.toAttribute!==void 0?e.converter:bt).toAttribute(t,e.type);this._$Em=i,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(i,t){let e=this.constructor,s=e._$Eh.get(i);if(s!==void 0&&this._$Em!==s){let n=e.getPropertyOptions(s),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:bt;this._$Em=s;let r=o.fromAttribute(t,n.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(i,t,e,s=!1,n){if(i!==void 0){let o=this.constructor;if(s===!1&&(n=this[i]),e??=o.getPropertyOptions(i),!((e.hasChanged??Ut)(n,t)||e.useDefault&&e.reflect&&n===this._$Ej?.get(i)&&!this.hasAttribute(o._$Eu(i,e))))return;this.C(i,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:e,reflect:s,wrapped:n},o){e&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,o??t??this[i]),n!==!0||o!==void 0)||(this._$AL.has(i)||(this.hasUpdated||e||(t=void 0),this._$AL.set(i,t)),s===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[s,n]of e){let{wrapped:o}=n,r=this[s];o!==!0||this._$AL.has(s)||r===void 0||this.C(s,void 0,n,r)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw i=!1,this._$EM(),e}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};T.elementStyles=[],T.shadowRootOptions={mode:"open"},T[Z("elementProperties")]=new Map,T[Z("finalized")]=new Map,ae?.({ReactiveElement:T}),(ot.reactiveElementVersions??=[]).push("2.1.2");var kt=globalThis,It=a=>a,at=kt.trustedTypes,Nt=at?at.createPolicy("lit-html",{createHTML:a=>a}):void 0,qt="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,Xt="?"+L,le=`<${Xt}>`,U=document,Q=()=>U.createComment(""),J=a=>a===null||typeof a!="object"&&typeof a!="function",St=Array.isArray,ce=a=>St(a)||typeof a?.[Symbol.iterator]=="function",_t=`[ 	
\f\r]`,K=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Bt=/-->/g,Vt=/>/g,D=RegExp(`>|${_t}(?:([^\\s"'>=/]+)(${_t}*=${_t}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),jt=/'/g,Yt=/"/g,Gt=/^(?:script|style|textarea|title)$/i,At=a=>(i,...t)=>({_$litType$:a,strings:i,values:t}),h=At(1),Se=At(2),Ae=At(3),I=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),Wt=new WeakMap,H=U.createTreeWalker(U,129);function Ft(a,i){if(!St(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Nt!==void 0?Nt.createHTML(i):i}var pe=(a,i)=>{let t=a.length-1,e=[],s,n=i===2?"<svg>":i===3?"<math>":"",o=K;for(let r=0;r<t;r++){let l=a[r],p,d,u=-1,m=0;for(;m<l.length&&(o.lastIndex=m,d=o.exec(l),d!==null);)m=o.lastIndex,o===K?d[1]==="!--"?o=Bt:d[1]!==void 0?o=Vt:d[2]!==void 0?(Gt.test(d[2])&&(s=RegExp("</"+d[2],"g")),o=D):d[3]!==void 0&&(o=D):o===D?d[0]===">"?(o=s??K,u=-1):d[1]===void 0?u=-2:(u=o.lastIndex-d[2].length,p=d[1],o=d[3]===void 0?D:d[3]==='"'?Yt:jt):o===Yt||o===jt?o=D:o===Bt||o===Vt?o=K:(o=D,s=void 0);let v=o===D&&a[r+1].startsWith("/>")?" ":"";n+=o===K?l+le:u>=0?(e.push(p),l.slice(0,u)+qt+l.slice(u)+L+v):l+L+(u===-2?r:v)}return[Ft(a,n+(a[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),e]},tt=class a{constructor({strings:i,_$litType$:t},e){let s;this.parts=[];let n=0,o=0,r=i.length-1,l=this.parts,[p,d]=pe(i,t);if(this.el=a.createElement(p,e),H.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(s=H.nextNode())!==null&&l.length<r;){if(s.nodeType===1){if(s.hasAttributes())for(let u of s.getAttributeNames())if(u.endsWith(qt)){let m=d[o++],v=s.getAttribute(u).split(L),w=/([.?@])?(.*)/.exec(m);l.push({type:1,index:n,name:w[2],strings:v,ctor:w[1]==="."?xt:w[1]==="?"?yt:w[1]==="@"?$t:V}),s.removeAttribute(u)}else u.startsWith(L)&&(l.push({type:6,index:n}),s.removeAttribute(u));if(Gt.test(s.tagName)){let u=s.textContent.split(L),m=u.length-1;if(m>0){s.textContent=at?at.emptyScript:"";for(let v=0;v<m;v++)s.append(u[v],Q()),H.nextNode(),l.push({type:2,index:++n});s.append(u[m],Q())}}}else if(s.nodeType===8)if(s.data===Xt)l.push({type:2,index:n});else{let u=-1;for(;(u=s.data.indexOf(L,u+1))!==-1;)l.push({type:7,index:n}),u+=L.length-1}n++}}static createElement(i,t){let e=U.createElement("template");return e.innerHTML=i,e}};function B(a,i,t=a,e){if(i===I)return i;let s=e!==void 0?t._$Co?.[e]:t._$Cl,n=J(i)?void 0:i._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(a),s._$AT(a,t,e)),e!==void 0?(t._$Co??=[])[e]=s:t._$Cl=s),s!==void 0&&(i=B(a,s._$AS(a,i.values),s,e)),i}var vt=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:e}=this._$AD,s=(i?.creationScope??U).importNode(t,!0);H.currentNode=s;let n=H.nextNode(),o=0,r=0,l=e[0];for(;l!==void 0;){if(o===l.index){let p;l.type===2?p=new et(n,n.nextSibling,this,i):l.type===1?p=new l.ctor(n,l.name,l.strings,this,i):l.type===6&&(p=new wt(n,this,i)),this._$AV.push(p),l=e[++r]}o!==l?.index&&(n=H.nextNode(),o++)}return H.currentNode=U,s}p(i){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(i,e,t),t+=e.strings.length-2):e._$AI(i[t])),t++}},et=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,e,s){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=e,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=B(this,i,t),J(i)?i===f||i==null||i===""?(this._$AH!==f&&this._$AR(),this._$AH=f):i!==this._$AH&&i!==I&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):ce(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==f&&J(this._$AH)?this._$AA.nextSibling.data=i:this.T(U.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:e}=i,s=typeof e=="number"?this._$AC(i):(e.el===void 0&&(e.el=tt.createElement(Ft(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===s)this._$AH.p(t);else{let n=new vt(s,this),o=n.u(this.options);n.p(t),this.T(o),this._$AH=n}}_$AC(i){let t=Wt.get(i.strings);return t===void 0&&Wt.set(i.strings,t=new tt(i)),t}k(i){St(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,s=0;for(let n of i)s===t.length?t.push(e=new a(this.O(Q()),this.O(Q()),this,this.options)):e=t[s],e._$AI(n),s++;s<t.length&&(this._$AR(e&&e._$AB.nextSibling,s),t.length=s)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let e=It(i).nextSibling;It(i).remove(),i=e}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},V=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,e,s,n){this.type=1,this._$AH=f,this._$AN=void 0,this.element=i,this.name=t,this._$AM=s,this.options=n,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=f}_$AI(i,t=this,e,s){let n=this.strings,o=!1;if(n===void 0)i=B(this,i,t,0),o=!J(i)||i!==this._$AH&&i!==I,o&&(this._$AH=i);else{let r=i,l,p;for(i=n[0],l=0;l<n.length-1;l++)p=B(this,r[e+l],t,l),p===I&&(p=this._$AH[l]),o||=!J(p)||p!==this._$AH[l],p===f?i=f:i!==f&&(i+=(p??"")+n[l+1]),this._$AH[l]=p}o&&!s&&this.j(i)}j(i){i===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},xt=class extends V{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===f?void 0:i}},yt=class extends V{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==f)}},$t=class extends V{constructor(i,t,e,s,n){super(i,t,e,s,n),this.type=5}_$AI(i,t=this){if((i=B(this,i,t,0)??f)===I)return;let e=this._$AH,s=i===f&&e!==f||i.capture!==e.capture||i.once!==e.once||i.passive!==e.passive,n=i!==f&&(e===f||s);s&&this.element.removeEventListener(this.name,this,e),n&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},wt=class{constructor(i,t,e){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(i){B(this,i)}};var he=kt.litHtmlPolyfillSupport;he?.(tt,et),(kt.litHtmlVersions??=[]).push("3.3.3");var Zt=(a,i,t)=>{let e=t?.renderBefore??i,s=e._$litPart$;if(s===void 0){let n=t?.renderBefore??null;e._$litPart$=s=new et(i.insertBefore(Q(),n),n,void 0,t??{})}return s._$AI(a),s};var zt=globalThis,M=class extends T{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Zt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};M._$litElement$=!0,M.finalized=!0,zt.litElementHydrateSupport?.({LitElement:M});var de=zt.litElementPolyfillSupport;de?.({LitElement:M});(zt.litElementVersions??=[]).push("4.2.2");var ue=["no_go_area","no_mop_area","virtual_wall","carpet","ramp","threshold","curtain","obstacle"];var lt=class{constructor(i,t={}){this.minX=0;this.minY=0;this.w=1;this.h=1;this.rows=new Map;this.segOrder=[];this.scale=1;this.m=[1,0,0,0,1,0];this.vw=1;this.vh=1;this.offX=0;this.offY=0;this.map=i;let e=1/0,s=1/0,n=-1/0,o=-1/0;for(let x of i.layers){let b=x.pixels;for(let R=0;R<b.length;R+=3){let z=b[R],S=b[R+1],O=b[R+2];if(z<e&&(e=z),z+O-1>n&&(n=z+O-1),S<s&&(s=S),S>o&&(o=S),x.type==="segment"&&x.segmentId!=null){let N=this.rows.get(S);N||this.rows.set(S,N=[]),N.push({x0:z,x1:z+O-1,seg:String(x.segmentId)})}}x.type==="segment"&&x.segmentId!=null&&this.segOrder.push(String(x.segmentId))}isFinite(e)||(e=s=0,n=o=1),this.minX=e-4,this.minY=s-4,this.w=n-e+1+4*2,this.h=o-s+1+4*2;let[r,l,p]=[1,0,-this.minX],[d,u,m]=[0,1,-this.minY],v=this.w,w=this.h;t.mirrorX&&([r,l,p]=[-r,-l,v-p]),t.mirrorY&&([d,u,m]=[-d,-u,w-m]);let P=t.rotate??0;P===90?([r,l,p,d,u,m]=[-d,-u,w-m,r,l,p],[v,w]=[w,v]):P===180?[r,l,p,d,u,m]=[-r,-l,v-p,-d,-u,w-m]:P===270&&([r,l,p,d,u,m]=[d,u,m,-r,-l,v-p],[v,w]=[w,v]),this.m=[r,l,p,d,u,m],this.vw=v,this.vh=w}entityScreen(i){let t=this.map.entities.find(s=>s.type===i);if(!t||t.points.length<2)return null;let e=this.pixelSize;return this.toScreen(t.points[0]/e,t.points[1]/e)}features(){let i=new Set(this.map.entities.map(t=>t.type));return ue.filter(t=>i.has(t))}get aspect(){return this.vh/this.vw}get pixelSize(){return this.map.pixelSize||5}draw(i,t,e,s,n){let o=window.devicePixelRatio||1;i.width=Math.round(t*o),i.height=Math.round(e*o);let r=i.getContext("2d");if(!r)return;this.scale=Math.min(t/this.vw,e/this.vh);let l=(t-this.vw*this.scale)/2,p=(e-this.vh*this.scale)/2;this.offX=l,this.offY=p,r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,e),r.save();let[d,u,m,v,w,P]=this.m,x=this.scale;r.transform(x*d,x*v,x*u,x*w,l+x*m,p+x*P);let b=1/this.scale,R=(c,g)=>{r.fillStyle=g,r.beginPath();for(let _=0;_<c.length;_+=3)r.rect(c[_],c[_+1],c[_+2]+b*.2,1+b*.2);r.fill()};for(let c of this.map.layers)c.type==="floor"&&R(c.pixels,s.floor);for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null)continue;let g=String(c.segmentId),_=n.selected.includes(g),$=this.segOrder.indexOf(g);R(c.pixels,_?s.selected:s.rooms[$%s.rooms.length])}for(let c of this.map.layers)c.type==="wall"&&R(c.pixels,s.wall);let z=this.pixelSize,S=c=>{let g=[];for(let _=0;_+1<c.length;_+=2)g.push([c[_]/z,c[_+1]/z]);return g},O=(c,g,_)=>{let $=S(c);$.length<3||(r.beginPath(),$.forEach(([y,k],A)=>A?r.lineTo(y,k):r.moveTo(y,k)),r.closePath(),r.fillStyle=_,r.fill(),r.lineWidth=1.5*b,r.strokeStyle=g,r.stroke())},N=(c,g,_,$)=>{let y=S(c);if(y.length<3)return;let k=y.map(E=>E[0]),A=y.map(E=>E[1]),[X,Qt,it,st]=[Math.min(...k),Math.max(...k),Math.min(...A),Math.max(...A)];r.save(),r.beginPath(),y.forEach(([E,Rt],Jt)=>Jt?r.lineTo(E,Rt):r.moveTo(E,Rt)),r.closePath(),r.fillStyle=C(g,.12),r.fill(),r.clip(),r.beginPath();let Pt=Qt-X+(st-it);for(let E=-Pt;E<=Pt;E+=_*b)r.moveTo(X+E,$>0?it:st),r.lineTo(X+E+(st-it),$>0?st:it);r.lineWidth=1.2*b,r.strokeStyle=C(g,.55),r.stroke(),r.restore()},q=(c,g,_,$=[])=>{let y=S(c);y.length<2||(r.beginPath(),y.forEach(([k,A],X)=>X?r.lineTo(k,A):r.moveTo(k,A)),r.setLineDash($.map(k=>k*b)),r.lineWidth=_*b,r.strokeStyle=g,r.lineJoin="round",r.stroke(),r.setLineDash([]))},ut=null,mt=null;for(let c of this.map.entities)switch(c.type){case"path":q(c.points,s.path,1);break;case"predicted_path":q(c.points,s.path,1,[4,4]);break;case"no_go_area":O(c.points,s.noGo,C(s.noGo,.18));break;case"no_mop_area":O(c.points,s.noMop,C(s.noMop,.18));break;case"active_zone":O(c.points,s.primary,C(s.primary,.15));break;case"virtual_wall":q(c.points,s.noGo,2.5);break;case"carpet":N(c.points,s.carpet,5,1);break;case"ramp":N(c.points,s.ramp,7,-1),O(c.points,s.ramp,"transparent");break;case"threshold":q(c.points,s.threshold,3,[3,2]);break;case"curtain":q(c.points,s.curtain,2.5,[6,3]);break;case"obstacle":{let[g,_]=S(c.points)[0]??[];g!=null&&(r.beginPath(),r.arc(g,_,4*b,0,Math.PI*2),r.fillStyle=s.warn,r.fill(),r.lineWidth=1.5*b,r.strokeStyle=s.robot,r.stroke());break}case"charger_location":mt=S(c.points)[0]??null;break;case"robot_position":{let g=S(c.points)[0];g&&(ut={x:g[0],y:g[1],angle:c.angle??0});break}}for(let c of[...n.zones,...n.draftZone?[n.draftZone]:[]]){let[g,_,$,y]=c.map(k=>k/z);r.fillStyle=C(s.primary,.18),r.fillRect(Math.min(g,$),Math.min(_,y),Math.abs($-g),Math.abs(y-_)),r.setLineDash([5*b,4*b]),r.lineWidth=2*b,r.strokeStyle=s.primary,r.strokeRect(Math.min(g,$),Math.min(_,y),Math.abs($-g),Math.abs(y-_)),r.setLineDash([])}if(mt){let[c,g]=mt;r.beginPath(),r.roundRect(c-6*b,g-6*b,12*b,12*b,3*b),r.fillStyle=s.labelBg,r.fill(),r.lineWidth=1.5*b,r.strokeStyle=s.text,r.stroke(),r.beginPath(),r.moveTo(c+1*b,g-4*b),r.lineTo(c-2.5*b,g+.5*b),r.lineTo(c+.5*b,g+.5*b),r.lineTo(c-1*b,g+4*b),r.strokeStyle=s.primary,r.stroke()}if(ut){let{x:c,y:g,angle:_}=ut;r.save(),r.translate(c,g),r.rotate((_-90)*Math.PI/180),r.beginPath(),r.arc(0,0,8*b,0,Math.PI*2),r.fillStyle=s.robot,r.fill(),r.lineWidth=3*b,r.strokeStyle=s.primary,r.stroke(),r.beginPath(),r.moveTo(3*b,0),r.lineTo(7*b,0),r.lineWidth=2*b,r.stroke(),r.restore()}if(r.restore(),n.target){let[c,g]=this.toScreen(n.target[0]/z,n.target[1]/z);r.beginPath(),r.moveTo(c,g),r.arc(c,g-14,7,Math.PI*.8,Math.PI*2.2),r.closePath(),r.fillStyle=s.primary,r.fill(),r.beginPath(),r.arc(c,g-14,2.8,0,Math.PI*2),r.fillStyle=s.robot,r.fill()}r.textAlign="center",r.textBaseline="middle";for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null||c.mid[0]==null)continue;let g=String(c.segmentId),_=n.labels[g]??c.name??"",[$,y]=this.toScreen(c.mid[0]+.5,c.mid[1]+.5),k=n.selected.indexOf(g);if(_){r.font="500 12px Roboto, system-ui, sans-serif";let A=r.measureText(_).width;r.fillStyle=s.labelBg,r.beginPath(),r.roundRect($-A/2-6,y-10,A+12,20,10),r.fill(),r.fillStyle=s.text,r.fillText(_,$,y+.5)}if(k>=0){let A=$+(_?r.measureText(_).width/2+12:0);r.beginPath(),r.arc(A,y-10,10,0,Math.PI*2),r.fillStyle=s.primary,r.fill(),r.fillStyle=s.robot,r.font="700 11px Roboto, sans-serif",r.fillText(String(k+1),A,y-9.5)}}}toScreen(i,t){let[e,s,n,o,r,l]=this.m;return[this.offX+(e*i+s*t+n)*this.scale,this.offY+(o*i+r*t+l)*this.scale]}toPixel(i,t){let[e,s,n,o,r,l]=this.m,p=(i-this.offX)/this.scale-n,d=(t-this.offY)/this.scale-l,u=e*r-s*o;return[(r*p-s*d)/u,(-o*p+e*d)/u]}toCm(i,t){let[e,s]=this.toPixel(i,t);return[Math.round(e*this.pixelSize),Math.round(s*this.pixelSize)]}segmentAt(i,t){let[e,s]=this.toPixel(i,t),n=Math.floor(s),o=Math.floor(e);for(let r of[0,-1,1,-2,2]){let l=this.rows.get(n+r);if(l)for(let p of[0,-1,1,-2,2]){let d=l.find(u=>o+p>=u.x0&&o+p<=u.x1);if(d)return d.seg}}return null}};function C(a,i){let t=a.trim();if(t.startsWith("#")){let s=t.slice(1);s.length===3&&(s=s.split("").map(o=>o+o).join(""));let n=parseInt(s.slice(0,6),16);return`rgba(${n>>16&255}, ${n>>8&255}, ${n&255}, ${i})`}let e=t.match(/rgba?\(([^)]+)\)/);if(e){let[s,n,o]=e[1].split(",").map(r=>r.trim());return`rgba(${s}, ${n}, ${o}, ${i})`}return t}var me={off:"Off",min:"Min",low:"Low",medium:"Medium",high:"High",max:"Max",turbo:"Turbo",vacuum:"Vacuum",mop:"Mop",vacuum_and_mop:"Both",vacuum_then_mop:"Vacuum, then mop",lift:"Lift mop",avoid:"Avoid"};function j(a){return a?me[a]??a.charAt(0).toUpperCase()+a.slice(1).replace(/_/g," "):"\u2013"}var ge={docked:"Docked",idle:"Idle",cleaning:"Cleaning",returning:"Returning to dock",paused:"Paused",error:"Error",manual_control:"Manual control",moving:"Moving"};function ct(a){return a?ge[a]??a:"Unknown"}var Kt={emptying:"Emptying dustbin",cleaning:"Washing mops",drying:"Drying mops",pause:"Paused",error:"Dock error"};function pt(a){return a&&Kt[a]?Kt[a]:null}function Ct(a){if(a==null)return"\u2013";if(a<60)return`${a} min`;let i=Math.floor(a/60);return i<100?`${i} h ${a%60} min`:`${i} h`}var ht="OperationModeControlCapability",Et="FanSpeedControlCapability",Mt="WaterUsageControlCapability",fe=["vacuum","mop","vacuum_and_mop"],be=["cleaning","moving","returning"],Y=class extends M{constructor(){super(...arguments);this._mode="rooms";this._selected=[];this._zones=[];this._draft=null;this._target=null;this._iterations=1;this._thenMop=!1;this._optionsOpen=!1;this._moreOpen=!1;this._layout="";this._zoneDrag=null;this._pointer=null;this._onDown=t=>{if(!this._view)return;let[e,s]=this._pos(t);if(this._pointer={id:t.pointerId,x:e,y:s,moved:!1},this._mode==="zone"&&t.pointerType!=="touch"){t.currentTarget.setPointerCapture(t.pointerId);let[n,o]=this._view.toCm(e,s);this._draft=[n,o,n,o]}};this._onMove=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,s]=this._pos(t);if(Math.hypot(e-this._pointer.x,s-this._pointer.y)>6&&(this._pointer.moved=!0),this._mode==="zone"&&this._draft){let[n,o]=this._view.toCm(e,s);this._draft=[this._draft[0],this._draft[1],n,o]}};this._onUp=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,s]=this._pos(t),n=this._pointer.moved;if(this._pointer=null,this._mode==="zone"){let r=this._draft;this._draft=null,r&&n&&Math.abs(r[2]-r[0])>20&&Math.abs(r[3]-r[1])>20&&this._zones.length<5&&(this._zones=[...this._zones,r]);return}if(n)return;if(this._mode==="goto"){this._target=this._view.toCm(e,s);return}let o=this._view.segmentAt(e,s);o&&(this._selected=this._selected.includes(o)?this._selected.filter(r=>r!==o):[...this._selected,o])}}static getConfigElement(){return document.createElement("mqtt-vacuum-card-editor")}static getStubConfig(){return{type:"custom:mqtt-vacuum-card"}}setConfig(t){this._config={...t},this._subscribedTo&&t.robot&&t.robot!==this._subscribedTo&&this._unsubscribe()}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe(),this._resize?.disconnect(),this._resize=void 0}updated(t){if(t.has("hass")&&this._subscribe(),(t.has("_map")||t.has("_config"))&&(this._view=this._map?new lt(this._map,{rotate:Number(this._config?.rotate)||0,mirrorX:!!this._config?.mirror_x,mirrorY:!!this._config?.mirror_y}):void 0),this._drawMap(),t.has("_moreOpen")){let s=this.renderRoot.querySelector("dialog.more");s&&this._moreOpen&&!s.open&&(s.classList.remove("closing"),s.showModal()),s&&!this._moreOpen&&s.open&&this._animateClose(s)}let e=this.renderRoot.querySelector(".map-wrap");e&&!this._resize&&(this._resize=new ResizeObserver(()=>this._drawMap()),this._resize.observe(e))}async _subscribe(){if(!this.hass||!this._config||this._unsub||!this.isConnected)return;let t=this._config.robot;if(!t){try{t=(await this.hass.callWS({type:"mqtt_vacuum_hub/robots"}))[0]?.entry_id}catch{this._error="The MQTT Vacuum Hub integration isn't set up yet.";return}if(!t){this._error="No robots set up yet. Add one under Settings \u203A Devices & services.";return}}this._unsub||(this._subscribedTo=t,this._unsub=this.hass.connection.subscribeMessage(e=>this._onEvent(e),{type:"mqtt_vacuum_hub/subscribe",entry_id:t}),this._unsub.catch(e=>{this._error=e?.message??"Robot not found",this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._subscribedTo=void 0}_onEvent(t){if(t.removed){this._error="This robot was removed.";return}if(this._error=void 0,t.info&&(this._info=t.info),t.map!==void 0&&(this._map=t.map),t.state){let e=!this._state;if(this._state=t.state,e){let s=t.state.presets,n=s[ht]?.value??void 0;this._thenMop=n==="vacuum_then_mop",this._op=n==="vacuum_then_mop"?"vacuum_and_mop":n,this._fan=s[Et]?.value??void 0,this._water=s[Mt]?.value??void 0}}}async _send(t,e={}){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/command",entry_id:this._info.entry_id,command:t,params:e})}catch(s){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${s?.message??s}`},bubbles:!0,composed:!0}))}}_has(t){return this._state?.capabilities.includes(t)??!1}_roomName(t){return this._info?.area_names[t]??this._state?.segments[t]??`Room ${t}`}get _running(){return be.includes(this._state?.status??"")}_cleanParams(){let t={iterations:this._iterations};return this._op&&(t.operation_mode=this._op==="vacuum_and_mop"&&this._thenMop?"vacuum_then_mop":this._op),this._fan&&(t.fan_speed=this._fan),this._water&&this._op!=="vacuum"&&(t.water_usage=this._water),t}async _start(){let t=this._state?.status;if(this._running&&t!=="returning")return this._send("operation",{operation:"PAUSE"});if(t==="paused")return this._send("operation",{operation:"START"});if(this._mode==="goto"){if(!this._target)return;await this._send("go_to",{x:this._target[0],y:this._target[1]}),this._target=null;return}if(this._mode==="zone"){if(!this._zones.length)return;await this._send("clean_zones",{zones:this._zones,...this._cleanParams()}),this._zones=[];return}if(this._selected.length){await this._send("clean_segments",{segment_ids:this._selected,custom_order:!0,...this._cleanParams()}),this._selected=[];return}let e=this._cleanParams();e.operation_mode&&await this._send("set_preset",{capability:ht,value:e.operation_mode}),e.fan_speed&&await this._send("set_preset",{capability:Et,value:e.fan_speed}),e.water_usage&&await this._send("set_preset",{capability:Mt,value:e.water_usage}),await this._send("operation",{operation:"START"})}_colors(){let t=getComputedStyle(this),e=(o,r)=>t.getPropertyValue(o).trim()||r,s=e("--primary-text-color","#212121"),n=e("--primary-color","#03a9f4");return{floor:C(s,.07),wall:C(s,.55),rooms:["rgba(100, 140, 230, 0.38)","rgba(110, 190, 120, 0.38)","rgba(230, 120, 165, 0.38)","rgba(230, 180, 70, 0.38)"],selected:C(n,.55),text:s,labelBg:e("--card-background-color","#fff"),primary:n,path:C(s,.6),noGo:e("--error-color","#db4437"),noMop:e("--info-color","#039be5"),warn:e("--warning-color","#ffa600"),robot:e("--card-background-color","#fff"),carpet:s,ramp:e("--accent-color","#ff9800"),threshold:C(s,.75),curtain:e("--purple-color","#926bc7")}}_drawMap(){let t=this.renderRoot.querySelector("canvas.map"),e=this.renderRoot.querySelector(".map-wrap");if(!t||!e||!this._view)return;let s=e.clientWidth,n=e.clientHeight;if(!s||!n)return;let o={};for(let l of Object.keys(this._state?.segments??{}))o[l]=this._roomName(l);this._view.draw(t,s,n,this._colors(),{selected:this._mode==="rooms"?this._selected:[],labels:o,zones:[],draftZone:this._draft,target:this._mode==="goto"?this._target:null});let r=`${s}x${n}`;r!==this._layout&&(this._layout=r)}_animateClose(t){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){t.close();return}t.classList.add("closing");let e=()=>{t.classList.remove("closing"),this._moreOpen||t.close()};t.addEventListener("animationend",e,{once:!0}),setTimeout(()=>t.open&&t.classList.contains("closing")&&e(),400)}_zoneRect(t){let e=this._view,s=e.pixelSize,[n,o]=e.toScreen(t[0]/s,t[1]/s),[r,l]=e.toScreen(t[2]/s,t[3]/s);return{left:Math.min(n,r),top:Math.min(o,l),width:Math.abs(r-n),height:Math.abs(l-o)}}_wrapPos(t){let e=this.renderRoot.querySelector(".map-wrap").getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}_zoneDown(t,e,s,n){if(!this._view)return;t.stopPropagation(),t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId);let o=this._zones[e],r=this._zoneRect(o),l={tl:[r.left+r.width,r.top+r.height],tr:[r.left,r.top+r.height],bl:[r.left+r.width,r.top],br:[r.left,r.top]},[p,d]=this._wrapPos(t);this._zoneDrag={i:e,kind:s,id:t.pointerId,start:this._view.toCm(p,d),orig:[...o],fixed:n?this._view.toCm(...l[n]):[0,0]}}_zoneMove(t){let e=this._zoneDrag;if(!e||t.pointerId!==e.id||!this._view)return;let[s,n]=this._view.toCm(...this._wrapPos(t)),o;if(e.kind==="move"){let r=s-e.start[0],l=n-e.start[1];o=[e.orig[0]+r,e.orig[1]+l,e.orig[2]+r,e.orig[3]+l]}else if(o=[e.fixed[0],e.fixed[1],s,n],Math.abs(o[2]-o[0])<25||Math.abs(o[3]-o[1])<25)return;this._zones=this._zones.map((r,l)=>l===e.i?o:r)}_zoneUp(t){this._zoneDrag&&t.pointerId===this._zoneDrag.id&&(this._zoneDrag=null)}_addZone(){if(!this._view||this._zones.length>=5)return;let t=this.renderRoot.querySelector(".map-wrap");if(!t)return;let e=t.clientWidth,s=t.clientHeight,n=Math.min(e,s)*.15,o=this._zones.length*18,[r,l]=this._view.toCm(e/2-n+o,s/2-n+o),[p,d]=this._view.toCm(e/2+n+o,s/2+n+o);this._zones=[...this._zones,[r,l,p,d]]}_renderZones(){return this._mode!=="zone"||!this._view||!this._layout?f:this._zones.map((t,e)=>{let s=this._zoneRect(t),n=o=>h`<div class="handle ${o}" @pointerdown=${r=>this._zoneDown(r,e,"resize",o)}></div>`;return h`<div
        class="zone-box"
        style="left:${s.left}px;top:${s.top}px;width:${s.width}px;height:${s.height}px"
        @pointerdown=${o=>this._zoneDown(o,e,"move")}
        @pointermove=${o=>this._zoneMove(o)}
        @pointerup=${o=>this._zoneUp(o)}
        @pointercancel=${o=>this._zoneUp(o)}
      >
        <span class="zone-label">${e+1}</span>
        ${n("tl")}${n("tr")}${n("bl")}${n("br")}
        <button
          class="zone-del ${s.top<44?"below":""}"
          aria-label="Delete zone ${e+1}"
          @pointerdown=${o=>o.stopPropagation()}
          @click=${()=>this._zones=this._zones.filter((o,r)=>r!==e)}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>`})}_pos(t){let e=t.currentTarget.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}render(){return this._error?h`<ha-card><div class="msg">${this._error}</div></ha-card>`:!this._state||!this._info?h`<ha-card><div class="msg">Connecting to robot…</div></ha-card>`:h`<ha-card>${this._renderMain()}</ha-card>
      <dialog
        class="more"
        aria-label="${this._info.name}: dock, consumables and settings"
        @close=${()=>this._moreOpen=!1}
        @cancel=${t=>{t.preventDefault(),this._moreOpen=!1}}
        @click=${t=>{t.target===t.currentTarget&&(this._moreOpen=!1)}}
      >
        <div class="dialog-body">${this._moreOpen?this._renderMore():f}</div>
      </dialog>`}_renderHeader(){let t=this._state,e=this._running,s=pt(t.dock_status),n=ct(t.status);t.status==="error"&&t.error?n=t.error:e&&t.current.area!=null?n+=` \xB7 ${(t.current.area/1e4).toFixed(1)} m\xB2 \xB7 ${Ct(Math.round((t.current.time??0)/60))}`:s&&(n+=` \xB7 ${s.toLowerCase()}`);let o=t.status==="error"?"err":e?"run":t.status==="docked"?"ok":"";return h`
      <div class="header">
        <div class="icon"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div>
        <div class="title">
          <div class="name">${this._config?.title??this._info.name}</div>
          <div class="sub">${t.online?n:"Offline"}</div>
        </div>
        <div class="right">
          ${t.battery!=null?h`<div class="battery"><ha-icon icon=${_e(t.battery,t.battery_status)}></ha-icon>${t.battery}%</div>`:f}
          <div class="pill ${o}">${ct(t.status)}</div>
        </div>
      </div>
    `}_renderMain(){let t=this._state,e=[["rooms","Rooms","MapSegmentationCapability"]];this._has("ZoneCleaningCapability")&&e.push(["zone","Zone","ZoneCleaningCapability"]),this._has("GoToLocationCapability")&&e.push(["goto","Go to","GoToLocationCapability"]);let s=this._view?Math.min(1.25,Math.max(.5,this._view.aspect)):.7;return h`
      ${this._renderHeader()}
      ${e.length>1?h`<div class="seg">
            ${e.map(([n,o])=>h`<button class=${this._mode===n?"on":""} @click=${()=>this._setMode(n)}>${o}</button>`)}
          </div>`:f}
      <div class="map-wrap" style="aspect-ratio: 1 / ${s}">
        ${this._map?h`<canvas
              class="map ${this._mode}"
              role="img"
              aria-label="Map of ${this._info.name}. Tap rooms to select them."
              @pointerdown=${this._onDown}
              @pointermove=${this._onMove}
              @pointerup=${this._onUp}
              @pointercancel=${()=>(this._pointer=null,this._draft=null)}
            ></canvas>`:h`<div class="msg">Waiting for the map…</div>`}
        ${this._renderBadges()}
        ${this._renderZones()}
        ${this._mode==="zone"&&this._map&&this._zones.length<5?h`<button class="map-btn" @click=${()=>this._addZone()}>
              <ha-icon icon="mdi:plus"></ha-icon>Add zone
            </button>`:f}
      </div>
      ${this._renderLegend()}
      ${this._renderStartBar()} ${this._renderControls()}
      <div class="links">
        <button class="link" @click=${()=>this._moreOpen=!0}>
          <span>Dock, consumables & settings</span>
          <span class="hint">${this._moreHint()}</span>
          <ha-icon icon="mdi:chevron-right"></ha-icon>
        </button>
      </div>
    `}_robotBadge(){let t=this._state;switch(t.status){case"cleaning":{let e=t.presets[ht]?.value??"vacuum";return e==="mop"?"mop":e==="vacuum_and_mop"||e==="vacuum_then_mop"?"both":"vacuum"}case"returning":return"returning";case"paused":return"paused";case"error":return"error";case"manual_control":return"manual";case"moving":return"moving";case"docked":case"idle":return t.battery_status==="charging"&&(t.battery??100)<100?"charging":"sleeping"}return null}_dockBadge(){switch(this._state.dock_status){case"emptying":return"emptying";case"cleaning":return"washing";case"drying":return"drying";case"error":return"dock-error"}return null}_renderBadges(){if(this._config?.animations===!1||!this._view||!this._layout||!this._state)return f;let t={charging:"mdi:lightning-bolt",vacuum:"mdi:fan",mop:"mdi:water",returning:"mdi:home-import-outline",paused:"mdi:pause",error:"mdi:alert",manual:"mdi:gamepad-variant-outline",moving:"mdi:navigation-variant",emptying:"mdi:arrow-collapse-down",washing:"mdi:water",drying:"mdi:heat-wave","dock-error":"mdi:alert"},e={charging:"Charging",sleeping:"Resting",vacuum:"Vacuuming",mop:"Mopping",both:"Vacuuming and mopping",returning:"Going home",paused:"Paused",error:"Error",manual:"Manual control",moving:"Moving",emptying:"Emptying dustbin",washing:"Washing mops",drying:"Drying mops","dock-error":"Dock error"},s=(p,d,u)=>{let m=p==="sleeping"?h`<span class="z z1">z</span><span class="z z2">z</span><span class="z z3">Z</span>`:p==="both"?h`<ha-icon class="i-vacuum" icon="mdi:fan"></ha-icon><ha-icon class="i-drop" icon="mdi:water"></ha-icon>`:p==="washing"?h`<ha-icon icon="mdi:water"></ha-icon><span class="bubble b1"></span><span class="bubble b2"></span>`:h`<ha-icon icon=${t[p]}></ha-icon>`,[v,w]=this._layout.split("x").map(Number),P=u==="left"?d[0]-34:d[0]+8,x=d[1]-40;return P=Math.max(4,Math.min(v-30,P)),x<4&&(x=d[1]+14),x=Math.min(w-30,x),h`<div
        class="badge ${p}"
        style="left:${P}px;top:${x}px"
        role="img"
        aria-label=${e[p]}
        title=${e[p]}
      >
        ${m}
      </div>`},n=this._view.entityScreen("robot_position"),o=this._view.entityScreen("charger_location"),r=this._robotBadge(),l=this._dockBadge();return h`${n&&r?s(r,n,"left"):f}${o&&l?s(l,o,"right"):f}`}_renderLegend(){let t=this._view?.features()??[];if(!t.length)return f;let e={no_go_area:"No-go zone",no_mop_area:"No-mop zone",virtual_wall:"Virtual wall",carpet:"Carpet",ramp:"Ramp",threshold:"Threshold",curtain:"Curtain",obstacle:"Obstacle"};return h`<div class="legend">
      ${t.map(s=>h`<span><i class="sw ${s}"></i>${e[s]}</span>`)}
    </div>`}_setMode(t){this._mode=t,this._draft=null}_summary(){return this._mode==="zone"?this._zones.length?[`${this._zones.length} zone${this._zones.length>1?"s":""}`,"drag a zone to move it, its corners to resize"]:["No zone yet","tap Add zone, or drag on the map with a mouse"]:this._mode==="goto"?this._target?["Go to point","tap to move the pin"]:["Go to point","tap the map to place a pin"]:this._selected.length?[`${this._selected.length} room${this._selected.length>1?"s":""}`,this._selected.map(t=>this._roomName(t)).join(" \u2192 ")]:["Whole home","or tap rooms on the map"]}_renderStartBar(){let t=this._state,e=t.presets[ht],s=e?fe.filter(m=>e.options.includes(m)):[],[n,o]=this._summary(),r="Start";this._running&&t.status!=="returning"?r="Pause":t.status==="paused"?r="Resume":this._mode==="goto"&&(r="Go");let l=r!=="Start"&&r!=="Go"?!0:this._mode==="zone"?this._zones.length>0:this._mode==="goto"?!!this._target:!0,p=t.presets[Et],d=t.presets[Mt],u=[p&&this._fan?`${j(this._fan)} suction`:null,d&&this._water&&this._op!=="vacuum"?`${j(this._water)} water`:null,`${this._iterations}\xD7`].filter(Boolean).join(" \xB7 ");return h`
      <div class="startbar">
        <div class="summary"><b>${n}</b><span>${o}</span>
          ${this._selected.length&&this._mode==="rooms"?h`<button class="text-btn" @click=${()=>this._selected=[]}>Clear</button>`:f}
        </div>
        <div class="row">
          ${s.length>1?h`<div class="seg inner">
                ${s.map(m=>h`<button class=${this._op===m?"on":""} @click=${()=>this._op=m}>${j(m)}</button>`)}
              </div>`:h`<div class="spacer"></div>`}
          <button class="start" ?disabled=${!l} @click=${this._start}>${r}</button>
        </div>
        <button class="options-toggle" aria-expanded=${this._optionsOpen?"true":"false"} @click=${()=>this._optionsOpen=!this._optionsOpen}>
          <span>${u}</span><b>${this._optionsOpen?"Hide":"Options"}</b>
        </button>
        <div class="options-wrap ${this._optionsOpen?"open":""}" ?inert=${!this._optionsOpen}>
          <div class="options">
              ${p?this._optRow("Suction",p.options,this._fan,m=>this._fan=m):f}
              ${d&&this._op!=="vacuum"?this._optRow("Water",d.options,this._water,m=>this._water=m):f}
              ${this._optRow("Passes",["1","2","3"],String(this._iterations),m=>this._iterations=Number(m),m=>`${m}\xD7`)}
              ${e?.options.includes("vacuum_then_mop")&&this._op==="vacuum_and_mop"?this._optRow("Order",["together","then"],this._thenMop?"then":"together",m=>this._thenMop=m==="then",m=>m==="then"?"Vacuum first, then mop":"Together"):f}
            </div>
        </div>
      </div>
    `}_optRow(t,e,s,n,o=j){return h`<div class="opt">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(r=>h`<button class=${s===r?"on":""} @click=${()=>n(r)}>${o(r)}</button>`)}
      </div>
    </div>`}_renderControls(){let t=(e,s,n,o=!0)=>o?h`<button class="ctl" @click=${n}><ha-icon icon=${e}></ha-icon><span>${s}</span></button>`:f;return h`<div class="controls">
      ${t("mdi:stop","Stop",()=>this._send("operation",{operation:"STOP"}))}
      ${t("mdi:home-import-outline","Dock",()=>this._send("operation",{operation:"HOME"}))}
      ${t("mdi:map-marker-question-outline","Locate",()=>this._send("locate"),this._has("LocateCapability"))}
      ${t("mdi:delete-empty-outline","Empty bin",()=>this._send("empty_dock"),this._has("AutoEmptyDockManualTriggerCapability"))}
    </div>`}_moreHint(){let t=this._state,e=Object.values(t.consumables).filter(s=>s.unit==="%"&&s.value!=null&&s.value<15).sort((s,n)=>(s.value??0)-(n.value??0))[0];return e?h`<span class="warn">${e.name} ${e.value}%</span>`:pt(t.dock_status)??""}_renderMore(){let t=this._state,e=[["CarpetModeControlCapability","Carpet boost"],["ObstacleAvoidanceControlCapability","Obstacle avoidance"],["PetObstacleAvoidanceControlCapability","Pet waste detection"],["KeyLockCapability","Child lock"]],s=Object.entries(t.consumables);return h`
      <div class="header">
        <div class="title"><div class="name">${this._info.name}</div><div class="sub">${ct(t.status)}</div></div>
        <button class="close" aria-label="Close" @click=${()=>this._moreOpen=!1}><ha-icon icon="mdi:close"></ha-icon></button>
      </div>

      ${this._has("AutoEmptyDockManualTriggerCapability")||t.dock_status?h`<h3>Dock</h3>
            <div class="rowline"><span>Status</span><span class="muted">${pt(t.dock_status)??"Idle"}</span></div>
            ${this._has("AutoEmptyDockManualTriggerCapability")?h`<div class="rowline"><span>Empty the dustbin now</span><button class="small-btn" @click=${()=>this._send("empty_dock")}>Empty</button></div>`:f}`:f}

      ${s.length?h`<h3>Consumables</h3>
            ${s.map(([n,o])=>{let r=o.unit==="%"?o.value??0:null,l=r!=null?r<15:(o.value??0)<600;return h`<div class="cons">
                <div class="cons-main">
                  <div class="cons-top"><span>${o.name}</span><span class=${l?"warn":"muted"}>${o.unit==="%"?`${o.value??"\u2013"}%`:Ct(o.value)}</span></div>
                  ${r!=null?h`<div class="bar"><div class=${l?"low":""} style="width:${Math.max(0,Math.min(100,r))}%"></div></div>`:f}
                </div>
                <button class="small-btn" @click=${()=>this._confirmReset(n,o.name)}>Reset</button>
              </div>`})}`:f}

      <h3>Robot settings</h3>
      ${t.carpet_sensor_mode?this._settingSeg("On carpets",t.carpet_sensor_mode.options,t.carpet_sensor_mode.value,n=>this._send("set_carpet_sensor_mode",{value:n})):f}
      ${e.filter(([n])=>n in t.toggles).map(([n,o])=>h`<div class="rowline">
            <span>${o}</span>
            <ha-switch .checked=${t.toggles[n]} @change=${r=>this._send("set_toggle",{capability:n,value:r.target.checked})}></ha-switch>
          </div>`)}
      ${t.volume!=null?h`<div class="rowline">
            <span>Volume</span>
            <input type="range" min="0" max="100" .value=${String(t.volume)} aria-label="Volume"
              @change=${n=>this._send("set_volume",{value:Number(n.target.value)})} />
          </div>`:f}
      ${t.total.count!=null?h`<h3>Totals</h3>
            <div class="stats">
              <div><span>Area</span><b>${t.total.area!=null?Math.round(t.total.area/1e4):"\u2013"} m²</b></div>
              <div><span>Cleanups</span><b>${t.total.count}</b></div>
              <div><span>Run time</span><b>${t.total.time!=null?Math.round(t.total.time/3600):"\u2013"} h</b></div>
            </div>`:f}
      ${this._info.has_rest?f:h`<p class="note">Mop washing and drying, wash temperature and more need the robot's address. Add it in the integration's settings.</p>`}
    `}_settingSeg(t,e,s,n){return h`<div class="rowline">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(o=>h`<button class=${s===o?"on":""} @click=${()=>n(o)}>${j(o)}</button>`)}
      </div>
    </div>`}_confirmReset(t,e){confirm(`Reset ${e}? Do this after replacing or cleaning it.`)&&this._send("reset_consumable",{consumable:t})}};Y.properties={hass:{attribute:!1},_config:{state:!0},_info:{state:!0},_state:{state:!0},_map:{state:!0},_error:{state:!0},_mode:{state:!0},_selected:{state:!0},_zones:{state:!0},_draft:{state:!0},_target:{state:!0},_op:{state:!0},_fan:{state:!0},_water:{state:!0},_iterations:{state:!0},_thenMop:{state:!0},_optionsOpen:{state:!0},_moreOpen:{state:!0},_layout:{state:!0}},Y.styles=F`
    :host {
      --mvh-fill: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      --mvh-fill-2: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
      --mvh-on-primary: var(--text-primary-color, #fff);
    }
    ha-card {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .msg {
      padding: 24px 8px;
      text-align: center;
      color: var(--secondary-text-color);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: color-mix(in srgb, var(--primary-color) 15%, transparent);
      color: var(--primary-color);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .title {
      flex: 1;
      min-width: 0;
    }
    .name {
      font-size: 17px;
      font-weight: 500;
    }
    .sub {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 4px;
    }
    .battery {
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: 14px;
      font-weight: 500;
      --mdc-icon-size: 20px;
    }
    .pill {
      font-size: 12px;
      font-weight: 500;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--mvh-fill-2);
    }
    .pill.ok {
      background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent);
      color: var(--success-color, #43a047);
    }
    .pill.run {
      background: color-mix(in srgb, var(--primary-color) 18%, transparent);
      color: var(--primary-color);
    }
    .pill.err {
      background: color-mix(in srgb, var(--error-color) 18%, transparent);
      color: var(--error-color);
    }
    .seg {
      display: flex;
      gap: 3px;
      padding: 3px;
      border-radius: 10px;
      background: var(--mvh-fill);
    }
    .seg button {
      flex: 1;
      min-height: 36px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      font-size: 13px;
      font-weight: 500;
      color: var(--secondary-text-color);
      padding: 0 8px;
      white-space: nowrap;
    }
    .seg button.on {
      background: var(--primary-color);
      color: var(--mvh-on-primary);
    }
    .seg.inner {
      background: var(--card-background-color, var(--ha-card-background));
    }
    .seg.small button {
      min-height: 32px;
      font-size: 12px;
    }
    .map-wrap {
      position: relative;
      width: 100%;
      border-radius: 12px;
      overflow: hidden;
      background: var(--mvh-fill);
    }
    canvas.map {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      /* let a vertical swipe scroll the dashboard; taps still select rooms */
      touch-action: pan-y;
    }
    canvas.map.rooms {
      cursor: pointer;
    }
    canvas.map.zone,
    canvas.map.goto {
      cursor: crosshair;
    }
    .zone-box {
      position: absolute;
      box-sizing: border-box;
      border: 2px dashed var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 18%, transparent);
      cursor: move;
      touch-action: none;
    }
    .zone-label {
      position: absolute;
      left: 6px;
      top: 4px;
      font-size: 11px;
      font-weight: 700;
      color: var(--primary-color);
    }
    .handle {
      position: absolute;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--card-background-color, #fff);
      border: 2px solid var(--primary-color);
      box-sizing: border-box;
      touch-action: none;
    }
    .handle::after {
      /* bigger invisible area so it's easy to grab with a finger */
      content: "";
      position: absolute;
      inset: -14px;
    }
    .handle.tl {
      left: -8px;
      top: -8px;
      cursor: nwse-resize;
    }
    .handle.br {
      right: -8px;
      bottom: -8px;
      cursor: nwse-resize;
    }
    .handle.tr {
      right: -8px;
      top: -8px;
      cursor: nesw-resize;
    }
    .handle.bl {
      left: -8px;
      bottom: -8px;
      cursor: nesw-resize;
    }
    .zone-del {
      position: absolute;
      left: calc(50% - 14px);
      top: -40px;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 0;
      padding: 0;
      background: var(--error-color, #db4437);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 18px;
    }
    .zone-del.below {
      top: auto;
      bottom: -40px;
    }
    .zone-del::after {
      content: "";
      position: absolute;
      inset: -8px;
    }
    .options-wrap {
      display: grid;
      grid-template-rows: 0fr;
      margin-top: -10px;
      transition: grid-template-rows 0.25s ease, margin-top 0.25s ease;
    }
    .options-wrap.open {
      grid-template-rows: 1fr;
      margin-top: 0;
    }
    .options-wrap > .options {
      min-height: 0;
      overflow: hidden;
    }
    dialog.more {
      border: 0;
      padding: 0;
      width: min(560px, calc(100vw - 32px));
      max-height: calc(100vh - 64px);
      border-radius: var(--ha-dialog-border-radius, 24px);
      background: var(--ha-dialog-surface-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
    }
    dialog.more[open] {
      animation: dialog-in 0.25s cubic-bezier(0.2, 0, 0, 1);
    }
    dialog.more.closing {
      animation: dialog-out 0.18s ease-in forwards;
    }
    dialog.more::backdrop {
      background: rgba(0, 0, 0, 0.45);
      animation: backdrop-in 0.25s ease-out;
    }
    dialog.more.closing::backdrop {
      animation: backdrop-out 0.18s ease-in forwards;
    }
    @keyframes dialog-in {
      from {
        opacity: 0;
        transform: translateY(24px) scale(0.96);
      }
    }
    @keyframes dialog-out {
      to {
        opacity: 0;
        transform: translateY(24px) scale(0.96);
      }
    }
    @keyframes backdrop-in {
      from {
        opacity: 0;
      }
    }
    @keyframes backdrop-out {
      to {
        opacity: 0;
      }
    }
    @keyframes sheet-in {
      from {
        transform: translateY(100%);
      }
    }
    @keyframes sheet-out {
      to {
        transform: translateY(100%);
      }
    }
    .dialog-body {
      padding: 16px 20px 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .close {
      width: 44px;
      height: 44px;
      border: 0;
      border-radius: 50%;
      background: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .close:hover {
      background: var(--mvh-fill);
    }
    @media (max-width: 600px) {
      dialog.more {
        width: 100vw;
        max-width: 100vw;
        height: 100%;
        max-height: 100%;
        margin: 0;
        border-radius: 0;
      }
      /* on phones it slides up from the bottom, like Home Assistant's own pop-ups */
      dialog.more[open] {
        animation: sheet-in 0.3s cubic-bezier(0.2, 0, 0, 1);
      }
      dialog.more.closing {
        animation: sheet-out 0.22s ease-in forwards;
      }
      /* keep clear of the iPhone notch / Dynamic Island and the home bar */
      .dialog-body {
        padding-top: max(16px, env(safe-area-inset-top));
        padding-bottom: max(24px, env(safe-area-inset-bottom));
        padding-left: max(20px, env(safe-area-inset-left));
        padding-right: max(20px, env(safe-area-inset-right));
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .options-wrap {
        transition: none;
      }
      dialog.more[open],
      dialog.more.closing,
      dialog.more::backdrop {
        animation: none;
      }
    }
    .badge {
      position: absolute;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: var(--card-background-color, #fff);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      color: var(--primary-color);
      --mdc-icon-size: 16px;
    }
    .badge.charging {
      color: var(--warning-color, #ffa600);
      animation: pulse 1.4s ease-in-out infinite;
    }
    .badge.sleeping {
      color: var(--primary-text-color);
    }
    .z {
      position: absolute;
      font-weight: 700;
      opacity: 0;
      animation: zzz 3s ease-in-out infinite;
    }
    .z1 {
      font-size: 9px;
      left: 15px;
      top: 12px;
    }
    .z2 {
      font-size: 11px;
      left: 9px;
      top: 6px;
      animation-delay: 1s;
    }
    .z3 {
      font-size: 14px;
      left: 3px;
      top: -1px;
      animation-delay: 2s;
    }
    .badge.vacuum ha-icon,
    .badge.both .i-vacuum {
      animation: spin 1.2s linear infinite;
    }
    .badge.both .i-vacuum {
      --mdc-icon-size: 14px;
      margin-right: -4px;
    }
    .badge.both .i-drop {
      --mdc-icon-size: 11px;
      color: var(--info-color, #039be5);
      animation: drip 1.4s ease-in infinite;
      align-self: flex-end;
    }
    .badge.mop ha-icon,
    .badge.washing ha-icon {
      color: var(--info-color, #039be5);
      animation: drip 1.4s ease-in infinite;
    }
    .badge.returning ha-icon {
      animation: bob 1.2s ease-in-out infinite;
    }
    .badge.paused {
      animation: fade 1.6s ease-in-out infinite;
    }
    .badge.error,
    .badge.dock-error {
      color: var(--error-color, #db4437);
      animation: shake 1.2s ease-in-out infinite;
    }
    .badge.emptying ha-icon {
      animation: drop-in 0.9s ease-in infinite;
    }
    .badge.drying ha-icon {
      color: var(--warning-color, #ffa600);
      animation: rise 1.6s ease-in-out infinite;
    }
    .badge.moving ha-icon,
    .badge.manual ha-icon {
      animation: bob 0.9s ease-in-out infinite;
    }
    .bubble {
      position: absolute;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      border: 1.5px solid var(--info-color, #039be5);
      box-sizing: border-box;
      opacity: 0;
      animation: bubble 1.8s ease-out infinite;
    }
    .b1 {
      left: 4px;
      bottom: 4px;
    }
    .b2 {
      right: 4px;
      bottom: 6px;
      animation-delay: 0.9s;
    }
    @keyframes pulse {
      50% {
        transform: scale(1.18);
        box-shadow: 0 0 0 5px color-mix(in srgb, var(--warning-color, #ffa600) 25%, transparent);
      }
    }
    @keyframes zzz {
      0% {
        opacity: 0;
        transform: translate(2px, 3px);
      }
      25%,
      70% {
        opacity: 1;
      }
      100% {
        opacity: 0;
        transform: translate(-2px, -4px);
      }
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
    @keyframes drip {
      0% {
        transform: translateY(-3px);
        opacity: 0;
      }
      30% {
        opacity: 1;
      }
      100% {
        transform: translateY(4px);
        opacity: 0;
      }
    }
    @keyframes bob {
      50% {
        transform: translateY(-3px);
      }
    }
    @keyframes fade {
      50% {
        opacity: 0.45;
      }
    }
    @keyframes shake {
      0%,
      60%,
      100% {
        transform: translateX(0);
      }
      70% {
        transform: translateX(-2px);
      }
      80% {
        transform: translateX(2px);
      }
      90% {
        transform: translateX(-1px);
      }
    }
    @keyframes drop-in {
      0% {
        transform: translateY(-4px);
        opacity: 0.35;
      }
      40% {
        opacity: 1;
      }
      100% {
        transform: translateY(3px);
        opacity: 0.35;
      }
    }
    @keyframes rise {
      0% {
        transform: translateY(3px);
        opacity: 0.3;
      }
      50% {
        opacity: 1;
      }
      100% {
        transform: translateY(-3px);
        opacity: 0.3;
      }
    }
    @keyframes bubble {
      0% {
        transform: translateY(0) scale(0.6);
        opacity: 0;
      }
      30% {
        opacity: 1;
      }
      100% {
        transform: translateY(-14px) scale(1.1);
        opacity: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .badge,
      .badge *,
      .z {
        animation: none !important;
      }
      .z {
        opacity: 1;
      }
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
      margin-top: -4px;
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .legend span {
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .sw {
      display: inline-block;
      width: 12px;
      height: 10px;
      border-radius: 2px;
      box-sizing: border-box;
    }
    .sw.no_go_area {
      border: 1.5px solid var(--error-color, #db4437);
      background: color-mix(in srgb, var(--error-color, #db4437) 20%, transparent);
    }
    .sw.no_mop_area {
      border: 1.5px solid var(--info-color, #039be5);
      background: color-mix(in srgb, var(--info-color, #039be5) 20%, transparent);
    }
    .sw.virtual_wall {
      height: 3px;
      background: var(--error-color, #db4437);
    }
    .sw.carpet {
      background: repeating-linear-gradient(45deg, color-mix(in srgb, var(--primary-text-color) 55%, transparent) 0 1px, transparent 1px 4px);
    }
    .sw.ramp {
      border: 1px solid var(--accent-color, #ff9800);
      background: repeating-linear-gradient(-45deg, var(--accent-color, #ff9800) 0 1px, transparent 1px 5px);
    }
    .sw.threshold {
      height: 3px;
      background: repeating-linear-gradient(90deg, var(--primary-text-color) 0 3px, transparent 3px 5px);
    }
    .sw.curtain {
      height: 3px;
      background: repeating-linear-gradient(90deg, var(--purple-color, #926bc7) 0 6px, transparent 6px 9px);
    }
    .sw.obstacle {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--warning-color, #ffa600);
    }
    .map-btn {
      position: absolute;
      right: 8px;
      top: 8px;
      min-height: 36px;
      border: 0;
      border-radius: 18px;
      padding: 0 14px 0 10px;
      background: var(--card-background-color);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
      font-size: 13px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 4px;
      --mdc-icon-size: 18px;
    }
    .startbar {
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: var(--mvh-fill);
      border-radius: 12px;
      padding: 12px;
    }
    .summary {
      display: flex;
      align-items: baseline;
      gap: 8px;
      min-width: 0;
    }
    .summary b {
      font-weight: 500;
      white-space: nowrap;
    }
    .summary span {
      flex: 1;
      font-size: 12px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .text-btn {
      border: 0;
      background: transparent;
      color: var(--primary-color);
      font-size: 12px;
      font-weight: 500;
      padding: 4px;
    }
    .row {
      display: flex;
      gap: 8px;
      align-items: stretch;
    }
    .row .seg {
      flex: 1;
    }
    .spacer {
      flex: 1;
    }
    .start {
      min-width: 96px;
      min-height: 46px;
      border: 0;
      border-radius: 10px;
      background: var(--primary-color);
      color: var(--mvh-on-primary);
      font-size: 15px;
      font-weight: 700;
      padding: 0 16px;
    }
    .start[disabled] {
      opacity: 0.45;
      cursor: default;
    }
    .options-toggle {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 32px;
      border: 0;
      background: transparent;
      padding: 0;
      font-size: 12px;
      color: var(--secondary-text-color);
      text-align: left;
    }
    .options-toggle span {
      flex: 1;
    }
    .options-toggle b {
      color: var(--primary-color);
      font-weight: 500;
    }
    .options {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .opt {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .opt > span {
      width: 64px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .opt .seg {
      flex: 1;
    }
    .controls {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
      grid-auto-flow: column;
      gap: 6px;
    }
    .ctl {
      min-height: 52px;
      border: 0;
      border-radius: 10px;
      background: var(--mvh-fill);
      font-size: 11px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      --mdc-icon-size: 20px;
    }
    .links {
      border-top: 1px solid var(--divider-color);
    }
    .link {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 48px;
      border: 0;
      background: transparent;
      padding: 0;
      text-align: left;
      font-size: 14px;
    }
    .link > span:first-child {
      flex: 1;
    }
    .hint {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .warn {
      color: var(--warning-color, #ffa600);
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
    .back {
      width: 44px;
      height: 44px;
      border: 0;
      border-radius: 10px;
      background: var(--mvh-fill);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    h3 {
      margin: 8px 0 0;
      font-size: 13px;
      font-weight: 500;
      color: var(--primary-color);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .rowline {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 48px;
      border-bottom: 1px solid var(--divider-color);
      font-size: 14px;
    }
    .rowline input[type="range"] {
      width: 50%;
      accent-color: var(--primary-color);
    }
    .small-btn {
      min-height: 36px;
      padding: 0 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: transparent;
      font-size: 12px;
    }
    .cons {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .cons-main {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .cons-top {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
    }
    .bar {
      height: 6px;
      border-radius: 3px;
      background: var(--mvh-fill-2);
    }
    .bar > div {
      height: 6px;
      border-radius: 3px;
      background: var(--success-color, #43a047);
    }
    .bar > div.low {
      background: var(--warning-color, #ffa600);
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .stats > div {
      background: var(--mvh-fill);
      border-radius: 10px;
      padding: 8px 10px;
      display: flex;
      flex-direction: column;
    }
    .stats span {
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .note {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin: 0;
    }
  `;function _e(a,i){let t=Math.max(10,Math.min(100,Math.round(a/10)*10));return i==="charging"?t===100?"mdi:battery-charging-100":`mdi:battery-charging-${t}`:t===100?"mdi:battery":`mdi:battery-${t}`}var ve={robot:"Robot",title:"Title (optional)",rotate:"Rotate map",mirror_x:"Mirror left\u2013right",mirror_y:"Mirror up\u2013down",animations:"Animate the robot and dock status"},W=class extends M{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return h``;let t=[{name:"robot",selector:{select:{mode:"dropdown",options:this._robots.map(e=>({value:e.entry_id,label:e.name}))}}},{name:"title",selector:{text:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:[{value:"0",label:"No rotation"},{value:"90",label:"90\xB0 clockwise"},{value:"180",label:"180\xB0"},{value:"270",label:"90\xB0 counter-clockwise"}]}}},{type:"grid",name:"",schema:[{name:"mirror_x",selector:{boolean:{}}},{name:"mirror_y",selector:{boolean:{}}}]},{name:"animations",selector:{boolean:{}}}];return h`
      <ha-form
        .hass=${this.hass}
        .data=${{...this._config,rotate:String(this._config.rotate??0),animations:this._config.animations!==!1}}
        .schema=${t}
        .computeLabel=${e=>ve[e.name]??e.name}
        @value-changed=${this._changed}
      ></ha-form>
      ${this._robots.length===0?h`<p>No robots found. Set one up under Settings › Devices & services › Add integration › MQTT Vacuum Hub.</p>`:""}
    `}_changed(t){let e={...t.detail.value},s=Number(e.rotate)||0;s?e.rotate=s:delete e.rotate;for(let o of["title","mirror_x","mirror_y"])e[o]||delete e[o];e.animations!==!1&&delete e.animations;let n=e;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:n},bubbles:!0,composed:!0}))}};W.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}},W.styles=F`
    p {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `;var xe="0.1.0";customElements.get("mqtt-vacuum-card")||customElements.define("mqtt-vacuum-card",Y);customElements.get("mqtt-vacuum-card-editor")||customElements.define("mqtt-vacuum-card-editor",W);var dt=window;dt.customCards=dt.customCards||[];dt.customCards.some(a=>a.type==="mqtt-vacuum-card")||dt.customCards.push({type:"mqtt-vacuum-card",name:"MQTT Vacuum card",description:"Live map of a Valetudo robot: tap rooms to clean them.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});console.info(`%c MQTT-VACUUM-HUB %c ${xe} `,"color:#fff;background:#03a9f4;font-weight:700","");
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
