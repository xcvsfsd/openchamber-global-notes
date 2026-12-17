(()=>{var P="openchamber.sdk",L=1;var MT=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [data-oc-scrolling] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [data-oc-scrolling] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [data-oc-scrolling]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [data-oc-scrolling] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function VE(_){let S=_.documentElement;if(S.hasAttribute("data-oc-scrollbar-activity"))return;S.setAttribute("data-oc-scrollbar-activity","");let O=new WeakMap;_.addEventListener("scroll",(X)=>{let M=X.target===_?S:X.target;if(!(M instanceof Element))return;if(!M.hasAttribute("data-oc-scrolling"))M.setAttribute("data-oc-scrolling","");let C=O.get(M);if(C!==void 0)clearTimeout(C);O.set(M,setTimeout(()=>{O.delete(M),M.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var VS=`(${VE.toString()})(document);`;var CT=128,IT=65536;var f_=128;var x_=65536;var GT=8000,XT=192000,DT=120000;var NE=(_)=>{let S=[],O=0,X=0;return{push:(M)=>{S.push(M),X+=M.length;while(X-O>_&&S.length>1){let C=S.shift();X-=C?.length??0,O=0}},pull:(M)=>{let C=0;while(C<M.length&&S.length>0){let N=S[0],W=Math.min(M.length-C,N.length-O);if(M.set(N.subarray(O,O+W),C),C+=W,O+=W,O>=N.length)S.shift(),X-=N.length,O=0}M.fill(0,C)},clear:()=>{S.length=0,O=0,X=0},get size(){return X-O}}};var QE=/^[a-z][a-z0-9-]{0,39}$/;var PE=(_)=>Object(_)===_&&!Array.isArray(_),VT=(_,S)=>Object.keys(_).every((O)=>S.includes(O)),LE=(_)=>String(_)===_&&_.length>=1&&_.length<=60,WE=(_)=>String(_)===_&&_.length>=1&&_.length<=80,YE=(_)=>{if(!Array.isArray(_)||_.length>4)return!1;let S=new Set;for(let O of _){if(!PE(O)||!QE.test(O.id)||!LE(O.label))return!1;if(O.disabled!==void 0&&O.disabled!==!0&&O.disabled!==!1)return!1;if(S.has(O.id))return!1;if(S.add(O.id),O.kind==="button"){if(!VT(O,["kind","id","label","disabled"]))return!1;continue}if(O.kind!=="select"||!VT(O,["kind","id","label","value","options","disabled"]))return!1;if(!WE(O.value)||!Array.isArray(O.options)||O.options.length<1||O.options.length>16)return!1;let X=new Set;for(let M of O.options){if(!PE(M)||!VT(M,["value","label"])||!WE(M.value)||!LE(M.label)||X.has(M.value))return!1;X.add(M.value)}if(!X.has(O.value))return!1}return!0};var $E=["{id}","{segment}","{segments+}"];var eS=new Set($E);var FE=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var TO=new Set(FE);var w_=20000000,b_=256;var NT=(_)=>("bytes"in _)?_.bytes.byteLength:_.content.length,BE=(_,S)=>{if(_.path!==S.path||_.readOnly!==S.readOnly)return!1;if(_.encoding==="text"||S.encoding==="text")return _.encoding==="text"&&S.encoding==="text"&&_.content===S.content;if(_.bytes.byteLength!==S.bytes.byteLength)return!1;for(let O=0;O<_.bytes.byteLength;O+=1)if(_.bytes[O]!==S.bytes[O])return!1;return!0};var ZE=/^[A-Za-z0-9_-]{1,80}$/;var KE=["left","right","top","bottom"];var JE=(_,S=0,O={remaining:16000})=>{if(--O.remaining<0||S>=32)return!1;if(_===null)return!0;let X=Array.isArray(_)?_:Object(_)===_?Object.values(_):[];for(let M of X)if(!JE(M,S+1,O))return!1;return!0},PT=(_)=>{if(_===null||_===!0||_===!1)return!0;if(Array.isArray(_))return Object.keys(_).every((S)=>/^(0|[1-9]\d*)$/.test(S)&&Number(S)<_.length)&&_.every(PT);if(Object(_)===_){let S=Object.getPrototypeOf(_);return(S===null||S===Object.prototype)&&Object.values(_).every(PT)}return String(_)===_||Number.isFinite(_)},LT=(_)=>{try{if(String(_.id)!==_.id||!ZE.test(_.id)||!Number.isFinite(_.anchor.x)||Math.abs(_.anchor.x)>1e5||!Number.isFinite(_.anchor.y)||Math.abs(_.anchor.y)>1e5||!Number.isFinite(_.anchor.width)||!Number.isFinite(_.anchor.height)||_.anchor.width<=0||_.anchor.height<=0||_.anchor.width>1e5||_.anchor.height>1e5||!Number.isInteger(_.width)||_.width<160||_.width>640||!Number.isInteger(_.height)||_.height<48||_.height>480||_.side!==void 0&&!KE.includes(_.side)||_.focus!==void 0&&_.focus!==!0&&_.focus!==!1||!JE(_.data)||!PT(_.data))return!1;return JSON.stringify(_.data).length<=16000}catch{return!1}};var QT=2000;var kE=["file","directory","other","missing"],YT=(_)=>Boolean(_&&"sessionId"in _),$T=(_)=>Boolean(_&&"sent"in _&&!("sessionId"in _));var HE=/^[0-9a-f]{7,64}$/i,FT=(_)=>HE.test(_),q_=500,y_=32000,jE=16000,fE=128,xE=200,wE=2000,bE=16000,qE=80,yE=200,hE=16000;var gE=2000;var BT=20000,h_=1024,g_=2000000;var m_=64000,c_=8000,ZT=4000;var KT=960000;var mE=999,cE=1e4,Q_=500,pE=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],vE=["stopped","starting","ready","failed"],PS=new Set(pE),dE=(_)=>PS.has(_),uE=(_)=>_&&dE(_)?_:"HOST_REJECTED",A_=(_)=>{if(_===void 0)return!1;if(_===null||_===!0||_===!1)return!0;if(String(_)===_)return!0;if(Number(_)===_)return Number.isFinite(_);if(Array.isArray(_))return _.every(A_);if(Object(_)===_)return Object.values(_).every(A_);return!1},lE=(_)=>A_(_)&&JSON.stringify(_).length<=hE,zE=(_)=>_?.trim().slice(0,yE)??"",U_=(_)=>{let S=_.id.trim().slice(0,fE),O=_.title.trim().slice(0,xE),X=_.url.trim().slice(0,wE),M=_.text?.trim().slice(0,bE),C=_.author?.trim().slice(0,qE),N=_.kind==="pull"?"pull":"issue",W={providerId:_.providerId.trim(),id:S,title:O||S,url:X,kind:N};if(M)W.text=M;if(C)W.author=C;if(N==="pull"){let c=zE(_.branches?.head),p=zE(_.branches?.base);if(c&&p)W.branches={head:c,base:p}}if(lE(_.data))W.data=_.data;return W},JT=(_)=>{let S=U_(_);if(_.projectId)S.projectId=_.projectId;if(_.navigation)S.navigation=_.navigation;if(_.worktree)S.worktree=_.worktree;return S},zT=(_)=>{let S={text:_.text.trim().slice(0,jE)};if(_.send)S.send=!0;return S},kT=(_)=>{if(_===null||!Number.isFinite(_))return null;return Math.min(mE,Math.max(0,Math.round(_)))},HT=(_)=>{if(!Number.isFinite(_))return 0;return Math.min(cE,Math.max(0,Math.ceil(_)))};var R_=(_)=>_.length>0&&_.length<=h_&&!_.includes("\x00")&&!_.includes("\\");var p_=(_)=>{if(!_.startsWith("/")||_.includes("\x00")||_.includes("\\")||_.includes("://"))return!1;if(_.length>gE)return!1;return!_.split("/").some((O)=>O==="."||O==="..")},LS=new Set(vE),jT=(_)=>Boolean(_&&"status"in _&&LS.has(String(_.status))&&!("body"in _)),v_=(_)=>Boolean(_&&"status"in _&&"body"in _&&Number.isInteger(_.status)),fT=(_)=>Boolean(_&&"content"in _&&String(_.content)===_.content),xT=(_)=>Boolean(_&&"written"in _&&_.written===!0),wT=(_)=>Boolean(_&&"entries"in _&&Array.isArray(_.entries)),WS=new Set(kE),bT=(_)=>Boolean(_&&"kind"in _&&"size"in _&&WS.has(String(_.kind))&&Number.isFinite(_.size)),qT=(_)=>Boolean(_&&"text"in _&&String(_.text)===_.text&&!("status"in _)),QS=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),YS=(_)=>Object(_)===_?_:null,WT=(_)=>String(_)===_&&_.length>0,$S=(_)=>{if(!WT(_.id))return null;if(_.ok===!0){let S={channel:P,v:L,type:"result",id:_.id,ok:!0};if(Object(_.payload)===_.payload)S.payload=_.payload;return S}if(_.ok===!1&&WT(_.error))return{channel:P,v:L,type:"result",id:_.id,ok:!1,error:_.error,code:uE(WT(_.code)?_.code:void 0)};return null},yT=(_)=>{let S=YS(_);if(!S||S.channel!==P||S.v!==L)return null;if(S.type==="result")return $S(S);if(!QS.has(String(S.type))||Object(S.payload)!==S.payload)return null;return S};var aE=(_)=>("key"in _)&&("metaKey"in _)&&("ctrlKey"in _),FS=(_)=>(_.metaKey||_.ctrlKey)&&!_.altKey&&!_.shiftKey&&_.key.toLowerCase()==="s";class I extends Error{code;constructor(_,S){super(S);this.name="HostRequestError",this.code=_}}var oE=()=>Promise.reject(new I("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),d_=()=>Promise.reject(new I("BAD_PATH",`File path must be 1 to ${h_} characters without NUL or backslash.`)),u_=(_)=>{if(_===void 0)return;if(Object(_)!==_||Array.isArray(_)||_.scope!==void 0&&_.scope!=="instance"&&_.scope!=="device")throw new I("HOST_REJECTED",'Storage scope must be "instance" or "device".');return _.scope==="device"?"device":void 0},V=(_)=>{return _.value+=1,`oc-${_.value}`},hT=(_={})=>{let S=_.target??("window"in globalThis?window:null);if(!S)throw new I("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let O=_.acceptSource??((T)=>T===S.parent),X=_.requestTimeoutMs??BT,M=new Set,C=new Set,N=new Set,W=new Set,c=new Set,p=new Set,r=new Set,F_=new Set,B_=new Set,Z_=new Set,K_=new Set,__=new Set,ET=[],D_=null,V_=null,J_=new Set,z_=new Set,N_=null,P_=null,ST=!1,T_=new Map,E_=new Map,S_=new Map,v=!1,D={value:0},G=null,l=null,L_=!1,W_=!1,EE=null,y=null,SE=(T)=>{if(!T)return null;return{sessionId:T.id,phase:T.busy?"started":"completed"}},x=(T)=>{S.parent.postMessage(T,"*")},OE=()=>{if(v||S.parent===S||__.size===0||G?.features?.lateGenerateResults!==!0)return;x({channel:P,v:L,type:"generate-late-listen"})},$=(T,E)=>{for(let R of T)try{R(E)}catch(U){console.error(U)}},AE=(T)=>{if(!(T instanceof MessageEvent))return;if(!O(T.source))return;let E=yT(T.data);if(!E)return;if(E.type==="workspace"){let U=E_.get(E.payload.subscriptionId);if(U)$([U],E.payload.snapshot);return}if(E.type==="shells"){let U=S_.get(E.payload.subscriptionId);if(U)$([U],E.payload.snapshot);return}if(E.type==="microphone-audio"){y?.queue.push(E.payload.samples);return}if(E.type==="microphone-ended"){let U=y;if(!U)return;y=null,U.release(),$(U.endedListeners,E.payload.reason);return}if(E.type==="ready"){if(G=E.payload,l=SE(E.payload.session),$(M,E.payload),$(C,E.payload.directory),$(N,E.payload.session),l)$(W,l);if($(c,E.payload.connection),$(p,E.payload.settings),$(r,E.payload.item),E.payload.block)$(F_,E.payload.block);OE();return}if(E.type==="service-event"){$(B_,E.payload);return}if(E.type==="generate-late"){if(__.size===0)ET.push(E.payload);else $(__,E.payload);return}if(E.type==="directory"){if(G)G={...G,directory:E.payload.directory};$(C,E.payload.directory);return}if(E.type==="session"){if(G)G={...G,session:E.payload.session};if(!E.payload.session)l=null;else if(l?.sessionId!==E.payload.session.id)l=SE(E.payload.session);$(N,E.payload.session);return}if(E.type==="session-lifecycle"){l=E.payload,$(W,E.payload);return}if(E.type==="connection"){if(G)G={...G,connection:E.payload.connection};$(c,E.payload.connection);return}if(E.type==="settings"){if(G)G={...G,settings:E.payload.settings};$(p,E.payload.settings);return}if(E.type==="item"){if(G)G={...G,item:E.payload.item};$(r,E.payload.item);return}if(E.type==="status-control-event"){$(Z_,E.payload);return}if(E.type==="popover-closed"){$(K_,E.payload);return}if(E.type==="action"){let U=(Y)=>{if(!v)x({channel:P,v:L,type:"action-result",id:E.id,payload:Y})},Q=V_;if(!Q){U({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>Q(E.payload)).then(()=>U({ok:!0}),(Y)=>{let F=(Y instanceof Error?Y.message:String(Y)).trim();U({ok:!1,error:(F||"Action failed.").slice(0,Q_)})});return}if(E.type==="file-open"){let U=E.payload;if(P_&&BE(P_,U))return;P_=U,$(J_,E.payload);return}if(E.type==="file-saved"){$(z_,E.payload.version);return}if(E.type==="file-snapshot"){let U=(F)=>{if(!v)x({channel:P,v:L,type:"file-snapshot-result",id:E.id,payload:F})},Q=(F)=>U({error:(F.trim()||"Could not read the edited file.").slice(0,Q_)}),Y=N_;if(!Y){Q("This extension does not edit files.");return}Promise.resolve().then(()=>Y(E.payload.purpose)).then((F)=>{if(NT(F)>w_){Q(`The file is over ${w_} ${"bytes"in F?"bytes":"characters"}.`);return}if(F.version.length>b_){Q(`The snapshot version is over ${b_} characters.`);return}U({snapshot:"bytes"in F?{bytes:F.bytes,version:F.version}:{content:F.content,version:F.version}})},(F)=>Q(F instanceof Error?F.message:String(F)));return}if(E.type==="resolve"){let U=(Y)=>{x({channel:P,v:L,type:"resolve-result",id:E.id,payload:Y})},Q=D_;if(!Q){U({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>Q(E.payload)).then((Y)=>U({item:Y?U_(Y):null}),(Y)=>{let F=(Y instanceof Error?Y.message:String(Y)).trim();U({error:(F||"Command failed.").slice(0,Q_)})});return}let R=T_.get(E.id);if(!R)return;if(clearTimeout(R.timer),T_.delete(E.id),E.ok){R.resolve(E.payload);return}R.reject(new I(E.code,E.error))};S.addEventListener("message",AE),x({channel:P,v:L,type:"hello"});let H=(T,E=X)=>{if(v||S.parent===S)return Promise.reject(new I("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((R,U)=>{let Q=setTimeout(()=>{T_.delete(T.id),U(new I("HOST_TIMEOUT","Host did not answer in time."))},E);T_.set(T.id,{resolve:R,reject:U,timer:Q}),x(T)})},z=(T)=>H(T).then(()=>{return}),Z={channel:P,v:L},OT=(T)=>{if(!v&&S.parent!==S)x(T)},UE=()=>OT({...Z,type:"file-save"}),AT=()=>{if(!v&&S.parent!==S)x({...Z,type:"microphone-close",id:V(D)})},XS=async()=>{if(y)throw new I("HOST_REJECTED","The microphone is already open in this frame.");if(G?.features?.microphone!==!0)throw new I("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let T=globalThis.AudioContext;if(typeof T!=="function")throw new I("UNSUPPORTED","This frame has no Web Audio.");let E=new T;if(E.sampleRate<GT||E.sampleRate>XT)throw E.close().catch(()=>{return}),new I("UNSUPPORTED",`Audio at ${E.sampleRate} Hz is not supported.`);let R=E.state==="suspended"?E.resume().catch(()=>{return}):void 0,U=NE(Math.round(E.sampleRate/4)),Q=E.createScriptProcessor(1024,1,1);Q.onaudioprocess=(g)=>U.pull(g.outputBuffer.getChannelData(0));let Y=E.createMediaStreamDestination();Q.connect(Y);let F=new Set,O_={queue:U,endedListeners:F,release:()=>{Q.onaudioprocess=null,Q.disconnect(),U.clear();for(let g of Y.stream.getTracks())g.stop();E.close().catch(()=>{return})}};y=O_;try{let g=await H({...Z,type:"microphone-open",id:V(D),payload:{sampleRate:E.sampleRate}},DT);if(!g||!("opened"in g)||g.opened!==!0)throw new I("HOST_REJECTED","Host did not open the microphone.");if(await R,y!==O_)throw new I("DISCONNECTED","The microphone closed while it was opening.")}catch(g){if(y===O_)y=null;throw O_.release(),AT(),g}return{stream:Y.stream,close:()=>{if(y!==O_)return;y=null,O_.release(),AT()},onEnded:(g)=>{return F.add(g),()=>{F.delete(g)}}}},RE=(T)=>{if(!aE(T)||!FS(T))return;T.preventDefault(),UE()},ME=(T)=>{if(!aE(T)||T.key!=="Escape"||G?.surface!=="popover"||!G.popover)return;T.preventDefault(),XE(G.popover.id,"escape").catch(()=>{return})},k_=()=>{let T=G?.surface==="popover"?G.popover:void 0;if(!T)return;let E=L_||W_;if(EE===E)return;EE=E,DE(T.id,E).catch(()=>{return})},H_=()=>{if(G?.surface!=="popover"||L_)return;L_=!0,k_()},CE=(T)=>{if(G?.surface!=="popover"||T.relatedTarget!==null||!L_)return;L_=!1,k_()},IE=()=>{if(G?.surface!=="popover"||W_)return;W_=!0,k_()},GE=()=>{if(G?.surface!=="popover"||!W_)return;W_=!1,k_()},d=(T,E=1024)=>{if(!T.trim()||T.length>E)throw new I("HOST_REJECTED",`Identity must contain 1 to ${E} characters.`)},UT=async(T)=>{if(T.kind!=="projects")d(T.projectId);let E=await H({...Z,type:"workspace-read",id:V(D),payload:T});if(!E||!("kind"in E)||!("state"in E)||E.kind!==T.kind)throw new I("HOST_REJECTED","Host did not return workspace data.");return E},RT=async(T,E)=>{if(T.kind!=="projects")d(T.projectId);let R=V(D);E_.set(R,E);try{await z({...Z,type:"workspace-subscribe",id:V(D),payload:{subscriptionId:R,query:T}})}catch(U){if(E_.delete(R),!v)x({...Z,type:"workspace-unsubscribe",id:V(D),payload:{subscriptionId:R}});throw U}return()=>{if(!E_.delete(R)||v)return;x({...Z,type:"workspace-unsubscribe",id:V(D),payload:{subscriptionId:R}})}},DS=async(T,E)=>{if(T.kind==="session")d(T.sessionId);if(T.kind==="project")d(T.projectId);let R=V(D);S_.set(R,E);try{await z({...Z,type:"shells-subscribe",id:V(D),payload:{subscriptionId:R,scope:T}})}catch(U){if(S_.delete(R),!v)x({...Z,type:"shells-unsubscribe",id:V(D),payload:{subscriptionId:R}});throw U}return()=>{if(!S_.delete(R)||v)return;x({...Z,type:"shells-unsubscribe",id:V(D),payload:{subscriptionId:R}})}},j_=async(T)=>{if("key"in T&&(T.key.length===0||T.key.length>CT))throw new I("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(T.op==="set"&&!A_(T.value))throw new I("HOST_REJECTED","Storage values must be JSON.");if(T.op==="set"&&new TextEncoder().encode(JSON.stringify(T.value)).length>IT)throw new I("HOST_REJECTED","Storage value exceeds 64 KiB.");if(T.scope==="device"&&G?.features?.deviceStorage!==!0)throw new I("UNSUPPORTED","This host does not support device storage.");let E=await H({...Z,type:"storage",id:V(D),payload:T});if(!E||!("storage"in E)||E.op!==T.op)throw new I("HOST_REJECTED","Host did not return storage data.");return E},XE=(T,E)=>G?.features?.popovers!==!0&&!(G?.surface==="popover"&&G.popover?.id===T)?Promise.reject(new I("UNSUPPORTED","This host does not support popovers.")):z({...Z,type:"popover-close",id:V(D),payload:E?{id:T,reason:E}:{id:T}}),DE=(T,E)=>G?.features?.popovers!==!0&&!(G?.surface==="popover"&&G.popover?.id===T)?Promise.reject(new I("UNSUPPORTED","This host does not support popovers.")):z({...Z,type:"popover-anchor",id:V(D),payload:{id:T,active:E}});return S.addEventListener("keydown",ME,!0),S.addEventListener("pointerover",H_),S.addEventListener("pointermove",H_),S.addEventListener("pointerout",CE),S.addEventListener("focus",IE),S.addEventListener("blur",GE),{onAction:(T)=>{return V_=T,()=>{if(V_===T)V_=null}},listProjects:async()=>{let T=await UT({kind:"projects"});if(T.kind!=="projects")throw new I("HOST_REJECTED","Expected projects.");return T},listWorktrees:async(T)=>{let E=await UT({kind:"worktrees",projectId:T});if(E.kind!=="worktrees")throw new I("HOST_REJECTED","Expected worktrees.");return E},listSessions:async(T)=>{let E=await UT({kind:"sessions",projectId:T});if(E.kind!=="sessions")throw new I("HOST_REJECTED","Expected sessions.");return E},onProjects:(T)=>RT({kind:"projects"},(E)=>{if(E.kind==="projects")T(E)}),onWorktrees:(T,E)=>RT({kind:"worktrees",projectId:T},(R)=>{if(R.kind==="worktrees")E(R)}),onSessions:(T,E)=>RT({kind:"sessions",projectId:T},(R)=>{if(R.kind==="sessions")E(R)}),onRunningShells:(T,E)=>DS(T,E),readShellOutput:async(T,E)=>{d(T,f_);let R=E?.cursor;if(R!==void 0&&(!Number.isInteger(R)||R<0))throw new I("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let U=E?.tailBytes;if(U!==void 0&&(!Number.isInteger(U)||U<1||U>x_))throw new I("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${x_}.`);let Y=await H({...Z,type:"shell-output",id:V(D),payload:{shellId:T,cursor:R,tailBytes:U}});if(!Y||typeof Y.output!=="string"||!Number.isFinite(Y.cursor))throw new I("HOST_REJECTED","Host did not return shell output.");return Y},stopShell:async(T)=>{if(d(T,f_),(await H({...Z,type:"shell-stop",id:V(D),payload:{shellId:T}}))?.stopped!==!0)throw new I("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(T)=>{d(T),await z({...Z,type:"open-session",id:V(D),payload:{sessionId:T}})},storage:{get:async(T,E)=>{let R=u_(E),U={op:"get",key:T};if(R)U.scope=R;let Q=await j_(U);return Q.op==="get"&&Q.found?Q.value:void 0},set:async(T,E,R)=>{let U=u_(R),Q={op:"set",key:T,value:E};if(U)Q.scope=U;await j_(Q)},delete:async(T,E)=>{let R=u_(E),U={op:"delete",key:T};if(R)U.scope=R;await j_(U)},keys:async(T)=>{let E=u_(T),R={op:"keys"};if(E)R.scope=E;let U=await j_(R);if(U.op!=="keys")throw new I("HOST_REJECTED","Expected storage keys.");return U.keys}},onReady:(T)=>{if(M.add(T),G)T(G);return()=>{M.delete(T)}},onDirectory:(T)=>{if(C.add(T),G)T(G.directory);return()=>{C.delete(T)}},onSession:(T)=>{if(N.add(T),G)T(G.session);return()=>{N.delete(T)}},onSessionLifecycle:(T)=>{if(W.add(T),l)T(l);return()=>{W.delete(T)}},onConnection:(T)=>{if(c.add(T),G)T(G.connection);return()=>{c.delete(T)}},onSettings:(T)=>{if(p.add(T),G)T(G.settings);return()=>{p.delete(T)}},onItem:(T)=>{if(r.add(T),G)T(G.item);return()=>{r.delete(T)}},onBlock:(T)=>{if(F_.add(T),G?.block)T(G.block);return()=>{F_.delete(T)}},onServiceEvent:(T)=>{return B_.add(T),()=>{B_.delete(T)}},onStatusControl:(T)=>{return Z_.add(T),()=>{Z_.delete(T)}},onPopoverClosed:(T)=>{return K_.add(T),()=>{K_.delete(T)}},setStatusControls:(T)=>{if(G?.features?.statusControls!==!0)return Promise.reject(new I("UNSUPPORTED","This host does not support status controls."));if(!YE(T))return Promise.reject(new I("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return z({...Z,type:"status-controls",id:V(D),payload:{controls:T}})},openPopover:(T)=>{if(G?.features?.popovers!==!0)return Promise.reject(new I("UNSUPPORTED","This host does not support popovers."));if(!LT(T))return Promise.reject(new I("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return z({...Z,type:"popover-open",id:V(D),payload:T})},closePopover:XE,setPopoverAnchorActive:DE,onResolve:(T)=>{return D_=T,()=>{if(D_===T)D_=null}},toast:(T)=>{let E=T.message.trim();if(!E||E.length>q_)return Promise.reject(new I("HOST_REJECTED",`Toast message must contain 1 to ${q_} characters.`));if(T.copy&&T.copy!==!0&&(!T.copy.text.length||T.copy.text.length>y_))return Promise.reject(new I("HOST_REJECTED",`Toast copy text must contain 1 to ${y_} characters.`));return z({channel:P,v:L,type:"toast",id:V(D),payload:{...T,message:E}})},openUrl:(T)=>z({channel:P,v:L,type:"open-url",id:V(D),payload:{url:T}}),openCommit:(T)=>FT(T)?z({channel:P,v:L,type:"open-commit",id:V(D),payload:{sha:T}}):Promise.reject(new I("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:(T)=>z({channel:P,v:L,type:"block-answer",id:V(D),payload:{text:T.trim().slice(0,QT)}}),openSurface:(T)=>z({channel:P,v:L,type:"open-surface",id:V(D),payload:{surfaceId:T}}),writeClipboard:(T)=>z({channel:P,v:L,type:"clipboard-write",id:V(D),payload:{text:T}}),compose:(T)=>z({channel:P,v:L,type:"compose",id:V(D),payload:T}),attach:(T)=>z({channel:P,v:L,type:"attach",id:V(D),payload:U_(T)}),startSession:async(T)=>{if(T.projectId!==void 0)d(T.projectId);let E=T.worktree;if(E&&E!==!0)if(E.kind==="existing")d(E.directory);else{if(E.name!==void 0)d(E.name,200);if(E.baseBranch!==void 0)d(E.baseBranch,200)}let R=await H({channel:P,v:L,type:"start-session",id:V(D),payload:JT(T)},_.requestTimeoutMs??180000);if(!YT(R))throw new I("HOST_REJECTED","Host did not return a session.");return R},prompt:(T)=>H({channel:P,v:L,type:"prompt",id:V(D),payload:zT(T)}).then((E)=>{if(!$T(E))throw new I("HOST_REJECTED","Host did not return a prompt result.");return E}),sessionLink:(T)=>z({channel:P,v:L,type:"session-link",id:V(D),payload:U_(T)}),close:()=>z({channel:P,v:L,type:"close",id:V(D)}),oauthStart:()=>z({channel:P,v:L,type:"oauth-start",id:V(D)}),oauthDisconnect:()=>z({channel:P,v:L,type:"oauth-disconnect",id:V(D)}),request:(T)=>(p_(T.path)?H({channel:P,v:L,type:"request",id:V(D),payload:T}):oE()).then((E)=>{if(!v_(E))throw new I("HOST_REJECTED","Host request result was empty.");return E}),serviceRequest:(T)=>(p_(T.path)?H({channel:P,v:L,type:"service-request",id:V(D),payload:T}):oE()).then((E)=>{if(!v_(E))throw new I("HOST_REJECTED","Host service request result was empty.");return E}),serviceStatus:()=>H({channel:P,v:L,type:"service-status",id:V(D)}).then((T)=>{if(!jT(T))throw new I("HOST_REJECTED","Host did not return service status.");return T}),readFile:(T)=>(R_(T)?H({channel:P,v:L,type:"file-read",id:V(D),payload:{path:T}}):d_()).then((E)=>{if(!fT(E))throw new I("HOST_REJECTED","Host did not return file content.");return E}),writeFile:(T,E)=>{if(!R_(T))return d_();if(E.length>g_)return Promise.reject(new I("FILE_TOO_LARGE",`Content is over ${g_} characters.`));return H({channel:P,v:L,type:"file-write",id:V(D),payload:{path:T,content:E}}).then((R)=>{if(!xT(R))throw new I("HOST_REJECTED","Host did not confirm the write.");return R})},listDir:(T)=>(R_(T)?H({channel:P,v:L,type:"file-list",id:V(D),payload:{path:T}}):d_()).then((E)=>{if(!wT(E))throw new I("HOST_REJECTED","Host did not return directory entries.");return E}),stat:(T)=>(R_(T)?H({channel:P,v:L,type:"file-stat",id:V(D),payload:{path:T}}):d_()).then((E)=>{if(!bT(E))throw new I("HOST_REJECTED","Host did not return file status.");return E}),generate:(T)=>{let E=T.prompt.trim(),R=T.system?.trim();if(E.length===0||E.length>m_)return Promise.reject(new I("HOST_REJECTED",`Prompt must be 1 to ${m_} characters.`));if(R!==void 0&&(R.length===0||R.length>c_))return Promise.reject(new I("HOST_REJECTED",`System prompt must be 1 to ${c_} characters.`));let U=T.maxOutputTokens===void 0?void 0:Math.min(ZT,Math.max(1,Math.floor(T.maxOutputTokens)));if(U!==void 0&&!Number.isFinite(U))return Promise.reject(new I("HOST_REJECTED","maxOutputTokens must be a number."));let Q={prompt:E};if(R!==void 0)Q.system=R;if(U!==void 0)Q.maxOutputTokens=U;return H({channel:P,v:L,type:"generate",id:V(D),payload:Q},_.requestTimeoutMs??KT).then((Y)=>{if(!qT(Y))throw new I("HOST_REJECTED","Host did not return generated text.");return Y})},onLateGenerateResult:(T)=>{__.add(T);for(let E of ET.splice(0))$([T],E);return OE(),()=>{__.delete(T)}},openMicrophone:XS,setBadge:(T)=>z({channel:P,v:L,type:"badge",id:V(D),payload:{count:kT(T)}}),setHeight:(T)=>z({channel:P,v:L,type:"resize",id:V(D),payload:{height:HT(T)}}),onFileOpen:(T)=>{if(J_.add(T),!ST)ST=!0,S.addEventListener("keydown",RE,!0);if(P_)T(P_);return()=>{J_.delete(T)}},onFileSnapshot:(T)=>{return N_=T,()=>{if(N_===T)N_=null}},onFileSaved:(T)=>{return z_.add(T),()=>{z_.delete(T)}},reportFileChange:(T)=>OT({...Z,type:"file-change",payload:{dirty:T.dirty,edited:T.edited}}),requestFileSave:UE,reportFileUnsupported:()=>OT({...Z,type:"file-unsupported"}),dispose:()=>{for(let T of E_.keys())x({...Z,type:"workspace-unsubscribe",id:V(D),payload:{subscriptionId:T}});E_.clear();for(let T of S_.keys())x({...Z,type:"shells-unsubscribe",id:V(D),payload:{subscriptionId:T}});if(S_.clear(),y)AT(),y.release(),y=null;if(v=!0,D_=null,V_=null,N_=null,J_.clear(),z_.clear(),ST)S.removeEventListener("keydown",RE,!0);S.removeEventListener("message",AE),S.removeEventListener("keydown",ME,!0),S.removeEventListener("pointerover",H_),S.removeEventListener("pointermove",H_),S.removeEventListener("pointerout",CE),S.removeEventListener("focus",IE),S.removeEventListener("blur",GE);for(let T of T_.values())clearTimeout(T.timer),T.reject(new I("HOST_UNAVAILABLE","Host client was disposed."));T_.clear(),M.clear(),C.clear(),N.clear(),W.clear(),c.clear(),p.clear(),r.clear(),F_.clear(),B_.clear(),Z_.clear(),K_.clear(),__.clear(),ET.length=0}}};var iE=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var WO=new Set(iE);var nE=["none","agent","user"];var YO=new Set(nE);var BS=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],ZS=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],rE=(_,S)=>{S.style.colorScheme=_.mode;for(let[O,X]of BS)S.style.setProperty(O,_.tokens[X]);for(let[O,X,M]of ZS){let C=_.tokens[M]??"";S.style.setProperty(O,C),S.style.setProperty(X,C)}S.style.setProperty("font-family",_.tokens.font),S.style.setProperty("font-size",_.tokens.fontSize??"0.875rem"),S.style.setProperty("line-height","1.45"),S.style.setProperty("color",_.tokens.foreground)},gT=(_,S)=>{if(rE(_.theme,S),S.dataset)S.dataset.ocSurface=_.surface,S.dataset.ocTheme=_.theme.mode};var KS={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},B=(_,S)=>`var(--${_}, var(--oc-${KS[_]}, ${S}))`,o=B("surface-background","transparent"),a_=B("surface-elevated","transparent"),M_=B("surface-elevated-foreground","inherit"),h=B("surface-foreground","inherit"),K=B("surface-muted-foreground","gray"),JS=B("surface-muted","transparent"),t=B("interactive-border","currentColor"),w=B("interactive-hover","transparent"),e=B("interactive-active","transparent"),mT=B("interactive-selection","transparent"),cT=B("interactive-selection-foreground","inherit"),a=B("primary","currentColor"),pT=B("primary-text","inherit"),vT=B("error-text","inherit"),zS=B("font-sans","inherit"),dT=B("font-mono","monospace"),_S=B("radius","9px"),uT=`calc(${_S} - 2px)`,sE=`calc(${_S} - 4px)`,J=(_,S,O="transparent")=>`color-mix(in srgb, ${_} ${S}%, ${O})`,tE=`background-image: linear-gradient(${w}, ${w});`,lT=(_,S="0.5px")=>`box-shadow: inset 0 0 0 ${S} ${_}, var(--oc-sdk-field-lift);`,aT="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",eE="box-shadow: var(--oc-sdk-lit);",oT=`inset 0 0.5px 0 0 ${J(h,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,kS=`
:root {
  --oc-sdk-edge: ${J(h,16)};
  --oc-sdk-field-bg: ${a_};
  --oc-sdk-raised-bg: ${o};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${J(h,14)};
  --oc-sdk-field-bg: ${J(o,50,a_)};
  --oc-sdk-raised-bg: ${a_};
  --oc-sdk-field-lift: ${oT};
  --oc-sdk-raised-lift: ${oT};
  --oc-sdk-lit: ${oT};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,l_=(_)=>{let S=B(`status-${_}`,"currentColor");return`
.oc-sdk[data-tone="${_}"], .oc-sdk [data-tone="${_}"] { --oc-sdk-tone: ${S}; --oc-sdk-tone-text: ${B(`${_}-text`,"inherit")}; }`},A=(_)=>`calc(${_}rem / 14)`,HS=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${A(8)}; height: ${A(32)}; padding: 0 ${A(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${A(6)}; height: ${A(28)}; padding: 0 ${A(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${A(4)}; height: ${A(24)}; padding: 0 ${A(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${A(14)}; height: ${A(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${A(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${A(32)}; padding: 0 ${A(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${A(8)} ${A(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${A(34)}; padding-right: ${A(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${A(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${A(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${A(24)}; height: ${A(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${A(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${A(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${A(28)}; padding: 0 ${A(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${A(2)}; min-width: ${A(160)}; max-width: calc(100vw - ${A(16)}); max-height: min(${A(320)}, calc(100vh - ${A(16)})); overflow: auto; padding: ${A(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${A(2)} ${A(2)} ${A(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${A(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${A(8)}; width: 100%; padding: ${A(6)} ${A(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${A(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${A(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${A(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${A(14)}; height: ${A(14)}; margin-top: ${A(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${A(36)}; height: ${A(20)}; --oc-sdk-thumb-travel: ${A(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${A(2)}; left: ${A(2)}; width: ${A(16)}; height: ${A(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${A(2)}; padding: ${A(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${A(6)}; height: ${A(28)}; padding: 0 ${A(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${A(1)} ${A(6)}; font-size: ${A(11)}; font-weight: 500; line-height: ${A(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${A(8)}; width: 100%; padding: ${A(6)} ${A(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${A(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${A(16)} ${A(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${A(4)}; padding: ${A(40)} ${A(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${A(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${A(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${A(16)}; height: ${A(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${A(12)}; height: ${A(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${A(12)}; padding: ${A(8)} ${A(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${A(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${A(8)}; width: 100%; margin: ${A(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${A(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${A(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${A(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${A(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${A(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${A(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${A(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${A(36)}; height: ${A(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${A(44)}; }
  .oc-sdk-check { min-height: ${A(36)}; padding: ${A(8)} 0; }
}
`,TS=`${kS}
.oc-sdk { color: ${h}; font-family: ${zS}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${tE} }
.oc-sdk-mono { font-family: ${dT}; }
.oc-sdk-muted { color: ${K}; }
${l_("success")}${l_("warning")}${l_("error")}${l_("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${a}; --oc-sdk-tone-text: ${pT}; }

.oc-sdk-btn { border-radius: ${uT}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${sE}; }
.oc-sdk-btn[data-variant="default"] { color: ${pT}; background: ${J(a,10,o)}; border-color: ${J(a,12)}; ${eE} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${J(a,16,o)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${J(a,22,o)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${JS}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${w}, ${w}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${e}, ${e}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${M_}; ${aT} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${w}, ${w}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${e}, ${e}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${w}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${e}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${B("status-error","red")}; color: ${vT}; background: ${J("var(--oc-sdk-tone)",7,o)}; border-color: ${J("var(--oc-sdk-tone)",12)}; ${eE} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${J("var(--oc-sdk-tone)",9,o)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${J("var(--oc-sdk-tone)",11,o)}; box-shadow: none; }

.oc-sdk-field-note { color: ${K}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${vT}; }
.oc-sdk-input { border-radius: ${uT}; background: var(--oc-sdk-field-bg); color: ${M_}; ${lT("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${K}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${w}, ${w}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${lT(J(h,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${lT(B("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${dT}; }

.oc-sdk-search-icon { color: ${K}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${a}; }
.oc-sdk-search-clear { border-radius: ${sE}; color: ${K}; }
.oc-sdk-search-clear:hover { background: ${w}; color: ${h}; }

.oc-sdk-trigger { border-radius: ${uT}; background: var(--oc-sdk-raised-bg); color: ${M_}; ${aT} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${w}, ${w}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${e}, ${e}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${K}; }
.oc-sdk-trigger-chevron { color: ${K}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${M_}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${a_}; background-clip: padding-box; color: ${M_}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${w}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${mT}; color: ${cT}; }
.oc-sdk-option-check { color: ${h}; }
.oc-sdk-option[data-destructive="true"] { color: ${vT}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${J(B("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${K}; }
.oc-sdk-popup-empty { color: ${K}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${t}; border-radius: 4px; color: ${h}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${J(h,60,t)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${t}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${o}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${a}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${tE} }
.oc-sdk-check-desc { color: ${K}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${J(h,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${K}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${h}; }
.oc-sdk-tab[aria-selected="true"] { color: ${cT}; background: ${mT}; border-color: ${t}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${M_}; background: var(--oc-sdk-raised-bg); ${aT} }
.oc-sdk-tab-count { color: ${K}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${J(h,6)}; color: ${K}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${J("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${w}; }
.oc-sdk-row[aria-selected="true"] { background: ${mT}; color: ${cT}; }
.oc-sdk-row-lead { font-family: ${dT}; color: ${K}; }
.oc-sdk-row-sub { color: ${K}; }
.oc-sdk-row-meta { color: ${K}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${K}; }

.oc-sdk-empty-body { color: ${K}; }

.oc-sdk-spinner { color: ${K}; }
.oc-sdk-spinner-ring { border-color: ${t}; border-top-color: ${a}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${J("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${K}; }

.oc-sdk-separator { color: ${K}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${J(t,40)}; }

.oc-sdk-progress-label { color: ${K}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${J(h,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${a}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${B("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${B("success-text","inherit")}; }

.oc-sdk-text a { color: ${pT}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${J(t,60)}; }
`,j=`
${MT}
${HS}
${TS}`;var OS={3:"重要",2:"普通",1:"低"},t_=(_)=>typeof _==="number"&&Number.isFinite(_)?Math.min(3,Math.max(1,Math.round(_))):2,e_=(_)=>_.sort((S,O)=>O.importance-S.importance||O.createdAt-S.createdAt),AS="note:",eT=60000,u=hT(),US=document.querySelector("#app");if(!US)throw Error("Missing #app");US.innerHTML=`
<style>
*{box-sizing:border-box}
html,body{height:100%}
body{margin:0;font:14px/1.6 var(--oc-font,system-ui,sans-serif);background:var(--oc-bg,#1b1e22);color:var(--oc-fg,inherit)}
button,input,textarea{font:inherit}
button{cursor:pointer}
button:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid var(--oc-primary,#3574f0);outline-offset:1px}
#app{display:flex;flex-direction:column;height:100vh;overflow:hidden}
.top{padding:14px 14px 10px;border-bottom:1px solid var(--oc-border,#3a3a3a66)}
.head{display:flex;align-items:center;gap:8px}
.head .title{font-size:15px;font-weight:600;letter-spacing:.01em}
.head .count{font-size:11px;line-height:1;padding:3px 7px;border-radius:999px;background:var(--oc-elevated,#2a2f36);color:var(--oc-muted,#999)}
.head .count:empty{display:none}
.compose{margin-top:10px;border:1px solid var(--oc-border,#3a3a3a);border-radius:12px;background:var(--oc-elevated,transparent);padding:8px}
.compose:focus-within{border-color:var(--oc-primary,#3574f0)}
.compose textarea{width:100%;border:0;background:transparent;color:inherit;resize:vertical;min-height:58px;padding:2px 2px 4px}
.compose textarea:focus,.compose textarea:focus-visible{outline:none}
.compose .row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}
.compose .imp-group{margin-left:auto}
.imp-group{display:inline-flex;gap:4px}
.imp-opt[data-imp="3"]{--imp-c:#e5534b}
.imp-opt[data-imp="2"]{--imp-c:#3574f0}
.imp-opt[data-imp="1"]{--imp-c:#2da44e}
.imp-opt{border:1px solid color-mix(in srgb,var(--imp-c,#8888) 55%,transparent);border-radius:999px;background:color-mix(in srgb,var(--imp-c,#8888) 12%,transparent);color:var(--imp-c,#999);padding:3px 10px;font-size:12px;line-height:1.5;white-space:nowrap}
.imp-opt:hover{background:color-mix(in srgb,var(--imp-c,#8888) 24%,transparent)}
.imp-opt.on{background:var(--imp-c,#3574f0);border-color:transparent;color:#fff;font-weight:600}
.imp-badge{font-size:10.5px;line-height:1;padding:3px 7px;border-radius:999px;margin-left:6px;white-space:nowrap}
.imp-badge.hi{background:#e5534b;color:#fff;font-weight:600}
.imp-badge.lo{border:1px solid color-mix(in srgb,#2da44e 60%,transparent);background:color-mix(in srgb,#2da44e 12%,transparent);color:#2da44e}
.btn{border:1px solid var(--oc-border,#3a3a3a);border-radius:8px;background:var(--oc-elevated,inherit);color:inherit;padding:4px 12px;font-size:12.5px;white-space:nowrap}
.btn:hover{background:var(--oc-hover,#8882)}
.btn.primary{border-color:transparent;background:var(--oc-primary,#3574f0);color:var(--oc-primary-fg,#fff);font-weight:600}
.btn.primary:hover{opacity:.9;background:var(--oc-primary,#3574f0)}
.btn.ghost{border-color:transparent;background:transparent;color:var(--oc-muted,#999);font-size:12px;padding:2px 7px;border-radius:6px}
.btn.ghost:hover{background:var(--oc-hover,#8882);color:var(--oc-fg,inherit)}
.btn.danger{border-color:transparent;background:transparent;color:var(--oc-red,#e5534b);font-size:12px;padding:2px 7px;border-radius:6px}
.btn.danger:hover{background:var(--oc-hover,#8882)}
.searchwrap{position:relative;margin-top:10px}
.searchwrap input{width:100%;border:1px solid var(--oc-border,#3a3a3a);border-radius:999px;background:transparent;color:inherit;padding:6px 30px 6px 12px;font-size:12.5px}
.searchwrap input::placeholder{color:var(--oc-muted,#999)}
#clear-q{position:absolute;right:4px;top:50%;transform:translateY(-50%);border:0;background:transparent;color:var(--oc-muted,#999);font-size:14px;line-height:1;padding:4px 7px;border-radius:999px;display:none}
#clear-q:hover{background:var(--oc-hover,#8882);color:var(--oc-fg,inherit)}
#err{display:none;margin:10px 14px 0;border-radius:10px;padding:7px 10px;font-size:12.5px;background:var(--oc-red,#e5534b);color:#fff}
.scroll{flex:1;overflow-y:auto;padding:12px 14px 16px}
#list{display:flex;flex-direction:column;gap:8px}
.note{border:1px solid var(--oc-border,#3a3a3a59);border-radius:12px;padding:10px 12px;background:var(--oc-elevated,transparent);transition:border-color .15s}
.note:hover{border-color:var(--oc-border,#3a3a3a)}
.note.confirming{border-color:var(--oc-red,#e5534b)}
.note .body{white-space:pre-wrap;overflow-wrap:anywhere;margin:0;font-size:13.5px;line-height:1.65;user-select:text}
.note .meta{display:flex;align-items:center;gap:2px;margin-top:8px;font-size:11px;color:var(--oc-muted,#999)}
.note .meta .spacer{flex:1}
.note textarea{width:100%;border:1px solid var(--oc-border,#3a3a3a);border-radius:10px;background:var(--oc-bg,transparent);color:inherit;padding:8px;resize:vertical;min-height:76px}
.note .editrow{display:flex;justify-content:flex-end;gap:6px;margin-top:8px}
.empty{border:1px dashed var(--oc-border,#3a3a3a);border-radius:12px;color:var(--oc-muted,#999);font-size:12.5px;padding:22px 12px;text-align:center}
</style>
<div class="top">
  <div class="head"><span class="title">全局笔记</span><span class="count" id="count"></span><span style="flex:1"></span><button class="btn ghost" id="refresh" title="重新读取全局笔记">刷新</button></div>
  <div class="compose">
    <textarea id="draft" placeholder="记点什么…"></textarea>
    <div class="row"><span id="imp-new-group"></span><button class="btn primary" id="add">记一条</button></div>
  </div>
  <div class="searchwrap">
    <input type="search" id="search" placeholder="搜索笔记…" />
    <button id="clear-q" title="清空搜索" aria-label="清空搜索">×</button>
  </div>
</div>
<div id="err"></div>
<div class="scroll"><div id="list"></div></div>`;var n=(_)=>document.querySelector(`#${_}`),s_=n("draft"),G_=n("search"),RS=n("clear-q"),nT=n("list"),ES=n("err"),bS=n("count"),f=[],$_=null,I_=null,sT=null,X_=0,rT=!1;function _T(){sT=JSON.stringify(f),s()}var m=(_)=>{ES.textContent=_,ES.style.display=_?"block":"none"},MS=(_)=>new TextEncoder().encode(_).length,TT=(_)=>AS+_,CS=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,10),qS=(_)=>{if(typeof _!=="object"||_===null)return!1;let S=_;return typeof S.id==="string"&&typeof S.body==="string"&&typeof S.createdAt==="number"},yS=(_)=>{let S=Date.now()-_;if(S<60000)return"刚刚";if(S<3600000)return`${Math.floor(S/60000)} 分钟前`;if(S<86400000)return`${Math.floor(S/3600000)} 小时前`;if(S<2592000000)return`${Math.floor(S/86400000)} 天前`;let O=new Date(_);return`${O.getFullYear()}-${String(O.getMonth()+1).padStart(2,"0")}-${String(O.getDate()).padStart(2,"0")}`},k=(_,S,O)=>{let X=document.createElement(_);if(S)X.className=S;if(O!==void 0)X.textContent=O;return X};function IS(_){let S=t_(_),O=k("div","imp-group"),X=[],M=()=>X.forEach((C)=>C.classList.toggle("on",Number(C.dataset.imp)===S));for(let C of[3,2,1]){let N=k("button","imp-opt",OS[C]);N.type="button",N.dataset.imp=String(C),N.onclick=()=>{S=C,M()},X.push(N),O.append(N)}return M(),{root:O,get:()=>S,set:(C)=>{S=t_(C),M()}}}var tT=IS(2);n("imp-new-group").replaceWith(tT.root);function s(){let _=G_.value.trim().toLowerCase();RS.style.display=_?"block":"none";let S=_?f.filter((O)=>O.body.toLowerCase().includes(_)):f;if(bS.textContent=f.length>0?`${f.length} 条`:"",nT.replaceChildren(),S.length===0){nT.append(k("div","empty",_?"没有匹配的笔记。":"还没有笔记，在上面写一条试试。"));return}for(let O of S)nT.append(hS(O))}function hS(_){let S=k("div","note");if($_===_.id){let N=k("textarea");N.value=_.body,N.rows=4;let W=k("div","editrow"),c=IS(_.importance),p=k("button","btn primary","保存"),r=k("button","btn ghost","取消");return p.onclick=()=>{mS(_,N.value,c.get())},r.onclick=()=>{$_=null,s()},W.append(c.root,r,p),S.append(N,W),N.focus(),S}if(I_===_.id)S.className="note confirming";S.append(k("p","body",_.body));let O=k("div","meta"),X=k("span",void 0,yS(_.updatedAt));if(X.title=new Date(_.updatedAt).toLocaleString("zh-CN",{hour12:!1}),O.append(X),_.importance!==2){let N=k("span",`imp-badge ${_.importance===3?"hi":"lo"}`,OS[_.importance]??"");O.append(N)}O.append(k("span","spacer"));let M=k("button","btn ghost","复制");M.onclick=()=>{gS(_,M)};let C=k("button","btn ghost","编辑");if(C.onclick=()=>{$_=_.id,I_=null,s()},O.append(M,C),I_===_.id){let N=k("button","btn danger","确认删除"),W=k("button","btn ghost","取消");N.onclick=()=>{cS(_.id)},W.onclick=()=>{I_=null,s()},O.append(N,W)}else{let N=k("button","btn danger","删除");N.onclick=()=>{I_=_.id,s()},O.append(N)}return S.append(O),S}async function gS(_,S){try{await u.writeClipboard(_.body)}catch{try{await navigator.clipboard.writeText(_.body)}catch{m("复制失败，请长按/选中手动复制。");return}}let O=S.textContent;S.textContent="已复制",setTimeout(()=>{S.textContent=O},1500)}async function mS(_,S,O){let X=S.trim();if(!X){m("内容不能为空。");return}if(MS(X)>eT){m("这条太长了（约 60KB 上限），请拆成几条。");return}let M={..._,body:X,importance:t_(O),updatedAt:Date.now()};X_++;try{await u.storage.set(TT(M.id),M)}catch(C){m("保存失败："+String(C?.message??C));return}m(""),$_=null,f=f.map((C)=>C.id===M.id?M:C),e_(f),_T()}async function cS(_){X_++;try{await u.storage.delete(TT(_))}catch(S){m("删除失败："+String(S?.message??S));return}I_=null,f=f.filter((S)=>S.id!==_),_T()}async function GS(){let _=s_.value.trim();if(!_)return;if(MS(_)>eT){m("这条太长了（约 60KB 上限），请拆成几条。");return}let S={id:CS(),body:_,createdAt:Date.now(),updatedAt:Date.now(),importance:tT.get()};X_++;try{await u.storage.set(TT(S.id),S)}catch(O){m("保存失败："+String(O?.message??O));return}m(""),f.unshift(S),e_(f),s_.value="",tT.set(2),G_.value="",_T(),s_.focus()}async function _E(){if(rT)return;rT=!0;let _=X_;try{let O=(await u.storage.keys()).filter((W)=>W.startsWith(AS)),X=await Promise.all(O.map((W)=>u.storage.get(W)));if(_!==X_)return;let C=e_(X.filter((W)=>qS(W)).map((W)=>({...W,importance:t_(W.importance)}))),N=JSON.stringify(C);if(N===sT)return;f=C,sT=N,s()}catch(S){m("读取失败："+String(S?.message??S))}finally{rT=!1}}function pS(_){let S=[],O="",X=0;for(let M of _){let C=new TextEncoder().encode(M).length;if(X+C>eT&&O)S.push(O),O="",X=0;O+=M,X+=C}if(O)S.push(O);return S}var SS="";async function vS(_,S){if(S===SS)return;SS=S;let O=_.trim();if(!O)return;X_++;let X=Date.now(),M=pS(O).map((C,N)=>({id:CS(),body:C,createdAt:X-N,updatedAt:X-N,importance:2}));try{for(let C of M)await u.storage.set(TT(C.id),C)}catch(C){m("保存失败："+String(C?.message??C));return}m(""),f=e_([...M,...f]),G_.value="",_T(),await u.toast({kind:"success",message:M.length>1?`已加入全局笔记（共 ${M.length} 条）`:"已加入全局笔记",dismiss:!0})}u.onItem((_)=>{if(!_||_.kind!=="selection"||_.action!=="add-global-note")return;vS(_.text,`${_.sessionId}:${_.messageId}:${_.text}`)});var TE=()=>{if($_===null)_E()};n("add").addEventListener("click",()=>{GS()});n("refresh").addEventListener("click",()=>{_E()});window.addEventListener("focus",TE);document.addEventListener("visibilitychange",()=>{if(!document.hidden)TE()});s_.addEventListener("keydown",(_)=>{if((_.ctrlKey||_.metaKey)&&_.key==="Enter")_.preventDefault(),GS()});G_.addEventListener("input",()=>s());RS.addEventListener("click",()=>{G_.value="",s(),G_.focus()});u.onReady((_)=>{gT(_,document.documentElement),TE()});_E();})();
