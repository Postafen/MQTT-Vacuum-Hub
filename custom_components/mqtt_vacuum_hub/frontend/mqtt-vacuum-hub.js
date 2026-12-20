var st=globalThis,nt=st.ShadowRoot&&(st.ShadyCSS===void 0||st.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,wt=Symbol(),Ut=new WeakMap,F=class{constructor(i,t,e){if(this._$cssResult$=!0,e!==wt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(nt&&i===void 0){let e=t!==void 0&&t.length===1;e&&(i=Ut.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),e&&Ut.set(t,i))}return i}toString(){return this.cssText}},It=a=>new F(typeof a=="string"?a:a+"",void 0,wt),Z=(a,...i)=>{let t=a.length===1?a[0]:i.reduce((e,r,s)=>e+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+a[s+1],a[0]);return new F(t,a,wt)},Nt=(a,i)=>{if(nt)a.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let e=document.createElement("style"),r=st.litNonce;r!==void 0&&e.setAttribute("nonce",r),e.textContent=t.cssText,a.appendChild(e)}},kt=nt?a=>a:a=>a instanceof CSSStyleSheet?(i=>{let t="";for(let e of i.cssRules)t+=e.cssText;return It(t)})(a):a;var{is:ce,defineProperty:pe,getOwnPropertyDescriptor:de,getOwnPropertyNames:he,getOwnPropertySymbols:ue,getPrototypeOf:me}=Object,at=globalThis,Bt=at.trustedTypes,ge=Bt?Bt.emptyScript:"",fe=at.reactiveElementPolyfillSupport,K=(a,i)=>a,At={toAttribute(a,i){switch(i){case Boolean:a=a?ge:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,i){let t=a;switch(i){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},jt=(a,i)=>!ce(a,i),Vt={attribute:!0,type:String,converter:At,reflect:!1,useDefault:!1,hasChanged:jt};Symbol.metadata??=Symbol("metadata"),at.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=Vt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let e=Symbol(),r=this.getPropertyDescriptor(i,e,t);r!==void 0&&pe(this.prototype,i,r)}}static getPropertyDescriptor(i,t,e){let{get:r,set:s}=de(this.prototype,i)??{get(){return this[t]},set(n){this[t]=n}};return{get:r,set(n){let o=r?.call(this);s?.call(this,n),this.requestUpdate(i,o,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Vt}static _$Ei(){if(this.hasOwnProperty(K("elementProperties")))return;let i=me(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(K("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(K("properties"))){let t=this.properties,e=[...he(t),...ue(t)];for(let r of e)this.createProperty(r,t[r])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[e,r]of t)this.elementProperties.set(e,r)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let r=this._$Eu(t,e);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let e=new Set(i.flat(1/0).reverse());for(let r of e)t.unshift(kt(r))}else i!==void 0&&t.push(kt(i));return t}static _$Eu(i,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(i.set(e,this[e]),delete this[e]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Nt(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,e){this._$AK(i,e)}_$ET(i,t){let e=this.constructor.elementProperties.get(i),r=this.constructor._$Eu(i,e);if(r!==void 0&&e.reflect===!0){let s=(e.converter?.toAttribute!==void 0?e.converter:At).toAttribute(t,e.type);this._$Em=i,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(i,t){let e=this.constructor,r=e._$Eh.get(i);if(r!==void 0&&this._$Em!==r){let s=e.getPropertyOptions(r),n=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:At;this._$Em=r;let o=n.fromAttribute(t,s.type);this[r]=o??this._$Ej?.get(r)??o,this._$Em=null}}requestUpdate(i,t,e,r=!1,s){if(i!==void 0){let n=this.constructor;if(r===!1&&(s=this[i]),e??=n.getPropertyOptions(i),!((e.hasChanged??jt)(s,t)||e.useDefault&&e.reflect&&s===this._$Ej?.get(i)&&!this.hasAttribute(n._$Eu(i,e))))return;this.C(i,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:e,reflect:r,wrapped:s},n){e&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,n??t??this[i]),s!==!0||n!==void 0)||(this._$AL.has(i)||(this.hasUpdated||e||(t=void 0),this._$AL.set(i,t)),r===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[r,s]of e){let{wrapped:n}=s,o=this[r];n!==!0||this._$AL.has(r)||o===void 0||this.C(r,void 0,s,o)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw i=!1,this._$EM(),e}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[K("elementProperties")]=new Map,R[K("finalized")]=new Map,fe?.({ReactiveElement:R}),(at.reactiveElementVersions??=[]).push("2.1.2");var zt=globalThis,Yt=a=>a,lt=zt.trustedTypes,Wt=lt?lt.createPolicy("lit-html",{createHTML:a=>a}):void 0,Ct="$lit$",O=`lit$${Math.random().toFixed(9).slice(2)}$`,Mt="?"+O,be=`<${Mt}>`,U=document,J=()=>U.createComment(""),tt=a=>a===null||typeof a!="object"&&typeof a!="function",Et=Array.isArray,Kt=a=>Et(a)||typeof a?.[Symbol.iterator]=="function",St=`[ 	
\f\r]`,Q=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qt=/-->/g,Xt=/>/g,D=RegExp(`>|${St}(?:([^\\s"'>=/]+)(${St}*=${St}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Gt=/'/g,Ft=/"/g,Qt=/^(?:script|style|textarea|title)$/i,Tt=a=>(i,...t)=>({_$litType$:a,strings:i,values:t}),d=Tt(1),Re=Tt(2),Oe=Tt(3),I=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),Zt=new WeakMap,H=U.createTreeWalker(U,129);function Jt(a,i){if(!Et(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Wt!==void 0?Wt.createHTML(i):i}var te=(a,i)=>{let t=a.length-1,e=[],r,s=i===2?"<svg>":i===3?"<math>":"",n=Q;for(let o=0;o<t;o++){let l=a[o],p,h,u=-1,v=0;for(;v<l.length&&(n.lastIndex=v,h=n.exec(l),h!==null);)v=n.lastIndex,n===Q?h[1]==="!--"?n=qt:h[1]!==void 0?n=Xt:h[2]!==void 0?(Qt.test(h[2])&&(r=RegExp("</"+h[2],"g")),n=D):h[3]!==void 0&&(n=D):n===D?h[0]===">"?(n=r??Q,u=-1):h[1]===void 0?u=-2:(u=n.lastIndex-h[2].length,p=h[1],n=h[3]===void 0?D:h[3]==='"'?Ft:Gt):n===Ft||n===Gt?n=D:n===qt||n===Xt?n=Q:(n=D,r=void 0);let f=n===D&&a[o+1].startsWith("/>")?" ":"";s+=n===Q?l+be:u>=0?(e.push(p),l.slice(0,u)+Ct+l.slice(u)+O+f):l+O+(u===-2?o:f)}return[Jt(a,s+(a[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),e]},et=class a{constructor({strings:i,_$litType$:t},e){let r;this.parts=[];let s=0,n=0,o=i.length-1,l=this.parts,[p,h]=te(i,t);if(this.el=a.createElement(p,e),H.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(r=H.nextNode())!==null&&l.length<o;){if(r.nodeType===1){if(r.hasAttributes())for(let u of r.getAttributeNames())if(u.endsWith(Ct)){let v=h[n++],f=r.getAttribute(u).split(O),w=/([.?@])?(.*)/.exec(v);l.push({type:1,index:s,name:w[2],strings:f,ctor:w[1]==="."?pt:w[1]==="?"?dt:w[1]==="@"?ht:B}),r.removeAttribute(u)}else u.startsWith(O)&&(l.push({type:6,index:s}),r.removeAttribute(u));if(Qt.test(r.tagName)){let u=r.textContent.split(O),v=u.length-1;if(v>0){r.textContent=lt?lt.emptyScript:"";for(let f=0;f<v;f++)r.append(u[f],J()),H.nextNode(),l.push({type:2,index:++s});r.append(u[v],J())}}}else if(r.nodeType===8)if(r.data===Mt)l.push({type:2,index:s});else{let u=-1;for(;(u=r.data.indexOf(O,u+1))!==-1;)l.push({type:7,index:s}),u+=O.length-1}s++}}static createElement(i,t){let e=U.createElement("template");return e.innerHTML=i,e}};function N(a,i,t=a,e){if(i===I)return i;let r=e!==void 0?t._$Co?.[e]:t._$Cl,s=tt(i)?void 0:i._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(a),r._$AT(a,t,e)),e!==void 0?(t._$Co??=[])[e]=r:t._$Cl=r),r!==void 0&&(i=N(a,r._$AS(a,i.values),r,e)),i}var ct=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:e}=this._$AD,r=(i?.creationScope??U).importNode(t,!0);H.currentNode=r;let s=H.nextNode(),n=0,o=0,l=e[0];for(;l!==void 0;){if(n===l.index){let p;l.type===2?p=new j(s,s.nextSibling,this,i):l.type===1?p=new l.ctor(s,l.name,l.strings,this,i):l.type===6&&(p=new ut(s,this,i)),this._$AV.push(p),l=e[++o]}n!==l?.index&&(s=H.nextNode(),n++)}return H.currentNode=U,r}p(i){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(i,e,t),t+=e.strings.length-2):e._$AI(i[t])),t++}},j=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,e,r){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=e,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=N(this,i,t),tt(i)?i===m||i==null||i===""?(this._$AH!==m&&this._$AR(),this._$AH=m):i!==this._$AH&&i!==I&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Kt(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==m&&tt(this._$AH)?this._$AA.nextSibling.data=i:this.T(U.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:e}=i,r=typeof e=="number"?this._$AC(i):(e.el===void 0&&(e.el=et.createElement(Jt(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===r)this._$AH.p(t);else{let s=new ct(r,this),n=s.u(this.options);s.p(t),this.T(n),this._$AH=s}}_$AC(i){let t=Zt.get(i.strings);return t===void 0&&Zt.set(i.strings,t=new et(i)),t}k(i){Et(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,r=0;for(let s of i)r===t.length?t.push(e=new a(this.O(J()),this.O(J()),this,this.options)):e=t[r],e._$AI(s),r++;r<t.length&&(this._$AR(e&&e._$AB.nextSibling,r),t.length=r)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let e=Yt(i).nextSibling;Yt(i).remove(),i=e}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},B=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,e,r,s){this.type=1,this._$AH=m,this._$AN=void 0,this.element=i,this.name=t,this._$AM=r,this.options=s,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=m}_$AI(i,t=this,e,r){let s=this.strings,n=!1;if(s===void 0)i=N(this,i,t,0),n=!tt(i)||i!==this._$AH&&i!==I,n&&(this._$AH=i);else{let o=i,l,p;for(i=s[0],l=0;l<s.length-1;l++)p=N(this,o[e+l],t,l),p===I&&(p=this._$AH[l]),n||=!tt(p)||p!==this._$AH[l],p===m?i=m:i!==m&&(i+=(p??"")+s[l+1]),this._$AH[l]=p}n&&!r&&this.j(i)}j(i){i===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},pt=class extends B{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===m?void 0:i}},dt=class extends B{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==m)}},ht=class extends B{constructor(i,t,e,r,s){super(i,t,e,r,s),this.type=5}_$AI(i,t=this){if((i=N(this,i,t,0)??m)===I)return;let e=this._$AH,r=i===m&&e!==m||i.capture!==e.capture||i.once!==e.once||i.passive!==e.passive,s=i!==m&&(e===m||r);r&&this.element.removeEventListener(this.name,this,e),s&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},ut=class{constructor(i,t,e){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(i){N(this,i)}},ee={M:Ct,P:O,A:Mt,C:1,L:te,R:ct,D:Kt,V:N,I:j,H:B,N:dt,U:ht,B:pt,F:ut},_e=zt.litHtmlPolyfillSupport;_e?.(et,j),(zt.litHtmlVersions??=[]).push("3.3.3");var ie=(a,i,t)=>{let e=t?.renderBefore??i,r=e._$litPart$;if(r===void 0){let s=t?.renderBefore??null;e._$litPart$=r=new j(i.insertBefore(J(),s),s,void 0,t??{})}return r._$AI(a),r};var Pt=globalThis,E=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=ie(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};E._$litElement$=!0,E.finalized=!0,Pt.litElementHydrateSupport?.({LitElement:E});var ve=Pt.litElementPolyfillSupport;ve?.({LitElement:E});(Pt.litElementVersions??=[]).push("4.2.2");var re=a=>(...i)=>({_$litDirective$:a,values:i}),mt=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,t,e){this._$Ct=i,this._$AM=t,this._$Ci=e}_$AS(i,t){return this.update(i,t)}update(i,t){return this.render(...t)}};var{I:Fe}=ee;var xe={},oe=(a,i=xe)=>a._$AH=i;var se=re(class extends mt{constructor(){super(...arguments),this.key=m}render(a,i){return this.key=a,i}update(a,[i,t]){return i!==this.key&&(oe(a),this.key=i),t}});var ye=["no_go_area","no_mop_area","virtual_wall","carpet","ramp","threshold","curtain","obstacle"];var gt=class{constructor(i,t={}){this.minX=0;this.minY=0;this.w=1;this.h=1;this.rows=new Map;this.segOrder=[];this.scale=1;this.m=[1,0,0,0,1,0];this.vw=1;this.vh=1;this.offX=0;this.offY=0;this.map=i;let e=1/0,r=1/0,s=-1/0,n=-1/0;for(let x of i.layers){let b=x.pixels;for(let P=0;P<b.length;P+=3){let z=b[P],A=b[P+1],L=b[P+2];if(z<e&&(e=z),z+L-1>s&&(s=z+L-1),A<r&&(r=A),A>n&&(n=A),x.type==="segment"&&x.segmentId!=null){let V=this.rows.get(A);V||this.rows.set(A,V=[]),V.push({x0:z,x1:z+L-1,seg:String(x.segmentId)})}}x.type==="segment"&&x.segmentId!=null&&this.segOrder.push(String(x.segmentId))}isFinite(e)||(e=r=0,s=n=1),this.minX=e-4,this.minY=r-4,this.w=s-e+1+4*2,this.h=n-r+1+4*2;let[o,l,p]=[1,0,-this.minX],[h,u,v]=[0,1,-this.minY],f=this.w,w=this.h;t.mirrorX&&([o,l,p]=[-o,-l,f-p]),t.mirrorY&&([h,u,v]=[-h,-u,w-v]);let T=t.rotate??0;T===90?([o,l,p,h,u,v]=[-h,-u,w-v,o,l,p],[f,w]=[w,f]):T===180?[o,l,p,h,u,v]=[-o,-l,f-p,-h,-u,w-v]:T===270&&([o,l,p,h,u,v]=[h,u,v,-o,-l,f-p],[f,w]=[w,f]),this.m=[o,l,p,h,u,v],this.vw=f,this.vh=w}entityScreen(i){let t=this.map.entities.find(r=>r.type===i);if(!t||t.points.length<2)return null;let e=this.pixelSize;return this.toScreen(t.points[0]/e,t.points[1]/e)}features(){let i=new Set(this.map.entities.map(t=>t.type));return ye.filter(t=>i.has(t))}get aspect(){return this.vh/this.vw}get pixelSize(){return this.map.pixelSize||5}draw(i,t,e,r,s){let n=window.devicePixelRatio||1;i.width=Math.round(t*n),i.height=Math.round(e*n);let o=i.getContext("2d");if(!o)return;this.scale=Math.min(t/this.vw,e/this.vh);let l=(t-this.vw*this.scale)/2,p=(e-this.vh*this.scale)/2;this.offX=l,this.offY=p,o.setTransform(n,0,0,n,0,0),o.clearRect(0,0,t,e),o.save();let[h,u,v,f,w,T]=this.m,x=this.scale;o.transform(x*h,x*f,x*u,x*w,l+x*v,p+x*T);let b=1/this.scale,P=(c,g)=>{o.fillStyle=g,o.beginPath();for(let _=0;_<c.length;_+=3)o.rect(c[_],c[_+1],c[_+2]+b*.2,1+b*.2);o.fill()};for(let c of this.map.layers)c.type==="floor"&&P(c.pixels,r.floor);for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null)continue;let g=String(c.segmentId),_=s.selected.includes(g),$=this.segOrder.indexOf(g);P(c.pixels,_?r.selected:r.rooms[$%r.rooms.length])}for(let c of this.map.layers)c.type==="wall"&&P(c.pixels,r.wall);let z=this.pixelSize,A=c=>{let g=[];for(let _=0;_+1<c.length;_+=2)g.push([c[_]/z,c[_+1]/z]);return g},L=(c,g,_)=>{let $=A(c);$.length<3||(o.beginPath(),$.forEach(([y,k],S)=>S?o.lineTo(y,k):o.moveTo(y,k)),o.closePath(),o.fillStyle=_,o.fill(),o.lineWidth=1.5*b,o.strokeStyle=g,o.stroke())},V=(c,g,_,$)=>{let y=A(c);if(y.length<3)return;let k=y.map(M=>M[0]),S=y.map(M=>M[1]),[G,ae,rt,ot]=[Math.min(...k),Math.max(...k),Math.min(...S),Math.max(...S)];o.save(),o.beginPath(),y.forEach(([M,Ht],le)=>le?o.lineTo(M,Ht):o.moveTo(M,Ht)),o.closePath(),o.fillStyle=C(g,.12),o.fill(),o.clip(),o.beginPath();let Dt=ae-G+(ot-rt);for(let M=-Dt;M<=Dt;M+=_*b)o.moveTo(G+M,$>0?rt:ot),o.lineTo(G+M+(ot-rt),$>0?ot:rt);o.lineWidth=1.2*b,o.strokeStyle=C(g,.55),o.stroke(),o.restore()},X=(c,g,_,$=[])=>{let y=A(c);y.length<2||(o.beginPath(),y.forEach(([k,S],G)=>G?o.lineTo(k,S):o.moveTo(k,S)),o.setLineDash($.map(k=>k*b)),o.lineWidth=_*b,o.strokeStyle=g,o.lineJoin="round",o.stroke(),o.setLineDash([]))},yt=null,$t=null;for(let c of this.map.entities)switch(c.type){case"path":X(c.points,r.path,1);break;case"predicted_path":X(c.points,r.path,1,[4,4]);break;case"no_go_area":L(c.points,r.noGo,C(r.noGo,.18));break;case"no_mop_area":L(c.points,r.noMop,C(r.noMop,.18));break;case"active_zone":L(c.points,r.primary,C(r.primary,.15));break;case"virtual_wall":X(c.points,r.noGo,2.5);break;case"carpet":V(c.points,r.carpet,5,1);break;case"ramp":V(c.points,r.ramp,7,-1),L(c.points,r.ramp,"transparent");break;case"threshold":X(c.points,r.threshold,3,[3,2]);break;case"curtain":X(c.points,r.curtain,2.5,[6,3]);break;case"obstacle":{let[g,_]=A(c.points)[0]??[];g!=null&&(o.beginPath(),o.arc(g,_,4*b,0,Math.PI*2),o.fillStyle=r.warn,o.fill(),o.lineWidth=1.5*b,o.strokeStyle=r.robot,o.stroke());break}case"charger_location":$t=A(c.points)[0]??null;break;case"robot_position":{let g=A(c.points)[0];g&&(yt={x:g[0],y:g[1],angle:c.angle??0});break}}for(let c of[...s.zones,...s.draftZone?[s.draftZone]:[]]){let[g,_,$,y]=c.map(k=>k/z);o.fillStyle=C(r.primary,.18),o.fillRect(Math.min(g,$),Math.min(_,y),Math.abs($-g),Math.abs(y-_)),o.setLineDash([5*b,4*b]),o.lineWidth=2*b,o.strokeStyle=r.primary,o.strokeRect(Math.min(g,$),Math.min(_,y),Math.abs($-g),Math.abs(y-_)),o.setLineDash([])}if($t){let[c,g]=$t;o.beginPath(),o.roundRect(c-6*b,g-6*b,12*b,12*b,3*b),o.fillStyle=r.labelBg,o.fill(),o.lineWidth=1.5*b,o.strokeStyle=r.text,o.stroke(),o.beginPath(),o.moveTo(c+1*b,g-4*b),o.lineTo(c-2.5*b,g+.5*b),o.lineTo(c+.5*b,g+.5*b),o.lineTo(c-1*b,g+4*b),o.strokeStyle=r.primary,o.stroke()}if(yt){let{x:c,y:g,angle:_}=yt;o.save(),o.translate(c,g),o.rotate((_-90)*Math.PI/180),o.beginPath(),o.arc(0,0,8*b,0,Math.PI*2),o.fillStyle=r.robot,o.fill(),o.lineWidth=3*b,o.strokeStyle=r.primary,o.stroke(),o.beginPath(),o.moveTo(3*b,0),o.lineTo(7*b,0),o.lineWidth=2*b,o.stroke(),o.restore()}if(o.restore(),s.target){let[c,g]=this.toScreen(s.target[0]/z,s.target[1]/z);o.beginPath(),o.moveTo(c,g),o.arc(c,g-14,7,Math.PI*.8,Math.PI*2.2),o.closePath(),o.fillStyle=r.primary,o.fill(),o.beginPath(),o.arc(c,g-14,2.8,0,Math.PI*2),o.fillStyle=r.robot,o.fill()}o.textAlign="center",o.textBaseline="middle";for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null||c.mid[0]==null)continue;let g=String(c.segmentId),_=s.labels[g]??c.name??"",[$,y]=this.toScreen(c.mid[0]+.5,c.mid[1]+.5),k=s.selected.indexOf(g);if(_){o.font="500 12px Roboto, system-ui, sans-serif";let S=o.measureText(_).width;o.fillStyle=r.labelBg,o.beginPath(),o.roundRect($-S/2-6,y-10,S+12,20,10),o.fill(),o.fillStyle=r.text,o.fillText(_,$,y+.5)}if(k>=0){let S=$+(_?o.measureText(_).width/2+12:0);o.beginPath(),o.arc(S,y-10,10,0,Math.PI*2),o.fillStyle=r.primary,o.fill(),o.fillStyle=r.robot,o.font="700 11px Roboto, sans-serif",o.fillText(String(k+1),S,y-9.5)}}}toScreen(i,t){let[e,r,s,n,o,l]=this.m;return[this.offX+(e*i+r*t+s)*this.scale,this.offY+(n*i+o*t+l)*this.scale]}toPixel(i,t){let[e,r,s,n,o,l]=this.m,p=(i-this.offX)/this.scale-s,h=(t-this.offY)/this.scale-l,u=e*o-r*n;return[(o*p-r*h)/u,(-n*p+e*h)/u]}toCm(i,t){let[e,r]=this.toPixel(i,t);return[Math.round(e*this.pixelSize),Math.round(r*this.pixelSize)]}segmentAt(i,t){let[e,r]=this.toPixel(i,t),s=Math.floor(r),n=Math.floor(e);for(let o of[0,-1,1,-2,2]){let l=this.rows.get(s+o);if(l)for(let p of[0,-1,1,-2,2]){let h=l.find(u=>n+p>=u.x0&&n+p<=u.x1);if(h)return h.seg}}return null}};function C(a,i){let t=a.trim();if(t.startsWith("#")){let r=t.slice(1);r.length===3&&(r=r.split("").map(n=>n+n).join(""));let s=parseInt(r.slice(0,6),16);return`rgba(${s>>16&255}, ${s>>8&255}, ${s&255}, ${i})`}let e=t.match(/rgba?\(([^)]+)\)/);if(e){let[r,s,n]=e[1].split(",").map(o=>o.trim());return`rgba(${r}, ${s}, ${n}, ${i})`}return t}var $e={off:"Off",min:"Min",low:"Low",medium:"Medium",high:"High",max:"Max",turbo:"Turbo",vacuum:"Vacuum",mop:"Mop",vacuum_and_mop:"Both",vacuum_then_mop:"Vacuum, then mop",lift:"Lift mop",avoid:"Avoid"};function Y(a){return a?$e[a]??a.charAt(0).toUpperCase()+a.slice(1).replace(/_/g," "):"\u2013"}var we={docked:"Docked",idle:"Idle",cleaning:"Cleaning",returning:"Returning to dock",paused:"Paused",error:"Error",manual_control:"Manual control",moving:"Moving"};function Rt(a){return a?we[a]??a:"Unknown"}var ne={emptying:"Emptying dustbin",cleaning:"Washing mops",drying:"Drying mops",pause:"Paused",error:"Dock error"};function it(a){return a&&ne[a]?ne[a]:null}function ft(a){if(a==null)return"\u2013";if(a<60)return`${a} min`;let i=Math.floor(a/60);return i<100&&a%60?`${i} h ${a%60} min`:`${i} h`}var bt="OperationModeControlCapability",Ot="FanSpeedControlCapability",Lt="WaterUsageControlCapability",ke=["vacuum","mop","vacuum_and_mop"],Ae=["cleaning","moving","returning"],W=class extends E{constructor(){super(...arguments);this._mode="rooms";this._selected=[];this._zones=[];this._draft=null;this._target=null;this._iterations=1;this._thenMop=!1;this._optionsOpen=!1;this._moreOpen=!1;this._layout="";this._zoneDrag=null;this._pointer=null;this._onDown=t=>{if(!this._view)return;let[e,r]=this._pos(t);if(this._pointer={id:t.pointerId,x:e,y:r,moved:!1},this._mode==="zone"&&t.pointerType!=="touch"){t.currentTarget.setPointerCapture(t.pointerId);let[s,n]=this._view.toCm(e,r);this._draft=[s,n,s,n]}};this._onMove=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,r]=this._pos(t);if(Math.hypot(e-this._pointer.x,r-this._pointer.y)>6&&(this._pointer.moved=!0),this._mode==="zone"&&this._draft){let[s,n]=this._view.toCm(e,r);this._draft=[this._draft[0],this._draft[1],s,n]}};this._onUp=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,r]=this._pos(t),s=this._pointer.moved;if(this._pointer=null,this._mode==="zone"){let o=this._draft;this._draft=null,o&&s&&Math.abs(o[2]-o[0])>20&&Math.abs(o[3]-o[1])>20&&this._zones.length<5&&(this._zones=[...this._zones,o]);return}if(s)return;if(this._mode==="goto"){this._target=this._view.toCm(e,r);return}let n=this._view.segmentAt(e,r);n&&(this._selected=this._selected.includes(n)?this._selected.filter(o=>o!==n):[...this._selected,n])}}static getConfigElement(){return document.createElement("mqtt-vacuum-card-editor")}static getStubConfig(){return{type:"custom:mqtt-vacuum-card"}}setConfig(t){this._config={...t},this._subscribedTo&&t.robot&&t.robot!==this._subscribedTo&&this._unsubscribe()}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe(),this._resize?.disconnect(),this._resize=void 0}updated(t){if(t.has("hass")&&this._subscribe(),(t.has("_map")||t.has("_config"))&&(this._view=this._map?new gt(this._map,{rotate:Number(this._config?.rotate)||0,mirrorX:!!this._config?.mirror_x,mirrorY:!!this._config?.mirror_y}):void 0),this._drawMap(),t.has("_moreOpen")){let r=this.renderRoot.querySelector("dialog.more");r&&this._moreOpen&&!r.open&&(r.classList.remove("closing"),r.showModal()),r&&!this._moreOpen&&r.open&&this._animateClose(r)}let e=this.renderRoot.querySelector(".map-wrap");e&&!this._resize&&(this._resize=new ResizeObserver(()=>this._drawMap()),this._resize.observe(e))}async _subscribe(){if(!this.hass||!this._config||this._unsub||!this.isConnected)return;let t=this._config.robot;if(!t){try{t=(await this.hass.callWS({type:"mqtt_vacuum_hub/robots"}))[0]?.entry_id}catch{this._error="The MQTT Vacuum Hub integration isn't set up yet.";return}if(!t){this._error="No robots set up yet. Add one under Settings \u203A Devices & services.";return}}this._unsub||(this._subscribedTo=t,this._unsub=this.hass.connection.subscribeMessage(e=>this._onEvent(e),{type:"mqtt_vacuum_hub/subscribe",entry_id:t}),this._unsub.catch(e=>{this._error=e?.message??"Robot not found",this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._subscribedTo=void 0}_onEvent(t){if(t.removed){this._error="This robot was removed.";return}if(this._error=void 0,t.info&&(this._info=t.info),t.map!==void 0&&(this._map=t.map),t.state){let e=!this._state;if(this._state=t.state,e){let r=t.state.presets,s=r[bt]?.value??void 0;this._thenMop=s==="vacuum_then_mop",this._op=s==="vacuum_then_mop"?"vacuum_and_mop":s,this._fan=r[Ot]?.value??void 0,this._water=r[Lt]?.value??void 0}}}async _send(t,e={}){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/command",entry_id:this._info.entry_id,command:t,params:e})}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${r?.message??r}`},bubbles:!0,composed:!0}))}}_has(t){return this._state?.capabilities.includes(t)??!1}_roomName(t){return this._info?.area_names[t]??this._state?.segments[t]??`Room ${t}`}get _running(){return Ae.includes(this._state?.status??"")}_cleanParams(){let t={iterations:this._iterations};return this._op&&(t.operation_mode=this._op==="vacuum_and_mop"&&this._thenMop?"vacuum_then_mop":this._op),this._fan&&(t.fan_speed=this._fan),this._water&&this._op!=="vacuum"&&(t.water_usage=this._water),t}async _start(){let t=this._state?.status;if(this._running&&t!=="returning")return this._send("operation",{operation:"PAUSE"});if(t==="paused")return this._send("operation",{operation:"START"});if(this._mode==="goto"){if(!this._target)return;await this._send("go_to",{x:this._target[0],y:this._target[1]}),this._target=null;return}if(this._mode==="zone"){if(!this._zones.length)return;await this._send("clean_zones",{zones:this._zones,...this._cleanParams()}),this._zones=[];return}if(this._selected.length){await this._send("clean_segments",{segment_ids:this._selected,custom_order:!0,...this._cleanParams()}),this._selected=[];return}let e=this._cleanParams();e.operation_mode&&await this._send("set_preset",{capability:bt,value:e.operation_mode}),e.fan_speed&&await this._send("set_preset",{capability:Ot,value:e.fan_speed}),e.water_usage&&await this._send("set_preset",{capability:Lt,value:e.water_usage}),await this._send("operation",{operation:"START"})}_colors(){let t=getComputedStyle(this),e=(n,o)=>t.getPropertyValue(n).trim()||o,r=e("--primary-text-color","#212121"),s=e("--primary-color","#03a9f4");return{floor:C(r,.07),wall:C(r,.55),rooms:["rgba(100, 140, 230, 0.38)","rgba(110, 190, 120, 0.38)","rgba(230, 120, 165, 0.38)","rgba(230, 180, 70, 0.38)"],selected:C(s,.55),text:r,labelBg:e("--card-background-color","#fff"),primary:s,path:C(r,.6),noGo:e("--error-color","#db4437"),noMop:e("--info-color","#039be5"),warn:e("--warning-color","#ffa600"),robot:e("--card-background-color","#fff"),carpet:r,ramp:e("--accent-color","#ff9800"),threshold:C(r,.75),curtain:e("--purple-color","#926bc7")}}_drawMap(){let t=this.renderRoot.querySelector("canvas.map"),e=this.renderRoot.querySelector(".map-wrap");if(!t||!e||!this._view)return;let r=e.clientWidth,s=e.clientHeight;if(!r||!s)return;let n={};for(let l of Object.keys(this._state?.segments??{}))n[l]=this._roomName(l);this._view.draw(t,r,s,this._colors(),{selected:this._mode==="rooms"?this._selected:[],labels:n,zones:[],draftZone:this._draft,target:this._mode==="goto"?this._target:null});let o=`${r}x${s}`;o!==this._layout&&(this._layout=o)}_animateClose(t){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){t.close();return}t.classList.add("closing");let e=()=>{t.classList.remove("closing"),this._moreOpen||t.close()};t.addEventListener("animationend",e,{once:!0}),setTimeout(()=>t.open&&t.classList.contains("closing")&&e(),400)}_zoneRect(t){let e=this._view,r=e.pixelSize,[s,n]=e.toScreen(t[0]/r,t[1]/r),[o,l]=e.toScreen(t[2]/r,t[3]/r);return{left:Math.min(s,o),top:Math.min(n,l),width:Math.abs(o-s),height:Math.abs(l-n)}}_wrapPos(t){let e=this.renderRoot.querySelector(".map-wrap").getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}_zoneDown(t,e,r,s){if(!this._view)return;t.stopPropagation(),t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId);let n=this._zones[e],o=this._zoneRect(n),l={tl:[o.left+o.width,o.top+o.height],tr:[o.left,o.top+o.height],bl:[o.left+o.width,o.top],br:[o.left,o.top]},[p,h]=this._wrapPos(t);this._zoneDrag={i:e,kind:r,id:t.pointerId,start:this._view.toCm(p,h),orig:[...n],fixed:s?this._view.toCm(...l[s]):[0,0]}}_zoneMove(t){let e=this._zoneDrag;if(!e||t.pointerId!==e.id||!this._view)return;let[r,s]=this._view.toCm(...this._wrapPos(t)),n;if(e.kind==="move"){let o=r-e.start[0],l=s-e.start[1];n=[e.orig[0]+o,e.orig[1]+l,e.orig[2]+o,e.orig[3]+l]}else if(n=[e.fixed[0],e.fixed[1],r,s],Math.abs(n[2]-n[0])<25||Math.abs(n[3]-n[1])<25)return;this._zones=this._zones.map((o,l)=>l===e.i?n:o)}_zoneUp(t){this._zoneDrag&&t.pointerId===this._zoneDrag.id&&(this._zoneDrag=null)}_addZone(){if(!this._view||this._zones.length>=5)return;let t=this.renderRoot.querySelector(".map-wrap");if(!t)return;let e=t.clientWidth,r=t.clientHeight,s=Math.min(e,r)*.15,n=this._zones.length*18,[o,l]=this._view.toCm(e/2-s+n,r/2-s+n),[p,h]=this._view.toCm(e/2+s+n,r/2+s+n);this._zones=[...this._zones,[o,l,p,h]]}_renderZones(){return this._mode!=="zone"||!this._view||!this._layout?m:this._zones.map((t,e)=>{let r=this._zoneRect(t),s=n=>d`<div class="handle ${n}" @pointerdown=${o=>this._zoneDown(o,e,"resize",n)}></div>`;return d`<div
        class="zone-box"
        style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px"
        @pointerdown=${n=>this._zoneDown(n,e,"move")}
        @pointermove=${n=>this._zoneMove(n)}
        @pointerup=${n=>this._zoneUp(n)}
        @pointercancel=${n=>this._zoneUp(n)}
      >
        <span class="zone-label">${e+1}</span>
        ${s("tl")}${s("tr")}${s("bl")}${s("br")}
        <button
          class="zone-del ${r.top<44?"below":""}"
          aria-label="Delete zone ${e+1}"
          @pointerdown=${n=>n.stopPropagation()}
          @click=${()=>this._zones=this._zones.filter((n,o)=>o!==e)}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>`})}_pos(t){let e=t.currentTarget.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}render(){return this._error?d`<ha-card><div class="msg">${this._error}</div></ha-card>`:!this._state||!this._info?d`<ha-card><div class="msg">Connecting to robot…</div></ha-card>`:d`<ha-card>${this._renderMain()}</ha-card>
      <dialog
        class="more"
        aria-label="${this._info.name}: dock, consumables and settings"
        @close=${()=>this._moreOpen=!1}
        @cancel=${t=>{t.preventDefault(),this._moreOpen=!1}}
        @click=${t=>{t.target===t.currentTarget&&(this._moreOpen=!1)}}
      >
        <div class="dialog-body">${this._moreOpen?this._renderMore():m}</div>
      </dialog>`}_renderHeader(){let t=this._state,e=this._running,r=it(t.dock_status),s=Rt(t.status);return t.status==="error"&&t.error?s=t.error:e&&t.current.area!=null?s+=` \xB7 ${(t.current.area/1e4).toFixed(1)} m\xB2 \xB7 ${ft(Math.round((t.current.time??0)/60))}`:r&&(s+=` \xB7 ${r.toLowerCase()}`),d`
      <div class="header">
        <div class="icon"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div>
        <div class="title">
          <div class="name">${this._config?.title??this._info.name}</div>
          <div class="sub">${t.online?s:"Offline"}</div>
        </div>
        <div class="right">
          <div class="right-top">
          ${this._consChip()}
          ${t.battery!=null?d`<div class="battery"><ha-icon icon=${Se(t.battery,t.battery_status)}></ha-icon>${t.battery}%</div>`:m}
          </div>
        </div>
      </div>
    `}_renderMain(){let t=this._state,e=[["rooms","Rooms","MapSegmentationCapability"]];this._has("ZoneCleaningCapability")&&e.push(["zone","Zone","ZoneCleaningCapability"]),this._has("GoToLocationCapability")&&e.push(["goto","Go to","GoToLocationCapability"]);let r=this._view?Math.min(1.25,Math.max(.5,this._view.aspect)):.7;return d`
      ${this._renderHeader()}
      ${e.length>1?d`<div class="seg">
            ${e.map(([s,n])=>d`<button class=${this._mode===s?"on":""} @click=${()=>this._setMode(s)}>${n}</button>`)}
          </div>`:m}
      <div class="map-wrap" style="aspect-ratio: 1 / ${r}">
        ${this._map?d`<canvas
              class="map ${this._mode}"
              role="img"
              aria-label="Map of ${this._info.name}. Tap rooms to select them."
              @pointerdown=${this._onDown}
              @pointermove=${this._onMove}
              @pointerup=${this._onUp}
              @pointercancel=${()=>(this._pointer=null,this._draft=null)}
            ></canvas>`:d`<div class="msg">Waiting for the map…</div>`}
        ${this._renderBadges()}
        ${this._renderZones()}
        ${this._mode==="zone"&&this._map&&this._zones.length<5?d`<button class="map-btn" @click=${()=>this._addZone()}>
              <ha-icon icon="mdi:plus"></ha-icon>Add zone
            </button>`:m}
      </div>
      ${this._renderLegend()}
      ${this._renderStartBar()} ${this._renderTiles()}
    `}_robotBadge(){let t=this._state;switch(t.status){case"cleaning":{let e=t.presets[bt]?.value??"vacuum";return e==="mop"?"mop":e==="vacuum_and_mop"||e==="vacuum_then_mop"?"both":"vacuum"}case"returning":return"returning";case"paused":return"paused";case"error":return"error";case"manual_control":return"manual";case"moving":return"moving";case"docked":case"idle":return t.battery_status==="charging"&&(t.battery??100)<100?"charging":"sleeping"}return null}_dockBadge(){switch(this._state.dock_status){case"emptying":return"emptying";case"cleaning":return"washing";case"drying":return"drying";case"error":return"dock-error"}return null}_renderBadges(){if(this._config?.animations===!1||!this._view||!this._layout||!this._state)return m;let t={charging:"mdi:lightning-bolt",vacuum:"mdi:fan",mop:"mdi:water",returning:"mdi:home-import-outline",paused:"mdi:pause",error:"mdi:alert",manual:"mdi:gamepad-variant-outline",moving:"mdi:navigation-variant",emptying:"mdi:arrow-collapse-down",washing:"mdi:water",drying:"mdi:heat-wave","dock-error":"mdi:alert"},e={charging:"Charging",sleeping:"Resting",vacuum:"Vacuuming",mop:"Mopping",both:"Vacuuming and mopping",returning:"Going home",paused:"Paused",error:"Error",manual:"Manual control",moving:"Moving",emptying:"Emptying dustbin",washing:"Washing mops",drying:"Drying mops","dock-error":"Dock error"},r=(p,h,u)=>{let v=p==="sleeping"?d`<span class="z z1">z</span><span class="z z2">z</span><span class="z z3">Z</span>`:p==="both"?d`<ha-icon class="i-vacuum" icon="mdi:fan"></ha-icon><ha-icon class="i-drop" icon="mdi:water"></ha-icon>`:p==="washing"?d`<ha-icon icon="mdi:water"></ha-icon><span class="bubble b1"></span><span class="bubble b2"></span>`:d`<ha-icon icon=${t[p]}></ha-icon>`,[f,w]=this._layout.split("x").map(Number),T=u==="left"?h[0]-34:h[0]+8,x=h[1]-40;return T=Math.max(4,Math.min(f-30,T)),x<4&&(x=h[1]+14),x=Math.min(w-30,x),d`<div
        class="badge ${p}"
        style="left:${T}px;top:${x}px"
        role="img"
        aria-label=${e[p]}
        title=${e[p]}
      >
        ${v}
      </div>`},s=this._view.entityScreen("robot_position"),n=this._view.entityScreen("charger_location"),o=this._robotBadge(),l=this._dockBadge();return d`${s&&o?r(o,s,"left"):m}${n&&l?r(l,n,"right"):m}`}_renderLegend(){let t=this._view?.features()??[];if(!t.length)return m;let e={no_go_area:"No-go zone",no_mop_area:"No-mop zone",virtual_wall:"Virtual wall",carpet:"Carpet",ramp:"Ramp",threshold:"Threshold",curtain:"Curtain",obstacle:"Obstacle"};return d`<div class="legend">
      ${t.map(r=>d`<span><i class="sw ${r}"></i>${e[r]}</span>`)}
    </div>`}_setMode(t){this._mode=t,this._draft=null}_summary(){return this._mode==="zone"?this._zones.length?[`${this._zones.length} zone${this._zones.length>1?"s":""}`,"drag a zone to move it, its corners to resize"]:["No zone yet","tap Add zone, or drag on the map with a mouse"]:this._mode==="goto"?this._target?["Go to point","tap to move the pin"]:["Go to point","tap the map to place a pin"]:this._selected.length?[`${this._selected.length} room${this._selected.length>1?"s":""}`,this._selected.map(t=>this._roomName(t)).join(" \u2192 ")]:["Whole home","or tap rooms on the map"]}_renderStartBar(){let t=this._state,e=t.presets[bt],r=e?ke.filter(f=>e.options.includes(f)):[],[s,n]=this._summary(),o="Start";this._running&&t.status!=="returning"?o="Pause":t.status==="paused"?o="Resume":this._mode==="goto"&&(o="Go");let l=this._running||t.status==="paused",p=o!=="Start"&&o!=="Go"?!0:this._mode==="zone"?this._zones.length>0:this._mode==="goto"?!!this._target:!0,h=t.presets[Ot],u=t.presets[Lt],v=[h&&this._fan?`${Y(this._fan)} suction`:null,u&&this._water&&this._op!=="vacuum"?`${Y(this._water)} water`:null,`${this._iterations}\xD7`].filter(Boolean).join(" \xB7 ");return d`
      <div class="startbar">
        <div class="summary"><b>${s}</b><span>${n}</span>
          ${this._selected.length&&this._mode==="rooms"?d`<button class="text-btn" @click=${()=>this._selected=[]}>Clear</button>`:m}
        </div>
        <div class="row">
          ${r.length>1?d`<div class="seg inner">
                ${r.map(f=>d`<button class=${this._op===f?"on":""} @click=${()=>this._op=f}>${Y(f)}</button>`)}
              </div>`:d`<div class="spacer"></div>`}
          <button class="start" ?disabled=${!p} @click=${this._start}>
            ${se(o,d`<span class="start-label">${o}</span>`)}
          </button>
          <div class="stop-wrap ${l?"show":""}" ?inert=${!l}>
            <button class="stop" aria-label="Stop" title="Stop" @click=${()=>this._send("operation",{operation:"STOP"})}>
              <ha-icon icon="mdi:stop"></ha-icon>
            </button>
          </div>
        </div>
        <button class="options-toggle" aria-expanded=${this._optionsOpen?"true":"false"} @click=${()=>this._optionsOpen=!this._optionsOpen}>
          <span>${v}</span><b>${this._optionsOpen?"Hide":"Options"}</b>
        </button>
        <div class="options-wrap ${this._optionsOpen?"open":""}" ?inert=${!this._optionsOpen}>
          <div class="options">
              ${h?this._optRow("Suction",h.options,this._fan,f=>this._fan=f):m}
              ${u&&this._op!=="vacuum"?this._optRow("Water",u.options,this._water,f=>this._water=f):m}
              ${this._optRow("Passes",["1","2","3"],String(this._iterations),f=>this._iterations=Number(f),f=>`${f}\xD7`)}
              ${e?.options.includes("vacuum_then_mop")&&this._op==="vacuum_and_mop"?this._optRow("Order",["together","then"],this._thenMop?"then":"together",f=>this._thenMop=f==="then",f=>f==="then"?"Vacuum first, then mop":"Together"):m}
            </div>
        </div>
      </div>
    `}_optRow(t,e,r,s,n=Y){return d`<div class="opt">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(o=>d`<button class=${r===o?"on":""} @click=${()=>s(o)}>${n(o)}</button>`)}
      </div>
    </div>`}_renderControls(){let t=(e,r,s,n=!0)=>n?d`<button class="ctl" @click=${s}><ha-icon icon=${e}></ha-icon><span>${r}</span></button>`:m;return d`<div class="controls">
      ${t("mdi:stop","Stop",()=>this._send("operation",{operation:"STOP"}))}
      ${t("mdi:home-import-outline","Dock",()=>this._send("operation",{operation:"HOME"}))}
      ${t("mdi:map-marker-question-outline","Locate",()=>this._send("locate"),this._has("LocateCapability"))}
      ${t("mdi:delete-empty-outline","Empty bin",()=>this._send("empty_dock"),this._has("AutoEmptyDockManualTriggerCapability"))}
    </div>`}_worstConsumable(){let e=Object.values(this._state.consumables).map(r=>({...r,pct:vt(r)})).filter(r=>r.pct!=null).sort((r,s)=>r.pct-s.pct)[0];return!e||e.pct>=_t?null:{name:e.name,pct:e.pct,bad:e.pct<=0}}_consChip(){let t=this._worstConsumable();return t?d`<button
      class="cons-chip ${t.bad?"bad":"warn"}"
      title=${t.bad?`${t.name} needs replacing`:`${t.name} ${t.pct}% left`}
      aria-label=${t.bad?`${t.name} needs replacing`:`${t.name} ${t.pct}% left`}
      @click=${()=>this._moreOpen=!0}
    >
      <ha-icon icon="mdi:alert-circle-outline"></ha-icon>${t.name}
    </button>`:m}_renderTiles(){let t=this._state,r=Object.values(t.consumables).map(p=>({...p,pct:vt(p)})).filter(p=>p.pct!=null).sort((p,h)=>p.pct-h.pct)[0],s="All good",n="";r&&r.pct<=0?(s=`${r.name}: replace`,n="bad"):r&&r.pct<_t&&(s=`${r.name} ${r.pct}%`,n="warn");let o=this._has("AutoEmptyDockManualTriggerCapability")||!!t.dock_status,l=it(t.dock_status)??"Idle";return d`<div class="bottom-row">
      <button class="icon-btn" aria-label="Send to dock" title="Send to dock" @click=${()=>this._send("operation",{operation:"HOME"})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      ${this._has("LocateCapability")?d`<button class="icon-btn" aria-label="Locate robot" title="Locate robot" @click=${()=>this._send("locate")}>
            <ha-icon icon="mdi:map-marker-question-outline"></ha-icon>
          </button>`:m}
      <span class="spacer"></span>
      <button class="icon-btn" aria-label="Dock, consumables and settings" title="Dock, consumables and settings" @click=${()=>this._moreOpen=!0}>
        <ha-icon icon="mdi:cog-outline"></ha-icon>
      </button>
    </div>`}_moreHint(){let t=this._state,r=Object.values(t.consumables).map(s=>({...s,pct:vt(s)})).filter(s=>s.pct!=null).sort((s,n)=>s.pct-n.pct)[0];return r&&r.pct<=0?d`<span class="bad"><ha-icon icon="mdi:alert-circle"></ha-icon>${r.name} needs replacing</span>`:r&&r.pct<_t?d`<span class="warn">${r.name} ${r.pct}%</span>`:it(t.dock_status)??""}_renderMore(){let t=this._state,e=[["CarpetModeControlCapability","Carpet boost"],["ObstacleAvoidanceControlCapability","Obstacle avoidance"],["PetObstacleAvoidanceControlCapability","Pet waste detection"],["KeyLockCapability","Child lock"]],r=Object.entries(t.consumables);return d`
      <div class="header">
        <div class="title"><div class="name">${this._info.name}</div><div class="sub">${Rt(t.status)}</div></div>
        <button class="close" aria-label="Close" @click=${()=>this._moreOpen=!1}><ha-icon icon="mdi:close"></ha-icon></button>
      </div>

      ${this._has("AutoEmptyDockManualTriggerCapability")||t.dock_status?d`<h3 id="sec-dock">Dock</h3>
            <div class="rowline"><span>Status</span><span class="muted">${it(t.dock_status)??"Idle"}</span></div>
            ${this._has("AutoEmptyDockManualTriggerCapability")?d`<div class="rowline"><span>Empty the dustbin now</span><button class="small-btn" @click=${()=>this._send("empty_dock")}>Empty</button></div>`:m}`:m}

      ${r.length?d`<h3 id="sec-consumables">Consumables</h3>
            ${r.map(([s,n])=>{let o=vt(n),l=(n.value??1)<=0||o===0,p=o!=null?o<_t:(n.value??0)<600,h=n.unit==="%"?`${n.value??"\u2013"}%`:o!=null?`${o}% \xB7 ${ft(n.value)}`:ft(n.value);return d`<div class="cons">
                <div class="cons-main">
                  <div class="cons-top">
                    <span>${n.name}</span>
                    ${l?d`<ha-icon class="cons-alert" icon="mdi:alert-circle" title="Needs replacing" aria-label="Needs replacing"></ha-icon>`:m}
                    <span class="cons-val ${l?"bad":p?"warn":"muted"}">${h}</span>
                  </div>
                  ${o!=null?d`<div class="bar"><div class=${p?"low":""} style="width:${Math.max(0,Math.min(100,o))}%"></div></div>`:m}
                </div>
                <button class="small-btn" @click=${()=>this._confirmReset(s,n.name)}>Reset</button>
              </div>`})}`:m}

      <h3 id="sec-settings">Robot settings</h3>
      ${t.carpet_sensor_mode?this._settingSeg("On carpets",t.carpet_sensor_mode.options,t.carpet_sensor_mode.value,s=>this._send("set_carpet_sensor_mode",{value:s})):m}
      ${e.filter(([s])=>s in t.toggles).map(([s,n])=>d`<div class="rowline">
            <span>${n}</span>
            <ha-switch .checked=${t.toggles[s]} @change=${o=>this._send("set_toggle",{capability:s,value:o.target.checked})}></ha-switch>
          </div>`)}
      ${t.volume!=null?d`<div class="rowline">
            <span>Volume</span>
            <input type="range" min="0" max="100" .value=${String(t.volume)} aria-label="Volume"
              @change=${s=>this._send("set_volume",{value:Number(s.target.value)})} />
          </div>`:m}
      ${t.total.count!=null?d`<h3>Totals</h3>
            <div class="stats">
              <div><span>Area</span><b>${t.total.area!=null?Math.round(t.total.area/1e4):"\u2013"} m²</b></div>
              <div><span>Cleanups</span><b>${t.total.count}</b></div>
              <div><span>Run time</span><b>${t.total.time!=null?Math.round(t.total.time/3600):"\u2013"} h</b></div>
            </div>`:m}
      ${this._info.has_rest?m:d`<p class="note">Mop washing and drying, wash temperature and more need the robot's address. Add it in the integration's settings.</p>`}
    `}_settingSeg(t,e,r,s){return d`<div class="rowline">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(n=>d`<button class=${r===n?"on":""} @click=${()=>s(n)}>${Y(n)}</button>`)}
      </div>
    </div>`}_confirmReset(t,e){confirm(`Reset ${e}? Do this after replacing or cleaning it.`)&&this._send("reset_consumable",{consumable:t})}};W.properties={hass:{attribute:!1},_config:{state:!0},_info:{state:!0},_state:{state:!0},_map:{state:!0},_error:{state:!0},_mode:{state:!0},_selected:{state:!0},_zones:{state:!0},_draft:{state:!0},_target:{state:!0},_op:{state:!0},_fan:{state:!0},_water:{state:!0},_iterations:{state:!0},_thenMop:{state:!0},_optionsOpen:{state:!0},_moreOpen:{state:!0},_layout:{state:!0}},W.styles=Z`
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
    .right-top {
      display: flex;
      align-items: center;
      gap: 6px;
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
      overflow-y: auto;
      overscroll-behavior: contain;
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
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      color: var(--primary-color);
      --mdc-icon-size: 20px;
      /* no background: a thin outline in the card colour keeps it readable on any room */
      filter: drop-shadow(0 0 1px var(--card-background-color, #fff))
        drop-shadow(0 0 1px var(--card-background-color, #fff))
        drop-shadow(0 0 2px var(--card-background-color, #fff));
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
      font-size: 10px;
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
      font-size: 16px;
      left: 3px;
      top: -1px;
      animation-delay: 2s;
    }
    .badge.vacuum ha-icon,
    .badge.both .i-vacuum {
      animation: spin 1.2s linear infinite;
    }
    .badge.both .i-vacuum {
      --mdc-icon-size: 18px;
      margin-right: -4px;
    }
    .badge.both .i-drop {
      --mdc-icon-size: 13px;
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
        transform: scale(1.25);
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
    .cons-chip {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      border: 0;
      border-radius: 999px;
      padding: 2px 8px 2px 5px;
      font-size: 11px;
      font-weight: 500;
      max-width: 120px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      --mdc-icon-size: 14px;
    }
    .cons-chip.warn {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
      color: var(--warning-color, #ffa600);
    }
    .cons-chip.bad {
      background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
      color: var(--error-color, #db4437);
    }
    .bottom-row .spacer {
      flex: 1;
    }
    .bottom-row {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: -2px;
    }
    .icon-btn {
      flex-shrink: 0;
      width: 40px;
      height: 40px;
      border: 0;
      border-radius: 10px;
      background: var(--mvh-fill);
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 20px;
    }
    .icon-btn:hover {
      background: var(--mvh-fill-2);
    }
    .start {
      overflow: hidden;
    }
    .start-label {
      display: inline-block;
      animation: label-in 0.25s cubic-bezier(0.2, 0, 0, 1);
    }
    @keyframes label-in {
      from {
        opacity: 0;
        transform: translateY(60%);
      }
    }
    .stop-wrap {
      display: flex;
      width: 0;
      margin-left: -8px; /* cancels the row gap while hidden */
      opacity: 0;
      transform: scale(0.6);
      overflow: hidden;
      transition: width 0.25s cubic-bezier(0.2, 0, 0, 1), margin-left 0.25s cubic-bezier(0.2, 0, 0, 1),
        opacity 0.2s ease, transform 0.25s cubic-bezier(0.2, 0, 0, 1);
    }
    .stop-wrap.show {
      width: 46px;
      margin-left: 0;
      opacity: 1;
      transform: scale(1);
    }
    @media (prefers-reduced-motion: reduce) {
      .start-label {
        animation: none;
      }
      .stop-wrap {
        transition: none;
      }
    }
    .stop {
      flex-shrink: 0;
      width: 46px;
      min-height: 46px;
      border: 0;
      border-radius: 10px;
      background: var(--card-background-color);
      color: var(--error-color, #db4437);
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 22px;
    }
    .more-row {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 14px;
      min-height: 40px;
      padding: 0 4px 0 8px;
      border: 0;
      background: transparent;
      color: var(--secondary-text-color);
      font-size: 12px;
      text-align: left;
      --mdc-icon-size: 16px;
    }
    .more-row:hover {
      color: var(--primary-text-color);
    }
    .mi {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mi.warn {
      color: var(--warning-color, #ffa600);
    }
    .mi.bad {
      color: var(--error-color, #db4437);
    }
    .mi-end {
      margin-left: auto;
      display: inline-flex;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
      gap: 8px;
    }
    .tile {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 60px;
      padding: 10px;
      border: 0;
      border-radius: 12px;
      background: var(--mvh-fill);
      text-align: left;
      overflow: hidden;
      transition: background 0.15s ease;
    }
    .tile:hover {
      background: var(--mvh-fill-2);
    }
    .tile-icon {
      flex-shrink: 0;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--primary-color) 15%, transparent);
      color: var(--primary-color);
      --mdc-icon-size: 20px;
    }
    .tile.busy .tile-icon {
      animation: tile-glow 2s ease-in-out infinite;
    }
    .tile.t-warn .tile-icon {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent);
      color: var(--warning-color, #ffa600);
    }
    .tile.t-bad .tile-icon {
      background: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
      color: var(--error-color, #db4437);
    }
    .tile-text {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .tile-text b {
      font-size: 13px;
      font-weight: 500;
    }
    .tile-text > span {
      font-size: 11px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tile-bar {
      position: absolute;
      left: 10px;
      right: 10px;
      bottom: 6px;
      height: 3px;
      border-radius: 2px;
      background: var(--mvh-fill-2);
    }
    .tile-bar i {
      display: block;
      height: 3px;
      border-radius: 2px;
      background: var(--success-color, #43a047);
    }
    .tile-bar i.warn {
      background: var(--warning-color, #ffa600);
    }
    .tile-bar i.bad {
      background: var(--error-color, #db4437);
    }
    @keyframes tile-glow {
      50% {
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary-color) 20%, transparent);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .tile.busy .tile-icon {
        animation: none;
      }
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
      align-items: center;
      gap: 6px;
      font-size: 13px;
    }
    .cons-top > span:first-child {
      flex: 1;
    }
    .cons-alert {
      color: var(--error-color, #db4437);
      --mdc-icon-size: 16px;
    }
    .bad {
      color: var(--error-color, #db4437);
      display: inline-flex;
      align-items: center;
      gap: 4px;
      --mdc-icon-size: 16px;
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
  `;var _t=15;function vt(a){return a.value==null?null:a.unit==="%"?Math.max(0,Math.round(a.value)):a.max?Math.max(0,Math.min(100,Math.round(a.value/a.max*100))):null}function Se(a,i){let t=Math.max(10,Math.min(100,Math.round(a/10)*10));return i==="charging"?t===100?"mdi:battery-charging-100":`mdi:battery-charging-${t}`:t===100?"mdi:battery":`mdi:battery-${t}`}var ze={robot:"Robot",title:"Title (optional)",rotate:"Rotate map",mirror_x:"Mirror left\u2013right",mirror_y:"Mirror up\u2013down",animations:"Animate the robot and dock status"},q=class extends E{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return d``;let t=[{name:"robot",selector:{select:{mode:"dropdown",options:this._robots.map(e=>({value:e.entry_id,label:e.name}))}}},{name:"title",selector:{text:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:[{value:"0",label:"No rotation"},{value:"90",label:"90\xB0 clockwise"},{value:"180",label:"180\xB0"},{value:"270",label:"90\xB0 counter-clockwise"}]}}},{type:"grid",name:"",schema:[{name:"mirror_x",selector:{boolean:{}}},{name:"mirror_y",selector:{boolean:{}}}]},{name:"animations",selector:{boolean:{}}}];return d`
      <ha-form
        .hass=${this.hass}
        .data=${{...this._config,rotate:String(this._config.rotate??0),animations:this._config.animations!==!1}}
        .schema=${t}
        .computeLabel=${e=>ze[e.name]??e.name}
        @value-changed=${this._changed}
      ></ha-form>
      ${this._robots.length===0?d`<p>No robots found. Set one up under Settings › Devices & services › Add integration › MQTT Vacuum Hub.</p>`:""}
    `}_changed(t){let e={...t.detail.value},r=Number(e.rotate)||0;r?e.rotate=r:delete e.rotate;for(let n of["title","mirror_x","mirror_y"])e[n]||delete e[n];e.animations!==!1&&delete e.animations;let s=e;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:s},bubbles:!0,composed:!0}))}};q.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}},q.styles=Z`
    p {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `;var Ce="0.1.0";customElements.get("mqtt-vacuum-card")||customElements.define("mqtt-vacuum-card",W);customElements.get("mqtt-vacuum-card-editor")||customElements.define("mqtt-vacuum-card-editor",q);var xt=window;xt.customCards=xt.customCards||[];xt.customCards.some(a=>a.type==="mqtt-vacuum-card")||xt.customCards.push({type:"mqtt-vacuum-card",name:"MQTT Vacuum card",description:"Live map of a Valetudo robot: tap rooms to clean them.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});console.info(`%c MQTT-VACUUM-HUB %c ${Ce} `,"color:#fff;background:#03a9f4;font-weight:700","");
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

lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
