function Te(c,s,t){let e=0,i=c,n=s;for(let[r,o]of t)e+=Math.hypot(r-i,o-n),i=r,n=o;return e}function Kt(c,s,t){if(!t.length)return!0;let[e,i]=t[t.length-1],n=Math.hypot(e-c,i-s);return Te(c,s,t)<=n*2+150}function Dt(c){return c.slice(Math.max(0,c.length-8))}function ft(c,s){let t=c.length/2,e=s.length/2,i=Math.max(0,t-4e3);for(let n=e-1;n>=0;n--){let r=s[2*n],o=s[2*n+1];for(let a=t-1;a>=i;a--)if(Math.abs(c[2*a]-r)<=1&&Math.abs(c[2*a+1]-o)<=1)return Math.min(t-1,a+(e-1-n))}return-1}var gt=globalThis,bt=gt.ShadowRoot&&(gt.ShadyCSS===void 0||gt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ot=Symbol(),Xt=new WeakMap,et=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==Ot)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(bt&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=Xt.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&Xt.set(t,s))}return s}toString(){return this.cssText}},Jt=c=>new et(typeof c=="string"?c:c+"",void 0,Ot),j=(c,...s)=>{let t=c.length===1?c[0]:s.reduce((e,i,n)=>e+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+c[n+1],c[0]);return new et(t,c,Ot)},Gt=(c,s)=>{if(bt)c.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=gt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,c.appendChild(e)}},Lt=bt?c=>c:c=>c instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return Jt(t)})(c):c;var{is:Ee,defineProperty:Ce,getOwnPropertyDescriptor:ze,getOwnPropertyNames:Pe,getOwnPropertySymbols:Ae,getPrototypeOf:Re}=Object,_t=globalThis,Zt=_t.trustedTypes,De=Zt?Zt.emptyScript:"",Oe=_t.reactiveElementPolyfillSupport,it=(c,s)=>c,Ht={toAttribute(c,s){switch(s){case Boolean:c=c?De:null;break;case Object:case Array:c=c==null?c:JSON.stringify(c)}return c},fromAttribute(c,s){let t=c;switch(s){case Boolean:t=c!==null;break;case Number:t=c===null?null:Number(c);break;case Object:case Array:try{t=JSON.parse(c)}catch{t=null}}return t}},te=(c,s)=>!Ee(c,s),Qt={attribute:!0,type:String,converter:Ht,reflect:!1,useDefault:!1,hasChanged:te};Symbol.metadata??=Symbol("metadata"),_t.litPropertyMetadata??=new WeakMap;var I=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=Qt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&Ce(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:n}=ze(this.prototype,s)??{get(){return this[t]},set(r){this[t]=r}};return{get:i,set(r){let o=i?.call(this);n?.call(this,r),this.requestUpdate(s,o,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Qt}static _$Ei(){if(this.hasOwnProperty(it("elementProperties")))return;let s=Re(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(it("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(it("properties"))){let t=this.properties,e=[...Pe(t),...Ae(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(Lt(i))}else s!==void 0&&t.push(Lt(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Gt(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let n=(e.converter?.toAttribute!==void 0?e.converter:Ht).toAttribute(t,e.type);this._$Em=s,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let n=e.getPropertyOptions(i),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Ht;this._$Em=i;let o=r.fromAttribute(t,n.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(s,t,e,i=!1,n){if(s!==void 0){let r=this.constructor;if(i===!1&&(n=this[s]),e??=r.getPropertyOptions(s),!((e.hasChanged??te)(n,t)||e.useDefault&&e.reflect&&n===this._$Ej?.get(s)&&!this.hasAttribute(r._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:n},r){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,r??t??this[s]),n!==!0||r!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,n]of e){let{wrapped:r}=n,o=this[i];r!==!0||this._$AL.has(i)||o===void 0||this.C(i,void 0,n,o)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};I.elementStyles=[],I.shadowRootOptions={mode:"open"},I[it("elementProperties")]=new Map,I[it("finalized")]=new Map,Oe?.({ReactiveElement:I}),(_t.reactiveElementVersions??=[]).push("2.1.2");var It=globalThis,ee=c=>c,vt=It.trustedTypes,ie=vt?vt.createPolicy("lit-html",{createHTML:c=>c}):void 0,Ut="$lit$",U=`lit$${Math.random().toFixed(9).slice(2)}$`,jt="?"+U,Le=`<${jt}>`,B=document,nt=()=>B.createComment(""),rt=c=>c===null||typeof c!="object"&&typeof c!="function",Vt=Array.isArray,le=c=>Vt(c)||typeof c?.[Symbol.iterator]=="function",Nt=`[ 	
\f\r]`,st=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,se=/-->/g,ne=/>/g,V=RegExp(`>|${Nt}(?:([^\\s"'>=/]+)(${Nt}*=${Nt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),re=/'/g,oe=/"/g,ce=/^(?:script|style|textarea|title)$/i,qt=c=>(s,...t)=>({_$litType$:c,strings:s,values:t}),d=qt(1),li=qt(2),ci=qt(3),W=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),ae=new WeakMap,q=B.createTreeWalker(B,129);function de(c,s){if(!Vt(c)||!c.hasOwnProperty("raw"))throw Error("invalid template strings array");return ie!==void 0?ie.createHTML(s):s}var pe=(c,s)=>{let t=c.length-1,e=[],i,n=s===2?"<svg>":s===3?"<math>":"",r=st;for(let o=0;o<t;o++){let a=c[o],p,u,h=-1,_=0;for(;_<a.length&&(r.lastIndex=_,u=r.exec(a),u!==null);)_=r.lastIndex,r===st?u[1]==="!--"?r=se:u[1]!==void 0?r=ne:u[2]!==void 0?(ce.test(u[2])&&(i=RegExp("</"+u[2],"g")),r=V):u[3]!==void 0&&(r=V):r===V?u[0]===">"?(r=i??st,h=-1):u[1]===void 0?h=-2:(h=r.lastIndex-u[2].length,p=u[1],r=u[3]===void 0?V:u[3]==='"'?oe:re):r===oe||r===re?r=V:r===se||r===ne?r=st:(r=V,i=void 0);let w=r===V&&c[o+1].startsWith("/>")?" ":"";n+=r===st?a+Le:h>=0?(e.push(p),a.slice(0,h)+Ut+a.slice(h)+U+w):a+U+(h===-2?o:w)}return[de(c,n+(c[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},ot=class c{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let n=0,r=0,o=s.length-1,a=this.parts,[p,u]=pe(s,t);if(this.el=c.createElement(p,e),q.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=q.nextNode())!==null&&a.length<o;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Ut)){let _=u[r++],w=i.getAttribute(h).split(U),x=/([.?@])?(.*)/.exec(_);a.push({type:1,index:n,name:x[2],strings:w,ctor:x[1]==="."?xt:x[1]==="?"?wt:x[1]==="@"?$t:Y}),i.removeAttribute(h)}else h.startsWith(U)&&(a.push({type:6,index:n}),i.removeAttribute(h));if(ce.test(i.tagName)){let h=i.textContent.split(U),_=h.length-1;if(_>0){i.textContent=vt?vt.emptyScript:"";for(let w=0;w<_;w++)i.append(h[w],nt()),q.nextNode(),a.push({type:2,index:++n});i.append(h[_],nt())}}}else if(i.nodeType===8)if(i.data===jt)a.push({type:2,index:n});else{let h=-1;for(;(h=i.data.indexOf(U,h+1))!==-1;)a.push({type:7,index:n}),h+=U.length-1}n++}}static createElement(s,t){let e=B.createElement("template");return e.innerHTML=s,e}};function F(c,s,t=c,e){if(s===W)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,n=rt(s)?void 0:s._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(c),i._$AT(c,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=F(c,i._$AS(c,s.values),i,e)),s}var yt=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??B).importNode(t,!0);q.currentNode=i;let n=q.nextNode(),r=0,o=0,a=e[0];for(;a!==void 0;){if(r===a.index){let p;a.type===2?p=new K(n,n.nextSibling,this,s):a.type===1?p=new a.ctor(n,a.name,a.strings,this,s):a.type===6&&(p=new kt(n,this,s)),this._$AV.push(p),a=e[++o]}r!==a?.index&&(n=q.nextNode(),r++)}return q.currentNode=B,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},K=class c{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=F(this,s,t),rt(s)?s===f||s==null||s===""?(this._$AH!==f&&this._$AR(),this._$AH=f):s!==this._$AH&&s!==W&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):le(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==f&&rt(this._$AH)?this._$AA.nextSibling.data=s:this.T(B.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=ot.createElement(de(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let n=new yt(i,this),r=n.u(this.options);n.p(t),this.T(r),this._$AH=n}}_$AC(s){let t=ae.get(s.strings);return t===void 0&&ae.set(s.strings,t=new ot(s)),t}k(s){Vt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let n of s)i===t.length?t.push(e=new c(this.O(nt()),this.O(nt()),this,this.options)):e=t[i],e._$AI(n),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=ee(s).nextSibling;ee(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},Y=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,n){this.type=1,this._$AH=f,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=n,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=f}_$AI(s,t=this,e,i){let n=this.strings,r=!1;if(n===void 0)s=F(this,s,t,0),r=!rt(s)||s!==this._$AH&&s!==W,r&&(this._$AH=s);else{let o=s,a,p;for(s=n[0],a=0;a<n.length-1;a++)p=F(this,o[e+a],t,a),p===W&&(p=this._$AH[a]),r||=!rt(p)||p!==this._$AH[a],p===f?s=f:s!==f&&(s+=(p??"")+n[a+1]),this._$AH[a]=p}r&&!i&&this.j(s)}j(s){s===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},xt=class extends Y{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===f?void 0:s}},wt=class extends Y{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==f)}},$t=class extends Y{constructor(s,t,e,i,n){super(s,t,e,i,n),this.type=5}_$AI(s,t=this){if((s=F(this,s,t,0)??f)===W)return;let e=this._$AH,i=s===f&&e!==f||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,n=s!==f&&(e===f||i);i&&this.element.removeEventListener(this.name,this,e),n&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},kt=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){F(this,s)}},he={M:Ut,P:U,A:jt,C:1,L:pe,R:yt,D:le,V:F,I:K,H:Y,N:wt,U:$t,B:xt,F:kt},He=It.litHtmlPolyfillSupport;He?.(ot,K),(It.litHtmlVersions??=[]).push("3.3.3");var ue=(c,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let n=t?.renderBefore??null;e._$litPart$=i=new K(s.insertBefore(nt(),n),n,void 0,t??{})}return i._$AI(c),i};var Bt=globalThis,O=class extends I{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=ue(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};O._$litElement$=!0,O.finalized=!0,Bt.litElementHydrateSupport?.({LitElement:O});var Ne=Bt.litElementPolyfillSupport;Ne?.({LitElement:O});(Bt.litElementVersions??=[]).push("4.2.2");var me=c=>(...s)=>({_$litDirective$:c,values:s}),St=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var{I:ki}=he;var Ie={},fe=(c,s=Ie)=>c._$AH=s;var ge=me(class extends St{constructor(){super(...arguments),this.key=f}render(c,s){return this.key=c,s}update(c,[s,t]){return s!==this.key&&(fe(c),this.key=s),t}});var Ue=["no_go_area","no_mop_area","virtual_wall","carpet","ramp","threshold","curtain","obstacle"];var Mt=class{constructor(s,t={}){this.minX=0;this.minY=0;this.w=1;this.h=1;this.rows=new Map;this.segOrder=[];this.scale=1;this.m=[1,0,0,0,1,0];this.vw=1;this.vh=1;this.decor=null;this.offX=0;this.offY=0;this._outlines=new Map;this._cells=new Map;this.map=s;let e=1/0,i=1/0,n=-1/0,r=-1/0;for(let v of s.layers){let l=v.pixels;for(let m=0;m<l.length;m+=3){let b=l[m],y=l[m+1],S=l[m+2];if(b<e&&(e=b),b+S-1>n&&(n=b+S-1),y<i&&(i=y),y>r&&(r=y),v.type==="segment"&&v.segmentId!=null){let T=this.rows.get(y);T||this.rows.set(y,T=[]),T.push({x0:b,x1:b+S-1,seg:String(v.segmentId)})}}v.type==="segment"&&v.segmentId!=null&&this.segOrder.push(String(v.segmentId))}isFinite(e)||(e=i=0,n=r=1),this.minX=e-4,this.minY=i-4,this.w=n-e+1+4*2,this.h=r-i+1+4*2;let[o,a,p]=[1,0,-this.minX],[u,h,_]=[0,1,-this.minY],w=this.w,x=this.h;t.mirrorX&&([o,a,p]=[-o,-a,w-p]),t.mirrorY&&([u,h,_]=[-u,-h,x-_]);let $=t.rotate??0;$===90?([o,a,p,u,h,_]=[-u,-h,x-_,o,a,p],[w,x]=[x,w]):$===180?[o,a,p,u,h,_]=[-o,-a,w-p,-u,-h,x-_]:$===270&&([o,a,p,u,h,_]=[u,h,_,-o,-a,w-p],[w,x]=[x,w]),this.m=[o,a,p,u,h,_],this.vw=w,this.vh=x}entityScreen(s){let t=this.map.entities.find(i=>i.type===s);if(!t||t.points.length<2)return null;let e=this.pixelSize;return this.toScreen(t.points[0]/e,t.points[1]/e)}features(){let s=new Set(this.map.entities.map(t=>t.type));return Ue.filter(t=>s.has(t))}get aspect(){return this.vh/this.vw}get pixelSize(){return this.map.pixelSize||5}draw(s,t,e,i,n){let r=window.devicePixelRatio||1;s.width=Math.round(t*r),s.height=Math.round(e*r);let o=s.getContext("2d");if(!o)return;this.fit(t,e);let a=this.offX,p=this.offY;o.setTransform(r,0,0,r,0,0),o.clearRect(0,0,t,e),o.save();let[u,h,_,w,x,$]=this.m,v=this.scale;o.transform(v*u,v*w,v*h,v*x,a+v*_,p+v*$);let l=1/this.scale,m=(g,k)=>{o.fillStyle=k,o.beginPath();for(let M=0;M<g.length;M+=3)o.rect(g[M],g[M+1],g[M+2]+l*.2,1+l*.2);o.fill()};for(let g of this.map.layers)g.type==="floor"&&m(g.pixels,i.floor);for(let g of this.map.layers){if(g.type!=="segment"||g.segmentId==null)continue;let k=String(g.segmentId),M=n.selected.includes(k),z=this.segOrder.indexOf(k);m(g.pixels,M?i.selected:i.rooms[z%i.rooms.length])}for(let g of this.map.layers)g.type==="wall"&&m(g.pixels,i.wall);let b=this.pixelSize,y=g=>{let k=[];for(let M=0;M+1<g.length;M+=2)k.push([g[M]/b,g[M+1]/b]);return k},S=(g,k,M)=>{let z=y(g);z.length<3||(o.beginPath(),z.forEach(([P,R],L)=>L?o.lineTo(P,R):o.moveTo(P,R)),o.closePath(),o.fillStyle=M,o.fill(),o.lineWidth=1.5*l,o.strokeStyle=k,o.stroke())},T=(g,k,M,z)=>{let P=y(g);if(P.length<3)return;let R=P.map(H=>H[0]),L=P.map(H=>H[1]),[tt,Se,ut,mt]=[Math.min(...R),Math.max(...R),Math.min(...L),Math.max(...L)];o.save(),o.beginPath(),P.forEach(([H,Yt],Me)=>Me?o.lineTo(H,Yt):o.moveTo(H,Yt)),o.closePath(),o.fillStyle=D(k,.12),o.fill(),o.clip(),o.beginPath();let Ft=Se-tt+(mt-ut);for(let H=-Ft;H<=Ft;H+=M*l)o.moveTo(tt+H,z>0?ut:mt),o.lineTo(tt+H+(mt-ut),z>0?mt:ut);o.lineWidth=1.2*l,o.strokeStyle=D(k,.55),o.stroke(),o.restore()},C=(g,k,M,z=[])=>{let P=y(g);P.length<2||(o.beginPath(),P.forEach(([R,L],tt)=>tt?o.lineTo(R,L):o.moveTo(R,L)),o.setLineDash(z.map(R=>R*l)),o.lineWidth=M*l,o.strokeStyle=k,o.lineJoin="round",o.stroke(),o.setLineDash([]))},E=null,A=null;for(let g of this.map.entities)switch(g.type){case"path":n.skipRobot||C(g.points,i.path,1);break;case"predicted_path":C(g.points,i.path,1,[4,4]);break;case"no_go_area":S(g.points,i.noGo,D(i.noGo,.18));break;case"no_mop_area":S(g.points,i.noMop,D(i.noMop,.18));break;case"active_zone":S(g.points,i.primary,D(i.primary,.15));break;case"virtual_wall":C(g.points,i.noGo,2.5);break;case"carpet":T(g.points,i.carpet,5,1);break;case"ramp":T(g.points,i.ramp,7,-1),S(g.points,i.ramp,"transparent");break;case"threshold":C(g.points,i.threshold,3,[3,2]);break;case"curtain":C(g.points,i.curtain,2.5,[6,3]);break;case"obstacle":{let[k,M]=y(g.points)[0]??[];k!=null&&(o.beginPath(),o.arc(k,M,4*l,0,Math.PI*2),o.fillStyle=i.warn,o.fill(),o.lineWidth=1.5*l,o.strokeStyle=i.robot,o.stroke());break}case"charger_location":A=y(g.points)[0]??null;break;case"robot_position":{let k=y(g.points)[0];k&&(E={x:k[0],y:k[1],angle:g.angle??0});break}}for(let g of[...n.zones,...n.draftZone?[n.draftZone]:[]]){let[k,M,z,P]=g.map(R=>R/b);o.fillStyle=D(i.primary,.18),o.fillRect(Math.min(k,z),Math.min(M,P),Math.abs(z-k),Math.abs(P-M)),o.setLineDash([5*l,4*l]),o.lineWidth=2*l,o.strokeStyle=i.primary,o.strokeRect(Math.min(k,z),Math.min(M,P),Math.abs(z-k),Math.abs(P-M)),o.setLineDash([])}if(A){let[g,k]=A;o.beginPath(),o.roundRect(g-6*l,k-6*l,12*l,12*l,3*l),o.fillStyle=i.labelBg,o.fill(),o.lineWidth=1.5*l,o.strokeStyle=i.text,o.stroke(),o.beginPath(),o.moveTo(g+1*l,k-4*l),o.lineTo(g-2.5*l,k+.5*l),o.lineTo(g+.5*l,k+.5*l),o.lineTo(g-1*l,k+4*l),o.strokeStyle=i.primary,o.stroke()}if(E&&!n.skipRobot){let{x:g,y:k,angle:M}=E;this.paintRobot(o,g,k,M,l,i)}if(o.restore(),n.target){let[g,k]=this.toScreen(n.target[0]/b,n.target[1]/b);o.beginPath(),o.moveTo(g,k),o.arc(g,k-14,7,Math.PI*.8,Math.PI*2.2),o.closePath(),o.fillStyle=i.primary,o.fill(),o.beginPath(),o.arc(g,k-14,2.8,0,Math.PI*2),o.fillStyle=i.robot,o.fill()}o.textAlign="center",o.textBaseline="middle";for(let g of this.map.layers){if(g.type!=="segment"||g.segmentId==null||g.mid[0]==null)continue;let k=String(g.segmentId),M=n.labels[k]??g.name??"",[z,P]=this.toScreen(g.mid[0]+.5,g.mid[1]+.5),R=n.selected.indexOf(k);if(!n.iconRooms?.includes(k)){if(M){o.font="500 12px Roboto, system-ui, sans-serif";let L=o.measureText(M).width;o.fillStyle=i.labelBg,o.beginPath(),o.roundRect(z-L/2-6,P-10,L+12,20,10),o.fill(),o.fillStyle=i.text,o.fillText(M,z,P+.5)}if(R>=0){let L=z+(M?o.measureText(M).width/2+12:0);o.beginPath(),o.arc(L,P-10,10,0,Math.PI*2),o.fillStyle=i.primary,o.fill(),o.fillStyle=i.robot,o.font="700 11px Roboto, sans-serif",o.fillText(String(R+1),L,P-9.5)}}}}paintRobot(s,t,e,i,n,r){if(this.decor==="pumpkin"){this.paintPumpkin(s,t,e,i,n,r);return}s.save(),s.translate(t,e),s.rotate((i-90)*Math.PI/180),s.beginPath(),s.arc(0,0,8*n,0,Math.PI*2),s.fillStyle=r.labelBg,s.fill(),s.lineWidth=1.5*n,s.strokeStyle=r.text,s.stroke(),s.beginPath(),s.arc(-1.2*n,0,2.8*n,0,Math.PI*2),s.fillStyle=r.text,s.fill(),s.beginPath(),s.arc(0,0,5.6*n,-.9,.9),s.lineWidth=1.8*n,s.lineCap="round",s.strokeStyle=r.primary,s.stroke(),s.restore(),this.decor==="santa"&&this.paintSantaHat(s,t,e,n)}upright(s){let[t,e,,i,n]=this.m;s.transform(t,e,i,n,0,0)}paintSantaHat(s,t,e,i){s.save(),s.translate(t,e),this.upright(s),s.translate(0,-5*i),s.rotate(.18),s.beginPath(),s.moveTo(-7*i,0),s.bezierCurveTo(-6*i,-8*i,0,-13*i,6*i,-12*i),s.bezierCurveTo(9*i,-11.5*i,10*i,-8*i,9.5*i,-5.5*i),s.bezierCurveTo(7*i,-8.5*i,4.5*i,-8*i,4*i,-6*i),s.lineTo(7*i,0),s.closePath(),s.fillStyle="#d32f2f",s.fill(),s.lineWidth=.8*i,s.strokeStyle="rgba(0,0,0,0.35)",s.stroke(),s.beginPath(),s.roundRect(-8.5*i,-1.8*i,17*i,4*i,2*i),s.fillStyle="#fafafa",s.fill(),s.stroke(),s.beginPath(),s.arc(9.6*i,-4.6*i,2.3*i,0,Math.PI*2),s.fill(),s.stroke(),s.restore()}paintPumpkin(s,t,e,i,n,r){s.save(),s.translate(t,e),s.save(),this.upright(s);let o=[[-4.2,4.6,8.2],[4.2,4.6,8.2],[0,5.2,8.6]];s.lineWidth=.9*n,s.strokeStyle="#a84300";for(let[a,p,u]of o)s.beginPath(),s.ellipse(a*n,.6*n,p*n,u*n*.9,0,0,Math.PI*2),s.fillStyle=a?"#e66a00":"#f57c00",s.fill(),s.stroke();s.beginPath(),s.moveTo(-1.2*n,-6.4*n),s.quadraticCurveTo(-.6*n,-10*n,2.4*n,-10.6*n),s.lineTo(2.6*n,-9*n),s.quadraticCurveTo(1*n,-8.6*n,1.2*n,-6.4*n),s.closePath(),s.fillStyle="#558b2f",s.fill(),s.fillStyle="#3e1f00";for(let a of[-1,1])s.beginPath(),s.moveTo(a*1.4*n,-.6*n),s.lineTo(a*4.4*n,-.6*n),s.lineTo(a*2.9*n,-3.4*n),s.closePath(),s.fill();s.beginPath(),s.moveTo(-4.6*n,2*n),s.quadraticCurveTo(0,6.4*n,4.6*n,2*n),s.lineTo(2.4*n,3*n),s.lineTo(1.2*n,2.2*n),s.lineTo(0,3.2*n),s.lineTo(-1.2*n,2.2*n),s.lineTo(-2.4*n,3*n),s.closePath(),s.fill(),s.restore(),s.rotate((i-90)*Math.PI/180),s.beginPath(),s.arc(0,0,10.5*n,-.7,.7),s.lineWidth=1.8*n,s.lineCap="round",s.strokeStyle=r.primary,s.stroke(),s.restore()}trailPath(s,t,e){let i=this.pixelSize,n=new Path2D,r=Math.min(s.length/2,t+1);for(let o=0;o<r;o++){let a=s[2*o]/i,p=s[2*o+1]/i;o&&!e?.has(o)?n.lineTo(a,p):n.moveTo(a,p)}return n}drawRobotLayer(s,t,e,i,n,r=null,o=[]){let a=window.devicePixelRatio||1,p=Math.round(t*a),u=Math.round(e*a);(s.width!==p||s.height!==u)&&(s.width=p,s.height=u);let h=s.getContext("2d");if(!h)return;this.fit(t,e),h.setTransform(a,0,0,a,0,0),h.clearRect(0,0,t,e);let[_,w,x,$,v,l]=this.m,m=this.scale;h.transform(m*_,m*$,m*w,m*v,this.offX+m*x,this.offY+m*l);let b=this.pixelSize,y=1/this.scale;h.lineWidth=y,h.strokeStyle=i.path,h.lineJoin="round",h.lineCap="round",r&&h.stroke(r),o.length>1&&(h.beginPath(),o.forEach(([S,T],C)=>C?h.lineTo(S/b,T/b):h.moveTo(S/b,T/b)),h.stroke()),n&&this.paintRobot(h,n.x/b,n.y/b,n.angle,y,i)}cmToScreen(s,t){let e=this.pixelSize;return this.toScreen(s/e,t/e)}labelSpots(){let s=[];for(let t of this.map.layers){if(t.type!=="segment"||t.segmentId==null||t.mid[0]==null)continue;let[e,i]=this.toScreen(t.mid[0]+.5,t.mid[1]+.5);s.push({id:String(t.segmentId),x:e,y:i})}return s}fit(s,t){this.scale=Math.min(s/this.vw,t/this.vh),this.offX=(s-this.vw*this.scale)/2,this.offY=(t-this.vh*this.scale)/2}toScreen(s,t){let[e,i,n,r,o,a]=this.m;return[this.offX+(e*s+i*t+n)*this.scale,this.offY+(r*s+o*t+a)*this.scale]}toPixel(s,t){let[e,i,n,r,o,a]=this.m,p=(s-this.offX)/this.scale-n,u=(t-this.offY)/this.scale-a,h=e*o-i*r;return[(o*p-i*u)/h,(-r*p+e*u)/h]}toCm(s,t){let[e,i]=this.toPixel(s,t);return[Math.round(e*this.pixelSize),Math.round(i*this.pixelSize)]}outline(s){let t=this._outlines.get(s);if(t)return t;let e=this.map.layers.find(a=>a.type==="segment"&&String(a.segmentId)===s);if(!e)return null;let i=e.pixels,n=new Set,r=(a,p)=>p*1e5+a;for(let a=0;a+2<i.length;a+=3)for(let p=i[a];p<i[a]+i[a+2];p++)n.add(r(p,i[a+1]));let o=new Path2D;for(let a=0;a+2<i.length;a+=3){let[p,u,h]=[i[a],i[a+1],i[a+2]];n.has(r(p-1,u))||(o.moveTo(p,u),o.lineTo(p,u+1)),n.has(r(p+h,u))||(o.moveTo(p+h,u),o.lineTo(p+h,u+1));for(let[_,w]of[[-1,u],[1,u+1]]){let x=-1;for(let $=p;$<=p+h;$++){let v=$<p+h&&!n.has(r($,u+_));v&&x<0&&(x=$),!v&&x>=0&&(o.moveTo(x,w),o.lineTo($,w),x=-1)}}}return this._outlines.set(s,o),o}cells(s){let t=this._cells.get(s);if(t)return t;let e=this.map.layers.find(n=>n.type==="segment"&&String(n.segmentId)===s),i=[];if(e){let n=e.pixels;for(let r=0;r+2<n.length;r+=3)if(!(n[r+1]%3))for(let o=n[r]+2;o<n[r]+n[r+2]-2;o+=3)i.push(o,n[r+1])}return this._cells.set(s,i),i}drawEffects(s,t,e,i,n,r,o=!1){let a=window.devicePixelRatio||1,p=Math.round(t*a),u=Math.round(e*a);(s.width!==p||s.height!==u)&&(s.width=p,s.height=u);let h=s.getContext("2d");if(!h)return;this.fit(t,e),h.setTransform(a,0,0,a,0,0),h.clearRect(0,0,t,e);let _=1/this.scale;if(n.glow.length){let l=o?.6:.5+.5*Math.sin(r/2600*Math.PI*2);h.save();let[m,b,y,S,T,C]=this.m,E=this.scale;h.transform(E*m,E*S,E*b,E*T,this.offX+E*y,this.offY+E*C),h.lineCap="round",h.lineJoin="round";for(let A of n.glow){let g=this.outline(A);g&&(h.strokeStyle=D(i.primary,.08+.14*l),h.lineWidth=7*_,h.stroke(g),h.strokeStyle=D(i.primary,.3+.35*l),h.lineWidth=1.6*_,h.stroke(g))}h.restore()}if(o)return;let w=l=>je(i.text)?`rgba(255,255,255,${l.toFixed(3)})`:D(i.primary,l),x=(l,m,b)=>{let y=2166136261;for(let S of`${l}:${m}:${b}`)y=Math.imul(y^S.charCodeAt(0),16777619);return(y>>>0)%1e4/1e4},$=(l,m,b)=>{let y=this.cells(l);if(!y.length)return null;let S=Math.floor(x(l,m,b)*(y.length/2))*2;return this.toScreen(y[S]+.5,y[S+1]+.5)},v=(l,m,b)=>{let y=this.map.layers.find(S=>String(S.segmentId)===l)?.area??0;return Math.max(1,Math.min(b,Math.round(y/1e4/m)))};for(let l of n.sparkle){let m=v(l,3,6);for(let b=0;b<m;b++){let y=3600+x(l,b,-1)*2400,S=r/y+x(l,b,-2),T=Math.floor(S),C=S-T,E=C<.3?Math.sin(C/.3*Math.PI):0;if(E<=.01)continue;let A=$(l,b,T);if(!A)continue;let g=5.2*E;h.save(),h.translate(A[0],A[1]),h.rotate(x(l,b,T+7)*.8),h.fillStyle=w(.85*E),h.beginPath(),h.moveTo(0,-g),h.quadraticCurveTo(0,0,g,0),h.quadraticCurveTo(0,0,0,g),h.quadraticCurveTo(0,0,-g,0),h.quadraticCurveTo(0,0,0,-g),h.fill(),h.restore()}}for(let l of n.bubble){let m=v(l,4,5);for(let b=0;b<m;b++){let y=5200+x(l,b,-3)*2600,S=r/y+x(l,b,-4),T=Math.floor(S),C=S-T;if(C>.7)continue;let E=C/.7,A=$(l,b+50,T);if(!A)continue;let g=Math.sin(E*Math.PI)*.55,k=2.2+1.8*x(l,b,T+3),M=A[0]+Math.sin(E*Math.PI*2)*1.5,z=A[1]-E*12;h.beginPath(),h.arc(M,z,k,0,Math.PI*2),h.fillStyle=w(g*.25),h.fill(),h.lineWidth=.9,h.strokeStyle=w(g),h.stroke()}}}segmentAt(s,t){let[e,i]=this.toPixel(s,t),n=Math.floor(i),r=Math.floor(e);for(let o of[0,-1,1,-2,2]){let a=this.rows.get(n+o);if(a)for(let p of[0,-1,1,-2,2]){let u=a.find(h=>r+p>=h.x0&&r+p<=h.x1);if(u)return u.seg}}return null}};function je(c){let s=0,t=0,e=0,i=c.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i),n=c.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);if(i){let r=i[1].length===3?i[1].replace(/./g,"$&$&"):i[1];[s,t,e]=[0,2,4].map(o=>parseInt(r.slice(o,o+2),16))}else if(n)[s,t,e]=[n[1],n[2],n[3]].map(Number);else return!1;return .2126*s+.7152*t+.0722*e>150}function D(c,s){let t=c.trim();if(t.startsWith("#")){let i=t.slice(1);i.length===3&&(i=i.split("").map(r=>r+r).join(""));let n=parseInt(i.slice(0,6),16);return`rgba(${n>>16&255}, ${n>>8&255}, ${n&255}, ${s})`}let e=t.match(/rgba?\(([^)]+)\)/);if(e){let[i,n,r]=e[1].split(",").map(o=>o.trim());return`rgba(${i}, ${n}, ${r}, ${s})`}return t}var Ve={off:"Off",min:"Min",low:"Low",medium:"Medium",high:"High",max:"Max",turbo:"Turbo",vacuum:"Vacuum",mop:"Mop",vacuum_and_mop:"Both",vacuum_then_mop:"Vacuum, then mop",lift:"Lift mop",avoid:"Avoid"};function N(c){return c?Ve[c]??c.charAt(0).toUpperCase()+c.slice(1).replace(/_/g," "):"\u2013"}var qe={docked:"Docked",idle:"Idle",cleaning:"Cleaning",returning:"Returning to dock",paused:"Paused",error:"Error",manual_control:"Manual control",moving:"Moving"};function Tt(c){return c?qe[c]??c:"Unknown"}var be={emptying:"Emptying dustbin",cleaning:"Washing mops",drying:"Drying mops",pause:"Paused",error:"Dock error"};function at(c){return c&&be[c]?be[c]:null}function Et(c){if(c==null)return"\u2013";if(c<60)return`${c} min`;let s=Math.floor(c/60);return s<100&&c%60?`${s} h ${c%60} min`:`${s} h`}var Ct="OperationModeControlCapability",zt="FanSpeedControlCapability",Wt="WaterUsageControlCapability",Be={medium:"Med",turbo:"Turbo",max_plus:"Max+"},_e=95,We=1.2,Fe=["vacuum","mop","vacuum_and_mop"],Ye=["cleaning","moving","returning"],X=class extends O{constructor(){super(...arguments);this._mode="rooms";this._selected=[];this._zones=[];this._draft=null;this._target=null;this._iterations=1;this._thenMop=!1;this._optionsOpen=!1;this._moreOpen=!1;this._viewMode="map";this._knob=[0,0];this._speed=.7;this._docking=!1;this._barH=0;this._stickId=null;this._layout="";this._zoneDrag=null;this._pointer=null;this._cameBack=!1;this._toppedUp=!1;this._pose=null;this._samples=[];this._cut=-1;this._pathLen=0;this._mapVersion=0;this._cutKey="";this._gaps=[];this._arrived=0;this._delay=0;this._trail=null;this._trailEnd=null;this._tail=[];this._raf=0;this._lastFrame=0;this._pathKey=-1;this._pathCache=[];this._pathBreaks=new Set;this._frame=()=>{this._raf=0;let t=performance.now(),e=Math.max(1500,Math.min(1e4,Math.max(...this._gaps,0)*2)),i=this._lastFrame?Math.min(100,t-this._lastFrame):16;this._lastFrame=t,this._delay=this._delay?this._delay+Math.max(-.3*i,Math.min(.3*i,e-this._delay)):e;let n=t-this._delay,r=this._samples,o=r.findIndex($=>$.t>n),a=this._pathPoints(),p,u=null;if(o<=0){let $=o===0?r[0]:r[r.length-1];p={...$.pose};let v=o===0?ft(a,$.anchor):a.length/2-1;this._setTrail(a,v,`${this._mapVersion}:${o}:${$.t}`),this._tail=[]}else{let $=r[o-1],v=r[o],l=[[$.pose.x,$.pose.y],...v.route],m=[0];for(let g=1;g<l.length;g++)m.push(m[g-1]+Math.hypot(l[g][0]-l[g-1][0],l[g][1]-l[g-1][1]));let b=m[m.length-1]*Math.max(0,Math.min(1,(n-$.t)/(v.t-$.t))),y=1;for(;y<l.length-1&&m[y]<b;)y++;let S=l[y-1],T=l[y],C=Math.max(0,Math.min(1,(b-m[y-1])/(m[y]-m[y-1]||1))),E=S[0]+(T[0]-S[0])*C,A=S[1]+(T[1]-S[1])*C;Math.hypot(T[0]-S[0],T[1]-S[1])>2&&(u=Math.atan2(T[1]-S[1],T[0]-S[0])*180/Math.PI+90),p={x:E,y:A,angle:v.pose.angle},this._setTrail(a,ft(a,$.anchor),`${this._mapVersion}:${o}:${$.t}`),this._tail=v.onPath?[...l.slice(0,y),[E,A]]:[]}let h=this._pose??p,w=((u??p.angle)-h.angle+540)%360-180;p.angle=h.angle+w*.2,this._pose=p,this._paintRobot(this._tail),(o>0||Math.abs(w)>.5||o===0)&&(this._raf=requestAnimationFrame(this._frame))};this._fxRaf=0;this._fxLast=0;this._fxKey="";this._fxFrame=t=>{this._fxRaf=0;let e=this._effects();if(!e.glow.length&&!e.sparkle.length)return this._startEffects();let i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;(t-this._fxLast>=33||i)&&(this._fxLast=t,this._paintEffects(e,t,i)),i||(this._fxRaf=requestAnimationFrame(this._fxFrame))};this._onDown=t=>{if(!this._view)return;let[e,i]=this._pos(t);if(this._pointer={id:t.pointerId,x:e,y:i,moved:!1},this._mode==="zone"&&t.pointerType!=="touch"){t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=this._view.toCm(e,i);this._draft=[n,r,n,r]}};this._onMove=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,i]=this._pos(t);if(Math.hypot(e-this._pointer.x,i-this._pointer.y)>6&&(this._pointer.moved=!0),this._mode==="zone"&&this._draft){let[n,r]=this._view.toCm(e,i);this._draft=[this._draft[0],this._draft[1],n,r]}};this._onUp=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,i]=this._pos(t),n=this._pointer.moved;if(this._pointer=null,this._mode==="zone"){let o=this._draft;this._draft=null,o&&n&&Math.abs(o[2]-o[0])>20&&Math.abs(o[3]-o[1])>20&&this._zones.length<5&&(this._zones=[...this._zones,o]);return}if(n)return;if(this._mode==="goto"){this._target=this._view.toCm(e,i);return}let r=this._view.segmentAt(e,i);r&&(this._selected=this._selected.includes(r)?this._selected.filter(o=>o!==r):[...this._selected,r])};this._animUntil={};this._lastLabel={};this._stickStart=t=>{this._driving&&(t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),this._stickId=t.pointerId,this._stickPos(t),this._sendStick(),clearInterval(this._stickTimer),this._stickTimer=window.setInterval(()=>this._sendStick(),100))};this._stickMove=t=>{t.pointerId===this._stickId&&this._stickPos(t)};this._stickEnd=()=>{this._stickTimer===void 0&&this._stickId===null||(clearInterval(this._stickTimer),this._stickTimer=void 0,this._stickId=null,this._knob=[0,0],this._driving&&this._manual("move",0,0))};this._stickKey=t=>{if(!this._driving)return;let i={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[t.key];i&&(t.preventDefault(),t.type==="keydown"?(this._knob=i,this._stickTimer===void 0&&(this._sendStick(),this._stickTimer=window.setInterval(()=>this._sendStick(),100))):this._stickEnd())}}static getConfigElement(){return document.createElement("mqtt-vacuum-card-editor")}static getStubConfig(){return{type:"custom:mqtt-vacuum-card",seasonal_decor:!0}}_trackCharge(t){if(t.status!=="docked"){this._cameBack=!0,this._toppedUp=!1;return}(t.battery??0)>=100||t.battery_status==="charged"?(this._toppedUp=!0,this._cameBack=!1):(t.battery??100)<_e&&(this._toppedUp=!1,this._cameBack=!0)}_decor(){if(this._config?.seasonal_decor===!1)return null;let t=new Date().getMonth();return t===11?"santa":t===9?"pumpkin":null}setConfig(t){this._config={...t},this._subscribedTo&&t.robot&&t.robot!==this._subscribedTo&&this._unsubscribe()}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._raf&&cancelAnimationFrame(this._raf),this._raf=0,this._fxRaf&&cancelAnimationFrame(this._fxRaf),this._fxRaf=0,this._stickEnd(),this._unsubscribe(),this._resize?.disconnect(),this._resize=void 0}willUpdate(t){if(t.has("_state")&&this._state&&this._trackCharge(this._state),t.has("_map")||t.has("_config")){this._view=this._map?new Mt(this._map,{rotate:Number(this._config?.rotate)||0,mirrorX:!!this._config?.mirror_x,mirrorY:!!this._config?.mirror_y}):void 0,this._view&&(this._view.decor=this._decor());let[e,i]=(this._layout||"").split("x").map(Number);this._view&&e&&i&&this._view.fit(e,i)}t.has("_map")&&(this._mapVersion++,t.has("_config")||!this._samples.length?this._snap(this._robotTarget()):this._glideTo(this._robotTarget()))}_robotTarget(){let t=this._map?.entities.find(e=>e.type==="robot_position");return!t||t.points.length<2?null:{x:t.points[0],y:t.points[1],angle:t.angle??0}}_pathPoints(){let t=this._mapVersion;if(this._pathKey!==t||!this._map){this._pathKey=t;let e=[];this._pathBreaks=new Set;for(let i of this._map?.entities??[])i.type!=="path"||!i.points.length||(e.length&&this._pathBreaks.add(e.length/2),e.push(...i.points));this._pathCache=e}return this._pathCache}_noGlide(){return this._config?.animations===!1||window.matchMedia("(prefers-reduced-motion: reduce)").matches}_snap(t){let e=this._pathPoints();this._pose=t,this._arrived=performance.now(),this._pathLen=e.length,this._samples=t?[{t:this._arrived,pose:t,route:[],onPath:!1,anchor:Dt(e)}]:[],this._cutKey="",this._cut=-1,this._setTrail(e,e.length/2-1,`snap:${this._mapVersion}`),this._tail=[]}_setTrail(t,e,i){i===this._cutKey&&this._trail||(this._cutKey=i,e<0&&(e=this._cut>=0&&this._cut<t.length/2?this._cut:t.length/2-1),this._cut=e,this._trail=this._view&&e>=1?this._view.trailPath(t,e,this._pathBreaks):null,this._trailEnd=e>=0?[t[2*e],t[2*e+1]]:null)}_glideTo(t){let e=performance.now(),i=this._pathPoints(),n=this._samples[this._samples.length-1],r=i.length<this._pathLen*.5;if(this._pathLen=i.length,!t||!n||!this._view||this._noGlide()||r||Math.hypot(t.x-n.pose.x,t.y-n.pose.y)>300||e-this._arrived>3e4){this._snap(t);return}if(t.x===n.pose.x&&t.y===n.pose.y&&t.angle===n.pose.angle){this._cutKey="";return}let o=ft(i,n.anchor),a=[];if(o>=0)for(let _=o+1;_<i.length/2;_++)this._pathBreaks.has(_)&&(a.length=0),a.push([i[2*_],i[2*_+1]]);let p=a.length>0;a.push([t.x,t.y]),Kt(n.pose.x,n.pose.y,a)||(a.splice(0,a.length-1),p=!1),this._gaps=[...this._gaps.slice(-5),e-this._arrived],this._arrived=e;let u=this._gaps.reduce((_,w)=>_+w,0)/this._gaps.length,h=Math.max(e-u*.5,Math.min(e+u*.5,n.t+u));this._samples=[...this._samples.slice(-8),{t:h,pose:t,route:a,onPath:p,anchor:Dt(i)}],this._cutKey="",this._raf||(this._lastFrame=0,this._raf=requestAnimationFrame(this._frame))}_effects(){let t={glow:[],sparkle:[],bubble:[]},e=this._state;if(!e||!this._map||this._config?.animations===!1)return t;let i=["cleaning","paused"].includes(e.status??""),n=[];if(i&&(n=this._map.layers.filter(_=>_.type==="segment"&&_.active&&_.segmentId!=null).map(_=>String(_.segmentId)),!n.length&&e.status==="cleaning"&&this._view)){let _=this._pose??this._robotTarget();if(_){let[w,x]=this._view.cmToScreen(_.x,_.y),$=this._view.segmentAt(w,x);$&&(n=[$])}}let r=new Date,o=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`,a=e.cleaned_date===o?e.cleaned_today??{}:{},p=new Set(Object.keys(e.segments??{})),u=Object.keys(a).filter(_=>p.has(_)&&!n.includes(_)),h=u.filter(_=>a[_]==="mop");return{glow:n,sparkle:u,bubble:h}}_startEffects(){let t=this._effects(),e=JSON.stringify(t)+this._layout;if(!(t.glow.length||t.sparkle.length)){this._fxRaf&&cancelAnimationFrame(this._fxRaf),this._fxRaf=0,this._fxKey&&this._paintEffects(t,0),this._fxKey="";return}this._fxKey=e,this._fxRaf||(this._fxRaf=requestAnimationFrame(this._fxFrame))}_paintEffects(t,e,i=!1){let n=this.renderRoot.querySelector("canvas.fx-layer"),r=this.renderRoot.querySelector(".map-wrap");!n||!r||!this._view||!r.clientWidth||!r.clientHeight||this._view.drawEffects(n,r.clientWidth,r.clientHeight,this._colors(),t,e,i)}_paintRobot(t=this._tail){this._tail=t;let e=this.renderRoot.querySelector("canvas.robot-layer"),i=this.renderRoot.querySelector(".map-wrap");if(!e||!i||!this._view)return;let n=i.clientWidth,r=i.clientHeight;if(!n||!r)return;let o=this._pose??this._robotTarget(),a=this._trailEnd&&t.length?[this._trailEnd,...t]:t;this._view.drawRobotLayer(e,n,r,this._colors(),o,this._trail,a);let p=this.renderRoot.querySelector(".badge.on-robot"),u=this._robotTarget();if(p&&o&&u){let[h,_]=this._view.cmToScreen(o.x,o.y),[w,x]=this._view.cmToScreen(u.x,u.y);p.style.translate=`${(h-w).toFixed(1)}px ${(_-x).toFixed(1)}px`}}updated(t){if(t.has("hass")&&this._subscribe(),this._drawMap(),this._startEffects(),t.has("_moreOpen")){let n=this.renderRoot.querySelector("dialog.more");n&&this._moreOpen&&!n.open&&(n.classList.remove("closing"),n.showModal()),n&&!this._moreOpen&&n.open&&this._animateClose(n)}let e=this.renderRoot.querySelector(".startbar");if(e&&!this._optionsOpen){let n=this.renderRoot.querySelector(".legend");this._barH=e.offsetHeight+(n?n.offsetHeight+8:0)}let i=this.renderRoot.querySelector(".map-wrap");i&&!this._resize&&(this._resize=new ResizeObserver(()=>this._drawMap()),this._resize.observe(i))}async _subscribe(){if(!this.hass||!this._config||this._unsub||!this.isConnected)return;let t=this._config.robot;if(!t){try{t=(await this.hass.callWS({type:"mqtt_vacuum_hub/robots"}))[0]?.entry_id}catch{this._error="The MQTT Vacuum Hub integration isn't set up yet.";return}if(!t){this._error="No robots set up yet. Add one under Settings \u203A Devices & services.";return}}this._unsub||(this._subscribedTo=t,this._unsub=this.hass.connection.subscribeMessage(e=>this._onEvent(e),{type:"mqtt_vacuum_hub/subscribe",entry_id:t}),this._unsub.catch(e=>{this._error=e?.message??"Robot not found",this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._subscribedTo=void 0}_onEvent(t){if(t.removed){this._error="This robot was removed.";return}if(this._error=void 0,t.info&&(this._info=t.info),t.map!==void 0&&(this._map=t.map),t.state){let e=!this._state;if(this._state=t.state,e){let i=t.state.presets,n=i[Ct]?.value??void 0;this._thenMop=n==="vacuum_then_mop",this._op=n==="vacuum_then_mop"?"vacuum_and_mop":n;let r=i[zt]?.value??void 0;this._fan=r==="off"?i[zt]?.options.find(o=>o!=="off"):r,this._water=i[Wt]?.value??void 0}}}async _send(t,e={}){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/command",entry_id:this._info.entry_id,command:t,params:e})}catch(i){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${i?.message??i}`},bubbles:!0,composed:!0}))}}_has(t){return this._state?.capabilities.includes(t)??!1}_roomName(t){return this._info?.area_names[t]??this._state?.segments[t]??`Room ${t}`}get _running(){return Ye.includes(this._state?.status??"")}_cleanParams(){let t={iterations:this._iterations};return this._op&&(t.operation_mode=this._op==="vacuum_and_mop"&&this._thenMop?"vacuum_then_mop":this._op),this._fan&&(t.fan_speed=this._fan),this._water&&this._op!=="vacuum"&&(t.water_usage=this._water),t}async _start(){let t=this._state?.status;if(this._running&&t!=="returning")return this._send("operation",{operation:"PAUSE"});if(t==="paused")return this._send("operation",{operation:"START"});if(this._mode==="goto"){if(!this._target)return;await this._send("go_to",{x:this._target[0],y:this._target[1]}),this._target=null;return}if(this._mode==="zone"){if(!this._zones.length)return;await this._send("clean_zones",{zones:this._zones,...this._cleanParams()}),this._zones=[];return}if(this._selected.length){await this._send("clean_segments",{segment_ids:this._selected,custom_order:!0,...this._cleanParams()}),this._selected=[];return}let e=this._cleanParams();e.operation_mode&&await this._send("set_preset",{capability:Ct,value:e.operation_mode}),e.fan_speed&&await this._send("set_preset",{capability:zt,value:e.fan_speed}),e.water_usage&&await this._send("set_preset",{capability:Wt,value:e.water_usage}),await this._send("operation",{operation:"START"})}_colors(){let t=getComputedStyle(this),e=(r,o)=>t.getPropertyValue(r).trim()||o,i=e("--primary-text-color","#212121"),n=e("--primary-color","#03a9f4");return{floor:D(i,.07),wall:D(i,.55),rooms:["rgba(100, 140, 230, 0.38)","rgba(110, 190, 120, 0.38)","rgba(230, 120, 165, 0.38)","rgba(230, 180, 70, 0.38)"],selected:D(n,.55),text:i,labelBg:e("--card-background-color","#fff"),primary:n,path:D(i,.6),noGo:e("--error-color","#db4437"),noMop:e("--info-color","#039be5"),warn:e("--warning-color","#ffa600"),robot:e("--card-background-color","#fff"),carpet:i,ramp:e("--accent-color","#ff9800"),threshold:D(i,.75),curtain:e("--purple-color","#926bc7")}}_drawMap(){let t=this.renderRoot.querySelector("canvas.map"),e=this.renderRoot.querySelector(".map-wrap");if(!t||!e||!this._view)return;let i=e.clientWidth,n=e.clientHeight;if(!i||!n)return;let r={};for(let a of Object.keys(this._state?.segments??{}))r[a]=this._roomName(a);this._view.draw(t,i,n,this._colors(),{selected:this._mode==="rooms"?this._selected:[],labels:r,zones:[],draftZone:this._draft,target:this._mode==="goto"?this._target:null,iconRooms:this._iconRooms(),skipRobot:!0}),this._paintRobot();let o=`${i}x${n}`;o!==this._layout&&(this._layout=o)}_animateClose(t){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){t.close();return}t.classList.add("closing");let e=()=>{t.classList.remove("closing"),this._moreOpen||t.close()};t.addEventListener("animationend",e,{once:!0}),setTimeout(()=>t.open&&t.classList.contains("closing")&&e(),400)}_zoneRect(t){let e=this._view,i=e.pixelSize,[n,r]=e.toScreen(t[0]/i,t[1]/i),[o,a]=e.toScreen(t[2]/i,t[3]/i);return{left:Math.min(n,o),top:Math.min(r,a),width:Math.abs(o-n),height:Math.abs(a-r)}}_wrapPos(t){let e=this.renderRoot.querySelector(".map-wrap").getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}_zoneDown(t,e,i,n){if(!this._view)return;t.stopPropagation(),t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId);let r=this._zones[e],o=this._zoneRect(r),a={tl:[o.left+o.width,o.top+o.height],tr:[o.left,o.top+o.height],bl:[o.left+o.width,o.top],br:[o.left,o.top]},[p,u]=this._wrapPos(t);this._zoneDrag={i:e,kind:i,id:t.pointerId,start:this._view.toCm(p,u),orig:[...r],fixed:n?this._view.toCm(...a[n]):[0,0]}}_zoneMove(t){let e=this._zoneDrag;if(!e||t.pointerId!==e.id||!this._view)return;let[i,n]=this._view.toCm(...this._wrapPos(t)),r;if(e.kind==="move"){let o=i-e.start[0],a=n-e.start[1];r=[e.orig[0]+o,e.orig[1]+a,e.orig[2]+o,e.orig[3]+a]}else if(r=[e.fixed[0],e.fixed[1],i,n],Math.abs(r[2]-r[0])<25||Math.abs(r[3]-r[1])<25)return;this._zones=this._zones.map((o,a)=>a===e.i?r:o)}_zoneUp(t){this._zoneDrag&&t.pointerId===this._zoneDrag.id&&(this._zoneDrag=null)}_addZone(){if(!this._view||this._zones.length>=5)return;let t=this.renderRoot.querySelector(".map-wrap");if(!t)return;let e=t.clientWidth,i=t.clientHeight,n=Math.min(e,i)*.15,r=this._zones.length*18,[o,a]=this._view.toCm(e/2-n+r,i/2-n+r),[p,u]=this._view.toCm(e/2+n+r,i/2+n+r);this._zones=[...this._zones,[o,a,p,u]]}_renderZones(){return this._mode!=="zone"||!this._view||!this._layout?f:this._zones.map((t,e)=>{let i=this._zoneRect(t),n=r=>d`<div class="handle ${r}" @pointerdown=${o=>this._zoneDown(o,e,"resize",r)}></div>`;return d`<div
        class="zone-box"
        style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px"
        @pointerdown=${r=>this._zoneDown(r,e,"move")}
        @pointermove=${r=>this._zoneMove(r)}
        @pointerup=${r=>this._zoneUp(r)}
        @pointercancel=${r=>this._zoneUp(r)}
      >
        <span class="zone-label">${e+1}</span>
        ${n("tl")}${n("tr")}${n("bl")}${n("br")}
        <button
          class="zone-del ${i.top<44?"below":""}"
          aria-label="Delete zone ${e+1}"
          @pointerdown=${r=>r.stopPropagation()}
          @click=${()=>this._zones=this._zones.filter((r,o)=>o!==e)}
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
        <div class="dialog-body">${this._moreOpen?this._renderMore():f}</div>
      </dialog>`}_renderHeader(){let t=this._state,e=this._running,i=at(t.dock_status),n=Tt(t.status);return t.status==="error"&&t.error?n=t.error:e&&t.current.area!=null?n+=` \xB7 ${(t.current.area/1e4).toFixed(1)} m\xB2 \xB7 ${Et(Math.round((t.current.time??0)/60))}`:i&&(n+=` \xB7 ${i.toLowerCase()}`),d`
      <div class="header">
        <div class="icon"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div>
        <div class="title">
          <div class="name">${this._config?.title??this._info.name}</div>
          <div class="sub">${t.online?n:"Offline"}</div>
        </div>
        <div class="right">
          <div class="right-top">
          ${this._consChip()}
          ${t.battery!=null?d`<div class="battery"><ha-icon icon=${Ke(t.battery,t.battery_status)}></ha-icon>${t.battery}%</div>`:f}
          </div>
        </div>
      </div>
    `}_renderMain(){let t=this._state,e=[["rooms","Rooms","MapSegmentationCapability"]];this._has("ZoneCleaningCapability")&&e.push(["zone","Zone","ZoneCleaningCapability"]),this._has("GoToLocationCapability")&&e.push(["goto","Go to","GoToLocationCapability"]);let i=this._config?.map_shape==="fit"?this._view?Math.min(1.25,Math.max(.5,this._view.aspect)):.7:We,n=this._camera(),r=!!this._info.manual_control,o=n.ok||r,a=this._viewMode==="cam"&&o,p=e.length>1?d`<div class="seg grow">
            ${e.map(([u,h])=>d`<button class=${this._mode===u?"on":""} @click=${()=>this._setMode(u)}>${h}</button>`)}
          </div>`:d`<div class="grow"></div>`;return d`
      ${this._renderHeader()}
      <div class="tabs-row">
        ${a?d`<div class="grow drive-title"><b>Manual control</b><span>${this._driveStatus()}</span></div>`:p}
        ${o?d`<div class="seg">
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
            </div>`:f}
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
            ></canvas>
            <canvas class="fx-layer" aria-hidden="true"></canvas>
            <canvas class="robot-layer" aria-hidden="true"></canvas>`:d`<div class="msg">Waiting for the map…</div>`}
        ${a?f:this._renderRoomIcons()} ${a?f:this._renderBadges()}
        ${a?f:this._renderZones()}
        ${!a&&this._mode==="zone"&&this._map&&this._zones.length<5?d`<button class="map-btn" @click=${()=>this._addZone()}>
              <ha-icon icon="mdi:plus"></ha-icon>Add zone
            </button>`:f}
      </div>
      ${n.missing&&!r?d`<div class="cam-note">Camera ${this._config.camera_entity} is unavailable, showing the map.</div>`:f}
      ${a?f:this._renderLegend()}
      ${a&&this._info.manual_control?this._renderJoystick():this._renderStartBar()} ${this._renderTiles()}
    `}_robotBadge(){let t=this._state;switch(t.status){case"cleaning":{let e=t.presets[Ct]?.value??"vacuum";return e==="mop"?"mop":e==="vacuum_and_mop"||e==="vacuum_then_mop"?"both":"vacuum"}case"returning":return"returning";case"paused":return"paused";case"error":return"error";case"manual_control":return"manual";case"moving":return"moving";case"docked":{let e=t.battery??100;return e>=100||t.battery_status==="charged"?"sleeping":e<_e||this._cameBack&&!this._toppedUp?"charging":"sleeping"}}return null}_dockBadge(){switch(this._state.dock_status){case"emptying":return"emptying";case"cleaning":return"washing";case"drying":return"drying";case"error":return"dock-error"}return null}_renderBadges(){if(this._config?.animations===!1||!this._view||!this._layout||!this._state)return f;let t={charging:"mdi:lightning-bolt",vacuum:"mdi:fan",mop:"mdi:water",returning:"mdi:home-import-outline",paused:"mdi:pause",error:"mdi:alert",manual:"mdi:gamepad-variant-outline",moving:"mdi:navigation-variant",emptying:"mdi:arrow-collapse-down",washing:"mdi:water",drying:"mdi:heat-wave","dock-error":"mdi:alert"},e={charging:"Charging",sleeping:"Resting",vacuum:"Vacuuming",mop:"Mopping",both:"Vacuuming and mopping",returning:"Going home",paused:"Paused",error:"Error",manual:"Manual control",moving:"Moving",emptying:"Emptying dustbin",washing:"Washing mops",drying:"Drying mops","dock-error":"Dock error"},i=(p,u,h)=>{let _=p==="sleeping"?d`<span class="z z1">z</span><span class="z z2">z</span><span class="z z3">Z</span>`:p==="both"?d`<ha-icon class="i-vacuum" icon="mdi:fan"></ha-icon><ha-icon class="i-drop" icon="mdi:water"></ha-icon>`:p==="washing"?d`<ha-icon icon="mdi:water"></ha-icon><span class="bubble b1"></span><span class="bubble b2"></span>`:d`<ha-icon icon=${t[p]}></ha-icon>`,[w,x]=this._layout.split("x").map(Number),$=h==="left"?u[0]-24:u[0]-2,v=u[1]-29;return $=Math.max(4,Math.min(w-30,$)),v<4&&(v=u[1]+8),v=Math.min(x-30,v),d`<div
        class="badge ${p} ${h==="left"?"on-robot":""}"
        style="left:${$}px;top:${v}px"
        role="img"
        aria-label=${e[p]}
        title=${e[p]}
      >
        ${_}
      </div>`},n=this._view.entityScreen("robot_position"),r=this._view.entityScreen("charger_location"),o=this._robotBadge(),a=this._dockBadge();return d`${n&&o?i(o,n,"left"):f}${r&&a?i(a,r,"right"):f}`}_iconRooms(){if(!this._config?.room_icons)return[];let t=this._info?.area_icons??{};return Object.keys(this._state?.segments??{}).filter(e=>t[e])}_renderRoomIcons(){let t=this._iconRooms();if(!t.length||!this._view||!this._layout)return f;let e=this._info.area_icons,i=this._mode==="rooms"?this._selected:[];return this._view.labelSpots().filter(n=>t.includes(n.id)).map(n=>{let r=i.indexOf(n.id);return d`<div class="room-icon" style="left:${n.x}px;top:${n.y}px" role="img" aria-label=${this._roomName(n.id)} title=${this._roomName(n.id)}>
          <ha-icon icon=${e[n.id]}></ha-icon>
          ${r>=0?d`<span class="room-order">${r+1}</span>`:f}
        </div>`})}_renderLegend(){let t=this._view?.features()??[],e={no_go_area:"No-go zone",no_mop_area:"No-mop zone",virtual_wall:"Virtual wall",carpet:"Carpet",ramp:"Ramp",threshold:"Threshold",curtain:"Curtain",obstacle:"Obstacle"};return d`<div class="legend">
      ${t.map(i=>d`<span><i class="sw ${i}"></i>${e[i]}</span>`)}
    </div>`}_camera(){let t=this._config?.camera_entity;if(!t||!this.hass)return{ok:!1,missing:!1};let e=this.hass.states[t];return!e||e.state==="unavailable"?{ok:!1,missing:!0}:{ok:!0,missing:!1,stateObj:e}}_renderNoVideo(t){return d`<div class="cam no-video">
      <ha-icon icon="mdi:video-off-outline"></ha-icon>
      <span>${t?"Camera unavailable":"No camera"}</span>
      <small>${t?"You can still drive with the joystick":"Add one in the card settings, or just drive"}</small>
    </div>`}_renderCamera(t){if(customElements.get("ha-camera-stream"))return d`<ha-camera-stream class="cam" .hass=${this.hass} .stateObj=${t} muted allow-exoplayer></ha-camera-stream>`;let e=t.attributes?.entity_picture;return e?d`<img class="cam" alt="Camera ${t.attributes?.friendly_name??""}" src=${`${e}&t=${Math.floor(Date.now()/5e3)}`} />`:d`<div class="msg">No picture from the camera</div>`}_label(t,e){let i=this._lastLabel[t];i!==void 0&&i!==e&&(this._animUntil[t]=Date.now()+400),this._lastLabel[t]=e;let n=Date.now()<(this._animUntil[t]??0);return ge(e,d`<span class="start-label ${n?"anim":""}">${e}</span>`)}async _dockFromDrive(){this._stickEnd(),this._docking=!0;try{await this._manual("dock")}finally{this._docking=!1}}get _driving(){return this._state?.status==="manual_control"}_driveStatus(){if(!this._info?.manual_control)return"Not supported by this robot";if(!this._driving)return this._state?.status==="docked"?"Docked":Tt(this._state?.status??null);let[t,e]=this._knob;return Math.hypot(t,e)<.15?"Ready":Math.abs(e)>=Math.abs(t)?e<0?"Moving forward":"Moving back":t>0?"Turning right":"Turning left"}async _manual(t,e=0,i=0){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/manual",entry_id:this._info.entry_id,action:t,velocity:e,angle:i})}catch(n){t!=="move"&&this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${n?.message??n}`},bubbles:!0,composed:!0}))}}_sendStick(){let[t,e]=this._knob;this._manual("move",Math.round(-e*this._speed*100)/100,Math.round(t*120))}_stickPos(t){let e=t.currentTarget.getBoundingClientRect(),i=(t.clientX-e.left-e.width/2)/(e.width/2-20),n=(t.clientY-e.top-e.height/2)/(e.height/2-20),r=Math.hypot(i,n);r>1&&([i,n]=[i/r,n/r]),this._knob=[i,n]}_renderJoystick(){let t=this._barH||150,e=t-24,i=Math.round(e*.34),n=e/2-i/2-4,[r,o]=this._knob,a=this._driving;return d`<div class="joy-panel" style="height:${t}px">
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
          style="width:${i}px;height:${i}px;transform:translate(${r*n}px, ${o*n}px)"
        ></div>
      </div>
      <div class="joy-side">
        <div class="joy-hint">${a?"Drag to drive. Stops when you let go.":"Tap Drive to take control."}</div>
        <div class="seg inner small ${a?"":"dim"}">
          ${[["Slow",.4],["Normal",.7],["Fast",1]].map(([p,u])=>d`<button class=${this._speed===u?"on":""} @click=${()=>this._speed=u}>${p}</button>`)}
        </div>
        <button
          class="start"
          ?disabled=${this._docking}
          @click=${async()=>{a?await this._dockFromDrive():await this._manual("enable")}}
        >
          ${this._label("joy",this._docking?"Docking\u2026":a?"Back to dock":"Drive")}
        </button>
      </div>
    </div>`}_setMode(t){this._mode=t,this._draft=null}_summary(){return this._mode==="zone"?this._zones.length?[`${this._zones.length} zone${this._zones.length>1?"s":""}`,"drag a zone to move it, its corners to resize"]:["No zone yet","tap Add zone, or drag on the map with a mouse"]:this._mode==="goto"?this._target?["Go to point","tap to move the pin"]:["Go to point","tap the map to place a pin"]:this._selected.length?[`${this._selected.length} room${this._selected.length>1?"s":""}`,this._selected.map(t=>this._roomName(t)).join(" \u2192 ")]:["Whole home","or tap rooms on the map"]}_renderStartBar(){let t=this._state,e=t.presets[Ct],i=e?Fe.filter(v=>e.options.includes(v)):[],[n,r]=this._summary(),o="Start";this._running?o="Pause":t.status==="paused"?o="Resume":this._mode==="goto"&&(o="Go");let a=this._running||t.status==="paused",p=o!=="Start"&&o!=="Go"?!0:this._mode==="zone"?this._zones.length>0:this._mode==="goto"?!!this._target:!0,u=t.presets[zt],h=t.presets[Wt],_=(u?.options??[]).filter(v=>v!=="off"),w=i.length<=1&&_.length>1&&_.length<=4,x=t.attachments?.mop,$=[u&&this._fan&&!w?`${N(this._fan)} suction`:null,h&&this._water&&this._op!=="vacuum"&&x!==!1?`${N(this._water)} water`:null,`${this._iterations}\xD7`].filter(Boolean).join(" \xB7 ");return d`
      <div class="startbar">
        <div class="summary"><b>${n}</b><span>${r}</span>
          ${this._selected.length&&this._mode==="rooms"?d`<button class="text-btn" @click=${()=>this._selected=[]}>Clear</button>`:f}
          ${!i.length&&x!==void 0&&x!==null?d`<span class="mop-chip ${x?"on":""}" title=${x?"It mops as it vacuums":"It only vacuums"}>
                <ha-icon icon=${x?"mdi:water":"mdi:water-off-outline"}></ha-icon>${x?"Mop attached":"No mop"}
              </span>`:f}
        </div>
        <div class="row">
          ${i.length>1?d`<div class="seg inner">
                ${i.map(v=>d`<button class=${this._op===v?"on":""} @click=${()=>this._op=v}>${N(v)}</button>`)}
              </div>`:w?d`<div class="seg inner" aria-label="Suction">
                  ${_.map(v=>d`<button class=${this._fan===v?"on":""} title=${N(v)} @click=${()=>this._fan=v}>
                      ${Be[v]??N(v)}
                    </button>`)}
                </div>`:d`<div class="spacer"></div>`}
          <button class="start ${a?"with-stop":""}" ?disabled=${!p} @click=${this._start}>
            ${this._label("start",o)}
          </button>
          <div class="stop-wrap ${a?"show":""}" ?inert=${!a}>
            <button
              class="stop"
              aria-label=${this._state?.status==="returning"?"Stop":"Stop and go home"}
              title=${this._state?.status==="returning"?"Stop":"Stop and go home"}
              @click=${()=>this._send("operation",{operation:this._state?.status==="returning"?"STOP":"HOME"})}
            >
              <ha-icon icon="mdi:stop"></ha-icon>
            </button>
          </div>
        </div>
        <button class="options-toggle" aria-expanded=${this._optionsOpen?"true":"false"} @click=${()=>this._optionsOpen=!this._optionsOpen}>
          <span>${$}</span><b>${this._optionsOpen?"Hide":"Options"}</b>
        </button>
        <div class="options-wrap ${this._optionsOpen?"open":""}" ?inert=${!this._optionsOpen}>
          <div class="options">
              ${u&&!w?this._optRow("Suction",u.options,this._fan,v=>this._fan=v):f}
              ${h&&this._op!=="vacuum"?this._optRow("Water",h.options,this._water,v=>this._water=v):f}
              ${this._optRow("Passes",["1","2","3"],String(this._iterations),v=>this._iterations=Number(v),v=>`${v}\xD7`)}
              ${e?.options.includes("vacuum_then_mop")&&this._op==="vacuum_and_mop"?this._optRow("Order",["together","then"],this._thenMop?"then":"together",v=>this._thenMop=v==="then",v=>v==="then"?"Vacuum first, then mop":"Together"):f}
            </div>
        </div>
      </div>
    `}_optRow(t,e,i,n,r=N){return d`<div class="opt">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(o=>d`<button class=${i===o?"on":""} @click=${()=>n(o)}>${r(o)}</button>`)}
      </div>
    </div>`}_renderControls(){let t=(e,i,n,r=!0)=>r?d`<button class="ctl" @click=${n}><ha-icon icon=${e}></ha-icon><span>${i}</span></button>`:f;return d`<div class="controls">
      ${t("mdi:stop","Stop",()=>this._send("operation",{operation:"STOP"}))}
      ${t("mdi:home-import-outline","Dock",()=>this._send("operation",{operation:"HOME"}))}
      ${t("mdi:map-marker-question-outline","Locate",()=>this._send("locate"),this._has("LocateCapability"))}
      ${t("mdi:delete-empty-outline","Empty bin",()=>this._send("empty_dock"),this._has("AutoEmptyDockManualTriggerCapability"))}
    </div>`}_worstConsumable(){let e=Object.values(this._state.consumables).map(i=>({...i,pct:At(i)})).filter(i=>i.pct!=null).sort((i,n)=>i.pct-n.pct)[0];return!e||e.pct>=Pt?null:{name:e.name,pct:e.pct,bad:e.pct<=0}}_dockProblem(){let t=this._state?.dock_components??{},e=null;for(let[i,n]of ve){let[r,o]=ye[t[i]??""]??["","muted"];if(o==="bad")return{name:n,pct:0,bad:!0,text:`${n} ${r.toLowerCase()}`};o==="warn"&&!e&&(e={name:n,pct:0,bad:!1,text:`${n} not inserted`})}return e}_consChip(){let t=this._worstConsumable(),e=this._dockProblem(),i=e&&(e.bad||!t?.bad)?{...e}:t?{...t,text:""}:null;return i?i.text?d`<button class="cons-chip ${i.bad?"bad":"warn"}" title=${i.text} aria-label=${i.text} @click=${()=>this._moreOpen=!0}>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>${i.text}
      </button>`:d`<button
      class="cons-chip ${i.bad?"bad":"warn"}"
      title=${i.bad?`${i.name} needs replacing`:`${i.name} ${i.pct}% left`}
      aria-label=${i.bad?`${i.name} needs replacing`:`${i.name} ${i.pct}% left`}
      @click=${()=>this._moreOpen=!0}
    >
      <ha-icon icon="mdi:alert-circle-outline"></ha-icon>${i.name}
    </button>`:f}_renderTiles(){let t=this._state,i=Object.values(t.consumables).map(p=>({...p,pct:At(p)})).filter(p=>p.pct!=null).sort((p,u)=>p.pct-u.pct)[0],n="All good",r="";i&&i.pct<=0?(n=`${i.name}: replace`,r="bad"):i&&i.pct<Pt&&(n=`${i.name} ${i.pct}%`,r="warn");let o=this._has("AutoEmptyDockManualTriggerCapability")||!!t.dock_status,a=at(t.dock_status)??"Idle";return d`<div class="bottom-row">
      <button class="icon-btn" aria-label="Send to dock" title="Send to dock" ?disabled=${this._docking} @click=${()=>this._driving?this._dockFromDrive():this._send("operation",{operation:"HOME"})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      ${this._has("LocateCapability")?d`<button class="icon-btn" aria-label="Locate robot" title="Locate robot" @click=${()=>this._send("locate")}>
            <ha-icon icon="mdi:map-marker-question-outline"></ha-icon>
          </button>`:f}
      <span class="spacer"></span>
      <button class="icon-btn" aria-label="Dock, consumables and settings" title="Dock, consumables and settings" @click=${()=>this._moreOpen=!0}>
        <ha-icon icon="mdi:cog-outline"></ha-icon>
      </button>
    </div>`}_moreHint(){let t=this._state,i=Object.values(t.consumables).map(n=>({...n,pct:At(n)})).filter(n=>n.pct!=null).sort((n,r)=>n.pct-r.pct)[0];return i&&i.pct<=0?d`<span class="bad"><ha-icon icon="mdi:alert-circle"></ha-icon>${i.name} needs replacing</span>`:i&&i.pct<Pt?d`<span class="warn">${i.name} ${i.pct}%</span>`:at(t.dock_status)??""}_renderDockParts(){let t=this._state?.dock_components??{},e=ve.filter(([i])=>t[i]);return e.length?d`<div class="dock-parts">
      ${e.map(([i,n,r])=>{let[o,a]=ye[t[i]]??[t[i],"muted"];return d`<div class="dock-part lvl-${a}">
          <span class="dock-part-icon"><ha-icon icon=${r}></ha-icon></span>
          <span class="dock-part-text"><span>${n}</span><span class="dock-part-state">${o}</span></span>
          ${a==="bad"?d`<ha-icon class="cons-alert" icon="mdi:alert-circle" aria-hidden="true"></ha-icon>`:f}
        </div>`})}
    </div>`:f}_renderMore(){let t=this._state,e=[["CarpetModeControlCapability","Carpet boost"],["ObstacleAvoidanceControlCapability","Obstacle avoidance"],["PetObstacleAvoidanceControlCapability","Pet waste detection"],["KeyLockCapability","Child lock"]],i=Object.entries(t.consumables);return d`
      <div class="header">
        <div class="title"><div class="name">${this._info.name}</div><div class="sub">${Tt(t.status)}</div></div>
        <button class="close" aria-label="Close" @click=${()=>this._moreOpen=!1}><ha-icon icon="mdi:close"></ha-icon></button>
      </div>

      ${this._has("AutoEmptyDockManualTriggerCapability")||t.dock_status||Object.keys(t.dock_components??{}).length?d`<h3 id="sec-dock">Dock</h3>
            <div class="rowline"><span>Status</span><span class="muted">${at(t.dock_status)??"Idle"}</span></div>
            ${this._renderDockParts()}
            ${this._has("AutoEmptyDockManualTriggerCapability")?d`<div class="rowline"><span>Empty the dustbin now</span><button class="small-btn" @click=${()=>this._send("empty_dock")}>Empty</button></div>`:f}`:f}

      ${i.length?d`<h3 id="sec-consumables">Consumables</h3>
            ${i.map(([n,r])=>{let o=At(r),a=(r.value??1)<=0||o===0,p=o!=null?o<Pt:(r.value??0)<600,u=r.unit==="%"?`${r.value??"\u2013"}%`:o!=null?`${o}% \xB7 ${Et(r.value)}`:Et(r.value);return d`<div class="cons">
                <div class="cons-main">
                  <div class="cons-top">
                    <span>${r.name}</span>
                    ${a?d`<ha-icon class="cons-alert" icon="mdi:alert-circle" title="Needs replacing" aria-label="Needs replacing"></ha-icon>`:f}
                    <span class="cons-val ${a?"bad":p?"warn":"muted"}">${u}</span>
                  </div>
                  ${o!=null?d`<div class="bar"><div class=${p?"low":""} style="width:${Math.max(0,Math.min(100,o))}%"></div></div>`:f}
                </div>
                <button class="small-btn" @click=${()=>this._confirmReset(n,r.name)}>Reset</button>
              </div>`})}`:f}

      <h3 id="sec-settings">Robot settings</h3>
      ${t.carpet_sensor_mode?this._settingSeg("On carpets",t.carpet_sensor_mode.options,t.carpet_sensor_mode.value,n=>this._send("set_carpet_sensor_mode",{value:n})):f}
      ${e.filter(([n])=>n in t.toggles).map(([n,r])=>d`<div class="rowline">
            <span>${r}</span>
            <ha-switch .checked=${t.toggles[n]} @change=${o=>this._send("set_toggle",{capability:n,value:o.target.checked})}></ha-switch>
          </div>`)}
      ${t.volume!=null?d`<div class="rowline">
            <span>Volume</span>
            <input type="range" min="0" max="100" .value=${String(t.volume)} aria-label="Volume"
              @change=${n=>this._send("set_volume",{value:Number(n.target.value)})} />
          </div>`:f}
      ${t.total.count!=null?d`<h3>Totals</h3>
            <div class="stats">
              <div><span>Area</span><b>${t.total.area!=null?Math.round(t.total.area/1e4):"\u2013"} m²</b></div>
              <div><span>Cleanups</span><b>${t.total.count}</b></div>
              <div><span>Run time</span><b>${t.total.time!=null?Math.round(t.total.time/3600):"\u2013"} h</b></div>
            </div>`:f}
      ${this._info.has_rest?f:d`<p class="note">Mop washing and drying, wash temperature and more need the robot's address. Add it in the integration's settings.</p>`}
    `}_settingSeg(t,e,i,n){return d`<div class="rowline">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(r=>d`<button class=${i===r?"on":""} @click=${()=>n(r)}>${N(r)}</button>`)}
      </div>
    </div>`}_confirmReset(t,e){confirm(`Reset ${e}? Do this after replacing or cleaning it.`)&&this._send("reset_consumable",{consumable:t})}};X.properties={_docking:{state:!0},hass:{attribute:!1},_config:{state:!0},_info:{state:!0},_state:{state:!0},_map:{state:!0},_error:{state:!0},_mode:{state:!0},_selected:{state:!0},_zones:{state:!0},_draft:{state:!0},_target:{state:!0},_op:{state:!0},_fan:{state:!0},_water:{state:!0},_iterations:{state:!0},_thenMop:{state:!0},_optionsOpen:{state:!0},_moreOpen:{state:!0},_viewMode:{state:!0},_knob:{state:!0},_speed:{state:!0},_layout:{state:!0}},X.styles=j`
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
    canvas.fx-layer,
    canvas.robot-layer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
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
    }
    .badge.charging ha-icon {
      --mdc-icon-size: 16px;
      animation: zap 2.4s ease-in-out infinite;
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
    /* a small bolt that flickers on twice, like a spark, then glows softly */
    @keyframes zap {
      0%,
      100% {
        opacity: 0.55;
        transform: scale(0.9);
        filter: none;
      }
      8% {
        opacity: 1;
        transform: scale(1.15) rotate(-6deg);
        filter: drop-shadow(0 0 3px currentColor);
      }
      13% {
        opacity: 0.45;
        transform: scale(0.95);
      }
      18% {
        opacity: 1;
        transform: scale(1.1) rotate(4deg);
        filter: drop-shadow(0 0 4px currentColor);
      }
      40% {
        opacity: 0.85;
        transform: scale(1);
        filter: drop-shadow(0 0 1px currentColor);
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
      /* one line, kept even with nothing to explain, so every card has the same gap; a long legend
         scrolls sideways instead of making the card taller */
      flex-wrap: nowrap;
      height: 14px;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      white-space: nowrap;
      gap: 4px 14px;
      margin-top: -4px;
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .legend::-webkit-scrollbar {
      display: none;
    }
    .legend span {
      flex: none;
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
    .summary span.mop-chip {
      flex: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      align-self: center;
      padding: 2px 8px 2px 6px;
      border-radius: 999px;
      background: var(--mvh-fill);
      font-size: 11px;
      overflow: visible;
    }
    .mop-chip ha-icon {
      --mdc-icon-size: 14px;
    }
    .mop-chip.on ha-icon {
      color: var(--primary-color);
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
      min-width: 0; /* shrink on a narrow phone rather than push Start off the card */
    }
    .row .seg {
      gap: 2px;
    }
    .row .seg button {
      flex: 1 1 auto;
      min-width: 0;
      padding: 0 3px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .row .start {
      flex: none;
    }
    .row .start.with-stop {
      min-width: 80px; /* room for Stop beside it */
      padding: 0 12px;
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
    .dock-parts {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      margin: 4px 0 8px;
    }
    .dock-part {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      min-width: 0;
    }
    .dock-part-icon {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      --mdc-icon-size: 20px;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .dock-part-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
      font-size: 14px;
    }
    .dock-part-state {
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }
    .dock-part.lvl-ok .dock-part-state {
      color: var(--success-color, #43a047);
    }
    .dock-part.lvl-ok .dock-part-icon {
      color: var(--success-color, #43a047);
      background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent);
    }
    .dock-part.lvl-warn .dock-part-state,
    .dock-part.lvl-warn .dock-part-icon {
      color: var(--warning-color, #ffa600);
    }
    .dock-part.lvl-warn .dock-part-icon {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
    }
    .dock-part.lvl-bad .dock-part-state,
    .dock-part.lvl-bad .dock-part-icon {
      color: var(--error-color, #db4437);
    }
    .dock-part.lvl-bad .dock-part-icon {
      background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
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
      max-width: 150px;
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
      flex: none; /* never squeezed away by a full row (four suction choices and Pause) */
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
  `;var Pt=15,ve=[["water_tank_clean","Clean water","mdi:water"],["water_tank_dirty","Dirty water","mdi:water-outline"],["detergent","Detergent","mdi:bottle-tonic-outline"],["dustbag","Dust bag","mdi:delete-variant"]],ye={ok:["OK","ok"],empty:["Empty","bad"],full:["Full","bad"],missing:["Not inserted","warn"],unknown:["Unknown","muted"]};function At(c){return c.value==null?null:c.unit==="%"?Math.max(0,Math.round(c.value)):c.max?Math.max(0,Math.min(100,Math.round(c.value/c.max*100))):null}function Ke(c,s){let t=Math.max(10,Math.min(100,Math.round(c/10)*10));return s==="charging"?t===100?"mdi:battery-charging-100":`mdi:battery-charging-${t}`:t===100?"mdi:battery":`mdi:battery-${t}`}var Xe={robot:"Robot",title:"Title (optional)",rotate:"Rotate map",mirror_x:"Mirror left\u2013right",mirror_y:"Mirror up\u2013down",animations:"Animations: status badges, gliding robot, room glow, sparkles and bubbles",seasonal_decor:"Seasonal decor",map_shape:"Map size",room_icons:"Show rooms as their Home Assistant area icon instead of their name",camera_entity:"Camera (optional, adds a camera view with a joystick)"},J=class extends O{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return d``;let t=[{name:"robot",selector:{select:{mode:"dropdown",options:this._robots.map(e=>({value:e.entry_id,label:e.name}))}}},{name:"title",selector:{text:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:[{value:"0",label:"No rotation"},{value:"90",label:"90\xB0 clockwise"},{value:"180",label:"180\xB0"},{value:"270",label:"90\xB0 counter-clockwise"}]}}},{type:"grid",name:"",schema:[{name:"mirror_x",selector:{boolean:{}}},{name:"mirror_y",selector:{boolean:{}}}]},{name:"map_shape",selector:{select:{mode:"dropdown",options:[{value:"same",label:"Same on every card"},{value:"fit",label:"Fit this map's shape"}]}}},{name:"camera_entity",selector:{entity:{domain:"camera"}}},{name:"animations",selector:{boolean:{}}},{name:"seasonal_decor",selector:{boolean:{}}},{name:"room_icons",selector:{boolean:{}}}];return d`
      <ha-form
        .hass=${this.hass}
        .data=${{...this._config,rotate:String(this._config.rotate??0),animations:this._config.animations!==!1,seasonal_decor:this._config.seasonal_decor!==!1,map_shape:this._config.map_shape??"same"}}
        .schema=${t}
        .computeLabel=${e=>Xe[e.name]??e.name}
        @value-changed=${this._changed}
      ></ha-form>
      ${this._robots.length===0?d`<p>No robots found. Set one up under Settings › Devices & services › Add integration › MQTT Vacuum Hub.</p>`:""}
    `}_changed(t){let e={...t.detail.value},i=Number(e.rotate)||0;i?e.rotate=i:delete e.rotate;for(let r of["title","mirror_x","mirror_y","camera_entity","room_icons"])e[r]||delete e[r];e.animations!==!1&&delete e.animations,e.seasonal_decor!==!1&&delete e.seasonal_decor,e.map_shape!=="fit"&&delete e.map_shape;let n=e;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:n},bubbles:!0,composed:!0}))}};J.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}},J.styles=j`
    p {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `;var pt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],ke=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],lt="var(--secondary-text-color, #9e9e9e)",xe=["var(--primary-color)","#ffb74d","#ce93d8","#81c784","#4db6ac","#f06292","#a1887f","#90a4ae"],Rt={planned:"Planned",done:"Done",partial:"Done, some rooms missed",missed:"Missed",skipped:"Skipped",moved:"Moved to the next day",waiting:"Waiting",running:"Cleaning now",paused:"Paused, someone came home",stopped:"Stopped",error:"Error",off:"Off, auto cleaning is off"},Je=[["resume","Pause, dock, and finish later","Goes home now. When everyone has left again it cleans only the rooms that are left."],["finish","Finish this room, then dock","The rest is cleaned next time the house is empty."],["restart","Stop, dock, and start over later","Runs the whole plan again once the house is empty."],["ignore","Keep cleaning","People at home only matter for starting."]],Ge={vacuum:"Vacuum",mop:"Mop",vacuum_and_mop:"Vacuum and mop",vacuum_then_mop:"Vacuum, then mop"},we=c=>Ge[c]??N(c),$e=["vacuum","mop","vacuum_and_mop","vacuum_then_mop"],Ze=(c,s)=>($e.indexOf(c)+1||99)-($e.indexOf(s)+1||99),Qe=[["reminder","Reminder on cleaning days","So floors can be cleared before it starts"],["start","Cleaning started","When the robot leaves the dock"],["end","Cleaning finished or stopped","Also if it stops with an error"]];function G(c){let[s,t,e]=c.split("-").map(Number);return new Date(s,t-1,e)}function ct(c,s){let t=G(c),e=`${pt[(t.getDay()+6)%7]} ${t.getDate()} ${ke[t.getMonth()]}`;if(s&&c===s)return`Today, ${e}`;if(s){let i=G(s);if(i.setDate(i.getDate()+1),i.getTime()===t.getTime())return`Tomorrow, ${e}`}return e}function dt(c){return JSON.parse(JSON.stringify(c))}function ti(c){let s=c.replace(/^notify\./,"");return s==="persistent_notification"?"HA notification":s.replace(/^mobile_app_/,"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase())}var Z=class extends O{constructor(){super(...arguments);this._filter="all";this._dialog="";this._confirmDelete=!1;this._busy="";this._saveState="";this._saving=!1;this._saveAgain=!1;this._dirty=!1;this._createdHere=!1;this._savedJson="";this._sentResume="";this._resumeOpen=!1}static getConfigElement(){return document.createElement("mqtt-schedule-card-editor")}static getStubConfig(){return{weeks:3}}setConfig(t){this._config={weeks:3,...t},this._unsub&&(this._unsubscribe(),this.isConnected&&this._subscribe())}getCardSize(){return 8}getGridOptions(){return{columns:12,min_columns:6}}connectedCallback(){super.connectedCallback(),this.hass&&!this._unsub&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe()}willUpdate(t){t.has("hass")&&this.hass&&!this._unsub&&this.isConnected&&this._subscribe()}updated(){let t=this.renderRoot.querySelector("dialog");t&&this._dialog&&!t.open&&(t.classList.remove("closing"),t.showModal())}_subscribe(){this.hass&&(this._unsub=this.hass.connection.subscribeMessage(t=>{this._data=t,this._error=void 0},{type:"mqtt_vacuum_hub/schedule/subscribe",weeks:this._config?.weeks??3}),this._unsub.catch(t=>{this._error=t?.message??String(t),this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}async _ws(t,e=""){if(this.hass){this._busy=e;try{return await this.hass.callWS({...t,type:`mqtt_vacuum_hub/schedule/${t.type}`})}finally{this._busy=""}}}_tomorrow(){let t=G(this._data.today);return t.setDate(t.getDate()+1),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}_setResume(t){let e=t.value;!e||e<this._tomorrow()||e===this._data?.auto_resume||e===this._sentResume||(this._sentResume=e,this._ws({type:"auto",on:!1,resume:e}).catch(i=>this._toast(i.message??String(i))))}_toast(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}get _robots(){let t=this._data?.robots??[],e=this._config?.robots;return e?.length?t.filter(i=>e.includes(i.entry_id)):t}get _plans(){let t=new Set(this._robots.map(e=>e.entry_id));return(this._data?.plans??[]).filter(e=>this._robotsOf(e).some(i=>t.has(i)))}_color(t){if(t.startsWith("manual:"))return lt;let e=(this._data?.plans??[]).findIndex(i=>i.id===t);return xe[(e<0?0:e)%xe.length]}_robot(t){return this._data?.robots.find(e=>e.entry_id===t)}_robotsOf(t){return t.robots?.length?t.robots:t.robot?[t.robot]:[]}_roomName(t){let[e,i]=t.includes("/")?t.split("/",2):["",t];return this._robot(e)?.rooms[i]??`Room ${i}`}_roomNames(t,e){let i=e??t.rooms;return i.length?i.map(n=>this._roomName(n.includes("/")?n:`${t.robot}/${n}`)).join(", "):"Whole home"}_rule(t,e=!0){let i=[],n=t.repeat;return n.type==="interval"?i.push(n.every===1?"Every day":`Every ${n.every} days`):i.push(n.days.length===7?"Every day":n.days.map(r=>pt[r]).join(", ")),t.mode.operation_mode&&i.push(we(t.mode.operation_mode)),i.push(this._roomNames(t)),e&&t.presence.only_when_away&&i.push("when nobody's home"),i.filter(Boolean).join(" \xB7 ")}_shortNext(t){if(!t.enabled)return{text:"Off",warn:!1};if(!this._data?.auto)return{text:"Paused",warn:!0};let e=t.today,i=t.next?ct(t.next,this._data.today):"",n=/^(Today|Tomorrow)\b/.exec(i)?.[1],r=t.next?`${n??`Next ${i}`}${t.skip_next?" (skipped)":""}`:"Nothing planned";return e?.state==="running"?{text:"Cleaning now",warn:!1}:e?.state==="paused"?{text:"Today: paused",warn:!0}:e?.state==="waiting"?t.presence.only_when_away&&this._peopleHome(t).length>0?{text:"Today: waiting",warn:!0}:{text:`Today ${t.window.start}\u2013${t.window.end}`,warn:!1}:e&&["done","partial","skipped","missed","moved","error"].includes(e.state)?{text:`${e.state==="done"?"Done today":e.state==="moved"?"Moved":`Today: ${Rt[e.state]?.toLowerCase()}`} \xB7 ${r}`,warn:["partial","missed","error"].includes(e.state)}:{text:r,warn:!1}}_nextText(t){if(!t.enabled)return"Off";if(!this._data?.auto)return"Paused, auto cleaning is off";let e=t.today;if(e?.state==="running")return"Cleaning now";if(e?.state==="paused")return"Paused, continues when the house is empty";if(e?.state==="waiting")return t.presence.only_when_away&&this._peopleHome(t).length>0?`Today, waiting for an empty house until ${t.window.end}`:`Today, ${t.window.start}\u2013${t.window.end}`;let i=e&&["done","partial","skipped","missed","moved","error"].includes(e.state)?`Today: ${Rt[e.state]?.toLowerCase()} \xB7 `:"";return t.next?`${i}Next: ${ct(t.next,this._data.today)}${t.skip_next?" (next one skipped)":""}`:`${i}Nothing planned`}_persons(){return Object.keys(this.hass?.states??{}).filter(t=>t.startsWith("person.")).sort()}_planPeople(t){return t.presence.people?.length?t.presence.people:this._persons()}_peopleHome(t){return this.hass?this._planPeople(t).filter(e=>this.hass.states[e]?.state==="home").map(e=>String(this.hass.states[e]?.attributes.friendly_name??e)):[]}render(){if(!this._config||!this.hass)return f;if(this._error)return d`<ha-card><div class="msg">Couldn't load the schedule: ${this._error}<br />Is MQTT Vacuum Hub installed and set up?</div></ha-card>`;if(!this._data)return d`<ha-card><div class="msg">Loading…</div></ha-card>`;if(!this._data.robots.length)return d`<ha-card><div class="msg">No robots yet. Add one under Settings → Devices & services.</div></ha-card>`;let e=this._plans,i=e.filter(r=>r.enabled).length,n=this._robots;return d`
      <ha-card>
        <div class="header">
          <div class="icon"><ha-icon icon="mdi:calendar-clock"></ha-icon></div>
          <div class="title">
            <div class="name">${this._config.title||"Cleaning schedule"}</div>
            <div class="sub">
              ${n.length>1?`${n.length} vacuums \xB7 `:""}${e.length?`${i} of ${e.length} plan${e.length===1?"":"s"} on`:"No plans yet"}
            </div>
          </div>
          <button class="square" aria-label="New plan" title="New plan" @click=${()=>this._newPlan()}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </div>

        ${this._renderAuto()} ${this._renderToday()}
        ${n.length>1?d`<div class="chips">
              ${[["all","All vacuums"],...n.map(r=>[r.entry_id,r.name])].map(([r,o])=>d`<button class="chip ${this._filter===r?"on":""}" aria-pressed=${this._filter===r} @click=${()=>this._filter=r}>
                    ${o}
                  </button>`)}
            </div>`:f}
        ${this._renderCalendar()}
        <hr class="divider" />
        ${this._renderPlans()}
      </ha-card>
      ${this._renderDialog()}
    `}_renderAuto(){let t=this._data,e=t.auto?"On":t.auto_resume?`Off until ${ct(t.auto_resume,t.today)}`:"Off",i=!t.auto&&this._resumeOpen;return d`
      <div class="auto ${t.auto?"":"off"}">
        <div class="grow auto-text">
          <span class="row-title">Auto cleaning</span>
          ${t.auto?d`<span class="row-sub">· ${e}</span>`:d`<button
                class="row-sub link"
                aria-expanded=${i?"true":"false"}
                @click=${()=>this._resumeOpen=!this._resumeOpen}
              >
                · ${e}<ha-icon icon=${i?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
              </button>`}
        </div>
        <ha-switch
          aria-label="Auto cleaning"
          .checked=${t.auto}
          @change=${n=>{let r=n.target.checked;this._resumeOpen=!r,this._ws({type:"auto",on:r})}}
        ></ha-switch>
      </div>
      ${i?d`<div class="resume">
            <label for="resume">Turn back on automatically</label>
            <input
              id="resume"
              type="date"
              min=${this._tomorrow()}
              .value=${t.auto_resume??""}
              @change=${n=>this._setResume(n.target)}
              @blur=${n=>this._setResume(n.target)}
            />
            ${t.auto_resume?d`<button class="small" @click=${()=>this._ws({type:"auto",on:!1,resume:null})}>No date</button>`:f}
          </div>`:f}
    `}_renderToday(){if(!this._data.auto)return f;let e=this._plans,i=e.find(u=>u.today?.state==="running");if(i)return d`<div class="banner info">
        <ha-icon icon="mdi:robot-vacuum"></ha-icon>
        <div class="grow">
          <div class="banner-title">Cleaning now: ${i.name}</div>
          <div class="banner-sub">${this._robotNames(i)} · ${this._roomNames(i,i.today?.rooms??null)}</div>
        </div>
      </div>`;let n=e.find(u=>u.today?.state==="paused"),r=e.find(u=>u.today?.state==="waiting"&&u.presence.only_when_away&&this._peopleHome(u).length),o=n??r;if(!o)return f;let a=this._peopleHome(o),p=a.length?`${a.join(" and ")} ${a.length===1?"is":"are"} home. `:"";return d`<div class="banner warn">
      <ha-icon icon="mdi:account-multiple-outline"></ha-icon>
      <div class="grow">
        <div class="banner-title">${n?"Paused: someone came home":"Today: waiting for an empty house"}</div>
        <div class="banner-sub">
          ${p}"${o.name}" ${n?"continues":"starts"} when everyone has left, until ${o.window.end}.
        </div>
      </div>
    </div>`}_visible(t){if(t.manual)return this._robots.some(n=>n.entry_id===t.robot)&&(this._filter==="all"||this._filter===t.robot);let e=this._plans.find(i=>i.id===t.plan);return e?this._filter==="all"||this._robotsOf(e).includes(this._filter):!1}_renderMark(t){let e=this._color(t.plan);if(t.status==="missed"||t.status==="error")return d`<ha-icon class="mark-icon" icon="mdi:alert" style="color:var(--warning-color, #ffa600)"></ha-icon>`;if(t.status==="partial")return d`<span class="dot" style="border-color:var(--warning-color, #ffa600);background:${e};opacity:.75"></span>`;if(t.status==="moved")return d`<ha-icon class="mark-icon" icon="mdi:arrow-right" style="color:${e}"></ha-icon>`;let i=["skipped","off","paused","stopped"].includes(t.status),n=t.status==="done",r=t.status==="running";return d`<span
      class="dot ${r?"pulse":""}"
      style="border-color:${e};background:${i?"transparent":e};opacity:${n?.45:1}"
    ></span>`}_renderCalendar(){let t=this._data,e=this._day??t.today,n=(t.calendar.find(r=>r.date===e)?.items??[]).filter(r=>this._visible(r));return d`
      <div class="cal ${t.auto?"":"dim"}">
        <div class="grid">
          ${pt.map(r=>d`<span class="wd">${r}</span>`)}
          ${t.calendar.map(r=>{let o=r.date<t.today,a=r.items.filter(p=>this._visible(p));return d`<button
              class="day ${r.date===e?"sel":""} ${r.date===t.today?"today":""} ${o?"past":""}"
              aria-label=${ct(r.date)}
              aria-pressed=${r.date===e}
              @click=${()=>this._day=r.date}
            >
              <span class="num">${G(r.date).getDate()}</span>
              <span class="marks">${a.slice(0,4).map(p=>this._renderMark(p))}</span>
            </button>`})}
        </div>
        <div class="legend">
          <span><span class="dot" style="background:var(--primary-color);border-color:var(--primary-color)"></span>Planned</span>
          <span><span class="dot" style="background:var(--primary-color);border-color:var(--primary-color);opacity:.45"></span>Done</span>
          <span><span class="dot" style="border-color:var(--primary-color)"></span>Skipped</span>
          <span><span class="dot" style="background:var(--primary-color);border-color:var(--warning-color, #ffa600);opacity:.75"></span>Rooms missed</span>
          <span><ha-icon class="mark-icon" icon="mdi:arrow-right"></ha-icon>Moved</span>
          <span><ha-icon class="mark-icon" icon="mdi:alert" style="color:var(--warning-color, #ffa600)"></ha-icon>Missed</span>
          <span><span class="dot" style="background:${lt};border-color:${lt}"></span>By hand</span>
        </div>
        <div class="dayinfo">
          <div class="dayinfo-title">${ct(e,t.today)}</div>
          ${n.length?n.map(r=>{if(r.manual)return this._renderManualItem(r);let o=this._plans.find(x=>x.id===r.plan),a=["missed","error","partial"].includes(r.status),p=r.status==="skipped"&&(r.by_you||r.detail==="Skipped by you"),u=r.status==="moved"&&(r.by_you||r.detail==="Postponed by you"),h=e>=t.today&&["planned","waiting","paused"].includes(r.status),_=h||e>=t.today&&p,w=h||e>=t.today&&u;return d`<div class="item">
                  <span class="dot solid" style="background:${this._color(r.plan)};border-color:${this._color(r.plan)}"></span>
                  <span class="grow">
                    <span class="item-name">${o.name}</span>
                    ${this._robotTag(o)}
                  </span>
                  ${r.status==="planned"?r.detail?d`<span class="st"><small>${r.detail}</small></span>`:f:d`<span class="st ${a?"bad":r.status==="done"?"ok":""}" title=${r.detail??""}
                        >${u?"Postponed":Rt[r.status]??r.status}${r.detail&&!p&&!u?d`<br /><small>${r.detail}</small>`:f}</span
                      >`}
                  ${_?d`<button
                        class="small ${p?"on":""}"
                        ?disabled=${this._busy===`skip:${r.plan}`}
                        @click=${()=>this._skipDay(r.plan,e,!p)}
                      >
                        ${p?"Undo skip":"Skip"}
                      </button>`:f}
                  ${w?d`<button
                        class="small ${u?"on":""}"
                        title=${u?"Clean on this day after all":"Move this clean to the next day"}
                        ?disabled=${this._busy===`postpone:${r.plan}`}
                        @click=${()=>this._postponeDay(r.plan,e,!u)}
                      >
                        ${u?"Undo postpone":"Postpone"}
                      </button>`:f}
                </div>`}):d`<div class="item muted">
                <span class="grow">Nothing planned</span>
              </div>`}
        </div>
      </div>
    `}_renderPlans(){let t=this._plans.filter(e=>this._filter==="all"||this._robotsOf(e).includes(this._filter));return t.length?d`<div class="plans">
      ${t.map(e=>{let i=this._shortNext(e),n=this._robotNames(e);return d`<div class="plan ${e.enabled&&this._data.auto?"":"dim"}">
          <span class="dot solid plan-dot" style="background:${this._color(e.id)};border-color:${this._color(e.id)}"></span>
          <button class="plan-main" @click=${()=>this._edit(e)} aria-label="Edit ${e.name}">
            <div class="plan-name">${e.name}</div>
            <div class="plan-rule">
              ${e.presence.only_when_away?d`<ha-icon icon="mdi:home-export-outline" title="Only when nobody's home"></ha-icon>`:f}
              <span>${this._rule(e,!1)}</span>
            </div>
            <div class="plan-next">
              <span class=${i.warn?"warn":""}>${i.text}</span>
              ${n?d`<span class="sep">·</span><span class="robots">${n}</span>`:f}
            </div>
          </button>
          <div class="plan-side">
            <ha-switch
              aria-label="${e.name} on"
              .checked=${e.enabled}
              @change=${r=>this._ws({type:"enable",plan_id:e.id,enabled:r.target.checked})}
            ></ha-switch>
            <button
              class="small"
              ?disabled=${this._busy===e.id||e.today?.state==="running"}
              @click=${()=>this._runNow(e)}
            >
              Run now
            </button>
          </div>
        </div>`})}
    </div>`:d`<button class="empty" @click=${()=>this._newPlan()}>
        <ha-icon icon="mdi:calendar-plus"></ha-icon>
        <span>Add your first plan</span>
      </button>`}_robotNames(t){let e=this._data?.robots?.length??0;if(e>1&&this._robotsOf(t).length>=e)return"All robots";let i=this._robotsOf(t).map(n=>this._robot(n)?.name).filter(Boolean);return i.length<2?i[0]??"":`${i.slice(0,-1).join(", ")} and ${i[i.length-1]}`}_renderManualItem(t){let e=t.robot?this._robot(t.robot):void 0,i=t.status==="error"||t.status==="partial";return d`<div class="item">
      <span class="dot solid" style="background:${lt};border-color:${lt}"></span>
      <span class="grow">
        <span class="item-name">Started by hand</span>
        ${e&&this._robots.length>1?d`<span class="robot-tag"><ha-icon icon="mdi:robot-vacuum"></ha-icon>${e.name}</span>`:f}
      </span>
      <span class="st ${i?"bad":t.status==="done"?"ok":""}"
        >${Rt[t.status]??t.status}${t.detail?d`<br /><small>${t.detail}</small>`:f}</span
      >
    </div>`}_robotTag(t){let e=this._robotNames(t);return e?d`<span class="robot-tag"><ha-icon icon="mdi:robot-vacuum"></ha-icon>${e}</span>`:f}async _skipDay(t,e,i){try{await this._ws({type:"skip_day",plan_id:t,date:e,skip:i},`skip:${t}`)}catch(n){this._toast(n.message??String(n))}}async _postponeDay(t,e,i){try{await this._ws({type:"postpone_day",plan_id:t,date:e,postpone:i},`postpone:${t}`)}catch(n){this._toast(n.message??String(n))}}async _runNow(t){try{await this._ws({type:"run_now",plan_id:t.id},t.id),this._toast(`Started "${t.name}"`)}catch(e){this._toast(e.message??String(e))}}_newPlan(){if(!this._data)return;let t=this._filter!=="all"?this._filter:this._robots[0]?.entry_id,e=dt(this._data.new_plan);e.robot=t??e.robot,e.robots=e.robot?[e.robot]:[],e.repeat.start=this._data.today,(this._robot(e.robot)?.modes??[]).includes("vacuum")&&(e.mode.operation_mode="vacuum"),e.id="",e.name="",this._draft=this._complete(e),this._open("edit")}_edit(t){let{next:e,today:i,...n}=t;this._draft=this._complete(dt(n)),this._open("edit"),this._savedJson=JSON.stringify(this._draft)}_open(t){this._saveState="",this._dirty=!1,this._createdHere=!1,this._savedJson="",this._draftErr=void 0,this._confirmDelete=!1,this._dialog=t}_unsaved(){return!!this._draft&&!this._draft.id}async _add(){this._dirty=!0,await this._autosave(),this._saveState==="saved"&&this._close()}_close(){this._dirty&&!this._unsaved()&&this._autosave();let t=this.renderRoot.querySelector("dialog");if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches){t?.close(),this._dialog="";return}t.classList.add("closing");let e=!1,i=()=>{e||(e=!0,t.classList.remove("closing"),t.close(),this._dialog="")};t.addEventListener("animationend",i,{once:!0}),setTimeout(i,400)}_queueSave(){this._dirty=!0,window.clearTimeout(this._saveTimer),!this._unsaved()&&(this._saveTimer=window.setTimeout(()=>void this._autosave(),600))}async _autosave(){if(window.clearTimeout(this._saveTimer),!this._draft||!this.hass||!this._dirty)return;if(this._saving){this._saveAgain=!0;return}this._saving=!0,this._dirty=!1,this._saveState="saving";let t=dt(this._draft),e=!t.id,i=JSON.stringify(t);if(!e&&i===this._savedJson){this._saving=!1,this._saveState=this._saveState==="saving"?"saved":this._saveState;return}e&&delete t.id,t.name.trim()||(t.name=this._roomNames(t));try{let n=await this.hass.callWS({type:"mqtt_vacuum_hub/schedule/save",plan:t});e&&n?.id&&this._draft&&(this._draft={...this._draft,id:n.id},this._createdHere=!0),this._draftErr=void 0,this._saveState="saved",this._savedJson=JSON.stringify(this._draft)}catch(n){this._draftErr=n.message??String(n),this._saveState="error",this._dirty=!0}finally{this._saving=!1}this._saveAgain&&(this._saveAgain=!1,this._dirty=!0,await this._autosave())}async _delete(){if(window.clearTimeout(this._saveTimer),!(this._createdHere||!this._draft?.id)&&!this._confirmDelete){this._confirmDelete=!0;return}for(this._dirty=!1,this._saveAgain=!1;this._saving;)await new Promise(e=>setTimeout(e,50));this._draft?.id&&await this._ws({type:"delete",plan_id:this._draft.id}),this._close()}_complete(t){let e=this._data.new_plan,i={...dt(e),...t};i.repeat={...e.repeat,...t.repeat,days:t.repeat?.days??[]},i.mode={...e.mode,...t.mode},i.window={...e.window,...t.window},i.presence={...e.presence,...t.presence},i.robots=t.robots?.length?[...t.robots]:t.robot?[t.robot]:[],i.rooms=(t.rooms??[]).map(n=>n.includes("/")?n:`${i.robots[0]}/${n}`),i.notify={...e.notify,...t.notify};for(let n of Object.keys(e.notify))i.notify[n]={...e.notify[n],...t.notify?.[n],to:t.notify?.[n]?.to??[]};return i}_set(t){if(!this._draft)return;let e=dt(this._draft);t(e),this._draft=e,this._queueSave()}_renderDialog(){return this._dialog?d`<dialog
      @cancel=${t=>{t.preventDefault(),this._close()}}
      @click=${t=>t.target===t.currentTarget&&this._close()}
    >
      <div class="dialog-body">${this._renderEditor()}</div>
    </dialog>`:f}_saveText(){return this._unsaved()?this._saveState==="error"?"Not added yet":"Not added until you tap Add plan":{"":"Changes are saved as you go",saving:"Saving\u2026",saved:"Saved",error:"Not saved yet"}[this._saveState]}_dlgHeader(t,e){return d`<div class="dlg-header">
      <button class="close" aria-label="Close" @click=${()=>this._close()}><ha-icon icon="mdi:close"></ha-icon></button>
      <div class="grow">
        <div class="dlg-title">${t}</div>
        ${e?d`<div class="dlg-sub ${this._saveState}" role="status">${e}</div>`:f}
      </div>
    </div>`}_switchRow(t,e,i,n){return d`<label class="switch-row">
      <span class="grow">${t}${n?d`<small>${n}</small>`:f}</span>
      <ha-switch .checked=${e} @change=${r=>i(r.target.checked)}></ha-switch>
    </label>`}_seg(t,e,i){return d`<div class="seg">
      ${t.map(([n,r])=>d`<button class=${n===e?"on":""} aria-pressed=${n===e} @click=${()=>i(n)}>${r}</button>`)}
    </div>`}_select(t,e,i,n,r=N){return d`<label class="field">
      <span>${t}</span>
      <select @change=${o=>n(o.target.value||null)}>
        <option value="" ?selected=${!e}>Default</option>
        ${i.map(o=>d`<option value=${o} ?selected=${o===e}>${r(o)}</option>`)}
      </select>
    </label>`}_upcoming(t){let e=this._data.today,i=G(t.repeat.start||e),n=G(e),r=[],o=new Date(n);for(let a=0;a<60&&r.length<3;a++,o.setDate(o.getDate()+1)){let p;if(t.repeat.type==="weekly")p=t.repeat.days.includes((o.getDay()+6)%7);else{let u=Math.round((o.getTime()-i.getTime())/864e5);p=u>=0&&u%t.repeat.every===0}p&&r.push(`${pt[(o.getDay()+6)%7]} ${o.getDate()} ${ke[o.getMonth()]}`)}return r.length?`Next runs: ${r.join(", ")}`:""}_renderEditor(){let t=this._draft,e=this._robots,i=e.filter(l=>t.robots.includes(l.entry_id)),n=l=>[...new Set(i.flatMap(l))],r=n(l=>l.modes).sort(Ze),o=n(l=>l.fan_speeds),a=n(l=>l.water),p=l=>l.modes.some(m=>m.includes("mop"))||!l.modes.length&&l.water.length>0,u=i.filter(l=>!p(l)).map(l=>l.name),h=(t.mode.operation_mode??"").includes("mop"),_=l=>this._set(m=>{let b=m.robots.includes(l);b&&m.robots.length===1||(m.robots=b?m.robots.filter(y=>y!==l):[...m.robots,l],m.robot=m.robots[0],m.rooms=m.rooms.filter(y=>m.robots.includes(y.split("/")[0])))}),w=Object.keys(this.hass.services?.notify??{}).filter(l=>l!=="send_message").map(l=>`notify.${l}`).sort(),x=this._persons(),$=this._planPeople(t),v=l=>{let m=$.includes(l)?$.filter(b=>b!==l):[...$,l];m.length&&this._set(b=>b.presence.people=m.length===x.length?[]:m.sort())};return d`
      ${this._dlgHeader(t.id&&!this._createdHere?"Edit plan":"New plan",this._saveText())}

      <label class="field">
        <span>Name</span>
        <input .value=${t.name} placeholder="For example: Kitchen, mop" @input=${l=>this._set(m=>m.name=l.target.value)} />
      </label>
      ${e.length>1?d`<section>
            <h2>Vacuums</h2>
            <div class="chips">
              ${e.map(l=>{let m=t.robots.includes(l.entry_id);return d`<button class="chip ${m?"on":""}" aria-pressed=${m} @click=${()=>_(l.entry_id)}>
                  <ha-icon icon="mdi:robot-vacuum"></ha-icon>${l.name}
                </button>`})}
            </div>
            ${t.robots.length>1?d`<p class="hint">Each cleans its own rooms. You get one message for all of them.</p>`:f}
          </section>`:f}

      <section>
        <h2>Repeat</h2>
        ${this._seg([["interval","Every N days"],["weekly","On weekdays"]],t.repeat.type,l=>this._set(m=>m.repeat.type=l))}
        ${t.repeat.type==="interval"?d`<div class="every">
                <span>Every</span>
                <button class="step" aria-label="Fewer days" @click=${()=>this._set(l=>l.repeat.every=Math.max(1,l.repeat.every-1))}>−</button>
                <span class="count">${t.repeat.every}</span>
                <button class="step" aria-label="More days" @click=${()=>this._set(l=>l.repeat.every=Math.min(60,l.repeat.every+1))}>+</button>
                <span>${t.repeat.every===1?"day":"days"}, starting</span>
                <input
                  type="date"
                  .value=${t.repeat.start??this._data.today}
                  @change=${l=>this._set(m=>m.repeat.start=l.target.value||null)}
                />
              </div>
              <p class="hint">Any weekday. ${this._upcoming(t)}</p>
              ${this._switchRow(`If a run is moved, count the next ${t.repeat.every} days from when it actually ran`,t.repeat.from_last_run,l=>this._set(m=>m.repeat.from_last_run=l))}`:d`<div class="weekdays">
              ${pt.map((l,m)=>{let b=t.repeat.days.includes(m);return d`<button
                  class=${b?"on":""}
                  aria-pressed=${b}
                  @click=${()=>this._set(y=>y.repeat.days=b?y.repeat.days.filter(S=>S!==m):[...y.repeat.days,m].sort())}
                >
                  ${l}
                </button>`})}
            </div>`}
      </section>

      <section>
        <h2>Rooms</h2>
        <div class="chips">
          <button class="chip ${t.rooms.length?"":"on"}" aria-pressed=${!t.rooms.length} @click=${()=>this._set(l=>l.rooms=[])}>
            Whole home
          </button>
        </div>
        ${i.map(l=>{let m=Object.entries(l.rooms).sort((b,y)=>b[1].localeCompare(y[1]));return d`${i.length>1?d`<div class="sub-title">${l.name}</div>`:f}
            <div class="chips">
              ${m.map(([b,y])=>{let S=`${l.entry_id}/${b}`,T=t.rooms.indexOf(S);return d`<button
                  class="chip ${T>=0?"on":""}"
                  aria-pressed=${T>=0}
                  @click=${()=>this._set(C=>C.rooms=T>=0?C.rooms.filter(E=>E!==S):[...C.rooms,S])}
                >
                  ${T>=0&&t.rooms.length>1?d`<span class="order">${T+1}</span>`:f}${y}
                </button>`})}
            </div>`})}
        ${!t.rooms.length&&i.length>1?d`<p class="hint">Each robot cleans all of its own rooms.</p>`:f}
        ${t.rooms.length>1?d`<p class="hint">Cleaned in the order you picked them.</p>`:f}
      </section>

      <section>
        <h2>How</h2>
        ${r.length?d`<div class="seg modes">
              ${r.map(l=>{let m=l===t.mode.operation_mode;return d`<button class=${m?"on":""} aria-pressed=${m} @click=${()=>this._set(b=>b.mode.operation_mode=l)}>
                  ${we(l)}
                </button>`})}
            </div>`:f}
        ${h&&u.length?d`<p class="hint">
              ${u.join(" and ")} can't mop, so
              ${t.mode.operation_mode==="mop"?"it sits this one out":"it vacuums only"}. The calendar notes it.
            </p>`:f}
        ${this._switchRow("Skip rooms another plan already cleans that day",t.skip_overlap,l=>this._set(m=>m.skip_overlap=l),"When the other plan does at least the same, like a whole-home mop on the day of a kitchen mop")}
        <div class="three">
          ${o.length?this._select("Suction",t.mode.fan_speed,o,l=>this._set(m=>m.mode.fan_speed=l)):f}
          ${a.length&&t.mode.operation_mode!=="vacuum"?this._select("Water",t.mode.water_usage,a,l=>this._set(m=>m.mode.water_usage=l)):f}
          <label class="field">
            <span>Passes</span>
            <select @change=${l=>this._set(m=>m.mode.iterations=Number(l.target.value))}>
              ${[1,2,3].map(l=>d`<option value=${l} ?selected=${l===t.mode.iterations}>${l}×</option>`)}
            </select>
          </label>
        </div>
      </section>

      <section>
        <h2>When</h2>
        <div class="two">
          <label class="field">
            <span>Earliest start</span>
            <input type="time" .value=${t.window.start} @change=${l=>this._set(m=>m.window.start=l.target.value||"00:00")} />
          </label>
          <label class="field">
            <span>Latest start</span>
            <input type="time" .value=${t.window.end} @change=${l=>this._set(m=>m.window.end=l.target.value||"23:59")} />
          </label>
        </div>
      </section>

      <section>
        <h2>People at home</h2>
        ${this._switchRow("Clean only when none of these people are home",t.presence.only_when_away,l=>this._set(m=>m.presence.only_when_away=l))}
        ${t.presence.only_when_away?d`${x.length?d`<div class="chips">
                      ${x.map(l=>{let m=this.hass.states[l],b=$.includes(l);return d`<button class="chip ${b?"on":""}" aria-pressed=${b} @click=${()=>v(l)}>
                          ${String(m?.attributes.friendly_name??l)} · ${m?.state==="home"?"home":"away"}
                        </button>`})}
                    </div>
                    <p class="hint">
                      ${t.presence.people?.length?"It waits until all the people picked here are away.":"Everyone is picked, also people you add to Home Assistant later."}
                    </p>`:d`<p class="hint">No people in Home Assistant yet. Add them under Settings → People.</p>`}
              <div class="sub-title">If someone comes home while it cleans</div>
              <div class="radios">
                ${Je.map(([l,m,b])=>{let y=t.presence.on_return===l;return d`<button class="radio ${y?"on":""}" aria-pressed=${y} @click=${()=>this._set(S=>S.presence.on_return=l)}>
                    <span class="ring"><span></span></span>
                    <span class="grow"><b>${m}</b><small>${b}</small></span>
                  </button>`})}
              </div>
              <label class="field">
                <span>If the house is never empty before the latest start</span>
                <select @change=${l=>this._set(m=>m.presence.if_never_empty=l.target.value)}>
                  ${[["tomorrow","Try again tomorrow"],["run_anyway","Clean anyway at the latest start"],["skip","Skip this run"]].map(([l,m])=>d`<option value=${l} ?selected=${l===t.presence.if_never_empty}>${m}</option>`)}
                </select>
              </label>`:f}
      </section>

      <section>
        <h2>Notifications</h2>
        ${Qe.map(([l,m,b])=>this._renderNotify(l,m,b,t.notify[l],w))}
        <p class="hint">
          {robot}, {task} (vacuum, mop, vacuum and mop…), {rooms}, {plan}, {area} and {time} are filled in.
        </p>
      </section>

      ${this._draftErr?d`<div class="err">${this._draftErr}</div>`:f}
      <div class="actions">
        ${t.id?d`${this._createdHere?d`<button class="danger" @click=${()=>this._delete()}>Discard</button>`:d`<button class="danger" @click=${()=>this._delete()}>${this._confirmDelete?"Tap again to delete":"Delete"}</button>`}
              <span class="grow"></span>
              <button class="primary" @click=${()=>this._close()}>Done</button>`:d`<button class="outline" @click=${()=>this._close()}>Cancel</button>
              <span class="grow"></span>
              <button class="primary" ?disabled=${this._saveState==="saving"} @click=${()=>this._add()}>Add plan</button>`}
      </div>
    `}_renderNotify(t,e,i,n,r){let o=a=>this._set(p=>a(p.notify[t]));return d`<div class="notify">
      ${this._switchRow(e,n.enabled,a=>o(p=>p.enabled=a),t==="reminder"&&n.enabled?void 0:i)}
      ${n.enabled?d`${t==="reminder"?d`<label class="field inline">
                  <span>Send at</span>
                  <input type="time" .value=${n.time??"07:30"} @change=${a=>o(p=>p.time=a.target.value)} />
                </label>`:f}
            <input aria-label="Message" .value=${n.message} @input=${a=>o(p=>p.message=a.target.value)} />
            <div class="chips">
              <span class="hint">Send to</span>
              ${r.length?r.map(a=>{let p=n.to.includes(a);return d`<button class="chip ${p?"on":""}" aria-pressed=${p} @click=${()=>o(u=>u.to=p?u.to.filter(h=>h!==a):[...u.to,a])}>
                      ${ti(a)}
                    </button>`}):d`<span class="hint">No notify services found. Install the Home Assistant app on your phone.</span>`}
            </div>`:f}
    </div>`}};Z.properties={hass:{attribute:!1},_config:{state:!0},_data:{state:!0},_error:{state:!0},_day:{state:!0},_filter:{state:!0},_draft:{state:!0},_draftErr:{state:!0},_dialog:{state:!0},_confirmDelete:{state:!0},_busy:{state:!0},_saveState:{state:!0},_resumeOpen:{state:!0}},Z.styles=j`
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
      border-radius: 10px;
      padding: 4px 12px;
      min-height: 40px;
      box-sizing: border-box;
      transition: background 0.2s, border-color 0.2s;
    }
    .auto.off {
      background: color-mix(in srgb, var(--mvh-warn) 12%, transparent);
      border-color: color-mix(in srgb, var(--mvh-warn) 60%, transparent);
    }
    .auto-text {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      white-space: nowrap;
    }
    .row-title {
      font-size: 14px;
      font-weight: 500;
    }
    .row-sub {
      font-size: 12px;
      color: var(--secondary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
    }
    button.row-sub.link {
      border: 0;
      background: none;
      font: inherit;
      font-size: 12px;
      color: var(--secondary-text-color);
      padding: 6px 0;
      display: inline-flex;
      align-items: center;
      gap: 2px;
      cursor: pointer;
    }
    button.row-sub.link ha-icon {
      --mdc-icon-size: 16px;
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
    .robot-tag {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 11px;
      color: var(--secondary-text-color);
      margin-top: 2px;
      --mdc-icon-size: 13px;
    }
    .item .grow {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .item-name {
      font-size: 13px;
    }
    .item .small {
      margin-left: 4px;
    }
    .dayinfo {
      box-sizing: border-box;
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
      min-height: 40px;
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
      color: var(--secondary-text-color);
    }
    .st.bad {
      color: var(--mvh-warn);
    }
    .st.ok {
      color: var(--primary-text-color);
    }
    hr.divider {
      border: 0;
      border-top: 1px solid var(--divider-color, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
      margin: 2px 0;
      width: 100%;
    }
    .plans {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .plan {
      background: var(--mvh-fill);
      border-radius: 12px;
      padding: 8px 10px 8px 12px;
      display: flex;
      align-items: center;
      gap: 12px;
      transition: opacity 0.2s;
    }
    .plan.dim {
      opacity: 0.6;
    }
    .dot.plan-dot {
      width: 12px;
      height: 12px;
      flex: none;
    }
    .plan-main {
      flex: 1;
      min-width: 0;
      border: 0;
      background: none;
      text-align: left;
      padding: 2px 0;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .plan-name {
      font-size: 14px;
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .plan-rule,
    .plan-next {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      white-space: nowrap;
      overflow: hidden;
      margin-top: 2px;
    }
    .plan-rule {
      color: var(--secondary-text-color);
    }
    .plan-rule span,
    .plan-next .robots {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .plan-rule ha-icon {
      --mdc-icon-size: 14px;
      flex: none;
    }
    .plan-next .warn {
      color: var(--mvh-warn);
    }
    .plan-next .sep,
    .plan-next .robots {
      color: var(--secondary-text-color);
    }
    .plan-side {
      flex: none;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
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
    .dlg-sub {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 2px;
      transition: color 0.2s;
    }
    .dlg-sub.saved {
      color: var(--success-color, #43a047);
    }
    .dlg-sub.error {
      color: var(--error-color, #db4437);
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
    .seg.modes {
      flex-wrap: nowrap;
    }
    .seg.modes button {
      white-space: normal;
      line-height: 1.15;
      min-height: 44px;
      padding: 4px 6px;
      font-size: 12px;
      min-width: 0;
    }
    .chip ha-icon {
      --mdc-icon-size: 15px;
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
  `;var ei={title:"Title (optional)",robots:"Vacuums (none picked = all)",weeks:"Weeks in the calendar"},ht=class extends O{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return d``;let t=[{name:"title",selector:{text:{}}},{name:"robots",selector:{select:{multiple:!0,mode:"list",options:this._robots.map(e=>({value:e.entry_id,label:e.name}))}}},{name:"weeks",selector:{number:{min:1,max:6,mode:"slider"}}}];return d`
      <ha-form
        .hass=${this.hass}
        .data=${{weeks:3,...this._config}}
        .schema=${t}
        .computeLabel=${e=>ei[e.name]??e.name}
        @value-changed=${e=>{let i={...this._config,...e.detail.value};i.robots?.length||delete i.robots,i.title||delete i.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}}
      ></ha-form>
    `}};ht.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}};var ii="0.1.0";customElements.get("mqtt-vacuum-card")||customElements.define("mqtt-vacuum-card",X);customElements.get("mqtt-vacuum-card-editor")||customElements.define("mqtt-vacuum-card-editor",J);customElements.get("mqtt-schedule-card")||customElements.define("mqtt-schedule-card",Z);customElements.get("mqtt-schedule-card-editor")||customElements.define("mqtt-schedule-card-editor",ht);var Q=window;Q.customCards=Q.customCards||[];Q.customCards.some(c=>c.type==="mqtt-vacuum-card")||Q.customCards.push({type:"mqtt-vacuum-card",name:"MQTT Vacuum card",description:"Live map of a Valetudo robot: tap rooms to clean them.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});Q.customCards.some(c=>c.type==="mqtt-schedule-card")||Q.customCards.push({type:"mqtt-schedule-card",name:"MQTT Vacuum schedule",description:"Cleaning plans for your vacuums: calendar, presence rules and notifications.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});console.info(`%c MQTT-VACUUM-HUB %c ${ii} `,"color:#fff;background:#03a9f4;font-weight:700","");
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
