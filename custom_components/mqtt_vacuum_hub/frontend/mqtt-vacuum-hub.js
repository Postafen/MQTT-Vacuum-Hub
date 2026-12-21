var dt=globalThis,pt=dt.ShadowRoot&&(dt.ShadyCSS===void 0||dt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Mt=Symbol(),Wt=new WeakMap,J=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==Mt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(pt&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=Wt.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&Wt.set(t,s))}return s}toString(){return this.cssText}},qt=l=>new J(typeof l=="string"?l:l+"",void 0,Mt),H=(l,...s)=>{let t=l.length===1?l[0]:s.reduce((e,i,n)=>e+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+l[n+1],l[0]);return new J(t,l,Mt)},Yt=(l,s)=>{if(pt)l.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=dt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,l.appendChild(e)}},Tt=pt?l=>l:l=>l instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return qt(t)})(l):l;var{is:_e,defineProperty:ve,getOwnPropertyDescriptor:xe,getOwnPropertyNames:ye,getOwnPropertySymbols:$e,getPrototypeOf:we}=Object,ht=globalThis,Ft=ht.trustedTypes,ke=Ft?Ft.emptyScript:"",Se=ht.reactiveElementPolyfillSupport,Q=(l,s)=>l,Pt={toAttribute(l,s){switch(s){case Boolean:l=l?ke:null;break;case Object:case Array:l=l==null?l:JSON.stringify(l)}return l},fromAttribute(l,s){let t=l;switch(s){case Boolean:t=l!==null;break;case Number:t=l===null?null:Number(l);break;case Object:case Array:try{t=JSON.parse(l)}catch{t=null}}return t}},Gt=(l,s)=>!_e(l,s),Xt={attribute:!0,type:String,converter:Pt,reflect:!1,useDefault:!1,hasChanged:Gt};Symbol.metadata??=Symbol("metadata"),ht.litPropertyMetadata??=new WeakMap;var D=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=Xt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&ve(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:n}=xe(this.prototype,s)??{get(){return this[t]},set(o){this[t]=o}};return{get:i,set(o){let r=i?.call(this);n?.call(this,o),this.requestUpdate(s,r,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Xt}static _$Ei(){if(this.hasOwnProperty(Q("elementProperties")))return;let s=we(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(Q("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Q("properties"))){let t=this.properties,e=[...ye(t),...$e(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(Tt(i))}else s!==void 0&&t.push(Tt(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Yt(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let n=(e.converter?.toAttribute!==void 0?e.converter:Pt).toAttribute(t,e.type);this._$Em=s,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let n=e.getPropertyOptions(i),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Pt;this._$Em=i;let r=o.fromAttribute(t,n.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(s,t,e,i=!1,n){if(s!==void 0){let o=this.constructor;if(i===!1&&(n=this[s]),e??=o.getPropertyOptions(s),!((e.hasChanged??Gt)(n,t)||e.useDefault&&e.reflect&&n===this._$Ej?.get(s)&&!this.hasAttribute(o._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:n},o){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,o??t??this[s]),n!==!0||o!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,n]of e){let{wrapped:o}=n,r=this[i];o!==!0||this._$AL.has(i)||r===void 0||this.C(i,void 0,n,r)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};D.elementStyles=[],D.shadowRootOptions={mode:"open"},D[Q("elementProperties")]=new Map,D[Q("finalized")]=new Map,Se?.({ReactiveElement:D}),(ht.reactiveElementVersions??=[]).push("2.1.2");var Dt=globalThis,Kt=l=>l,ut=Dt.trustedTypes,Zt=ut?ut.createPolicy("lit-html",{createHTML:l=>l}):void 0,Ot="$lit$",O=`lit$${Math.random().toFixed(9).slice(2)}$`,Lt="?"+O,Ee=`<${Lt}>`,U=document,et=()=>U.createComment(""),it=l=>l===null||typeof l!="object"&&typeof l!="function",Ht=Array.isArray,se=l=>Ht(l)||typeof l?.[Symbol.iterator]=="function",Rt=`[ 	
\f\r]`,tt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Jt=/-->/g,Qt=/>/g,N=RegExp(`>|${Rt}(?:([^\\s"'>=/]+)(${Rt}*=${Rt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),te=/'/g,ee=/"/g,re=/^(?:script|style|textarea|title)$/i,Nt=l=>(s,...t)=>({_$litType$:l,strings:s,values:t}),d=Nt(1),Ye=Nt(2),Fe=Nt(3),j=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),ie=new WeakMap,I=U.createTreeWalker(U,129);function ne(l,s){if(!Ht(l)||!l.hasOwnProperty("raw"))throw Error("invalid template strings array");return Zt!==void 0?Zt.createHTML(s):s}var oe=(l,s)=>{let t=l.length-1,e=[],i,n=s===2?"<svg>":s===3?"<math>":"",o=tt;for(let r=0;r<t;r++){let a=l[r],c,p,m=-1,v=0;for(;v<a.length&&(o.lastIndex=v,p=o.exec(a),p!==null);)v=o.lastIndex,o===tt?p[1]==="!--"?o=Jt:p[1]!==void 0?o=Qt:p[2]!==void 0?(re.test(p[2])&&(i=RegExp("</"+p[2],"g")),o=N):p[3]!==void 0&&(o=N):o===N?p[0]===">"?(o=i??tt,m=-1):p[1]===void 0?m=-2:(m=o.lastIndex-p[2].length,c=p[1],o=p[3]===void 0?N:p[3]==='"'?ee:te):o===ee||o===te?o=N:o===Jt||o===Qt?o=tt:(o=N,i=void 0);let f=o===N&&l[r+1].startsWith("/>")?" ":"";n+=o===tt?a+Ee:m>=0?(e.push(c),a.slice(0,m)+Ot+a.slice(m)+O+f):a+O+(m===-2?r:f)}return[ne(l,n+(l[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},st=class l{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let n=0,o=0,r=s.length-1,a=this.parts,[c,p]=oe(s,t);if(this.el=l.createElement(c,e),I.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=I.nextNode())!==null&&a.length<r;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(Ot)){let v=p[o++],f=i.getAttribute(m).split(O),w=/([.?@])?(.*)/.exec(v);a.push({type:1,index:n,name:w[2],strings:f,ctor:w[1]==="."?gt:w[1]==="?"?ft:w[1]==="@"?bt:B}),i.removeAttribute(m)}else m.startsWith(O)&&(a.push({type:6,index:n}),i.removeAttribute(m));if(re.test(i.tagName)){let m=i.textContent.split(O),v=m.length-1;if(v>0){i.textContent=ut?ut.emptyScript:"";for(let f=0;f<v;f++)i.append(m[f],et()),I.nextNode(),a.push({type:2,index:++n});i.append(m[v],et())}}}else if(i.nodeType===8)if(i.data===Lt)a.push({type:2,index:n});else{let m=-1;for(;(m=i.data.indexOf(O,m+1))!==-1;)a.push({type:7,index:n}),m+=O.length-1}n++}}static createElement(s,t){let e=U.createElement("template");return e.innerHTML=s,e}};function V(l,s,t=l,e){if(s===j)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,n=it(s)?void 0:s._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(l),i._$AT(l,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=V(l,i._$AS(l,s.values),i,e)),s}var mt=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??U).importNode(t,!0);I.currentNode=i;let n=I.nextNode(),o=0,r=0,a=e[0];for(;a!==void 0;){if(o===a.index){let c;a.type===2?c=new q(n,n.nextSibling,this,s):a.type===1?c=new a.ctor(n,a.name,a.strings,this,s):a.type===6&&(c=new _t(n,this,s)),this._$AV.push(c),a=e[++r]}o!==a?.index&&(n=I.nextNode(),o++)}return I.currentNode=U,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},q=class l{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=V(this,s,t),it(s)?s===h||s==null||s===""?(this._$AH!==h&&this._$AR(),this._$AH=h):s!==this._$AH&&s!==j&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):se(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==h&&it(this._$AH)?this._$AA.nextSibling.data=s:this.T(U.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=st.createElement(ne(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let n=new mt(i,this),o=n.u(this.options);n.p(t),this.T(o),this._$AH=n}}_$AC(s){let t=ie.get(s.strings);return t===void 0&&ie.set(s.strings,t=new st(s)),t}k(s){Ht(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let n of s)i===t.length?t.push(e=new l(this.O(et()),this.O(et()),this,this.options)):e=t[i],e._$AI(n),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=Kt(s).nextSibling;Kt(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},B=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,n){this.type=1,this._$AH=h,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=n,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=h}_$AI(s,t=this,e,i){let n=this.strings,o=!1;if(n===void 0)s=V(this,s,t,0),o=!it(s)||s!==this._$AH&&s!==j,o&&(this._$AH=s);else{let r=s,a,c;for(s=n[0],a=0;a<n.length-1;a++)c=V(this,r[e+a],t,a),c===j&&(c=this._$AH[a]),o||=!it(c)||c!==this._$AH[a],c===h?s=h:s!==h&&(s+=(c??"")+n[a+1]),this._$AH[a]=c}o&&!i&&this.j(s)}j(s){s===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},gt=class extends B{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===h?void 0:s}},ft=class extends B{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==h)}},bt=class extends B{constructor(s,t,e,i,n){super(s,t,e,i,n),this.type=5}_$AI(s,t=this){if((s=V(this,s,t,0)??h)===j)return;let e=this._$AH,i=s===h&&e!==h||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,n=s!==h&&(e===h||i);i&&this.element.removeEventListener(this.name,this,e),n&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},_t=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){V(this,s)}},ae={M:Ot,P:O,A:Lt,C:1,L:oe,R:mt,D:se,V,I:q,H:B,N:ft,U:bt,B:gt,F:_t},ze=Dt.litHtmlPolyfillSupport;ze?.(st,q),(Dt.litHtmlVersions??=[]).push("3.3.3");var le=(l,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let n=t?.renderBefore??null;e._$litPart$=i=new q(s.insertBefore(et(),n),n,void 0,t??{})}return i._$AI(l),i};var It=globalThis,S=class extends D{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=le(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}};S._$litElement$=!0,S.finalized=!0,It.litElementHydrateSupport?.({LitElement:S});var Ae=It.litElementPolyfillSupport;Ae?.({LitElement:S});(It.litElementVersions??=[]).push("4.2.2");var ce=l=>(...s)=>({_$litDirective$:l,values:s}),vt=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var{I:li}=ae;var Ce={},de=(l,s=Ce)=>l._$AH=s;var pe=ce(class extends vt{constructor(){super(...arguments),this.key=h}render(l,s){return this.key=l,s}update(l,[s,t]){return s!==this.key&&(de(l),this.key=s),t}});var Me=["no_go_area","no_mop_area","virtual_wall","carpet","ramp","threshold","curtain","obstacle"];var xt=class{constructor(s,t={}){this.minX=0;this.minY=0;this.w=1;this.h=1;this.rows=new Map;this.segOrder=[];this.scale=1;this.m=[1,0,0,0,1,0];this.vw=1;this.vh=1;this.offX=0;this.offY=0;this.map=s;let e=1/0,i=1/0,n=-1/0,o=-1/0;for(let x of s.layers){let b=x.pixels;for(let R=0;R<b.length;R+=3){let A=b[R],E=b[R+1],L=b[R+2];if(A<e&&(e=A),A+L-1>n&&(n=A+L-1),E<i&&(i=E),E>o&&(o=E),x.type==="segment"&&x.segmentId!=null){let W=this.rows.get(E);W||this.rows.set(E,W=[]),W.push({x0:A,x1:A+L-1,seg:String(x.segmentId)})}}x.type==="segment"&&x.segmentId!=null&&this.segOrder.push(String(x.segmentId))}isFinite(e)||(e=i=0,n=o=1),this.minX=e-4,this.minY=i-4,this.w=n-e+1+4*2,this.h=o-i+1+4*2;let[r,a,c]=[1,0,-this.minX],[p,m,v]=[0,1,-this.minY],f=this.w,w=this.h;t.mirrorX&&([r,a,c]=[-r,-a,f-c]),t.mirrorY&&([p,m,v]=[-p,-m,w-v]);let P=t.rotate??0;P===90?([r,a,c,p,m,v]=[-p,-m,w-v,r,a,c],[f,w]=[w,f]):P===180?[r,a,c,p,m,v]=[-r,-a,f-c,-p,-m,w-v]:P===270&&([r,a,c,p,m,v]=[p,m,v,-r,-a,f-c],[f,w]=[w,f]),this.m=[r,a,c,p,m,v],this.vw=f,this.vh=w}entityScreen(s){let t=this.map.entities.find(i=>i.type===s);if(!t||t.points.length<2)return null;let e=this.pixelSize;return this.toScreen(t.points[0]/e,t.points[1]/e)}features(){let s=new Set(this.map.entities.map(t=>t.type));return Me.filter(t=>s.has(t))}get aspect(){return this.vh/this.vw}get pixelSize(){return this.map.pixelSize||5}draw(s,t,e,i,n){let o=window.devicePixelRatio||1;s.width=Math.round(t*o),s.height=Math.round(e*o);let r=s.getContext("2d");if(!r)return;this.fit(t,e);let a=this.offX,c=this.offY;r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,e),r.save();let[p,m,v,f,w,P]=this.m,x=this.scale;r.transform(x*p,x*f,x*m,x*w,a+x*v,c+x*P);let b=1/this.scale,R=(u,g)=>{r.fillStyle=g,r.beginPath();for(let _=0;_<u.length;_+=3)r.rect(u[_],u[_+1],u[_+2]+b*.2,1+b*.2);r.fill()};for(let u of this.map.layers)u.type==="floor"&&R(u.pixels,i.floor);for(let u of this.map.layers){if(u.type!=="segment"||u.segmentId==null)continue;let g=String(u.segmentId),_=n.selected.includes(g),$=this.segOrder.indexOf(g);R(u.pixels,_?i.selected:i.rooms[$%i.rooms.length])}for(let u of this.map.layers)u.type==="wall"&&R(u.pixels,i.wall);let A=this.pixelSize,E=u=>{let g=[];for(let _=0;_+1<u.length;_+=2)g.push([u[_]/A,u[_+1]/A]);return g},L=(u,g,_)=>{let $=E(u);$.length<3||(r.beginPath(),$.forEach(([y,k],z)=>z?r.lineTo(y,k):r.moveTo(y,k)),r.closePath(),r.fillStyle=_,r.fill(),r.lineWidth=1.5*b,r.strokeStyle=g,r.stroke())},W=(u,g,_,$)=>{let y=E(u);if(y.length<3)return;let k=y.map(M=>M[0]),z=y.map(M=>M[1]),[Z,fe,lt,ct]=[Math.min(...k),Math.max(...k),Math.min(...z),Math.max(...z)];r.save(),r.beginPath(),y.forEach(([M,Bt],be)=>be?r.lineTo(M,Bt):r.moveTo(M,Bt)),r.closePath(),r.fillStyle=C(g,.12),r.fill(),r.clip(),r.beginPath();let Vt=fe-Z+(ct-lt);for(let M=-Vt;M<=Vt;M+=_*b)r.moveTo(Z+M,$>0?lt:ct),r.lineTo(Z+M+(ct-lt),$>0?ct:lt);r.lineWidth=1.2*b,r.strokeStyle=C(g,.55),r.stroke(),r.restore()},K=(u,g,_,$=[])=>{let y=E(u);y.length<2||(r.beginPath(),y.forEach(([k,z],Z)=>Z?r.lineTo(k,z):r.moveTo(k,z)),r.setLineDash($.map(k=>k*b)),r.lineWidth=_*b,r.strokeStyle=g,r.lineJoin="round",r.stroke(),r.setLineDash([]))},At=null,Ct=null;for(let u of this.map.entities)switch(u.type){case"path":K(u.points,i.path,1);break;case"predicted_path":K(u.points,i.path,1,[4,4]);break;case"no_go_area":L(u.points,i.noGo,C(i.noGo,.18));break;case"no_mop_area":L(u.points,i.noMop,C(i.noMop,.18));break;case"active_zone":L(u.points,i.primary,C(i.primary,.15));break;case"virtual_wall":K(u.points,i.noGo,2.5);break;case"carpet":W(u.points,i.carpet,5,1);break;case"ramp":W(u.points,i.ramp,7,-1),L(u.points,i.ramp,"transparent");break;case"threshold":K(u.points,i.threshold,3,[3,2]);break;case"curtain":K(u.points,i.curtain,2.5,[6,3]);break;case"obstacle":{let[g,_]=E(u.points)[0]??[];g!=null&&(r.beginPath(),r.arc(g,_,4*b,0,Math.PI*2),r.fillStyle=i.warn,r.fill(),r.lineWidth=1.5*b,r.strokeStyle=i.robot,r.stroke());break}case"charger_location":Ct=E(u.points)[0]??null;break;case"robot_position":{let g=E(u.points)[0];g&&(At={x:g[0],y:g[1],angle:u.angle??0});break}}for(let u of[...n.zones,...n.draftZone?[n.draftZone]:[]]){let[g,_,$,y]=u.map(k=>k/A);r.fillStyle=C(i.primary,.18),r.fillRect(Math.min(g,$),Math.min(_,y),Math.abs($-g),Math.abs(y-_)),r.setLineDash([5*b,4*b]),r.lineWidth=2*b,r.strokeStyle=i.primary,r.strokeRect(Math.min(g,$),Math.min(_,y),Math.abs($-g),Math.abs(y-_)),r.setLineDash([])}if(Ct){let[u,g]=Ct;r.beginPath(),r.roundRect(u-6*b,g-6*b,12*b,12*b,3*b),r.fillStyle=i.labelBg,r.fill(),r.lineWidth=1.5*b,r.strokeStyle=i.text,r.stroke(),r.beginPath(),r.moveTo(u+1*b,g-4*b),r.lineTo(u-2.5*b,g+.5*b),r.lineTo(u+.5*b,g+.5*b),r.lineTo(u-1*b,g+4*b),r.strokeStyle=i.primary,r.stroke()}if(At){let{x:u,y:g,angle:_}=At;r.save(),r.translate(u,g),r.rotate((_-90)*Math.PI/180),r.beginPath(),r.arc(0,0,8*b,0,Math.PI*2),r.fillStyle=i.labelBg,r.fill(),r.lineWidth=1.5*b,r.strokeStyle=i.text,r.stroke(),r.beginPath(),r.arc(-1.2*b,0,2.8*b,0,Math.PI*2),r.fillStyle=i.text,r.fill(),r.beginPath(),r.arc(0,0,5.6*b,-.9,.9),r.lineWidth=1.8*b,r.lineCap="round",r.strokeStyle=i.primary,r.stroke(),r.restore()}if(r.restore(),n.target){let[u,g]=this.toScreen(n.target[0]/A,n.target[1]/A);r.beginPath(),r.moveTo(u,g),r.arc(u,g-14,7,Math.PI*.8,Math.PI*2.2),r.closePath(),r.fillStyle=i.primary,r.fill(),r.beginPath(),r.arc(u,g-14,2.8,0,Math.PI*2),r.fillStyle=i.robot,r.fill()}r.textAlign="center",r.textBaseline="middle";for(let u of this.map.layers){if(u.type!=="segment"||u.segmentId==null||u.mid[0]==null)continue;let g=String(u.segmentId),_=n.labels[g]??u.name??"",[$,y]=this.toScreen(u.mid[0]+.5,u.mid[1]+.5),k=n.selected.indexOf(g);if(!n.iconRooms?.includes(g)){if(_){r.font="500 12px Roboto, system-ui, sans-serif";let z=r.measureText(_).width;r.fillStyle=i.labelBg,r.beginPath(),r.roundRect($-z/2-6,y-10,z+12,20,10),r.fill(),r.fillStyle=i.text,r.fillText(_,$,y+.5)}if(k>=0){let z=$+(_?r.measureText(_).width/2+12:0);r.beginPath(),r.arc(z,y-10,10,0,Math.PI*2),r.fillStyle=i.primary,r.fill(),r.fillStyle=i.robot,r.font="700 11px Roboto, sans-serif",r.fillText(String(k+1),z,y-9.5)}}}}labelSpots(){let s=[];for(let t of this.map.layers){if(t.type!=="segment"||t.segmentId==null||t.mid[0]==null)continue;let[e,i]=this.toScreen(t.mid[0]+.5,t.mid[1]+.5);s.push({id:String(t.segmentId),x:e,y:i})}return s}fit(s,t){this.scale=Math.min(s/this.vw,t/this.vh),this.offX=(s-this.vw*this.scale)/2,this.offY=(t-this.vh*this.scale)/2}toScreen(s,t){let[e,i,n,o,r,a]=this.m;return[this.offX+(e*s+i*t+n)*this.scale,this.offY+(o*s+r*t+a)*this.scale]}toPixel(s,t){let[e,i,n,o,r,a]=this.m,c=(s-this.offX)/this.scale-n,p=(t-this.offY)/this.scale-a,m=e*r-i*o;return[(r*c-i*p)/m,(-o*c+e*p)/m]}toCm(s,t){let[e,i]=this.toPixel(s,t);return[Math.round(e*this.pixelSize),Math.round(i*this.pixelSize)]}segmentAt(s,t){let[e,i]=this.toPixel(s,t),n=Math.floor(i),o=Math.floor(e);for(let r of[0,-1,1,-2,2]){let a=this.rows.get(n+r);if(a)for(let c of[0,-1,1,-2,2]){let p=a.find(m=>o+c>=m.x0&&o+c<=m.x1);if(p)return p.seg}}return null}};function C(l,s){let t=l.trim();if(t.startsWith("#")){let i=t.slice(1);i.length===3&&(i=i.split("").map(o=>o+o).join(""));let n=parseInt(i.slice(0,6),16);return`rgba(${n>>16&255}, ${n>>8&255}, ${n&255}, ${s})`}let e=t.match(/rgba?\(([^)]+)\)/);if(e){let[i,n,o]=e[1].split(",").map(r=>r.trim());return`rgba(${i}, ${n}, ${o}, ${s})`}return t}var Te={off:"Off",min:"Min",low:"Low",medium:"Medium",high:"High",max:"Max",turbo:"Turbo",vacuum:"Vacuum",mop:"Mop",vacuum_and_mop:"Both",vacuum_then_mop:"Vacuum, then mop",lift:"Lift mop",avoid:"Avoid"};function T(l){return l?Te[l]??l.charAt(0).toUpperCase()+l.slice(1).replace(/_/g," "):"\u2013"}var Pe={docked:"Docked",idle:"Idle",cleaning:"Cleaning",returning:"Returning to dock",paused:"Paused",error:"Error",manual_control:"Manual control",moving:"Moving"};function yt(l){return l?Pe[l]??l:"Unknown"}var he={emptying:"Emptying dustbin",cleaning:"Washing mops",drying:"Drying mops",pause:"Paused",error:"Dock error"};function rt(l){return l&&he[l]?he[l]:null}function $t(l){if(l==null)return"\u2013";if(l<60)return`${l} min`;let s=Math.floor(l/60);return s<100&&l%60?`${s} h ${l%60} min`:`${s} h`}var wt="OperationModeControlCapability",Ut="FanSpeedControlCapability",jt="WaterUsageControlCapability",Re=["vacuum","mop","vacuum_and_mop"],De=["cleaning","moving","returning"],Y=class extends S{constructor(){super(...arguments);this._mode="rooms";this._selected=[];this._zones=[];this._draft=null;this._target=null;this._iterations=1;this._thenMop=!1;this._optionsOpen=!1;this._moreOpen=!1;this._viewMode="map";this._knob=[0,0];this._speed=.7;this._docking=!1;this._barH=0;this._stickId=null;this._layout="";this._zoneDrag=null;this._pointer=null;this._onDown=t=>{if(!this._view)return;let[e,i]=this._pos(t);if(this._pointer={id:t.pointerId,x:e,y:i,moved:!1},this._mode==="zone"&&t.pointerType!=="touch"){t.currentTarget.setPointerCapture(t.pointerId);let[n,o]=this._view.toCm(e,i);this._draft=[n,o,n,o]}};this._onMove=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,i]=this._pos(t);if(Math.hypot(e-this._pointer.x,i-this._pointer.y)>6&&(this._pointer.moved=!0),this._mode==="zone"&&this._draft){let[n,o]=this._view.toCm(e,i);this._draft=[this._draft[0],this._draft[1],n,o]}};this._onUp=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,i]=this._pos(t),n=this._pointer.moved;if(this._pointer=null,this._mode==="zone"){let r=this._draft;this._draft=null,r&&n&&Math.abs(r[2]-r[0])>20&&Math.abs(r[3]-r[1])>20&&this._zones.length<5&&(this._zones=[...this._zones,r]);return}if(n)return;if(this._mode==="goto"){this._target=this._view.toCm(e,i);return}let o=this._view.segmentAt(e,i);o&&(this._selected=this._selected.includes(o)?this._selected.filter(r=>r!==o):[...this._selected,o])};this._animUntil={};this._lastLabel={};this._stickStart=t=>{this._driving&&(t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),this._stickId=t.pointerId,this._stickPos(t),this._sendStick(),clearInterval(this._stickTimer),this._stickTimer=window.setInterval(()=>this._sendStick(),100))};this._stickMove=t=>{t.pointerId===this._stickId&&this._stickPos(t)};this._stickEnd=()=>{this._stickTimer===void 0&&this._stickId===null||(clearInterval(this._stickTimer),this._stickTimer=void 0,this._stickId=null,this._knob=[0,0],this._driving&&this._manual("move",0,0))};this._stickKey=t=>{if(!this._driving)return;let i={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[t.key];i&&(t.preventDefault(),t.type==="keydown"?(this._knob=i,this._stickTimer===void 0&&(this._sendStick(),this._stickTimer=window.setInterval(()=>this._sendStick(),100))):this._stickEnd())}}static getConfigElement(){return document.createElement("mqtt-vacuum-card-editor")}static getStubConfig(){return{type:"custom:mqtt-vacuum-card"}}setConfig(t){this._config={...t},this._subscribedTo&&t.robot&&t.robot!==this._subscribedTo&&this._unsubscribe()}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._stickEnd(),this._unsubscribe(),this._resize?.disconnect(),this._resize=void 0}willUpdate(t){if(t.has("_map")||t.has("_config")){this._view=this._map?new xt(this._map,{rotate:Number(this._config?.rotate)||0,mirrorX:!!this._config?.mirror_x,mirrorY:!!this._config?.mirror_y}):void 0;let[e,i]=(this._layout||"").split("x").map(Number);this._view&&e&&i&&this._view.fit(e,i)}}updated(t){if(t.has("hass")&&this._subscribe(),this._drawMap(),t.has("_moreOpen")){let n=this.renderRoot.querySelector("dialog.more");n&&this._moreOpen&&!n.open&&(n.classList.remove("closing"),n.showModal()),n&&!this._moreOpen&&n.open&&this._animateClose(n)}let e=this.renderRoot.querySelector(".startbar");if(e&&!this._optionsOpen){let n=this.renderRoot.querySelector(".legend");this._barH=e.offsetHeight+(n?n.offsetHeight+8:0)}let i=this.renderRoot.querySelector(".map-wrap");i&&!this._resize&&(this._resize=new ResizeObserver(()=>this._drawMap()),this._resize.observe(i))}async _subscribe(){if(!this.hass||!this._config||this._unsub||!this.isConnected)return;let t=this._config.robot;if(!t){try{t=(await this.hass.callWS({type:"mqtt_vacuum_hub/robots"}))[0]?.entry_id}catch{this._error="The MQTT Vacuum Hub integration isn't set up yet.";return}if(!t){this._error="No robots set up yet. Add one under Settings \u203A Devices & services.";return}}this._unsub||(this._subscribedTo=t,this._unsub=this.hass.connection.subscribeMessage(e=>this._onEvent(e),{type:"mqtt_vacuum_hub/subscribe",entry_id:t}),this._unsub.catch(e=>{this._error=e?.message??"Robot not found",this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._subscribedTo=void 0}_onEvent(t){if(t.removed){this._error="This robot was removed.";return}if(this._error=void 0,t.info&&(this._info=t.info),t.map!==void 0&&(this._map=t.map),t.state){let e=!this._state;if(this._state=t.state,e){let i=t.state.presets,n=i[wt]?.value??void 0;this._thenMop=n==="vacuum_then_mop",this._op=n==="vacuum_then_mop"?"vacuum_and_mop":n,this._fan=i[Ut]?.value??void 0,this._water=i[jt]?.value??void 0}}}async _send(t,e={}){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/command",entry_id:this._info.entry_id,command:t,params:e})}catch(i){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${i?.message??i}`},bubbles:!0,composed:!0}))}}_has(t){return this._state?.capabilities.includes(t)??!1}_roomName(t){return this._info?.area_names[t]??this._state?.segments[t]??`Room ${t}`}get _running(){return De.includes(this._state?.status??"")}_cleanParams(){let t={iterations:this._iterations};return this._op&&(t.operation_mode=this._op==="vacuum_and_mop"&&this._thenMop?"vacuum_then_mop":this._op),this._fan&&(t.fan_speed=this._fan),this._water&&this._op!=="vacuum"&&(t.water_usage=this._water),t}async _start(){let t=this._state?.status;if(this._running&&t!=="returning")return this._send("operation",{operation:"PAUSE"});if(t==="paused")return this._send("operation",{operation:"START"});if(this._mode==="goto"){if(!this._target)return;await this._send("go_to",{x:this._target[0],y:this._target[1]}),this._target=null;return}if(this._mode==="zone"){if(!this._zones.length)return;await this._send("clean_zones",{zones:this._zones,...this._cleanParams()}),this._zones=[];return}if(this._selected.length){await this._send("clean_segments",{segment_ids:this._selected,custom_order:!0,...this._cleanParams()}),this._selected=[];return}let e=this._cleanParams();e.operation_mode&&await this._send("set_preset",{capability:wt,value:e.operation_mode}),e.fan_speed&&await this._send("set_preset",{capability:Ut,value:e.fan_speed}),e.water_usage&&await this._send("set_preset",{capability:jt,value:e.water_usage}),await this._send("operation",{operation:"START"})}_colors(){let t=getComputedStyle(this),e=(o,r)=>t.getPropertyValue(o).trim()||r,i=e("--primary-text-color","#212121"),n=e("--primary-color","#03a9f4");return{floor:C(i,.07),wall:C(i,.55),rooms:["rgba(100, 140, 230, 0.38)","rgba(110, 190, 120, 0.38)","rgba(230, 120, 165, 0.38)","rgba(230, 180, 70, 0.38)"],selected:C(n,.55),text:i,labelBg:e("--card-background-color","#fff"),primary:n,path:C(i,.6),noGo:e("--error-color","#db4437"),noMop:e("--info-color","#039be5"),warn:e("--warning-color","#ffa600"),robot:e("--card-background-color","#fff"),carpet:i,ramp:e("--accent-color","#ff9800"),threshold:C(i,.75),curtain:e("--purple-color","#926bc7")}}_drawMap(){let t=this.renderRoot.querySelector("canvas.map"),e=this.renderRoot.querySelector(".map-wrap");if(!t||!e||!this._view)return;let i=e.clientWidth,n=e.clientHeight;if(!i||!n)return;let o={};for(let a of Object.keys(this._state?.segments??{}))o[a]=this._roomName(a);this._view.draw(t,i,n,this._colors(),{selected:this._mode==="rooms"?this._selected:[],labels:o,zones:[],draftZone:this._draft,target:this._mode==="goto"?this._target:null,iconRooms:this._iconRooms()});let r=`${i}x${n}`;r!==this._layout&&(this._layout=r)}_animateClose(t){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){t.close();return}t.classList.add("closing");let e=()=>{t.classList.remove("closing"),this._moreOpen||t.close()};t.addEventListener("animationend",e,{once:!0}),setTimeout(()=>t.open&&t.classList.contains("closing")&&e(),400)}_zoneRect(t){let e=this._view,i=e.pixelSize,[n,o]=e.toScreen(t[0]/i,t[1]/i),[r,a]=e.toScreen(t[2]/i,t[3]/i);return{left:Math.min(n,r),top:Math.min(o,a),width:Math.abs(r-n),height:Math.abs(a-o)}}_wrapPos(t){let e=this.renderRoot.querySelector(".map-wrap").getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}_zoneDown(t,e,i,n){if(!this._view)return;t.stopPropagation(),t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId);let o=this._zones[e],r=this._zoneRect(o),a={tl:[r.left+r.width,r.top+r.height],tr:[r.left,r.top+r.height],bl:[r.left+r.width,r.top],br:[r.left,r.top]},[c,p]=this._wrapPos(t);this._zoneDrag={i:e,kind:i,id:t.pointerId,start:this._view.toCm(c,p),orig:[...o],fixed:n?this._view.toCm(...a[n]):[0,0]}}_zoneMove(t){let e=this._zoneDrag;if(!e||t.pointerId!==e.id||!this._view)return;let[i,n]=this._view.toCm(...this._wrapPos(t)),o;if(e.kind==="move"){let r=i-e.start[0],a=n-e.start[1];o=[e.orig[0]+r,e.orig[1]+a,e.orig[2]+r,e.orig[3]+a]}else if(o=[e.fixed[0],e.fixed[1],i,n],Math.abs(o[2]-o[0])<25||Math.abs(o[3]-o[1])<25)return;this._zones=this._zones.map((r,a)=>a===e.i?o:r)}_zoneUp(t){this._zoneDrag&&t.pointerId===this._zoneDrag.id&&(this._zoneDrag=null)}_addZone(){if(!this._view||this._zones.length>=5)return;let t=this.renderRoot.querySelector(".map-wrap");if(!t)return;let e=t.clientWidth,i=t.clientHeight,n=Math.min(e,i)*.15,o=this._zones.length*18,[r,a]=this._view.toCm(e/2-n+o,i/2-n+o),[c,p]=this._view.toCm(e/2+n+o,i/2+n+o);this._zones=[...this._zones,[r,a,c,p]]}_renderZones(){return this._mode!=="zone"||!this._view||!this._layout?h:this._zones.map((t,e)=>{let i=this._zoneRect(t),n=o=>d`<div class="handle ${o}" @pointerdown=${r=>this._zoneDown(r,e,"resize",o)}></div>`;return d`<div
        class="zone-box"
        style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px"
        @pointerdown=${o=>this._zoneDown(o,e,"move")}
        @pointermove=${o=>this._zoneMove(o)}
        @pointerup=${o=>this._zoneUp(o)}
        @pointercancel=${o=>this._zoneUp(o)}
      >
        <span class="zone-label">${e+1}</span>
        ${n("tl")}${n("tr")}${n("bl")}${n("br")}
        <button
          class="zone-del ${i.top<44?"below":""}"
          aria-label="Delete zone ${e+1}"
          @pointerdown=${o=>o.stopPropagation()}
          @click=${()=>this._zones=this._zones.filter((o,r)=>r!==e)}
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
        <div class="dialog-body">${this._moreOpen?this._renderMore():h}</div>
      </dialog>`}_renderHeader(){let t=this._state,e=this._running,i=rt(t.dock_status),n=yt(t.status);return t.status==="error"&&t.error?n=t.error:e&&t.current.area!=null?n+=` \xB7 ${(t.current.area/1e4).toFixed(1)} m\xB2 \xB7 ${$t(Math.round((t.current.time??0)/60))}`:i&&(n+=` \xB7 ${i.toLowerCase()}`),d`
      <div class="header">
        <div class="icon"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div>
        <div class="title">
          <div class="name">${this._config?.title??this._info.name}</div>
          <div class="sub">${t.online?n:"Offline"}</div>
        </div>
        <div class="right">
          <div class="right-top">
          ${this._consChip()}
          ${t.battery!=null?d`<div class="battery"><ha-icon icon=${Oe(t.battery,t.battery_status)}></ha-icon>${t.battery}%</div>`:h}
          </div>
        </div>
      </div>
    `}_renderMain(){let t=this._state,e=[["rooms","Rooms","MapSegmentationCapability"]];this._has("ZoneCleaningCapability")&&e.push(["zone","Zone","ZoneCleaningCapability"]),this._has("GoToLocationCapability")&&e.push(["goto","Go to","GoToLocationCapability"]);let i=this._view?Math.min(1.25,Math.max(.5,this._view.aspect)):.7,n=this._camera(),o=!!this._info.manual_control,r=n.ok||o,a=this._viewMode==="cam"&&r,c=e.length>1?d`<div class="seg grow">
            ${e.map(([p,m])=>d`<button class=${this._mode===p?"on":""} @click=${()=>this._setMode(p)}>${m}</button>`)}
          </div>`:d`<div class="grow"></div>`;return d`
      ${this._renderHeader()}
      <div class="tabs-row">
        ${a?d`<div class="grow drive-title"><b>Manual control</b><span>${this._driveStatus()}</span></div>`:c}
        ${r?d`<div class="seg">
              <button class=${a?"":"on"} aria-label="Show map" aria-pressed=${a?"false":"true"} @click=${()=>this._viewMode="map"}>
                <ha-icon icon="mdi:map-outline"></ha-icon>
              </button>
              <button
                class=${a?"on":""}
                aria-label=${n.ok?"Show camera":"Drive by hand"}
                title=${n.ok?"Camera and joystick":"Drive by hand"}
                aria-pressed=${a?"true":"false"}
                @click=${()=>this._viewMode="cam"}
              >
                <ha-icon icon=${n.ok?"mdi:video-outline":"mdi:gamepad-variant-outline"}></ha-icon>
              </button>
            </div>`:h}
      </div>
      <div class="map-wrap" style="aspect-ratio: 1 / ${i}">
        ${a?n.ok?this._renderCamera(n.stateObj):this._renderNoVideo(n.missing):this._map?d`<canvas
              class="map ${this._mode}"
              role="img"
              aria-label="Map of ${this._info.name}. Tap rooms to select them."
              @pointerdown=${this._onDown}
              @pointermove=${this._onMove}
              @pointerup=${this._onUp}
              @pointercancel=${()=>(this._pointer=null,this._draft=null)}
            ></canvas>`:d`<div class="msg">Waiting for the map…</div>`}
        ${a?h:this._renderRoomIcons()} ${a?h:this._renderBadges()}
        ${a?h:this._renderZones()}
        ${!a&&this._mode==="zone"&&this._map&&this._zones.length<5?d`<button class="map-btn" @click=${()=>this._addZone()}>
              <ha-icon icon="mdi:plus"></ha-icon>Add zone
            </button>`:h}
      </div>
      ${n.missing&&!o?d`<div class="cam-note">Camera ${this._config.camera_entity} is unavailable, showing the map.</div>`:h}
      ${a?h:this._renderLegend()}
      ${a&&this._info.manual_control?this._renderJoystick():this._renderStartBar()} ${this._renderTiles()}
    `}_robotBadge(){let t=this._state;switch(t.status){case"cleaning":{let e=t.presets[wt]?.value??"vacuum";return e==="mop"?"mop":e==="vacuum_and_mop"||e==="vacuum_then_mop"?"both":"vacuum"}case"returning":return"returning";case"paused":return"paused";case"error":return"error";case"manual_control":return"manual";case"moving":return"moving";case"docked":return t.battery_status==="charging"&&(t.battery??100)<100?"charging":"sleeping"}return null}_dockBadge(){switch(this._state.dock_status){case"emptying":return"emptying";case"cleaning":return"washing";case"drying":return"drying";case"error":return"dock-error"}return null}_renderBadges(){if(this._config?.animations===!1||!this._view||!this._layout||!this._state)return h;let t={charging:"mdi:lightning-bolt",vacuum:"mdi:fan",mop:"mdi:water",returning:"mdi:home-import-outline",paused:"mdi:pause",error:"mdi:alert",manual:"mdi:gamepad-variant-outline",moving:"mdi:navigation-variant",emptying:"mdi:arrow-collapse-down",washing:"mdi:water",drying:"mdi:heat-wave","dock-error":"mdi:alert"},e={charging:"Charging",sleeping:"Resting",vacuum:"Vacuuming",mop:"Mopping",both:"Vacuuming and mopping",returning:"Going home",paused:"Paused",error:"Error",manual:"Manual control",moving:"Moving",emptying:"Emptying dustbin",washing:"Washing mops",drying:"Drying mops","dock-error":"Dock error"},i=(c,p,m)=>{let v=c==="sleeping"?d`<span class="z z1">z</span><span class="z z2">z</span><span class="z z3">Z</span>`:c==="both"?d`<ha-icon class="i-vacuum" icon="mdi:fan"></ha-icon><ha-icon class="i-drop" icon="mdi:water"></ha-icon>`:c==="washing"?d`<ha-icon icon="mdi:water"></ha-icon><span class="bubble b1"></span><span class="bubble b2"></span>`:d`<ha-icon icon=${t[c]}></ha-icon>`,[f,w]=this._layout.split("x").map(Number),P=m==="left"?p[0]-24:p[0]-2,x=p[1]-29;return P=Math.max(4,Math.min(f-30,P)),x<4&&(x=p[1]+8),x=Math.min(w-30,x),d`<div
        class="badge ${c}"
        style="left:${P}px;top:${x}px"
        role="img"
        aria-label=${e[c]}
        title=${e[c]}
      >
        ${v}
      </div>`},n=this._view.entityScreen("robot_position"),o=this._view.entityScreen("charger_location"),r=this._robotBadge(),a=this._dockBadge();return d`${n&&r?i(r,n,"left"):h}${o&&a?i(a,o,"right"):h}`}_iconRooms(){if(!this._config?.room_icons)return[];let t=this._info?.area_icons??{};return Object.keys(this._state?.segments??{}).filter(e=>t[e])}_renderRoomIcons(){let t=this._iconRooms();if(!t.length||!this._view||!this._layout)return h;let e=this._info.area_icons,i=this._mode==="rooms"?this._selected:[];return this._view.labelSpots().filter(n=>t.includes(n.id)).map(n=>{let o=i.indexOf(n.id);return d`<div class="room-icon" style="left:${n.x}px;top:${n.y}px" role="img" aria-label=${this._roomName(n.id)} title=${this._roomName(n.id)}>
          <ha-icon icon=${e[n.id]}></ha-icon>
          ${o>=0?d`<span class="room-order">${o+1}</span>`:h}
        </div>`})}_renderLegend(){let t=this._view?.features()??[];if(!t.length)return h;let e={no_go_area:"No-go zone",no_mop_area:"No-mop zone",virtual_wall:"Virtual wall",carpet:"Carpet",ramp:"Ramp",threshold:"Threshold",curtain:"Curtain",obstacle:"Obstacle"};return d`<div class="legend">
      ${t.map(i=>d`<span><i class="sw ${i}"></i>${e[i]}</span>`)}
    </div>`}_camera(){let t=this._config?.camera_entity;if(!t||!this.hass)return{ok:!1,missing:!1};let e=this.hass.states[t];return!e||e.state==="unavailable"?{ok:!1,missing:!0}:{ok:!0,missing:!1,stateObj:e}}_renderNoVideo(t){return d`<div class="cam no-video">
      <ha-icon icon="mdi:video-off-outline"></ha-icon>
      <span>${t?"Camera unavailable":"No camera"}</span>
      <small>${t?"You can still drive with the joystick":"Add one in the card settings, or just drive"}</small>
    </div>`}_renderCamera(t){if(customElements.get("ha-camera-stream"))return d`<ha-camera-stream class="cam" .hass=${this.hass} .stateObj=${t} muted allow-exoplayer></ha-camera-stream>`;let e=t.attributes?.entity_picture;return e?d`<img class="cam" alt="Camera ${t.attributes?.friendly_name??""}" src=${`${e}&t=${Math.floor(Date.now()/5e3)}`} />`:d`<div class="msg">No picture from the camera</div>`}_label(t,e){let i=this._lastLabel[t];i!==void 0&&i!==e&&(this._animUntil[t]=Date.now()+400),this._lastLabel[t]=e;let n=Date.now()<(this._animUntil[t]??0);return pe(e,d`<span class="start-label ${n?"anim":""}">${e}</span>`)}async _dockFromDrive(){this._stickEnd(),this._docking=!0;try{await this._manual("dock")}finally{this._docking=!1}}get _driving(){return this._state?.status==="manual_control"}_driveStatus(){if(!this._info?.manual_control)return"Not supported by this robot";if(!this._driving)return this._state?.status==="docked"?"Docked":yt(this._state?.status??null);let[t,e]=this._knob;return Math.hypot(t,e)<.15?"Ready":Math.abs(e)>=Math.abs(t)?e<0?"Moving forward":"Moving back":t>0?"Turning right":"Turning left"}async _manual(t,e=0,i=0){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/manual",entry_id:this._info.entry_id,action:t,velocity:e,angle:i})}catch(n){t!=="move"&&this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${n?.message??n}`},bubbles:!0,composed:!0}))}}_sendStick(){let[t,e]=this._knob;this._manual("move",Math.round(-e*this._speed*100)/100,Math.round(t*120))}_stickPos(t){let e=t.currentTarget.getBoundingClientRect(),i=(t.clientX-e.left-e.width/2)/(e.width/2-20),n=(t.clientY-e.top-e.height/2)/(e.height/2-20),o=Math.hypot(i,n);o>1&&([i,n]=[i/o,n/o]),this._knob=[i,n]}_renderJoystick(){let t=this._barH||150,e=t-24,i=Math.round(e*.34),n=e/2-i/2-4,[o,r]=this._knob,a=this._driving;return d`<div class="joy-panel" style="height:${t}px">
      <div
        class="joy ${a?"":"off"}"
        style="width:${e}px;height:${e}px"
        tabindex="0"
        role="application"
        aria-label="Joystick. Drag, or use the arrow keys, to drive the robot."
        @pointerdown=${this._stickStart}
        @pointermove=${this._stickMove}
        @pointerup=${this._stickEnd}
        @pointercancel=${this._stickEnd}
        @keydown=${this._stickKey}
        @keyup=${this._stickKey}
        @blur=${this._stickEnd}
      >
        <ha-icon class="arr up" icon="mdi:chevron-up"></ha-icon>
        <ha-icon class="arr down" icon="mdi:chevron-down"></ha-icon>
        <ha-icon class="arr left" icon="mdi:chevron-left"></ha-icon>
        <ha-icon class="arr right" icon="mdi:chevron-right"></ha-icon>
        <div
          class="knob ${this._stickId!==null?"held":""}"
          style="width:${i}px;height:${i}px;transform:translate(${o*n}px, ${r*n}px)"
        ></div>
      </div>
      <div class="joy-side">
        <div class="joy-hint">${a?"Drag to drive. Stops when you let go.":"Tap Drive to take control."}</div>
        <div class="seg inner small ${a?"":"dim"}">
          ${[["Slow",.4],["Normal",.7],["Fast",1]].map(([c,p])=>d`<button class=${this._speed===p?"on":""} @click=${()=>this._speed=p}>${c}</button>`)}
        </div>
        <button
          class="start"
          ?disabled=${this._docking}
          @click=${async()=>{a?await this._dockFromDrive():await this._manual("enable")}}
        >
          ${this._label("joy",this._docking?"Docking\u2026":a?"Back to dock":"Drive")}
        </button>
      </div>
    </div>`}_setMode(t){this._mode=t,this._draft=null}_summary(){return this._mode==="zone"?this._zones.length?[`${this._zones.length} zone${this._zones.length>1?"s":""}`,"drag a zone to move it, its corners to resize"]:["No zone yet","tap Add zone, or drag on the map with a mouse"]:this._mode==="goto"?this._target?["Go to point","tap to move the pin"]:["Go to point","tap the map to place a pin"]:this._selected.length?[`${this._selected.length} room${this._selected.length>1?"s":""}`,this._selected.map(t=>this._roomName(t)).join(" \u2192 ")]:["Whole home","or tap rooms on the map"]}_renderStartBar(){let t=this._state,e=t.presets[wt],i=e?Re.filter(f=>e.options.includes(f)):[],[n,o]=this._summary(),r="Start";this._running?r="Pause":t.status==="paused"?r="Resume":this._mode==="goto"&&(r="Go");let a=this._running||t.status==="paused",c=r!=="Start"&&r!=="Go"?!0:this._mode==="zone"?this._zones.length>0:this._mode==="goto"?!!this._target:!0,p=t.presets[Ut],m=t.presets[jt],v=[p&&this._fan?`${T(this._fan)} suction`:null,m&&this._water&&this._op!=="vacuum"?`${T(this._water)} water`:null,`${this._iterations}\xD7`].filter(Boolean).join(" \xB7 ");return d`
      <div class="startbar">
        <div class="summary"><b>${n}</b><span>${o}</span>
          ${this._selected.length&&this._mode==="rooms"?d`<button class="text-btn" @click=${()=>this._selected=[]}>Clear</button>`:h}
        </div>
        <div class="row">
          ${i.length>1?d`<div class="seg inner">
                ${i.map(f=>d`<button class=${this._op===f?"on":""} @click=${()=>this._op=f}>${T(f)}</button>`)}
              </div>`:d`<div class="spacer"></div>`}
          <button class="start" ?disabled=${!c} @click=${this._start}>
            ${this._label("start",r)}
          </button>
          <div class="stop-wrap ${a?"show":""}" ?inert=${!a}>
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
              ${p?this._optRow("Suction",p.options,this._fan,f=>this._fan=f):h}
              ${m&&this._op!=="vacuum"?this._optRow("Water",m.options,this._water,f=>this._water=f):h}
              ${this._optRow("Passes",["1","2","3"],String(this._iterations),f=>this._iterations=Number(f),f=>`${f}\xD7`)}
              ${e?.options.includes("vacuum_then_mop")&&this._op==="vacuum_and_mop"?this._optRow("Order",["together","then"],this._thenMop?"then":"together",f=>this._thenMop=f==="then",f=>f==="then"?"Vacuum first, then mop":"Together"):h}
            </div>
        </div>
      </div>
    `}_optRow(t,e,i,n,o=T){return d`<div class="opt">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(r=>d`<button class=${i===r?"on":""} @click=${()=>n(r)}>${o(r)}</button>`)}
      </div>
    </div>`}_renderControls(){let t=(e,i,n,o=!0)=>o?d`<button class="ctl" @click=${n}><ha-icon icon=${e}></ha-icon><span>${i}</span></button>`:h;return d`<div class="controls">
      ${t("mdi:stop","Stop",()=>this._send("operation",{operation:"STOP"}))}
      ${t("mdi:home-import-outline","Dock",()=>this._send("operation",{operation:"HOME"}))}
      ${t("mdi:map-marker-question-outline","Locate",()=>this._send("locate"),this._has("LocateCapability"))}
      ${t("mdi:delete-empty-outline","Empty bin",()=>this._send("empty_dock"),this._has("AutoEmptyDockManualTriggerCapability"))}
    </div>`}_worstConsumable(){let e=Object.values(this._state.consumables).map(i=>({...i,pct:St(i)})).filter(i=>i.pct!=null).sort((i,n)=>i.pct-n.pct)[0];return!e||e.pct>=kt?null:{name:e.name,pct:e.pct,bad:e.pct<=0}}_consChip(){let t=this._worstConsumable();return t?d`<button
      class="cons-chip ${t.bad?"bad":"warn"}"
      title=${t.bad?`${t.name} needs replacing`:`${t.name} ${t.pct}% left`}
      aria-label=${t.bad?`${t.name} needs replacing`:`${t.name} ${t.pct}% left`}
      @click=${()=>this._moreOpen=!0}
    >
      <ha-icon icon="mdi:alert-circle-outline"></ha-icon>${t.name}
    </button>`:h}_renderTiles(){let t=this._state,i=Object.values(t.consumables).map(c=>({...c,pct:St(c)})).filter(c=>c.pct!=null).sort((c,p)=>c.pct-p.pct)[0],n="All good",o="";i&&i.pct<=0?(n=`${i.name}: replace`,o="bad"):i&&i.pct<kt&&(n=`${i.name} ${i.pct}%`,o="warn");let r=this._has("AutoEmptyDockManualTriggerCapability")||!!t.dock_status,a=rt(t.dock_status)??"Idle";return d`<div class="bottom-row">
      <button class="icon-btn" aria-label="Send to dock" title="Send to dock" ?disabled=${this._docking} @click=${()=>this._driving?this._dockFromDrive():this._send("operation",{operation:"HOME"})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      ${this._has("LocateCapability")?d`<button class="icon-btn" aria-label="Locate robot" title="Locate robot" @click=${()=>this._send("locate")}>
            <ha-icon icon="mdi:map-marker-question-outline"></ha-icon>
          </button>`:h}
      <span class="spacer"></span>
      <button class="icon-btn" aria-label="Dock, consumables and settings" title="Dock, consumables and settings" @click=${()=>this._moreOpen=!0}>
        <ha-icon icon="mdi:cog-outline"></ha-icon>
      </button>
    </div>`}_moreHint(){let t=this._state,i=Object.values(t.consumables).map(n=>({...n,pct:St(n)})).filter(n=>n.pct!=null).sort((n,o)=>n.pct-o.pct)[0];return i&&i.pct<=0?d`<span class="bad"><ha-icon icon="mdi:alert-circle"></ha-icon>${i.name} needs replacing</span>`:i&&i.pct<kt?d`<span class="warn">${i.name} ${i.pct}%</span>`:rt(t.dock_status)??""}_renderMore(){let t=this._state,e=[["CarpetModeControlCapability","Carpet boost"],["ObstacleAvoidanceControlCapability","Obstacle avoidance"],["PetObstacleAvoidanceControlCapability","Pet waste detection"],["KeyLockCapability","Child lock"]],i=Object.entries(t.consumables);return d`
      <div class="header">
        <div class="title"><div class="name">${this._info.name}</div><div class="sub">${yt(t.status)}</div></div>
        <button class="close" aria-label="Close" @click=${()=>this._moreOpen=!1}><ha-icon icon="mdi:close"></ha-icon></button>
      </div>

      ${this._has("AutoEmptyDockManualTriggerCapability")||t.dock_status?d`<h3 id="sec-dock">Dock</h3>
            <div class="rowline"><span>Status</span><span class="muted">${rt(t.dock_status)??"Idle"}</span></div>
            ${this._has("AutoEmptyDockManualTriggerCapability")?d`<div class="rowline"><span>Empty the dustbin now</span><button class="small-btn" @click=${()=>this._send("empty_dock")}>Empty</button></div>`:h}`:h}

      ${i.length?d`<h3 id="sec-consumables">Consumables</h3>
            ${i.map(([n,o])=>{let r=St(o),a=(o.value??1)<=0||r===0,c=r!=null?r<kt:(o.value??0)<600,p=o.unit==="%"?`${o.value??"\u2013"}%`:r!=null?`${r}% \xB7 ${$t(o.value)}`:$t(o.value);return d`<div class="cons">
                <div class="cons-main">
                  <div class="cons-top">
                    <span>${o.name}</span>
                    ${a?d`<ha-icon class="cons-alert" icon="mdi:alert-circle" title="Needs replacing" aria-label="Needs replacing"></ha-icon>`:h}
                    <span class="cons-val ${a?"bad":c?"warn":"muted"}">${p}</span>
                  </div>
                  ${r!=null?d`<div class="bar"><div class=${c?"low":""} style="width:${Math.max(0,Math.min(100,r))}%"></div></div>`:h}
                </div>
                <button class="small-btn" @click=${()=>this._confirmReset(n,o.name)}>Reset</button>
              </div>`})}`:h}

      <h3 id="sec-settings">Robot settings</h3>
      ${t.carpet_sensor_mode?this._settingSeg("On carpets",t.carpet_sensor_mode.options,t.carpet_sensor_mode.value,n=>this._send("set_carpet_sensor_mode",{value:n})):h}
      ${e.filter(([n])=>n in t.toggles).map(([n,o])=>d`<div class="rowline">
            <span>${o}</span>
            <ha-switch .checked=${t.toggles[n]} @change=${r=>this._send("set_toggle",{capability:n,value:r.target.checked})}></ha-switch>
          </div>`)}
      ${t.volume!=null?d`<div class="rowline">
            <span>Volume</span>
            <input type="range" min="0" max="100" .value=${String(t.volume)} aria-label="Volume"
              @change=${n=>this._send("set_volume",{value:Number(n.target.value)})} />
          </div>`:h}
      ${t.total.count!=null?d`<h3>Totals</h3>
            <div class="stats">
              <div><span>Area</span><b>${t.total.area!=null?Math.round(t.total.area/1e4):"\u2013"} m²</b></div>
              <div><span>Cleanups</span><b>${t.total.count}</b></div>
              <div><span>Run time</span><b>${t.total.time!=null?Math.round(t.total.time/3600):"\u2013"} h</b></div>
            </div>`:h}
      ${this._info.has_rest?h:d`<p class="note">Mop washing and drying, wash temperature and more need the robot's address. Add it in the integration's settings.</p>`}
    `}_settingSeg(t,e,i,n){return d`<div class="rowline">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(o=>d`<button class=${i===o?"on":""} @click=${()=>n(o)}>${T(o)}</button>`)}
      </div>
    </div>`}_confirmReset(t,e){confirm(`Reset ${e}? Do this after replacing or cleaning it.`)&&this._send("reset_consumable",{consumable:t})}};Y.properties={_docking:{state:!0},hass:{attribute:!1},_config:{state:!0},_info:{state:!0},_state:{state:!0},_map:{state:!0},_error:{state:!0},_mode:{state:!0},_selected:{state:!0},_zones:{state:!0},_draft:{state:!0},_target:{state:!0},_op:{state:!0},_fan:{state:!0},_water:{state:!0},_iterations:{state:!0},_thenMop:{state:!0},_optionsOpen:{state:!0},_moreOpen:{state:!0},_viewMode:{state:!0},_knob:{state:!0},_speed:{state:!0},_layout:{state:!0}},Y.styles=H`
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
    .room-icon {
      position: absolute;
      transform: translate(-50%, -50%);
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--mvh-label-bg, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      --mdc-icon-size: 15px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
    }
    .room-order {
      position: absolute;
      top: -7px;
      right: -10px;
      min-width: 16px;
      height: 16px;
      border-radius: 8px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-size: 10px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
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
    .tabs-row {
      display: flex;
      gap: 8px;
      align-items: stretch;
    }
    .tabs-row .seg:not(.grow) button {
      width: 44px;
      flex: none;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 20px;
    }
    .grow {
      flex: 1;
    }
    .drive-title {
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 0 4px;
      min-height: 42px;
    }
    .drive-title b {
      font-weight: 500;
      font-size: 14px;
    }
    .drive-title span {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .cam {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      background: #000;
      display: block;
    }
    .cam.no-video {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      color: rgba(255, 255, 255, 0.75);
      font-size: 14px;
      --mdc-icon-size: 36px;
    }
    .cam.no-video small {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.5);
    }
    .cam-note {
      font-size: 12px;
      color: var(--warning-color, #ffa600);
      margin-top: -4px;
    }
    .joy-panel {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px;
      border-radius: 12px;
      background: var(--mvh-fill);
    }
    .joy {
      position: relative;
      flex-shrink: 0;
      border-radius: 50%;
      background: var(--card-background-color);
      border: 2px solid var(--divider-color);
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      touch-action: none;
      cursor: grab;
      outline: none;
      --mdc-icon-size: 22px;
    }
    .joy:focus-visible {
      border-color: var(--primary-color);
    }
    .joy.off {
      opacity: 0.45;
      cursor: default;
    }
    .arr {
      position: absolute;
      color: var(--secondary-text-color);
    }
    .arr.up {
      top: 4px;
    }
    .arr.down {
      bottom: 4px;
    }
    .arr.left {
      left: 4px;
    }
    .arr.right {
      right: 4px;
    }
    .knob {
      border-radius: 50%;
      background: var(--primary-color);
      transition: transform 0.18s cubic-bezier(0.2, 0, 0, 1);
      pointer-events: none;
    }
    .knob.held {
      transition: none;
    }
    .joy-side {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .joy-hint {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .joy-side .start {
      min-height: 42px;
    }
    .seg.dim {
      opacity: 0.45;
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
    .start-label.anim {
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
  `;var kt=15;function St(l){return l.value==null?null:l.unit==="%"?Math.max(0,Math.round(l.value)):l.max?Math.max(0,Math.min(100,Math.round(l.value/l.max*100))):null}function Oe(l,s){let t=Math.max(10,Math.min(100,Math.round(l/10)*10));return s==="charging"?t===100?"mdi:battery-charging-100":`mdi:battery-charging-${t}`:t===100?"mdi:battery":`mdi:battery-${t}`}var Le={robot:"Robot",title:"Title (optional)",rotate:"Rotate map",mirror_x:"Mirror left\u2013right",mirror_y:"Mirror up\u2013down",animations:"Animate the robot and dock status",room_icons:"Show rooms as their Home Assistant area icon instead of their name",camera_entity:"Camera (optional, adds a camera view with a joystick)"},F=class extends S{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return d``;let t=[{name:"robot",selector:{select:{mode:"dropdown",options:this._robots.map(e=>({value:e.entry_id,label:e.name}))}}},{name:"title",selector:{text:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:[{value:"0",label:"No rotation"},{value:"90",label:"90\xB0 clockwise"},{value:"180",label:"180\xB0"},{value:"270",label:"90\xB0 counter-clockwise"}]}}},{type:"grid",name:"",schema:[{name:"mirror_x",selector:{boolean:{}}},{name:"mirror_y",selector:{boolean:{}}}]},{name:"camera_entity",selector:{entity:{domain:"camera"}}},{name:"animations",selector:{boolean:{}}},{name:"room_icons",selector:{boolean:{}}}];return d`
      <ha-form
        .hass=${this.hass}
        .data=${{...this._config,rotate:String(this._config.rotate??0),animations:this._config.animations!==!1}}
        .schema=${t}
        .computeLabel=${e=>Le[e.name]??e.name}
        @value-changed=${this._changed}
      ></ha-form>
      ${this._robots.length===0?d`<p>No robots found. Set one up under Settings › Devices & services › Add integration › MQTT Vacuum Hub.</p>`:""}
    `}_changed(t){let e={...t.detail.value},i=Number(e.rotate)||0;i?e.rotate=i:delete e.rotate;for(let o of["title","mirror_x","mirror_y","camera_entity","room_icons"])e[o]||delete e[o];e.animations!==!1&&delete e.animations;let n=e;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:n},bubbles:!0,composed:!0}))}};F.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}},F.styles=H`
    p {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `;var nt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],ge=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ue=["var(--primary-color)","#ffb74d","#ce93d8","#81c784","#4db6ac","#f06292","#a1887f","#90a4ae"],me={planned:"Planned",done:"Done",missed:"Missed",skipped:"Skipped",moved:"Moved to the next day",waiting:"Waiting",running:"Cleaning now",paused:"Paused, someone came home",stopped:"Stopped",error:"Error",off:"Off, auto cleaning is off"},He=[["resume","Pause, dock, and finish later","Goes home now. When everyone has left again it cleans only the rooms that are left."],["finish","Finish this room, then dock","The rest is cleaned next time the house is empty."],["restart","Stop, dock, and start over later","Runs the whole plan again once the house is empty."],["ignore","Keep cleaning","People at home only matter for starting."]],Ne=[["reminder","Reminder on cleaning days","So floors can be cleared before it starts"],["start","Cleaning started","When the robot leaves the dock"],["end","Cleaning finished or stopped","Also if it stops with an error"]];function ot(l){let[s,t,e]=l.split("-").map(Number);return new Date(s,t-1,e)}function Et(l,s){let t=ot(l),e=`${nt[(t.getDay()+6)%7]} ${t.getDate()} ${ge[t.getMonth()]}`;if(s&&l===s)return`Today, ${e}`;if(s){let i=ot(s);if(i.setDate(i.getDate()+1),i.getTime()===t.getTime())return`Tomorrow, ${e}`}return e}function zt(l){return JSON.parse(JSON.stringify(l))}function Ie(l){let s=l.replace(/^notify\./,"");return s==="persistent_notification"?"HA notification":s.replace(/^mobile_app_/,"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase())}var X=class extends S{constructor(){super(...arguments);this._filter="all";this._dialog="";this._confirmDelete=!1;this._busy=""}static getConfigElement(){return document.createElement("mqtt-schedule-card-editor")}static getStubConfig(){return{weeks:3}}setConfig(t){this._config={weeks:3,...t},this._unsub&&(this._unsubscribe(),this.isConnected&&this._subscribe())}getCardSize(){return 8}getGridOptions(){return{columns:12,min_columns:6}}connectedCallback(){super.connectedCallback(),this.hass&&!this._unsub&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe()}willUpdate(t){t.has("hass")&&this.hass&&!this._unsub&&this.isConnected&&this._subscribe()}updated(){let t=this.renderRoot.querySelector("dialog");t&&this._dialog&&!t.open&&(t.classList.remove("closing"),t.showModal())}_subscribe(){this.hass&&(this._unsub=this.hass.connection.subscribeMessage(t=>{this._data=t,this._error=void 0},{type:"mqtt_vacuum_hub/schedule/subscribe",weeks:this._config?.weeks??3}),this._unsub.catch(t=>{this._error=t?.message??String(t),this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}async _ws(t,e=""){if(this.hass){this._busy=e;try{return await this.hass.callWS({...t,type:`mqtt_vacuum_hub/schedule/${t.type}`})}finally{this._busy=""}}}_toast(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}get _robots(){let t=this._data?.robots??[],e=this._config?.robots;return e?.length?t.filter(i=>e.includes(i.entry_id)):t}get _plans(){let t=new Set(this._robots.map(e=>e.entry_id));return(this._data?.plans??[]).filter(e=>t.has(e.robot))}_color(t){let e=(this._data?.plans??[]).findIndex(i=>i.id===t);return ue[(e<0?0:e)%ue.length]}_robot(t){return this._data?.robots.find(e=>e.entry_id===t)}_roomNames(t,e){let i=this._robot(t.robot),n=e??t.rooms;return n.length?n.map(o=>i?.rooms[o]??`Room ${o}`).join(", "):"Whole home"}_rule(t){let e=[];this._robots.length>1&&e.push(this._robot(t.robot)?.name??"");let i=t.repeat;return i.type==="interval"?e.push(i.every===1?"Every day":`Every ${i.every} days`):e.push(i.days.length===7?"Every day":i.days.map(n=>nt[n]).join(", ")),t.mode.operation_mode&&e.push(T(t.mode.operation_mode)),e.push(this._roomNames(t)),t.presence.only_when_away&&e.push("when nobody's home"),e.filter(Boolean).join(" \xB7 ")}_nextText(t){if(!t.enabled)return"Off";if(!this._data?.auto)return"Paused, auto cleaning is off";let e=t.today;if(e?.state==="running")return"Cleaning now";if(e?.state==="paused")return"Paused, continues when the house is empty";if(e?.state==="waiting")return t.presence.only_when_away&&this._data.someone_home?`Today, waiting for an empty house until ${t.window.end}`:`Today, ${t.window.start}\u2013${t.window.end}`;let i=e&&["done","skipped","missed","moved","error"].includes(e.state)?`Today: ${me[e.state]?.toLowerCase()} \xB7 `:"";return t.next?`${i}Next: ${Et(t.next,this._data.today)}${t.skip_next?" (next one skipped)":""}`:`${i}Nothing planned`}_peopleHome(){return!this.hass||!this._data?[]:this._data.people_used.filter(t=>this.hass.states[t]?.state==="home").map(t=>String(this.hass.states[t]?.attributes.friendly_name??t))}render(){if(!this._config||!this.hass)return h;if(this._error)return d`<ha-card><div class="msg">Couldn't load the schedule: ${this._error}<br />Is MQTT Vacuum Hub installed and set up?</div></ha-card>`;if(!this._data)return d`<ha-card><div class="msg">Loading…</div></ha-card>`;if(!this._data.robots.length)return d`<ha-card><div class="msg">No robots yet. Add one under Settings → Devices & services.</div></ha-card>`;let e=this._plans,i=e.filter(o=>o.enabled).length,n=this._robots;return d`
      <ha-card>
        <div class="header">
          <div class="icon"><ha-icon icon="mdi:calendar-clock"></ha-icon></div>
          <div class="title">
            <div class="name">${this._config.title||"Cleaning schedule"}</div>
            <div class="sub">
              ${n.length>1?`${n.length} vacuums \xB7 `:""}${e.length?`${i} of ${e.length} plan${e.length===1?"":"s"} on`:"No plans yet"}
            </div>
          </div>
          <button class="square" aria-label="Schedule settings" title="Who to watch at home" @click=${()=>this._open("settings")}>
            <ha-icon icon="mdi:cog-outline"></ha-icon>
          </button>
          <button class="square" aria-label="New plan" title="New plan" @click=${()=>this._newPlan()}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </div>

        ${this._renderAuto()} ${this._renderToday()}
        ${n.length>1?d`<div class="chips">
              ${[["all","All vacuums"],...n.map(o=>[o.entry_id,o.name])].map(([o,r])=>d`<button class="chip ${this._filter===o?"on":""}" aria-pressed=${this._filter===o} @click=${()=>this._filter=o}>
                    ${r}
                  </button>`)}
            </div>`:h}
        ${this._renderCalendar()} ${this._renderPlans()}
      </ha-card>
      ${this._renderDialog()}
    `}_renderAuto(){let t=this._data;return d`
      <div class="auto ${t.auto?"":"off"}">
        <div class="grow">
          <div class="row-title">Auto cleaning</div>
          <div class="row-sub">
            ${t.auto?"On \xB7 plans run as scheduled":t.auto_resume?`Off \xB7 turns back on ${Et(t.auto_resume,t.today)}`:"Off \xB7 nothing starts on its own"}
          </div>
        </div>
        <ha-switch
          aria-label="Auto cleaning"
          .checked=${t.auto}
          @change=${e=>this._ws({type:"auto",on:e.target.checked})}
        ></ha-switch>
      </div>
      ${t.auto?h:d`<div class="resume">
            <label for="resume">Turn back on automatically</label>
            <input
              id="resume"
              type="date"
              min=${t.today}
              .value=${t.auto_resume??""}
              @change=${e=>this._ws({type:"auto",on:!1,resume:e.target.value||null})}
            />
          </div>`}
    `}_renderToday(){let t=this._data;if(!t.auto)return h;let e=this._plans,i=e.find(p=>p.today?.state==="running");if(i)return d`<div class="banner info">
        <ha-icon icon="mdi:robot-vacuum"></ha-icon>
        <div class="grow">
          <div class="banner-title">Cleaning now: ${i.name}</div>
          <div class="banner-sub">${this._robot(i.robot)?.name} · ${this._roomNames(i,i.today?.rooms??null)}</div>
        </div>
      </div>`;let n=e.find(p=>p.today?.state==="paused"),o=e.find(p=>p.today?.state==="waiting"&&p.presence.only_when_away&&t.someone_home),r=n??o;if(!r)return h;let a=this._peopleHome(),c=a.length?`${a.join(" and ")} ${a.length===1?"is":"are"} home. `:"";return d`<div class="banner warn">
      <ha-icon icon="mdi:account-multiple-outline"></ha-icon>
      <div class="grow">
        <div class="banner-title">${n?"Paused: someone came home":"Today: waiting for an empty house"}</div>
        <div class="banner-sub">
          ${c}"${r.name}" ${n?"continues":"starts"} when everyone has left, until ${r.window.end}.
        </div>
      </div>
    </div>`}_visible(t){let e=this._plans.find(i=>i.id===t.plan);return e?this._filter==="all"||e.robot===this._filter:!1}_renderMark(t){let e=this._color(t.plan);if(t.status==="missed"||t.status==="error")return d`<ha-icon class="mark-icon" icon="mdi:alert" style="color:var(--warning-color, #ffa600)"></ha-icon>`;if(t.status==="moved")return d`<ha-icon class="mark-icon" icon="mdi:arrow-right" style="color:${e}"></ha-icon>`;let i=["skipped","off","paused","stopped"].includes(t.status),n=t.status==="done",o=t.status==="running";return d`<span
      class="dot ${o?"pulse":""}"
      style="border-color:${e};background:${i?"transparent":e};opacity:${n?.45:1}"
    ></span>`}_renderCalendar(){let t=this._data,e=this._day??t.today,n=(t.calendar.find(o=>o.date===e)?.items??[]).filter(o=>this._visible(o));return d`
      <div class="cal ${t.auto?"":"dim"}">
        <div class="grid">
          ${nt.map(o=>d`<span class="wd">${o}</span>`)}
          ${t.calendar.map(o=>{let r=o.date<t.today,a=o.items.filter(c=>this._visible(c));return d`<button
              class="day ${o.date===e?"sel":""} ${o.date===t.today?"today":""} ${r?"past":""}"
              aria-label=${Et(o.date)}
              aria-pressed=${o.date===e}
              @click=${()=>this._day=o.date}
            >
              <span class="num">${ot(o.date).getDate()}</span>
              <span class="marks">${a.slice(0,4).map(c=>this._renderMark(c))}</span>
            </button>`})}
        </div>
        <div class="legend">
          <span><span class="dot" style="background:var(--primary-color);border-color:var(--primary-color)"></span>Planned</span>
          <span><span class="dot" style="background:var(--primary-color);border-color:var(--primary-color);opacity:.45"></span>Done</span>
          <span><span class="dot" style="border-color:var(--primary-color)"></span>Skipped</span>
          <span><ha-icon class="mark-icon" icon="mdi:arrow-right"></ha-icon>Moved</span>
          <span><ha-icon class="mark-icon" icon="mdi:alert" style="color:var(--warning-color, #ffa600)"></ha-icon>Missed</span>
        </div>
        <div class="dayinfo">
          <div class="dayinfo-title">${Et(e,t.today)}</div>
          ${n.length?n.map(o=>{let r=this._plans.find(c=>c.id===o.plan),a=["missed","error"].includes(o.status);return d`<div class="item">
                  <span class="dot solid" style="background:${this._color(o.plan)};border-color:${this._color(o.plan)}"></span>
                  <span class="grow">${r.name}${this._robots.length>1?d` · ${this._robot(r.robot)?.name}`:h}</span>
                  <span class="st ${a?"bad":o.status==="done"?"ok":""}" title=${o.detail??""}
                    >${me[o.status]??o.status}${o.detail&&o.status!=="done"?d`<br /><small>${o.detail}</small>`:h}</span
                  >
                </div>`}):d`<div class="item muted">Nothing planned</div>`}
        </div>
      </div>
    `}_renderPlans(){let t=this._plans.filter(e=>this._filter==="all"||e.robot===this._filter);return t.length?d`<div class="plans">
      ${t.map(e=>{let i=e.today&&["running","waiting","paused"].includes(e.today.state);return d`<div class="plan ${e.enabled&&this._data.auto?"":"dim"}">
          <div class="plan-top">
            <span class="dot solid big" style="background:${this._color(e.id)};border-color:${this._color(e.id)}"></span>
            <button class="plan-main" @click=${()=>this._edit(e)} aria-label="Edit ${e.name}">
              <div class="plan-name">${e.name}</div>
              <div class="plan-rule">${this._rule(e)}</div>
            </button>
            <ha-switch
              aria-label="${e.name} on"
              .checked=${e.enabled}
              @change=${n=>this._ws({type:"enable",plan_id:e.id,enabled:n.target.checked})}
            ></ha-switch>
          </div>
          <div class="plan-bottom">
            <span class="grow next">${this._nextText(e)}</span>
            <button
              class="small"
              ?disabled=${this._busy===e.id||e.today?.state==="running"}
              @click=${()=>this._runNow(e)}
            >
              Run now
            </button>
            <button
              class="small ${e.skip_next?"on":""}"
              ?disabled=${!e.enabled||!e.next&&!i}
              @click=${()=>this._ws({type:"skip_next",plan_id:e.id,skip:!e.skip_next})}
            >
              ${e.skip_next?"Don't skip":"Skip next"}
            </button>
          </div>
        </div>`})}
    </div>`:d`<button class="empty" @click=${()=>this._newPlan()}>
        <ha-icon icon="mdi:calendar-plus"></ha-icon>
        <span>Add your first plan</span>
      </button>`}async _runNow(t){try{await this._ws({type:"run_now",plan_id:t.id},t.id),this._toast(`Started "${t.name}"`)}catch(e){this._toast(e.message??String(e))}}_newPlan(){if(!this._data)return;let t=this._filter!=="all"?this._filter:this._robots[0]?.entry_id,e=zt(this._data.new_plan);e.robot=t??e.robot,e.repeat.start=this._data.today,(this._robot(e.robot)?.modes??[]).includes("vacuum")&&(e.mode.operation_mode="vacuum"),e.id="",e.name="",this._draft=e,this._open("edit")}_edit(t){let{next:e,today:i,...n}=t;this._draft=zt(n),this._open("edit")}_open(t){this._draftErr=void 0,this._confirmDelete=!1,this._dialog=t}_close(){let t=this.renderRoot.querySelector("dialog");if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches){t?.close(),this._dialog="";return}t.classList.add("closing");let e=!1,i=()=>{e||(e=!0,t.classList.remove("closing"),t.close(),this._dialog="")};t.addEventListener("animationend",i,{once:!0}),setTimeout(i,400)}async _save(){if(!this._draft)return;let t=zt(this._draft);t.id||delete t.id,t.name.trim()||(t.name=this._roomNames(t));try{await this._ws({type:"save",plan:t},"save"),this._close()}catch(e){this._draftErr=e.message??String(e)}}async _delete(){if(this._draft?.id){if(!this._confirmDelete){this._confirmDelete=!0;return}await this._ws({type:"delete",plan_id:this._draft.id}),this._close()}}_set(t){if(!this._draft)return;let e=zt(this._draft);t(e),this._draft=e}_renderDialog(){return this._dialog?d`<dialog
      @cancel=${t=>{t.preventDefault(),this._close()}}
      @click=${t=>t.target===t.currentTarget&&this._close()}
    >
      <div class="dialog-body">${this._dialog==="edit"?this._renderEditor():this._renderSettings()}</div>
    </dialog>`:h}_dlgHeader(t){return d`<div class="dlg-header">
      <button class="close" aria-label="Close" @click=${()=>this._close()}><ha-icon icon="mdi:close"></ha-icon></button>
      <div class="dlg-title">${t}</div>
    </div>`}_renderSettings(){let t=this._data,e=Object.keys(this.hass.states).filter(o=>o.startsWith("person.")).sort(),i=t.people.length?t.people:e,n=o=>{let r=i.includes(o)?i.filter(a=>a!==o):[...i,o];this._ws({type:"settings",people:r.length===e.length?[]:r,recipients:t.recipients})};return d`
      ${this._dlgHeader("Schedule settings")}
      <section>
        <h2>People at home</h2>
        <p class="hint">Plans set to "only when nobody is home" wait until all of these people are away.</p>
        ${e.length?d`<div class="chips">
              ${e.map(o=>{let r=this.hass.states[o],a=i.includes(o);return d`<button class="chip ${a?"on":""}" aria-pressed=${a} @click=${()=>n(o)}>
                  ${String(r.attributes.friendly_name??o)} · ${r.state==="home"?"home":"away"}
                </button>`})}
            </div>`:d`<p class="hint">No people in Home Assistant yet. Add them under Settings → People.</p>`}
      </section>
      <section>
        <h2>Notifications</h2>
        <p class="hint">
          Each plan picks who gets its messages from your Home Assistant notify services (phones, speakers, TVs). Set them
          up in each plan.
        </p>
      </section>
    `}_switchRow(t,e,i,n){return d`<label class="switch-row">
      <span class="grow">${t}${n?d`<small>${n}</small>`:h}</span>
      <ha-switch .checked=${e} @change=${o=>i(o.target.checked)}></ha-switch>
    </label>`}_seg(t,e,i){return d`<div class="seg">
      ${t.map(([n,o])=>d`<button class=${n===e?"on":""} aria-pressed=${n===e} @click=${()=>i(n)}>${o}</button>`)}
    </div>`}_select(t,e,i,n,o=T){return d`<label class="field">
      <span>${t}</span>
      <select @change=${r=>n(r.target.value||null)}>
        <option value="" ?selected=${!e}>As set on robot</option>
        ${i.map(r=>d`<option value=${r} ?selected=${r===e}>${o(r)}</option>`)}
      </select>
    </label>`}_upcoming(t){let e=this._data.today,i=ot(t.repeat.start||e),n=ot(e),o=[],r=new Date(n);for(let a=0;a<60&&o.length<3;a++,r.setDate(r.getDate()+1)){let c;if(t.repeat.type==="weekly")c=t.repeat.days.includes((r.getDay()+6)%7);else{let p=Math.round((r.getTime()-i.getTime())/864e5);c=p>=0&&p%t.repeat.every===0}c&&o.push(`${nt[(r.getDay()+6)%7]} ${r.getDate()} ${ge[r.getMonth()]}`)}return o.length?`Next runs: ${o.join(", ")}`:""}_renderEditor(){let t=this._draft,e=this._robot(t.robot),i=this._robots,n=Object.entries(e?.rooms??{}).sort((a,c)=>a[1].localeCompare(c[1])),o=Object.keys(this.hass.services?.notify??{}).filter(a=>a!=="send_message").map(a=>`notify.${a}`).sort(),r=this._data.people_used;return d`
      ${this._dlgHeader(t.id?"Edit plan":"New plan")}

      <label class="field">
        <span>Name</span>
        <input .value=${t.name} placeholder="For example: Kitchen, mop" @input=${a=>this._set(c=>c.name=a.target.value)} />
      </label>
      ${i.length>1||!e?d`<label class="field">
            <span>Vacuum</span>
            <select
              @change=${a=>this._set(c=>{c.robot=a.target.value,c.rooms=[]})}
            >
              ${i.map(a=>d`<option value=${a.entry_id} ?selected=${a.entry_id===t.robot}>${a.name}</option>`)}
            </select>
          </label>`:h}

      <section>
        <h2>Repeat</h2>
        ${this._seg([["interval","Every N days"],["weekly","On weekdays"]],t.repeat.type,a=>this._set(c=>c.repeat.type=a))}
        ${t.repeat.type==="interval"?d`<div class="every">
                <span>Every</span>
                <button class="step" aria-label="Fewer days" @click=${()=>this._set(a=>a.repeat.every=Math.max(1,a.repeat.every-1))}>−</button>
                <span class="count">${t.repeat.every}</span>
                <button class="step" aria-label="More days" @click=${()=>this._set(a=>a.repeat.every=Math.min(60,a.repeat.every+1))}>+</button>
                <span>${t.repeat.every===1?"day":"days"}, starting</span>
                <input
                  type="date"
                  .value=${t.repeat.start??this._data.today}
                  @change=${a=>this._set(c=>c.repeat.start=a.target.value||null)}
                />
              </div>
              <p class="hint">Any weekday. ${this._upcoming(t)}</p>
              ${this._switchRow(`If a run is moved, count the next ${t.repeat.every} days from when it actually ran`,t.repeat.from_last_run,a=>this._set(c=>c.repeat.from_last_run=a))}`:d`<div class="weekdays">
              ${nt.map((a,c)=>{let p=t.repeat.days.includes(c);return d`<button
                  class=${p?"on":""}
                  aria-pressed=${p}
                  @click=${()=>this._set(m=>m.repeat.days=p?m.repeat.days.filter(v=>v!==c):[...m.repeat.days,c].sort())}
                >
                  ${a}
                </button>`})}
            </div>`}
      </section>

      <section>
        <h2>Rooms</h2>
        <div class="chips">
          <button class="chip ${t.rooms.length?"":"on"}" aria-pressed=${!t.rooms.length} @click=${()=>this._set(a=>a.rooms=[])}>
            Whole home
          </button>
          ${n.map(([a,c])=>{let p=t.rooms.indexOf(a);return d`<button
              class="chip ${p>=0?"on":""}"
              aria-pressed=${p>=0}
              @click=${()=>this._set(m=>m.rooms=p>=0?m.rooms.filter(v=>v!==a):[...m.rooms,a])}
            >
              ${p>=0&&t.rooms.length>1?d`<span class="order">${p+1}</span>`:h}${c}
            </button>`})}
        </div>
        ${t.rooms.length>1?d`<p class="hint">Cleaned in the order you picked them.</p>`:h}
      </section>

      <section>
        <h2>How</h2>
        ${e?.modes.length?this._seg(e.modes.map(a=>[a,T(a)]),t.mode.operation_mode,a=>this._set(c=>c.mode.operation_mode=a)):h}
        ${t.mode.operation_mode==="vacuum"?this._switchRow("Skip rooms that a vacuum + mop plan cleans the same day",t.skip_if_mopped,a=>this._set(c=>c.skip_if_mopped=a),"So no room is cleaned twice in one day"):h}
        <div class="three">
          ${e?.fan_speeds.length?this._select("Suction",t.mode.fan_speed,e.fan_speeds,a=>this._set(c=>c.mode.fan_speed=a)):h}
          ${e?.water.length&&t.mode.operation_mode!=="vacuum"?this._select("Water",t.mode.water_usage,e.water,a=>this._set(c=>c.mode.water_usage=a)):h}
          <label class="field">
            <span>Passes</span>
            <select @change=${a=>this._set(c=>c.mode.iterations=Number(a.target.value))}>
              ${[1,2,3].map(a=>d`<option value=${a} ?selected=${a===t.mode.iterations}>${a}×</option>`)}
            </select>
          </label>
        </div>
      </section>

      <section>
        <h2>When</h2>
        <div class="two">
          <label class="field">
            <span>Earliest start</span>
            <input type="time" .value=${t.window.start} @change=${a=>this._set(c=>c.window.start=a.target.value||"00:00")} />
          </label>
          <label class="field">
            <span>Latest start</span>
            <input type="time" .value=${t.window.end} @change=${a=>this._set(c=>c.window.end=a.target.value||"23:59")} />
          </label>
        </div>
      </section>

      <section>
        <h2>People at home</h2>
        ${this._switchRow("Only clean when nobody is home",t.presence.only_when_away,a=>this._set(c=>c.presence.only_when_away=a))}
        ${t.presence.only_when_away?d`<div class="chips watch">
                <span class="hint">Watching</span>
                ${r.length?r.map(a=>{let c=this.hass.states[a];return d`<span class="chip static ${c?.state==="home"?"on":""}"
                        >${String(c?.attributes.friendly_name??a)} · ${c?.state==="home"?"home":"away"}</span
                      >`}):d`<span class="hint">nobody (add people in Home Assistant)</span>`}
                <button class="link" @click=${()=>this._open("settings")}>Change</button>
              </div>
              <div class="sub-title">If someone comes home while it cleans</div>
              <div class="radios">
                ${He.map(([a,c,p])=>{let m=t.presence.on_return===a;return d`<button class="radio ${m?"on":""}" aria-pressed=${m} @click=${()=>this._set(v=>v.presence.on_return=a)}>
                    <span class="ring"><span></span></span>
                    <span class="grow"><b>${c}</b><small>${p}</small></span>
                  </button>`})}
              </div>
              <label class="field">
                <span>If the house is never empty before the latest start</span>
                <select @change=${a=>this._set(c=>c.presence.if_never_empty=a.target.value)}>
                  ${[["tomorrow","Try again tomorrow"],["run_anyway","Clean anyway at the latest start"],["skip","Skip this run"]].map(([a,c])=>d`<option value=${a} ?selected=${a===t.presence.if_never_empty}>${c}</option>`)}
                </select>
              </label>`:h}
      </section>

      <section>
        <h2>Notifications</h2>
        ${Ne.map(([a,c,p])=>this._renderNotify(a,c,p,t.notify[a],o))}
        <p class="hint">{robot}, {plan}, {rooms}, {area} and {time} are filled in.</p>
      </section>

      ${this._draftErr?d`<div class="err">${this._draftErr}</div>`:h}
      <div class="actions">
        ${t.id?d`<button class="danger" @click=${()=>this._delete()}>${this._confirmDelete?"Tap again to delete":"Delete"}</button>`:h}
        <span class="grow"></span>
        <button class="outline" @click=${()=>this._close()}>Cancel</button>
        <button class="primary" ?disabled=${this._busy==="save"} @click=${()=>this._save()}>Save</button>
      </div>
    `}_renderNotify(t,e,i,n,o){let r=a=>this._set(c=>a(c.notify[t]));return d`<div class="notify">
      ${this._switchRow(e,n.enabled,a=>r(c=>c.enabled=a),t==="reminder"&&n.enabled?void 0:i)}
      ${n.enabled?d`${t==="reminder"?d`<label class="field inline">
                  <span>Send at</span>
                  <input type="time" .value=${n.time??"07:30"} @change=${a=>r(c=>c.time=a.target.value)} />
                </label>`:h}
            <input aria-label="Message" .value=${n.message} @input=${a=>r(c=>c.message=a.target.value)} />
            <div class="chips">
              <span class="hint">Send to</span>
              ${o.length?o.map(a=>{let c=n.to.includes(a);return d`<button class="chip ${c?"on":""}" aria-pressed=${c} @click=${()=>r(p=>p.to=c?p.to.filter(m=>m!==a):[...p.to,a])}>
                      ${Ie(a)}
                    </button>`}):d`<span class="hint">No notify services found. Install the Home Assistant app on your phone.</span>`}
            </div>`:h}
    </div>`}};X.properties={hass:{attribute:!1},_config:{state:!0},_data:{state:!0},_error:{state:!0},_day:{state:!0},_filter:{state:!0},_draft:{state:!0},_draftErr:{state:!0},_dialog:{state:!0},_confirmDelete:{state:!0},_busy:{state:!0}},X.styles=H`
    :host {
      --mvh-fill: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      --mvh-fill-2: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
      --mvh-outline: color-mix(in srgb, var(--primary-text-color) 22%, transparent);
      --mvh-on-primary: var(--text-primary-color, #fff);
      --mvh-soft: color-mix(in srgb, var(--primary-color) 16%, transparent);
      --mvh-warn: var(--warning-color, #ffa600);
    }
    ha-card {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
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
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    .grow {
      flex: 1;
      min-width: 0;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: var(--mvh-soft);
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
    }
    .square {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      border: 0;
      background: var(--mvh-fill);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      --mdc-icon-size: 20px;
    }
    .square:hover {
      background: var(--mvh-fill-2);
    }
    .auto {
      display: flex;
      align-items: center;
      gap: 12px;
      background: var(--mvh-fill);
      border: 1px solid transparent;
      border-radius: 12px;
      padding: 10px 14px;
      transition: background 0.2s, border-color 0.2s;
    }
    .auto.off {
      background: color-mix(in srgb, var(--mvh-warn) 12%, transparent);
      border-color: color-mix(in srgb, var(--mvh-warn) 60%, transparent);
    }
    .row-title {
      font-size: 15px;
      font-weight: 500;
    }
    .row-sub {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
    .resume {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: -6px;
      font-size: 13px;
    }
    .resume label {
      flex: 1;
    }
    input,
    select {
      font: inherit;
      font-size: 14px;
      min-height: 40px;
      box-sizing: border-box;
      border-radius: 8px;
      border: 1px solid var(--mvh-outline);
      background: var(--mvh-fill);
      color: var(--primary-text-color);
      padding: 0 10px;
      color-scheme: light dark;
    }
    select option {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .banner {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      border-radius: 12px;
      padding: 10px 14px;
      --mdc-icon-size: 22px;
    }
    .banner.warn {
      background: color-mix(in srgb, var(--mvh-warn) 14%, transparent);
    }
    .banner.warn ha-icon {
      color: var(--mvh-warn);
    }
    .banner.info {
      background: var(--mvh-soft);
    }
    .banner.info ha-icon {
      color: var(--primary-color);
    }
    .banner-title {
      font-size: 14px;
      font-weight: 500;
    }
    .banner-sub {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 3px;
      line-height: 1.45;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }
    .chip {
      min-height: 34px;
      padding: 0 12px;
      border-radius: 999px;
      border: 1px solid var(--mvh-outline);
      background: transparent;
      font-size: 12px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      box-sizing: border-box;
    }
    .chip.on {
      background: var(--mvh-soft);
      border-color: var(--primary-color);
    }
    .chip.static {
      cursor: default;
    }
    .order {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--primary-color);
      color: var(--mvh-on-primary);
      font-size: 11px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .cal {
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: opacity 0.2s;
    }
    .cal.dim {
      opacity: 0.5;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 4px;
    }
    .wd {
      font-size: 11px;
      color: var(--secondary-text-color);
      text-align: center;
    }
    .day {
      min-height: 52px;
      border-radius: 10px;
      border: 2px solid transparent;
      background: var(--mvh-fill);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 0;
    }
    .day.past {
      opacity: 0.7;
    }
    .day.today {
      border-color: var(--mvh-outline);
    }
    .day.today .num {
      font-weight: 700;
    }
    .day.sel {
      background: var(--mvh-soft);
      border-color: var(--primary-color);
    }
    .num {
      font-size: 14px;
      font-weight: 500;
    }
    .marks {
      display: flex;
      gap: 3px;
      height: 11px;
      align-items: center;
    }
    .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      box-sizing: border-box;
      border: 1.5px solid var(--primary-color);
      display: inline-block;
      flex-shrink: 0;
    }
    .dot.big {
      width: 10px;
      height: 10px;
    }
    .dot.pulse {
      animation: pulse 1.4s ease-in-out infinite;
    }
    @keyframes pulse {
      50% {
        transform: scale(1.5);
        opacity: 0.6;
      }
    }
    .mark-icon {
      --mdc-icon-size: 11px;
      width: 11px;
      height: 11px;
      display: inline-flex;
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .legend > span {
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .dayinfo {
      background: var(--mvh-fill);
      border-radius: 10px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .dayinfo-title {
      font-size: 13px;
      font-weight: 500;
    }
    .item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
    }
    .item.muted {
      color: var(--secondary-text-color);
    }
    .st {
      color: var(--secondary-text-color);
      text-align: right;
    }
    .st small {
      font-size: 11px;
    }
    .st.bad {
      color: var(--mvh-warn);
    }
    .st.ok {
      color: var(--success-color, #43a047);
    }
    .plans {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .plan {
      background: var(--mvh-fill);
      border-radius: 12px;
      padding: 8px 12px 10px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      transition: opacity 0.2s;
    }
    .plan.dim {
      opacity: 0.6;
    }
    .plan-top {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .plan-main {
      flex: 1;
      min-width: 0;
      border: 0;
      background: none;
      text-align: left;
      padding: 4px 0;
    }
    .plan-name {
      font-size: 14px;
      font-weight: 500;
    }
    .plan-rule {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
    .plan-bottom {
      display: flex;
      align-items: center;
      gap: 6px;
      border-top: 1px solid var(--divider-color, var(--mvh-fill-2));
      padding-top: 8px;
    }
    .next {
      font-size: 12px;
    }
    .small {
      min-height: 32px;
      padding: 0 10px;
      border-radius: 8px;
      border: 1px solid var(--mvh-outline);
      background: transparent;
      font-size: 12px;
      white-space: nowrap;
    }
    .small.on {
      border-color: var(--primary-color);
      background: var(--mvh-soft);
    }
    .empty {
      border: 1px dashed var(--mvh-outline);
      border-radius: 12px;
      background: transparent;
      min-height: 64px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--secondary-text-color);
    }

    /* dialog, the same as the vacuum card's */
    dialog {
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
    dialog[open] {
      animation: dialog-in 0.25s cubic-bezier(0.2, 0, 0, 1);
    }
    dialog.closing {
      animation: dialog-out 0.18s ease-in forwards;
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.45);
      animation: fade-in 0.25s ease-out;
    }
    dialog.closing::backdrop {
      animation: fade-out 0.18s ease-in forwards;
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
    @keyframes fade-in {
      from {
        opacity: 0;
      }
    }
    @keyframes fade-out {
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
      padding: 12px 20px 24px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    .dlg-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-left: -8px;
    }
    .dlg-title {
      font-size: 20px;
      font-weight: 500;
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
    section {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    h2 {
      margin: 0;
      font-size: 13px;
      font-weight: 500;
      color: var(--primary-color);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .hint {
      margin: 0;
      font-size: 12px;
      color: var(--secondary-text-color);
      line-height: 1.45;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .field > span {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .field.inline {
      flex-direction: row;
      align-items: center;
      gap: 10px;
    }
    .field.inline > span {
      font-size: 13px;
      color: inherit;
    }
    .seg {
      display: flex;
      gap: 3px;
      padding: 3px;
      border-radius: 10px;
      background: var(--mvh-fill);
      flex-wrap: wrap;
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
    .every {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      font-size: 14px;
    }
    .step {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      border: 1px solid var(--mvh-outline);
      background: var(--mvh-fill);
      font-size: 18px;
    }
    .count {
      min-width: 26px;
      text-align: center;
      font-size: 18px;
      font-weight: 500;
    }
    .weekdays {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 6px;
    }
    .weekdays button {
      min-height: 44px;
      border-radius: 10px;
      border: 0;
      background: var(--mvh-fill);
      font-size: 13px;
      font-weight: 500;
      color: var(--secondary-text-color);
      padding: 0;
    }
    .weekdays button.on {
      background: var(--primary-color);
      color: var(--mvh-on-primary);
    }
    .switch-row {
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 44px;
      font-size: 14px;
      cursor: pointer;
    }
    .switch-row small {
      display: block;
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
    .two,
    .three {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
      gap: 8px;
    }
    .watch .chip {
      min-height: 30px;
    }
    .link {
      border: 0;
      background: none;
      color: var(--primary-color);
      font-size: 13px;
      padding: 6px;
    }
    .sub-title {
      font-size: 13px;
      font-weight: 500;
    }
    .radios {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .radio {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      text-align: left;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--mvh-outline);
      background: transparent;
    }
    .radio.on {
      border-color: var(--primary-color);
      background: var(--mvh-soft);
    }
    .radio b {
      display: block;
      font-size: 13px;
      font-weight: 500;
    }
    .radio small {
      display: block;
      font-size: 12px;
      color: var(--secondary-text-color);
      line-height: 1.4;
      margin-top: 2px;
    }
    .ring {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid var(--secondary-text-color);
      box-sizing: border-box;
      flex-shrink: 0;
      margin-top: 1px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .ring span {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }
    .radio.on .ring {
      border-color: var(--primary-color);
    }
    .radio.on .ring span {
      background: var(--primary-color);
    }
    .notify {
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--mvh-fill);
      border-radius: 12px;
      padding: 4px 12px 12px;
    }
    .notify:not(:has(input)) {
      padding-bottom: 4px;
    }
    .err {
      color: var(--error-color, #db4437);
      font-size: 13px;
    }
    .actions {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .actions button {
      min-height: 44px;
      padding: 0 16px;
      border-radius: 10px;
      font-size: 14px;
    }
    .danger {
      border: 0;
      background: transparent;
      color: var(--error-color, #db4437);
      padding: 0 8px !important;
    }
    .outline {
      border: 1px solid var(--mvh-outline);
      background: transparent;
    }
    .primary {
      border: 0;
      background: var(--primary-color);
      color: var(--mvh-on-primary);
      font-weight: 700;
      padding: 0 22px !important;
    }
    @media (max-width: 600px) {
      dialog {
        width: 100vw;
        max-width: 100vw;
        height: 100%;
        max-height: 100%;
        margin: 0;
        border-radius: 0;
      }
      dialog[open] {
        animation: sheet-in 0.3s cubic-bezier(0.2, 0, 0, 1);
      }
      dialog.closing {
        animation: sheet-out 0.22s ease-in forwards;
      }
      .dialog-body {
        padding-top: max(12px, env(safe-area-inset-top));
        padding-bottom: max(24px, env(safe-area-inset-bottom));
        padding-left: max(20px, env(safe-area-inset-left));
        padding-right: max(20px, env(safe-area-inset-right));
      }
    }
    @media (prefers-reduced-motion: reduce) {
      dialog[open],
      dialog.closing,
      dialog::backdrop,
      .dot.pulse {
        animation: none;
      }
    }
  `;var Ue={title:"Title (optional)",robots:"Vacuums (none picked = all)",weeks:"Weeks in the calendar"},at=class extends S{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return d``;let t=[{name:"title",selector:{text:{}}},{name:"robots",selector:{select:{multiple:!0,mode:"list",options:this._robots.map(e=>({value:e.entry_id,label:e.name}))}}},{name:"weeks",selector:{number:{min:1,max:6,mode:"slider"}}}];return d`
      <ha-form
        .hass=${this.hass}
        .data=${{weeks:3,...this._config}}
        .schema=${t}
        .computeLabel=${e=>Ue[e.name]??e.name}
        @value-changed=${e=>{let i={...this._config,...e.detail.value};i.robots?.length||delete i.robots,i.title||delete i.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}}
      ></ha-form>
    `}};at.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}};var je="0.1.0";customElements.get("mqtt-vacuum-card")||customElements.define("mqtt-vacuum-card",Y);customElements.get("mqtt-vacuum-card-editor")||customElements.define("mqtt-vacuum-card-editor",F);customElements.get("mqtt-schedule-card")||customElements.define("mqtt-schedule-card",X);customElements.get("mqtt-schedule-card-editor")||customElements.define("mqtt-schedule-card-editor",at);var G=window;G.customCards=G.customCards||[];G.customCards.some(l=>l.type==="mqtt-vacuum-card")||G.customCards.push({type:"mqtt-vacuum-card",name:"MQTT Vacuum card",description:"Live map of a Valetudo robot: tap rooms to clean them.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});G.customCards.some(l=>l.type==="mqtt-schedule-card")||G.customCards.push({type:"mqtt-schedule-card",name:"MQTT Vacuum schedule",description:"Cleaning plans for your vacuums: calendar, presence rules and notifications.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});console.info(`%c MQTT-VACUUM-HUB %c ${je} `,"color:#fff;background:#03a9f4;font-weight:700","");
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
