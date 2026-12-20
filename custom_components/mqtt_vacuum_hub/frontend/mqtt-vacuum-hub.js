var ot=globalThis,nt=ot.ShadowRoot&&(ot.ShadyCSS===void 0||ot.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ft=Symbol(),Lt=new WeakMap,F=class{constructor(i,t,e){if(this._$cssResult$=!0,e!==ft)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(nt&&i===void 0){let e=t!==void 0&&t.length===1;e&&(i=Lt.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),e&&Lt.set(t,i))}return i}toString(){return this.cssText}},Dt=a=>new F(typeof a=="string"?a:a+"",void 0,ft),Z=(a,...i)=>{let t=a.length===1?a[0]:i.reduce((e,r,o)=>e+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+a[o+1],a[0]);return new F(t,a,ft)},Ht=(a,i)=>{if(nt)a.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let e=document.createElement("style"),r=ot.litNonce;r!==void 0&&e.setAttribute("nonce",r),e.textContent=t.cssText,a.appendChild(e)}},bt=nt?a=>a:a=>a instanceof CSSStyleSheet?(i=>{let t="";for(let e of i.cssRules)t+=e.cssText;return Dt(t)})(a):a;var{is:ie,defineProperty:re,getOwnPropertyDescriptor:se,getOwnPropertyNames:oe,getOwnPropertySymbols:ne,getPrototypeOf:ae}=Object,at=globalThis,Ut=at.trustedTypes,le=Ut?Ut.emptyScript:"",ce=at.reactiveElementPolyfillSupport,K=(a,i)=>a,_t={toAttribute(a,i){switch(i){case Boolean:a=a?le:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,i){let t=a;switch(i){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Nt=(a,i)=>!ie(a,i),It={attribute:!0,type:String,converter:_t,reflect:!1,useDefault:!1,hasChanged:Nt};Symbol.metadata??=Symbol("metadata"),at.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=It){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let e=Symbol(),r=this.getPropertyDescriptor(i,e,t);r!==void 0&&re(this.prototype,i,r)}}static getPropertyDescriptor(i,t,e){let{get:r,set:o}=se(this.prototype,i)??{get(){return this[t]},set(n){this[t]=n}};return{get:r,set(n){let s=r?.call(this);o?.call(this,n),this.requestUpdate(i,s,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??It}static _$Ei(){if(this.hasOwnProperty(K("elementProperties")))return;let i=ae(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(K("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(K("properties"))){let t=this.properties,e=[...oe(t),...ne(t)];for(let r of e)this.createProperty(r,t[r])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[e,r]of t)this.elementProperties.set(e,r)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let r=this._$Eu(t,e);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let e=new Set(i.flat(1/0).reverse());for(let r of e)t.unshift(bt(r))}else i!==void 0&&t.push(bt(i));return t}static _$Eu(i,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(i.set(e,this[e]),delete this[e]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ht(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,e){this._$AK(i,e)}_$ET(i,t){let e=this.constructor.elementProperties.get(i),r=this.constructor._$Eu(i,e);if(r!==void 0&&e.reflect===!0){let o=(e.converter?.toAttribute!==void 0?e.converter:_t).toAttribute(t,e.type);this._$Em=i,o==null?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(i,t){let e=this.constructor,r=e._$Eh.get(i);if(r!==void 0&&this._$Em!==r){let o=e.getPropertyOptions(r),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:_t;this._$Em=r;let s=n.fromAttribute(t,o.type);this[r]=s??this._$Ej?.get(r)??s,this._$Em=null}}requestUpdate(i,t,e,r=!1,o){if(i!==void 0){let n=this.constructor;if(r===!1&&(o=this[i]),e??=n.getPropertyOptions(i),!((e.hasChanged??Nt)(o,t)||e.useDefault&&e.reflect&&o===this._$Ej?.get(i)&&!this.hasAttribute(n._$Eu(i,e))))return;this.C(i,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:e,reflect:r,wrapped:o},n){e&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,n??t??this[i]),o!==!0||n!==void 0)||(this._$AL.has(i)||(this.hasUpdated||e||(t=void 0),this._$AL.set(i,t)),r===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,o]of this._$Ep)this[r]=o;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[r,o]of e){let{wrapped:n}=o,s=this[r];n!==!0||this._$AL.has(r)||s===void 0||this.C(r,void 0,o,s)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw i=!1,this._$EM(),e}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[K("elementProperties")]=new Map,R[K("finalized")]=new Map,ce?.({ReactiveElement:R}),(at.reactiveElementVersions??=[]).push("2.1.2");var St=globalThis,Bt=a=>a,lt=St.trustedTypes,Vt=lt?lt.createPolicy("lit-html",{createHTML:a=>a}):void 0,Gt="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,Ft="?"+L,pe=`<${Ft}>`,U=document,J=()=>U.createComment(""),tt=a=>a===null||typeof a!="object"&&typeof a!="function",At=Array.isArray,de=a=>At(a)||typeof a?.[Symbol.iterator]=="function",vt=`[ 	
\f\r]`,Q=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,jt=/-->/g,qt=/>/g,D=RegExp(`>|${vt}(?:([^\\s"'>=/]+)(${vt}*=${vt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Wt=/'/g,Yt=/"/g,Zt=/^(?:script|style|textarea|title)$/i,zt=a=>(i,...t)=>({_$litType$:a,strings:i,values:t}),h=zt(1),ze=zt(2),Me=zt(3),I=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),Xt=new WeakMap,H=U.createTreeWalker(U,129);function Kt(a,i){if(!At(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Vt!==void 0?Vt.createHTML(i):i}var he=(a,i)=>{let t=a.length-1,e=[],r,o=i===2?"<svg>":i===3?"<math>":"",n=Q;for(let s=0;s<t;s++){let l=a[s],p,u,d=-1,g=0;for(;g<l.length&&(n.lastIndex=g,u=n.exec(l),u!==null);)g=n.lastIndex,n===Q?u[1]==="!--"?n=jt:u[1]!==void 0?n=qt:u[2]!==void 0?(Zt.test(u[2])&&(r=RegExp("</"+u[2],"g")),n=D):u[3]!==void 0&&(n=D):n===D?u[0]===">"?(n=r??Q,d=-1):u[1]===void 0?d=-2:(d=n.lastIndex-u[2].length,p=u[1],n=u[3]===void 0?D:u[3]==='"'?Yt:Wt):n===Yt||n===Wt?n=D:n===jt||n===qt?n=Q:(n=D,r=void 0);let v=n===D&&a[s+1].startsWith("/>")?" ":"";o+=n===Q?l+pe:d>=0?(e.push(p),l.slice(0,d)+Gt+l.slice(d)+L+v):l+L+(d===-2?s:v)}return[Kt(a,o+(a[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),e]},et=class a{constructor({strings:i,_$litType$:t},e){let r;this.parts=[];let o=0,n=0,s=i.length-1,l=this.parts,[p,u]=he(i,t);if(this.el=a.createElement(p,e),H.currentNode=this.el.content,t===2||t===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(r=H.nextNode())!==null&&l.length<s;){if(r.nodeType===1){if(r.hasAttributes())for(let d of r.getAttributeNames())if(d.endsWith(Gt)){let g=u[n++],v=r.getAttribute(d).split(L),$=/([.?@])?(.*)/.exec(g);l.push({type:1,index:o,name:$[2],strings:v,ctor:$[1]==="."?yt:$[1]==="?"?$t:$[1]==="@"?wt:V}),r.removeAttribute(d)}else d.startsWith(L)&&(l.push({type:6,index:o}),r.removeAttribute(d));if(Zt.test(r.tagName)){let d=r.textContent.split(L),g=d.length-1;if(g>0){r.textContent=lt?lt.emptyScript:"";for(let v=0;v<g;v++)r.append(d[v],J()),H.nextNode(),l.push({type:2,index:++o});r.append(d[g],J())}}}else if(r.nodeType===8)if(r.data===Ft)l.push({type:2,index:o});else{let d=-1;for(;(d=r.data.indexOf(L,d+1))!==-1;)l.push({type:7,index:o}),d+=L.length-1}o++}}static createElement(i,t){let e=U.createElement("template");return e.innerHTML=i,e}};function B(a,i,t=a,e){if(i===I)return i;let r=e!==void 0?t._$Co?.[e]:t._$Cl,o=tt(i)?void 0:i._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),o===void 0?r=void 0:(r=new o(a),r._$AT(a,t,e)),e!==void 0?(t._$Co??=[])[e]=r:t._$Cl=r),r!==void 0&&(i=B(a,r._$AS(a,i.values),r,e)),i}var xt=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:e}=this._$AD,r=(i?.creationScope??U).importNode(t,!0);H.currentNode=r;let o=H.nextNode(),n=0,s=0,l=e[0];for(;l!==void 0;){if(n===l.index){let p;l.type===2?p=new it(o,o.nextSibling,this,i):l.type===1?p=new l.ctor(o,l.name,l.strings,this,i):l.type===6&&(p=new kt(o,this,i)),this._$AV.push(p),l=e[++s]}n!==l?.index&&(o=H.nextNode(),n++)}return H.currentNode=U,r}p(i){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(i,e,t),t+=e.strings.length-2):e._$AI(i[t])),t++}},it=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,e,r){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=e,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=B(this,i,t),tt(i)?i===m||i==null||i===""?(this._$AH!==m&&this._$AR(),this._$AH=m):i!==this._$AH&&i!==I&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):de(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==m&&tt(this._$AH)?this._$AA.nextSibling.data=i:this.T(U.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:e}=i,r=typeof e=="number"?this._$AC(i):(e.el===void 0&&(e.el=et.createElement(Kt(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===r)this._$AH.p(t);else{let o=new xt(r,this),n=o.u(this.options);o.p(t),this.T(n),this._$AH=o}}_$AC(i){let t=Xt.get(i.strings);return t===void 0&&Xt.set(i.strings,t=new et(i)),t}k(i){At(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,r=0;for(let o of i)r===t.length?t.push(e=new a(this.O(J()),this.O(J()),this,this.options)):e=t[r],e._$AI(o),r++;r<t.length&&(this._$AR(e&&e._$AB.nextSibling,r),t.length=r)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let e=Bt(i).nextSibling;Bt(i).remove(),i=e}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},V=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,e,r,o){this.type=1,this._$AH=m,this._$AN=void 0,this.element=i,this.name=t,this._$AM=r,this.options=o,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=m}_$AI(i,t=this,e,r){let o=this.strings,n=!1;if(o===void 0)i=B(this,i,t,0),n=!tt(i)||i!==this._$AH&&i!==I,n&&(this._$AH=i);else{let s=i,l,p;for(i=o[0],l=0;l<o.length-1;l++)p=B(this,s[e+l],t,l),p===I&&(p=this._$AH[l]),n||=!tt(p)||p!==this._$AH[l],p===m?i=m:i!==m&&(i+=(p??"")+o[l+1]),this._$AH[l]=p}n&&!r&&this.j(i)}j(i){i===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},yt=class extends V{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===m?void 0:i}},$t=class extends V{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==m)}},wt=class extends V{constructor(i,t,e,r,o){super(i,t,e,r,o),this.type=5}_$AI(i,t=this){if((i=B(this,i,t,0)??m)===I)return;let e=this._$AH,r=i===m&&e!==m||i.capture!==e.capture||i.once!==e.once||i.passive!==e.passive,o=i!==m&&(e===m||r);r&&this.element.removeEventListener(this.name,this,e),o&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},kt=class{constructor(i,t,e){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(i){B(this,i)}};var ue=St.litHtmlPolyfillSupport;ue?.(et,it),(St.litHtmlVersions??=[]).push("3.3.3");var Qt=(a,i,t)=>{let e=t?.renderBefore??i,r=e._$litPart$;if(r===void 0){let o=t?.renderBefore??null;e._$litPart$=r=new it(i.insertBefore(J(),o),o,void 0,t??{})}return r._$AI(a),r};var Mt=globalThis,P=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Qt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};P._$litElement$=!0,P.finalized=!0,Mt.litElementHydrateSupport?.({LitElement:P});var me=Mt.litElementPolyfillSupport;me?.({LitElement:P});(Mt.litElementVersions??=[]).push("4.2.2");var ge=["no_go_area","no_mop_area","virtual_wall","carpet","ramp","threshold","curtain","obstacle"];var ct=class{constructor(i,t={}){this.minX=0;this.minY=0;this.w=1;this.h=1;this.rows=new Map;this.segOrder=[];this.scale=1;this.m=[1,0,0,0,1,0];this.vw=1;this.vh=1;this.offX=0;this.offY=0;this.map=i;let e=1/0,r=1/0,o=-1/0,n=-1/0;for(let x of i.layers){let b=x.pixels;for(let T=0;T<b.length;T+=3){let z=b[T],S=b[T+1],O=b[T+2];if(z<e&&(e=z),z+O-1>o&&(o=z+O-1),S<r&&(r=S),S>n&&(n=S),x.type==="segment"&&x.segmentId!=null){let N=this.rows.get(S);N||this.rows.set(S,N=[]),N.push({x0:z,x1:z+O-1,seg:String(x.segmentId)})}}x.type==="segment"&&x.segmentId!=null&&this.segOrder.push(String(x.segmentId))}isFinite(e)||(e=r=0,o=n=1),this.minX=e-4,this.minY=r-4,this.w=o-e+1+4*2,this.h=n-r+1+4*2;let[s,l,p]=[1,0,-this.minX],[u,d,g]=[0,1,-this.minY],v=this.w,$=this.h;t.mirrorX&&([s,l,p]=[-s,-l,v-p]),t.mirrorY&&([u,d,g]=[-u,-d,$-g]);let C=t.rotate??0;C===90?([s,l,p,u,d,g]=[-u,-d,$-g,s,l,p],[v,$]=[$,v]):C===180?[s,l,p,u,d,g]=[-s,-l,v-p,-u,-d,$-g]:C===270&&([s,l,p,u,d,g]=[u,d,g,-s,-l,v-p],[v,$]=[$,v]),this.m=[s,l,p,u,d,g],this.vw=v,this.vh=$}entityScreen(i){let t=this.map.entities.find(r=>r.type===i);if(!t||t.points.length<2)return null;let e=this.pixelSize;return this.toScreen(t.points[0]/e,t.points[1]/e)}features(){let i=new Set(this.map.entities.map(t=>t.type));return ge.filter(t=>i.has(t))}get aspect(){return this.vh/this.vw}get pixelSize(){return this.map.pixelSize||5}draw(i,t,e,r,o){let n=window.devicePixelRatio||1;i.width=Math.round(t*n),i.height=Math.round(e*n);let s=i.getContext("2d");if(!s)return;this.scale=Math.min(t/this.vw,e/this.vh);let l=(t-this.vw*this.scale)/2,p=(e-this.vh*this.scale)/2;this.offX=l,this.offY=p,s.setTransform(n,0,0,n,0,0),s.clearRect(0,0,t,e),s.save();let[u,d,g,v,$,C]=this.m,x=this.scale;s.transform(x*u,x*v,x*d,x*$,l+x*g,p+x*C);let b=1/this.scale,T=(c,f)=>{s.fillStyle=f,s.beginPath();for(let _=0;_<c.length;_+=3)s.rect(c[_],c[_+1],c[_+2]+b*.2,1+b*.2);s.fill()};for(let c of this.map.layers)c.type==="floor"&&T(c.pixels,r.floor);for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null)continue;let f=String(c.segmentId),_=o.selected.includes(f),w=this.segOrder.indexOf(f);T(c.pixels,_?r.selected:r.rooms[w%r.rooms.length])}for(let c of this.map.layers)c.type==="wall"&&T(c.pixels,r.wall);let z=this.pixelSize,S=c=>{let f=[];for(let _=0;_+1<c.length;_+=2)f.push([c[_]/z,c[_+1]/z]);return f},O=(c,f,_)=>{let w=S(c);w.length<3||(s.beginPath(),w.forEach(([y,k],A)=>A?s.lineTo(y,k):s.moveTo(y,k)),s.closePath(),s.fillStyle=_,s.fill(),s.lineWidth=1.5*b,s.strokeStyle=f,s.stroke())},N=(c,f,_,w)=>{let y=S(c);if(y.length<3)return;let k=y.map(E=>E[0]),A=y.map(E=>E[1]),[G,te,rt,st]=[Math.min(...k),Math.max(...k),Math.min(...A),Math.max(...A)];s.save(),s.beginPath(),y.forEach(([E,Ot],ee)=>ee?s.lineTo(E,Ot):s.moveTo(E,Ot)),s.closePath(),s.fillStyle=M(f,.12),s.fill(),s.clip(),s.beginPath();let Rt=te-G+(st-rt);for(let E=-Rt;E<=Rt;E+=_*b)s.moveTo(G+E,w>0?rt:st),s.lineTo(G+E+(st-rt),w>0?st:rt);s.lineWidth=1.2*b,s.strokeStyle=M(f,.55),s.stroke(),s.restore()},X=(c,f,_,w=[])=>{let y=S(c);y.length<2||(s.beginPath(),y.forEach(([k,A],G)=>G?s.lineTo(k,A):s.moveTo(k,A)),s.setLineDash(w.map(k=>k*b)),s.lineWidth=_*b,s.strokeStyle=f,s.lineJoin="round",s.stroke(),s.setLineDash([]))},mt=null,gt=null;for(let c of this.map.entities)switch(c.type){case"path":X(c.points,r.path,1);break;case"predicted_path":X(c.points,r.path,1,[4,4]);break;case"no_go_area":O(c.points,r.noGo,M(r.noGo,.18));break;case"no_mop_area":O(c.points,r.noMop,M(r.noMop,.18));break;case"active_zone":O(c.points,r.primary,M(r.primary,.15));break;case"virtual_wall":X(c.points,r.noGo,2.5);break;case"carpet":N(c.points,r.carpet,5,1);break;case"ramp":N(c.points,r.ramp,7,-1),O(c.points,r.ramp,"transparent");break;case"threshold":X(c.points,r.threshold,3,[3,2]);break;case"curtain":X(c.points,r.curtain,2.5,[6,3]);break;case"obstacle":{let[f,_]=S(c.points)[0]??[];f!=null&&(s.beginPath(),s.arc(f,_,4*b,0,Math.PI*2),s.fillStyle=r.warn,s.fill(),s.lineWidth=1.5*b,s.strokeStyle=r.robot,s.stroke());break}case"charger_location":gt=S(c.points)[0]??null;break;case"robot_position":{let f=S(c.points)[0];f&&(mt={x:f[0],y:f[1],angle:c.angle??0});break}}for(let c of[...o.zones,...o.draftZone?[o.draftZone]:[]]){let[f,_,w,y]=c.map(k=>k/z);s.fillStyle=M(r.primary,.18),s.fillRect(Math.min(f,w),Math.min(_,y),Math.abs(w-f),Math.abs(y-_)),s.setLineDash([5*b,4*b]),s.lineWidth=2*b,s.strokeStyle=r.primary,s.strokeRect(Math.min(f,w),Math.min(_,y),Math.abs(w-f),Math.abs(y-_)),s.setLineDash([])}if(gt){let[c,f]=gt;s.beginPath(),s.roundRect(c-6*b,f-6*b,12*b,12*b,3*b),s.fillStyle=r.labelBg,s.fill(),s.lineWidth=1.5*b,s.strokeStyle=r.text,s.stroke(),s.beginPath(),s.moveTo(c+1*b,f-4*b),s.lineTo(c-2.5*b,f+.5*b),s.lineTo(c+.5*b,f+.5*b),s.lineTo(c-1*b,f+4*b),s.strokeStyle=r.primary,s.stroke()}if(mt){let{x:c,y:f,angle:_}=mt;s.save(),s.translate(c,f),s.rotate((_-90)*Math.PI/180),s.beginPath(),s.arc(0,0,8*b,0,Math.PI*2),s.fillStyle=r.robot,s.fill(),s.lineWidth=3*b,s.strokeStyle=r.primary,s.stroke(),s.beginPath(),s.moveTo(3*b,0),s.lineTo(7*b,0),s.lineWidth=2*b,s.stroke(),s.restore()}if(s.restore(),o.target){let[c,f]=this.toScreen(o.target[0]/z,o.target[1]/z);s.beginPath(),s.moveTo(c,f),s.arc(c,f-14,7,Math.PI*.8,Math.PI*2.2),s.closePath(),s.fillStyle=r.primary,s.fill(),s.beginPath(),s.arc(c,f-14,2.8,0,Math.PI*2),s.fillStyle=r.robot,s.fill()}s.textAlign="center",s.textBaseline="middle";for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null||c.mid[0]==null)continue;let f=String(c.segmentId),_=o.labels[f]??c.name??"",[w,y]=this.toScreen(c.mid[0]+.5,c.mid[1]+.5),k=o.selected.indexOf(f);if(_){s.font="500 12px Roboto, system-ui, sans-serif";let A=s.measureText(_).width;s.fillStyle=r.labelBg,s.beginPath(),s.roundRect(w-A/2-6,y-10,A+12,20,10),s.fill(),s.fillStyle=r.text,s.fillText(_,w,y+.5)}if(k>=0){let A=w+(_?s.measureText(_).width/2+12:0);s.beginPath(),s.arc(A,y-10,10,0,Math.PI*2),s.fillStyle=r.primary,s.fill(),s.fillStyle=r.robot,s.font="700 11px Roboto, sans-serif",s.fillText(String(k+1),A,y-9.5)}}}toScreen(i,t){let[e,r,o,n,s,l]=this.m;return[this.offX+(e*i+r*t+o)*this.scale,this.offY+(n*i+s*t+l)*this.scale]}toPixel(i,t){let[e,r,o,n,s,l]=this.m,p=(i-this.offX)/this.scale-o,u=(t-this.offY)/this.scale-l,d=e*s-r*n;return[(s*p-r*u)/d,(-n*p+e*u)/d]}toCm(i,t){let[e,r]=this.toPixel(i,t);return[Math.round(e*this.pixelSize),Math.round(r*this.pixelSize)]}segmentAt(i,t){let[e,r]=this.toPixel(i,t),o=Math.floor(r),n=Math.floor(e);for(let s of[0,-1,1,-2,2]){let l=this.rows.get(o+s);if(l)for(let p of[0,-1,1,-2,2]){let u=l.find(d=>n+p>=d.x0&&n+p<=d.x1);if(u)return u.seg}}return null}};function M(a,i){let t=a.trim();if(t.startsWith("#")){let r=t.slice(1);r.length===3&&(r=r.split("").map(n=>n+n).join(""));let o=parseInt(r.slice(0,6),16);return`rgba(${o>>16&255}, ${o>>8&255}, ${o&255}, ${i})`}let e=t.match(/rgba?\(([^)]+)\)/);if(e){let[r,o,n]=e[1].split(",").map(s=>s.trim());return`rgba(${r}, ${o}, ${n}, ${i})`}return t}var fe={off:"Off",min:"Min",low:"Low",medium:"Medium",high:"High",max:"Max",turbo:"Turbo",vacuum:"Vacuum",mop:"Mop",vacuum_and_mop:"Both",vacuum_then_mop:"Vacuum, then mop",lift:"Lift mop",avoid:"Avoid"};function j(a){return a?fe[a]??a.charAt(0).toUpperCase()+a.slice(1).replace(/_/g," "):"\u2013"}var be={docked:"Docked",idle:"Idle",cleaning:"Cleaning",returning:"Returning to dock",paused:"Paused",error:"Error",manual_control:"Manual control",moving:"Moving"};function pt(a){return a?be[a]??a:"Unknown"}var Jt={emptying:"Emptying dustbin",cleaning:"Washing mops",drying:"Drying mops",pause:"Paused",error:"Dock error"};function q(a){return a&&Jt[a]?Jt[a]:null}function dt(a){if(a==null)return"\u2013";if(a<60)return`${a} min`;let i=Math.floor(a/60);return i<100&&a%60?`${i} h ${a%60} min`:`${i} h`}var ht="OperationModeControlCapability",Ct="FanSpeedControlCapability",Et="WaterUsageControlCapability",_e=["vacuum","mop","vacuum_and_mop"],ve=["cleaning","moving","returning"],W=class extends P{constructor(){super(...arguments);this._mode="rooms";this._selected=[];this._zones=[];this._draft=null;this._target=null;this._iterations=1;this._thenMop=!1;this._optionsOpen=!1;this._moreOpen=!1;this._layout="";this._zoneDrag=null;this._pointer=null;this._onDown=t=>{if(!this._view)return;let[e,r]=this._pos(t);if(this._pointer={id:t.pointerId,x:e,y:r,moved:!1},this._mode==="zone"&&t.pointerType!=="touch"){t.currentTarget.setPointerCapture(t.pointerId);let[o,n]=this._view.toCm(e,r);this._draft=[o,n,o,n]}};this._onMove=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,r]=this._pos(t);if(Math.hypot(e-this._pointer.x,r-this._pointer.y)>6&&(this._pointer.moved=!0),this._mode==="zone"&&this._draft){let[o,n]=this._view.toCm(e,r);this._draft=[this._draft[0],this._draft[1],o,n]}};this._onUp=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,r]=this._pos(t),o=this._pointer.moved;if(this._pointer=null,this._mode==="zone"){let s=this._draft;this._draft=null,s&&o&&Math.abs(s[2]-s[0])>20&&Math.abs(s[3]-s[1])>20&&this._zones.length<5&&(this._zones=[...this._zones,s]);return}if(o)return;if(this._mode==="goto"){this._target=this._view.toCm(e,r);return}let n=this._view.segmentAt(e,r);n&&(this._selected=this._selected.includes(n)?this._selected.filter(s=>s!==n):[...this._selected,n])}}static getConfigElement(){return document.createElement("mqtt-vacuum-card-editor")}static getStubConfig(){return{type:"custom:mqtt-vacuum-card"}}setConfig(t){this._config={...t},this._subscribedTo&&t.robot&&t.robot!==this._subscribedTo&&this._unsubscribe()}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe(),this._resize?.disconnect(),this._resize=void 0}updated(t){if(t.has("hass")&&this._subscribe(),(t.has("_map")||t.has("_config"))&&(this._view=this._map?new ct(this._map,{rotate:Number(this._config?.rotate)||0,mirrorX:!!this._config?.mirror_x,mirrorY:!!this._config?.mirror_y}):void 0),this._drawMap(),t.has("_moreOpen")){let r=this.renderRoot.querySelector("dialog.more");r&&this._moreOpen&&!r.open&&(r.classList.remove("closing"),r.showModal()),r&&!this._moreOpen&&r.open&&this._animateClose(r)}let e=this.renderRoot.querySelector(".map-wrap");e&&!this._resize&&(this._resize=new ResizeObserver(()=>this._drawMap()),this._resize.observe(e))}async _subscribe(){if(!this.hass||!this._config||this._unsub||!this.isConnected)return;let t=this._config.robot;if(!t){try{t=(await this.hass.callWS({type:"mqtt_vacuum_hub/robots"}))[0]?.entry_id}catch{this._error="The MQTT Vacuum Hub integration isn't set up yet.";return}if(!t){this._error="No robots set up yet. Add one under Settings \u203A Devices & services.";return}}this._unsub||(this._subscribedTo=t,this._unsub=this.hass.connection.subscribeMessage(e=>this._onEvent(e),{type:"mqtt_vacuum_hub/subscribe",entry_id:t}),this._unsub.catch(e=>{this._error=e?.message??"Robot not found",this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._subscribedTo=void 0}_onEvent(t){if(t.removed){this._error="This robot was removed.";return}if(this._error=void 0,t.info&&(this._info=t.info),t.map!==void 0&&(this._map=t.map),t.state){let e=!this._state;if(this._state=t.state,e){let r=t.state.presets,o=r[ht]?.value??void 0;this._thenMop=o==="vacuum_then_mop",this._op=o==="vacuum_then_mop"?"vacuum_and_mop":o,this._fan=r[Ct]?.value??void 0,this._water=r[Et]?.value??void 0}}}async _send(t,e={}){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/command",entry_id:this._info.entry_id,command:t,params:e})}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${r?.message??r}`},bubbles:!0,composed:!0}))}}_has(t){return this._state?.capabilities.includes(t)??!1}_roomName(t){return this._info?.area_names[t]??this._state?.segments[t]??`Room ${t}`}get _running(){return ve.includes(this._state?.status??"")}_cleanParams(){let t={iterations:this._iterations};return this._op&&(t.operation_mode=this._op==="vacuum_and_mop"&&this._thenMop?"vacuum_then_mop":this._op),this._fan&&(t.fan_speed=this._fan),this._water&&this._op!=="vacuum"&&(t.water_usage=this._water),t}async _start(){let t=this._state?.status;if(this._running&&t!=="returning")return this._send("operation",{operation:"PAUSE"});if(t==="paused")return this._send("operation",{operation:"START"});if(this._mode==="goto"){if(!this._target)return;await this._send("go_to",{x:this._target[0],y:this._target[1]}),this._target=null;return}if(this._mode==="zone"){if(!this._zones.length)return;await this._send("clean_zones",{zones:this._zones,...this._cleanParams()}),this._zones=[];return}if(this._selected.length){await this._send("clean_segments",{segment_ids:this._selected,custom_order:!0,...this._cleanParams()}),this._selected=[];return}let e=this._cleanParams();e.operation_mode&&await this._send("set_preset",{capability:ht,value:e.operation_mode}),e.fan_speed&&await this._send("set_preset",{capability:Ct,value:e.fan_speed}),e.water_usage&&await this._send("set_preset",{capability:Et,value:e.water_usage}),await this._send("operation",{operation:"START"})}_colors(){let t=getComputedStyle(this),e=(n,s)=>t.getPropertyValue(n).trim()||s,r=e("--primary-text-color","#212121"),o=e("--primary-color","#03a9f4");return{floor:M(r,.07),wall:M(r,.55),rooms:["rgba(100, 140, 230, 0.38)","rgba(110, 190, 120, 0.38)","rgba(230, 120, 165, 0.38)","rgba(230, 180, 70, 0.38)"],selected:M(o,.55),text:r,labelBg:e("--card-background-color","#fff"),primary:o,path:M(r,.6),noGo:e("--error-color","#db4437"),noMop:e("--info-color","#039be5"),warn:e("--warning-color","#ffa600"),robot:e("--card-background-color","#fff"),carpet:r,ramp:e("--accent-color","#ff9800"),threshold:M(r,.75),curtain:e("--purple-color","#926bc7")}}_drawMap(){let t=this.renderRoot.querySelector("canvas.map"),e=this.renderRoot.querySelector(".map-wrap");if(!t||!e||!this._view)return;let r=e.clientWidth,o=e.clientHeight;if(!r||!o)return;let n={};for(let l of Object.keys(this._state?.segments??{}))n[l]=this._roomName(l);this._view.draw(t,r,o,this._colors(),{selected:this._mode==="rooms"?this._selected:[],labels:n,zones:[],draftZone:this._draft,target:this._mode==="goto"?this._target:null});let s=`${r}x${o}`;s!==this._layout&&(this._layout=s)}_animateClose(t){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){t.close();return}t.classList.add("closing");let e=()=>{t.classList.remove("closing"),this._moreOpen||t.close()};t.addEventListener("animationend",e,{once:!0}),setTimeout(()=>t.open&&t.classList.contains("closing")&&e(),400)}_zoneRect(t){let e=this._view,r=e.pixelSize,[o,n]=e.toScreen(t[0]/r,t[1]/r),[s,l]=e.toScreen(t[2]/r,t[3]/r);return{left:Math.min(o,s),top:Math.min(n,l),width:Math.abs(s-o),height:Math.abs(l-n)}}_wrapPos(t){let e=this.renderRoot.querySelector(".map-wrap").getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}_zoneDown(t,e,r,o){if(!this._view)return;t.stopPropagation(),t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId);let n=this._zones[e],s=this._zoneRect(n),l={tl:[s.left+s.width,s.top+s.height],tr:[s.left,s.top+s.height],bl:[s.left+s.width,s.top],br:[s.left,s.top]},[p,u]=this._wrapPos(t);this._zoneDrag={i:e,kind:r,id:t.pointerId,start:this._view.toCm(p,u),orig:[...n],fixed:o?this._view.toCm(...l[o]):[0,0]}}_zoneMove(t){let e=this._zoneDrag;if(!e||t.pointerId!==e.id||!this._view)return;let[r,o]=this._view.toCm(...this._wrapPos(t)),n;if(e.kind==="move"){let s=r-e.start[0],l=o-e.start[1];n=[e.orig[0]+s,e.orig[1]+l,e.orig[2]+s,e.orig[3]+l]}else if(n=[e.fixed[0],e.fixed[1],r,o],Math.abs(n[2]-n[0])<25||Math.abs(n[3]-n[1])<25)return;this._zones=this._zones.map((s,l)=>l===e.i?n:s)}_zoneUp(t){this._zoneDrag&&t.pointerId===this._zoneDrag.id&&(this._zoneDrag=null)}_addZone(){if(!this._view||this._zones.length>=5)return;let t=this.renderRoot.querySelector(".map-wrap");if(!t)return;let e=t.clientWidth,r=t.clientHeight,o=Math.min(e,r)*.15,n=this._zones.length*18,[s,l]=this._view.toCm(e/2-o+n,r/2-o+n),[p,u]=this._view.toCm(e/2+o+n,r/2+o+n);this._zones=[...this._zones,[s,l,p,u]]}_renderZones(){return this._mode!=="zone"||!this._view||!this._layout?m:this._zones.map((t,e)=>{let r=this._zoneRect(t),o=n=>h`<div class="handle ${n}" @pointerdown=${s=>this._zoneDown(s,e,"resize",n)}></div>`;return h`<div
        class="zone-box"
        style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px"
        @pointerdown=${n=>this._zoneDown(n,e,"move")}
        @pointermove=${n=>this._zoneMove(n)}
        @pointerup=${n=>this._zoneUp(n)}
        @pointercancel=${n=>this._zoneUp(n)}
      >
        <span class="zone-label">${e+1}</span>
        ${o("tl")}${o("tr")}${o("bl")}${o("br")}
        <button
          class="zone-del ${r.top<44?"below":""}"
          aria-label="Delete zone ${e+1}"
          @pointerdown=${n=>n.stopPropagation()}
          @click=${()=>this._zones=this._zones.filter((n,s)=>s!==e)}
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
        <div class="dialog-body">${this._moreOpen?this._renderMore():m}</div>
      </dialog>`}_renderHeader(){let t=this._state,e=this._running,r=q(t.dock_status),o=pt(t.status);t.status==="error"&&t.error?o=t.error:e&&t.current.area!=null?o+=` \xB7 ${(t.current.area/1e4).toFixed(1)} m\xB2 \xB7 ${dt(Math.round((t.current.time??0)/60))}`:r&&(o+=` \xB7 ${r.toLowerCase()}`);let n=t.status==="error"?"err":e?"run":t.status==="docked"?"ok":"";return h`
      <div class="header">
        <div class="icon"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div>
        <div class="title">
          <div class="name">${this._config?.title??this._info.name}</div>
          <div class="sub">${t.online?o:"Offline"}</div>
        </div>
        <div class="right">
          ${t.battery!=null?h`<div class="battery"><ha-icon icon=${xe(t.battery,t.battery_status)}></ha-icon>${t.battery}%</div>`:m}
          <div class="pill ${n}">${pt(t.status)}</div>
        </div>
      </div>
    `}_renderMain(){let t=this._state,e=[["rooms","Rooms","MapSegmentationCapability"]];this._has("ZoneCleaningCapability")&&e.push(["zone","Zone","ZoneCleaningCapability"]),this._has("GoToLocationCapability")&&e.push(["goto","Go to","GoToLocationCapability"]);let r=this._view?Math.min(1.25,Math.max(.5,this._view.aspect)):.7;return h`
      ${this._renderHeader()}
      ${e.length>1?h`<div class="seg">
            ${e.map(([o,n])=>h`<button class=${this._mode===o?"on":""} @click=${()=>this._setMode(o)}>${n}</button>`)}
          </div>`:m}
      <div class="map-wrap" style="aspect-ratio: 1 / ${r}">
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
            </button>`:m}
      </div>
      ${this._renderLegend()}
      ${this._renderStartBar()} ${this._renderControls()}
      ${this._renderTiles()}
    `}_robotBadge(){let t=this._state;switch(t.status){case"cleaning":{let e=t.presets[ht]?.value??"vacuum";return e==="mop"?"mop":e==="vacuum_and_mop"||e==="vacuum_then_mop"?"both":"vacuum"}case"returning":return"returning";case"paused":return"paused";case"error":return"error";case"manual_control":return"manual";case"moving":return"moving";case"docked":case"idle":return t.battery_status==="charging"&&(t.battery??100)<100?"charging":"sleeping"}return null}_dockBadge(){switch(this._state.dock_status){case"emptying":return"emptying";case"cleaning":return"washing";case"drying":return"drying";case"error":return"dock-error"}return null}_renderBadges(){if(this._config?.animations===!1||!this._view||!this._layout||!this._state)return m;let t={charging:"mdi:lightning-bolt",vacuum:"mdi:fan",mop:"mdi:water",returning:"mdi:home-import-outline",paused:"mdi:pause",error:"mdi:alert",manual:"mdi:gamepad-variant-outline",moving:"mdi:navigation-variant",emptying:"mdi:arrow-collapse-down",washing:"mdi:water",drying:"mdi:heat-wave","dock-error":"mdi:alert"},e={charging:"Charging",sleeping:"Resting",vacuum:"Vacuuming",mop:"Mopping",both:"Vacuuming and mopping",returning:"Going home",paused:"Paused",error:"Error",manual:"Manual control",moving:"Moving",emptying:"Emptying dustbin",washing:"Washing mops",drying:"Drying mops","dock-error":"Dock error"},r=(p,u,d)=>{let g=p==="sleeping"?h`<span class="z z1">z</span><span class="z z2">z</span><span class="z z3">Z</span>`:p==="both"?h`<ha-icon class="i-vacuum" icon="mdi:fan"></ha-icon><ha-icon class="i-drop" icon="mdi:water"></ha-icon>`:p==="washing"?h`<ha-icon icon="mdi:water"></ha-icon><span class="bubble b1"></span><span class="bubble b2"></span>`:h`<ha-icon icon=${t[p]}></ha-icon>`,[v,$]=this._layout.split("x").map(Number),C=d==="left"?u[0]-34:u[0]+8,x=u[1]-40;return C=Math.max(4,Math.min(v-30,C)),x<4&&(x=u[1]+14),x=Math.min($-30,x),h`<div
        class="badge ${p}"
        style="left:${C}px;top:${x}px"
        role="img"
        aria-label=${e[p]}
        title=${e[p]}
      >
        ${g}
      </div>`},o=this._view.entityScreen("robot_position"),n=this._view.entityScreen("charger_location"),s=this._robotBadge(),l=this._dockBadge();return h`${o&&s?r(s,o,"left"):m}${n&&l?r(l,n,"right"):m}`}_renderLegend(){let t=this._view?.features()??[];if(!t.length)return m;let e={no_go_area:"No-go zone",no_mop_area:"No-mop zone",virtual_wall:"Virtual wall",carpet:"Carpet",ramp:"Ramp",threshold:"Threshold",curtain:"Curtain",obstacle:"Obstacle"};return h`<div class="legend">
      ${t.map(r=>h`<span><i class="sw ${r}"></i>${e[r]}</span>`)}
    </div>`}_setMode(t){this._mode=t,this._draft=null}_summary(){return this._mode==="zone"?this._zones.length?[`${this._zones.length} zone${this._zones.length>1?"s":""}`,"drag a zone to move it, its corners to resize"]:["No zone yet","tap Add zone, or drag on the map with a mouse"]:this._mode==="goto"?this._target?["Go to point","tap to move the pin"]:["Go to point","tap the map to place a pin"]:this._selected.length?[`${this._selected.length} room${this._selected.length>1?"s":""}`,this._selected.map(t=>this._roomName(t)).join(" \u2192 ")]:["Whole home","or tap rooms on the map"]}_renderStartBar(){let t=this._state,e=t.presets[ht],r=e?_e.filter(g=>e.options.includes(g)):[],[o,n]=this._summary(),s="Start";this._running&&t.status!=="returning"?s="Pause":t.status==="paused"?s="Resume":this._mode==="goto"&&(s="Go");let l=s!=="Start"&&s!=="Go"?!0:this._mode==="zone"?this._zones.length>0:this._mode==="goto"?!!this._target:!0,p=t.presets[Ct],u=t.presets[Et],d=[p&&this._fan?`${j(this._fan)} suction`:null,u&&this._water&&this._op!=="vacuum"?`${j(this._water)} water`:null,`${this._iterations}\xD7`].filter(Boolean).join(" \xB7 ");return h`
      <div class="startbar">
        <div class="summary"><b>${o}</b><span>${n}</span>
          ${this._selected.length&&this._mode==="rooms"?h`<button class="text-btn" @click=${()=>this._selected=[]}>Clear</button>`:m}
        </div>
        <div class="row">
          ${r.length>1?h`<div class="seg inner">
                ${r.map(g=>h`<button class=${this._op===g?"on":""} @click=${()=>this._op=g}>${j(g)}</button>`)}
              </div>`:h`<div class="spacer"></div>`}
          <button class="start" ?disabled=${!l} @click=${this._start}>${s}</button>
        </div>
        <button class="options-toggle" aria-expanded=${this._optionsOpen?"true":"false"} @click=${()=>this._optionsOpen=!this._optionsOpen}>
          <span>${d}</span><b>${this._optionsOpen?"Hide":"Options"}</b>
        </button>
        <div class="options-wrap ${this._optionsOpen?"open":""}" ?inert=${!this._optionsOpen}>
          <div class="options">
              ${p?this._optRow("Suction",p.options,this._fan,g=>this._fan=g):m}
              ${u&&this._op!=="vacuum"?this._optRow("Water",u.options,this._water,g=>this._water=g):m}
              ${this._optRow("Passes",["1","2","3"],String(this._iterations),g=>this._iterations=Number(g),g=>`${g}\xD7`)}
              ${e?.options.includes("vacuum_then_mop")&&this._op==="vacuum_and_mop"?this._optRow("Order",["together","then"],this._thenMop?"then":"together",g=>this._thenMop=g==="then",g=>g==="then"?"Vacuum first, then mop":"Together"):m}
            </div>
        </div>
      </div>
    `}_optRow(t,e,r,o,n=j){return h`<div class="opt">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(s=>h`<button class=${r===s?"on":""} @click=${()=>o(s)}>${n(s)}</button>`)}
      </div>
    </div>`}_renderControls(){let t=(e,r,o,n=!0)=>n?h`<button class="ctl" @click=${o}><ha-icon icon=${e}></ha-icon><span>${r}</span></button>`:m;return h`<div class="controls">
      ${t("mdi:stop","Stop",()=>this._send("operation",{operation:"STOP"}))}
      ${t("mdi:home-import-outline","Dock",()=>this._send("operation",{operation:"HOME"}))}
      ${t("mdi:map-marker-question-outline","Locate",()=>this._send("locate"),this._has("LocateCapability"))}
      ${t("mdi:delete-empty-outline","Empty bin",()=>this._send("empty_dock"),this._has("AutoEmptyDockManualTriggerCapability"))}
    </div>`}_openMore(t){this._moreOpen=!0,this.updateComplete.then(()=>requestAnimationFrame(()=>{let e=this.renderRoot.querySelector("dialog.more"),r=this.renderRoot.querySelector(`#sec-${t}`);!e||!r||(e.scrollTop=t==="dock"?0:r.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop-12)}))}_renderTiles(){let t=this._state,r=Object.values(t.consumables).map(d=>({...d,pct:Tt(d)})).filter(d=>d.pct!=null).sort((d,g)=>d.pct-g.pct)[0],o="All good",n="";r&&r.pct<=0?(o=`${r.name}: replace`,n="bad"):r&&r.pct<Pt&&(o=`${r.name} ${r.pct}%`,n="warn");let s=this._has("AutoEmptyDockManualTriggerCapability")||!!t.dock_status,l=q(t.dock_status)??(t.status==="docked"?"Robot docked":"Idle"),p=!!q(t.dock_status),u=(d,g,v,$,C=m,x="")=>h`<button class="tile ${x}" @click=${()=>this._openMore(d)}>
      <span class="tile-icon"><ha-icon icon=${g}></ha-icon></span>
      <span class="tile-text"><b>${v}</b><span>${$}</span></span>
      ${C}
    </button>`;return h`<div class="tiles">
      ${s?u("dock","mdi:home-lightning-bolt-outline","Dock",l,m,p?"busy":""):m}
      ${Object.keys(t.consumables).length?u("consumables","mdi:wrench-outline","Consumables",h`<span class=${n}>${o}</span>`,r?h`<span class="tile-bar"><i class=${n} style="width:${Math.max(4,r.pct)}%"></i></span>`:m,n?`t-${n}`:""):m}
      ${u("settings","mdi:cog-outline","Settings","Carpets, sound\u2026")}
    </div>`}_moreHint(){let t=this._state,r=Object.values(t.consumables).map(o=>({...o,pct:Tt(o)})).filter(o=>o.pct!=null).sort((o,n)=>o.pct-n.pct)[0];return r&&r.pct<=0?h`<span class="bad"><ha-icon icon="mdi:alert-circle"></ha-icon>${r.name} needs replacing</span>`:r&&r.pct<Pt?h`<span class="warn">${r.name} ${r.pct}%</span>`:q(t.dock_status)??""}_renderMore(){let t=this._state,e=[["CarpetModeControlCapability","Carpet boost"],["ObstacleAvoidanceControlCapability","Obstacle avoidance"],["PetObstacleAvoidanceControlCapability","Pet waste detection"],["KeyLockCapability","Child lock"]],r=Object.entries(t.consumables);return h`
      <div class="header">
        <div class="title"><div class="name">${this._info.name}</div><div class="sub">${pt(t.status)}</div></div>
        <button class="close" aria-label="Close" @click=${()=>this._moreOpen=!1}><ha-icon icon="mdi:close"></ha-icon></button>
      </div>

      ${this._has("AutoEmptyDockManualTriggerCapability")||t.dock_status?h`<h3 id="sec-dock">Dock</h3>
            <div class="rowline"><span>Status</span><span class="muted">${q(t.dock_status)??"Idle"}</span></div>
            ${this._has("AutoEmptyDockManualTriggerCapability")?h`<div class="rowline"><span>Empty the dustbin now</span><button class="small-btn" @click=${()=>this._send("empty_dock")}>Empty</button></div>`:m}`:m}

      ${r.length?h`<h3 id="sec-consumables">Consumables</h3>
            ${r.map(([o,n])=>{let s=Tt(n),l=(n.value??1)<=0||s===0,p=s!=null?s<Pt:(n.value??0)<600,u=n.unit==="%"?`${n.value??"\u2013"}%`:s!=null?`${s}% \xB7 ${dt(n.value)}`:dt(n.value);return h`<div class="cons">
                <div class="cons-main">
                  <div class="cons-top">
                    <span>${n.name}</span>
                    ${l?h`<ha-icon class="cons-alert" icon="mdi:alert-circle" title="Needs replacing" aria-label="Needs replacing"></ha-icon>`:m}
                    <span class="cons-val ${l?"bad":p?"warn":"muted"}">${u}</span>
                  </div>
                  ${s!=null?h`<div class="bar"><div class=${p?"low":""} style="width:${Math.max(0,Math.min(100,s))}%"></div></div>`:m}
                </div>
                <button class="small-btn" @click=${()=>this._confirmReset(o,n.name)}>Reset</button>
              </div>`})}`:m}

      <h3 id="sec-settings">Robot settings</h3>
      ${t.carpet_sensor_mode?this._settingSeg("On carpets",t.carpet_sensor_mode.options,t.carpet_sensor_mode.value,o=>this._send("set_carpet_sensor_mode",{value:o})):m}
      ${e.filter(([o])=>o in t.toggles).map(([o,n])=>h`<div class="rowline">
            <span>${n}</span>
            <ha-switch .checked=${t.toggles[o]} @change=${s=>this._send("set_toggle",{capability:o,value:s.target.checked})}></ha-switch>
          </div>`)}
      ${t.volume!=null?h`<div class="rowline">
            <span>Volume</span>
            <input type="range" min="0" max="100" .value=${String(t.volume)} aria-label="Volume"
              @change=${o=>this._send("set_volume",{value:Number(o.target.value)})} />
          </div>`:m}
      ${t.total.count!=null?h`<h3>Totals</h3>
            <div class="stats">
              <div><span>Area</span><b>${t.total.area!=null?Math.round(t.total.area/1e4):"\u2013"} m²</b></div>
              <div><span>Cleanups</span><b>${t.total.count}</b></div>
              <div><span>Run time</span><b>${t.total.time!=null?Math.round(t.total.time/3600):"\u2013"} h</b></div>
            </div>`:m}
      ${this._info.has_rest?m:h`<p class="note">Mop washing and drying, wash temperature and more need the robot's address. Add it in the integration's settings.</p>`}
    `}_settingSeg(t,e,r,o){return h`<div class="rowline">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(n=>h`<button class=${r===n?"on":""} @click=${()=>o(n)}>${j(n)}</button>`)}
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
  `;var Pt=15;function Tt(a){return a.value==null?null:a.unit==="%"?Math.max(0,Math.round(a.value)):a.max?Math.max(0,Math.min(100,Math.round(a.value/a.max*100))):null}function xe(a,i){let t=Math.max(10,Math.min(100,Math.round(a/10)*10));return i==="charging"?t===100?"mdi:battery-charging-100":`mdi:battery-charging-${t}`:t===100?"mdi:battery":`mdi:battery-${t}`}var ye={robot:"Robot",title:"Title (optional)",rotate:"Rotate map",mirror_x:"Mirror left\u2013right",mirror_y:"Mirror up\u2013down",animations:"Animate the robot and dock status"},Y=class extends P{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return h``;let t=[{name:"robot",selector:{select:{mode:"dropdown",options:this._robots.map(e=>({value:e.entry_id,label:e.name}))}}},{name:"title",selector:{text:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:[{value:"0",label:"No rotation"},{value:"90",label:"90\xB0 clockwise"},{value:"180",label:"180\xB0"},{value:"270",label:"90\xB0 counter-clockwise"}]}}},{type:"grid",name:"",schema:[{name:"mirror_x",selector:{boolean:{}}},{name:"mirror_y",selector:{boolean:{}}}]},{name:"animations",selector:{boolean:{}}}];return h`
      <ha-form
        .hass=${this.hass}
        .data=${{...this._config,rotate:String(this._config.rotate??0),animations:this._config.animations!==!1}}
        .schema=${t}
        .computeLabel=${e=>ye[e.name]??e.name}
        @value-changed=${this._changed}
      ></ha-form>
      ${this._robots.length===0?h`<p>No robots found. Set one up under Settings › Devices & services › Add integration › MQTT Vacuum Hub.</p>`:""}
    `}_changed(t){let e={...t.detail.value},r=Number(e.rotate)||0;r?e.rotate=r:delete e.rotate;for(let n of["title","mirror_x","mirror_y"])e[n]||delete e[n];e.animations!==!1&&delete e.animations;let o=e;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:o},bubbles:!0,composed:!0}))}};Y.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}},Y.styles=Z`
    p {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `;var $e="0.1.0";customElements.get("mqtt-vacuum-card")||customElements.define("mqtt-vacuum-card",W);customElements.get("mqtt-vacuum-card-editor")||customElements.define("mqtt-vacuum-card-editor",Y);var ut=window;ut.customCards=ut.customCards||[];ut.customCards.some(a=>a.type==="mqtt-vacuum-card")||ut.customCards.push({type:"mqtt-vacuum-card",name:"MQTT Vacuum card",description:"Live map of a Valetudo robot: tap rooms to clean them.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});console.info(`%c MQTT-VACUUM-HUB %c ${$e} `,"color:#fff;background:#03a9f4;font-weight:700","");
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
