var rt=globalThis,ot=rt.ShadowRoot&&(rt.ShadyCSS===void 0||rt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,mt=Symbol(),Tt=new WeakMap,G=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==mt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(ot&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=Tt.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&Tt.set(t,s))}return s}toString(){return this.cssText}},Ot=a=>new G(typeof a=="string"?a:a+"",void 0,mt),F=(a,...s)=>{let t=a.length===1?a[0]:s.reduce((e,i,o)=>e+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[o+1],a[0]);return new G(t,a,mt)},Lt=(a,s)=>{if(ot)a.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=rt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,a.appendChild(e)}},gt=ot?a=>a:a=>a instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return Ot(t)})(a):a;var{is:te,defineProperty:ee,getOwnPropertyDescriptor:se,getOwnPropertyNames:ie,getOwnPropertySymbols:re,getPrototypeOf:oe}=Object,nt=globalThis,Ut=nt.trustedTypes,ne=Ut?Ut.emptyScript:"",ae=nt.reactiveElementPolyfillSupport,Z=(a,s)=>a,ft={toAttribute(a,s){switch(s){case Boolean:a=a?ne:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,s){let t=a;switch(s){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Ht=(a,s)=>!te(a,s),Dt={attribute:!0,type:String,converter:ft,reflect:!1,useDefault:!1,hasChanged:Ht};Symbol.metadata??=Symbol("metadata"),nt.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=Dt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&ee(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:o}=se(this.prototype,s)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let r=i?.call(this);o?.call(this,n),this.requestUpdate(s,r,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Dt}static _$Ei(){if(this.hasOwnProperty(Z("elementProperties")))return;let s=oe(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(Z("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Z("properties"))){let t=this.properties,e=[...ie(t),...re(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(gt(i))}else s!==void 0&&t.push(gt(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Lt(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let o=(e.converter?.toAttribute!==void 0?e.converter:ft).toAttribute(t,e.type);this._$Em=s,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let o=e.getPropertyOptions(i),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:ft;this._$Em=i;let r=n.fromAttribute(t,o.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(s,t,e,i=!1,o){if(s!==void 0){let n=this.constructor;if(i===!1&&(o=this[s]),e??=n.getPropertyOptions(s),!((e.hasChanged??Ht)(o,t)||e.useDefault&&e.reflect&&o===this._$Ej?.get(s)&&!this.hasAttribute(n._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:o},n){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,n??t??this[s]),o!==!0||n!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,o]of e){let{wrapped:n}=o,r=this[i];n!==!0||this._$AL.has(i)||r===void 0||this.C(i,void 0,o,r)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[Z("elementProperties")]=new Map,R[Z("finalized")]=new Map,ae?.({ReactiveElement:R}),(nt.reactiveElementVersions??=[]).push("2.1.2");var wt=globalThis,It=a=>a,at=wt.trustedTypes,Nt=at?at.createPolicy("lit-html",{createHTML:a=>a}):void 0,Yt="$lit$",O=`lit$${Math.random().toFixed(9).slice(2)}$`,Xt="?"+O,le=`<${Xt}>`,D=document,Q=()=>D.createComment(""),J=a=>a===null||typeof a!="object"&&typeof a!="function",St=Array.isArray,ce=a=>St(a)||typeof a?.[Symbol.iterator]=="function",bt=`[ 	
\f\r]`,K=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Vt=/-->/g,Bt=/>/g,L=RegExp(`>|${bt}(?:([^\\s"'>=/]+)(${bt}*=${bt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),jt=/'/g,qt=/"/g,Gt=/^(?:script|style|textarea|title)$/i,kt=a=>(s,...t)=>({_$litType$:a,strings:s,values:t}),u=kt(1),ke=kt(2),Ae=kt(3),H=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),Wt=new WeakMap,U=D.createTreeWalker(D,129);function Ft(a,s){if(!St(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Nt!==void 0?Nt.createHTML(s):s}var pe=(a,s)=>{let t=a.length-1,e=[],i,o=s===2?"<svg>":s===3?"<math>":"",n=K;for(let r=0;r<t;r++){let l=a[r],p,d,h=-1,g=0;for(;g<l.length&&(n.lastIndex=g,d=n.exec(l),d!==null);)g=n.lastIndex,n===K?d[1]==="!--"?n=Vt:d[1]!==void 0?n=Bt:d[2]!==void 0?(Gt.test(d[2])&&(i=RegExp("</"+d[2],"g")),n=L):d[3]!==void 0&&(n=L):n===L?d[0]===">"?(n=i??K,h=-1):d[1]===void 0?h=-2:(h=n.lastIndex-d[2].length,p=d[1],n=d[3]===void 0?L:d[3]==='"'?qt:jt):n===qt||n===jt?n=L:n===Vt||n===Bt?n=K:(n=L,i=void 0);let x=n===L&&a[r+1].startsWith("/>")?" ":"";o+=n===K?l+le:h>=0?(e.push(p),l.slice(0,h)+Yt+l.slice(h)+O+x):l+O+(h===-2?r:x)}return[Ft(a,o+(a[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},tt=class a{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let o=0,n=0,r=s.length-1,l=this.parts,[p,d]=pe(s,t);if(this.el=a.createElement(p,e),U.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=U.nextNode())!==null&&l.length<r;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Yt)){let g=d[n++],x=i.getAttribute(h).split(O),$=/([.?@])?(.*)/.exec(g);l.push({type:1,index:o,name:$[2],strings:x,ctor:$[1]==="."?vt:$[1]==="?"?xt:$[1]==="@"?yt:V}),i.removeAttribute(h)}else h.startsWith(O)&&(l.push({type:6,index:o}),i.removeAttribute(h));if(Gt.test(i.tagName)){let h=i.textContent.split(O),g=h.length-1;if(g>0){i.textContent=at?at.emptyScript:"";for(let x=0;x<g;x++)i.append(h[x],Q()),U.nextNode(),l.push({type:2,index:++o});i.append(h[g],Q())}}}else if(i.nodeType===8)if(i.data===Xt)l.push({type:2,index:o});else{let h=-1;for(;(h=i.data.indexOf(O,h+1))!==-1;)l.push({type:7,index:o}),h+=O.length-1}o++}}static createElement(s,t){let e=D.createElement("template");return e.innerHTML=s,e}};function N(a,s,t=a,e){if(s===H)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,o=J(s)?void 0:s._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(a),i._$AT(a,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=N(a,i._$AS(a,s.values),i,e)),s}var _t=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??D).importNode(t,!0);U.currentNode=i;let o=U.nextNode(),n=0,r=0,l=e[0];for(;l!==void 0;){if(n===l.index){let p;l.type===2?p=new et(o,o.nextSibling,this,s):l.type===1?p=new l.ctor(o,l.name,l.strings,this,s):l.type===6&&(p=new $t(o,this,s)),this._$AV.push(p),l=e[++r]}n!==l?.index&&(o=U.nextNode(),n++)}return U.currentNode=D,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},et=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=N(this,s,t),J(s)?s===f||s==null||s===""?(this._$AH!==f&&this._$AR(),this._$AH=f):s!==this._$AH&&s!==H&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):ce(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==f&&J(this._$AH)?this._$AA.nextSibling.data=s:this.T(D.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=tt.createElement(Ft(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let o=new _t(i,this),n=o.u(this.options);o.p(t),this.T(n),this._$AH=o}}_$AC(s){let t=Wt.get(s.strings);return t===void 0&&Wt.set(s.strings,t=new tt(s)),t}k(s){St(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let o of s)i===t.length?t.push(e=new a(this.O(Q()),this.O(Q()),this,this.options)):e=t[i],e._$AI(o),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=It(s).nextSibling;It(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},V=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,o){this.type=1,this._$AH=f,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=o,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=f}_$AI(s,t=this,e,i){let o=this.strings,n=!1;if(o===void 0)s=N(this,s,t,0),n=!J(s)||s!==this._$AH&&s!==H,n&&(this._$AH=s);else{let r=s,l,p;for(s=o[0],l=0;l<o.length-1;l++)p=N(this,r[e+l],t,l),p===H&&(p=this._$AH[l]),n||=!J(p)||p!==this._$AH[l],p===f?s=f:s!==f&&(s+=(p??"")+o[l+1]),this._$AH[l]=p}n&&!i&&this.j(s)}j(s){s===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},vt=class extends V{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===f?void 0:s}},xt=class extends V{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==f)}},yt=class extends V{constructor(s,t,e,i,o){super(s,t,e,i,o),this.type=5}_$AI(s,t=this){if((s=N(this,s,t,0)??f)===H)return;let e=this._$AH,i=s===f&&e!==f||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,o=s!==f&&(e===f||i);i&&this.element.removeEventListener(this.name,this,e),o&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},$t=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){N(this,s)}};var he=wt.litHtmlPolyfillSupport;he?.(tt,et),(wt.litHtmlVersions??=[]).push("3.3.3");var Zt=(a,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let o=t?.renderBefore??null;e._$litPart$=i=new et(s.insertBefore(Q(),o),o,void 0,t??{})}return i._$AI(a),i};var At=globalThis,z=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Zt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return H}};z._$litElement$=!0,z.finalized=!0,At.litElementHydrateSupport?.({LitElement:z});var de=At.litElementPolyfillSupport;de?.({LitElement:z});(At.litElementVersions??=[]).push("4.2.2");var ue=["no_go_area","no_mop_area","virtual_wall","carpet","ramp","threshold","curtain","obstacle"];var lt=class{constructor(s,t={}){this.minX=0;this.minY=0;this.w=1;this.h=1;this.rows=new Map;this.segOrder=[];this.scale=1;this.m=[1,0,0,0,1,0];this.vw=1;this.vh=1;this.offX=0;this.offY=0;this.map=s;let e=1/0,i=1/0,o=-1/0,n=-1/0;for(let S of s.layers){let b=S.pixels;for(let P=0;P<b.length;P+=3){let C=b[P],k=b[P+1],T=b[P+2];if(C<e&&(e=C),C+T-1>o&&(o=C+T-1),k<i&&(i=k),k>n&&(n=k),S.type==="segment"&&S.segmentId!=null){let I=this.rows.get(k);I||this.rows.set(k,I=[]),I.push({x0:C,x1:C+T-1,seg:String(S.segmentId)})}}S.type==="segment"&&S.segmentId!=null&&this.segOrder.push(String(S.segmentId))}isFinite(e)||(e=i=0,o=n=1),this.minX=e-4,this.minY=i-4,this.w=o-e+1+4*2,this.h=n-i+1+4*2;let[r,l,p]=[1,0,-this.minX],[d,h,g]=[0,1,-this.minY],x=this.w,$=this.h;t.mirrorX&&([r,l,p]=[-r,-l,x-p]),t.mirrorY&&([d,h,g]=[-d,-h,$-g]);let W=t.rotate??0;W===90?([r,l,p,d,h,g]=[-d,-h,$-g,r,l,p],[x,$]=[$,x]):W===180?[r,l,p,d,h,g]=[-r,-l,x-p,-d,-h,$-g]:W===270&&([r,l,p,d,h,g]=[d,h,g,-r,-l,x-p],[x,$]=[$,x]),this.m=[r,l,p,d,h,g],this.vw=x,this.vh=$}features(){let s=new Set(this.map.entities.map(t=>t.type));return ue.filter(t=>s.has(t))}get aspect(){return this.vh/this.vw}get pixelSize(){return this.map.pixelSize||5}draw(s,t,e,i,o){let n=window.devicePixelRatio||1;s.width=Math.round(t*n),s.height=Math.round(e*n);let r=s.getContext("2d");if(!r)return;this.scale=Math.min(t/this.vw,e/this.vh);let l=(t-this.vw*this.scale)/2,p=(e-this.vh*this.scale)/2;this.offX=l,this.offY=p,r.setTransform(n,0,0,n,0,0),r.clearRect(0,0,t,e),r.save();let[d,h,g,x,$,W]=this.m,S=this.scale;r.transform(S*d,S*x,S*h,S*$,l+S*g,p+S*W);let b=1/this.scale,P=(c,m)=>{r.fillStyle=m,r.beginPath();for(let _=0;_<c.length;_+=3)r.rect(c[_],c[_+1],c[_+2]+b*.2,1+b*.2);r.fill()};for(let c of this.map.layers)c.type==="floor"&&P(c.pixels,i.floor);for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null)continue;let m=String(c.segmentId),_=o.selected.includes(m),y=this.segOrder.indexOf(m);P(c.pixels,_?i.selected:i.rooms[y%i.rooms.length])}for(let c of this.map.layers)c.type==="wall"&&P(c.pixels,i.wall);let C=this.pixelSize,k=c=>{let m=[];for(let _=0;_+1<c.length;_+=2)m.push([c[_]/C,c[_+1]/C]);return m},T=(c,m,_)=>{let y=k(c);y.length<3||(r.beginPath(),y.forEach(([v,w],A)=>A?r.lineTo(v,w):r.moveTo(v,w)),r.closePath(),r.fillStyle=_,r.fill(),r.lineWidth=1.5*b,r.strokeStyle=m,r.stroke())},I=(c,m,_,y)=>{let v=k(c);if(v.length<3)return;let w=v.map(M=>M[0]),A=v.map(M=>M[1]),[X,Qt,st,it]=[Math.min(...w),Math.max(...w),Math.min(...A),Math.max(...A)];r.save(),r.beginPath(),v.forEach(([M,Rt],Jt)=>Jt?r.lineTo(M,Rt):r.moveTo(M,Rt)),r.closePath(),r.fillStyle=E(m,.12),r.fill(),r.clip(),r.beginPath();let Pt=Qt-X+(it-st);for(let M=-Pt;M<=Pt;M+=_*b)r.moveTo(X+M,y>0?st:it),r.lineTo(X+M+(it-st),y>0?it:st);r.lineWidth=1.2*b,r.strokeStyle=E(m,.55),r.stroke(),r.restore()},Y=(c,m,_,y=[])=>{let v=k(c);v.length<2||(r.beginPath(),v.forEach(([w,A],X)=>X?r.lineTo(w,A):r.moveTo(w,A)),r.setLineDash(y.map(w=>w*b)),r.lineWidth=_*b,r.strokeStyle=m,r.lineJoin="round",r.stroke(),r.setLineDash([]))},dt=null,ut=null;for(let c of this.map.entities)switch(c.type){case"path":Y(c.points,i.path,1);break;case"predicted_path":Y(c.points,i.path,1,[4,4]);break;case"no_go_area":T(c.points,i.noGo,E(i.noGo,.18));break;case"no_mop_area":T(c.points,i.noMop,E(i.noMop,.18));break;case"active_zone":T(c.points,i.primary,E(i.primary,.15));break;case"virtual_wall":Y(c.points,i.noGo,2.5);break;case"carpet":I(c.points,i.carpet,5,1);break;case"ramp":I(c.points,i.ramp,7,-1),T(c.points,i.ramp,"transparent");break;case"threshold":Y(c.points,i.threshold,3,[3,2]);break;case"curtain":Y(c.points,i.curtain,2.5,[6,3]);break;case"obstacle":{let[m,_]=k(c.points)[0]??[];m!=null&&(r.beginPath(),r.arc(m,_,4*b,0,Math.PI*2),r.fillStyle=i.warn,r.fill(),r.lineWidth=1.5*b,r.strokeStyle=i.robot,r.stroke());break}case"charger_location":ut=k(c.points)[0]??null;break;case"robot_position":{let m=k(c.points)[0];m&&(dt={x:m[0],y:m[1],angle:c.angle??0});break}}for(let c of[...o.zones,...o.draftZone?[o.draftZone]:[]]){let[m,_,y,v]=c.map(w=>w/C);r.fillStyle=E(i.primary,.18),r.fillRect(Math.min(m,y),Math.min(_,v),Math.abs(y-m),Math.abs(v-_)),r.setLineDash([5*b,4*b]),r.lineWidth=2*b,r.strokeStyle=i.primary,r.strokeRect(Math.min(m,y),Math.min(_,v),Math.abs(y-m),Math.abs(v-_)),r.setLineDash([])}if(ut){let[c,m]=ut;r.beginPath(),r.roundRect(c-6*b,m-6*b,12*b,12*b,3*b),r.fillStyle=i.labelBg,r.fill(),r.lineWidth=1.5*b,r.strokeStyle=i.text,r.stroke(),r.beginPath(),r.moveTo(c+1*b,m-4*b),r.lineTo(c-2.5*b,m+.5*b),r.lineTo(c+.5*b,m+.5*b),r.lineTo(c-1*b,m+4*b),r.strokeStyle=i.primary,r.stroke()}if(dt){let{x:c,y:m,angle:_}=dt;r.save(),r.translate(c,m),r.rotate((_-90)*Math.PI/180),r.beginPath(),r.arc(0,0,8*b,0,Math.PI*2),r.fillStyle=i.robot,r.fill(),r.lineWidth=3*b,r.strokeStyle=i.primary,r.stroke(),r.beginPath(),r.moveTo(3*b,0),r.lineTo(7*b,0),r.lineWidth=2*b,r.stroke(),r.restore()}if(r.restore(),o.target){let[c,m]=this.toScreen(o.target[0]/C,o.target[1]/C);r.beginPath(),r.moveTo(c,m),r.arc(c,m-14,7,Math.PI*.8,Math.PI*2.2),r.closePath(),r.fillStyle=i.primary,r.fill(),r.beginPath(),r.arc(c,m-14,2.8,0,Math.PI*2),r.fillStyle=i.robot,r.fill()}r.textAlign="center",r.textBaseline="middle";for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null||c.mid[0]==null)continue;let m=String(c.segmentId),_=o.labels[m]??c.name??"",[y,v]=this.toScreen(c.mid[0]+.5,c.mid[1]+.5),w=o.selected.indexOf(m);if(_){r.font="500 12px Roboto, system-ui, sans-serif";let A=r.measureText(_).width;r.fillStyle=i.labelBg,r.beginPath(),r.roundRect(y-A/2-6,v-10,A+12,20,10),r.fill(),r.fillStyle=i.text,r.fillText(_,y,v+.5)}if(w>=0){let A=y+(_?r.measureText(_).width/2+12:0);r.beginPath(),r.arc(A,v-10,10,0,Math.PI*2),r.fillStyle=i.primary,r.fill(),r.fillStyle=i.robot,r.font="700 11px Roboto, sans-serif",r.fillText(String(w+1),A,v-9.5)}}}toScreen(s,t){let[e,i,o,n,r,l]=this.m;return[this.offX+(e*s+i*t+o)*this.scale,this.offY+(n*s+r*t+l)*this.scale]}toPixel(s,t){let[e,i,o,n,r,l]=this.m,p=(s-this.offX)/this.scale-o,d=(t-this.offY)/this.scale-l,h=e*r-i*n;return[(r*p-i*d)/h,(-n*p+e*d)/h]}toCm(s,t){let[e,i]=this.toPixel(s,t);return[Math.round(e*this.pixelSize),Math.round(i*this.pixelSize)]}segmentAt(s,t){let[e,i]=this.toPixel(s,t),o=Math.floor(i),n=Math.floor(e);for(let r of[0,-1,1,-2,2]){let l=this.rows.get(o+r);if(l)for(let p of[0,-1,1,-2,2]){let d=l.find(h=>n+p>=h.x0&&n+p<=h.x1);if(d)return d.seg}}return null}};function E(a,s){let t=a.trim();if(t.startsWith("#")){let i=t.slice(1);i.length===3&&(i=i.split("").map(n=>n+n).join(""));let o=parseInt(i.slice(0,6),16);return`rgba(${o>>16&255}, ${o>>8&255}, ${o&255}, ${s})`}let e=t.match(/rgba?\(([^)]+)\)/);if(e){let[i,o,n]=e[1].split(",").map(r=>r.trim());return`rgba(${i}, ${o}, ${n}, ${s})`}return t}var me={off:"Off",min:"Min",low:"Low",medium:"Medium",high:"High",max:"Max",turbo:"Turbo",vacuum:"Vacuum",mop:"Mop",vacuum_and_mop:"Both",vacuum_then_mop:"Vacuum, then mop",lift:"Lift mop",avoid:"Avoid"};function B(a){return a?me[a]??a.charAt(0).toUpperCase()+a.slice(1).replace(/_/g," "):"\u2013"}var ge={docked:"Docked",idle:"Idle",cleaning:"Cleaning",returning:"Returning to dock",paused:"Paused",error:"Error",manual_control:"Manual control",moving:"Moving"};function ct(a){return a?ge[a]??a:"Unknown"}var Kt={emptying:"Emptying dustbin",cleaning:"Washing mops",drying:"Drying mops",pause:"Paused",error:"Dock error"};function pt(a){return a&&Kt[a]?Kt[a]:null}function Ct(a){if(a==null)return"\u2013";if(a<60)return`${a} min`;let s=Math.floor(a/60);return s<100?`${s} h ${a%60} min`:`${s} h`}var Et="OperationModeControlCapability",Mt="FanSpeedControlCapability",zt="WaterUsageControlCapability",fe=["vacuum","mop","vacuum_and_mop"],be=["cleaning","moving","returning"],j=class extends z{constructor(){super(...arguments);this._mode="rooms";this._selected=[];this._zones=[];this._draft=null;this._target=null;this._iterations=1;this._thenMop=!1;this._optionsOpen=!1;this._moreOpen=!1;this._layout="";this._zoneDrag=null;this._pointer=null;this._onDown=t=>{if(!this._view)return;let[e,i]=this._pos(t);if(this._pointer={id:t.pointerId,x:e,y:i,moved:!1},this._mode==="zone"&&t.pointerType!=="touch"){t.currentTarget.setPointerCapture(t.pointerId);let[o,n]=this._view.toCm(e,i);this._draft=[o,n,o,n]}};this._onMove=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,i]=this._pos(t);if(Math.hypot(e-this._pointer.x,i-this._pointer.y)>6&&(this._pointer.moved=!0),this._mode==="zone"&&this._draft){let[o,n]=this._view.toCm(e,i);this._draft=[this._draft[0],this._draft[1],o,n]}};this._onUp=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,i]=this._pos(t),o=this._pointer.moved;if(this._pointer=null,this._mode==="zone"){let r=this._draft;this._draft=null,r&&o&&Math.abs(r[2]-r[0])>20&&Math.abs(r[3]-r[1])>20&&this._zones.length<5&&(this._zones=[...this._zones,r]);return}if(o)return;if(this._mode==="goto"){this._target=this._view.toCm(e,i);return}let n=this._view.segmentAt(e,i);n&&(this._selected=this._selected.includes(n)?this._selected.filter(r=>r!==n):[...this._selected,n])}}static getConfigElement(){return document.createElement("mqtt-vacuum-card-editor")}static getStubConfig(){return{type:"custom:mqtt-vacuum-card"}}setConfig(t){this._config={...t},this._subscribedTo&&t.robot&&t.robot!==this._subscribedTo&&this._unsubscribe()}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe(),this._resize?.disconnect(),this._resize=void 0}updated(t){if(t.has("hass")&&this._subscribe(),(t.has("_map")||t.has("_config"))&&(this._view=this._map?new lt(this._map,{rotate:Number(this._config?.rotate)||0,mirrorX:!!this._config?.mirror_x,mirrorY:!!this._config?.mirror_y}):void 0),this._drawMap(),t.has("_moreOpen")){let i=this.renderRoot.querySelector("dialog.more");i&&this._moreOpen&&!i.open&&(i.classList.remove("closing"),i.showModal()),i&&!this._moreOpen&&i.open&&this._animateClose(i)}let e=this.renderRoot.querySelector(".map-wrap");e&&!this._resize&&(this._resize=new ResizeObserver(()=>this._drawMap()),this._resize.observe(e))}async _subscribe(){if(!this.hass||!this._config||this._unsub||!this.isConnected)return;let t=this._config.robot;if(!t){try{t=(await this.hass.callWS({type:"mqtt_vacuum_hub/robots"}))[0]?.entry_id}catch{this._error="The MQTT Vacuum Hub integration isn't set up yet.";return}if(!t){this._error="No robots set up yet. Add one under Settings \u203A Devices & services.";return}}this._unsub||(this._subscribedTo=t,this._unsub=this.hass.connection.subscribeMessage(e=>this._onEvent(e),{type:"mqtt_vacuum_hub/subscribe",entry_id:t}),this._unsub.catch(e=>{this._error=e?.message??"Robot not found",this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._subscribedTo=void 0}_onEvent(t){if(t.removed){this._error="This robot was removed.";return}if(this._error=void 0,t.info&&(this._info=t.info),t.map!==void 0&&(this._map=t.map),t.state){let e=!this._state;if(this._state=t.state,e){let i=t.state.presets,o=i[Et]?.value??void 0;this._thenMop=o==="vacuum_then_mop",this._op=o==="vacuum_then_mop"?"vacuum_and_mop":o,this._fan=i[Mt]?.value??void 0,this._water=i[zt]?.value??void 0}}}async _send(t,e={}){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/command",entry_id:this._info.entry_id,command:t,params:e})}catch(i){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${i?.message??i}`},bubbles:!0,composed:!0}))}}_has(t){return this._state?.capabilities.includes(t)??!1}_roomName(t){return this._info?.area_names[t]??this._state?.segments[t]??`Room ${t}`}get _running(){return be.includes(this._state?.status??"")}_cleanParams(){let t={iterations:this._iterations};return this._op&&(t.operation_mode=this._op==="vacuum_and_mop"&&this._thenMop?"vacuum_then_mop":this._op),this._fan&&(t.fan_speed=this._fan),this._water&&this._op!=="vacuum"&&(t.water_usage=this._water),t}async _start(){let t=this._state?.status;if(this._running&&t!=="returning")return this._send("operation",{operation:"PAUSE"});if(t==="paused")return this._send("operation",{operation:"START"});if(this._mode==="goto"){if(!this._target)return;await this._send("go_to",{x:this._target[0],y:this._target[1]}),this._target=null;return}if(this._mode==="zone"){if(!this._zones.length)return;await this._send("clean_zones",{zones:this._zones,...this._cleanParams()}),this._zones=[];return}if(this._selected.length){await this._send("clean_segments",{segment_ids:this._selected,custom_order:!0,...this._cleanParams()}),this._selected=[];return}let e=this._cleanParams();e.operation_mode&&await this._send("set_preset",{capability:Et,value:e.operation_mode}),e.fan_speed&&await this._send("set_preset",{capability:Mt,value:e.fan_speed}),e.water_usage&&await this._send("set_preset",{capability:zt,value:e.water_usage}),await this._send("operation",{operation:"START"})}_colors(){let t=getComputedStyle(this),e=(n,r)=>t.getPropertyValue(n).trim()||r,i=e("--primary-text-color","#212121"),o=e("--primary-color","#03a9f4");return{floor:E(i,.07),wall:E(i,.55),rooms:["rgba(100, 140, 230, 0.38)","rgba(110, 190, 120, 0.38)","rgba(230, 120, 165, 0.38)","rgba(230, 180, 70, 0.38)"],selected:E(o,.55),text:i,labelBg:e("--card-background-color","#fff"),primary:o,path:E(i,.6),noGo:e("--error-color","#db4437"),noMop:e("--info-color","#039be5"),warn:e("--warning-color","#ffa600"),robot:e("--card-background-color","#fff"),carpet:i,ramp:e("--accent-color","#ff9800"),threshold:E(i,.75),curtain:e("--purple-color","#926bc7")}}_drawMap(){let t=this.renderRoot.querySelector("canvas.map"),e=this.renderRoot.querySelector(".map-wrap");if(!t||!e||!this._view)return;let i=e.clientWidth,o=e.clientHeight;if(!i||!o)return;let n={};for(let l of Object.keys(this._state?.segments??{}))n[l]=this._roomName(l);this._view.draw(t,i,o,this._colors(),{selected:this._mode==="rooms"?this._selected:[],labels:n,zones:[],draftZone:this._draft,target:this._mode==="goto"?this._target:null});let r=`${i}x${o}`;r!==this._layout&&(this._layout=r)}_animateClose(t){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){t.close();return}t.classList.add("closing");let e=()=>{t.classList.remove("closing"),this._moreOpen||t.close()};t.addEventListener("animationend",e,{once:!0}),setTimeout(()=>t.open&&t.classList.contains("closing")&&e(),400)}_zoneRect(t){let e=this._view,i=e.pixelSize,[o,n]=e.toScreen(t[0]/i,t[1]/i),[r,l]=e.toScreen(t[2]/i,t[3]/i);return{left:Math.min(o,r),top:Math.min(n,l),width:Math.abs(r-o),height:Math.abs(l-n)}}_wrapPos(t){let e=this.renderRoot.querySelector(".map-wrap").getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}_zoneDown(t,e,i,o){if(!this._view)return;t.stopPropagation(),t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId);let n=this._zones[e],r=this._zoneRect(n),l={tl:[r.left+r.width,r.top+r.height],tr:[r.left,r.top+r.height],bl:[r.left+r.width,r.top],br:[r.left,r.top]},[p,d]=this._wrapPos(t);this._zoneDrag={i:e,kind:i,id:t.pointerId,start:this._view.toCm(p,d),orig:[...n],fixed:o?this._view.toCm(...l[o]):[0,0]}}_zoneMove(t){let e=this._zoneDrag;if(!e||t.pointerId!==e.id||!this._view)return;let[i,o]=this._view.toCm(...this._wrapPos(t)),n;if(e.kind==="move"){let r=i-e.start[0],l=o-e.start[1];n=[e.orig[0]+r,e.orig[1]+l,e.orig[2]+r,e.orig[3]+l]}else if(n=[e.fixed[0],e.fixed[1],i,o],Math.abs(n[2]-n[0])<25||Math.abs(n[3]-n[1])<25)return;this._zones=this._zones.map((r,l)=>l===e.i?n:r)}_zoneUp(t){this._zoneDrag&&t.pointerId===this._zoneDrag.id&&(this._zoneDrag=null)}_addZone(){if(!this._view||this._zones.length>=5)return;let t=this.renderRoot.querySelector(".map-wrap");if(!t)return;let e=t.clientWidth,i=t.clientHeight,o=Math.min(e,i)*.15,n=this._zones.length*18,[r,l]=this._view.toCm(e/2-o+n,i/2-o+n),[p,d]=this._view.toCm(e/2+o+n,i/2+o+n);this._zones=[...this._zones,[r,l,p,d]]}_renderZones(){return this._mode!=="zone"||!this._view||!this._layout?f:this._zones.map((t,e)=>{let i=this._zoneRect(t),o=n=>u`<div class="handle ${n}" @pointerdown=${r=>this._zoneDown(r,e,"resize",n)}></div>`;return u`<div
        class="zone-box"
        style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px"
        @pointerdown=${n=>this._zoneDown(n,e,"move")}
        @pointermove=${n=>this._zoneMove(n)}
        @pointerup=${n=>this._zoneUp(n)}
        @pointercancel=${n=>this._zoneUp(n)}
      >
        <span class="zone-label">${e+1}</span>
        ${o("tl")}${o("tr")}${o("bl")}${o("br")}
        <button
          class="zone-del ${i.top<44?"below":""}"
          aria-label="Delete zone ${e+1}"
          @pointerdown=${n=>n.stopPropagation()}
          @click=${()=>this._zones=this._zones.filter((n,r)=>r!==e)}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>`})}_pos(t){let e=t.currentTarget.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}render(){return this._error?u`<ha-card><div class="msg">${this._error}</div></ha-card>`:!this._state||!this._info?u`<ha-card><div class="msg">Connecting to robot…</div></ha-card>`:u`<ha-card>${this._renderMain()}</ha-card>
      <dialog
        class="more"
        aria-label="${this._info.name}: dock, consumables and settings"
        @close=${()=>this._moreOpen=!1}
        @cancel=${t=>{t.preventDefault(),this._moreOpen=!1}}
        @click=${t=>{t.target===t.currentTarget&&(this._moreOpen=!1)}}
      >
        <div class="dialog-body">${this._moreOpen?this._renderMore():f}</div>
      </dialog>`}_renderHeader(){let t=this._state,e=this._running,i=pt(t.dock_status),o=ct(t.status);t.status==="error"&&t.error?o=t.error:e&&t.current.area!=null?o+=` \xB7 ${(t.current.area/1e4).toFixed(1)} m\xB2 \xB7 ${Ct(Math.round((t.current.time??0)/60))}`:i&&(o+=` \xB7 ${i.toLowerCase()}`);let n=t.status==="error"?"err":e?"run":t.status==="docked"?"ok":"";return u`
      <div class="header">
        <div class="icon"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div>
        <div class="title">
          <div class="name">${this._config?.title??this._info.name}</div>
          <div class="sub">${t.online?o:"Offline"}</div>
        </div>
        <div class="right">
          ${t.battery!=null?u`<div class="battery"><ha-icon icon=${_e(t.battery,t.battery_status)}></ha-icon>${t.battery}%</div>`:f}
          <div class="pill ${n}">${ct(t.status)}</div>
        </div>
      </div>
    `}_renderMain(){let t=this._state,e=[["rooms","Rooms","MapSegmentationCapability"]];this._has("ZoneCleaningCapability")&&e.push(["zone","Zone","ZoneCleaningCapability"]),this._has("GoToLocationCapability")&&e.push(["goto","Go to","GoToLocationCapability"]);let i=this._view?Math.min(1.25,Math.max(.5,this._view.aspect)):.7;return u`
      ${this._renderHeader()}
      ${e.length>1?u`<div class="seg">
            ${e.map(([o,n])=>u`<button class=${this._mode===o?"on":""} @click=${()=>this._setMode(o)}>${n}</button>`)}
          </div>`:f}
      <div class="map-wrap" style="aspect-ratio: 1 / ${i}">
        ${this._map?u`<canvas
              class="map ${this._mode}"
              role="img"
              aria-label="Map of ${this._info.name}. Tap rooms to select them."
              @pointerdown=${this._onDown}
              @pointermove=${this._onMove}
              @pointerup=${this._onUp}
              @pointercancel=${()=>(this._pointer=null,this._draft=null)}
            ></canvas>`:u`<div class="msg">Waiting for the map…</div>`}
        ${this._renderZones()}
        ${this._mode==="zone"&&this._map&&this._zones.length<5?u`<button class="map-btn" @click=${()=>this._addZone()}>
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
    `}_renderLegend(){let t=this._view?.features()??[];if(!t.length)return f;let e={no_go_area:"No-go zone",no_mop_area:"No-mop zone",virtual_wall:"Virtual wall",carpet:"Carpet",ramp:"Ramp",threshold:"Threshold",curtain:"Curtain",obstacle:"Obstacle"};return u`<div class="legend">
      ${t.map(i=>u`<span><i class="sw ${i}"></i>${e[i]}</span>`)}
    </div>`}_setMode(t){this._mode=t,this._draft=null}_summary(){return this._mode==="zone"?this._zones.length?[`${this._zones.length} zone${this._zones.length>1?"s":""}`,"drag a zone to move it, its corners to resize"]:["No zone yet","tap Add zone, or drag on the map with a mouse"]:this._mode==="goto"?this._target?["Go to point","tap to move the pin"]:["Go to point","tap the map to place a pin"]:this._selected.length?[`${this._selected.length} room${this._selected.length>1?"s":""}`,this._selected.map(t=>this._roomName(t)).join(" \u2192 ")]:["Whole home","or tap rooms on the map"]}_renderStartBar(){let t=this._state,e=t.presets[Et],i=e?fe.filter(g=>e.options.includes(g)):[],[o,n]=this._summary(),r="Start";this._running&&t.status!=="returning"?r="Pause":t.status==="paused"?r="Resume":this._mode==="goto"&&(r="Go");let l=r!=="Start"&&r!=="Go"?!0:this._mode==="zone"?this._zones.length>0:this._mode==="goto"?!!this._target:!0,p=t.presets[Mt],d=t.presets[zt],h=[p&&this._fan?`${B(this._fan)} suction`:null,d&&this._water&&this._op!=="vacuum"?`${B(this._water)} water`:null,`${this._iterations}\xD7`].filter(Boolean).join(" \xB7 ");return u`
      <div class="startbar">
        <div class="summary"><b>${o}</b><span>${n}</span>
          ${this._selected.length&&this._mode==="rooms"?u`<button class="text-btn" @click=${()=>this._selected=[]}>Clear</button>`:f}
        </div>
        <div class="row">
          ${i.length>1?u`<div class="seg inner">
                ${i.map(g=>u`<button class=${this._op===g?"on":""} @click=${()=>this._op=g}>${B(g)}</button>`)}
              </div>`:u`<div class="spacer"></div>`}
          <button class="start" ?disabled=${!l} @click=${this._start}>${r}</button>
        </div>
        <button class="options-toggle" aria-expanded=${this._optionsOpen?"true":"false"} @click=${()=>this._optionsOpen=!this._optionsOpen}>
          <span>${h}</span><b>${this._optionsOpen?"Hide":"Options"}</b>
        </button>
        <div class="options-wrap ${this._optionsOpen?"open":""}" ?inert=${!this._optionsOpen}>
          <div class="options">
              ${p?this._optRow("Suction",p.options,this._fan,g=>this._fan=g):f}
              ${d&&this._op!=="vacuum"?this._optRow("Water",d.options,this._water,g=>this._water=g):f}
              ${this._optRow("Passes",["1","2","3"],String(this._iterations),g=>this._iterations=Number(g),g=>`${g}\xD7`)}
              ${e?.options.includes("vacuum_then_mop")&&this._op==="vacuum_and_mop"?this._optRow("Order",["together","then"],this._thenMop?"then":"together",g=>this._thenMop=g==="then",g=>g==="then"?"Vacuum first, then mop":"Together"):f}
            </div>
        </div>
      </div>
    `}_optRow(t,e,i,o,n=B){return u`<div class="opt">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(r=>u`<button class=${i===r?"on":""} @click=${()=>o(r)}>${n(r)}</button>`)}
      </div>
    </div>`}_renderControls(){let t=(e,i,o,n=!0)=>n?u`<button class="ctl" @click=${o}><ha-icon icon=${e}></ha-icon><span>${i}</span></button>`:f;return u`<div class="controls">
      ${t("mdi:stop","Stop",()=>this._send("operation",{operation:"STOP"}))}
      ${t("mdi:home-import-outline","Dock",()=>this._send("operation",{operation:"HOME"}))}
      ${t("mdi:map-marker-question-outline","Locate",()=>this._send("locate"),this._has("LocateCapability"))}
      ${t("mdi:delete-empty-outline","Empty bin",()=>this._send("empty_dock"),this._has("AutoEmptyDockManualTriggerCapability"))}
    </div>`}_moreHint(){let t=this._state,e=Object.values(t.consumables).filter(i=>i.unit==="%"&&i.value!=null&&i.value<15).sort((i,o)=>(i.value??0)-(o.value??0))[0];return e?u`<span class="warn">${e.name} ${e.value}%</span>`:pt(t.dock_status)??""}_renderMore(){let t=this._state,e=[["CarpetModeControlCapability","Carpet boost"],["ObstacleAvoidanceControlCapability","Obstacle avoidance"],["PetObstacleAvoidanceControlCapability","Pet waste detection"],["KeyLockCapability","Child lock"]],i=Object.entries(t.consumables);return u`
      <div class="header">
        <div class="title"><div class="name">${this._info.name}</div><div class="sub">${ct(t.status)}</div></div>
        <button class="close" aria-label="Close" @click=${()=>this._moreOpen=!1}><ha-icon icon="mdi:close"></ha-icon></button>
      </div>

      ${this._has("AutoEmptyDockManualTriggerCapability")||t.dock_status?u`<h3>Dock</h3>
            <div class="rowline"><span>Status</span><span class="muted">${pt(t.dock_status)??"Idle"}</span></div>
            ${this._has("AutoEmptyDockManualTriggerCapability")?u`<div class="rowline"><span>Empty the dustbin now</span><button class="small-btn" @click=${()=>this._send("empty_dock")}>Empty</button></div>`:f}`:f}

      ${i.length?u`<h3>Consumables</h3>
            ${i.map(([o,n])=>{let r=n.unit==="%"?n.value??0:null,l=r!=null?r<15:(n.value??0)<600;return u`<div class="cons">
                <div class="cons-main">
                  <div class="cons-top"><span>${n.name}</span><span class=${l?"warn":"muted"}>${n.unit==="%"?`${n.value??"\u2013"}%`:Ct(n.value)}</span></div>
                  ${r!=null?u`<div class="bar"><div class=${l?"low":""} style="width:${Math.max(0,Math.min(100,r))}%"></div></div>`:f}
                </div>
                <button class="small-btn" @click=${()=>this._confirmReset(o,n.name)}>Reset</button>
              </div>`})}`:f}

      <h3>Robot settings</h3>
      ${t.carpet_sensor_mode?this._settingSeg("On carpets",t.carpet_sensor_mode.options,t.carpet_sensor_mode.value,o=>this._send("set_carpet_sensor_mode",{value:o})):f}
      ${e.filter(([o])=>o in t.toggles).map(([o,n])=>u`<div class="rowline">
            <span>${n}</span>
            <ha-switch .checked=${t.toggles[o]} @change=${r=>this._send("set_toggle",{capability:o,value:r.target.checked})}></ha-switch>
          </div>`)}
      ${t.volume!=null?u`<div class="rowline">
            <span>Volume</span>
            <input type="range" min="0" max="100" .value=${String(t.volume)} aria-label="Volume"
              @change=${o=>this._send("set_volume",{value:Number(o.target.value)})} />
          </div>`:f}
      ${t.total.count!=null?u`<h3>Totals</h3>
            <div class="stats">
              <div><span>Area</span><b>${t.total.area!=null?Math.round(t.total.area/1e4):"\u2013"} m²</b></div>
              <div><span>Cleanups</span><b>${t.total.count}</b></div>
              <div><span>Run time</span><b>${t.total.time!=null?Math.round(t.total.time/3600):"\u2013"} h</b></div>
            </div>`:f}
      ${this._info.has_rest?f:u`<p class="note">Mop washing and drying, wash temperature and more need the robot's address. Add it in the integration's settings.</p>`}
    `}_settingSeg(t,e,i,o){return u`<div class="rowline">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(n=>u`<button class=${i===n?"on":""} @click=${()=>o(n)}>${B(n)}</button>`)}
      </div>
    </div>`}_confirmReset(t,e){confirm(`Reset ${e}? Do this after replacing or cleaning it.`)&&this._send("reset_consumable",{consumable:t})}};j.properties={hass:{attribute:!1},_config:{state:!0},_info:{state:!0},_state:{state:!0},_map:{state:!0},_error:{state:!0},_mode:{state:!0},_selected:{state:!0},_zones:{state:!0},_draft:{state:!0},_target:{state:!0},_op:{state:!0},_fan:{state:!0},_water:{state:!0},_iterations:{state:!0},_thenMop:{state:!0},_optionsOpen:{state:!0},_moreOpen:{state:!0},_layout:{state:!0}},j.styles=F`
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
  `;function _e(a,s){let t=Math.max(10,Math.min(100,Math.round(a/10)*10));return s==="charging"?t===100?"mdi:battery-charging-100":`mdi:battery-charging-${t}`:t===100?"mdi:battery":`mdi:battery-${t}`}var ve={robot:"Robot",title:"Title (optional)",rotate:"Rotate map",mirror_x:"Mirror left\u2013right",mirror_y:"Mirror up\u2013down"},q=class extends z{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return u``;let t=[{name:"robot",selector:{select:{mode:"dropdown",options:this._robots.map(e=>({value:e.entry_id,label:e.name}))}}},{name:"title",selector:{text:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:[{value:"0",label:"No rotation"},{value:"90",label:"90\xB0 clockwise"},{value:"180",label:"180\xB0"},{value:"270",label:"90\xB0 counter-clockwise"}]}}},{type:"grid",name:"",schema:[{name:"mirror_x",selector:{boolean:{}}},{name:"mirror_y",selector:{boolean:{}}}]}];return u`
      <ha-form
        .hass=${this.hass}
        .data=${{...this._config,rotate:String(this._config.rotate??0)}}
        .schema=${t}
        .computeLabel=${e=>ve[e.name]??e.name}
        @value-changed=${this._changed}
      ></ha-form>
      ${this._robots.length===0?u`<p>No robots found. Set one up under Settings › Devices & services › Add integration › MQTT Vacuum Hub.</p>`:""}
    `}_changed(t){let e={...t.detail.value},i=Number(e.rotate)||0;i?e.rotate=i:delete e.rotate;for(let n of["title","mirror_x","mirror_y"])e[n]||delete e[n];let o=e;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:o},bubbles:!0,composed:!0}))}};q.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}},q.styles=F`
    p {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `;var xe="0.1.0";customElements.get("mqtt-vacuum-card")||customElements.define("mqtt-vacuum-card",j);customElements.get("mqtt-vacuum-card-editor")||customElements.define("mqtt-vacuum-card-editor",q);var ht=window;ht.customCards=ht.customCards||[];ht.customCards.some(a=>a.type==="mqtt-vacuum-card")||ht.customCards.push({type:"mqtt-vacuum-card",name:"MQTT Vacuum card",description:"Live map of a Valetudo robot: tap rooms to clean them.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});console.info(`%c MQTT-VACUUM-HUB %c ${xe} `,"color:#fff;background:#03a9f4;font-weight:700","");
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
