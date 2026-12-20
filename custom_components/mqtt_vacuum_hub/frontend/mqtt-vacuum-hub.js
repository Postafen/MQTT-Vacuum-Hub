var J=globalThis,tt=J.ShadowRoot&&(J.ShadyCSS===void 0||J.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ct=Symbol(),Ct=new WeakMap,W=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==ct)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(tt&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=Ct.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&Ct.set(t,e))}return e}toString(){return this.cssText}},kt=a=>new W(typeof a=="string"?a:a+"",void 0,ct),Y=(a,...e)=>{let t=a.length===1?a[0]:e.reduce((s,i,o)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[o+1],a[0]);return new W(t,a,ct)},Et=(a,e)=>{if(tt)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=J.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,a.appendChild(s)}},ht=tt?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return kt(t)})(a):a;var{is:Yt,defineProperty:Xt,getOwnPropertyDescriptor:Gt,getOwnPropertyNames:Zt,getOwnPropertySymbols:Ft,getPrototypeOf:Kt}=Object,et=globalThis,Mt=et.trustedTypes,Qt=Mt?Mt.emptyScript:"",Jt=et.reactiveElementPolyfillSupport,X=(a,e)=>a,pt={toAttribute(a,e){switch(e){case Boolean:a=a?Qt:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Pt=(a,e)=>!Yt(a,e),zt={attribute:!0,type:String,converter:pt,reflect:!1,useDefault:!1,hasChanged:Pt};Symbol.metadata??=Symbol("metadata"),et.litPropertyMetadata??=new WeakMap;var z=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=zt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&Xt(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:o}=Gt(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let r=i?.call(this);o?.call(this,n),this.requestUpdate(e,r,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??zt}static _$Ei(){if(this.hasOwnProperty(X("elementProperties")))return;let e=Kt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(X("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(X("properties"))){let t=this.properties,s=[...Zt(t),...Ft(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(ht(i))}else e!==void 0&&t.push(ht(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Et(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:pt).toAttribute(t,s.type);this._$Em=e,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let o=s.getPropertyOptions(i),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:pt;this._$Em=i;let r=n.fromAttribute(t,o.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(e,t,s,i=!1,o){if(e!==void 0){let n=this.constructor;if(i===!1&&(o=this[e]),s??=n.getPropertyOptions(e),!((s.hasChanged??Pt)(o,t)||s.useDefault&&s.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:o},n){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),o!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,o]of s){let{wrapped:n}=o,r=this[i];n!==!0||this._$AL.has(i)||r===void 0||this.C(i,void 0,o,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};z.elementStyles=[],z.shadowRootOptions={mode:"open"},z[X("elementProperties")]=new Map,z[X("finalized")]=new Map,Jt?.({ReactiveElement:z}),(et.reactiveElementVersions??=[]).push("2.1.2");var bt=globalThis,Rt=a=>a,st=bt.trustedTypes,Tt=st?st.createPolicy("lit-html",{createHTML:a=>a}):void 0,Lt="$lit$",R=`lit$${Math.random().toFixed(9).slice(2)}$`,Nt="?"+R,te=`<${Nt}>`,H=document,Z=()=>H.createComment(""),F=a=>a===null||typeof a!="object"&&typeof a!="function",vt=Array.isArray,ee=a=>vt(a)||typeof a?.[Symbol.iterator]=="function",dt=`[ 	
\f\r]`,G=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ot=/-->/g,Dt=/>/g,D=RegExp(`>|${dt}(?:([^\\s"'>=/]+)(${dt}*=${dt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ut=/'/g,Ht=/"/g,Vt=/^(?:script|style|textarea|title)$/i,yt=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),m=yt(1),ge=yt(2),_e=yt(3),I=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),It=new WeakMap,U=H.createTreeWalker(H,129);function jt(a,e){if(!vt(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Tt!==void 0?Tt.createHTML(e):e}var se=(a,e)=>{let t=a.length-1,s=[],i,o=e===2?"<svg>":e===3?"<math>":"",n=G;for(let r=0;r<t;r++){let l=a[r],p,d,h=-1,u=0;for(;u<l.length&&(n.lastIndex=u,d=n.exec(l),d!==null);)u=n.lastIndex,n===G?d[1]==="!--"?n=Ot:d[1]!==void 0?n=Dt:d[2]!==void 0?(Vt.test(d[2])&&(i=RegExp("</"+d[2],"g")),n=D):d[3]!==void 0&&(n=D):n===D?d[0]===">"?(n=i??G,h=-1):d[1]===void 0?h=-2:(h=n.lastIndex-d[2].length,p=d[1],n=d[3]===void 0?D:d[3]==='"'?Ht:Ut):n===Ht||n===Ut?n=D:n===Ot||n===Dt?n=G:(n=D,i=void 0);let v=n===D&&a[r+1].startsWith("/>")?" ":"";o+=n===G?l+te:h>=0?(s.push(p),l.slice(0,h)+Lt+l.slice(h)+R+v):l+R+(h===-2?r:v)}return[jt(a,o+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},K=class a{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let o=0,n=0,r=e.length-1,l=this.parts,[p,d]=se(e,t);if(this.el=a.createElement(p,s),U.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=U.nextNode())!==null&&l.length<r;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Lt)){let u=d[n++],v=i.getAttribute(h).split(R),y=/([.?@])?(.*)/.exec(u);l.push({type:1,index:o,name:y[2],strings:v,ctor:y[1]==="."?mt:y[1]==="?"?ft:y[1]==="@"?gt:N}),i.removeAttribute(h)}else h.startsWith(R)&&(l.push({type:6,index:o}),i.removeAttribute(h));if(Vt.test(i.tagName)){let h=i.textContent.split(R),u=h.length-1;if(u>0){i.textContent=st?st.emptyScript:"";for(let v=0;v<u;v++)i.append(h[v],Z()),U.nextNode(),l.push({type:2,index:++o});i.append(h[u],Z())}}}else if(i.nodeType===8)if(i.data===Nt)l.push({type:2,index:o});else{let h=-1;for(;(h=i.data.indexOf(R,h+1))!==-1;)l.push({type:7,index:o}),h+=R.length-1}o++}}static createElement(e,t){let s=H.createElement("template");return s.innerHTML=e,s}};function L(a,e,t=a,s){if(e===I)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,o=F(e)?void 0:e._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(a),i._$AT(a,t,s)),s!==void 0?(t._$Co??=[])[s]=i:t._$Cl=i),i!==void 0&&(e=L(a,i._$AS(a,e.values),i,s)),e}var ut=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??H).importNode(t,!0);U.currentNode=i;let o=U.nextNode(),n=0,r=0,l=s[0];for(;l!==void 0;){if(n===l.index){let p;l.type===2?p=new Q(o,o.nextSibling,this,e):l.type===1?p=new l.ctor(o,l.name,l.strings,this,e):l.type===6&&(p=new _t(o,this,e)),this._$AV.push(p),l=s[++r]}n!==l?.index&&(o=U.nextNode(),n++)}return U.currentNode=H,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},Q=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=L(this,e,t),F(e)?e===g||e==null||e===""?(this._$AH!==g&&this._$AR(),this._$AH=g):e!==this._$AH&&e!==I&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):ee(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==g&&F(this._$AH)?this._$AA.nextSibling.data=e:this.T(H.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=K.createElement(jt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let o=new ut(i,this),n=o.u(this.options);o.p(t),this.T(n),this._$AH=o}}_$AC(e){let t=It.get(e.strings);return t===void 0&&It.set(e.strings,t=new K(e)),t}k(e){vt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let o of e)i===t.length?t.push(s=new a(this.O(Z()),this.O(Z()),this,this.options)):s=t[i],s._$AI(o),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=Rt(e).nextSibling;Rt(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},N=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,o){this.type=1,this._$AH=g,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=g}_$AI(e,t=this,s,i){let o=this.strings,n=!1;if(o===void 0)e=L(this,e,t,0),n=!F(e)||e!==this._$AH&&e!==I,n&&(this._$AH=e);else{let r=e,l,p;for(e=o[0],l=0;l<o.length-1;l++)p=L(this,r[s+l],t,l),p===I&&(p=this._$AH[l]),n||=!F(p)||p!==this._$AH[l],p===g?e=g:e!==g&&(e+=(p??"")+o[l+1]),this._$AH[l]=p}n&&!i&&this.j(e)}j(e){e===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},mt=class extends N{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===g?void 0:e}},ft=class extends N{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==g)}},gt=class extends N{constructor(e,t,s,i,o){super(e,t,s,i,o),this.type=5}_$AI(e,t=this){if((e=L(this,e,t,0)??g)===I)return;let s=this._$AH,i=e===g&&s!==g||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,o=e!==g&&(s===g||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},_t=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){L(this,e)}};var ie=bt.litHtmlPolyfillSupport;ie?.(K,Q),(bt.litHtmlVersions??=[]).push("3.3.3");var Bt=(a,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let o=t?.renderBefore??null;s._$litPart$=i=new Q(e.insertBefore(Z(),o),o,void 0,t??{})}return i._$AI(a),i};var xt=globalThis,E=class extends z{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Bt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};E._$litElement$=!0,E.finalized=!0,xt.litElementHydrateSupport?.({LitElement:E});var re=xt.litElementPolyfillSupport;re?.({LitElement:E});(xt.litElementVersions??=[]).push("4.2.2");var it=class{constructor(e,t={}){this.minX=0;this.minY=0;this.w=1;this.h=1;this.rows=new Map;this.segOrder=[];this.scale=1;this.m=[1,0,0,0,1,0];this.vw=1;this.vh=1;this.offX=0;this.offY=0;this.map=e;let s=1/0,i=1/0,o=-1/0,n=-1/0;for(let w of e.layers){let _=w.pixels;for(let M=0;M<_.length;M+=3){let S=_[M],A=_[M+1],T=_[M+2];if(S<s&&(s=S),S+T-1>o&&(o=S+T-1),A<i&&(i=A),A>n&&(n=A),w.type==="segment"&&w.segmentId!=null){let O=this.rows.get(A);O||this.rows.set(A,O=[]),O.push({x0:S,x1:S+T-1,seg:String(w.segmentId)})}}w.type==="segment"&&w.segmentId!=null&&this.segOrder.push(String(w.segmentId))}isFinite(s)||(s=i=0,o=n=1),this.minX=s-4,this.minY=i-4,this.w=o-s+1+4*2,this.h=n-i+1+4*2;let[r,l,p]=[1,0,-this.minX],[d,h,u]=[0,1,-this.minY],v=this.w,y=this.h;t.mirrorX&&([r,l,p]=[-r,-l,v-p]),t.mirrorY&&([d,h,u]=[-d,-h,y-u]);let q=t.rotate??0;q===90?([r,l,p,d,h,u]=[-d,-h,y-u,r,l,p],[v,y]=[y,v]):q===180?[r,l,p,d,h,u]=[-r,-l,v-p,-d,-h,y-u]:q===270&&([r,l,p,d,h,u]=[d,h,u,-r,-l,v-p],[v,y]=[y,v]),this.m=[r,l,p,d,h,u],this.vw=v,this.vh=y}get aspect(){return this.vh/this.vw}get pixelSize(){return this.map.pixelSize||5}draw(e,t,s,i,o){let n=window.devicePixelRatio||1;e.width=Math.round(t*n),e.height=Math.round(s*n);let r=e.getContext("2d");if(!r)return;this.scale=Math.min(t/this.vw,s/this.vh);let l=(t-this.vw*this.scale)/2,p=(s-this.vh*this.scale)/2;this.offX=l,this.offY=p,r.setTransform(n,0,0,n,0,0),r.clearRect(0,0,t,s),r.save();let[d,h,u,v,y,q]=this.m,w=this.scale;r.transform(w*d,w*v,w*h,w*y,l+w*u,p+w*q);let _=1/this.scale,M=(c,f)=>{r.fillStyle=f,r.beginPath();for(let b=0;b<c.length;b+=3)r.rect(c[b],c[b+1],c[b+2]+_*.2,1+_*.2);r.fill()};for(let c of this.map.layers)c.type==="floor"&&M(c.pixels,i.floor);for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null)continue;let f=String(c.segmentId),b=o.selected.includes(f),x=this.segOrder.indexOf(f);M(c.pixels,b?i.selected:i.rooms[x%i.rooms.length])}for(let c of this.map.layers)c.type==="wall"&&M(c.pixels,i.wall);let S=this.pixelSize,A=c=>{let f=[];for(let b=0;b+1<c.length;b+=2)f.push([c[b]/S,c[b+1]/S]);return f},T=(c,f,b)=>{let x=A(c);x.length<3||(r.beginPath(),x.forEach(([$,C],k)=>k?r.lineTo($,C):r.moveTo($,C)),r.closePath(),r.fillStyle=b,r.fill(),r.lineWidth=1.5*_,r.strokeStyle=f,r.stroke())},O=(c,f,b,x=[])=>{let $=A(c);$.length<2||(r.beginPath(),$.forEach(([C,k],Wt)=>Wt?r.lineTo(C,k):r.moveTo(C,k)),r.setLineDash(x.map(C=>C*_)),r.lineWidth=b*_,r.strokeStyle=f,r.lineJoin="round",r.stroke(),r.setLineDash([]))},at=null,lt=null;for(let c of this.map.entities)switch(c.type){case"path":O(c.points,i.path,1);break;case"predicted_path":O(c.points,i.path,1,[4,4]);break;case"no_go_area":T(c.points,i.noGo,P(i.noGo,.18));break;case"no_mop_area":T(c.points,i.noMop,P(i.noMop,.18));break;case"active_zone":T(c.points,i.primary,P(i.primary,.15));break;case"virtual_wall":O(c.points,i.noGo,2.5);break;case"obstacle":{let[f,b]=A(c.points)[0]??[];f!=null&&(r.beginPath(),r.arc(f,b,3.5*_,0,Math.PI*2),r.fillStyle=i.warn,r.fill());break}case"charger_location":lt=A(c.points)[0]??null;break;case"robot_position":{let f=A(c.points)[0];f&&(at={x:f[0],y:f[1],angle:c.angle??0});break}}for(let c of[...o.zones,...o.draftZone?[o.draftZone]:[]]){let[f,b,x,$]=c.map(C=>C/S);r.fillStyle=P(i.primary,.18),r.fillRect(Math.min(f,x),Math.min(b,$),Math.abs(x-f),Math.abs($-b)),r.setLineDash([5*_,4*_]),r.lineWidth=2*_,r.strokeStyle=i.primary,r.strokeRect(Math.min(f,x),Math.min(b,$),Math.abs(x-f),Math.abs($-b)),r.setLineDash([])}if(lt){let[c,f]=lt;r.beginPath(),r.roundRect(c-6*_,f-6*_,12*_,12*_,3*_),r.fillStyle=i.labelBg,r.fill(),r.lineWidth=1.5*_,r.strokeStyle=i.text,r.stroke(),r.beginPath(),r.moveTo(c+1*_,f-4*_),r.lineTo(c-2.5*_,f+.5*_),r.lineTo(c+.5*_,f+.5*_),r.lineTo(c-1*_,f+4*_),r.strokeStyle=i.primary,r.stroke()}if(at){let{x:c,y:f,angle:b}=at;r.save(),r.translate(c,f),r.rotate((b-90)*Math.PI/180),r.beginPath(),r.arc(0,0,8*_,0,Math.PI*2),r.fillStyle=i.robot,r.fill(),r.lineWidth=3*_,r.strokeStyle=i.primary,r.stroke(),r.beginPath(),r.moveTo(3*_,0),r.lineTo(7*_,0),r.lineWidth=2*_,r.stroke(),r.restore()}if(r.restore(),o.target){let[c,f]=this.toScreen(o.target[0]/S,o.target[1]/S);r.beginPath(),r.moveTo(c,f),r.arc(c,f-14,7,Math.PI*.8,Math.PI*2.2),r.closePath(),r.fillStyle=i.primary,r.fill(),r.beginPath(),r.arc(c,f-14,2.8,0,Math.PI*2),r.fillStyle=i.robot,r.fill()}r.textAlign="center",r.textBaseline="middle";for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null||c.mid[0]==null)continue;let f=String(c.segmentId),b=o.labels[f]??c.name??"",[x,$]=this.toScreen(c.mid[0]+.5,c.mid[1]+.5),C=o.selected.indexOf(f);if(b){r.font="500 12px Roboto, system-ui, sans-serif";let k=r.measureText(b).width;r.fillStyle=i.labelBg,r.beginPath(),r.roundRect(x-k/2-6,$-10,k+12,20,10),r.fill(),r.fillStyle=i.text,r.fillText(b,x,$+.5)}if(C>=0){let k=x+(b?r.measureText(b).width/2+12:0);r.beginPath(),r.arc(k,$-10,10,0,Math.PI*2),r.fillStyle=i.primary,r.fill(),r.fillStyle=i.robot,r.font="700 11px Roboto, sans-serif",r.fillText(String(C+1),k,$-9.5)}}}toScreen(e,t){let[s,i,o,n,r,l]=this.m;return[this.offX+(s*e+i*t+o)*this.scale,this.offY+(n*e+r*t+l)*this.scale]}toPixel(e,t){let[s,i,o,n,r,l]=this.m,p=(e-this.offX)/this.scale-o,d=(t-this.offY)/this.scale-l,h=s*r-i*n;return[(r*p-i*d)/h,(-n*p+s*d)/h]}toCm(e,t){let[s,i]=this.toPixel(e,t);return[Math.round(s*this.pixelSize),Math.round(i*this.pixelSize)]}segmentAt(e,t){let[s,i]=this.toPixel(e,t),o=Math.floor(i),n=Math.floor(s);for(let r of[0,-1,1,-2,2]){let l=this.rows.get(o+r);if(l)for(let p of[0,-1,1,-2,2]){let d=l.find(h=>n+p>=h.x0&&n+p<=h.x1);if(d)return d.seg}}return null}};function P(a,e){let t=a.trim();if(t.startsWith("#")){let i=t.slice(1);i.length===3&&(i=i.split("").map(n=>n+n).join(""));let o=parseInt(i.slice(0,6),16);return`rgba(${o>>16&255}, ${o>>8&255}, ${o&255}, ${e})`}let s=t.match(/rgba?\(([^)]+)\)/);if(s){let[i,o,n]=s[1].split(",").map(r=>r.trim());return`rgba(${i}, ${o}, ${n}, ${e})`}return t}var oe={off:"Off",min:"Min",low:"Low",medium:"Medium",high:"High",max:"Max",turbo:"Turbo",vacuum:"Vacuum",mop:"Mop",vacuum_and_mop:"Both",vacuum_then_mop:"Vacuum, then mop",lift:"Lift mop",avoid:"Avoid"};function V(a){return a?oe[a]??a.charAt(0).toUpperCase()+a.slice(1).replace(/_/g," "):"\u2013"}var ne={docked:"Docked",idle:"Idle",cleaning:"Cleaning",returning:"Returning to dock",paused:"Paused",error:"Error",manual_control:"Manual control",moving:"Moving"};function rt(a){return a?ne[a]??a:"Unknown"}var qt={emptying:"Emptying dustbin",cleaning:"Washing mops",drying:"Drying mops",pause:"Paused",error:"Dock error"};function ot(a){return a&&qt[a]?qt[a]:null}function $t(a){if(a==null)return"\u2013";if(a<60)return`${a} min`;let e=Math.floor(a/60);return e<100?`${e} h ${a%60} min`:`${e} h`}var wt="OperationModeControlCapability",St="FanSpeedControlCapability",At="WaterUsageControlCapability",ae=["vacuum","mop","vacuum_and_mop"],le=["cleaning","moving","returning"],j=class extends E{constructor(){super(...arguments);this._mode="rooms";this._selected=[];this._zones=[];this._draft=null;this._target=null;this._iterations=1;this._thenMop=!1;this._optionsOpen=!1;this._moreOpen=!1;this._layout="";this._zoneDrag=null;this._pointer=null;this._onDown=t=>{if(!this._view)return;let[s,i]=this._pos(t);if(this._pointer={id:t.pointerId,x:s,y:i,moved:!1},this._mode==="zone"){t.currentTarget.setPointerCapture(t.pointerId);let[o,n]=this._view.toCm(s,i);this._draft=[o,n,o,n]}};this._onMove=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[s,i]=this._pos(t);if(Math.hypot(s-this._pointer.x,i-this._pointer.y)>6&&(this._pointer.moved=!0),this._mode==="zone"&&this._draft){let[o,n]=this._view.toCm(s,i);this._draft=[this._draft[0],this._draft[1],o,n]}};this._onUp=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[s,i]=this._pos(t),o=this._pointer.moved;if(this._pointer=null,this._mode==="zone"){let r=this._draft;this._draft=null,r&&o&&Math.abs(r[2]-r[0])>20&&Math.abs(r[3]-r[1])>20&&this._zones.length<5&&(this._zones=[...this._zones,r]);return}if(o)return;if(this._mode==="goto"){this._target=this._view.toCm(s,i);return}let n=this._view.segmentAt(s,i);n&&(this._selected=this._selected.includes(n)?this._selected.filter(r=>r!==n):[...this._selected,n])}}static getConfigElement(){return document.createElement("mqtt-vacuum-card-editor")}static getStubConfig(){return{type:"custom:mqtt-vacuum-card"}}setConfig(t){this._config={...t},this._subscribedTo&&t.robot&&t.robot!==this._subscribedTo&&this._unsubscribe()}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe(),this._resize?.disconnect(),this._resize=void 0}updated(t){if(t.has("hass")&&this._subscribe(),(t.has("_map")||t.has("_config"))&&(this._view=this._map?new it(this._map,{rotate:Number(this._config?.rotate)||0,mirrorX:!!this._config?.mirror_x,mirrorY:!!this._config?.mirror_y}):void 0),this._drawMap(),t.has("_moreOpen")){let i=this.renderRoot.querySelector("dialog.more");i&&this._moreOpen&&!i.open&&i.showModal(),i&&!this._moreOpen&&i.open&&i.close()}let s=this.renderRoot.querySelector(".map-wrap");s&&!this._resize&&(this._resize=new ResizeObserver(()=>this._drawMap()),this._resize.observe(s))}async _subscribe(){if(!this.hass||!this._config||this._unsub||!this.isConnected)return;let t=this._config.robot;if(!t){try{t=(await this.hass.callWS({type:"mqtt_vacuum_hub/robots"}))[0]?.entry_id}catch{this._error="The MQTT Vacuum Hub integration isn't set up yet.";return}if(!t){this._error="No robots set up yet. Add one under Settings \u203A Devices & services.";return}}this._unsub||(this._subscribedTo=t,this._unsub=this.hass.connection.subscribeMessage(s=>this._onEvent(s),{type:"mqtt_vacuum_hub/subscribe",entry_id:t}),this._unsub.catch(s=>{this._error=s?.message??"Robot not found",this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._subscribedTo=void 0}_onEvent(t){if(t.removed){this._error="This robot was removed.";return}if(this._error=void 0,t.info&&(this._info=t.info),t.map!==void 0&&(this._map=t.map),t.state){let s=!this._state;if(this._state=t.state,s){let i=t.state.presets,o=i[wt]?.value??void 0;this._thenMop=o==="vacuum_then_mop",this._op=o==="vacuum_then_mop"?"vacuum_and_mop":o,this._fan=i[St]?.value??void 0,this._water=i[At]?.value??void 0}}}async _send(t,s={}){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/command",entry_id:this._info.entry_id,command:t,params:s})}catch(i){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${i?.message??i}`},bubbles:!0,composed:!0}))}}_has(t){return this._state?.capabilities.includes(t)??!1}_roomName(t){return this._info?.area_names[t]??this._state?.segments[t]??`Room ${t}`}get _running(){return le.includes(this._state?.status??"")}_cleanParams(){let t={iterations:this._iterations};return this._op&&(t.operation_mode=this._op==="vacuum_and_mop"&&this._thenMop?"vacuum_then_mop":this._op),this._fan&&(t.fan_speed=this._fan),this._water&&this._op!=="vacuum"&&(t.water_usage=this._water),t}async _start(){let t=this._state?.status;if(this._running&&t!=="returning")return this._send("operation",{operation:"PAUSE"});if(t==="paused")return this._send("operation",{operation:"START"});if(this._mode==="goto"){if(!this._target)return;await this._send("go_to",{x:this._target[0],y:this._target[1]}),this._target=null;return}if(this._mode==="zone"){if(!this._zones.length)return;await this._send("clean_zones",{zones:this._zones,...this._cleanParams()}),this._zones=[];return}if(this._selected.length){await this._send("clean_segments",{segment_ids:this._selected,custom_order:!0,...this._cleanParams()}),this._selected=[];return}let s=this._cleanParams();s.operation_mode&&await this._send("set_preset",{capability:wt,value:s.operation_mode}),s.fan_speed&&await this._send("set_preset",{capability:St,value:s.fan_speed}),s.water_usage&&await this._send("set_preset",{capability:At,value:s.water_usage}),await this._send("operation",{operation:"START"})}_colors(){let t=getComputedStyle(this),s=(n,r)=>t.getPropertyValue(n).trim()||r,i=s("--primary-text-color","#212121"),o=s("--primary-color","#03a9f4");return{floor:P(i,.07),wall:P(i,.55),rooms:["rgba(100, 140, 230, 0.38)","rgba(110, 190, 120, 0.38)","rgba(230, 120, 165, 0.38)","rgba(230, 180, 70, 0.38)"],selected:P(o,.55),text:i,labelBg:s("--card-background-color","#fff"),primary:o,path:P(i,.6),noGo:s("--error-color","#db4437"),noMop:s("--info-color","#039be5"),warn:s("--warning-color","#ffa600"),robot:s("--card-background-color","#fff")}}_drawMap(){let t=this.renderRoot.querySelector("canvas.map"),s=this.renderRoot.querySelector(".map-wrap");if(!t||!s||!this._view)return;let i=s.clientWidth,o=s.clientHeight;if(!i||!o)return;let n={};for(let l of Object.keys(this._state?.segments??{}))n[l]=this._roomName(l);this._view.draw(t,i,o,this._colors(),{selected:this._mode==="rooms"?this._selected:[],labels:n,zones:[],draftZone:this._draft,target:this._mode==="goto"?this._target:null});let r=`${i}x${o}`;r!==this._layout&&(this._layout=r)}_zoneRect(t){let s=this._view,i=s.pixelSize,[o,n]=s.toScreen(t[0]/i,t[1]/i),[r,l]=s.toScreen(t[2]/i,t[3]/i);return{left:Math.min(o,r),top:Math.min(n,l),width:Math.abs(r-o),height:Math.abs(l-n)}}_wrapPos(t){let s=this.renderRoot.querySelector(".map-wrap").getBoundingClientRect();return[t.clientX-s.left,t.clientY-s.top]}_zoneDown(t,s,i,o){if(!this._view)return;t.stopPropagation(),t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId);let n=this._zones[s],r=this._zoneRect(n),l={tl:[r.left+r.width,r.top+r.height],tr:[r.left,r.top+r.height],bl:[r.left+r.width,r.top],br:[r.left,r.top]},[p,d]=this._wrapPos(t);this._zoneDrag={i:s,kind:i,id:t.pointerId,start:this._view.toCm(p,d),orig:[...n],fixed:o?this._view.toCm(...l[o]):[0,0]}}_zoneMove(t){let s=this._zoneDrag;if(!s||t.pointerId!==s.id||!this._view)return;let[i,o]=this._view.toCm(...this._wrapPos(t)),n;if(s.kind==="move"){let r=i-s.start[0],l=o-s.start[1];n=[s.orig[0]+r,s.orig[1]+l,s.orig[2]+r,s.orig[3]+l]}else if(n=[s.fixed[0],s.fixed[1],i,o],Math.abs(n[2]-n[0])<25||Math.abs(n[3]-n[1])<25)return;this._zones=this._zones.map((r,l)=>l===s.i?n:r)}_zoneUp(t){this._zoneDrag&&t.pointerId===this._zoneDrag.id&&(this._zoneDrag=null)}_renderZones(){return this._mode!=="zone"||!this._view||!this._layout?g:this._zones.map((t,s)=>{let i=this._zoneRect(t),o=n=>m`<div class="handle ${n}" @pointerdown=${r=>this._zoneDown(r,s,"resize",n)}></div>`;return m`<div
        class="zone-box"
        style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px"
        @pointerdown=${n=>this._zoneDown(n,s,"move")}
        @pointermove=${n=>this._zoneMove(n)}
        @pointerup=${n=>this._zoneUp(n)}
        @pointercancel=${n=>this._zoneUp(n)}
      >
        <span class="zone-label">${s+1}</span>
        ${o("tl")}${o("tr")}${o("bl")}${o("br")}
        <button
          class="zone-del ${i.top<44?"below":""}"
          aria-label="Delete zone ${s+1}"
          @pointerdown=${n=>n.stopPropagation()}
          @click=${()=>this._zones=this._zones.filter((n,r)=>r!==s)}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>`})}_pos(t){let s=t.currentTarget.getBoundingClientRect();return[t.clientX-s.left,t.clientY-s.top]}render(){return this._error?m`<ha-card><div class="msg">${this._error}</div></ha-card>`:!this._state||!this._info?m`<ha-card><div class="msg">Connecting to robot…</div></ha-card>`:m`<ha-card>${this._renderMain()}</ha-card>
      <dialog
        class="more"
        aria-label="${this._info.name}: dock, consumables and settings"
        @close=${()=>this._moreOpen=!1}
        @click=${t=>{t.target===t.currentTarget&&(this._moreOpen=!1)}}
      >
        <div class="dialog-body">${this._moreOpen?this._renderMore():g}</div>
      </dialog>`}_renderHeader(){let t=this._state,s=this._running,i=ot(t.dock_status),o=rt(t.status);t.status==="error"&&t.error?o=t.error:s&&t.current.area!=null?o+=` \xB7 ${(t.current.area/1e4).toFixed(1)} m\xB2 \xB7 ${$t(Math.round((t.current.time??0)/60))}`:i&&(o+=` \xB7 ${i.toLowerCase()}`);let n=t.status==="error"?"err":s?"run":t.status==="docked"?"ok":"";return m`
      <div class="header">
        <div class="icon"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div>
        <div class="title">
          <div class="name">${this._config?.title??this._info.name}</div>
          <div class="sub">${t.online?o:"Offline"}</div>
        </div>
        <div class="right">
          ${t.battery!=null?m`<div class="battery"><ha-icon icon=${ce(t.battery,t.battery_status)}></ha-icon>${t.battery}%</div>`:g}
          <div class="pill ${n}">${rt(t.status)}</div>
        </div>
      </div>
    `}_renderMain(){let t=this._state,s=[["rooms","Rooms","MapSegmentationCapability"]];this._has("ZoneCleaningCapability")&&s.push(["zone","Zone","ZoneCleaningCapability"]),this._has("GoToLocationCapability")&&s.push(["goto","Go to","GoToLocationCapability"]);let i=this._view?Math.min(1.25,Math.max(.5,this._view.aspect)):.7;return m`
      ${this._renderHeader()}
      ${s.length>1?m`<div class="seg">
            ${s.map(([o,n])=>m`<button class=${this._mode===o?"on":""} @click=${()=>this._setMode(o)}>${n}</button>`)}
          </div>`:g}
      <div class="map-wrap" style="aspect-ratio: 1 / ${i}">
        ${this._map?m`<canvas
              class="map ${this._mode}"
              role="img"
              aria-label="Map of ${this._info.name}. Tap rooms to select them."
              @pointerdown=${this._onDown}
              @pointermove=${this._onMove}
              @pointerup=${this._onUp}
              @pointercancel=${()=>(this._pointer=null,this._draft=null)}
            ></canvas>`:m`<div class="msg">Waiting for the map…</div>`}
        ${this._renderZones()}
      </div>
      ${this._renderStartBar()} ${this._renderControls()}
      <div class="links">
        <button class="link" @click=${()=>this._moreOpen=!0}>
          <span>Dock, consumables & settings</span>
          <span class="hint">${this._moreHint()}</span>
          <ha-icon icon="mdi:chevron-right"></ha-icon>
        </button>
      </div>
    `}_setMode(t){this._mode=t,this._draft=null}_summary(){return this._mode==="zone"?this._zones.length?[`${this._zones.length} zone${this._zones.length>1?"s":""}`,this._zones.length<5?"drag on the map to add more, up to 5":"drag a zone to move it, corners to resize"]:["Draw a zone","drag on the map"]:this._mode==="goto"?this._target?["Go to point","tap to move the pin"]:["Go to point","tap the map to place a pin"]:this._selected.length?[`${this._selected.length} room${this._selected.length>1?"s":""}`,this._selected.map(t=>this._roomName(t)).join(" \u2192 ")]:["Whole home","or tap rooms on the map"]}_renderStartBar(){let t=this._state,s=t.presets[wt],i=s?ae.filter(u=>s.options.includes(u)):[],[o,n]=this._summary(),r="Start";this._running&&t.status!=="returning"?r="Pause":t.status==="paused"?r="Resume":this._mode==="goto"&&(r="Go");let l=r!=="Start"&&r!=="Go"?!0:this._mode==="zone"?this._zones.length>0:this._mode==="goto"?!!this._target:!0,p=t.presets[St],d=t.presets[At],h=[p&&this._fan?`${V(this._fan)} suction`:null,d&&this._water&&this._op!=="vacuum"?`${V(this._water)} water`:null,`${this._iterations}\xD7`].filter(Boolean).join(" \xB7 ");return m`
      <div class="startbar">
        <div class="summary"><b>${o}</b><span>${n}</span>
          ${this._selected.length&&this._mode==="rooms"?m`<button class="text-btn" @click=${()=>this._selected=[]}>Clear</button>`:g}
        </div>
        <div class="row">
          ${i.length>1?m`<div class="seg inner">
                ${i.map(u=>m`<button class=${this._op===u?"on":""} @click=${()=>this._op=u}>${V(u)}</button>`)}
              </div>`:m`<div class="spacer"></div>`}
          <button class="start" ?disabled=${!l} @click=${this._start}>${r}</button>
        </div>
        <button class="options-toggle" aria-expanded=${this._optionsOpen?"true":"false"} @click=${()=>this._optionsOpen=!this._optionsOpen}>
          <span>${h}</span><b>${this._optionsOpen?"Hide":"Options"}</b>
        </button>
        <div class="options-wrap ${this._optionsOpen?"open":""}" ?inert=${!this._optionsOpen}>
          <div class="options">
              ${p?this._optRow("Suction",p.options,this._fan,u=>this._fan=u):g}
              ${d&&this._op!=="vacuum"?this._optRow("Water",d.options,this._water,u=>this._water=u):g}
              ${this._optRow("Passes",["1","2","3"],String(this._iterations),u=>this._iterations=Number(u),u=>`${u}\xD7`)}
              ${s?.options.includes("vacuum_then_mop")&&this._op==="vacuum_and_mop"?this._optRow("Order",["together","then"],this._thenMop?"then":"together",u=>this._thenMop=u==="then",u=>u==="then"?"Vacuum first, then mop":"Together"):g}
            </div>
        </div>
      </div>
    `}_optRow(t,s,i,o,n=V){return m`<div class="opt">
      <span>${t}</span>
      <div class="seg inner small">
        ${s.map(r=>m`<button class=${i===r?"on":""} @click=${()=>o(r)}>${n(r)}</button>`)}
      </div>
    </div>`}_renderControls(){let t=(s,i,o,n=!0)=>n?m`<button class="ctl" @click=${o}><ha-icon icon=${s}></ha-icon><span>${i}</span></button>`:g;return m`<div class="controls">
      ${t("mdi:stop","Stop",()=>this._send("operation",{operation:"STOP"}))}
      ${t("mdi:home-import-outline","Dock",()=>this._send("operation",{operation:"HOME"}))}
      ${t("mdi:map-marker-question-outline","Locate",()=>this._send("locate"),this._has("LocateCapability"))}
      ${t("mdi:delete-empty-outline","Empty bin",()=>this._send("empty_dock"),this._has("AutoEmptyDockManualTriggerCapability"))}
    </div>`}_moreHint(){let t=this._state,s=Object.values(t.consumables).filter(i=>i.unit==="%"&&i.value!=null&&i.value<15).sort((i,o)=>(i.value??0)-(o.value??0))[0];return s?m`<span class="warn">${s.name} ${s.value}%</span>`:ot(t.dock_status)??""}_renderMore(){let t=this._state,s=[["CarpetModeControlCapability","Carpet boost"],["ObstacleAvoidanceControlCapability","Obstacle avoidance"],["PetObstacleAvoidanceControlCapability","Pet waste detection"],["KeyLockCapability","Child lock"]],i=Object.entries(t.consumables);return m`
      <div class="header">
        <div class="title"><div class="name">${this._info.name}</div><div class="sub">${rt(t.status)}</div></div>
        <button class="close" aria-label="Close" @click=${()=>this._moreOpen=!1}><ha-icon icon="mdi:close"></ha-icon></button>
      </div>

      ${this._has("AutoEmptyDockManualTriggerCapability")||t.dock_status?m`<h3>Dock</h3>
            <div class="rowline"><span>Status</span><span class="muted">${ot(t.dock_status)??"Idle"}</span></div>
            ${this._has("AutoEmptyDockManualTriggerCapability")?m`<div class="rowline"><span>Empty the dustbin now</span><button class="small-btn" @click=${()=>this._send("empty_dock")}>Empty</button></div>`:g}`:g}

      ${i.length?m`<h3>Consumables</h3>
            ${i.map(([o,n])=>{let r=n.unit==="%"?n.value??0:null,l=r!=null?r<15:(n.value??0)<600;return m`<div class="cons">
                <div class="cons-main">
                  <div class="cons-top"><span>${n.name}</span><span class=${l?"warn":"muted"}>${n.unit==="%"?`${n.value??"\u2013"}%`:$t(n.value)}</span></div>
                  ${r!=null?m`<div class="bar"><div class=${l?"low":""} style="width:${Math.max(0,Math.min(100,r))}%"></div></div>`:g}
                </div>
                <button class="small-btn" @click=${()=>this._confirmReset(o,n.name)}>Reset</button>
              </div>`})}`:g}

      <h3>Robot settings</h3>
      ${t.carpet_sensor_mode?this._settingSeg("On carpets",t.carpet_sensor_mode.options,t.carpet_sensor_mode.value,o=>this._send("set_carpet_sensor_mode",{value:o})):g}
      ${s.filter(([o])=>o in t.toggles).map(([o,n])=>m`<div class="rowline">
            <span>${n}</span>
            <ha-switch .checked=${t.toggles[o]} @change=${r=>this._send("set_toggle",{capability:o,value:r.target.checked})}></ha-switch>
          </div>`)}
      ${t.volume!=null?m`<div class="rowline">
            <span>Volume</span>
            <input type="range" min="0" max="100" .value=${String(t.volume)} aria-label="Volume"
              @change=${o=>this._send("set_volume",{value:Number(o.target.value)})} />
          </div>`:g}
      ${t.total.count!=null?m`<h3>Totals</h3>
            <div class="stats">
              <div><span>Area</span><b>${t.total.area!=null?Math.round(t.total.area/1e4):"\u2013"} m²</b></div>
              <div><span>Cleanups</span><b>${t.total.count}</b></div>
              <div><span>Run time</span><b>${t.total.time!=null?Math.round(t.total.time/3600):"\u2013"} h</b></div>
            </div>`:g}
      ${this._info.has_rest?g:m`<p class="note">Mop washing and drying, wash temperature and more need the robot's address. Add it in the integration's settings.</p>`}
    `}_settingSeg(t,s,i,o){return m`<div class="rowline">
      <span>${t}</span>
      <div class="seg inner small">
        ${s.map(n=>m`<button class=${i===n?"on":""} @click=${()=>o(n)}>${V(n)}</button>`)}
      </div>
    </div>`}_confirmReset(t,s){confirm(`Reset ${s}? Do this after replacing or cleaning it.`)&&this._send("reset_consumable",{consumable:t})}};j.properties={hass:{attribute:!1},_config:{state:!0},_info:{state:!0},_state:{state:!0},_map:{state:!0},_error:{state:!0},_mode:{state:!0},_selected:{state:!0},_zones:{state:!0},_draft:{state:!0},_target:{state:!0},_op:{state:!0},_fan:{state:!0},_water:{state:!0},_iterations:{state:!0},_thenMop:{state:!0},_optionsOpen:{state:!0},_moreOpen:{state:!0},_layout:{state:!0}},j.styles=Y`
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
      touch-action: none;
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
      animation: dialog-in 0.2s ease-out;
    }
    dialog.more::backdrop {
      background: rgba(0, 0, 0, 0.45);
    }
    @keyframes dialog-in {
      from {
        opacity: 0;
        transform: translateY(16px) scale(0.98);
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
      dialog.more[open] {
        animation: none;
      }
    }
    .map-btn {
      position: absolute;
      right: 8px;
      top: 8px;
      border: 0;
      border-radius: 8px;
      padding: 8px 12px;
      background: var(--card-background-color);
      font-size: 12px;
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
  `;function ce(a,e){let t=Math.max(10,Math.min(100,Math.round(a/10)*10));return e==="charging"?t===100?"mdi:battery-charging-100":`mdi:battery-charging-${t}`:t===100?"mdi:battery":`mdi:battery-${t}`}var he={robot:"Robot",title:"Title (optional)",rotate:"Rotate map",mirror_x:"Mirror left\u2013right",mirror_y:"Mirror up\u2013down"},B=class extends E{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return m``;let t=[{name:"robot",selector:{select:{mode:"dropdown",options:this._robots.map(s=>({value:s.entry_id,label:s.name}))}}},{name:"title",selector:{text:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:[{value:"0",label:"No rotation"},{value:"90",label:"90\xB0 clockwise"},{value:"180",label:"180\xB0"},{value:"270",label:"90\xB0 counter-clockwise"}]}}},{type:"grid",name:"",schema:[{name:"mirror_x",selector:{boolean:{}}},{name:"mirror_y",selector:{boolean:{}}}]}];return m`
      <ha-form
        .hass=${this.hass}
        .data=${{...this._config,rotate:String(this._config.rotate??0)}}
        .schema=${t}
        .computeLabel=${s=>he[s.name]??s.name}
        @value-changed=${this._changed}
      ></ha-form>
      ${this._robots.length===0?m`<p>No robots found. Set one up under Settings › Devices & services › Add integration › MQTT Vacuum Hub.</p>`:""}
    `}_changed(t){let s={...t.detail.value},i=Number(s.rotate)||0;i?s.rotate=i:delete s.rotate;for(let n of["title","mirror_x","mirror_y"])s[n]||delete s[n];let o=s;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:o},bubbles:!0,composed:!0}))}};B.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}},B.styles=Y`
    p {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `;var pe="0.1.0";customElements.get("mqtt-vacuum-card")||customElements.define("mqtt-vacuum-card",j);customElements.get("mqtt-vacuum-card-editor")||customElements.define("mqtt-vacuum-card-editor",B);var nt=window;nt.customCards=nt.customCards||[];nt.customCards.some(a=>a.type==="mqtt-vacuum-card")||nt.customCards.push({type:"mqtt-vacuum-card",name:"MQTT Vacuum card",description:"Live map of a Valetudo robot: tap rooms to clean them.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});console.info(`%c MQTT-VACUUM-HUB %c ${pe} `,"color:#fff;background:#03a9f4;font-weight:700","");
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
