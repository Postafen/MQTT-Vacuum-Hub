var W=globalThis,G=W.ShadowRoot&&(W.ShadyCSS===void 0||W.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,st=Symbol(),vt=new WeakMap,L=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==st)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(G&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=vt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&vt.set(t,e))}return e}toString(){return this.cssText}},yt=a=>new L(typeof a=="string"?a:a+"",void 0,st),I=(a,...e)=>{let t=a.length===1?a[0]:e.reduce((s,i,r)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[r+1],a[0]);return new L(t,a,st)},$t=(a,e)=>{if(G)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=W.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,a.appendChild(s)}},it=G?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return yt(t)})(a):a;var{is:Dt,defineProperty:Nt,getOwnPropertyDescriptor:Vt,getOwnPropertyNames:Bt,getOwnPropertySymbols:jt,getPrototypeOf:qt}=Object,X=globalThis,xt=X.trustedTypes,Wt=xt?xt.emptyScript:"",Gt=X.reactiveElementPolyfillSupport,D=(a,e)=>a,nt={toAttribute(a,e){switch(e){case Boolean:a=a?Wt:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},At=(a,e)=>!Dt(a,e),wt={attribute:!0,type:String,converter:nt,reflect:!1,useDefault:!1,hasChanged:At};Symbol.metadata??=Symbol("metadata"),X.litPropertyMetadata??=new WeakMap;var A=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=wt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&Nt(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:r}=Vt(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:i,set(o){let n=i?.call(this);r?.call(this,o),this.requestUpdate(e,n,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??wt}static _$Ei(){if(this.hasOwnProperty(D("elementProperties")))return;let e=qt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(D("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(D("properties"))){let t=this.properties,s=[...Bt(t),...jt(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(it(i))}else e!==void 0&&t.push(it(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return $t(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:nt).toAttribute(t,s.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let r=s.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:nt;this._$Em=i;let n=o.fromAttribute(t,r.type);this[i]=n??this._$Ej?.get(i)??n,this._$Em=null}}requestUpdate(e,t,s,i=!1,r){if(e!==void 0){let o=this.constructor;if(i===!1&&(r=this[e]),s??=o.getPropertyOptions(e),!((s.hasChanged??At)(r,t)||s.useDefault&&s.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),r!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,r]of s){let{wrapped:o}=r,n=this[i];o!==!0||this._$AL.has(i)||n===void 0||this.C(i,void 0,r,n)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};A.elementStyles=[],A.shadowRootOptions={mode:"open"},A[D("elementProperties")]=new Map,A[D("finalized")]=new Map,Gt?.({ReactiveElement:A}),(X.reactiveElementVersions??=[]).push("2.1.2");var pt=globalThis,St=a=>a,Y=pt.trustedTypes,Ct=Y?Y.createPolicy("lit-html",{createHTML:a=>a}):void 0,Tt="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,zt="?"+E,Xt=`<${zt}>`,P=document,V=()=>P.createComment(""),B=a=>a===null||typeof a!="object"&&typeof a!="function",dt=Array.isArray,Yt=a=>dt(a)||typeof a?.[Symbol.iterator]=="function",rt=`[ 	
\f\r]`,N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Et=/-->/g,Mt=/>/g,M=RegExp(`>|${rt}(?:([^\\s"'>=/]+)(${rt}*=${rt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),kt=/'/g,Pt=/"/g,Ot=/^(?:script|style|textarea|title)$/i,ut=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),p=ut(1),le=ut(2),ce=ut(3),R=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),Rt=new WeakMap,k=P.createTreeWalker(P,129);function Ut(a,e){if(!dt(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ct!==void 0?Ct.createHTML(e):e}var Zt=(a,e)=>{let t=a.length-1,s=[],i,r=e===2?"<svg>":e===3?"<math>":"",o=N;for(let n=0;n<t;n++){let h=a[n],g,l,u=-1,m=0;for(;m<h.length&&(o.lastIndex=m,l=o.exec(h),l!==null);)m=o.lastIndex,o===N?l[1]==="!--"?o=Et:l[1]!==void 0?o=Mt:l[2]!==void 0?(Ot.test(l[2])&&(i=RegExp("</"+l[2],"g")),o=M):l[3]!==void 0&&(o=M):o===M?l[0]===">"?(o=i??N,u=-1):l[1]===void 0?u=-2:(u=o.lastIndex-l[2].length,g=l[1],o=l[3]===void 0?M:l[3]==='"'?Pt:kt):o===Pt||o===kt?o=M:o===Et||o===Mt?o=N:(o=M,i=void 0);let y=o===M&&a[n+1].startsWith("/>")?" ":"";r+=o===N?h+Xt:u>=0?(s.push(g),h.slice(0,u)+Tt+h.slice(u)+E+y):h+E+(u===-2?n:y)}return[Ut(a,r+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},j=class a{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let r=0,o=0,n=e.length-1,h=this.parts,[g,l]=Zt(e,t);if(this.el=a.createElement(g,s),k.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=k.nextNode())!==null&&h.length<n;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(Tt)){let m=l[o++],y=i.getAttribute(u).split(E),C=/([.?@])?(.*)/.exec(m);h.push({type:1,index:r,name:C[2],strings:y,ctor:C[1]==="."?at:C[1]==="?"?lt:C[1]==="@"?ct:z}),i.removeAttribute(u)}else u.startsWith(E)&&(h.push({type:6,index:r}),i.removeAttribute(u));if(Ot.test(i.tagName)){let u=i.textContent.split(E),m=u.length-1;if(m>0){i.textContent=Y?Y.emptyScript:"";for(let y=0;y<m;y++)i.append(u[y],V()),k.nextNode(),h.push({type:2,index:++r});i.append(u[m],V())}}}else if(i.nodeType===8)if(i.data===zt)h.push({type:2,index:r});else{let u=-1;for(;(u=i.data.indexOf(E,u+1))!==-1;)h.push({type:7,index:r}),u+=E.length-1}r++}}static createElement(e,t){let s=P.createElement("template");return s.innerHTML=e,s}};function T(a,e,t=a,s){if(e===R)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,r=B(e)?void 0:e._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(a),i._$AT(a,t,s)),s!==void 0?(t._$Co??=[])[s]=i:t._$Cl=i),i!==void 0&&(e=T(a,i._$AS(a,e.values),i,s)),e}var ot=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??P).importNode(t,!0);k.currentNode=i;let r=k.nextNode(),o=0,n=0,h=s[0];for(;h!==void 0;){if(o===h.index){let g;h.type===2?g=new q(r,r.nextSibling,this,e):h.type===1?g=new h.ctor(r,h.name,h.strings,this,e):h.type===6&&(g=new ht(r,this,e)),this._$AV.push(g),h=s[++n]}o!==h?.index&&(r=k.nextNode(),o++)}return k.currentNode=P,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},q=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=T(this,e,t),B(e)?e===f||e==null||e===""?(this._$AH!==f&&this._$AR(),this._$AH=f):e!==this._$AH&&e!==R&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Yt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==f&&B(this._$AH)?this._$AA.nextSibling.data=e:this.T(P.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=j.createElement(Ut(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new ot(i,this),o=r.u(this.options);r.p(t),this.T(o),this._$AH=r}}_$AC(e){let t=Rt.get(e.strings);return t===void 0&&Rt.set(e.strings,t=new j(e)),t}k(e){dt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let r of e)i===t.length?t.push(s=new a(this.O(V()),this.O(V()),this,this.options)):s=t[i],s._$AI(r),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=St(e).nextSibling;St(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},z=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,r){this.type=1,this._$AH=f,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=f}_$AI(e,t=this,s,i){let r=this.strings,o=!1;if(r===void 0)e=T(this,e,t,0),o=!B(e)||e!==this._$AH&&e!==R,o&&(this._$AH=e);else{let n=e,h,g;for(e=r[0],h=0;h<r.length-1;h++)g=T(this,n[s+h],t,h),g===R&&(g=this._$AH[h]),o||=!B(g)||g!==this._$AH[h],g===f?e=f:e!==f&&(e+=(g??"")+r[h+1]),this._$AH[h]=g}o&&!i&&this.j(e)}j(e){e===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},at=class extends z{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===f?void 0:e}},lt=class extends z{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==f)}},ct=class extends z{constructor(e,t,s,i,r){super(e,t,s,i,r),this.type=5}_$AI(e,t=this){if((e=T(this,e,t,0)??f)===R)return;let s=this._$AH,i=e===f&&s!==f||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,r=e!==f&&(s===f||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ht=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){T(this,e)}};var Ft=pt.litHtmlPolyfillSupport;Ft?.(j,q),(pt.litHtmlVersions??=[]).push("3.3.3");var Ht=(a,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let r=t?.renderBefore??null;s._$litPart$=i=new q(e.insertBefore(V(),r),r,void 0,t??{})}return i._$AI(a),i};var mt=globalThis,w=class extends A{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ht(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return R}};w._$litElement$=!0,w.finalized=!0,mt.litElementHydrateSupport?.({LitElement:w});var Kt=mt.litElementPolyfillSupport;Kt?.({LitElement:w});(mt.litElementVersions??=[]).push("4.2.2");var Z=class{constructor(e){this.minX=0;this.minY=0;this.w=1;this.h=1;this.rows=new Map;this.segOrder=[];this.scale=1;this.offX=0;this.offY=0;this.map=e;let t=1/0,s=1/0,i=-1/0,r=-1/0;for(let o of e.layers){let n=o.pixels;for(let h=0;h<n.length;h+=3){let g=n[h],l=n[h+1],u=n[h+2];if(g<t&&(t=g),g+u-1>i&&(i=g+u-1),l<s&&(s=l),l>r&&(r=l),o.type==="segment"&&o.segmentId!=null){let m=this.rows.get(l);m||this.rows.set(l,m=[]),m.push({x0:g,x1:g+u-1,seg:String(o.segmentId)})}}o.type==="segment"&&o.segmentId!=null&&this.segOrder.push(String(o.segmentId))}isFinite(t)||(t=s=0,i=r=1),this.minX=t-4,this.minY=s-4,this.w=i-t+1+4*2,this.h=r-s+1+4*2}get aspect(){return this.h/this.w}get pixelSize(){return this.map.pixelSize||5}draw(e,t,s,i,r){let o=window.devicePixelRatio||1;e.width=Math.round(t*o),e.height=Math.round(s*o);let n=e.getContext("2d");if(!n)return;this.scale=Math.min(t/this.w,s/this.h);let h=(t-this.w*this.scale)/2,g=(s-this.h*this.scale)/2;this.offX=h,this.offY=g,n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,t,s),n.save(),n.translate(h,g),n.scale(this.scale,this.scale),n.translate(-this.minX,-this.minY);let l=1/this.scale,u=(c,d)=>{n.fillStyle=d,n.beginPath();for(let _=0;_<c.length;_+=3)n.rect(c[_],c[_+1],c[_+2]+l*.2,1+l*.2);n.fill()};for(let c of this.map.layers)c.type==="floor"&&u(c.pixels,i.floor);for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null)continue;let d=String(c.segmentId),_=r.selected.includes(d),b=this.segOrder.indexOf(d);u(c.pixels,_?i.selected:i.rooms[b%i.rooms.length])}for(let c of this.map.layers)c.type==="wall"&&u(c.pixels,i.wall);let m=this.pixelSize,y=c=>{let d=[];for(let _=0;_+1<c.length;_+=2)d.push([c[_]/m,c[_+1]/m]);return d},C=(c,d,_)=>{let b=y(c);b.length<3||(n.beginPath(),b.forEach(([v,$],x)=>x?n.lineTo(v,$):n.moveTo(v,$)),n.closePath(),n.fillStyle=_,n.fill(),n.lineWidth=1.5*l,n.strokeStyle=d,n.stroke())},J=(c,d,_,b=[])=>{let v=y(c);v.length<2||(n.beginPath(),v.forEach(([$,x],It)=>It?n.lineTo($,x):n.moveTo($,x)),n.setLineDash(b.map($=>$*l)),n.lineWidth=_*l,n.strokeStyle=d,n.lineJoin="round",n.stroke(),n.setLineDash([]))},tt=null,et=null;for(let c of this.map.entities)switch(c.type){case"path":J(c.points,i.path,1);break;case"predicted_path":J(c.points,i.path,1,[4,4]);break;case"no_go_area":C(c.points,i.noGo,S(i.noGo,.18));break;case"no_mop_area":C(c.points,i.noMop,S(i.noMop,.18));break;case"active_zone":C(c.points,i.primary,S(i.primary,.15));break;case"virtual_wall":J(c.points,i.noGo,2.5);break;case"obstacle":{let[d,_]=y(c.points)[0]??[];d!=null&&(n.beginPath(),n.arc(d,_,3.5*l,0,Math.PI*2),n.fillStyle=i.warn,n.fill());break}case"charger_location":et=y(c.points)[0]??null;break;case"robot_position":{let d=y(c.points)[0];d&&(tt={x:d[0],y:d[1],angle:c.angle??0});break}}for(let c of[...r.zones,...r.draftZone?[r.draftZone]:[]]){let[d,_,b,v]=c.map($=>$/m);n.fillStyle=S(i.primary,.18),n.fillRect(Math.min(d,b),Math.min(_,v),Math.abs(b-d),Math.abs(v-_)),n.setLineDash([5*l,4*l]),n.lineWidth=2*l,n.strokeStyle=i.primary,n.strokeRect(Math.min(d,b),Math.min(_,v),Math.abs(b-d),Math.abs(v-_)),n.setLineDash([])}if(et){let[c,d]=et;n.beginPath(),n.roundRect(c-6*l,d-6*l,12*l,12*l,3*l),n.fillStyle=i.labelBg,n.fill(),n.lineWidth=1.5*l,n.strokeStyle=i.text,n.stroke(),n.beginPath(),n.moveTo(c+1*l,d-4*l),n.lineTo(c-2.5*l,d+.5*l),n.lineTo(c+.5*l,d+.5*l),n.lineTo(c-1*l,d+4*l),n.strokeStyle=i.primary,n.stroke()}if(tt){let{x:c,y:d,angle:_}=tt;n.save(),n.translate(c,d),n.rotate((_-90)*Math.PI/180),n.beginPath(),n.arc(0,0,8*l,0,Math.PI*2),n.fillStyle=i.robot,n.fill(),n.lineWidth=3*l,n.strokeStyle=i.primary,n.stroke(),n.beginPath(),n.moveTo(3*l,0),n.lineTo(7*l,0),n.lineWidth=2*l,n.stroke(),n.restore()}if(r.target){let[c,d]=[r.target[0]/m,r.target[1]/m];n.beginPath(),n.moveTo(c,d),n.arc(c,d-14*l,7*l,Math.PI*.8,Math.PI*2.2),n.closePath(),n.fillStyle=i.primary,n.fill(),n.beginPath(),n.arc(c,d-14*l,2.8*l,0,Math.PI*2),n.fillStyle=i.robot,n.fill()}n.restore(),n.textAlign="center",n.textBaseline="middle";for(let c of this.map.layers){if(c.type!=="segment"||c.segmentId==null||c.mid[0]==null)continue;let d=String(c.segmentId),_=r.labels[d]??c.name??"",[b,v]=this.toScreen(c.mid[0]+.5,c.mid[1]+.5),$=r.selected.indexOf(d);if(_){n.font="500 12px Roboto, system-ui, sans-serif";let x=n.measureText(_).width;n.fillStyle=i.labelBg,n.beginPath(),n.roundRect(b-x/2-6,v-10,x+12,20,10),n.fill(),n.fillStyle=i.text,n.fillText(_,b,v+.5)}if($>=0){let x=b+(_?n.measureText(_).width/2+12:0);n.beginPath(),n.arc(x,v-10,10,0,Math.PI*2),n.fillStyle=i.primary,n.fill(),n.fillStyle=i.robot,n.font="700 11px Roboto, sans-serif",n.fillText(String($+1),x,v-9.5)}}}toScreen(e,t){return[this.offX+(e-this.minX)*this.scale,this.offY+(t-this.minY)*this.scale]}toPixel(e,t){return[(e-this.offX)/this.scale+this.minX,(t-this.offY)/this.scale+this.minY]}toCm(e,t){let[s,i]=this.toPixel(e,t);return[Math.round(s*this.pixelSize),Math.round(i*this.pixelSize)]}segmentAt(e,t){let[s,i]=this.toPixel(e,t),r=Math.floor(i),o=Math.floor(s);for(let n of[0,-1,1,-2,2]){let h=this.rows.get(r+n);if(h)for(let g of[0,-1,1,-2,2]){let l=h.find(u=>o+g>=u.x0&&o+g<=u.x1);if(l)return l.seg}}return null}};function S(a,e){let t=a.trim();if(t.startsWith("#")){let i=t.slice(1);i.length===3&&(i=i.split("").map(o=>o+o).join(""));let r=parseInt(i.slice(0,6),16);return`rgba(${r>>16&255}, ${r>>8&255}, ${r&255}, ${e})`}let s=t.match(/rgba?\(([^)]+)\)/);if(s){let[i,r,o]=s[1].split(",").map(n=>n.trim());return`rgba(${i}, ${r}, ${o}, ${e})`}return t}var Qt={off:"Off",min:"Min",low:"Low",medium:"Medium",high:"High",max:"Max",turbo:"Turbo",vacuum:"Vacuum",mop:"Mop",vacuum_and_mop:"Both",vacuum_then_mop:"Vacuum, then mop",lift:"Lift mop",avoid:"Avoid"};function O(a){return a?Qt[a]??a.charAt(0).toUpperCase()+a.slice(1).replace(/_/g," "):"\u2013"}var Jt={docked:"Docked",idle:"Idle",cleaning:"Cleaning",returning:"Returning to dock",paused:"Paused",error:"Error",manual_control:"Manual control",moving:"Moving"};function F(a){return a?Jt[a]??a:"Unknown"}var Lt={emptying:"Emptying dustbin",cleaning:"Washing mops",drying:"Drying mops",pause:"Paused",error:"Dock error"};function K(a){return a&&Lt[a]?Lt[a]:null}function ft(a){if(a==null)return"\u2013";if(a<60)return`${a} min`;let e=Math.floor(a/60);return e<100?`${e} h ${a%60} min`:`${e} h`}var gt="OperationModeControlCapability",_t="FanSpeedControlCapability",bt="WaterUsageControlCapability",te=["vacuum","mop","vacuum_and_mop"],ee=["cleaning","moving","returning"],U=class extends w{constructor(){super(...arguments);this._mode="rooms";this._selected=[];this._zones=[];this._draft=null;this._target=null;this._iterations=1;this._thenMop=!1;this._optionsOpen=!1;this._panel="main";this._pointer=null;this._onDown=t=>{if(!this._view)return;let[s,i]=this._pos(t);if(this._pointer={id:t.pointerId,x:s,y:i,moved:!1},this._mode==="zone"){t.currentTarget.setPointerCapture(t.pointerId);let[r,o]=this._view.toCm(s,i);this._draft=[r,o,r,o]}};this._onMove=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[s,i]=this._pos(t);if(Math.hypot(s-this._pointer.x,i-this._pointer.y)>6&&(this._pointer.moved=!0),this._mode==="zone"&&this._draft){let[r,o]=this._view.toCm(s,i);this._draft=[this._draft[0],this._draft[1],r,o]}};this._onUp=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[s,i]=this._pos(t),r=this._pointer.moved;if(this._pointer=null,this._mode==="zone"){let n=this._draft;this._draft=null,n&&r&&Math.abs(n[2]-n[0])>20&&Math.abs(n[3]-n[1])>20&&this._zones.length<5&&(this._zones=[...this._zones,n]);return}if(r)return;if(this._mode==="goto"){this._target=this._view.toCm(s,i);return}let o=this._view.segmentAt(s,i);o&&(this._selected=this._selected.includes(o)?this._selected.filter(n=>n!==o):[...this._selected,o])}}static getConfigElement(){return document.createElement("mqtt-vacuum-card-editor")}static getStubConfig(){return{type:"custom:mqtt-vacuum-card"}}setConfig(t){this._config={...t},this._subscribedTo&&t.robot&&t.robot!==this._subscribedTo&&this._unsubscribe()}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe(),this._resize?.disconnect(),this._resize=void 0}updated(t){t.has("hass")&&this._subscribe(),t.has("_map")&&(this._view=this._map?new Z(this._map):void 0),this._drawMap();let s=this.renderRoot.querySelector(".map-wrap");s&&!this._resize&&(this._resize=new ResizeObserver(()=>this._drawMap()),this._resize.observe(s))}async _subscribe(){if(!this.hass||!this._config||this._unsub||!this.isConnected)return;let t=this._config.robot;if(!t){try{t=(await this.hass.callWS({type:"mqtt_vacuum_hub/robots"}))[0]?.entry_id}catch{this._error="The MQTT Vacuum Hub integration isn't set up yet.";return}if(!t){this._error="No robots set up yet. Add one under Settings \u203A Devices & services.";return}}this._unsub||(this._subscribedTo=t,this._unsub=this.hass.connection.subscribeMessage(s=>this._onEvent(s),{type:"mqtt_vacuum_hub/subscribe",entry_id:t}),this._unsub.catch(s=>{this._error=s?.message??"Robot not found",this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._subscribedTo=void 0}_onEvent(t){if(t.removed){this._error="This robot was removed.";return}if(this._error=void 0,t.info&&(this._info=t.info),t.map!==void 0&&(this._map=t.map),t.state){let s=!this._state;if(this._state=t.state,s){let i=t.state.presets,r=i[gt]?.value??void 0;this._thenMop=r==="vacuum_then_mop",this._op=r==="vacuum_then_mop"?"vacuum_and_mop":r,this._fan=i[_t]?.value??void 0,this._water=i[bt]?.value??void 0}}}async _send(t,s={}){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/command",entry_id:this._info.entry_id,command:t,params:s})}catch(i){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${i?.message??i}`},bubbles:!0,composed:!0}))}}_has(t){return this._state?.capabilities.includes(t)??!1}_roomName(t){return this._info?.area_names[t]??this._state?.segments[t]??`Room ${t}`}get _running(){return ee.includes(this._state?.status??"")}_cleanParams(){let t={iterations:this._iterations};return this._op&&(t.operation_mode=this._op==="vacuum_and_mop"&&this._thenMop?"vacuum_then_mop":this._op),this._fan&&(t.fan_speed=this._fan),this._water&&this._op!=="vacuum"&&(t.water_usage=this._water),t}async _start(){let t=this._state?.status;if(this._running&&t!=="returning")return this._send("operation",{operation:"PAUSE"});if(t==="paused")return this._send("operation",{operation:"START"});if(this._mode==="goto"){if(!this._target)return;await this._send("go_to",{x:this._target[0],y:this._target[1]}),this._target=null;return}if(this._mode==="zone"){if(!this._zones.length)return;await this._send("clean_zones",{zones:this._zones,...this._cleanParams()}),this._zones=[];return}if(this._selected.length){await this._send("clean_segments",{segment_ids:this._selected,custom_order:!0,...this._cleanParams()}),this._selected=[];return}let s=this._cleanParams();s.operation_mode&&await this._send("set_preset",{capability:gt,value:s.operation_mode}),s.fan_speed&&await this._send("set_preset",{capability:_t,value:s.fan_speed}),s.water_usage&&await this._send("set_preset",{capability:bt,value:s.water_usage}),await this._send("operation",{operation:"START"})}_colors(){let t=getComputedStyle(this),s=(o,n)=>t.getPropertyValue(o).trim()||n,i=s("--primary-text-color","#212121"),r=s("--primary-color","#03a9f4");return{floor:S(i,.07),wall:S(i,.55),rooms:["rgba(100, 140, 230, 0.38)","rgba(110, 190, 120, 0.38)","rgba(230, 120, 165, 0.38)","rgba(230, 180, 70, 0.38)"],selected:S(r,.55),text:i,labelBg:s("--card-background-color","#fff"),primary:r,path:S(i,.6),noGo:s("--error-color","#db4437"),noMop:s("--info-color","#039be5"),warn:s("--warning-color","#ffa600"),robot:s("--card-background-color","#fff")}}_drawMap(){let t=this.renderRoot.querySelector("canvas.map"),s=this.renderRoot.querySelector(".map-wrap");if(!t||!s||!this._view)return;let i=s.clientWidth,r=s.clientHeight;if(!i||!r)return;let o={};for(let n of Object.keys(this._state?.segments??{}))o[n]=this._roomName(n);this._view.draw(t,i,r,this._colors(),{selected:this._mode==="rooms"?this._selected:[],labels:o,zones:this._mode==="zone"?this._zones:[],draftZone:this._draft,target:this._mode==="goto"?this._target:null})}_pos(t){let s=t.currentTarget.getBoundingClientRect();return[t.clientX-s.left,t.clientY-s.top]}render(){return this._error?p`<ha-card><div class="msg">${this._error}</div></ha-card>`:!this._state||!this._info?p`<ha-card><div class="msg">Connecting to robot…</div></ha-card>`:p`<ha-card>${this._panel==="more"?this._renderMore():this._renderMain()}</ha-card>`}_renderHeader(){let t=this._state,s=this._running,i=K(t.dock_status),r=F(t.status);t.status==="error"&&t.error?r=t.error:s&&t.current.area!=null?r+=` \xB7 ${(t.current.area/1e4).toFixed(1)} m\xB2 \xB7 ${ft(Math.round((t.current.time??0)/60))}`:i&&(r+=` \xB7 ${i.toLowerCase()}`);let o=t.status==="error"?"err":s?"run":t.status==="docked"?"ok":"";return p`
      <div class="header">
        <div class="icon"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div>
        <div class="title">
          <div class="name">${this._config?.title??this._info.name}</div>
          <div class="sub">${t.online?r:"Offline"}</div>
        </div>
        <div class="right">
          ${t.battery!=null?p`<div class="battery"><ha-icon icon=${se(t.battery,t.battery_status)}></ha-icon>${t.battery}%</div>`:f}
          <div class="pill ${o}">${F(t.status)}</div>
        </div>
      </div>
    `}_renderMain(){let t=this._state,s=[["rooms","Rooms","MapSegmentationCapability"]];this._has("ZoneCleaningCapability")&&s.push(["zone","Zone","ZoneCleaningCapability"]),this._has("GoToLocationCapability")&&s.push(["goto","Go to","GoToLocationCapability"]);let i=this._view?Math.min(1.25,Math.max(.5,this._view.aspect)):.7;return p`
      ${this._renderHeader()}
      ${s.length>1?p`<div class="seg">
            ${s.map(([r,o])=>p`<button class=${this._mode===r?"on":""} @click=${()=>this._setMode(r)}>${o}</button>`)}
          </div>`:f}
      <div class="map-wrap" style="aspect-ratio: 1 / ${i}">
        ${this._map?p`<canvas
              class="map ${this._mode}"
              role="img"
              aria-label="Map of ${this._info.name}. Tap rooms to select them."
              @pointerdown=${this._onDown}
              @pointermove=${this._onMove}
              @pointerup=${this._onUp}
              @pointercancel=${()=>(this._pointer=null,this._draft=null)}
            ></canvas>`:p`<div class="msg">Waiting for the map…</div>`}
        ${this._mode==="zone"&&this._zones.length?p`<button class="map-btn" @click=${()=>this._zones=[]}>Clear zones</button>`:f}
      </div>
      ${this._renderStartBar()} ${this._renderControls()}
      <div class="links">
        <button class="link" @click=${()=>this._panel="more"}>
          <span>Dock, consumables & settings</span>
          <span class="hint">${this._moreHint()}</span>
          <ha-icon icon="mdi:chevron-right"></ha-icon>
        </button>
      </div>
    `}_setMode(t){this._mode=t,this._draft=null}_summary(){return this._mode==="zone"?this._zones.length?[`${this._zones.length} zone${this._zones.length>1?"s":""}`,"drag to add more, up to 5"]:["Draw a zone","drag on the map"]:this._mode==="goto"?this._target?["Go to point","tap to move the pin"]:["Go to point","tap the map to place a pin"]:this._selected.length?[`${this._selected.length} room${this._selected.length>1?"s":""}`,this._selected.map(t=>this._roomName(t)).join(" \u2192 ")]:["Whole home","or tap rooms on the map"]}_renderStartBar(){let t=this._state,s=t.presets[gt],i=s?te.filter(m=>s.options.includes(m)):[],[r,o]=this._summary(),n="Start";this._running&&t.status!=="returning"?n="Pause":t.status==="paused"?n="Resume":this._mode==="goto"&&(n="Go");let h=n!=="Start"&&n!=="Go"?!0:this._mode==="zone"?this._zones.length>0:this._mode==="goto"?!!this._target:!0,g=t.presets[_t],l=t.presets[bt],u=[g&&this._fan?`${O(this._fan)} suction`:null,l&&this._water&&this._op!=="vacuum"?`${O(this._water)} water`:null,`${this._iterations}\xD7`].filter(Boolean).join(" \xB7 ");return p`
      <div class="startbar">
        <div class="summary"><b>${r}</b><span>${o}</span>
          ${this._selected.length&&this._mode==="rooms"?p`<button class="text-btn" @click=${()=>this._selected=[]}>Clear</button>`:f}
        </div>
        <div class="row">
          ${i.length>1?p`<div class="seg inner">
                ${i.map(m=>p`<button class=${this._op===m?"on":""} @click=${()=>this._op=m}>${O(m)}</button>`)}
              </div>`:p`<div class="spacer"></div>`}
          <button class="start" ?disabled=${!h} @click=${this._start}>${n}</button>
        </div>
        <button class="options-toggle" aria-expanded=${this._optionsOpen?"true":"false"} @click=${()=>this._optionsOpen=!this._optionsOpen}>
          <span>${u}</span><b>${this._optionsOpen?"Hide":"Options"}</b>
        </button>
        ${this._optionsOpen?p`<div class="options">
              ${g?this._optRow("Suction",g.options,this._fan,m=>this._fan=m):f}
              ${l&&this._op!=="vacuum"?this._optRow("Water",l.options,this._water,m=>this._water=m):f}
              ${this._optRow("Passes",["1","2","3"],String(this._iterations),m=>this._iterations=Number(m),m=>`${m}\xD7`)}
              ${s?.options.includes("vacuum_then_mop")&&this._op==="vacuum_and_mop"?this._optRow("Order",["together","then"],this._thenMop?"then":"together",m=>this._thenMop=m==="then",m=>m==="then"?"Vacuum first, then mop":"Together"):f}
            </div>`:f}
      </div>
    `}_optRow(t,s,i,r,o=O){return p`<div class="opt">
      <span>${t}</span>
      <div class="seg inner small">
        ${s.map(n=>p`<button class=${i===n?"on":""} @click=${()=>r(n)}>${o(n)}</button>`)}
      </div>
    </div>`}_renderControls(){let t=(s,i,r,o=!0)=>o?p`<button class="ctl" @click=${r}><ha-icon icon=${s}></ha-icon><span>${i}</span></button>`:f;return p`<div class="controls">
      ${t("mdi:stop","Stop",()=>this._send("operation",{operation:"STOP"}))}
      ${t("mdi:home-import-outline","Dock",()=>this._send("operation",{operation:"HOME"}))}
      ${t("mdi:map-marker-question-outline","Locate",()=>this._send("locate"),this._has("LocateCapability"))}
      ${t("mdi:delete-empty-outline","Empty bin",()=>this._send("empty_dock"),this._has("AutoEmptyDockManualTriggerCapability"))}
    </div>`}_moreHint(){let t=this._state,s=Object.values(t.consumables).filter(i=>i.unit==="%"&&i.value!=null&&i.value<15).sort((i,r)=>(i.value??0)-(r.value??0))[0];return s?p`<span class="warn">${s.name} ${s.value}%</span>`:K(t.dock_status)??""}_renderMore(){let t=this._state,s=[["CarpetModeControlCapability","Carpet boost"],["ObstacleAvoidanceControlCapability","Obstacle avoidance"],["PetObstacleAvoidanceControlCapability","Pet waste detection"],["KeyLockCapability","Child lock"]],i=Object.entries(t.consumables);return p`
      <div class="header">
        <button class="back" aria-label="Back to map" @click=${()=>this._panel="main"}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <div class="title"><div class="name">${this._info.name}</div><div class="sub">${F(t.status)}</div></div>
      </div>

      ${this._has("AutoEmptyDockManualTriggerCapability")||t.dock_status?p`<h3>Dock</h3>
            <div class="rowline"><span>Status</span><span class="muted">${K(t.dock_status)??"Idle"}</span></div>
            ${this._has("AutoEmptyDockManualTriggerCapability")?p`<div class="rowline"><span>Empty the dustbin now</span><button class="small-btn" @click=${()=>this._send("empty_dock")}>Empty</button></div>`:f}`:f}

      ${i.length?p`<h3>Consumables</h3>
            ${i.map(([r,o])=>{let n=o.unit==="%"?o.value??0:null,h=n!=null?n<15:(o.value??0)<600;return p`<div class="cons">
                <div class="cons-main">
                  <div class="cons-top"><span>${o.name}</span><span class=${h?"warn":"muted"}>${o.unit==="%"?`${o.value??"\u2013"}%`:ft(o.value)}</span></div>
                  ${n!=null?p`<div class="bar"><div class=${h?"low":""} style="width:${Math.max(0,Math.min(100,n))}%"></div></div>`:f}
                </div>
                <button class="small-btn" @click=${()=>this._confirmReset(r,o.name)}>Reset</button>
              </div>`})}`:f}

      <h3>Robot settings</h3>
      ${t.carpet_sensor_mode?this._settingSeg("On carpets",t.carpet_sensor_mode.options,t.carpet_sensor_mode.value,r=>this._send("set_carpet_sensor_mode",{value:r})):f}
      ${s.filter(([r])=>r in t.toggles).map(([r,o])=>p`<div class="rowline">
            <span>${o}</span>
            <ha-switch .checked=${t.toggles[r]} @change=${n=>this._send("set_toggle",{capability:r,value:n.target.checked})}></ha-switch>
          </div>`)}
      ${t.volume!=null?p`<div class="rowline">
            <span>Volume</span>
            <input type="range" min="0" max="100" .value=${String(t.volume)} aria-label="Volume"
              @change=${r=>this._send("set_volume",{value:Number(r.target.value)})} />
          </div>`:f}
      ${t.total.count!=null?p`<h3>Totals</h3>
            <div class="stats">
              <div><span>Area</span><b>${t.total.area!=null?Math.round(t.total.area/1e4):"\u2013"} m²</b></div>
              <div><span>Cleanups</span><b>${t.total.count}</b></div>
              <div><span>Run time</span><b>${t.total.time!=null?Math.round(t.total.time/3600):"\u2013"} h</b></div>
            </div>`:f}
      ${this._info.has_rest?f:p`<p class="note">Mop washing and drying, wash temperature and more need the robot's address. Add it in the integration's settings.</p>`}
    `}_settingSeg(t,s,i,r){return p`<div class="rowline">
      <span>${t}</span>
      <div class="seg inner small">
        ${s.map(o=>p`<button class=${i===o?"on":""} @click=${()=>r(o)}>${O(o)}</button>`)}
      </div>
    </div>`}_confirmReset(t,s){confirm(`Reset ${s}? Do this after replacing or cleaning it.`)&&this._send("reset_consumable",{consumable:t})}};U.properties={hass:{attribute:!1},_config:{state:!0},_info:{state:!0},_state:{state:!0},_map:{state:!0},_error:{state:!0},_mode:{state:!0},_selected:{state:!0},_zones:{state:!0},_draft:{state:!0},_target:{state:!0},_op:{state:!0},_fan:{state:!0},_water:{state:!0},_iterations:{state:!0},_thenMop:{state:!0},_optionsOpen:{state:!0},_panel:{state:!0}},U.styles=I`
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
  `;function se(a,e){let t=Math.max(10,Math.min(100,Math.round(a/10)*10));return e==="charging"?t===100?"mdi:battery-charging-100":`mdi:battery-charging-${t}`:t===100?"mdi:battery":`mdi:battery-${t}`}var H=class extends w{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return p``;let t=[{name:"robot",selector:{select:{mode:"dropdown",options:this._robots.map(s=>({value:s.entry_id,label:s.name}))}}},{name:"title",selector:{text:{}}}];return p`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${t}
        .computeLabel=${s=>s.name==="robot"?"Robot":"Title (optional)"}
        @value-changed=${this._changed}
      ></ha-form>
      ${this._robots.length===0?p`<p>No robots found. Set one up under Settings › Devices & services › Add integration › MQTT Vacuum Hub.</p>`:""}
    `}_changed(t){let s={...t.detail.value};s.title||delete s.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:s},bubbles:!0,composed:!0}))}};H.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}},H.styles=I`
    p {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `;var ie="0.1.0";customElements.get("mqtt-vacuum-card")||customElements.define("mqtt-vacuum-card",U);customElements.get("mqtt-vacuum-card-editor")||customElements.define("mqtt-vacuum-card-editor",H);var Q=window;Q.customCards=Q.customCards||[];Q.customCards.some(a=>a.type==="mqtt-vacuum-card")||Q.customCards.push({type:"mqtt-vacuum-card",name:"MQTT Vacuum card",description:"Live map of a Valetudo robot: tap rooms to clean them.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});console.info(`%c MQTT-VACUUM-HUB %c ${ie} `,"color:#fff;background:#03a9f4;font-weight:700","");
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
