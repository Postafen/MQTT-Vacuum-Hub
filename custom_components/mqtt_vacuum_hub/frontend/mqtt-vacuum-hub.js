function Se(c,n,t){let e=0,i=c,s=n;for(let[o,r]of t)e+=Math.hypot(o-i,r-s),i=o,s=r;return e}function Yt(c,n,t){if(!t.length)return!0;let[e,i]=t[t.length-1],s=Math.hypot(e-c,i-n);return Se(c,n,t)<=s*2+150}function At(c){return c.slice(Math.max(0,c.length-8))}function mt(c,n){let t=c.length/2,e=n.length/2,i=Math.max(0,t-4e3);for(let s=e-1;s>=0;s--){let o=n[2*s],r=n[2*s+1];for(let a=t-1;a>=i;a--)if(Math.abs(c[2*a]-o)<=1&&Math.abs(c[2*a+1]-r)<=1)return Math.min(t-1,a+(e-1-s))}return-1}var ft=globalThis,gt=ft.ShadowRoot&&(ft.ShadyCSS===void 0||ft.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Pt=Symbol(),Kt=new WeakMap,et=class{constructor(n,t,e){if(this._$cssResult$=!0,e!==Pt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=t}get styleSheet(){let n=this.o,t=this.t;if(gt&&n===void 0){let e=t!==void 0&&t.length===1;e&&(n=Kt.get(t)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),e&&Kt.set(t,n))}return n}toString(){return this.cssText}},Xt=c=>new et(typeof c=="string"?c:c+"",void 0,Pt),U=(c,...n)=>{let t=c.length===1?c[0]:n.reduce((e,i,s)=>e+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+c[s+1],c[0]);return new et(t,c,Pt)},Jt=(c,n)=>{if(gt)c.adoptedStyleSheets=n.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of n){let e=document.createElement("style"),i=ft.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,c.appendChild(e)}},Rt=gt?c=>c:c=>c instanceof CSSStyleSheet?(n=>{let t="";for(let e of n.cssRules)t+=e.cssText;return Xt(t)})(c):c;var{is:Me,defineProperty:Ee,getOwnPropertyDescriptor:Te,getOwnPropertyNames:Ce,getOwnPropertySymbols:ze,getPrototypeOf:Ae}=Object,bt=globalThis,Gt=bt.trustedTypes,Pe=Gt?Gt.emptyScript:"",Re=bt.reactiveElementPolyfillSupport,it=(c,n)=>c,Dt={toAttribute(c,n){switch(n){case Boolean:c=c?Pe:null;break;case Object:case Array:c=c==null?c:JSON.stringify(c)}return c},fromAttribute(c,n){let t=c;switch(n){case Boolean:t=c!==null;break;case Number:t=c===null?null:Number(c);break;case Object:case Array:try{t=JSON.parse(c)}catch{t=null}}return t}},Qt=(c,n)=>!Me(c,n),Zt={attribute:!0,type:String,converter:Dt,reflect:!1,useDefault:!1,hasChanged:Qt};Symbol.metadata??=Symbol("metadata"),bt.litPropertyMetadata??=new WeakMap;var N=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,t=Zt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(n,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(n,e,t);i!==void 0&&Ee(this.prototype,n,i)}}static getPropertyDescriptor(n,t,e){let{get:i,set:s}=Te(this.prototype,n)??{get(){return this[t]},set(o){this[t]=o}};return{get:i,set(o){let r=i?.call(this);s?.call(this,o),this.requestUpdate(n,r,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??Zt}static _$Ei(){if(this.hasOwnProperty(it("elementProperties")))return;let n=Ae(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(it("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(it("properties"))){let t=this.properties,e=[...Ce(t),...ze(t)];for(let i of e)this.createProperty(i,t[i])}let n=this[Symbol.metadata];if(n!==null){let t=litPropertyMetadata.get(n);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let t=[];if(Array.isArray(n)){let e=new Set(n.flat(1/0).reverse());for(let i of e)t.unshift(Rt(i))}else n!==void 0&&t.push(Rt(n));return t}static _$Eu(n,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(n.set(e,this[e]),delete this[e]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Jt(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,t,e){this._$AK(n,e)}_$ET(n,t){let e=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,e);if(i!==void 0&&e.reflect===!0){let s=(e.converter?.toAttribute!==void 0?e.converter:Dt).toAttribute(t,e.type);this._$Em=n,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(n,t){let e=this.constructor,i=e._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let s=e.getPropertyOptions(i),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Dt;this._$Em=i;let r=o.fromAttribute(t,s.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(n,t,e,i=!1,s){if(n!==void 0){let o=this.constructor;if(i===!1&&(s=this[n]),e??=o.getPropertyOptions(n),!((e.hasChanged??Qt)(s,t)||e.useDefault&&e.reflect&&s===this._$Ej?.get(n)&&!this.hasAttribute(o._$Eu(n,e))))return;this.C(n,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,t,{useDefault:e,reflect:i,wrapped:s},o){e&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,o??t??this[n]),s!==!0||o!==void 0)||(this._$AL.has(n)||(this.hasUpdated||e||(t=void 0),this._$AL.set(n,t)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,s]of e){let{wrapped:o}=s,r=this[i];o!==!0||this._$AL.has(i)||r===void 0||this.C(i,void 0,s,r)}}let n=!1,t=this._$AL;try{n=this.shouldUpdate(t),n?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw n=!1,this._$EM(),e}n&&this._$AE(t)}willUpdate(n){}_$AE(n){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(n){}firstUpdated(n){}};N.elementStyles=[],N.shadowRootOptions={mode:"open"},N[it("elementProperties")]=new Map,N[it("finalized")]=new Map,Re?.({ReactiveElement:N}),(bt.reactiveElementVersions??=[]).push("2.1.2");var Lt=globalThis,te=c=>c,_t=Lt.trustedTypes,ee=_t?_t.createPolicy("lit-html",{createHTML:c=>c}):void 0,Ht="$lit$",I=`lit$${Math.random().toFixed(9).slice(2)}$`,Nt="?"+I,De=`<${Nt}>`,B=document,nt=()=>B.createComment(""),rt=c=>c===null||typeof c!="object"&&typeof c!="function",It=Array.isArray,ae=c=>It(c)||typeof c?.[Symbol.iterator]=="function",Ot=`[ 	
\f\r]`,st=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ie=/-->/g,se=/>/g,V=RegExp(`>|${Ot}(?:([^\\s"'>=/]+)(${Ot}*=${Ot}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ne=/'/g,re=/"/g,le=/^(?:script|style|textarea|title)$/i,jt=c=>(n,...t)=>({_$litType$:c,strings:n,values:t}),d=jt(1),ni=jt(2),ri=jt(3),W=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),oe=new WeakMap,q=B.createTreeWalker(B,129);function ce(c,n){if(!It(c)||!c.hasOwnProperty("raw"))throw Error("invalid template strings array");return ee!==void 0?ee.createHTML(n):n}var de=(c,n)=>{let t=c.length-1,e=[],i,s=n===2?"<svg>":n===3?"<math>":"",o=st;for(let r=0;r<t;r++){let a=c[r],p,u,h=-1,_=0;for(;_<a.length&&(o.lastIndex=_,u=o.exec(a),u!==null);)_=o.lastIndex,o===st?u[1]==="!--"?o=ie:u[1]!==void 0?o=se:u[2]!==void 0?(le.test(u[2])&&(i=RegExp("</"+u[2],"g")),o=V):u[3]!==void 0&&(o=V):o===V?u[0]===">"?(o=i??st,h=-1):u[1]===void 0?h=-2:(h=o.lastIndex-u[2].length,p=u[1],o=u[3]===void 0?V:u[3]==='"'?re:ne):o===re||o===ne?o=V:o===ie||o===se?o=st:(o=V,i=void 0);let v=o===V&&c[r+1].startsWith("/>")?" ":"";s+=o===st?a+De:h>=0?(e.push(p),a.slice(0,h)+Ht+a.slice(h)+I+v):a+I+(h===-2?r:v)}return[ce(c,s+(c[t]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),e]},ot=class c{constructor({strings:n,_$litType$:t},e){let i;this.parts=[];let s=0,o=0,r=n.length-1,a=this.parts,[p,u]=de(n,t);if(this.el=c.createElement(p,e),q.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=q.nextNode())!==null&&a.length<r;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Ht)){let _=u[o++],v=i.getAttribute(h).split(I),$=/([.?@])?(.*)/.exec(_);a.push({type:1,index:s,name:$[2],strings:v,ctor:$[1]==="."?xt:$[1]==="?"?yt:$[1]==="@"?wt:Y}),i.removeAttribute(h)}else h.startsWith(I)&&(a.push({type:6,index:s}),i.removeAttribute(h));if(le.test(i.tagName)){let h=i.textContent.split(I),_=h.length-1;if(_>0){i.textContent=_t?_t.emptyScript:"";for(let v=0;v<_;v++)i.append(h[v],nt()),q.nextNode(),a.push({type:2,index:++s});i.append(h[_],nt())}}}else if(i.nodeType===8)if(i.data===Nt)a.push({type:2,index:s});else{let h=-1;for(;(h=i.data.indexOf(I,h+1))!==-1;)a.push({type:7,index:s}),h+=I.length-1}s++}}static createElement(n,t){let e=B.createElement("template");return e.innerHTML=n,e}};function F(c,n,t=c,e){if(n===W)return n;let i=e!==void 0?t._$Co?.[e]:t._$Cl,s=rt(n)?void 0:n._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(c),i._$AT(c,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(n=F(c,i._$AS(c,n.values),i,e)),n}var vt=class{constructor(n,t){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:t},parts:e}=this._$AD,i=(n?.creationScope??B).importNode(t,!0);q.currentNode=i;let s=q.nextNode(),o=0,r=0,a=e[0];for(;a!==void 0;){if(o===a.index){let p;a.type===2?p=new K(s,s.nextSibling,this,n):a.type===1?p=new a.ctor(s,a.name,a.strings,this,n):a.type===6&&(p=new $t(s,this,n)),this._$AV.push(p),a=e[++r]}o!==a?.index&&(s=q.nextNode(),o++)}return q.currentNode=B,i}p(n){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(n,e,t),t+=e.strings.length-2):e._$AI(n[t])),t++}},K=class c{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,t,e,i){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=n,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,t=this._$AM;return t!==void 0&&n?.nodeType===11&&(n=t.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,t=this){n=F(this,n,t),rt(n)?n===g||n==null||n===""?(this._$AH!==g&&this._$AR(),this._$AH=g):n!==this._$AH&&n!==W&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):ae(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==g&&rt(this._$AH)?this._$AA.nextSibling.data=n:this.T(B.createTextNode(n)),this._$AH=n}$(n){let{values:t,_$litType$:e}=n,i=typeof e=="number"?this._$AC(n):(e.el===void 0&&(e.el=ot.createElement(ce(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let s=new vt(i,this),o=s.u(this.options);s.p(t),this.T(o),this._$AH=s}}_$AC(n){let t=oe.get(n.strings);return t===void 0&&oe.set(n.strings,t=new ot(n)),t}k(n){It(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let s of n)i===t.length?t.push(e=new c(this.O(nt()),this.O(nt()),this,this.options)):e=t[i],e._$AI(s),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(n=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);n!==this._$AB;){let e=te(n).nextSibling;te(n).remove(),n=e}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},Y=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,t,e,i,s){this.type=1,this._$AH=g,this._$AN=void 0,this.element=n,this.name=t,this._$AM=i,this.options=s,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=g}_$AI(n,t=this,e,i){let s=this.strings,o=!1;if(s===void 0)n=F(this,n,t,0),o=!rt(n)||n!==this._$AH&&n!==W,o&&(this._$AH=n);else{let r=n,a,p;for(n=s[0],a=0;a<s.length-1;a++)p=F(this,r[e+a],t,a),p===W&&(p=this._$AH[a]),o||=!rt(p)||p!==this._$AH[a],p===g?n=g:n!==g&&(n+=(p??"")+s[a+1]),this._$AH[a]=p}o&&!i&&this.j(n)}j(n){n===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},xt=class extends Y{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===g?void 0:n}},yt=class extends Y{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==g)}},wt=class extends Y{constructor(n,t,e,i,s){super(n,t,e,i,s),this.type=5}_$AI(n,t=this){if((n=F(this,n,t,0)??g)===W)return;let e=this._$AH,i=n===g&&e!==g||n.capture!==e.capture||n.once!==e.once||n.passive!==e.passive,s=n!==g&&(e===g||i);i&&this.element.removeEventListener(this.name,this,e),s&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},$t=class{constructor(n,t,e){this.element=n,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(n){F(this,n)}},pe={M:Ht,P:I,A:Nt,C:1,L:de,R:vt,D:ae,V:F,I:K,H:Y,N:yt,U:wt,B:xt,F:$t},Oe=Lt.litHtmlPolyfillSupport;Oe?.(ot,K),(Lt.litHtmlVersions??=[]).push("3.3.3");var he=(c,n,t)=>{let e=t?.renderBefore??n,i=e._$litPart$;if(i===void 0){let s=t?.renderBefore??null;e._$litPart$=i=new K(n.insertBefore(nt(),s),s,void 0,t??{})}return i._$AI(c),i};var Ut=globalThis,O=class extends N{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=he(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};O._$litElement$=!0,O.finalized=!0,Ut.litElementHydrateSupport?.({LitElement:O});var Le=Ut.litElementPolyfillSupport;Le?.({LitElement:O});(Ut.litElementVersions??=[]).push("4.2.2");var ue=c=>(...n)=>({_$litDirective$:c,values:n}),kt=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,t,e){this._$Ct=n,this._$AM=t,this._$Ci=e}_$AS(n,t){return this.update(n,t)}update(n,t){return this.render(...t)}};var{I:xi}=pe;var He={},me=(c,n=He)=>c._$AH=n;var fe=ue(class extends kt{constructor(){super(...arguments),this.key=g}render(c,n){return this.key=c,n}update(c,[n,t]){return n!==this.key&&(me(c),this.key=n),t}});var Ne=["no_go_area","no_mop_area","virtual_wall","carpet","ramp","threshold","curtain","obstacle"];var St=class{constructor(n,t={}){this.minX=0;this.minY=0;this.w=1;this.h=1;this.rows=new Map;this.segOrder=[];this.scale=1;this.m=[1,0,0,0,1,0];this.vw=1;this.vh=1;this.offX=0;this.offY=0;this._outlines=new Map;this._cells=new Map;this.map=n;let e=1/0,i=1/0,s=-1/0,o=-1/0;for(let S of n.layers){let l=S.pixels;for(let m=0;m<l.length;m+=3){let b=l[m],x=l[m+1],w=l[m+2];if(b<e&&(e=b),b+w-1>s&&(s=b+w-1),x<i&&(i=x),x>o&&(o=x),S.type==="segment"&&S.segmentId!=null){let E=this.rows.get(x);E||this.rows.set(x,E=[]),E.push({x0:b,x1:b+w-1,seg:String(S.segmentId)})}}S.type==="segment"&&S.segmentId!=null&&this.segOrder.push(String(S.segmentId))}isFinite(e)||(e=i=0,s=o=1),this.minX=e-4,this.minY=i-4,this.w=s-e+1+4*2,this.h=o-i+1+4*2;let[r,a,p]=[1,0,-this.minX],[u,h,_]=[0,1,-this.minY],v=this.w,$=this.h;t.mirrorX&&([r,a,p]=[-r,-a,v-p]),t.mirrorY&&([u,h,_]=[-u,-h,$-_]);let k=t.rotate??0;k===90?([r,a,p,u,h,_]=[-u,-h,$-_,r,a,p],[v,$]=[$,v]):k===180?[r,a,p,u,h,_]=[-r,-a,v-p,-u,-h,$-_]:k===270&&([r,a,p,u,h,_]=[u,h,_,-r,-a,v-p],[v,$]=[$,v]),this.m=[r,a,p,u,h,_],this.vw=v,this.vh=$}entityScreen(n){let t=this.map.entities.find(i=>i.type===n);if(!t||t.points.length<2)return null;let e=this.pixelSize;return this.toScreen(t.points[0]/e,t.points[1]/e)}features(){let n=new Set(this.map.entities.map(t=>t.type));return Ne.filter(t=>n.has(t))}get aspect(){return this.vh/this.vw}get pixelSize(){return this.map.pixelSize||5}draw(n,t,e,i,s){let o=window.devicePixelRatio||1;n.width=Math.round(t*o),n.height=Math.round(e*o);let r=n.getContext("2d");if(!r)return;this.fit(t,e);let a=this.offX,p=this.offY;r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,e),r.save();let[u,h,_,v,$,k]=this.m,S=this.scale;r.transform(S*u,S*v,S*h,S*$,a+S*_,p+S*k);let l=1/this.scale,m=(f,y)=>{r.fillStyle=y,r.beginPath();for(let M=0;M<f.length;M+=3)r.rect(f[M],f[M+1],f[M+2]+l*.2,1+l*.2);r.fill()};for(let f of this.map.layers)f.type==="floor"&&m(f.pixels,i.floor);for(let f of this.map.layers){if(f.type!=="segment"||f.segmentId==null)continue;let y=String(f.segmentId),M=s.selected.includes(y),z=this.segOrder.indexOf(y);m(f.pixels,M?i.selected:i.rooms[z%i.rooms.length])}for(let f of this.map.layers)f.type==="wall"&&m(f.pixels,i.wall);let b=this.pixelSize,x=f=>{let y=[];for(let M=0;M+1<f.length;M+=2)y.push([f[M]/b,f[M+1]/b]);return y},w=(f,y,M)=>{let z=x(f);z.length<3||(r.beginPath(),z.forEach(([A,R],L)=>L?r.lineTo(A,R):r.moveTo(A,R)),r.closePath(),r.fillStyle=M,r.fill(),r.lineWidth=1.5*l,r.strokeStyle=y,r.stroke())},E=(f,y,M,z)=>{let A=x(f);if(A.length<3)return;let R=A.map(H=>H[0]),L=A.map(H=>H[1]),[tt,$e,ht,ut]=[Math.min(...R),Math.max(...R),Math.min(...L),Math.max(...L)];r.save(),r.beginPath(),A.forEach(([H,Ft],ke)=>ke?r.lineTo(H,Ft):r.moveTo(H,Ft)),r.closePath(),r.fillStyle=D(y,.12),r.fill(),r.clip(),r.beginPath();let Wt=$e-tt+(ut-ht);for(let H=-Wt;H<=Wt;H+=M*l)r.moveTo(tt+H,z>0?ht:ut),r.lineTo(tt+H+(ut-ht),z>0?ut:ht);r.lineWidth=1.2*l,r.strokeStyle=D(y,.55),r.stroke(),r.restore()},C=(f,y,M,z=[])=>{let A=x(f);A.length<2||(r.beginPath(),A.forEach(([R,L],tt)=>tt?r.lineTo(R,L):r.moveTo(R,L)),r.setLineDash(z.map(R=>R*l)),r.lineWidth=M*l,r.strokeStyle=y,r.lineJoin="round",r.stroke(),r.setLineDash([]))},T=null,P=null;for(let f of this.map.entities)switch(f.type){case"path":s.skipRobot||C(f.points,i.path,1);break;case"predicted_path":C(f.points,i.path,1,[4,4]);break;case"no_go_area":w(f.points,i.noGo,D(i.noGo,.18));break;case"no_mop_area":w(f.points,i.noMop,D(i.noMop,.18));break;case"active_zone":w(f.points,i.primary,D(i.primary,.15));break;case"virtual_wall":C(f.points,i.noGo,2.5);break;case"carpet":E(f.points,i.carpet,5,1);break;case"ramp":E(f.points,i.ramp,7,-1),w(f.points,i.ramp,"transparent");break;case"threshold":C(f.points,i.threshold,3,[3,2]);break;case"curtain":C(f.points,i.curtain,2.5,[6,3]);break;case"obstacle":{let[y,M]=x(f.points)[0]??[];y!=null&&(r.beginPath(),r.arc(y,M,4*l,0,Math.PI*2),r.fillStyle=i.warn,r.fill(),r.lineWidth=1.5*l,r.strokeStyle=i.robot,r.stroke());break}case"charger_location":P=x(f.points)[0]??null;break;case"robot_position":{let y=x(f.points)[0];y&&(T={x:y[0],y:y[1],angle:f.angle??0});break}}for(let f of[...s.zones,...s.draftZone?[s.draftZone]:[]]){let[y,M,z,A]=f.map(R=>R/b);r.fillStyle=D(i.primary,.18),r.fillRect(Math.min(y,z),Math.min(M,A),Math.abs(z-y),Math.abs(A-M)),r.setLineDash([5*l,4*l]),r.lineWidth=2*l,r.strokeStyle=i.primary,r.strokeRect(Math.min(y,z),Math.min(M,A),Math.abs(z-y),Math.abs(A-M)),r.setLineDash([])}if(P){let[f,y]=P;r.beginPath(),r.roundRect(f-6*l,y-6*l,12*l,12*l,3*l),r.fillStyle=i.labelBg,r.fill(),r.lineWidth=1.5*l,r.strokeStyle=i.text,r.stroke(),r.beginPath(),r.moveTo(f+1*l,y-4*l),r.lineTo(f-2.5*l,y+.5*l),r.lineTo(f+.5*l,y+.5*l),r.lineTo(f-1*l,y+4*l),r.strokeStyle=i.primary,r.stroke()}if(T&&!s.skipRobot){let{x:f,y,angle:M}=T;this.paintRobot(r,f,y,M,l,i)}if(r.restore(),s.target){let[f,y]=this.toScreen(s.target[0]/b,s.target[1]/b);r.beginPath(),r.moveTo(f,y),r.arc(f,y-14,7,Math.PI*.8,Math.PI*2.2),r.closePath(),r.fillStyle=i.primary,r.fill(),r.beginPath(),r.arc(f,y-14,2.8,0,Math.PI*2),r.fillStyle=i.robot,r.fill()}r.textAlign="center",r.textBaseline="middle";for(let f of this.map.layers){if(f.type!=="segment"||f.segmentId==null||f.mid[0]==null)continue;let y=String(f.segmentId),M=s.labels[y]??f.name??"",[z,A]=this.toScreen(f.mid[0]+.5,f.mid[1]+.5),R=s.selected.indexOf(y);if(!s.iconRooms?.includes(y)){if(M){r.font="500 12px Roboto, system-ui, sans-serif";let L=r.measureText(M).width;r.fillStyle=i.labelBg,r.beginPath(),r.roundRect(z-L/2-6,A-10,L+12,20,10),r.fill(),r.fillStyle=i.text,r.fillText(M,z,A+.5)}if(R>=0){let L=z+(M?r.measureText(M).width/2+12:0);r.beginPath(),r.arc(L,A-10,10,0,Math.PI*2),r.fillStyle=i.primary,r.fill(),r.fillStyle=i.robot,r.font="700 11px Roboto, sans-serif",r.fillText(String(R+1),L,A-9.5)}}}}paintRobot(n,t,e,i,s,o){n.save(),n.translate(t,e),n.rotate((i-90)*Math.PI/180),n.beginPath(),n.arc(0,0,8*s,0,Math.PI*2),n.fillStyle=o.labelBg,n.fill(),n.lineWidth=1.5*s,n.strokeStyle=o.text,n.stroke(),n.beginPath(),n.arc(-1.2*s,0,2.8*s,0,Math.PI*2),n.fillStyle=o.text,n.fill(),n.beginPath(),n.arc(0,0,5.6*s,-.9,.9),n.lineWidth=1.8*s,n.lineCap="round",n.strokeStyle=o.primary,n.stroke(),n.restore()}trailPath(n,t,e){let i=this.pixelSize,s=new Path2D,o=Math.min(n.length/2,t+1);for(let r=0;r<o;r++){let a=n[2*r]/i,p=n[2*r+1]/i;r&&!e?.has(r)?s.lineTo(a,p):s.moveTo(a,p)}return s}drawRobotLayer(n,t,e,i,s,o=null,r=[]){let a=window.devicePixelRatio||1,p=Math.round(t*a),u=Math.round(e*a);(n.width!==p||n.height!==u)&&(n.width=p,n.height=u);let h=n.getContext("2d");if(!h)return;this.fit(t,e),h.setTransform(a,0,0,a,0,0),h.clearRect(0,0,t,e);let[_,v,$,k,S,l]=this.m,m=this.scale;h.transform(m*_,m*k,m*v,m*S,this.offX+m*$,this.offY+m*l);let b=this.pixelSize,x=1/this.scale;h.lineWidth=x,h.strokeStyle=i.path,h.lineJoin="round",h.lineCap="round",o&&h.stroke(o),r.length>1&&(h.beginPath(),r.forEach(([w,E],C)=>C?h.lineTo(w/b,E/b):h.moveTo(w/b,E/b)),h.stroke()),s&&this.paintRobot(h,s.x/b,s.y/b,s.angle,x,i)}cmToScreen(n,t){let e=this.pixelSize;return this.toScreen(n/e,t/e)}labelSpots(){let n=[];for(let t of this.map.layers){if(t.type!=="segment"||t.segmentId==null||t.mid[0]==null)continue;let[e,i]=this.toScreen(t.mid[0]+.5,t.mid[1]+.5);n.push({id:String(t.segmentId),x:e,y:i})}return n}fit(n,t){this.scale=Math.min(n/this.vw,t/this.vh),this.offX=(n-this.vw*this.scale)/2,this.offY=(t-this.vh*this.scale)/2}toScreen(n,t){let[e,i,s,o,r,a]=this.m;return[this.offX+(e*n+i*t+s)*this.scale,this.offY+(o*n+r*t+a)*this.scale]}toPixel(n,t){let[e,i,s,o,r,a]=this.m,p=(n-this.offX)/this.scale-s,u=(t-this.offY)/this.scale-a,h=e*r-i*o;return[(r*p-i*u)/h,(-o*p+e*u)/h]}toCm(n,t){let[e,i]=this.toPixel(n,t);return[Math.round(e*this.pixelSize),Math.round(i*this.pixelSize)]}outline(n){let t=this._outlines.get(n);if(t)return t;let e=this.map.layers.find(a=>a.type==="segment"&&String(a.segmentId)===n);if(!e)return null;let i=e.pixels,s=new Set,o=(a,p)=>p*1e5+a;for(let a=0;a+2<i.length;a+=3)for(let p=i[a];p<i[a]+i[a+2];p++)s.add(o(p,i[a+1]));let r=new Path2D;for(let a=0;a+2<i.length;a+=3){let[p,u,h]=[i[a],i[a+1],i[a+2]];s.has(o(p-1,u))||(r.moveTo(p,u),r.lineTo(p,u+1)),s.has(o(p+h,u))||(r.moveTo(p+h,u),r.lineTo(p+h,u+1));for(let[_,v]of[[-1,u],[1,u+1]]){let $=-1;for(let k=p;k<=p+h;k++){let S=k<p+h&&!s.has(o(k,u+_));S&&$<0&&($=k),!S&&$>=0&&(r.moveTo($,v),r.lineTo(k,v),$=-1)}}}return this._outlines.set(n,r),r}cells(n){let t=this._cells.get(n);if(t)return t;let e=this.map.layers.find(s=>s.type==="segment"&&String(s.segmentId)===n),i=[];if(e){let s=e.pixels;for(let o=0;o+2<s.length;o+=3)if(!(s[o+1]%3))for(let r=s[o]+2;r<s[o]+s[o+2]-2;r+=3)i.push(r,s[o+1])}return this._cells.set(n,i),i}drawEffects(n,t,e,i,s,o,r=!1){let a=window.devicePixelRatio||1,p=Math.round(t*a),u=Math.round(e*a);(n.width!==p||n.height!==u)&&(n.width=p,n.height=u);let h=n.getContext("2d");if(!h)return;this.fit(t,e),h.setTransform(a,0,0,a,0,0),h.clearRect(0,0,t,e);let _=1/this.scale;if(s.glow.length){let l=r?.6:.5+.5*Math.sin(o/2600*Math.PI*2);h.save();let[m,b,x,w,E,C]=this.m,T=this.scale;h.transform(T*m,T*w,T*b,T*E,this.offX+T*x,this.offY+T*C),h.lineCap="round",h.lineJoin="round";for(let P of s.glow){let f=this.outline(P);f&&(h.strokeStyle=D(i.primary,.08+.14*l),h.lineWidth=7*_,h.stroke(f),h.strokeStyle=D(i.primary,.3+.35*l),h.lineWidth=1.6*_,h.stroke(f))}h.restore()}if(r)return;let v=l=>Ie(i.text)?`rgba(255,255,255,${l.toFixed(3)})`:D(i.primary,l),$=(l,m,b)=>{let x=2166136261;for(let w of`${l}:${m}:${b}`)x=Math.imul(x^w.charCodeAt(0),16777619);return(x>>>0)%1e4/1e4},k=(l,m,b)=>{let x=this.cells(l);if(!x.length)return null;let w=Math.floor($(l,m,b)*(x.length/2))*2;return this.toScreen(x[w]+.5,x[w+1]+.5)},S=(l,m,b)=>{let x=this.map.layers.find(w=>String(w.segmentId)===l)?.area??0;return Math.max(1,Math.min(b,Math.round(x/1e4/m)))};for(let l of s.sparkle){let m=S(l,3,6);for(let b=0;b<m;b++){let x=3600+$(l,b,-1)*2400,w=o/x+$(l,b,-2),E=Math.floor(w),C=w-E,T=C<.3?Math.sin(C/.3*Math.PI):0;if(T<=.01)continue;let P=k(l,b,E);if(!P)continue;let f=5.2*T;h.save(),h.translate(P[0],P[1]),h.rotate($(l,b,E+7)*.8),h.fillStyle=v(.85*T),h.beginPath(),h.moveTo(0,-f),h.quadraticCurveTo(0,0,f,0),h.quadraticCurveTo(0,0,0,f),h.quadraticCurveTo(0,0,-f,0),h.quadraticCurveTo(0,0,0,-f),h.fill(),h.restore()}}for(let l of s.bubble){let m=S(l,4,5);for(let b=0;b<m;b++){let x=5200+$(l,b,-3)*2600,w=o/x+$(l,b,-4),E=Math.floor(w),C=w-E;if(C>.7)continue;let T=C/.7,P=k(l,b+50,E);if(!P)continue;let f=Math.sin(T*Math.PI)*.55,y=2.2+1.8*$(l,b,E+3),M=P[0]+Math.sin(T*Math.PI*2)*1.5,z=P[1]-T*12;h.beginPath(),h.arc(M,z,y,0,Math.PI*2),h.fillStyle=v(f*.25),h.fill(),h.lineWidth=.9,h.strokeStyle=v(f),h.stroke()}}}segmentAt(n,t){let[e,i]=this.toPixel(n,t),s=Math.floor(i),o=Math.floor(e);for(let r of[0,-1,1,-2,2]){let a=this.rows.get(s+r);if(a)for(let p of[0,-1,1,-2,2]){let u=a.find(h=>o+p>=h.x0&&o+p<=h.x1);if(u)return u.seg}}return null}};function Ie(c){let n=0,t=0,e=0,i=c.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i),s=c.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);if(i){let o=i[1].length===3?i[1].replace(/./g,"$&$&"):i[1];[n,t,e]=[0,2,4].map(r=>parseInt(o.slice(r,r+2),16))}else if(s)[n,t,e]=[s[1],s[2],s[3]].map(Number);else return!1;return .2126*n+.7152*t+.0722*e>150}function D(c,n){let t=c.trim();if(t.startsWith("#")){let i=t.slice(1);i.length===3&&(i=i.split("").map(o=>o+o).join(""));let s=parseInt(i.slice(0,6),16);return`rgba(${s>>16&255}, ${s>>8&255}, ${s&255}, ${n})`}let e=t.match(/rgba?\(([^)]+)\)/);if(e){let[i,s,o]=e[1].split(",").map(r=>r.trim());return`rgba(${i}, ${s}, ${o}, ${n})`}return t}var je={off:"Off",min:"Min",low:"Low",medium:"Medium",high:"High",max:"Max",turbo:"Turbo",vacuum:"Vacuum",mop:"Mop",vacuum_and_mop:"Both",vacuum_then_mop:"Vacuum, then mop",lift:"Lift mop",avoid:"Avoid"};function j(c){return c?je[c]??c.charAt(0).toUpperCase()+c.slice(1).replace(/_/g," "):"\u2013"}var Ue={docked:"Docked",idle:"Idle",cleaning:"Cleaning",returning:"Returning to dock",paused:"Paused",error:"Error",manual_control:"Manual control",moving:"Moving"};function Mt(c){return c?Ue[c]??c:"Unknown"}var ge={emptying:"Emptying dustbin",cleaning:"Washing mops",drying:"Drying mops",pause:"Paused",error:"Dock error"};function at(c){return c&&ge[c]?ge[c]:null}function Et(c){if(c==null)return"\u2013";if(c<60)return`${c} min`;let n=Math.floor(c/60);return n<100&&c%60?`${n} h ${c%60} min`:`${n} h`}var Tt="OperationModeControlCapability",Vt="FanSpeedControlCapability",qt="WaterUsageControlCapability",Ve=["vacuum","mop","vacuum_and_mop"],qe=["cleaning","moving","returning"],X=class extends O{constructor(){super(...arguments);this._mode="rooms";this._selected=[];this._zones=[];this._draft=null;this._target=null;this._iterations=1;this._thenMop=!1;this._optionsOpen=!1;this._moreOpen=!1;this._viewMode="map";this._knob=[0,0];this._speed=.7;this._docking=!1;this._barH=0;this._stickId=null;this._layout="";this._zoneDrag=null;this._pointer=null;this._pose=null;this._samples=[];this._cut=-1;this._pathLen=0;this._mapVersion=0;this._cutKey="";this._gaps=[];this._arrived=0;this._delay=0;this._trail=null;this._trailEnd=null;this._tail=[];this._raf=0;this._lastFrame=0;this._pathKey=-1;this._pathCache=[];this._pathBreaks=new Set;this._frame=()=>{this._raf=0;let t=performance.now(),e=Math.max(1500,Math.min(1e4,Math.max(...this._gaps,0)*2)),i=this._lastFrame?Math.min(100,t-this._lastFrame):16;this._lastFrame=t,this._delay=this._delay?this._delay+Math.max(-.3*i,Math.min(.3*i,e-this._delay)):e;let s=t-this._delay,o=this._samples,r=o.findIndex(k=>k.t>s),a=this._pathPoints(),p,u=null;if(r<=0){let k=r===0?o[0]:o[o.length-1];p={...k.pose};let S=r===0?mt(a,k.anchor):a.length/2-1;this._setTrail(a,S,`${this._mapVersion}:${r}:${k.t}`),this._tail=[]}else{let k=o[r-1],S=o[r],l=[[k.pose.x,k.pose.y],...S.route],m=[0];for(let f=1;f<l.length;f++)m.push(m[f-1]+Math.hypot(l[f][0]-l[f-1][0],l[f][1]-l[f-1][1]));let b=m[m.length-1]*Math.max(0,Math.min(1,(s-k.t)/(S.t-k.t))),x=1;for(;x<l.length-1&&m[x]<b;)x++;let w=l[x-1],E=l[x],C=Math.max(0,Math.min(1,(b-m[x-1])/(m[x]-m[x-1]||1))),T=w[0]+(E[0]-w[0])*C,P=w[1]+(E[1]-w[1])*C;Math.hypot(E[0]-w[0],E[1]-w[1])>2&&(u=Math.atan2(E[1]-w[1],E[0]-w[0])*180/Math.PI+90),p={x:T,y:P,angle:S.pose.angle},this._setTrail(a,mt(a,k.anchor),`${this._mapVersion}:${r}:${k.t}`),this._tail=S.onPath?[...l.slice(0,x),[T,P]]:[]}let h=this._pose??p,v=((u??p.angle)-h.angle+540)%360-180;p.angle=h.angle+v*.2,this._pose=p,this._paintRobot(this._tail),(r>0||Math.abs(v)>.5||r===0)&&(this._raf=requestAnimationFrame(this._frame))};this._fxRaf=0;this._fxLast=0;this._fxKey="";this._fxFrame=t=>{this._fxRaf=0;let e=this._effects();if(!e.glow.length&&!e.sparkle.length)return this._startEffects();let i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;(t-this._fxLast>=33||i)&&(this._fxLast=t,this._paintEffects(e,t,i)),i||(this._fxRaf=requestAnimationFrame(this._fxFrame))};this._onDown=t=>{if(!this._view)return;let[e,i]=this._pos(t);if(this._pointer={id:t.pointerId,x:e,y:i,moved:!1},this._mode==="zone"&&t.pointerType!=="touch"){t.currentTarget.setPointerCapture(t.pointerId);let[s,o]=this._view.toCm(e,i);this._draft=[s,o,s,o]}};this._onMove=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,i]=this._pos(t);if(Math.hypot(e-this._pointer.x,i-this._pointer.y)>6&&(this._pointer.moved=!0),this._mode==="zone"&&this._draft){let[s,o]=this._view.toCm(e,i);this._draft=[this._draft[0],this._draft[1],s,o]}};this._onUp=t=>{if(!this._pointer||t.pointerId!==this._pointer.id||!this._view)return;let[e,i]=this._pos(t),s=this._pointer.moved;if(this._pointer=null,this._mode==="zone"){let r=this._draft;this._draft=null,r&&s&&Math.abs(r[2]-r[0])>20&&Math.abs(r[3]-r[1])>20&&this._zones.length<5&&(this._zones=[...this._zones,r]);return}if(s)return;if(this._mode==="goto"){this._target=this._view.toCm(e,i);return}let o=this._view.segmentAt(e,i);o&&(this._selected=this._selected.includes(o)?this._selected.filter(r=>r!==o):[...this._selected,o])};this._animUntil={};this._lastLabel={};this._stickStart=t=>{this._driving&&(t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),this._stickId=t.pointerId,this._stickPos(t),this._sendStick(),clearInterval(this._stickTimer),this._stickTimer=window.setInterval(()=>this._sendStick(),100))};this._stickMove=t=>{t.pointerId===this._stickId&&this._stickPos(t)};this._stickEnd=()=>{this._stickTimer===void 0&&this._stickId===null||(clearInterval(this._stickTimer),this._stickTimer=void 0,this._stickId=null,this._knob=[0,0],this._driving&&this._manual("move",0,0))};this._stickKey=t=>{if(!this._driving)return;let i={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[t.key];i&&(t.preventDefault(),t.type==="keydown"?(this._knob=i,this._stickTimer===void 0&&(this._sendStick(),this._stickTimer=window.setInterval(()=>this._sendStick(),100))):this._stickEnd())}}static getConfigElement(){return document.createElement("mqtt-vacuum-card-editor")}static getStubConfig(){return{type:"custom:mqtt-vacuum-card"}}setConfig(t){this._config={...t},this._subscribedTo&&t.robot&&t.robot!==this._subscribedTo&&this._unsubscribe()}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._raf&&cancelAnimationFrame(this._raf),this._raf=0,this._fxRaf&&cancelAnimationFrame(this._fxRaf),this._fxRaf=0,this._stickEnd(),this._unsubscribe(),this._resize?.disconnect(),this._resize=void 0}willUpdate(t){if(t.has("_map")||t.has("_config")){this._view=this._map?new St(this._map,{rotate:Number(this._config?.rotate)||0,mirrorX:!!this._config?.mirror_x,mirrorY:!!this._config?.mirror_y}):void 0;let[e,i]=(this._layout||"").split("x").map(Number);this._view&&e&&i&&this._view.fit(e,i)}t.has("_map")&&(this._mapVersion++,t.has("_config")||!this._samples.length?this._snap(this._robotTarget()):this._glideTo(this._robotTarget()))}_robotTarget(){let t=this._map?.entities.find(e=>e.type==="robot_position");return!t||t.points.length<2?null:{x:t.points[0],y:t.points[1],angle:t.angle??0}}_pathPoints(){let t=this._mapVersion;if(this._pathKey!==t||!this._map){this._pathKey=t;let e=[];this._pathBreaks=new Set;for(let i of this._map?.entities??[])i.type!=="path"||!i.points.length||(e.length&&this._pathBreaks.add(e.length/2),e.push(...i.points));this._pathCache=e}return this._pathCache}_noGlide(){return this._config?.animations===!1||window.matchMedia("(prefers-reduced-motion: reduce)").matches}_snap(t){let e=this._pathPoints();this._pose=t,this._arrived=performance.now(),this._pathLen=e.length,this._samples=t?[{t:this._arrived,pose:t,route:[],onPath:!1,anchor:At(e)}]:[],this._cutKey="",this._cut=-1,this._setTrail(e,e.length/2-1,`snap:${this._mapVersion}`),this._tail=[]}_setTrail(t,e,i){i===this._cutKey&&this._trail||(this._cutKey=i,e<0&&(e=this._cut>=0&&this._cut<t.length/2?this._cut:t.length/2-1),this._cut=e,this._trail=this._view&&e>=1?this._view.trailPath(t,e,this._pathBreaks):null,this._trailEnd=e>=0?[t[2*e],t[2*e+1]]:null)}_glideTo(t){let e=performance.now(),i=this._pathPoints(),s=this._samples[this._samples.length-1],o=i.length<this._pathLen*.5;if(this._pathLen=i.length,!t||!s||!this._view||this._noGlide()||o||Math.hypot(t.x-s.pose.x,t.y-s.pose.y)>300||e-this._arrived>3e4){this._snap(t);return}if(t.x===s.pose.x&&t.y===s.pose.y&&t.angle===s.pose.angle){this._cutKey="";return}let r=mt(i,s.anchor),a=[];if(r>=0)for(let _=r+1;_<i.length/2;_++)this._pathBreaks.has(_)&&(a.length=0),a.push([i[2*_],i[2*_+1]]);let p=a.length>0;a.push([t.x,t.y]),Yt(s.pose.x,s.pose.y,a)||(a.splice(0,a.length-1),p=!1),this._gaps=[...this._gaps.slice(-5),e-this._arrived],this._arrived=e;let u=this._gaps.reduce((_,v)=>_+v,0)/this._gaps.length,h=Math.max(e-u*.5,Math.min(e+u*.5,s.t+u));this._samples=[...this._samples.slice(-8),{t:h,pose:t,route:a,onPath:p,anchor:At(i)}],this._cutKey="",this._raf||(this._lastFrame=0,this._raf=requestAnimationFrame(this._frame))}_effects(){let t={glow:[],sparkle:[],bubble:[]},e=this._state;if(!e||!this._map||this._config?.animations===!1)return t;let i=["cleaning","paused"].includes(e.status??""),s=[];if(i&&(s=this._map.layers.filter(_=>_.type==="segment"&&_.active&&_.segmentId!=null).map(_=>String(_.segmentId)),!s.length&&e.status==="cleaning"&&this._view)){let _=this._pose??this._robotTarget();if(_){let[v,$]=this._view.cmToScreen(_.x,_.y),k=this._view.segmentAt(v,$);k&&(s=[k])}}let o=new Date,r=`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`,a=e.cleaned_date===r?e.cleaned_today??{}:{},p=new Set(Object.keys(e.segments??{})),u=Object.keys(a).filter(_=>p.has(_)&&!s.includes(_)),h=u.filter(_=>a[_]==="mop");return{glow:s,sparkle:u,bubble:h}}_startEffects(){let t=this._effects(),e=JSON.stringify(t)+this._layout;if(!(t.glow.length||t.sparkle.length)){this._fxRaf&&cancelAnimationFrame(this._fxRaf),this._fxRaf=0,this._fxKey&&this._paintEffects(t,0),this._fxKey="";return}this._fxKey=e,this._fxRaf||(this._fxRaf=requestAnimationFrame(this._fxFrame))}_paintEffects(t,e,i=!1){let s=this.renderRoot.querySelector("canvas.fx-layer"),o=this.renderRoot.querySelector(".map-wrap");!s||!o||!this._view||!o.clientWidth||!o.clientHeight||this._view.drawEffects(s,o.clientWidth,o.clientHeight,this._colors(),t,e,i)}_paintRobot(t=this._tail){this._tail=t;let e=this.renderRoot.querySelector("canvas.robot-layer"),i=this.renderRoot.querySelector(".map-wrap");if(!e||!i||!this._view)return;let s=i.clientWidth,o=i.clientHeight;if(!s||!o)return;let r=this._pose??this._robotTarget(),a=this._trailEnd&&t.length?[this._trailEnd,...t]:t;this._view.drawRobotLayer(e,s,o,this._colors(),r,this._trail,a);let p=this.renderRoot.querySelector(".badge.on-robot"),u=this._robotTarget();if(p&&r&&u){let[h,_]=this._view.cmToScreen(r.x,r.y),[v,$]=this._view.cmToScreen(u.x,u.y);p.style.translate=`${(h-v).toFixed(1)}px ${(_-$).toFixed(1)}px`}}updated(t){if(t.has("hass")&&this._subscribe(),this._drawMap(),this._startEffects(),t.has("_moreOpen")){let s=this.renderRoot.querySelector("dialog.more");s&&this._moreOpen&&!s.open&&(s.classList.remove("closing"),s.showModal()),s&&!this._moreOpen&&s.open&&this._animateClose(s)}let e=this.renderRoot.querySelector(".startbar");if(e&&!this._optionsOpen){let s=this.renderRoot.querySelector(".legend");this._barH=e.offsetHeight+(s?s.offsetHeight+8:0)}let i=this.renderRoot.querySelector(".map-wrap");i&&!this._resize&&(this._resize=new ResizeObserver(()=>this._drawMap()),this._resize.observe(i))}async _subscribe(){if(!this.hass||!this._config||this._unsub||!this.isConnected)return;let t=this._config.robot;if(!t){try{t=(await this.hass.callWS({type:"mqtt_vacuum_hub/robots"}))[0]?.entry_id}catch{this._error="The MQTT Vacuum Hub integration isn't set up yet.";return}if(!t){this._error="No robots set up yet. Add one under Settings \u203A Devices & services.";return}}this._unsub||(this._subscribedTo=t,this._unsub=this.hass.connection.subscribeMessage(e=>this._onEvent(e),{type:"mqtt_vacuum_hub/subscribe",entry_id:t}),this._unsub.catch(e=>{this._error=e?.message??"Robot not found",this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._subscribedTo=void 0}_onEvent(t){if(t.removed){this._error="This robot was removed.";return}if(this._error=void 0,t.info&&(this._info=t.info),t.map!==void 0&&(this._map=t.map),t.state){let e=!this._state;if(this._state=t.state,e){let i=t.state.presets,s=i[Tt]?.value??void 0;this._thenMop=s==="vacuum_then_mop",this._op=s==="vacuum_then_mop"?"vacuum_and_mop":s,this._fan=i[Vt]?.value??void 0,this._water=i[qt]?.value??void 0}}}async _send(t,e={}){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/command",entry_id:this._info.entry_id,command:t,params:e})}catch(i){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${i?.message??i}`},bubbles:!0,composed:!0}))}}_has(t){return this._state?.capabilities.includes(t)??!1}_roomName(t){return this._info?.area_names[t]??this._state?.segments[t]??`Room ${t}`}get _running(){return qe.includes(this._state?.status??"")}_cleanParams(){let t={iterations:this._iterations};return this._op&&(t.operation_mode=this._op==="vacuum_and_mop"&&this._thenMop?"vacuum_then_mop":this._op),this._fan&&(t.fan_speed=this._fan),this._water&&this._op!=="vacuum"&&(t.water_usage=this._water),t}async _start(){let t=this._state?.status;if(this._running&&t!=="returning")return this._send("operation",{operation:"PAUSE"});if(t==="paused")return this._send("operation",{operation:"START"});if(this._mode==="goto"){if(!this._target)return;await this._send("go_to",{x:this._target[0],y:this._target[1]}),this._target=null;return}if(this._mode==="zone"){if(!this._zones.length)return;await this._send("clean_zones",{zones:this._zones,...this._cleanParams()}),this._zones=[];return}if(this._selected.length){await this._send("clean_segments",{segment_ids:this._selected,custom_order:!0,...this._cleanParams()}),this._selected=[];return}let e=this._cleanParams();e.operation_mode&&await this._send("set_preset",{capability:Tt,value:e.operation_mode}),e.fan_speed&&await this._send("set_preset",{capability:Vt,value:e.fan_speed}),e.water_usage&&await this._send("set_preset",{capability:qt,value:e.water_usage}),await this._send("operation",{operation:"START"})}_colors(){let t=getComputedStyle(this),e=(o,r)=>t.getPropertyValue(o).trim()||r,i=e("--primary-text-color","#212121"),s=e("--primary-color","#03a9f4");return{floor:D(i,.07),wall:D(i,.55),rooms:["rgba(100, 140, 230, 0.38)","rgba(110, 190, 120, 0.38)","rgba(230, 120, 165, 0.38)","rgba(230, 180, 70, 0.38)"],selected:D(s,.55),text:i,labelBg:e("--card-background-color","#fff"),primary:s,path:D(i,.6),noGo:e("--error-color","#db4437"),noMop:e("--info-color","#039be5"),warn:e("--warning-color","#ffa600"),robot:e("--card-background-color","#fff"),carpet:i,ramp:e("--accent-color","#ff9800"),threshold:D(i,.75),curtain:e("--purple-color","#926bc7")}}_drawMap(){let t=this.renderRoot.querySelector("canvas.map"),e=this.renderRoot.querySelector(".map-wrap");if(!t||!e||!this._view)return;let i=e.clientWidth,s=e.clientHeight;if(!i||!s)return;let o={};for(let a of Object.keys(this._state?.segments??{}))o[a]=this._roomName(a);this._view.draw(t,i,s,this._colors(),{selected:this._mode==="rooms"?this._selected:[],labels:o,zones:[],draftZone:this._draft,target:this._mode==="goto"?this._target:null,iconRooms:this._iconRooms(),skipRobot:!0}),this._paintRobot();let r=`${i}x${s}`;r!==this._layout&&(this._layout=r)}_animateClose(t){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){t.close();return}t.classList.add("closing");let e=()=>{t.classList.remove("closing"),this._moreOpen||t.close()};t.addEventListener("animationend",e,{once:!0}),setTimeout(()=>t.open&&t.classList.contains("closing")&&e(),400)}_zoneRect(t){let e=this._view,i=e.pixelSize,[s,o]=e.toScreen(t[0]/i,t[1]/i),[r,a]=e.toScreen(t[2]/i,t[3]/i);return{left:Math.min(s,r),top:Math.min(o,a),width:Math.abs(r-s),height:Math.abs(a-o)}}_wrapPos(t){let e=this.renderRoot.querySelector(".map-wrap").getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}_zoneDown(t,e,i,s){if(!this._view)return;t.stopPropagation(),t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId);let o=this._zones[e],r=this._zoneRect(o),a={tl:[r.left+r.width,r.top+r.height],tr:[r.left,r.top+r.height],bl:[r.left+r.width,r.top],br:[r.left,r.top]},[p,u]=this._wrapPos(t);this._zoneDrag={i:e,kind:i,id:t.pointerId,start:this._view.toCm(p,u),orig:[...o],fixed:s?this._view.toCm(...a[s]):[0,0]}}_zoneMove(t){let e=this._zoneDrag;if(!e||t.pointerId!==e.id||!this._view)return;let[i,s]=this._view.toCm(...this._wrapPos(t)),o;if(e.kind==="move"){let r=i-e.start[0],a=s-e.start[1];o=[e.orig[0]+r,e.orig[1]+a,e.orig[2]+r,e.orig[3]+a]}else if(o=[e.fixed[0],e.fixed[1],i,s],Math.abs(o[2]-o[0])<25||Math.abs(o[3]-o[1])<25)return;this._zones=this._zones.map((r,a)=>a===e.i?o:r)}_zoneUp(t){this._zoneDrag&&t.pointerId===this._zoneDrag.id&&(this._zoneDrag=null)}_addZone(){if(!this._view||this._zones.length>=5)return;let t=this.renderRoot.querySelector(".map-wrap");if(!t)return;let e=t.clientWidth,i=t.clientHeight,s=Math.min(e,i)*.15,o=this._zones.length*18,[r,a]=this._view.toCm(e/2-s+o,i/2-s+o),[p,u]=this._view.toCm(e/2+s+o,i/2+s+o);this._zones=[...this._zones,[r,a,p,u]]}_renderZones(){return this._mode!=="zone"||!this._view||!this._layout?g:this._zones.map((t,e)=>{let i=this._zoneRect(t),s=o=>d`<div class="handle ${o}" @pointerdown=${r=>this._zoneDown(r,e,"resize",o)}></div>`;return d`<div
        class="zone-box"
        style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px"
        @pointerdown=${o=>this._zoneDown(o,e,"move")}
        @pointermove=${o=>this._zoneMove(o)}
        @pointerup=${o=>this._zoneUp(o)}
        @pointercancel=${o=>this._zoneUp(o)}
      >
        <span class="zone-label">${e+1}</span>
        ${s("tl")}${s("tr")}${s("bl")}${s("br")}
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
        <div class="dialog-body">${this._moreOpen?this._renderMore():g}</div>
      </dialog>`}_renderHeader(){let t=this._state,e=this._running,i=at(t.dock_status),s=Mt(t.status);return t.status==="error"&&t.error?s=t.error:e&&t.current.area!=null?s+=` \xB7 ${(t.current.area/1e4).toFixed(1)} m\xB2 \xB7 ${Et(Math.round((t.current.time??0)/60))}`:i&&(s+=` \xB7 ${i.toLowerCase()}`),d`
      <div class="header">
        <div class="icon"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div>
        <div class="title">
          <div class="name">${this._config?.title??this._info.name}</div>
          <div class="sub">${t.online?s:"Offline"}</div>
        </div>
        <div class="right">
          <div class="right-top">
          ${this._consChip()}
          ${t.battery!=null?d`<div class="battery"><ha-icon icon=${Be(t.battery,t.battery_status)}></ha-icon>${t.battery}%</div>`:g}
          </div>
        </div>
      </div>
    `}_renderMain(){let t=this._state,e=[["rooms","Rooms","MapSegmentationCapability"]];this._has("ZoneCleaningCapability")&&e.push(["zone","Zone","ZoneCleaningCapability"]),this._has("GoToLocationCapability")&&e.push(["goto","Go to","GoToLocationCapability"]);let i=this._view?Math.min(1.25,Math.max(.5,this._view.aspect)):.7,s=this._camera(),o=!!this._info.manual_control,r=s.ok||o,a=this._viewMode==="cam"&&r,p=e.length>1?d`<div class="seg grow">
            ${e.map(([u,h])=>d`<button class=${this._mode===u?"on":""} @click=${()=>this._setMode(u)}>${h}</button>`)}
          </div>`:d`<div class="grow"></div>`;return d`
      ${this._renderHeader()}
      <div class="tabs-row">
        ${a?d`<div class="grow drive-title"><b>Manual control</b><span>${this._driveStatus()}</span></div>`:p}
        ${r?d`<div class="seg">
              <button class=${a?"":"on"} aria-label="Show map" aria-pressed=${a?"false":"true"} @click=${()=>this._viewMode="map"}>
                <ha-icon icon="mdi:map-outline"></ha-icon>
              </button>
              <button
                class=${a?"on":""}
                aria-label=${s.ok?"Show camera":"Drive by hand"}
                title=${s.ok?"Camera and joystick":"Drive by hand"}
                aria-pressed=${a?"true":"false"}
                @click=${()=>this._viewMode="cam"}
              >
                <ha-icon icon=${s.ok?"mdi:video-outline":"mdi:gamepad-variant-outline"}></ha-icon>
              </button>
            </div>`:g}
      </div>
      <div class="map-wrap" style="aspect-ratio: 1 / ${i}">
        ${a?s.ok?this._renderCamera(s.stateObj):this._renderNoVideo(s.missing):this._map?d`<canvas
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
        ${a?g:this._renderRoomIcons()} ${a?g:this._renderBadges()}
        ${a?g:this._renderZones()}
        ${!a&&this._mode==="zone"&&this._map&&this._zones.length<5?d`<button class="map-btn" @click=${()=>this._addZone()}>
              <ha-icon icon="mdi:plus"></ha-icon>Add zone
            </button>`:g}
      </div>
      ${s.missing&&!o?d`<div class="cam-note">Camera ${this._config.camera_entity} is unavailable, showing the map.</div>`:g}
      ${a?g:this._renderLegend()}
      ${a&&this._info.manual_control?this._renderJoystick():this._renderStartBar()} ${this._renderTiles()}
    `}_robotBadge(){let t=this._state;switch(t.status){case"cleaning":{let e=t.presets[Tt]?.value??"vacuum";return e==="mop"?"mop":e==="vacuum_and_mop"||e==="vacuum_then_mop"?"both":"vacuum"}case"returning":return"returning";case"paused":return"paused";case"error":return"error";case"manual_control":return"manual";case"moving":return"moving";case"docked":return t.battery_status==="charging"&&(t.battery??100)<100?"charging":"sleeping"}return null}_dockBadge(){switch(this._state.dock_status){case"emptying":return"emptying";case"cleaning":return"washing";case"drying":return"drying";case"error":return"dock-error"}return null}_renderBadges(){if(this._config?.animations===!1||!this._view||!this._layout||!this._state)return g;let t={charging:"mdi:lightning-bolt",vacuum:"mdi:fan",mop:"mdi:water",returning:"mdi:home-import-outline",paused:"mdi:pause",error:"mdi:alert",manual:"mdi:gamepad-variant-outline",moving:"mdi:navigation-variant",emptying:"mdi:arrow-collapse-down",washing:"mdi:water",drying:"mdi:heat-wave","dock-error":"mdi:alert"},e={charging:"Charging",sleeping:"Resting",vacuum:"Vacuuming",mop:"Mopping",both:"Vacuuming and mopping",returning:"Going home",paused:"Paused",error:"Error",manual:"Manual control",moving:"Moving",emptying:"Emptying dustbin",washing:"Washing mops",drying:"Drying mops","dock-error":"Dock error"},i=(p,u,h)=>{let _=p==="sleeping"?d`<span class="z z1">z</span><span class="z z2">z</span><span class="z z3">Z</span>`:p==="both"?d`<ha-icon class="i-vacuum" icon="mdi:fan"></ha-icon><ha-icon class="i-drop" icon="mdi:water"></ha-icon>`:p==="washing"?d`<ha-icon icon="mdi:water"></ha-icon><span class="bubble b1"></span><span class="bubble b2"></span>`:d`<ha-icon icon=${t[p]}></ha-icon>`,[v,$]=this._layout.split("x").map(Number),k=h==="left"?u[0]-24:u[0]-2,S=u[1]-29;return k=Math.max(4,Math.min(v-30,k)),S<4&&(S=u[1]+8),S=Math.min($-30,S),d`<div
        class="badge ${p} ${h==="left"?"on-robot":""}"
        style="left:${k}px;top:${S}px"
        role="img"
        aria-label=${e[p]}
        title=${e[p]}
      >
        ${_}
      </div>`},s=this._view.entityScreen("robot_position"),o=this._view.entityScreen("charger_location"),r=this._robotBadge(),a=this._dockBadge();return d`${s&&r?i(r,s,"left"):g}${o&&a?i(a,o,"right"):g}`}_iconRooms(){if(!this._config?.room_icons)return[];let t=this._info?.area_icons??{};return Object.keys(this._state?.segments??{}).filter(e=>t[e])}_renderRoomIcons(){let t=this._iconRooms();if(!t.length||!this._view||!this._layout)return g;let e=this._info.area_icons,i=this._mode==="rooms"?this._selected:[];return this._view.labelSpots().filter(s=>t.includes(s.id)).map(s=>{let o=i.indexOf(s.id);return d`<div class="room-icon" style="left:${s.x}px;top:${s.y}px" role="img" aria-label=${this._roomName(s.id)} title=${this._roomName(s.id)}>
          <ha-icon icon=${e[s.id]}></ha-icon>
          ${o>=0?d`<span class="room-order">${o+1}</span>`:g}
        </div>`})}_renderLegend(){let t=this._view?.features()??[];if(!t.length)return g;let e={no_go_area:"No-go zone",no_mop_area:"No-mop zone",virtual_wall:"Virtual wall",carpet:"Carpet",ramp:"Ramp",threshold:"Threshold",curtain:"Curtain",obstacle:"Obstacle"};return d`<div class="legend">
      ${t.map(i=>d`<span><i class="sw ${i}"></i>${e[i]}</span>`)}
    </div>`}_camera(){let t=this._config?.camera_entity;if(!t||!this.hass)return{ok:!1,missing:!1};let e=this.hass.states[t];return!e||e.state==="unavailable"?{ok:!1,missing:!0}:{ok:!0,missing:!1,stateObj:e}}_renderNoVideo(t){return d`<div class="cam no-video">
      <ha-icon icon="mdi:video-off-outline"></ha-icon>
      <span>${t?"Camera unavailable":"No camera"}</span>
      <small>${t?"You can still drive with the joystick":"Add one in the card settings, or just drive"}</small>
    </div>`}_renderCamera(t){if(customElements.get("ha-camera-stream"))return d`<ha-camera-stream class="cam" .hass=${this.hass} .stateObj=${t} muted allow-exoplayer></ha-camera-stream>`;let e=t.attributes?.entity_picture;return e?d`<img class="cam" alt="Camera ${t.attributes?.friendly_name??""}" src=${`${e}&t=${Math.floor(Date.now()/5e3)}`} />`:d`<div class="msg">No picture from the camera</div>`}_label(t,e){let i=this._lastLabel[t];i!==void 0&&i!==e&&(this._animUntil[t]=Date.now()+400),this._lastLabel[t]=e;let s=Date.now()<(this._animUntil[t]??0);return fe(e,d`<span class="start-label ${s?"anim":""}">${e}</span>`)}async _dockFromDrive(){this._stickEnd(),this._docking=!0;try{await this._manual("dock")}finally{this._docking=!1}}get _driving(){return this._state?.status==="manual_control"}_driveStatus(){if(!this._info?.manual_control)return"Not supported by this robot";if(!this._driving)return this._state?.status==="docked"?"Docked":Mt(this._state?.status??null);let[t,e]=this._knob;return Math.hypot(t,e)<.15?"Ready":Math.abs(e)>=Math.abs(t)?e<0?"Moving forward":"Moving back":t>0?"Turning right":"Turning left"}async _manual(t,e=0,i=0){if(!(!this.hass||!this._info))try{await this.hass.callWS({type:"mqtt_vacuum_hub/manual",entry_id:this._info.entry_id,action:t,velocity:e,angle:i})}catch(s){t!=="move"&&this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Robot: ${s?.message??s}`},bubbles:!0,composed:!0}))}}_sendStick(){let[t,e]=this._knob;this._manual("move",Math.round(-e*this._speed*100)/100,Math.round(t*120))}_stickPos(t){let e=t.currentTarget.getBoundingClientRect(),i=(t.clientX-e.left-e.width/2)/(e.width/2-20),s=(t.clientY-e.top-e.height/2)/(e.height/2-20),o=Math.hypot(i,s);o>1&&([i,s]=[i/o,s/o]),this._knob=[i,s]}_renderJoystick(){let t=this._barH||150,e=t-24,i=Math.round(e*.34),s=e/2-i/2-4,[o,r]=this._knob,a=this._driving;return d`<div class="joy-panel" style="height:${t}px">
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
          style="width:${i}px;height:${i}px;transform:translate(${o*s}px, ${r*s}px)"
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
    </div>`}_setMode(t){this._mode=t,this._draft=null}_summary(){return this._mode==="zone"?this._zones.length?[`${this._zones.length} zone${this._zones.length>1?"s":""}`,"drag a zone to move it, its corners to resize"]:["No zone yet","tap Add zone, or drag on the map with a mouse"]:this._mode==="goto"?this._target?["Go to point","tap to move the pin"]:["Go to point","tap the map to place a pin"]:this._selected.length?[`${this._selected.length} room${this._selected.length>1?"s":""}`,this._selected.map(t=>this._roomName(t)).join(" \u2192 ")]:["Whole home","or tap rooms on the map"]}_renderStartBar(){let t=this._state,e=t.presets[Tt],i=e?Ve.filter(v=>e.options.includes(v)):[],[s,o]=this._summary(),r="Start";this._running?r="Pause":t.status==="paused"?r="Resume":this._mode==="goto"&&(r="Go");let a=this._running||t.status==="paused",p=r!=="Start"&&r!=="Go"?!0:this._mode==="zone"?this._zones.length>0:this._mode==="goto"?!!this._target:!0,u=t.presets[Vt],h=t.presets[qt],_=[u&&this._fan?`${j(this._fan)} suction`:null,h&&this._water&&this._op!=="vacuum"?`${j(this._water)} water`:null,`${this._iterations}\xD7`].filter(Boolean).join(" \xB7 ");return d`
      <div class="startbar">
        <div class="summary"><b>${s}</b><span>${o}</span>
          ${this._selected.length&&this._mode==="rooms"?d`<button class="text-btn" @click=${()=>this._selected=[]}>Clear</button>`:g}
        </div>
        <div class="row">
          ${i.length>1?d`<div class="seg inner">
                ${i.map(v=>d`<button class=${this._op===v?"on":""} @click=${()=>this._op=v}>${j(v)}</button>`)}
              </div>`:d`<div class="spacer"></div>`}
          <button class="start" ?disabled=${!p} @click=${this._start}>
            ${this._label("start",r)}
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
          <span>${_}</span><b>${this._optionsOpen?"Hide":"Options"}</b>
        </button>
        <div class="options-wrap ${this._optionsOpen?"open":""}" ?inert=${!this._optionsOpen}>
          <div class="options">
              ${u?this._optRow("Suction",u.options,this._fan,v=>this._fan=v):g}
              ${h&&this._op!=="vacuum"?this._optRow("Water",h.options,this._water,v=>this._water=v):g}
              ${this._optRow("Passes",["1","2","3"],String(this._iterations),v=>this._iterations=Number(v),v=>`${v}\xD7`)}
              ${e?.options.includes("vacuum_then_mop")&&this._op==="vacuum_and_mop"?this._optRow("Order",["together","then"],this._thenMop?"then":"together",v=>this._thenMop=v==="then",v=>v==="then"?"Vacuum first, then mop":"Together"):g}
            </div>
        </div>
      </div>
    `}_optRow(t,e,i,s,o=j){return d`<div class="opt">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(r=>d`<button class=${i===r?"on":""} @click=${()=>s(r)}>${o(r)}</button>`)}
      </div>
    </div>`}_renderControls(){let t=(e,i,s,o=!0)=>o?d`<button class="ctl" @click=${s}><ha-icon icon=${e}></ha-icon><span>${i}</span></button>`:g;return d`<div class="controls">
      ${t("mdi:stop","Stop",()=>this._send("operation",{operation:"STOP"}))}
      ${t("mdi:home-import-outline","Dock",()=>this._send("operation",{operation:"HOME"}))}
      ${t("mdi:map-marker-question-outline","Locate",()=>this._send("locate"),this._has("LocateCapability"))}
      ${t("mdi:delete-empty-outline","Empty bin",()=>this._send("empty_dock"),this._has("AutoEmptyDockManualTriggerCapability"))}
    </div>`}_worstConsumable(){let e=Object.values(this._state.consumables).map(i=>({...i,pct:zt(i)})).filter(i=>i.pct!=null).sort((i,s)=>i.pct-s.pct)[0];return!e||e.pct>=Ct?null:{name:e.name,pct:e.pct,bad:e.pct<=0}}_dockProblem(){let t=this._state?.dock_components??{},e=null;for(let[i,s]of be){let[o,r]=_e[t[i]??""]??["","muted"];if(r==="bad")return{name:s,pct:0,bad:!0,text:`${s} ${o.toLowerCase()}`};r==="warn"&&!e&&(e={name:s,pct:0,bad:!1,text:`${s} not inserted`})}return e}_consChip(){let t=this._worstConsumable(),e=this._dockProblem(),i=e&&(e.bad||!t?.bad)?{...e}:t?{...t,text:""}:null;return i?i.text?d`<button class="cons-chip ${i.bad?"bad":"warn"}" title=${i.text} aria-label=${i.text} @click=${()=>this._moreOpen=!0}>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>${i.text}
      </button>`:d`<button
      class="cons-chip ${i.bad?"bad":"warn"}"
      title=${i.bad?`${i.name} needs replacing`:`${i.name} ${i.pct}% left`}
      aria-label=${i.bad?`${i.name} needs replacing`:`${i.name} ${i.pct}% left`}
      @click=${()=>this._moreOpen=!0}
    >
      <ha-icon icon="mdi:alert-circle-outline"></ha-icon>${i.name}
    </button>`:g}_renderTiles(){let t=this._state,i=Object.values(t.consumables).map(p=>({...p,pct:zt(p)})).filter(p=>p.pct!=null).sort((p,u)=>p.pct-u.pct)[0],s="All good",o="";i&&i.pct<=0?(s=`${i.name}: replace`,o="bad"):i&&i.pct<Ct&&(s=`${i.name} ${i.pct}%`,o="warn");let r=this._has("AutoEmptyDockManualTriggerCapability")||!!t.dock_status,a=at(t.dock_status)??"Idle";return d`<div class="bottom-row">
      <button class="icon-btn" aria-label="Send to dock" title="Send to dock" ?disabled=${this._docking} @click=${()=>this._driving?this._dockFromDrive():this._send("operation",{operation:"HOME"})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      ${this._has("LocateCapability")?d`<button class="icon-btn" aria-label="Locate robot" title="Locate robot" @click=${()=>this._send("locate")}>
            <ha-icon icon="mdi:map-marker-question-outline"></ha-icon>
          </button>`:g}
      <span class="spacer"></span>
      <button class="icon-btn" aria-label="Dock, consumables and settings" title="Dock, consumables and settings" @click=${()=>this._moreOpen=!0}>
        <ha-icon icon="mdi:cog-outline"></ha-icon>
      </button>
    </div>`}_moreHint(){let t=this._state,i=Object.values(t.consumables).map(s=>({...s,pct:zt(s)})).filter(s=>s.pct!=null).sort((s,o)=>s.pct-o.pct)[0];return i&&i.pct<=0?d`<span class="bad"><ha-icon icon="mdi:alert-circle"></ha-icon>${i.name} needs replacing</span>`:i&&i.pct<Ct?d`<span class="warn">${i.name} ${i.pct}%</span>`:at(t.dock_status)??""}_renderDockParts(){let t=this._state?.dock_components??{},e=be.filter(([i])=>t[i]);return e.length?d`<div class="dock-parts">
      ${e.map(([i,s,o])=>{let[r,a]=_e[t[i]]??[t[i],"muted"];return d`<div class="dock-part lvl-${a}">
          <span class="dock-part-icon"><ha-icon icon=${o}></ha-icon></span>
          <span class="dock-part-text"><span>${s}</span><span class="dock-part-state">${r}</span></span>
          ${a==="bad"?d`<ha-icon class="cons-alert" icon="mdi:alert-circle" aria-hidden="true"></ha-icon>`:g}
        </div>`})}
    </div>`:g}_renderMore(){let t=this._state,e=[["CarpetModeControlCapability","Carpet boost"],["ObstacleAvoidanceControlCapability","Obstacle avoidance"],["PetObstacleAvoidanceControlCapability","Pet waste detection"],["KeyLockCapability","Child lock"]],i=Object.entries(t.consumables);return d`
      <div class="header">
        <div class="title"><div class="name">${this._info.name}</div><div class="sub">${Mt(t.status)}</div></div>
        <button class="close" aria-label="Close" @click=${()=>this._moreOpen=!1}><ha-icon icon="mdi:close"></ha-icon></button>
      </div>

      ${this._has("AutoEmptyDockManualTriggerCapability")||t.dock_status||Object.keys(t.dock_components??{}).length?d`<h3 id="sec-dock">Dock</h3>
            <div class="rowline"><span>Status</span><span class="muted">${at(t.dock_status)??"Idle"}</span></div>
            ${this._renderDockParts()}
            ${this._has("AutoEmptyDockManualTriggerCapability")?d`<div class="rowline"><span>Empty the dustbin now</span><button class="small-btn" @click=${()=>this._send("empty_dock")}>Empty</button></div>`:g}`:g}

      ${i.length?d`<h3 id="sec-consumables">Consumables</h3>
            ${i.map(([s,o])=>{let r=zt(o),a=(o.value??1)<=0||r===0,p=r!=null?r<Ct:(o.value??0)<600,u=o.unit==="%"?`${o.value??"\u2013"}%`:r!=null?`${r}% \xB7 ${Et(o.value)}`:Et(o.value);return d`<div class="cons">
                <div class="cons-main">
                  <div class="cons-top">
                    <span>${o.name}</span>
                    ${a?d`<ha-icon class="cons-alert" icon="mdi:alert-circle" title="Needs replacing" aria-label="Needs replacing"></ha-icon>`:g}
                    <span class="cons-val ${a?"bad":p?"warn":"muted"}">${u}</span>
                  </div>
                  ${r!=null?d`<div class="bar"><div class=${p?"low":""} style="width:${Math.max(0,Math.min(100,r))}%"></div></div>`:g}
                </div>
                <button class="small-btn" @click=${()=>this._confirmReset(s,o.name)}>Reset</button>
              </div>`})}`:g}

      <h3 id="sec-settings">Robot settings</h3>
      ${t.carpet_sensor_mode?this._settingSeg("On carpets",t.carpet_sensor_mode.options,t.carpet_sensor_mode.value,s=>this._send("set_carpet_sensor_mode",{value:s})):g}
      ${e.filter(([s])=>s in t.toggles).map(([s,o])=>d`<div class="rowline">
            <span>${o}</span>
            <ha-switch .checked=${t.toggles[s]} @change=${r=>this._send("set_toggle",{capability:s,value:r.target.checked})}></ha-switch>
          </div>`)}
      ${t.volume!=null?d`<div class="rowline">
            <span>Volume</span>
            <input type="range" min="0" max="100" .value=${String(t.volume)} aria-label="Volume"
              @change=${s=>this._send("set_volume",{value:Number(s.target.value)})} />
          </div>`:g}
      ${t.total.count!=null?d`<h3>Totals</h3>
            <div class="stats">
              <div><span>Area</span><b>${t.total.area!=null?Math.round(t.total.area/1e4):"\u2013"} m²</b></div>
              <div><span>Cleanups</span><b>${t.total.count}</b></div>
              <div><span>Run time</span><b>${t.total.time!=null?Math.round(t.total.time/3600):"\u2013"} h</b></div>
            </div>`:g}
      ${this._info.has_rest?g:d`<p class="note">Mop washing and drying, wash temperature and more need the robot's address. Add it in the integration's settings.</p>`}
    `}_settingSeg(t,e,i,s){return d`<div class="rowline">
      <span>${t}</span>
      <div class="seg inner small">
        ${e.map(o=>d`<button class=${i===o?"on":""} @click=${()=>s(o)}>${j(o)}</button>`)}
      </div>
    </div>`}_confirmReset(t,e){confirm(`Reset ${e}? Do this after replacing or cleaning it.`)&&this._send("reset_consumable",{consumable:t})}};X.properties={_docking:{state:!0},hass:{attribute:!1},_config:{state:!0},_info:{state:!0},_state:{state:!0},_map:{state:!0},_error:{state:!0},_mode:{state:!0},_selected:{state:!0},_zones:{state:!0},_draft:{state:!0},_target:{state:!0},_op:{state:!0},_fan:{state:!0},_water:{state:!0},_iterations:{state:!0},_thenMop:{state:!0},_optionsOpen:{state:!0},_moreOpen:{state:!0},_viewMode:{state:!0},_knob:{state:!0},_speed:{state:!0},_layout:{state:!0}},X.styles=U`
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
  `;var Ct=15,be=[["water_tank_clean","Clean water","mdi:water"],["water_tank_dirty","Dirty water","mdi:water-outline"],["detergent","Detergent","mdi:bottle-tonic-outline"],["dustbag","Dust bag","mdi:delete-variant"]],_e={ok:["OK","ok"],empty:["Empty","bad"],full:["Full","bad"],missing:["Not inserted","warn"],unknown:["Unknown","muted"]};function zt(c){return c.value==null?null:c.unit==="%"?Math.max(0,Math.round(c.value)):c.max?Math.max(0,Math.min(100,Math.round(c.value/c.max*100))):null}function Be(c,n){let t=Math.max(10,Math.min(100,Math.round(c/10)*10));return n==="charging"?t===100?"mdi:battery-charging-100":`mdi:battery-charging-${t}`:t===100?"mdi:battery":`mdi:battery-${t}`}var We={robot:"Robot",title:"Title (optional)",rotate:"Rotate map",mirror_x:"Mirror left\u2013right",mirror_y:"Mirror up\u2013down",animations:"Animations: status badges, gliding robot, room glow, sparkles and bubbles",room_icons:"Show rooms as their Home Assistant area icon instead of their name",camera_entity:"Camera (optional, adds a camera view with a joystick)"},J=class extends O{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return d``;let t=[{name:"robot",selector:{select:{mode:"dropdown",options:this._robots.map(e=>({value:e.entry_id,label:e.name}))}}},{name:"title",selector:{text:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:[{value:"0",label:"No rotation"},{value:"90",label:"90\xB0 clockwise"},{value:"180",label:"180\xB0"},{value:"270",label:"90\xB0 counter-clockwise"}]}}},{type:"grid",name:"",schema:[{name:"mirror_x",selector:{boolean:{}}},{name:"mirror_y",selector:{boolean:{}}}]},{name:"camera_entity",selector:{entity:{domain:"camera"}}},{name:"animations",selector:{boolean:{}}},{name:"room_icons",selector:{boolean:{}}}];return d`
      <ha-form
        .hass=${this.hass}
        .data=${{...this._config,rotate:String(this._config.rotate??0),animations:this._config.animations!==!1}}
        .schema=${t}
        .computeLabel=${e=>We[e.name]??e.name}
        @value-changed=${this._changed}
      ></ha-form>
      ${this._robots.length===0?d`<p>No robots found. Set one up under Settings › Devices & services › Add integration › MQTT Vacuum Hub.</p>`:""}
    `}_changed(t){let e={...t.detail.value},i=Number(e.rotate)||0;i?e.rotate=i:delete e.rotate;for(let o of["title","mirror_x","mirror_y","camera_entity","room_icons"])e[o]||delete e[o];e.animations!==!1&&delete e.animations;let s=e;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:s},bubbles:!0,composed:!0}))}};J.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}},J.styles=U`
    p {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `;var dt=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],we=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ve=["var(--primary-color)","#ffb74d","#ce93d8","#81c784","#4db6ac","#f06292","#a1887f","#90a4ae"],Bt={planned:"Planned",done:"Done",partial:"Done, some rooms missed",missed:"Missed",skipped:"Skipped",moved:"Moved to the next day",waiting:"Waiting",running:"Cleaning now",paused:"Paused, someone came home",stopped:"Stopped",error:"Error",off:"Off, auto cleaning is off"},Fe=[["resume","Pause, dock, and finish later","Goes home now. When everyone has left again it cleans only the rooms that are left."],["finish","Finish this room, then dock","The rest is cleaned next time the house is empty."],["restart","Stop, dock, and start over later","Runs the whole plan again once the house is empty."],["ignore","Keep cleaning","People at home only matter for starting."]],Ye={vacuum:"Vacuum",mop:"Mop",vacuum_and_mop:"Vacuum and mop",vacuum_then_mop:"Vacuum, then mop"},xe=c=>Ye[c]??j(c),ye=["vacuum","mop","vacuum_and_mop","vacuum_then_mop"],Ke=(c,n)=>(ye.indexOf(c)+1||99)-(ye.indexOf(n)+1||99),Xe=[["reminder","Reminder on cleaning days","So floors can be cleared before it starts"],["start","Cleaning started","When the robot leaves the dock"],["end","Cleaning finished or stopped","Also if it stops with an error"]];function G(c){let[n,t,e]=c.split("-").map(Number);return new Date(n,t-1,e)}function lt(c,n){let t=G(c),e=`${dt[(t.getDay()+6)%7]} ${t.getDate()} ${we[t.getMonth()]}`;if(n&&c===n)return`Today, ${e}`;if(n){let i=G(n);if(i.setDate(i.getDate()+1),i.getTime()===t.getTime())return`Tomorrow, ${e}`}return e}function ct(c){return JSON.parse(JSON.stringify(c))}function Je(c){let n=c.replace(/^notify\./,"");return n==="persistent_notification"?"HA notification":n.replace(/^mobile_app_/,"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase())}var Z=class extends O{constructor(){super(...arguments);this._filter="all";this._dialog="";this._confirmDelete=!1;this._busy="";this._saveState="";this._saving=!1;this._saveAgain=!1;this._dirty=!1;this._createdHere=!1;this._savedJson="";this._sentResume="";this._resumeOpen=!1}static getConfigElement(){return document.createElement("mqtt-schedule-card-editor")}static getStubConfig(){return{weeks:3}}setConfig(t){this._config={weeks:3,...t},this._unsub&&(this._unsubscribe(),this.isConnected&&this._subscribe())}getCardSize(){return 8}getGridOptions(){return{columns:12,min_columns:6}}connectedCallback(){super.connectedCallback(),this.hass&&!this._unsub&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe()}willUpdate(t){t.has("hass")&&this.hass&&!this._unsub&&this.isConnected&&this._subscribe()}updated(){let t=this.renderRoot.querySelector("dialog");t&&this._dialog&&!t.open&&(t.classList.remove("closing"),t.showModal())}_subscribe(){this.hass&&(this._unsub=this.hass.connection.subscribeMessage(t=>{this._data=t,this._error=void 0},{type:"mqtt_vacuum_hub/schedule/subscribe",weeks:this._config?.weeks??3}),this._unsub.catch(t=>{this._error=t?.message??String(t),this._unsub=void 0}))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}async _ws(t,e=""){if(this.hass){this._busy=e;try{return await this.hass.callWS({...t,type:`mqtt_vacuum_hub/schedule/${t.type}`})}finally{this._busy=""}}}_tomorrow(){let t=G(this._data.today);return t.setDate(t.getDate()+1),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}_setResume(t){let e=t.value;!e||e<this._tomorrow()||e===this._data?.auto_resume||e===this._sentResume||(this._sentResume=e,this._ws({type:"auto",on:!1,resume:e}).catch(i=>this._toast(i.message??String(i))))}_toast(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}get _robots(){let t=this._data?.robots??[],e=this._config?.robots;return e?.length?t.filter(i=>e.includes(i.entry_id)):t}get _plans(){let t=new Set(this._robots.map(e=>e.entry_id));return(this._data?.plans??[]).filter(e=>this._robotsOf(e).some(i=>t.has(i)))}_color(t){let e=(this._data?.plans??[]).findIndex(i=>i.id===t);return ve[(e<0?0:e)%ve.length]}_robot(t){return this._data?.robots.find(e=>e.entry_id===t)}_robotsOf(t){return t.robots?.length?t.robots:t.robot?[t.robot]:[]}_roomName(t){let[e,i]=t.includes("/")?t.split("/",2):["",t];return this._robot(e)?.rooms[i]??`Room ${i}`}_roomNames(t,e){let i=e??t.rooms;return i.length?i.map(s=>this._roomName(s.includes("/")?s:`${t.robot}/${s}`)).join(", "):"Whole home"}_rule(t,e=!0){let i=[],s=t.repeat;return s.type==="interval"?i.push(s.every===1?"Every day":`Every ${s.every} days`):i.push(s.days.length===7?"Every day":s.days.map(o=>dt[o]).join(", ")),t.mode.operation_mode&&i.push(xe(t.mode.operation_mode)),i.push(this._roomNames(t)),e&&t.presence.only_when_away&&i.push("when nobody's home"),i.filter(Boolean).join(" \xB7 ")}_shortNext(t){if(!t.enabled)return{text:"Off",warn:!1};if(!this._data?.auto)return{text:"Paused",warn:!0};let e=t.today,i=t.next?lt(t.next,this._data.today):"",s=/^(Today|Tomorrow)\b/.exec(i)?.[1],o=t.next?`${s??`Next ${i}`}${t.skip_next?" (skipped)":""}`:"Nothing planned";return e?.state==="running"?{text:"Cleaning now",warn:!1}:e?.state==="paused"?{text:"Today: paused",warn:!0}:e?.state==="waiting"?t.presence.only_when_away&&this._peopleHome(t).length>0?{text:"Today: waiting",warn:!0}:{text:`Today ${t.window.start}\u2013${t.window.end}`,warn:!1}:e&&["done","partial","skipped","missed","moved","error"].includes(e.state)?{text:`${e.state==="done"?"Done today":e.state==="moved"?"Moved":`Today: ${Bt[e.state]?.toLowerCase()}`} \xB7 ${o}`,warn:["partial","missed","error"].includes(e.state)}:{text:o,warn:!1}}_nextText(t){if(!t.enabled)return"Off";if(!this._data?.auto)return"Paused, auto cleaning is off";let e=t.today;if(e?.state==="running")return"Cleaning now";if(e?.state==="paused")return"Paused, continues when the house is empty";if(e?.state==="waiting")return t.presence.only_when_away&&this._peopleHome(t).length>0?`Today, waiting for an empty house until ${t.window.end}`:`Today, ${t.window.start}\u2013${t.window.end}`;let i=e&&["done","partial","skipped","missed","moved","error"].includes(e.state)?`Today: ${Bt[e.state]?.toLowerCase()} \xB7 `:"";return t.next?`${i}Next: ${lt(t.next,this._data.today)}${t.skip_next?" (next one skipped)":""}`:`${i}Nothing planned`}_persons(){return Object.keys(this.hass?.states??{}).filter(t=>t.startsWith("person.")).sort()}_planPeople(t){return t.presence.people?.length?t.presence.people:this._persons()}_peopleHome(t){return this.hass?this._planPeople(t).filter(e=>this.hass.states[e]?.state==="home").map(e=>String(this.hass.states[e]?.attributes.friendly_name??e)):[]}render(){if(!this._config||!this.hass)return g;if(this._error)return d`<ha-card><div class="msg">Couldn't load the schedule: ${this._error}<br />Is MQTT Vacuum Hub installed and set up?</div></ha-card>`;if(!this._data)return d`<ha-card><div class="msg">Loading…</div></ha-card>`;if(!this._data.robots.length)return d`<ha-card><div class="msg">No robots yet. Add one under Settings → Devices & services.</div></ha-card>`;let e=this._plans,i=e.filter(o=>o.enabled).length,s=this._robots;return d`
      <ha-card>
        <div class="header">
          <div class="icon"><ha-icon icon="mdi:calendar-clock"></ha-icon></div>
          <div class="title">
            <div class="name">${this._config.title||"Cleaning schedule"}</div>
            <div class="sub">
              ${s.length>1?`${s.length} vacuums \xB7 `:""}${e.length?`${i} of ${e.length} plan${e.length===1?"":"s"} on`:"No plans yet"}
            </div>
          </div>
          <button class="square" aria-label="New plan" title="New plan" @click=${()=>this._newPlan()}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </div>

        ${this._renderAuto()} ${this._renderToday()}
        ${s.length>1?d`<div class="chips">
              ${[["all","All vacuums"],...s.map(o=>[o.entry_id,o.name])].map(([o,r])=>d`<button class="chip ${this._filter===o?"on":""}" aria-pressed=${this._filter===o} @click=${()=>this._filter=o}>
                    ${r}
                  </button>`)}
            </div>`:g}
        ${this._renderCalendar()}
        <hr class="divider" />
        ${this._renderPlans()}
      </ha-card>
      ${this._renderDialog()}
    `}_renderAuto(){let t=this._data,e=t.auto?"On":t.auto_resume?`Off until ${lt(t.auto_resume,t.today)}`:"Off",i=!t.auto&&this._resumeOpen;return d`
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
          @change=${s=>{let o=s.target.checked;this._resumeOpen=!o,this._ws({type:"auto",on:o})}}
        ></ha-switch>
      </div>
      ${i?d`<div class="resume">
            <label for="resume">Turn back on automatically</label>
            <input
              id="resume"
              type="date"
              min=${this._tomorrow()}
              .value=${t.auto_resume??""}
              @change=${s=>this._setResume(s.target)}
              @blur=${s=>this._setResume(s.target)}
            />
            ${t.auto_resume?d`<button class="small" @click=${()=>this._ws({type:"auto",on:!1,resume:null})}>No date</button>`:g}
          </div>`:g}
    `}_renderToday(){if(!this._data.auto)return g;let e=this._plans,i=e.find(u=>u.today?.state==="running");if(i)return d`<div class="banner info">
        <ha-icon icon="mdi:robot-vacuum"></ha-icon>
        <div class="grow">
          <div class="banner-title">Cleaning now: ${i.name}</div>
          <div class="banner-sub">${this._robotNames(i)} · ${this._roomNames(i,i.today?.rooms??null)}</div>
        </div>
      </div>`;let s=e.find(u=>u.today?.state==="paused"),o=e.find(u=>u.today?.state==="waiting"&&u.presence.only_when_away&&this._peopleHome(u).length),r=s??o;if(!r)return g;let a=this._peopleHome(r),p=a.length?`${a.join(" and ")} ${a.length===1?"is":"are"} home. `:"";return d`<div class="banner warn">
      <ha-icon icon="mdi:account-multiple-outline"></ha-icon>
      <div class="grow">
        <div class="banner-title">${s?"Paused: someone came home":"Today: waiting for an empty house"}</div>
        <div class="banner-sub">
          ${p}"${r.name}" ${s?"continues":"starts"} when everyone has left, until ${r.window.end}.
        </div>
      </div>
    </div>`}_visible(t){let e=this._plans.find(i=>i.id===t.plan);return e?this._filter==="all"||this._robotsOf(e).includes(this._filter):!1}_renderMark(t){let e=this._color(t.plan);if(t.status==="missed"||t.status==="error")return d`<ha-icon class="mark-icon" icon="mdi:alert" style="color:var(--warning-color, #ffa600)"></ha-icon>`;if(t.status==="partial")return d`<span class="dot" style="border-color:var(--warning-color, #ffa600);background:${e};opacity:.75"></span>`;if(t.status==="moved")return d`<ha-icon class="mark-icon" icon="mdi:arrow-right" style="color:${e}"></ha-icon>`;let i=["skipped","off","paused","stopped"].includes(t.status),s=t.status==="done",o=t.status==="running";return d`<span
      class="dot ${o?"pulse":""}"
      style="border-color:${e};background:${i?"transparent":e};opacity:${s?.45:1}"
    ></span>`}_renderCalendar(){let t=this._data,e=this._day??t.today,s=(t.calendar.find(r=>r.date===e)?.items??[]).filter(r=>this._visible(r)),o=Math.max(1,...t.calendar.map(r=>r.items.filter(a=>this._visible(a)).length));return d`
      <div class="cal ${t.auto?"":"dim"}">
        <div class="grid">
          ${dt.map(r=>d`<span class="wd">${r}</span>`)}
          ${t.calendar.map(r=>{let a=r.date<t.today,p=r.items.filter(u=>this._visible(u));return d`<button
              class="day ${r.date===e?"sel":""} ${r.date===t.today?"today":""} ${a?"past":""}"
              aria-label=${lt(r.date)}
              aria-pressed=${r.date===e}
              @click=${()=>this._day=r.date}
            >
              <span class="num">${G(r.date).getDate()}</span>
              <span class="marks">${p.slice(0,4).map(u=>this._renderMark(u))}</span>
            </button>`})}
        </div>
        <div class="legend">
          <span><span class="dot" style="background:var(--primary-color);border-color:var(--primary-color)"></span>Planned</span>
          <span><span class="dot" style="background:var(--primary-color);border-color:var(--primary-color);opacity:.45"></span>Done</span>
          <span><span class="dot" style="border-color:var(--primary-color)"></span>Skipped</span>
          <span><span class="dot" style="background:var(--primary-color);border-color:var(--warning-color, #ffa600);opacity:.75"></span>Rooms missed</span>
          <span><ha-icon class="mark-icon" icon="mdi:arrow-right"></ha-icon>Moved</span>
          <span><ha-icon class="mark-icon" icon="mdi:alert" style="color:var(--warning-color, #ffa600)"></ha-icon>Missed</span>
        </div>
        <div class="dayinfo" style="--rows:${o}">
          <div class="dayinfo-title">${lt(e,t.today)}</div>
          ${s.length?s.map(r=>{let a=this._plans.find(_=>_.id===r.plan),p=["missed","error","partial"].includes(r.status),u=r.status==="skipped"&&(r.by_you||r.detail==="Skipped by you"),h=e>=t.today&&(["planned","waiting","paused"].includes(r.status)||u);return d`<div class="item">
                  <span class="dot solid" style="background:${this._color(r.plan)};border-color:${this._color(r.plan)}"></span>
                  <span class="grow">
                    <span class="item-name">${a.name}</span>
                    ${this._robotTag(a)}
                  </span>
                  <span class="st ${p?"bad":r.status==="done"?"ok":""}" title=${r.detail??""}
                    >${Bt[r.status]??r.status}${r.detail&&r.status!=="done"&&!u?d`<br /><small>${r.detail}</small>`:g}</span
                  >
                  <button
                    class="small ${u?"on":""}"
                    ?disabled=${!h||this._busy===`skip:${r.plan}`}
                    @click=${()=>this._skipDay(r.plan,e,!u)}
                  >
                    ${u?"Undo skip":"Skip"}
                  </button>
                </div>`}):d`<div class="item muted">
                <span class="grow">Nothing planned</span>
                <button class="small" disabled>Skip</button>
              </div>`}
        </div>
      </div>
    `}_renderPlans(){let t=this._plans.filter(e=>this._filter==="all"||this._robotsOf(e).includes(this._filter));return t.length?d`<div class="plans">
      ${t.map(e=>{let i=this._shortNext(e),s=this._robotNames(e);return d`<div class="plan ${e.enabled&&this._data.auto?"":"dim"}">
          <span class="dot solid plan-dot" style="background:${this._color(e.id)};border-color:${this._color(e.id)}"></span>
          <button class="plan-main" @click=${()=>this._edit(e)} aria-label="Edit ${e.name}">
            <div class="plan-name">${e.name}</div>
            <div class="plan-rule">
              ${e.presence.only_when_away?d`<ha-icon icon="mdi:home-export-outline" title="Only when nobody's home"></ha-icon>`:g}
              <span>${this._rule(e,!1)}</span>
            </div>
            <div class="plan-next">
              <span class=${i.warn?"warn":""}>${i.text}</span>
              ${s?d`<span class="sep">·</span><span class="robots">${s}</span>`:g}
            </div>
          </button>
          <div class="plan-side">
            <ha-switch
              aria-label="${e.name} on"
              .checked=${e.enabled}
              @change=${o=>this._ws({type:"enable",plan_id:e.id,enabled:o.target.checked})}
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
      </button>`}_robotNames(t){let e=this._data?.robots?.length??0;if(e>1&&this._robotsOf(t).length>=e)return"All robots";let i=this._robotsOf(t).map(s=>this._robot(s)?.name).filter(Boolean);return i.length<2?i[0]??"":`${i.slice(0,-1).join(", ")} and ${i[i.length-1]}`}_robotTag(t){let e=this._robotNames(t);return e?d`<span class="robot-tag"><ha-icon icon="mdi:robot-vacuum"></ha-icon>${e}</span>`:g}async _skipDay(t,e,i){try{await this._ws({type:"skip_day",plan_id:t,date:e,skip:i},`skip:${t}`)}catch(s){this._toast(s.message??String(s))}}async _runNow(t){try{await this._ws({type:"run_now",plan_id:t.id},t.id),this._toast(`Started "${t.name}"`)}catch(e){this._toast(e.message??String(e))}}_newPlan(){if(!this._data)return;let t=this._filter!=="all"?this._filter:this._robots[0]?.entry_id,e=ct(this._data.new_plan);e.robot=t??e.robot,e.robots=e.robot?[e.robot]:[],e.repeat.start=this._data.today,(this._robot(e.robot)?.modes??[]).includes("vacuum")&&(e.mode.operation_mode="vacuum"),e.id="",e.name="",this._draft=this._complete(e),this._open("edit")}_edit(t){let{next:e,today:i,...s}=t;this._draft=this._complete(ct(s)),this._open("edit"),this._savedJson=JSON.stringify(this._draft)}_open(t){this._saveState="",this._dirty=!1,this._createdHere=!1,this._savedJson="",this._draftErr=void 0,this._confirmDelete=!1,this._dialog=t}_unsaved(){return!!this._draft&&!this._draft.id}async _add(){this._dirty=!0,await this._autosave(),this._saveState==="saved"&&this._close()}_close(){this._dirty&&!this._unsaved()&&this._autosave();let t=this.renderRoot.querySelector("dialog");if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches){t?.close(),this._dialog="";return}t.classList.add("closing");let e=!1,i=()=>{e||(e=!0,t.classList.remove("closing"),t.close(),this._dialog="")};t.addEventListener("animationend",i,{once:!0}),setTimeout(i,400)}_queueSave(){this._dirty=!0,window.clearTimeout(this._saveTimer),!this._unsaved()&&(this._saveTimer=window.setTimeout(()=>void this._autosave(),600))}async _autosave(){if(window.clearTimeout(this._saveTimer),!this._draft||!this.hass||!this._dirty)return;if(this._saving){this._saveAgain=!0;return}this._saving=!0,this._dirty=!1,this._saveState="saving";let t=ct(this._draft),e=!t.id,i=JSON.stringify(t);if(!e&&i===this._savedJson){this._saving=!1,this._saveState=this._saveState==="saving"?"saved":this._saveState;return}e&&delete t.id,t.name.trim()||(t.name=this._roomNames(t));try{let s=await this.hass.callWS({type:"mqtt_vacuum_hub/schedule/save",plan:t});e&&s?.id&&this._draft&&(this._draft={...this._draft,id:s.id},this._createdHere=!0),this._draftErr=void 0,this._saveState="saved",this._savedJson=JSON.stringify(this._draft)}catch(s){this._draftErr=s.message??String(s),this._saveState="error",this._dirty=!0}finally{this._saving=!1}this._saveAgain&&(this._saveAgain=!1,this._dirty=!0,await this._autosave())}async _delete(){if(window.clearTimeout(this._saveTimer),!(this._createdHere||!this._draft?.id)&&!this._confirmDelete){this._confirmDelete=!0;return}for(this._dirty=!1,this._saveAgain=!1;this._saving;)await new Promise(e=>setTimeout(e,50));this._draft?.id&&await this._ws({type:"delete",plan_id:this._draft.id}),this._close()}_complete(t){let e=this._data.new_plan,i={...ct(e),...t};i.repeat={...e.repeat,...t.repeat,days:t.repeat?.days??[]},i.mode={...e.mode,...t.mode},i.window={...e.window,...t.window},i.presence={...e.presence,...t.presence},i.robots=t.robots?.length?[...t.robots]:t.robot?[t.robot]:[],i.rooms=(t.rooms??[]).map(s=>s.includes("/")?s:`${i.robots[0]}/${s}`),i.notify={...e.notify,...t.notify};for(let s of Object.keys(e.notify))i.notify[s]={...e.notify[s],...t.notify?.[s],to:t.notify?.[s]?.to??[]};return i}_set(t){if(!this._draft)return;let e=ct(this._draft);t(e),this._draft=e,this._queueSave()}_renderDialog(){return this._dialog?d`<dialog
      @cancel=${t=>{t.preventDefault(),this._close()}}
      @click=${t=>t.target===t.currentTarget&&this._close()}
    >
      <div class="dialog-body">${this._renderEditor()}</div>
    </dialog>`:g}_saveText(){return this._unsaved()?this._saveState==="error"?"Not added yet":"Not added until you tap Add plan":{"":"Changes are saved as you go",saving:"Saving\u2026",saved:"Saved",error:"Not saved yet"}[this._saveState]}_dlgHeader(t,e){return d`<div class="dlg-header">
      <button class="close" aria-label="Close" @click=${()=>this._close()}><ha-icon icon="mdi:close"></ha-icon></button>
      <div class="grow">
        <div class="dlg-title">${t}</div>
        ${e?d`<div class="dlg-sub ${this._saveState}" role="status">${e}</div>`:g}
      </div>
    </div>`}_switchRow(t,e,i,s){return d`<label class="switch-row">
      <span class="grow">${t}${s?d`<small>${s}</small>`:g}</span>
      <ha-switch .checked=${e} @change=${o=>i(o.target.checked)}></ha-switch>
    </label>`}_seg(t,e,i){return d`<div class="seg">
      ${t.map(([s,o])=>d`<button class=${s===e?"on":""} aria-pressed=${s===e} @click=${()=>i(s)}>${o}</button>`)}
    </div>`}_select(t,e,i,s,o=j){return d`<label class="field">
      <span>${t}</span>
      <select @change=${r=>s(r.target.value||null)}>
        <option value="" ?selected=${!e}>Default</option>
        ${i.map(r=>d`<option value=${r} ?selected=${r===e}>${o(r)}</option>`)}
      </select>
    </label>`}_upcoming(t){let e=this._data.today,i=G(t.repeat.start||e),s=G(e),o=[],r=new Date(s);for(let a=0;a<60&&o.length<3;a++,r.setDate(r.getDate()+1)){let p;if(t.repeat.type==="weekly")p=t.repeat.days.includes((r.getDay()+6)%7);else{let u=Math.round((r.getTime()-i.getTime())/864e5);p=u>=0&&u%t.repeat.every===0}p&&o.push(`${dt[(r.getDay()+6)%7]} ${r.getDate()} ${we[r.getMonth()]}`)}return o.length?`Next runs: ${o.join(", ")}`:""}_renderEditor(){let t=this._draft,e=this._robots,i=e.filter(l=>t.robots.includes(l.entry_id)),s=l=>[...new Set(i.flatMap(l))],o=s(l=>l.modes).sort(Ke),r=s(l=>l.fan_speeds),a=s(l=>l.water),p=l=>l.modes.some(m=>m.includes("mop"))||!l.modes.length&&l.water.length>0,u=i.filter(l=>!p(l)).map(l=>l.name),h=(t.mode.operation_mode??"").includes("mop"),_=l=>this._set(m=>{let b=m.robots.includes(l);b&&m.robots.length===1||(m.robots=b?m.robots.filter(x=>x!==l):[...m.robots,l],m.robot=m.robots[0],m.rooms=m.rooms.filter(x=>m.robots.includes(x.split("/")[0])))}),v=Object.keys(this.hass.services?.notify??{}).filter(l=>l!=="send_message").map(l=>`notify.${l}`).sort(),$=this._persons(),k=this._planPeople(t),S=l=>{let m=k.includes(l)?k.filter(b=>b!==l):[...k,l];m.length&&this._set(b=>b.presence.people=m.length===$.length?[]:m.sort())};return d`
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
            ${t.robots.length>1?d`<p class="hint">Each cleans its own rooms. You get one message for all of them.</p>`:g}
          </section>`:g}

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
              ${dt.map((l,m)=>{let b=t.repeat.days.includes(m);return d`<button
                  class=${b?"on":""}
                  aria-pressed=${b}
                  @click=${()=>this._set(x=>x.repeat.days=b?x.repeat.days.filter(w=>w!==m):[...x.repeat.days,m].sort())}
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
        ${i.map(l=>{let m=Object.entries(l.rooms).sort((b,x)=>b[1].localeCompare(x[1]));return d`${i.length>1?d`<div class="sub-title">${l.name}</div>`:g}
            <div class="chips">
              ${m.map(([b,x])=>{let w=`${l.entry_id}/${b}`,E=t.rooms.indexOf(w);return d`<button
                  class="chip ${E>=0?"on":""}"
                  aria-pressed=${E>=0}
                  @click=${()=>this._set(C=>C.rooms=E>=0?C.rooms.filter(T=>T!==w):[...C.rooms,w])}
                >
                  ${E>=0&&t.rooms.length>1?d`<span class="order">${E+1}</span>`:g}${x}
                </button>`})}
            </div>`})}
        ${!t.rooms.length&&i.length>1?d`<p class="hint">Each robot cleans all of its own rooms.</p>`:g}
        ${t.rooms.length>1?d`<p class="hint">Cleaned in the order you picked them.</p>`:g}
      </section>

      <section>
        <h2>How</h2>
        ${o.length?d`<div class="seg modes">
              ${o.map(l=>{let m=l===t.mode.operation_mode;return d`<button class=${m?"on":""} aria-pressed=${m} @click=${()=>this._set(b=>b.mode.operation_mode=l)}>
                  ${xe(l)}
                </button>`})}
            </div>`:g}
        ${h&&u.length?d`<p class="hint">
              ${u.join(" and ")} can't mop, so
              ${t.mode.operation_mode==="mop"?"it sits this one out":"it vacuums only"}. The calendar notes it.
            </p>`:g}
        ${this._switchRow("Skip rooms another plan already cleans that day",t.skip_overlap,l=>this._set(m=>m.skip_overlap=l),"When the other plan does at least the same, like a whole-home mop on the day of a kitchen mop")}
        <div class="three">
          ${r.length?this._select("Suction",t.mode.fan_speed,r,l=>this._set(m=>m.mode.fan_speed=l)):g}
          ${a.length&&t.mode.operation_mode!=="vacuum"?this._select("Water",t.mode.water_usage,a,l=>this._set(m=>m.mode.water_usage=l)):g}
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
        ${t.presence.only_when_away?d`${$.length?d`<div class="chips">
                      ${$.map(l=>{let m=this.hass.states[l],b=k.includes(l);return d`<button class="chip ${b?"on":""}" aria-pressed=${b} @click=${()=>S(l)}>
                          ${String(m?.attributes.friendly_name??l)} · ${m?.state==="home"?"home":"away"}
                        </button>`})}
                    </div>
                    <p class="hint">
                      ${t.presence.people?.length?"It waits until all the people picked here are away.":"Everyone is picked, also people you add to Home Assistant later."}
                    </p>`:d`<p class="hint">No people in Home Assistant yet. Add them under Settings → People.</p>`}
              <div class="sub-title">If someone comes home while it cleans</div>
              <div class="radios">
                ${Fe.map(([l,m,b])=>{let x=t.presence.on_return===l;return d`<button class="radio ${x?"on":""}" aria-pressed=${x} @click=${()=>this._set(w=>w.presence.on_return=l)}>
                    <span class="ring"><span></span></span>
                    <span class="grow"><b>${m}</b><small>${b}</small></span>
                  </button>`})}
              </div>
              <label class="field">
                <span>If the house is never empty before the latest start</span>
                <select @change=${l=>this._set(m=>m.presence.if_never_empty=l.target.value)}>
                  ${[["tomorrow","Try again tomorrow"],["run_anyway","Clean anyway at the latest start"],["skip","Skip this run"]].map(([l,m])=>d`<option value=${l} ?selected=${l===t.presence.if_never_empty}>${m}</option>`)}
                </select>
              </label>`:g}
      </section>

      <section>
        <h2>Notifications</h2>
        ${Xe.map(([l,m,b])=>this._renderNotify(l,m,b,t.notify[l],v))}
        <p class="hint">
          {robot}, {task} (vacuum, mop, vacuum and mop…), {rooms}, {plan}, {area} and {time} are filled in.
        </p>
      </section>

      ${this._draftErr?d`<div class="err">${this._draftErr}</div>`:g}
      <div class="actions">
        ${t.id?d`${this._createdHere?d`<button class="danger" @click=${()=>this._delete()}>Discard</button>`:d`<button class="danger" @click=${()=>this._delete()}>${this._confirmDelete?"Tap again to delete":"Delete"}</button>`}
              <span class="grow"></span>
              <button class="primary" @click=${()=>this._close()}>Done</button>`:d`<button class="outline" @click=${()=>this._close()}>Cancel</button>
              <span class="grow"></span>
              <button class="primary" ?disabled=${this._saveState==="saving"} @click=${()=>this._add()}>Add plan</button>`}
      </div>
    `}_renderNotify(t,e,i,s,o){let r=a=>this._set(p=>a(p.notify[t]));return d`<div class="notify">
      ${this._switchRow(e,s.enabled,a=>r(p=>p.enabled=a),t==="reminder"&&s.enabled?void 0:i)}
      ${s.enabled?d`${t==="reminder"?d`<label class="field inline">
                  <span>Send at</span>
                  <input type="time" .value=${s.time??"07:30"} @change=${a=>r(p=>p.time=a.target.value)} />
                </label>`:g}
            <input aria-label="Message" .value=${s.message} @input=${a=>r(p=>p.message=a.target.value)} />
            <div class="chips">
              <span class="hint">Send to</span>
              ${o.length?o.map(a=>{let p=s.to.includes(a);return d`<button class="chip ${p?"on":""}" aria-pressed=${p} @click=${()=>r(u=>u.to=p?u.to.filter(h=>h!==a):[...u.to,a])}>
                      ${Je(a)}
                    </button>`}):d`<span class="hint">No notify services found. Install the Home Assistant app on your phone.</span>`}
            </div>`:g}
    </div>`}};Z.properties={hass:{attribute:!1},_config:{state:!0},_data:{state:!0},_error:{state:!0},_day:{state:!0},_filter:{state:!0},_draft:{state:!0},_draftErr:{state:!0},_dialog:{state:!0},_confirmDelete:{state:!0},_busy:{state:!0},_saveState:{state:!0},_resumeOpen:{state:!0}},Z.styles=U`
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
      min-height: calc(28px + var(--rows, 1) * 46px);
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
    }
    .st.bad {
      color: var(--mvh-warn);
    }
    .st.ok {
      color: var(--success-color, #43a047);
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
  `;var Ge={title:"Title (optional)",robots:"Vacuums (none picked = all)",weeks:"Weeks in the calendar"},pt=class extends O{constructor(){super(...arguments);this._robots=[];this._loaded=!1}setConfig(t){this._config=t}updated(){this.hass&&!this._loaded&&(this._loaded=!0,this.hass.callWS({type:"mqtt_vacuum_hub/robots"}).then(t=>this._robots=t).catch(()=>this._robots=[]))}render(){if(!this.hass||!this._config)return d``;let t=[{name:"title",selector:{text:{}}},{name:"robots",selector:{select:{multiple:!0,mode:"list",options:this._robots.map(e=>({value:e.entry_id,label:e.name}))}}},{name:"weeks",selector:{number:{min:1,max:6,mode:"slider"}}}];return d`
      <ha-form
        .hass=${this.hass}
        .data=${{weeks:3,...this._config}}
        .schema=${t}
        .computeLabel=${e=>Ge[e.name]??e.name}
        @value-changed=${e=>{let i={...this._config,...e.detail.value};i.robots?.length||delete i.robots,i.title||delete i.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}}
      ></ha-form>
    `}};pt.properties={hass:{attribute:!1},_config:{state:!0},_robots:{state:!0}};var Ze="0.1.0";customElements.get("mqtt-vacuum-card")||customElements.define("mqtt-vacuum-card",X);customElements.get("mqtt-vacuum-card-editor")||customElements.define("mqtt-vacuum-card-editor",J);customElements.get("mqtt-schedule-card")||customElements.define("mqtt-schedule-card",Z);customElements.get("mqtt-schedule-card-editor")||customElements.define("mqtt-schedule-card-editor",pt);var Q=window;Q.customCards=Q.customCards||[];Q.customCards.some(c=>c.type==="mqtt-vacuum-card")||Q.customCards.push({type:"mqtt-vacuum-card",name:"MQTT Vacuum card",description:"Live map of a Valetudo robot: tap rooms to clean them.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});Q.customCards.some(c=>c.type==="mqtt-schedule-card")||Q.customCards.push({type:"mqtt-schedule-card",name:"MQTT Vacuum schedule",description:"Cleaning plans for your vacuums: calendar, presence rules and notifications.",preview:!1,documentationURL:"https://github.com/Postafen/MQTT-Vacuum-Hub"});console.info(`%c MQTT-VACUUM-HUB %c ${Ze} `,"color:#fff;background:#03a9f4;font-weight:700","");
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
