const p={QUEUE_NEXT:"queue:next",PROCESSING_COMPLETE:"processing:complete",PROCESSING_STOP:"processing:stop",PROCESSING_TERMINATE:"processing:terminate",TASK_START:"task:start",TASK_COMPLETED:"task:completed",TASK_ERROR:"task:error",TASK_SKIPPED:"task:skipped",DAILY_LIMIT_FALLBACK:"task:daily_limit_fallback",OVERLAY_SHOW:"overlay:show",OVERLAY_HIDE:"overlay:hide",OVERLAY_MESSAGE:"overlay:message",OVERLAY_PAUSING:"overlay:pausing",OVERLAY_ERROR_BANNER:"overlay:error_banner",OVERLAY_ERROR_BANNER_CLEAR:"overlay:error_banner_clear",COUNTDOWN_START:"countdown:start",PROGRESS_UPDATE:"progress:update"},le=new Map;function Sn(e,t){return le.has(e)||le.set(e,new Set),le.get(e).add(t),()=>Kt(e,t)}function Eo(e,t){const n=o=>{Kt(e,n),t(o)};Sn(e,n)}function Kt(e,t){const n=le.get(e);n&&(n.delete(t),n.size===0&&le.delete(e))}function So(e,t){const n=le.get(e);if(!(!n||n.size===0))for(const o of n)try{o(t)}catch(r){console.error(`❌ EventBus: handler error for event "${e}":`,r)}}function xo(e){le.delete(e)}function vo(){le.clear()}function To(){const e={};for(const[t,n]of le.entries())e[t]=n.size;return e}console.log("✅ EventBus module loaded");const He=Object.freeze(Object.defineProperty({__proto__:null,EVENTS:p,clear:xo,clearAll:vo,debugListeners:To,emit:So,off:Kt,on:Sn,once:Eo},Symbol.toStringTag,{value:"Module"}));function f(e){return new Promise(t=>setTimeout(t,e))}function T(e,t=document){try{return document.evaluate(e,t,null,XPathResult.FIRST_ORDERED_NODE_TYPE,null).singleNodeValue}catch(n){return console.error("❌ XPath evaluation error:",n,`
XPath:`,e),null}}async function Et(e,t=5e3){const n=Date.now();for(;Date.now()-n<t;){const o=document.querySelector(e);if(o)return o;await f(100)}return null}function X(){document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",keyCode:27,bubbles:!0,cancelable:!0,composed:!0}))}function xn(e){const t=e.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}console.log("✅ DomUtils module loaded");let _=null,Rt=null,H=null;function vn(e,t=null,n=null){_=e,Rt=t,H=n,console.log("✅ StateManager EventBus wired")}let We=!1,Xe=null,Bt=null,ne=!1,de=!1,B=0,G=[],C={autoDownload:!0,delayBetweenPrompts:8e3,delayMin:15,delayMax:30,flowVideoCount:"1",flowModel:"default",flowAspectRatio:"landscape",imageDownloadQuality:"1K",videoDownloadQuality:"720p"},Ht=!1,xe=null,ve=null,Ue=null,x=[],re=0,Tn=null,In=5e3,kn=null,An=null,Ie=null,_n=3,Pn=0,Mn=new Set;const ze="flowAutomationState",Cn={PROMPT_POLICY_ERROR_POPUP_XPATH:"//li[@data-sonner-toast and .//i[normalize-space(text())='error'] and not(.//*[contains(., '5')])]",QUEUE_FULL_POPUP_XPATH:"//li[@data-sonner-toast and .//i[normalize-space(text())='error'] and .//*[contains(., '5')]]"};function ye(){return{isUserLoggedIn:We,subscriptionStatus:Xe,userId:Bt,isProcessing:ne,isPausing:de,currentPromptIndex:B,prompts:G,settings:C,isCurrentPromptProcessed:Ht,lastAppliedSettings:xe,lastAppliedMode:ve,fallbackModel:Ue,taskList:x,currentTaskIndex:re,tileScanInterval:Tn,scanIntervalMs:In,currentProcessingPrompt:kn,currentTaskStartTime:An,countdownInterval:Ie,maxRetries:_n,currentRetries:Pn,preSubmitTileIds:Mn}}function ie(e){if(e.isUserLoggedIn!==void 0&&(We=e.isUserLoggedIn),e.subscriptionStatus!==void 0&&(Xe=e.subscriptionStatus),e.userId!==void 0&&(Bt=e.userId),e.isProcessing!==void 0){const t=ne;ne=e.isProcessing,t!==ne&&chrome.runtime.sendMessage({action:"automationStateChanged",isRunning:ne}).catch(()=>{})}e.isPausing!==void 0&&(de=e.isPausing),e.currentPromptIndex!==void 0&&(B=e.currentPromptIndex),e.prompts!==void 0&&(G=e.prompts),e.settings!==void 0&&(C=e.settings),e.isCurrentPromptProcessed!==void 0&&(Ht=e.isCurrentPromptProcessed),e.lastAppliedSettings!==void 0&&(xe=e.lastAppliedSettings),e.lastAppliedMode!==void 0&&(ve=e.lastAppliedMode),e.fallbackModel!==void 0&&(Ue=e.fallbackModel),e.taskList!==void 0&&(x=e.taskList),e.currentTaskIndex!==void 0&&(re=e.currentTaskIndex),e.tileScanInterval!==void 0&&(Tn=e.tileScanInterval),e.scanIntervalMs!==void 0&&(In=e.scanIntervalMs),e.currentProcessingPrompt!==void 0&&(kn=e.currentProcessingPrompt),e.currentTaskStartTime!==void 0&&(An=e.currentTaskStartTime),e.countdownInterval!==void 0&&(Ie=e.countdownInterval),e.maxRetries!==void 0&&(_n=e.maxRetries),e.currentRetries!==void 0&&(Pn=e.currentRetries),e.preSubmitTileIds!==void 0&&(Mn=e.preSubmitTileIds)}function Io(){return C}function ko(e){C={...C,...e}}function Ao(){return x}function _o(e,t){x[e]&&(x[e]={...x[e],...t})}function Po(){return x[B]||null}function Mo(e){return x.find(t=>t.index===e)||null}function Co(){return x.find(e=>e.status==="current")||null}function Rn(e){return Array.isArray(e)?e.map(t=>({...t,processedTileIds:t.processedTileIds instanceof Set?t.processedTileIds:new Set(Array.isArray(t.processedTileIds)?t.processedTileIds:Object.values(t.processedTileIds||{}))})):e}async function $e(){const e={status:ne?"running":"paused",isProcessing:ne,prompts:G.map(t=>t),currentIndex:B,totalPrompts:G.length,processedCount:B,currentPrompt:G[B]||"",settings:C,startTime:Date.now(),lastUpdate:Date.now(),taskList:x,currentTaskIndex:re};return new Promise(t=>{chrome.storage.local.set({[ze]:e},()=>{t(e)})})}async function Ne(){return new Promise(e=>{chrome.storage.local.get(ze,t=>{const n=t[ze];e(n||null)})})}async function Lt(){return new Promise(e=>{chrome.storage.local.remove(ze,()=>{e()})})}(async function(){const t=await Ne();t&&t.status==="paused"&&(G=t.prompts||[],B=t.currentIndex||0,C=t.settings||C,x=Rn(t.taskList||[]),re=t.currentTaskIndex||0,ne=!1,console.log(`📋 Restored ${x.length} tasks from storage`),chrome.runtime.sendMessage({action:"stateRestored",state:t}).catch(()=>{}),x.length>0&&x.forEach(n=>pt(n)))})();function nt(e,t,n){return e&&e.settings&&e.settings[t]!==void 0?e.settings[t]:n[t]}function Ro(e,t){let n=nt(e,"delayMin",t),o=nt(e,"delayMax",t);if(n===void 0||o===void 0){const a=nt(e,"delayBetweenPrompts",t)||8;n=a/1e3,o=a/1e3}n>o&&([n,o]=[o,n]);const r=n+Math.random()*(o-n);return Math.round(r*1e3)}function ft(){Ie&&(clearInterval(Ie),Ie=null)}function Lo(e){const t=Math.floor(e/1e3),n=Math.floor(t/60),o=t%60;return n>0?`${n}m ${o}s`:`${o}s`}function Oo(e,t){ft();let n=e;const o=Date.now(),r=(e/1e3).toFixed(1);_&&_.emit(p.OVERLAY_MESSAGE,`⏱️ Waiting ${r}s before ${t}...`),Ie=setInterval(()=>{const i=Date.now()-o;if(n=e-i,n<=0){ft(),_&&_.emit(p.OVERLAY_MESSAGE,`▶️ Starting ${t}...`);return}const a=(n/1e3).toFixed(1);_&&_.emit(p.OVERLAY_MESSAGE,`⏱️ Waiting ${a}s before ${t}...`)},100)}function St(){return new Promise(e=>{let t=0;const n=3,o=1e3;function r(){chrome.runtime.sendMessage({action:"getAuthState"},i=>{if(chrome.runtime.lastError){if(t<n){t++,setTimeout(r,o);return}e({isLoggedIn:!1,subscriptionStatus:null,error:"Could not verify authentication state"});return}i?(We=i.isLoggedIn,Xe=i.subscriptionStatus,e(i)):t<n?(t++,setTimeout(r,o)):e({isLoggedIn:!1,subscriptionStatus:null,error:"No response from background script"})})}r()})}chrome.runtime.sendMessage({action:"getAuthState"},e=>{e&&(We=e.isLoggedIn,Xe=e.subscriptionStatus)});chrome.runtime.onMessage.addListener(function(e,t,n){const o={received:!0};if(e.action==="startProcessing")return St().then(r=>{if(!r.isLoggedIn){const i=r.error||"Authentication required. Please sign in first.";chrome.runtime.sendMessage({action:"error",error:i}),n({...o,error:i});return}if(ne&&(console.warn("⚠️ startProcessing received while isProcessing=true — auto-recovering stuck state and restarting"),de=!1,x=[],re=0,G=[],xe=null,ve=null,Ue=null,Lt()),C={...C,...e.settings,flowVideoCount:e.settings.flowVideoCount||C.flowVideoCount,flowModel:e.settings.flowModel||C.flowModel,flowAspectRatio:e.settings.flowAspectRatio||C.flowAspectRatio},ie({isProcessing:!0}),B=0,xe=null,ve=null,Ue=null,e.useUnifiedQueue&&e.queueTasks)console.log("🎯 Using UNIFIED QUEUE system"),x=e.queueTasks.map(i=>{var a;return{queueTaskId:i.id,index:i.index,prompt:i.prompt,type:i.type,status:"pending",expectedVideos:parseInt((a=i.settings)==null?void 0:a.count,10)||1,foundVideos:0,videoUrls:[],settings:i.settings,referenceImages:i.referenceImages||null}}),G=x.map(i=>i.prompt),console.log(`✅ Created ${x.length} tasks from unified queue (${x.filter(i=>i.type==="createvideo").length} video, ${x.filter(i=>i.type==="createimage").length} image)`);else{console.log("⚠️ Using LEGACY task system"),G=e.prompts;const i=e.taskSettings||[],a=e.processingMode||"createvideo",l=e.imagePairs||[];a==="image"&&l.length>0?(x=l.map((d,c)=>{var u;return{index:c+1,prompt:d.prompt,image:d.image,type:"image-to-video",status:"pending",expectedVideos:parseInt((u=d.settings)==null?void 0:u.count,10)||1,foundVideos:0,videoUrls:[],settings:d.settings}}),console.log(`✅ Created ${x.length} image-to-video tasks (legacy)`)):(x=G.map((d,c)=>{const u=i[c]||{videoCount:C.flowVideoCount,model:C.flowModel,aspectRatio:C.flowAspectRatio};return{index:c+1,prompt:d,type:"createvideo",status:"pending",expectedVideos:parseInt(u.count,10)||1,foundVideos:0,videoUrls:[],settings:u}}),console.log(`✅ Created ${x.length} createvideo tasks (legacy)`))}if(re=0,$e(),!_){console.error("❌ EventBus not ready — content script still initializing"),ie({isProcessing:!1}),n({...o,error:"Content script still loading. Please wait a moment and try again."});return}_.emit(p.QUEUE_NEXT),n({...o,started:!0})}).catch(r=>{chrome.runtime.sendMessage({action:"error",error:"Authentication verification failed. Please try again."}),n({...o,error:"Authentication verification failed"})}),!0;if(e.action==="resumeProcessing")return Ne().then(r=>{r&&r.status==="paused"?(G=r.prompts||[],B=r.currentIndex||0,C=r.settings||C,x=r.taskList||[],re=r.currentTaskIndex||0,ie({isProcessing:!0}),de=!1,chrome.runtime.sendMessage({action:"setPageZoom",zoomFactor:.75}).catch(()=>{}),console.log(`▶️ Resuming Flow from prompt ${B+1}/${G.length}`),console.log(`📋 Restored ${x.length} tasks`),$e(),x.forEach(i=>pt(i)),_&&_.emit(p.QUEUE_NEXT),n({...o,resumed:!0})):n({...o,error:"No paused state to resume"})}),!0;if(e.action==="resumeAfterCacheClean")return Ne().then(r=>{var i;r&&(r.status==="running"||r.status==="paused")&&((i=r.prompts)==null?void 0:i.length)>0?(G=r.prompts||[],B=r.currentIndex||0,C=r.settings||C,x=Rn(r.taskList||[]),re=r.currentTaskIndex||0,ne=!0,de=!1,xe=null,ve=null,chrome.runtime.sendMessage({action:"setPageZoom",zoomFactor:.75}).catch(()=>{}),$e(),x.forEach(a=>pt(a)),console.log(`🔄 resumeAfterCacheClean: restored ${x.length} tasks, resuming from index ${B}`),_&&_.emit(p.QUEUE_NEXT),n({...o,resumed:!0})):(console.warn("⚠️ resumeAfterCacheClean: no valid saved state found — cannot auto-resume"),n({...o,error:"No valid saved state"}))}),!0;if(e.action==="stopProcessing")_&&_.emit(p.PROCESSING_STOP),ft(),ie({isProcessing:!1}),de=!0,chrome.runtime.sendMessage({action:"resetPageZoom"}).catch(()=>{}),$e(),Ht?(de=!1,_&&_.emit(p.OVERLAY_HIDE),chrome.runtime.sendMessage({action:"updateStatus",status:"Processing paused. Click Resume to continue."})):(_&&_.emit(p.OVERLAY_PAUSING),chrome.runtime.sendMessage({action:"updateStatus",status:"Flow will pause after current prompt completes..."})),n(o);else if(e.action==="terminateProcessing")chrome.runtime.sendMessage({action:"resetPageZoom"}).catch(()=>{}),ie({isProcessing:!1}),de=!1,G=[],B=0,x=[],re=0,xe=null,ve=null,Ue=null,Lt(),_&&(_.emit(p.PROCESSING_TERMINATE),_.emit(p.OVERLAY_HIDE)),n({...o,terminated:!0});else{if(e.action==="getStoredState")return Ne().then(r=>{n({...o,state:r})}),!0;if(e.action==="authStateChanged")We=e.isLoggedIn,Xe=e.subscriptionStatus,Bt=e.userId,n({success:!0});else if(e.action==="getContentEditorTarget")if(H){const r=H.getTargetVideoSrc();n({success:!0,target:r})}else n({success:!1,target:null});else if(e.action==="getContentEditorTiles")if(H){const r=H.getProjectTiles();n({success:!0,tiles:r})}else n({success:!1,tiles:[]});else if(e.action==="clickContentEditorTile")if(H){const r=H.clickProjectTile(e.tileId);n({success:r})}else n({success:!1});else if(e.action==="runContentEditorSequence"){if(!H)return n({received:!0,error:"ContentEditorAutomation not available"}),!0;if(H.isEditorRunning())return n({received:!0,error:"Already running"}),!0;const r=e.tasks||[],i=!0;return H.runEditorSequence(r,(a,l,d)=>{chrome.runtime.sendMessage({action:"contentEditorProgress",taskId:a,status:l,error:d||null}).catch(()=>{})},{stealthMode:i}).then(()=>{chrome.runtime.sendMessage({action:"contentEditorComplete"}).catch(()=>{})}).catch(a=>{chrome.runtime.sendMessage({action:"contentEditorError",error:(a==null?void 0:a.message)||String(a)}).catch(()=>{})}),n({received:!0,started:!0}),!0}else if(e.action==="stopContentEditorSequence")H&&H.stopEditorSequence(),n({received:!0,stopped:!0});else if(e.action==="activateContentDownloader")Rt?(Rt.toggle(),n({received:!0,toggled:!0})):(console.warn("⚠️ activateContentDownloader: ContentDownloadManager not wired"),n({received:!0,toggled:!1,error:"ContentDownloadManager not available"}));else if(e.action==="clickNewProjectButton"){try{let r=T("//button[.//i[normalize-space()='add_2']]");r||(r=Array.from(document.querySelectorAll("button")).find(i=>{var a;return((a=i.querySelector("i"))==null?void 0:a.textContent.trim())==="add_2"})||null),r?(console.log("✅ New project button found. Clicking..."),r.click(),n({success:!0})):(console.warn("⚠️ New project button not found"),n({success:!1,error:"Button not found"}))}catch(r){console.error("❌ Error clicking new project button:",r),n({success:!1,error:r.message})}return!0}else n(o)}});document.addEventListener("visibilitychange",()=>{document.hidden||setTimeout(()=>{St().then(e=>{chrome.runtime.sendMessage({action:"authStateRefreshed",authState:e}).catch(()=>{})})},500)});window.addEventListener("focus",()=>{setTimeout(()=>{St().then(e=>{chrome.runtime.sendMessage({action:"authStateRefreshed",authState:e}).catch(()=>{})})},500)});function pt(e){e.queueTaskId&&chrome.runtime.sendMessage({action:"queueTaskUpdate",taskId:e.queueTaskId,updates:{status:e.status}}).catch(()=>{})}console.log("✅ State Manager module loaded");const xt=Object.freeze(Object.defineProperty({__proto__:null,SELECTORS:Cn,STORAGE_KEY:ze,clearCountdownTimer:ft,clearStateFromStorage:Lt,formatTime:Lo,getCurrentTask:Po,getCurrentTaskByStatus:Co,getEffectiveSetting:nt,getRandomDelay:Ro,getSettings:Io,getState:ye,getTaskByIndex:Mo,getTaskList:Ao,init:vn,loadStateFromStorage:Ne,saveStateToStorage:$e,sendTaskUpdate:pt,setState:ie,startCountdown:Oo,updateSettings:ko,updateTask:_o,verifyAuthenticationState:St},Symbol.toStringTag,{value:"Module"}));let ae=null;const on=/(^|[^A-Za-z0-9._()\-])@([A-Za-z0-9][A-Za-z0-9._\-]*(?:\s*\([A-Za-z0-9._\-]+\)[A-Za-z0-9._\-]*)*)/g,$o=700,Do=6e3,qo=1e4,Uo=4e3;function Ln(e){return String(e||"").trim().replace(/\s*\(\s*/g,"(").replace(/\s*\)\s*/g,")")}function _t(e){return Ln(e).toLowerCase()}function No(e){ae=e,console.log("✅ TextInjector initialized")}function Re(e,t=[]){return new Promise(n=>{chrome.runtime.sendMessage({action:"executeInMainWorld",funcBody:e,args:t},o=>{chrome.runtime.lastError?n({success:!1,error:chrome.runtime.lastError.message}):n(o||{success:!1,error:"No response"})})})}const Vo=300;async function zo(e,t={}){var n;try{const o=document.querySelector('[data-slate-editor="true"]');if(!o)return console.error('🔴 Flow Slate editor [data-slate-editor="true"] not found'),!1;const i=((n=(ae?ae():{}).settings)==null?void 0:n.stealthMode)||!1;if(((t==null?void 0:t.referenceMode)||null)==="tag"&&typeof e=="string"&&e.includes("@")){if(console.log("🏷️ Tag mode: Injecting prompt via interactive @ mention picker..."),await Xo(o,e,i))return console.log("✅ Tag mode interactive injection complete"),!0;const d=ae?ae():{};if(!d.isProcessing&&!d.isPausing)return console.log("⏸️ Tag injection interrupted — processing stopped"),!1;console.warn("⚠️ Tag mode interactive path failed — falling back to standard text injection")}return i?e.length>Vo?(console.log(`🥷 Stealth Mode: Long prompt (${e.length} chars) — using human-like paste simulation...`),await Qo(o,e)?(console.log("✅ Text pasted with human-like behavior (Slate.js)"),!0):(console.log("⏸️ Paste was interrupted or failed"),!1)):(console.log(`🥷 Stealth Mode: Short prompt (${e.length} chars) — using human-like typing...`),await er(o,e)?(console.log("✅ Text typed with human-like behavior (Slate.js)"),!0):(console.log("⏸️ Typing was interrupted"),!1)):await On(o,e)}catch(o){return console.error("❌ Error injecting text into Slate.js editor:",o),!1}}function Wt(){const e=ae?ae():{};return!e.isProcessing&&!e.isPausing}function Fo(e){const t=[];let n=0;on.lastIndex=0;let o;for(;(o=on.exec(e))!==null;){const r=o[1]||"",i=o[2]||"",a=o.index+r.length,l=a+1+i.length;n<a&&t.push({type:"text",value:e.slice(n,a)}),t.push({type:"tag",value:i}),n=l}return n<e.length&&t.push({type:"text",value:e.slice(n)}),t}async function Yo(e){e.focus(),e.click(),await f(120);const t=window.getSelection(),n=document.createRange();n.selectNodeContents(e),t.removeAllRanges(),t.addRange(n),await f(80),e.dispatchEvent(new InputEvent("beforeinput",{bubbles:!0,cancelable:!0,inputType:"insertText",data:""})),await f(120)}async function Ot(e,t,n){if(!t)return!0;if(Wt())return!1;e.focus();const o=window.getSelection(),r=document.createRange();return r.selectNodeContents(e),r.collapse(!1),o.removeAllRanges(),o.addRange(r),e.dispatchEvent(new InputEvent("beforeinput",{bubbles:!0,cancelable:!0,inputType:"insertText",data:t})),await f(n?90+Math.random()*130:50),!0}function rn(e,t,n,o,r={}){e.dispatchEvent(new KeyboardEvent(t,{key:n,code:o,bubbles:!0,cancelable:!0,composed:!0,...r}))}async function Go(e){return e.focus(),rn(e,"keydown","@","Digit2",{shiftKey:!0}),rn(e,"keyup","@","Digit2",{shiftKey:!0}),Et('[role="dialog"][data-state="open"]',$o)}function an(e,t){const n=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,"value");n!=null&&n.set?n.set.call(e,t):e.value=t,e.dispatchEvent(new Event("input",{bubbles:!0}))}async function jo(e,t,n){e.focus(),an(e,"");let o="";for(let r=0;r<t.length;r++){if(Wt())return!1;o+=t[r],an(e,o),await f(n?70+Math.random()*90:35)}return!0}function Ko(e){const t=_t(e);if(!t)return null;const n=document.querySelectorAll('[data-testid="virtuoso-item-list"] img[alt]');for(const o of n)if(_t(o.getAttribute("alt")||"")===t)return o;for(const o of n){const r=_t(o.getAttribute("alt")||"");if(r&&r.endsWith(`/${t}`))return o}return null}async function Bo(e,t){const n=Date.now();for(;Date.now()-n<t;){const o=Ko(e);if(o)return o;await f(120)}return null}async function Ho(e){const t=Date.now();for(;Date.now()-t<e;){if(!document.querySelector('[role="dialog"][data-state="open"]'))return!0;await f(100)}return!1}async function Wo(e,t,n){const o=Ln(t);let r=await Go(e);if(!r){if(!await Ot(e,"@",n))return!1;r=await Et('[role="dialog"][data-state="open"]',Do)}if(!r)return console.warn(`⚠️ Tag mention picker did not open for @${o}`),!1;const i=r.querySelector('input[type="text"]');if(!i)return console.warn(`⚠️ Tag mention search input not found for @${o}`),X(),await f(120),!1;if(!await jo(i,o,n))return!1;const l=await Bo(o,qo);if(!l)return console.warn(`⚠️ No mention picker result found for @${o}`),X(),await f(140),!1;const d=l.parentElement;return d?(d.click(),await Ho(Uo)||(X(),await f(150)),await f(n?120+Math.random()*130:70),!0):(console.warn(`⚠️ Mention picker result row missing for @${o}`),X(),await f(140),!1)}async function Xo(e,t,n){const o=Fo(t);if(!o.some(i=>i.type==="tag"))return!1;await Yo(e);for(const i of o){if(Wt())return!1;if(i.type==="text"){if(!await Ot(e,i.value,n))return!1;continue}if(!await Wo(e,i.value,n)&&(console.warn(`⚠️ Falling back to literal tag text for @${i.value}`),!await Ot(e,`@${i.value}`,n)))return!1}return await f(220),!0}async function On(e,t){e.focus(),e.click(),await f(200);const n=window.getSelection(),o=document.createRange();o.selectNodeContents(e),n.removeAllRanges(),n.addRange(o),await f(100),e.dispatchEvent(new InputEvent("beforeinput",{bubbles:!0,cancelable:!0,inputType:"insertText",data:t})),await f(400);const r=e.textContent.trim();return r===t||r.includes(t.substring(0,20))?(console.log("✅ Text injected successfully into Slate.js Flow editor"),!0):(console.warn("⚠️ Text injection may have failed. Got:",JSON.stringify(r.substring(0,50))),!0)}async function Qo(e,t){const n=300+Math.random()*600;console.log(`🥷 Paste simulation: thinking pause ${Math.round(n)}ms...`),await f(n),e.focus(),e.click(),await f(150+Math.random()*100);const o=window.getSelection(),r=document.createRange();r.selectNodeContents(e),o.removeAllRanges(),o.addRange(r),await f(80+Math.random()*80);const i=new DataTransfer;i.setData("text/plain",t),i.setData("text/html",`<span>${t.replace(/\n/g,"<br>")}</span>`);const a=new ClipboardEvent("paste",{bubbles:!0,cancelable:!0,clipboardData:i});e.dispatchEvent(a),await f(300+Math.random()*200);const l=e.textContent.trim(),d=t.trim();return l===d||l.includes(d.substring(0,30))?(console.log("✅ Paste simulation: SUCCESS"),!0):(console.warn("⚠️ Paste simulation: Slate ignored paste event — falling back to fast inject"),await On(e,t))}const Zo={a:["q","w","s","z"],b:["v","g","h","n"],c:["x","d","f","v"],d:["s","e","r","f","c"],e:["w","r","d"],f:["d","r","t","g","v"],g:["f","t","y","h","b"],h:["g","y","u","j","n"],i:["u","o","k"],j:["h","u","i","k","n"],k:["j","i","o","l"],l:["k","o","p"],m:["n","j","k"],n:["b","h","j","m"],o:["i","p","l","k"],p:["o","l"],q:["w","a"],r:["e","t","f"],s:["a","w","e","d","z"],t:["r","y","g"],u:["y","i","h","j"],v:["c","f","g","b"],w:["q","e","s"],x:["z","s","d","c"],y:["t","u","g","h"],z:["a","s"]},Jo=new Set(["th","he","in","er","an","re","on","en","at","es","ti","or"]);async function er(e,t){var i,a;const n=await Re(`
    const el = document.querySelector('[data-slate-editor="true"]');
    if (!el) return 'error:Editor not found';

    const fiberKey = Object.keys(el).find(k =>
      k.startsWith('__reactFiber') || k.startsWith('__reactInternalInstance')
    );
    if (!fiberKey) return 'error:React fiber not found on editor element';

    let node = el[fiberKey];
    let editor = null;
    for (let i = 0; i < 100; i++) {
      if (!node) break;
      const p = node.memoizedProps;
      if (p && p.editor && typeof p.editor.apply === 'function' && p.editor.children) {
        editor = p.editor;
        break;
      }
      node = node.return;
    }
    if (!editor) return 'error:Slate editor not found in fiber tree';

    // Store on window for subsequent per-character calls
    window.__flowSlateEditor = editor;

    // Clear any existing text
    const existing = editor.children[0]?.children[0]?.text || '';
    if (existing.length > 0) {
      editor.apply({ type: 'remove_text', path: [0, 0], offset: 0, text: existing });
    }
    return 'ok';
  `);if(!n.success||(i=n.result)!=null&&i.startsWith("error:")){const l=n.error||((a=n.result)==null?void 0:a.replace("error:",""))||"Unknown error";return console.error("❌ Stealth Typing init failed:",l),!1}console.log("✅ Stealth Typing: Slate editor initialized via MAIN world fiber"),await f(200);let o="";console.log(`🥷 Stealth Typing: "${t.substring(0,40)}${t.length>40?"...":""}"`);for(let l=0;l<t.length;l++){const d=ae?ae():{};if(!d.isProcessing&&!d.isPausing)return console.log("⏸️ Stealth Typing: interrupted — processing stopped"),!1;const c=t[l],u=c.toLowerCase();if(/[a-z]/.test(u)&&Math.random()<.03){const v=Zo[u]||[u],E=v[Math.floor(Math.random()*v.length)];await Re(`
        const editor = window.__flowSlateEditor;
        if (editor) {
          const offset = editor.children[0]?.children[0]?.text?.length || 0;
          editor.apply({ type: 'insert_text', path: [0, 0], offset, text: args[0] });
        }
      `,[E]),await f(28+Math.random()*22),await f(50+Math.random()*90),await Re(`
        const editor = window.__flowSlateEditor;
        if (editor) {
          const t = editor.children[0]?.children[0]?.text || '';
          if (t.length > 0) {
            editor.apply({ type: 'remove_text', path: [0, 0], offset: t.length - 1, text: t[t.length - 1] });
          }
        }
      `),await f(22+Math.random()*18)}await Re(`
      const editor = window.__flowSlateEditor;
      if (editor) {
        const offset = editor.children[0]?.children[0]?.text?.length || 0;
        editor.apply({ type: 'insert_text', path: [0, 0], offset, text: args[0] });
      }
    `,[c]);const m=o+u;let s;Jo.has(m)?s=18+Math.random()*14:c===" "?s=40+Math.random()*50:c===","||c==="."?s=50+Math.random()*70:s=28+Math.random()*42;const y=l-t.lastIndexOf(" ",l);y>5&&(s+=y*.7),Math.random()<.03&&(s+=140+Math.random()*280),o=u,await f(s)}await f(400);const r=await Re(`
    const editor = window.__flowSlateEditor;
    return editor ? (editor.children[0]?.children[0]?.text || '') : '';
  `);if(r.success){const l=r.result||"";l===t?console.log("✅ Stealth Typing: SUCCESS — text matches exactly"):(console.warn("⚠️ Stealth Typing: mismatch. Got:     ",JSON.stringify(l.substring(0,60))),console.warn("⚠️ Stealth Typing: Expected:",JSON.stringify(t.substring(0,60))))}return!0}console.log("✅ TextInjector module loaded");let $t=null;function tr(e){$t=e,console.log("✅ SubmitHandler initialized")}function nr(e,t=[]){return new Promise(n=>{chrome.runtime.sendMessage({action:"executeInMainWorld",funcBody:e,args:t},o=>{chrome.runtime.lastError?n({success:!1,error:chrome.runtime.lastError.message}):n(o||{success:!1,error:"No response"})})})}async function or(){var e;try{return((e=($t?$t():{}).settings)==null?void 0:e.stealthMode)||!1?await rr():$n()}catch(t){return console.error("❌ Error in clickSubmit:",t),!1}}async function rr(){var t,n;console.log("🥷 Stealth Mode: Triggering submit via React fiber onClick (MAIN world)...");const e=await nr(`
    // Find submit button: arrow_forward icon + span with text
    const buttons = Array.from(document.querySelectorAll('button'));
    const submitBtn = buttons.find(btn => {
      const hasArrowForward = btn.querySelector('i')?.textContent.trim() === 'arrow_forward';
      const hasSpanText     = btn.querySelector('span')?.textContent.trim().length > 0;
      return hasArrowForward && hasSpanText;
    });
    if (!submitBtn) return 'error:Submit button not found';

    // Walk fiber tree to find onClick prop
    const fiberKey = Object.keys(submitBtn).find(k =>
      k.startsWith('__reactFiber') || k.startsWith('__reactInternalInstance')
    );
    if (!fiberKey) return 'error:React fiber not found on submit button';

    let node = submitBtn[fiberKey];
    let onClick = null;
    for (let i = 0; i < 50; i++) {
      if (!node) break;
      const p = node.memoizedProps;
      if (p && typeof p.onClick === 'function') {
        onClick = p.onClick;
        break;
      }
      node = node.return;
    }
    if (!onClick) return 'error:onClick prop not found in fiber tree';

    const editor = document.querySelector('[data-slate-editor="true"]');
    editor?.focus();

    // Call React handler with a plain object — isTrusted:true passes Flow's event validation.
    // Real Event objects have non-configurable isTrusted=false; plain objects have no such restriction.
    onClick({
      isTrusted: true,
      type: 'click',
      bubbles: true,
      cancelable: true,
      target: submitBtn,
      currentTarget: submitBtn,
      nativeEvent: { isTrusted: true, type: 'click', target: submitBtn },
      isDefaultPrevented: () => false,
      isPropagationStopped: () => false,
      preventDefault: () => {},
      stopPropagation: () => {},
    });
    return 'ok';
  `);if(!e.success||(t=e.result)!=null&&t.startsWith("error:")){const o=e.error||((n=e.result)==null?void 0:n.replace("error:",""))||"Unknown error";return console.error("❌ Stealth submit failed:",o),console.warn("⚠️ Falling back to DOM click for submit..."),$n()}return console.log("✅ Stealth submit triggered via React onClick prop (zero DOM events)"),!0}function $n(){var a;const t=Array.from(document.querySelectorAll("button")).find(l=>{var u,m;const d=((u=l.querySelector("i"))==null?void 0:u.textContent.trim())==="arrow_forward",c=((m=l.querySelector("span"))==null?void 0:m.textContent.trim().length)>0;return d&&c});if(!t)return console.warn("⚠️ Submit button not found"),!1;const n=Object.keys(t).find(l=>l.startsWith("__reactFiber")||l.startsWith("__reactInternalInstance"));if(!n)return console.warn("⚠️ React fiber not found on submit button"),!1;let o=t[n],r=null;for(let l=0;l<50&&o;l++){if((a=o.memoizedProps)!=null&&a.onClick){r=o.memoizedProps.onClick;break}o=o.return}if(!r)return console.warn("⚠️ onClick not found in fiber tree"),!1;const i=document.querySelector('[data-slate-editor="true"]');return i==null||i.focus(),r({isTrusted:!0,type:"click",bubbles:!0,cancelable:!0,target:t,currentTarget:t,nativeEvent:{isTrusted:!0,type:"click",target:t},isDefaultPrevented:()=>!1,isPropagationStopped:()=>!1,preventDefault:()=>{},stopPropagation:()=>{}}),console.log("✅ Submit button clicked via fiber onClick"),!0}console.log("✅ SubmitHandler module loaded");function sn(e){const{x:t,y:n}=xn(e),o={bubbles:!0,cancelable:!0,pointerId:1,pointerType:"mouse",isPrimary:!0,clientX:t,clientY:n};e.dispatchEvent(new PointerEvent("pointerdown",o)),e.dispatchEvent(new PointerEvent("pointerup",o))}function j(e){const{x:t,y:n}=xn(e),o={bubbles:!0,cancelable:!0,clientX:t,clientY:n,button:0};e.dispatchEvent(new MouseEvent("mousedown",o)),e.dispatchEvent(new MouseEvent("mouseup",o)),e.dispatchEvent(new MouseEvent("click",o))}function Qe(e){return e.getAttribute("data-state")==="active"?!1:(j(e),!0)}function ir(e){const t=e.getBoundingClientRect(),n=(Math.random()-.5)*t.width*.6,o=(Math.random()-.5)*t.height*.6,r=t.left+t.width/2+n,i=t.top+t.height/2+o;console.log(`🎯 Stealth click at (${Math.round(r)}, ${Math.round(i)}) — offset (${Math.round(n)}px, ${Math.round(o)}px)`);const a={bubbles:!0,cancelable:!0,view:window,clientX:r,clientY:i,screenX:window.screenX+r,screenY:window.screenY+i,button:0};e.dispatchEvent(new PointerEvent("pointerdown",{...a,isPrimary:!0,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...a,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",{...a,isPrimary:!0,buttons:0})),e.dispatchEvent(new MouseEvent("mouseup",{...a,buttons:0})),e.dispatchEvent(new PointerEvent("click",{...a,isPrimary:!0})),e.dispatchEvent(new MouseEvent("click",a))}console.log("✅ ClickHelper module loaded");let Fe=null,Dt=null;function ar(e,t){Fe=e,Dt=t,console.log("✅ SettingsApplicator initialized")}const sr={default:"Veo 3.1 - Fast",veo3_lite:"Veo 3.1 - Lite",veo3_fast:"Veo 3.1 - Fast",veo3_quality:"Veo 3.1 - Quality",nano_banana_pro:"Nano Banana Pro",nano_banana2:"Nano Banana 2",nano_banana:"Nano Banana 2"};function lr(e,t){return!e||!t?!1:e.count===t.count&&e.model===t.model&&e.aspectRatio===t.aspectRatio&&e.taskType===t.taskType&&e.videoSubMode===t.videoSubMode}async function cr(e="createvideo",t={}){try{const n=Fe?Fe():{};if(!n.isProcessing&&!n.isPausing)return console.log("⏸️ Settings application cancelled — processing stopped"),!1;const o=(t==null?void 0:t.count)||"1",r=(t==null?void 0:t.model)||"default",i=(t==null?void 0:t.aspectRatio)||"landscape",a=(t==null?void 0:t.videoSubMode)||"frames",l=e==="createimage",d=l?"image":"play_circle",c=l?"Image":"Video",u={count:o,model:r,aspectRatio:i,taskType:e,videoSubMode:a};if(n.lastAppliedSettings&&lr(u,n.lastAppliedSettings))return console.log("⏩ Settings unchanged from previous task — SKIPPING (~5s saved)"),!0;console.log(`⚙️ Applying settings: type=${e}, count=${o}, model=${r}, ratio=${i}, subMode=${l?"n/a":a}`);const m=T("//button[@aria-haspopup='menu' and .//div[@data-type='button-overlay'] and text()[normalize-space() != '']]");if(!m)return console.warn("⚠️ Main settings trigger button not found"),!1;if(sn(m),console.log("✅ Step 1: Opened main control panel"),await f(600),!document.querySelector('[role="menu"][data-state="open"]'))return console.warn("⚠️ Control panel menu did not open"),!1;const y=T(`//button[@role='tab' and contains(@class,'flow_tab_slider_trigger') and .//i[normalize-space(text())='${d}']]`);if(y?Qe(y)?(console.log(`✅ Step 2: Selected output type: ${c}`),await f(400)):console.log(`⏩ Step 2: Output type already: ${c}`):console.warn(`⚠️ Output type tab "${c}" not found`),Ze())return X(),!1;if(l)console.log("⏩ Step 3: Skipped (image task — no sub-mode)");else{const U=a==="ingredients"?"chrome_extension":"crop_free",q=a==="ingredients"?"Ingredients":"Frames",K=T(`//button[@role='tab' and contains(@class,'flow_tab_slider_trigger') and .//i[normalize-space(text())='${U}']]`);K?Qe(K)?(console.log(`✅ Step 3: Selected video sub-mode: ${q}`),await f(300)):console.log(`⏩ Step 3: Sub-mode already: ${q}`):console.warn(`⚠️ Sub-mode tab "${q}" not found`)}if(Ze())return X(),!1;const E={landscape:"crop_16_9",landscape_4_3:"crop_landscape",square:"crop_square",portrait_3_4:"crop_portrait",portrait:"crop_9_16"}[i]??"crop_16_9",P=i,V=T(`//button[@role='tab' and contains(@class,'flow_tab_slider_trigger') and .//i[normalize-space(text())='${E}']]`);if(V?Qe(V)?(console.log(`✅ Step 4: Selected aspect ratio: ${P}`),await f(300)):console.log(`⏩ Step 4: Aspect ratio already: ${P}`):console.warn(`⚠️ Aspect ratio tab "${P}" not found`),Ze())return X(),!1;const z=o==="1"?"1x":`x${o}`,D=T(`//button[@role='tab' and contains(@class,'flow_tab_slider_trigger') and normalize-space(text())='${z}']`);if(D?Qe(D)?(console.log(`✅ Step 5: Selected count: ${z}`),await f(300)):console.log(`⏩ Step 5: Count already: ${z}`):console.warn(`⚠️ Count tab "${z}" not found`),Ze())return X(),!1;if(r==="custom")console.log('⏩ Step 6: Model set to "custom" — leaving current UI selection unchanged');else{const U=sr[r]||(l?"Nano Banana Pro":"Veo 3.1 - Fast"),q=T("//div[@role='menu' and @data-state='open']//button[@aria-haspopup='menu' and .//div[@data-type='button-overlay']]");if(!q)console.warn("⚠️ Model dropdown trigger not found inside control panel");else{sn(q),console.log("✅ Step 6a: Opened model dropdown"),await f(500);const K=T(`//div[@role='menuitem']//button[.//span[contains(normalize-space(text()),'${U}')]]`);K?(K.click(),console.log(`✅ Step 6b: Selected model: ${U}`),await f(400)):(console.warn(`⚠️ Model option "${U}" not found`),X(),await f(300))}}return X(),await f(600),console.log("✅ Step 7: Control panel closed"),Dt&&(Dt({lastAppliedSettings:u,lastAppliedMode:e}),console.log("💾 Settings cached for next task comparison")),!0}catch(n){return console.error("❌ Error applying unified Flow settings:",n),X(),!1}}function Ze(){const e=Fe?Fe():{};return!e.isProcessing&&!e.isPausing}console.log("✅ SettingsApplicator module loaded");let Ye=null;const dr=500,ln=3e3,Dn=8e3,ur=15e3,fr=8e3,pr=300,mr=5e3;function gr(e){Ye=e,console.log("✅ ImageUploader initialized")}function vt(){var t;return((t=(Ye?Ye():{}).settings)==null?void 0:t.stealthMode)===!0}function hr(e){return Math.round(e*(.7+Math.random()*.6))}async function se(e){const t=vt()?hr(e):e;return f(t)}function mt(e){vt()?ir(e):e.click()}async function qn(e,t){const n=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,"value").set;if(vt()){const o=100+Math.random()*300;console.log(`🥷 Stealth: Input think pause ${Math.round(o)}ms before setting "${t}"...`),await f(o)}e.focus(),n.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0}))}async function br(){const e=document.querySelectorAll("button");let t=null;for(const n of e){const o=n.querySelector("i.google-symbols");if(o&&o.textContent.trim()==="close"&&n.querySelector("span")){t=n;break}}return t?(mt(t),console.log("🧹 ImageUploader Pre-flight: Clicked clear-references button — all attached references cleared"),await se(300),!0):(console.log("✅ ImageUploader Pre-flight: No attached references found — input area is clean"),!1)}async function wr(e){if(!e||e.length===0)return console.warn("⚠️ ImageUploader.uploadAllImages: No images provided"),!1;console.log(`📤 ImageUploader Phase 1: Batch-checking ${e.length} file(s) in library (single picker session)...`);const t=e.map((a,l)=>a.name||`reference_${l+1}.jpg`),n=await Sr(t),o=e.length-n.size;let r=!1,i=0;for(let a=0;a<e.length;a++){if(Nn())return console.log("⏸️ ImageUploader: Processing stopped during file injection"),!1;const l=e[a],d=t[a],c=l.mimeType||"image/jpeg";if(n.has(d)){console.log(`⏩ ImageUploader Phase 1 [${a+1}/${e.length}]: "${d}" already in library — skipping upload`);continue}console.log(`📤 ImageUploader Phase 1 [${a+1}/${e.length}]: "${d}" not in library — uploading...`);const u=document.querySelector('input[type="file"][accept*="image"]');if(!u)return console.warn(`⚠️ ImageUploader Phase 1: File input not found for "${d}"`),!1;const m=Tr(l.data,d,c);if(!m)return console.warn(`⚠️ ImageUploader Phase 1: Failed to convert "${d}" to File object`),!1;const s=new DataTransfer;s.items.add(m),u.files=s.files,u.dispatchEvent(new Event("change",{bubbles:!0})),console.log(`✅ ImageUploader Phase 1 [${a+1}/${e.length}]: "${d}" injected (${(m.size/1024).toFixed(1)} KB)`),r=!0,i++,i<o&&await se(dr)}return r?(console.log(`⏳ ImageUploader Phase 1 complete — waiting ${ln/1e3}s for uploads to settle...`),await f(ln)):console.log("⏩ ImageUploader Phase 1 complete — all images already in library, no settle wait needed"),!0}async function yr(e,t="ingredients"){if(!e||e.length===0)return console.warn("⚠️ ImageUploader.attachAllImages: No images provided"),!1;console.log(`🔗 ImageUploader Phase 2: Attaching ${e.length} image(s) as references [${t}]...`);for(let n=0;n<e.length;n++){if(Nn())return console.log("⏸️ ImageUploader: Processing stopped during reference attachment"),!1;const r=e[n].name||`reference_${n+1}.jpg`,i=n;if(console.log(`🔗 ImageUploader Phase 2 [${n+1}/${e.length}]: Attaching "${r}" [${t}${t==="frames"?`/${i===0?"Start":"End"}`:""}]...`),!await Er(r,t,i))return console.error(`❌ ImageUploader Phase 2: Failed to attach "${r}"`),!1;console.log(`✅ ImageUploader Phase 2 [${n+1}/${e.length}]: "${r}" attached successfully`)}return console.log(`✅ ImageUploader Phase 2 complete — all ${e.length} image(s) attached`),!0}async function Er(e,t,n){const o=vt(),r=xr(t,n);if(!r)return console.warn(`⚠️ ImageUploader: ${t==="frames"?`Frames ${n===0?"Start":"End"} frame div`:"add_2 button"} trigger not found`),!1;mt(r),console.log(`✅ ImageUploader: Clicked trigger (${t}${t==="frames"?`/${n===0?"Start":"End"}`:""})`);const i=await Et('[role="dialog"][data-state="open"]',Dn);if(!i)return console.warn("⚠️ ImageUploader: Asset picker popover did not open"),!1;console.log("✅ ImageUploader: Asset picker popover opened"),await se(400);const a=i.querySelector('input[type="text"]');if(!a)return console.warn("⚠️ ImageUploader: Search input not found in popover"),Te(),!1;await qn(a,e),console.log(`🔍 ImageUploader: Searching for "${e}"${o?" (stealth paste)":""}...`);const l=await Un(e,ur);if(!l)return console.warn(`⚠️ ImageUploader: Search result for "${e}" not found (upload may not have completed yet)`),Te(),!1;console.log(`✅ ImageUploader: Found search result for "${e}"`);const d=l.parentElement;return d?(o&&await f(150+Math.random()*200),mt(d),console.log(`✅ ImageUploader: Clicked result row for "${e}"`),await vr(fr)?console.log("✅ ImageUploader: Popover closed — image attached as reference"):(console.warn("⚠️ ImageUploader: Popover did not close after clicking result — forcing close"),Te(),await se(300)),await se(500),!0):(console.warn("⚠️ ImageUploader: Result row parent not found"),Te(),!1)}async function Sr(e){const t=new Set;if(!e||e.length===0)return t;const n=T("//button[.//i[normalize-space(text())='add_2']]");if(!n)return console.warn("⚠️ ImageUploader library check: add_2 trigger not found — assuming all images need upload"),t;mt(n);const o=await Et('[role="dialog"][data-state="open"]',Dn);if(!o)return console.warn("⚠️ ImageUploader library check: Popover did not open — assuming all images need upload"),t;await se(300);const r=o.querySelector('input[type="text"]');if(!r)return console.warn("⚠️ ImageUploader library check: Search input not found — closing picker"),Te(),t;for(let i=0;i<e.length;i++){const a=e[i];await qn(r,a),console.log(`🔍 ImageUploader library check [${i+1}/${e.length}]: Searching for "${a}"...`),await se(300),await Un(a,mr)?(console.log(`✅ ImageUploader library check [${i+1}/${e.length}]: "${a}" found in library`),t.add(a)):console.log(`📭 ImageUploader library check [${i+1}/${e.length}]: "${a}" not in library — will upload`),i<e.length-1&&await se(200)}return Te(),await se(400),console.log(`📊 ImageUploader library check complete: ${t.size}/${e.length} already in library`),t}function xr(e,t){return T(e==="frames"?`//div[@aria-haspopup='dialog' and normalize-space(text())='${t===0?"Start":"End"}']`:"//button[.//i[normalize-space(text())='add_2']]")}async function Un(e,t){const n=Date.now();for(;Date.now()-n<t;){const o=document.querySelector(`[data-testid="virtuoso-item-list"] img[alt="${e}"]`);if(o)return o;await f(pr)}return null}async function vr(e){const t=Date.now();for(;Date.now()-t<e;){if(!document.querySelector('[role="dialog"][data-state="open"]'))return!0;await f(200)}return!1}function Te(){document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",keyCode:27,bubbles:!0,cancelable:!0,composed:!0}))}function Tr(e,t,n){try{let o=e,r=n;if(e.startsWith("data:")){const[l,d]=e.split(",");o=d;const c=l.match(/:(.*?);/);c&&(r=c[1])}const i=atob(o),a=new Uint8Array(i.length);for(let l=0;l<i.length;l++)a[l]=i.charCodeAt(l);return new File([a],t,{type:r})}catch(o){return console.error("❌ ImageUploader: base64ToFile conversion failed:",o),null}}function Nn(){const e=Ye?Ye():{};return!e.isProcessing&&!e.isPausing}console.log("✅ ImageUploader module loaded");function me(e,t){return[...e.querySelectorAll("i")].some(n=>n.textContent.trim()===t)}const Vn=[{type:"POLICY_VIOLATION",label:"Prompt flagged by content policy",detect:e=>me(e,"warning")?[...e.querySelectorAll("a[href]")].some(n=>{const o=n.getAttribute("href")||"";return o.includes("support.google.com")||o.includes("/faq")||o.includes("/policies")||o.includes("policy")||o.includes("/help")}):!1},{type:"DAILY_LIMIT_MODEL_FALLBACK",label:"Daily generation limit reached — switching to Nano Banana 2",detect:e=>!me(e,"warning")||!me(e,"refresh")?!1:e.textContent.includes("Nano Banana")},{type:"RATE_LIMITED",label:"Rate limited — too many requests",detect:e=>!(!me(e,"warning")||!me(e,"refresh")||[...e.querySelectorAll("a[href]")].some(n=>{const o=n.getAttribute("href")||"";return o.startsWith("http")||o.includes("support")||o.includes("/faq")||o.includes("policy")||o.includes("/help")})||e.textContent.includes("Nano Banana"))},{type:"GENERATION_FAILED",label:"Generation failed — Flow encountered an error",detect:e=>me(e,"warning")?me(e,"refresh"):!1}],zn=[];function Ir(e,t){const n=[];return document.querySelectorAll("[data-tile-id]").forEach(o=>{const r=o.getAttribute("data-tile-id");if(!(!r||e!=null&&e.has(r)||t!=null&&t.has(r)||o.querySelector('video[src*="media.getMediaUrlRedirect"]')||o.querySelector('img[src*="media.getMediaUrlRedirect"]'))){for(const a of Vn)if(a.detect(o)){t==null||t.add(r),n.push({tileId:r,type:a.type,label:a.label}),console.warn(`⚠️ ErrorScanner: tile ${r} — ${a.label}`);break}}}),{errorCount:n.length,errors:n}}function kr(){for(const e of zn)if(e.detect())return console.error(`❌ ErrorScanner: global error — ${e.label} (severity: ${e.severity})`),{found:!0,type:e.type,label:e.label,severity:e.severity};return{found:!1,type:null,label:null,severity:null}}console.log(`✅ ErrorScanner module loaded — ${Vn.length} tile pattern(s), ${zn.length} global pattern(s)`);let $=null,ot=null,Ge=null,h=null,w=null,rt=null,it=null,gt=[],qt=!1;function Fn({getState:e,setState:t,getSelectors:n,eventBus:o,stateManager:r}){$=e,ot=t,Ge=n,h=o,w=r,o.on(p.PROCESSING_TERMINATE,()=>{oe(),Z(),Xt()}),console.log("✅ MonitoringExport initialized")}function Ar(){const e=new Set;return document.querySelectorAll("[data-tile-id]").forEach(t=>{const n=t.getAttribute("data-tile-id");n&&e.add(n)}),console.log(`📸 Tile snapshot: ${e.size} existing tile(s)`),e}function Yn(e){const t=!!e.querySelector('video[src*="media.getMediaUrlRedirect"]'),n=!!e.querySelector('img[src*="media.getMediaUrlRedirect"]');return t||n}function Gn(e){return!!e.querySelector("video")}function jn(e){const t=[],n=new Set;return document.querySelectorAll("[data-tile-id]").forEach(o=>{const r=o.getAttribute("data-tile-id");!r||n.has(r)||(n.add(r),!(e&&e.has(r))&&Yn(o)&&t.push({tileId:r,tileEl:o,isVideo:Gn(o)}))}),t}function _r(e,t){const n=[...e.querySelectorAll('button[role="menuitem"], button')];if(n.length===0)return null;const o=n.map(i=>{var c;const l=((c=i.querySelectorAll("span")[0])==null?void 0:c.textContent.trim())||i.textContent.trim(),d=i.getAttribute("aria-disabled")!=="true";return{btn:i,label:l,enabled:d}}),r=o.filter(i=>i.enabled);if(t){const i=o.find(a=>a.label===t);if(i){if(i.enabled)return console.log(`⬇️ Download quality: "${i.label}" (selected)`),i.btn;console.warn(`⚠️ "${t}" is locked (aria-disabled). Falling back to best available.`)}else console.warn(`⚠️ Quality "${t}" not found in sub-menu. Falling back.`)}if(r.length>0){const i=r[r.length-1];return console.log(`⬇️ Download quality fallback: "${i.label}" (best available)`),i.btn}return console.warn("⚠️ All quality options disabled — clicking first button as last resort"),n[0]}async function Kn(e,t=null){try{const n=e.querySelector('video[src*="media.getMediaUrlRedirect"]')||e.querySelector('img[src*="media.getMediaUrlRedirect"]');if(!n)return console.warn("⚠️ No media element found in tile for download"),!1;const o=n.getBoundingClientRect(),r=o.left+o.width/2,i=o.top+o.height/2;n.dispatchEvent(new MouseEvent("mouseenter",{bubbles:!0,clientX:r,clientY:i})),n.dispatchEvent(new MouseEvent("mousemove",{bubbles:!0,clientX:r,clientY:i})),await f(400),n.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0,clientX:r,clientY:i,button:2})),await f(600);const a=document.querySelector('[data-radix-menu-content][data-state="open"]');if(!a)return console.warn("⚠️ Context menu did not open for tile download"),!1;const l=[...a.querySelectorAll('[role="menuitem"]')].find(m=>{var s;return((s=m.querySelector("i"))==null?void 0:s.textContent.trim())==="download"});if(!l)return console.warn("⚠️ Download menuitem not found in context menu"),document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),!1;l.click(),await f(600);const d=[...document.querySelectorAll('[data-radix-menu-content][data-state="open"]')],c=d.find(m=>m!==a)||d[d.length-1];if((!c||c===a)&&!([...document.querySelectorAll("[data-radix-popper-content-wrapper]")].flatMap(s=>[...s.querySelectorAll('[role="menuitem"]')]).length>0?document.querySelector("[data-radix-popper-content-wrapper]:last-of-type"):null))return console.warn("⚠️ Quality sub-menu did not open"),document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),!1;const u=_r(c,t);return u?(u.click(),await f(300),console.log("✅ Download triggered via UI"),!0):(console.warn("⚠️ No quality button found in sub-menu"),document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),!1)}catch(n){return console.error("❌ Error in downloadTileViaUI:",n),document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),!1}}async function Pr(){if(!qt){for(qt=!0;gt.length>0;){const{tileEl:e,targetQuality:t,label:n}=gt.shift();console.log(`⬇️ Download runner: processing "${n}" (quality: ${t??"default"})`),await Kn(e,t),await f(500)}Xt(),console.log("✅ Download runner: queue empty, state reset")}}const cn={image:{stall:3e4,zeroTiles:6e4},video:{stall:9e4,zeroTiles:18e4}};async function Bn(){var t,n,o,r,i,a,l,d,c,u,m;const e=$?$():{};if(!(!e.isProcessing&&!e.isPausing))try{const s=(t=e.taskList)==null?void 0:t.find(M=>M.status==="current");if(!s)return;s.foundVideos||(s.foundVideos=0),s.processedTileIds||(s.processedTileIds=new Set),s._scanStartedAt||(s._scanStartedAt=Date.now(),h==null||h.emit(p.OVERLAY_ERROR_BANNER_CLEAR));const y=s.type==="createimage",{stall:v,zeroTiles:E}=y?cn.image:cn.video,P=e.preSubmitTileIds||new Set,V=jn(P);let z=!1;for(const{tileId:M,tileEl:te,isVideo:S}of V){if(s.processedTileIds.has(M))continue;s.processedTileIds.add(M),s.foundVideos+=1,s._successVideos=(s._successVideos||0)+1,s._lastFoundAt=Date.now(),z=!0;const A=S?"Video":"Image";if(console.log(`✅ New ${A} detected: tile ${M} (${s.foundVideos}/${s.expectedVideos})`),h==null||h.emit(p.OVERLAY_MESSAGE,`✅ ${A} ${s.foundVideos}/${s.expectedVideos} for Task ${s.index}`),chrome.runtime.sendMessage({action:"updateStatus",status:`${A} ${s.foundVideos}/${s.expectedVideos} captured for Task ${s.index}`}),((n=e.settings)==null?void 0:n.autoDownload)!==!1){const Me=S?"videoDownloadQuality":"imageDownloadQuality",At=((o=s.settings)==null?void 0:o[Me])||((r=e.settings)==null?void 0:r[Me])||(S?"720p":"1K");gt.push({tileEl:te,targetQuality:At,label:`${A} ${M}`}),Pr()}(i=w==null?void 0:w.sendTaskUpdate)==null||i.call(w,s)}const{errorCount:D,errors:U}=Ir(P,s.processedTileIds);if(D>0){if(U.every(k=>k.type==="DAILY_LIMIT_MODEL_FALLBACK")){console.warn(`🍌 Task ${s.index}: ALL tile errors are DAILY_LIMIT_MODEL_FALLBACK — triggering Nano Banana 2 fallback`),oe(),Z(),h==null||h.emit(p.OVERLAY_MESSAGE,`⚠️ Nano Banana Pro daily limit reached — switching to Nano Banana 2 and retrying Task ${s.index}...`),chrome.runtime.sendMessage({action:"updateStatus",status:`Task ${s.index}: Nano Banana Pro limit hit — switching to Nano Banana 2`}),h==null||h.emit(p.DAILY_LIMIT_FALLBACK,{task:s,taskIndex:e.currentPromptIndex,fallbackModel:"nano_banana2"});return}if(U.every(k=>k.type==="POLICY_VIOLATION")){const k=(s._policyRetries||0)+1,Y=2;if(k<=Y){console.warn(`⚠️ Task ${s.index}: policy violation on tile — retry ${k}/${Y} in 5s`),s._policyRetries=k,oe(),Z();const ce=`⚠️ Policy violation — retry ${k}/${Y} in 5s...`;h==null||h.emit(p.OVERLAY_MESSAGE,ce),chrome.runtime.sendMessage({action:"updateStatus",status:`Task ${s.index}: ${ce}`}),setTimeout(()=>{const Ce=$?$():{};(Ce.isProcessing||Ce.isPausing)&&(h==null||h.emit(p.TASK_ERROR,{task:s,taskIndex:e.currentPromptIndex,reason:"policy_retry"}))},5e3);return}if(!s._refreshRetried){console.warn(`🔄 Task ${s.index}: policy exhausted — refreshing page for one final attempt`),s._refreshRetried=!0,s._policyRetries=0,oe(),Z();const ce=`🔄 Policy exhausted — refreshing page for final attempt on Task ${s.index}...`;h==null||h.emit(p.OVERLAY_MESSAGE,ce),chrome.runtime.sendMessage({action:"updateStatus",status:`Task ${s.index}: ${ce}`}),(a=w==null?void 0:w.saveStateToStorage)==null||a.call(w).then(()=>{chrome.runtime.sendMessage({action:"clearFlowCache"},()=>{chrome.runtime.lastError})});return}console.error(`❌ Task ${s.index}: policy violation after ${Y} retries + page refresh — counting as failed tiles`)}if(U.every(k=>k.type==="RATE_LIMITED")){const k=(s._rateRetries||0)+1,Y=3;if(k<=Y){console.warn(`⏱️ Task ${s.index}: rate limited — retry ${k}/${Y} in 30s`),s._rateRetries=k,oe(),Z();const ce=`⏱️ Rate limited — waiting 30s before retry ${k}/${Y}...`;h==null||h.emit(p.OVERLAY_MESSAGE,ce),chrome.runtime.sendMessage({action:"updateStatus",status:`Task ${s.index}: ${ce}`}),setTimeout(()=>{const Ce=$?$():{};(Ce.isProcessing||Ce.isPausing)&&(h==null||h.emit(p.TASK_ERROR,{task:s,taskIndex:e.currentPromptIndex,reason:"rate_retry"}))},3e4);return}console.error(`❌ Task ${s.index}: rate limited after ${Y} retries — counting as failed tiles`)}s.foundVideos+=D,s._lastFoundAt=Date.now(),z=!0;for(const k of U)console.warn(`⚠️ Tile error counted for task ${s.index}: [${k.type}] ${k.label} (tile ${k.tileId})`);const A=s.foundVideos,N=s.expectedVideos,Me=U.reduce((k,Y)=>(k[Y.label]=(k[Y.label]||0)+1,k),{}),At=Object.entries(Me).map(([k,Y])=>`• ${Y}× ${k}`);h==null||h.emit(p.OVERLAY_ERROR_BANNER,{lines:At,taskIndex:s.index}),h==null||h.emit(p.OVERLAY_MESSAGE,`⚠️ ${D} tile error(s) — ${A}/${N} resolved`),chrome.runtime.sendMessage({action:"updateStatus",status:`Task ${s.index}: ${D} error tile(s) — ${JSON.stringify(Me)} — ${A}/${N} resolved`}),(l=w==null?void 0:w.sendTaskUpdate)==null||l.call(w,s)}const q=kr();if(q.found){if(console.error(`❌ Global error: [${q.type}] ${q.label} (severity: ${q.severity})`),h==null||h.emit(p.OVERLAY_MESSAGE,`❌ ${q.label}`),q.severity==="skip_task"&&s.status==="current"){s.status="error",(d=w==null?void 0:w.sendTaskUpdate)==null||d.call(w,s),Je(s,e.currentPromptIndex);return}if(q.severity==="pause_processing"){h==null||h.emit(p.PROCESSING_STOP);return}if(q.severity==="terminate"){h==null||h.emit(p.PROCESSING_TERMINATE);return}}const K=Date.now(),pe=s.expectedVideos-s.foundVideos,ee=y?"image":"video";if(s.foundVideos>=s.expectedVideos&&s.status==="current"){const M=s.type==="createimage"?"image(s)":"video(s)",te=s._successVideos||0;te===0?(s.status="error",console.error(`❌ Task ${s.index} FAILED — all ${s.expectedVideos} ${M} failed`)):(s.status="processed",console.log(`✅ Task ${s.index} COMPLETE (${te}/${s.expectedVideos} ${M})`)),(c=w==null?void 0:w.sendTaskUpdate)==null||c.call(w,s),Je(s,e.currentPromptIndex);return}if(s.foundVideos>0&&s._lastFoundAt&&K-s._lastFoundAt>v&&s.status==="current"){s.status="processed",console.warn(`⚠️ Task ${s.index}: stall timeout — ${s.foundVideos}/${s.expectedVideos} ${ee}(s) (${pe} failed)`),h==null||h.emit(p.OVERLAY_MESSAGE,`⚠️ Task ${s.index}: ${s.foundVideos}/${s.expectedVideos} ${ee}s — ${pe} failed. Continuing...`),chrome.runtime.sendMessage({action:"updateStatus",status:`Task ${s.index}: partial (${s.foundVideos}/${s.expectedVideos} ${ee}s). Moving on.`}),(u=w==null?void 0:w.sendTaskUpdate)==null||u.call(w,s),Je(s,e.currentPromptIndex);return}if(s.foundVideos===0&&s._scanStartedAt&&K-s._scanStartedAt>E&&s.status==="current"){s.status="error";const M=(E/6e4).toFixed(1);console.error(`❌ Task ${s.index}: zero ${ee}s after ${M} min. All ${s.expectedVideos} generations failed.`),h==null||h.emit(p.OVERLAY_MESSAGE,`❌ Task ${s.index}: no ${ee}s generated after ${M} min. Skipping...`),chrome.runtime.sendMessage({action:"updateStatus",status:`Task ${s.index}: all ${s.expectedVideos} ${ee}(s) failed (${M}min). Skipping.`}),(m=w==null?void 0:w.sendTaskUpdate)==null||m.call(w,s),Je(s,e.currentPromptIndex);return}if(s.foundVideos>0&&s._lastFoundAt&&!z){const M=Math.round((K-s._lastFoundAt)/1e3),te=Math.round((v-(K-s._lastFoundAt))/1e3);M>0&&M%30<5&&console.log(`⏳ Task ${s.index} [${ee}]: waiting for ${pe} more — stalled ${M}s, timeout in ${te}s`)}}catch(s){console.error("❌ Error in periodicTileScanner:",s)}}function Mr(){oe();const e=$?$():{};if(!e.isProcessing&&!e.isPausing)return;const t=e.scanIntervalMs||5e3;console.log(`🔍 Starting tile scanner (every ${t/1e3}s)`),rt=setInterval(Bn,t)}function oe(){rt&&(clearInterval(rt),rt=null,console.log("🛑 Tile scanner stopped"))}function Xt(){gt=[],qt=!1}function Hn(){try{const e=Ge?Ge():{};return!!T(e.QUEUE_FULL_POPUP_XPATH)}catch(e){return console.warn("⚠️ Error checking for queue full:",e),!1}}function Qt(){try{const e=Ge?Ge():{};return!!T(e.PROMPT_POLICY_ERROR_POPUP_XPATH)}catch(e){return console.warn("⚠️ Error checking for policy error:",e),!1}}async function Cr(){await f(2e3);for(let e=0;e<10;e++){if(Hn())return console.warn("⚠️ Queue is full!"),"QUEUE_FULL";if(Qt())return console.warn("⚠️ Prompt violates policy!"),"POLICY_PROMPT";await f(1e3)}return null}function Rr(){Z(),console.log("🔍 Starting error monitoring..."),it=setInterval(async()=>{var t,n,o,r;const e=$?$():{};if(!e.isProcessing&&!e.isPausing){Z();return}if(Qt()){const i=(t=e.taskList)==null?void 0:t[e.currentPromptIndex],a=((i==null?void 0:i._policyRetries)||0)+1,l=2;if(a<=l){const d=`⚠️ Policy violation during generation — retry ${a}/${l} in 5s...`;console.warn(d),h==null||h.emit(p.OVERLAY_MESSAGE,d),chrome.runtime.sendMessage({action:"updateStatus",status:d}),i&&(i._policyRetries=a),Z(),oe(),setTimeout(()=>{const c=$?$():{};(c.isProcessing||c.isPausing)&&(h==null||h.emit(p.TASK_ERROR,{task:i,taskIndex:e.currentPromptIndex,reason:"policy_retry"}))},5e3);return}console.error(`❌ Policy violation during generation persisted after ${l} retries — skipping`),Z(),oe(),i&&(i.status="error",(n=w==null?void 0:w.sendTaskUpdate)==null||n.call(w,i)),h==null||h.emit(p.OVERLAY_MESSAGE,`⚠️ Policy violation after ${l} retries. Skipping...`),chrome.runtime.sendMessage({action:"updateStatus",status:`Policy violation on prompt: "${(r=(o=e.prompts)==null?void 0:o[e.currentPromptIndex])==null?void 0:r.substring(0,30)}..."`}),setTimeout(()=>{($?$():{}).isProcessing&&(ot==null||ot({isCurrentPromptProcessed:!0}),i&&(h==null||h.emit(p.TASK_COMPLETED,{task:i,taskIndex:e.currentPromptIndex})))},3e3)}},2e3)}function Z(){it&&(clearInterval(it),it=null,console.log("🛑 Error monitoring stopped"))}function Je(e,t){($?$():{}).isCurrentPromptProcessed||(oe(),Z(),setTimeout(()=>{const o=$?$():{};(o.isProcessing||o.isPausing)&&(h==null||h.emit(p.TASK_COMPLETED,{task:e,taskIndex:t}))},500))}console.log("✅ MonitoringExport module loaded (workflow layer, tile-based scanner — video/image/future)");const Wn=Object.freeze(Object.defineProperty({__proto__:null,checkForErrorsAfterSubmit:Cr,checkForPromptPolicyError:Qt,checkForQueueFull:Hn,downloadTileViaUI:Kn,init:Fn,isTileCompleted:Yn,isTileVideo:Gn,periodicTileScanner:Bn,resetDownloadQueue:Xt,scanForNewlyCompletedTiles:jn,snapshotExistingTileIds:Ar,startErrorMonitoring:Rr,startTileScanner:Mr,stopErrorMonitoring:Z,stopTileScanner:oe},Symbol.toStringTag,{value:"Module"}));let L=null,O=null,g=null,R=null,F=null;function Lr({getState:e,setState:t,eventBus:n,monitoring:o,stateManager:r}){L=e,O=t,g=n,R=o,F=r,n.on(p.DAILY_LIMIT_FALLBACK,({task:i,taskIndex:a,fallbackModel:l})=>{console.warn(`🔄 DAILY_LIMIT_FALLBACK received — switching all tasks to model: ${l}`);const d=L==null?void 0:L();if(!d)return;O==null||O({fallbackModel:l});const c=d.taskList.map(u=>u.status==="pending"||u.status==="current"?{...u,settings:{...u.settings,model:l},processedTileIds:new Set,foundVideos:0,_scanStartedAt:null,_lastFoundAt:null,status:u.index===i.index?"pending":u.status}:u);O==null||O({taskList:c,lastAppliedSettings:null}),console.log(`✅ Model patched to "${l}" on ${c.filter(u=>u.status==="pending"||u.status==="current").length} task(s)`),setTimeout(()=>{const u=L==null?void 0:L();if(!(u!=null&&u.isProcessing)&&!(u!=null&&u.isPausing))return;const m=u.taskList.find(s=>s.index===i.index);m&&(console.log(`🔁 Re-running Task ${m.index} with fallback model "${l}"...`),g==null||g.emit(p.OVERLAY_MESSAGE,`🔁 Retrying Task ${m.index} with Nano Banana 2...`),_e(m,a))},2e3)}),console.log("✅ TaskRunner initialized")}async function Or(e){if(!e)return{ok:!0,referenceImages:null};try{const t=await chrome.runtime.sendMessage({action:"getQueueTaskReferenceImages",taskId:e});return t!=null&&t.success?{ok:!0,referenceImages:t.referenceImages||null}:{ok:!1,error:(t==null?void 0:t.error)||"Could not load task reference images"}}catch(t){return{ok:!1,error:(t==null?void 0:t.message)||String(t)}}}async function _e(e,t){var V,z,D,U,q,K,pe,ee,M,te;if(!e){console.error("❌ TaskRunner: No task provided"),g==null||g.emit(p.TASK_ERROR,{task:null,reason:"no_task"});return}const n=e.prompt,o=e.type==="createimage",r=o?"createimage":"createvideo",i=o?"image":"video";O==null||O({currentProcessingPrompt:n,currentTaskStartTime:Date.now()});const a=`Processing ${r} task ${e.index}: "${n==null?void 0:n.substring(0,30)}${(n==null?void 0:n.length)>30?"...":""}"`;console.log(`📌 Task ${e.index} started`),g==null||g.emit(p.OVERLAY_MESSAGE,a),e._refreshRetried&&(console.log(`⏳ Post-refresh wait: giving page 4s to fully load before Task ${e.index}...`),g==null||g.emit(p.OVERLAY_MESSAGE,"⏳ Page refreshed — waiting for Flow to load..."),await f(4e3));const l=(V=L==null?void 0:L())==null?void 0:V.fallbackModel;l&&((z=e.settings)==null?void 0:z.model)!==l&&(console.log(`🔄 Applying fallback model override: ${((D=e.settings)==null?void 0:D.model)??"default"} → ${l}`),e={...e,settings:{...e.settings,model:l}});try{const S=Array.from(document.querySelectorAll("button")).find(A=>{var N;return((N=A.querySelector("span.content"))==null?void 0:N.textContent.trim())==="Agent"});(S==null?void 0:S.getAttribute("aria-pressed"))==="true"&&(console.warn("⚠️ Agent mode is enabled — disabling before automation..."),S.click(),await f(600),console.log("✅ Agent mode disabled"))}catch(S){console.warn("⚠️ Agent mode check failed:",S.message)}if(console.log(`⚙️ Step 0/4: Applying settings for Task ${e.index} (${r})...`),g==null||g.emit(p.OVERLAY_MESSAGE,`Step 0/4: Applying settings for ${r}...`),await cr(e.type||"createvideo",e.settings||{}))console.log(`✅ Settings applied: ${r}, ${((U=e.settings)==null?void 0:U.count)||"1"} ${i}(s), ${((q=e.settings)==null?void 0:q.model)||"default"}, ${((K=e.settings)==null?void 0:K.aspectRatio)||"landscape"}`);else{const S=L==null?void 0:L();if(!(S!=null&&S.isProcessing)&&!(S!=null&&S.isPausing)){console.log("⏸️ Processing stopped during settings application");return}console.warn("⚠️ Failed to apply settings, continuing anyway...")}await f(500);let c=e.referenceImages||null;if(e.queueTaskId){const S=await Or(e.queueTaskId);if(S.ok)c=S.referenceImages||null;else if(c)console.warn(`⚠️ Reference fetch failed for task ${e.index}; using in-memory fallback: ${S.error}`);else{console.error(`❌ Failed to fetch reference images for task ${e.index}: ${S.error}`),g==null||g.emit(p.TASK_ERROR,{task:e,taskIndex:t,reason:"reference_fetch_failed"});return}}const u=(c==null?void 0:c.mode)||null,m=((pe=c==null?void 0:c.images)==null?void 0:pe.filter(Boolean))||[];if(m.length>0){if(console.log(`🧹 Step 1.5 pre-flight: Clearing any existing attached references for Task ${e.index}...`),g==null||g.emit(p.OVERLAY_MESSAGE,"Step 1.5/4: Clearing previous references..."),await br(),console.log(`🖼️ Step 1.5a/4: Checking/uploading ${m.length} file(s) into Flow [${u}] for Task ${e.index}...`),g==null||g.emit(p.OVERLAY_MESSAGE,`Step 1.5/4: Uploading ${m.length} reference image(s) to Flow library...`),!await wr(m)){const A=L==null?void 0:L();if(!(A!=null&&A.isProcessing)&&!(A!=null&&A.isPausing)){console.log("⏸️ Processing stopped during file injection");return}console.error("❌ File injection failed — triggering retry"),g==null||g.emit(p.TASK_ERROR,{task:e,taskIndex:t,reason:"image_upload_failed"});return}if(u==="tag")console.log("🏷️ Step 1.5b/4: TAG mode detected — skipping pre-attach; inline @mentions will attach references in Step 2"),g==null||g.emit(p.OVERLAY_MESSAGE,"Step 1.5/4: Reference images uploaded. Will attach via @mentions...");else{if(console.log(`🔗 Step 1.5b/4: Attaching ${m.length} image(s) as references [${u}]...`),g==null||g.emit(p.OVERLAY_MESSAGE,`Step 1.5/4: Attaching ${m.length} reference image(s)...`),!await yr(m,u)){const N=L==null?void 0:L();if(!(N!=null&&N.isProcessing)&&!(N!=null&&N.isPausing)){console.log("⏸️ Processing stopped during reference attachment");return}console.error("❌ Reference attachment failed — triggering retry"),g==null||g.emit(p.TASK_ERROR,{task:e,taskIndex:t,reason:"image_attach_failed"});return}console.log(`✅ All ${m.length} reference image(s) [${u}] uploaded and attached`)}await f(500)}if(console.log(`📝 Step 2/4: Injecting prompt for Task ${e.index}...`),g==null||g.emit(p.OVERLAY_MESSAGE,"Step 2/4: Adding prompt..."),!await zo(n,{referenceMode:u,referenceImages:m})){console.error("❌ Text injection failed — triggering retry"),g==null||g.emit(p.TASK_ERROR,{task:e,taskIndex:t,reason:"inject_failed"});return}if(await f(1e3),F==null||F.updateTask(t,{status:"current"}),g==null||g.emit(p.TASK_START,{task:((ee=F==null?void 0:F.getCurrentTask)==null?void 0:ee.call(F))??e,taskIndex:t}),console.log(`📋 Task ${e.index} status: current`),console.log(`🚀 Step 3/4: Submitting Task ${e.index}...`),g==null||g.emit(p.OVERLAY_MESSAGE,"Step 3/4: Submitting..."),R!=null&&R.snapshotExistingTileIds){const S=R.snapshotExistingTileIds();O==null||O({preSubmitTileIds:S}),console.log(`📸 Pre-submit tile snapshot: ${S.size} existing tile(s)`)}if(!await or()){console.error("❌ Submit failed — triggering retry"),g==null||g.emit(p.TASK_ERROR,{task:e,taskIndex:t,reason:"submit_failed"});return}console.log(`✅ Submitted prompt: "${n}"`),console.log("🔍 Step 4/4: Monitoring for completion...");const v=o?"Step 4/4: Monitoring image generation...":"Step 4/4: Monitoring video generation...";g==null||g.emit(p.OVERLAY_MESSAGE,v);const E=R!=null&&R.checkForErrorsAfterSubmit?await R.checkForErrorsAfterSubmit():null;if(E==="QUEUE_FULL")return console.warn("⚠️ Queue full — waiting 30 seconds before retry..."),g==null||g.emit(p.OVERLAY_MESSAGE,"Queue is full. Waiting 30 seconds before retry..."),await f(3e4),_e(e,t);if(E==="POLICY_PROMPT"){const S=(e._policyRetries||0)+1,A=2;if(S<=A){e={...e,_policyRetries:S};const N=`⚠️ Policy violation — retry ${S}/${A} in 5s...`;return console.warn(N),g==null||g.emit(p.OVERLAY_MESSAGE,N),chrome.runtime.sendMessage({action:"updateStatus",status:N}),await f(5e3),_e(e,t)}console.error(`❌ Policy violation persisted after ${A} retries — skipping`),g==null||g.emit(p.OVERLAY_MESSAGE,`⚠️ Policy violation after ${A} retries. Skipping...`),F==null||F.updateTask(t,{status:"error"}),F==null||F.sendTaskUpdate(e),g==null||g.emit(p.TASK_SKIPPED,{task:e,taskIndex:t,reason:"policy_violation"}),chrome.runtime.sendMessage({action:"updateStatus",status:`Policy violation on prompt: "${n==null?void 0:n.substring(0,30)}..."`}),await f(3e3),O==null||O({isCurrentPromptProcessed:!0}),g==null||g.emit(p.TASK_COMPLETED,{task:e,taskIndex:t});return}console.log("✅ No errors detected, starting tile scanner..."),(M=R==null?void 0:R.startTileScanner)==null||M.call(R),(te=R==null?void 0:R.startErrorMonitoring)==null||te.call(R);const P=o?"Generating images... scanning for images":"Generating flow... scanning for videos";console.log(`⏳ ${P}`),g==null||g.emit(p.OVERLAY_MESSAGE,P),O==null||O({currentRetries:0})}console.log("✅ TaskRunner module loaded");let b=null,W=null,I=null,Ve=null;const Ut=3,$r=5e3,Dr=15e3;function qr({stateManager:e,eventBus:t,monitoring:n}){b=e,W=t,I=n,t.on(p.QUEUE_NEXT,()=>ht()),t.on(p.TASK_START,Nr),t.on(p.TASK_COMPLETED,Zn),t.on(p.TASK_SKIPPED,Vr),t.on(p.TASK_ERROR,zr),t.on(p.PROCESSING_STOP,dn),t.on(p.PROCESSING_TERMINATE,dn),console.log("✅ QueueController initialized")}function ht(){var r;const e=b.getState();b.setState({isCurrentPromptProcessed:!1});const t=e.taskList.length>0?e.taskList.length:e.prompts.length;if(!e.isProcessing||e.currentPromptIndex>=t){b.setState({isProcessing:!1}),Qn(),W.emit(p.OVERLAY_HIDE),e.currentPromptIndex>=t&&(chrome.runtime.sendMessage({action:"updateStatus",status:"All flow prompts completed successfully!"}),chrome.runtime.sendMessage({action:"resetPageZoom"}).catch(()=>{}),(r=b.clearStateFromStorage)==null||r.call(b),W.emit(p.PROCESSING_COMPLETE));return}const n=e.prompts[e.currentPromptIndex]||"",o=n.length>30?n.substring(0,30)+"...":n;W.emit(p.OVERLAY_SHOW,`Processing Flow: "${o}"`),e.currentPromptIndex===0&&chrome.runtime.sendMessage({action:"setPageZoom",zoomFactor:.75}).catch(()=>{}),chrome.storage.local.get("quotaStatus",i=>{var l,d,c;const a=i.quotaStatus||{canContinue:!0,isPaid:!1};if(a.isPaid){un();return}if(!a.canContinue){b.setState({isProcessing:!1}),W.emit(p.OVERLAY_HIDE);const u=(l=b.getCurrentTask)==null?void 0:l.call(b);u&&((d=b.updateTask)==null||d.call(b,e.currentPromptIndex,{status:"error"}),(c=b.sendTaskUpdate)==null||c.call(b,u)),chrome.runtime.sendMessage({action:"error",error:"Your quota has been depleted. Please upgrade to continue."});return}un()})}async function Ur(){var c,u,m,s,y,v;const e=b.getState();if(!e.isCurrentPromptProcessed)return;(c=I==null?void 0:I.stopTileScanner)==null||c.call(I);const t=e.currentPromptIndex+1,n=e.taskList.length>0?e.taskList.length:e.prompts.length;if(b.setState({currentPromptIndex:t}),Qn(),(u=b.saveStateToStorage)==null||u.call(b),!b.getState().isProcessing){(m=I==null?void 0:I.stopTileScanner)==null||m.call(I),(s=I==null?void 0:I.stopErrorMonitoring)==null||s.call(I),b.setState({isPausing:!1}),W.emit(p.OVERLAY_HIDE),chrome.runtime.sendMessage({action:"updateStatus",status:"Processing paused. Click Resume to continue."});return}const r=((y=e.settings)==null?void 0:y.autoClearCache)??!1,i=((v=e.settings)==null?void 0:v.autoClearCacheInterval)??50;if(r&&t>0&&t%i===0&&t<n){console.log(`🗑️ Auto-clear cache milestone: task ${t}/${n} — sending clearFlowCache (fire-and-forget)`),W.emit(p.OVERLAY_MESSAGE,`🧹 Clearing Flow cache (milestone: task ${t}/${n})...`),chrome.runtime.sendMessage({action:"updateStatus",status:`Task ${t} complete — clearing Flow cache for performance...`}),chrome.runtime.sendMessage({action:"clearFlowCache"},E=>{chrome.runtime.lastError});return}if(t>=n){console.log("✅ All tasks done — skipping inter-task countdown"),ht();return}const a=b.getState(),l=a.taskList.length>0&&a.currentPromptIndex<a.taskList.length?a.taskList[a.currentPromptIndex]:null,d=b.getRandomDelay?b.getRandomDelay(l,a.settings):Dr;W.emit(p.COUNTDOWN_START,{ms:d,label:"next prompt"}),Ve=setTimeout(()=>{Ve=null,b.getState().isProcessing&&ht()},d)}function Xn(){var t,n,o;const e=b.getState();if(e.currentRetries<Ut){b.setState({currentRetries:e.currentRetries+1});const i=`Retry ${b.getState().currentRetries}/${Ut}: Waiting for Flow Labs interface...`;W.emit(p.OVERLAY_MESSAGE,i),chrome.runtime.sendMessage({action:"updateStatus",status:i}),setTimeout(ht,$r)}else{W.emit(p.OVERLAY_HIDE);const r=(t=b.getCurrentTask)==null?void 0:t.call(b);r&&((n=b.updateTask)==null||n.call(b,e.currentPromptIndex,{status:"error"}),(o=b.sendTaskUpdate)==null||o.call(b,r)),chrome.runtime.sendMessage({action:"error",error:"Unable to find Flow Labs interface elements after multiple attempts. Make sure you are on the correct page."}),b.setState({isProcessing:!1})}}function Qn(){const e=b.getState(),t=Math.min(e.currentPromptIndex,e.prompts.length);(e.isProcessing||e.isPausing)&&W.emit(p.PROGRESS_UPDATE,{currentIndex:t}),chrome.runtime.sendMessage({action:"updateProgress",currentPrompt:t<e.prompts.length?e.prompts[t]:"",processed:t,total:e.prompts.length})}function Nr({task:e}){e!=null&&e.queueTaskId&&chrome.runtime.sendMessage({action:"taskStatusUpdate",taskId:e.queueTaskId,status:"current"}).catch(()=>{})}function Zn({task:e,taskIndex:t}){var r,i,a,l;const n=b.getState();if(n.isCurrentPromptProcessed)return;console.log(`✅ Queue: Task ${e==null?void 0:e.index} completed — moving to next`),e!=null&&e.queueTaskId&&chrome.runtime.sendMessage({action:"taskStatusUpdate",taskId:e.queueTaskId,status:e.status==="error"?"error":"processed"}).catch(()=>{});const o=(e==null?void 0:e.status)==="error"?`❌ Task ${e==null?void 0:e.index} failed — moving to next`:`✅ All outputs captured for Task ${e==null?void 0:e.index}`;W.emit(p.OVERLAY_MESSAGE,o),chrome.runtime.sendMessage({action:"updateStatus",status:`All outputs captured for prompt: "${(i=(r=n.prompts)==null?void 0:r[n.currentPromptIndex])==null?void 0:i.substring(0,30)}..."`}),b.setState({isCurrentPromptProcessed:!0,currentProcessingPrompt:null}),(a=I==null?void 0:I.stopTileScanner)==null||a.call(I),(l=I==null?void 0:I.stopErrorMonitoring)==null||l.call(I),setTimeout(()=>{const d=b.getState();(d.isProcessing||d.isPausing)&&Ur()},1e3)}function Vr({task:e,taskIndex:t}){e!=null&&e.queueTaskId&&chrome.runtime.sendMessage({action:"taskStatusUpdate",taskId:e.queueTaskId,status:e.status==="error"?"error":"processed"}).catch(()=>{}),Zn({task:e,taskIndex:t})}function zr({task:e,taskIndex:t,reason:n}){var r,i;if(console.warn(`⚠️ Queue: Task ${e==null?void 0:e.index} error — reason: ${n}`),n==="policy_retry"){const a=b.getState(),l=((r=a.taskList)==null?void 0:r[a.currentPromptIndex])||e;setTimeout(()=>{(b.getState().isProcessing||b.getState().isPausing)&&_e(l,a.currentPromptIndex)},500);return}if(n==="rate_retry"){const a=b.getState(),l=((i=a.taskList)==null?void 0:i[a.currentPromptIndex])||e;setTimeout(()=>{(b.getState().isProcessing||b.getState().isPausing)&&_e(l,a.currentPromptIndex)},500);return}b.getState().currentRetries>=Ut-1&&(e!=null&&e.queueTaskId)&&chrome.runtime.sendMessage({action:"taskStatusUpdate",taskId:e.queueTaskId,status:"error"}).catch(()=>{}),Xn()}function dn(){var e;Ve!==null&&(clearTimeout(Ve),Ve=null,console.log("⏹️ QueueController: inter-task delay cancelled")),(e=b.clearCountdownTimer)==null||e.call(b)}function un(){var n;const e=b.getState(),t=(n=b.getCurrentTask)==null?void 0:n.call(b);if(!t){console.error("❌ QueueController: No task at current index"),Xn();return}_e(t,e.currentPromptIndex)}console.log("✅ QueueController module loaded");let Jn=null,fn=null,je=null,Nt=null;function Fr(e,t){e.getState,e.setState,Jn=e.clearCountdownTimer,fn=e,t.on(p.OVERLAY_SHOW,n=>Hr(n)),t.on(p.OVERLAY_HIDE,()=>Wr()),t.on(p.OVERLAY_MESSAGE,n=>pn(n)),t.on(p.OVERLAY_PAUSING,()=>Xr()),t.on(p.OVERLAY_ERROR_BANNER,n=>Qr(n)),t.on(p.OVERLAY_ERROR_BANNER_CLEAR,()=>no()),t.on(p.COUNTDOWN_START,({ms:n,label:o})=>{fn.startCountdown(n,o)}),t.on(p.PROGRESS_UPDATE,({currentIndex:n})=>{pn(void 0)}),console.log("✅ OverlayManager module initialized")}function eo(){if(document.getElementById("flow-overlay-styles"))return;const e=document.createElement("style");e.id="flow-overlay-styles",e.textContent=`
    /* ── Edge glow animations ── */
    @keyframes flowGlowPulse {
      0%, 100% { opacity: 0.55; }
      50%       { opacity: 1;    }
    }
    @keyframes flowGlowPulseAmber {
      0%, 100% { opacity: 0.45; }
      50%       { opacity: 0.9;  }
    }

    /* ── Toast slide-up ── */
    @keyframes flowToastIn {
      from { opacity: 0; transform: translateY(16px) scale(0.97); }
      to   { opacity: 1; transform: translateY(0)    scale(1);    }
    }
    @keyframes flowToastOut {
      from { opacity: 1; transform: translateY(0)    scale(1);    }
      to   { opacity: 0; transform: translateY(10px) scale(0.97); }
    }

    /* ── Click notice fade ── */
    @keyframes flowNoticeIn {
      from { opacity: 0; transform: translateY(6px); }
      to   { opacity: 1; transform: translateY(0);   }
    }
    @keyframes flowNoticeOut {
      from { opacity: 1; }
      to   { opacity: 0; }
    }

    /* ── Pausing spinner ── */
    @keyframes flowSpin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    .flow-spin { animation: flowSpin 1s linear infinite; }

    /* ── Glow edge bars ── */
    .flow-glow-edge {
      position: fixed;
      z-index: 999999997;
      pointer-events: none;
      transition: background 0.6s ease, opacity 0.4s ease;
    }
    .flow-glow-top    { top: 0;    left: 0; right: 0;  height: 1px; }
    .flow-glow-bottom { bottom: 0; left: 0; right: 0;  height: 1px; }
    .flow-glow-left   { top: 0;    left: 0; bottom: 0; width:  1px; }
    .flow-glow-right  { top: 0;    right:0; bottom: 0; width:  1px; }

    .flow-glow-running {
      background: transparent;
      box-shadow: 0 0 22px 8px rgba(59,130,246,0.7), 0 0 50px 16px rgba(59,130,246,0.3);
      animation: flowGlowPulse 2s ease-in-out infinite;
    }

    .flow-glow-pausing {
      background: transparent;
      box-shadow: 0 0 22px 8px rgba(245,158,11,0.7), 0 0 50px 16px rgba(245,158,11,0.3);
      animation: flowGlowPulseAmber 1.4s ease-in-out infinite;
    }
  `,document.head.appendChild(e)}function Yr(){if(document.getElementById("flow-glow-top"))return;const e=[{id:"flow-glow-top",cls:"flow-glow-top"},{id:"flow-glow-bottom",cls:"flow-glow-bottom"},{id:"flow-glow-left",cls:"flow-glow-left"},{id:"flow-glow-right",cls:"flow-glow-right"}];for(const{id:t,cls:n}of e){const o=document.createElement("div");o.id=t,o.className=`flow-glow-edge ${n} flow-glow-running`,document.body.appendChild(o)}}function Gr(){["flow-glow-top","flow-glow-bottom","flow-glow-left","flow-glow-right"].forEach(e=>{var t;return(t=document.getElementById(e))==null?void 0:t.remove()})}function jr(e){const t=e==="pausing"?"flow-glow-pausing":"flow-glow-running",n=e==="pausing"?"flow-glow-running":"flow-glow-pausing";["flow-glow-top","flow-glow-bottom","flow-glow-left","flow-glow-right"].forEach(o=>{const r=document.getElementById(o);r&&(r.classList.remove(n),r.classList.add(t))})}function Kr(){if(document.getElementById("flow-click-blocker"))return;const e=document.createElement("div");e.id="flow-click-blocker",e.style.cssText=`
    position: fixed;
    inset: 0;
    z-index: 999999998;
    background: transparent;
    cursor: not-allowed;
  `,e.addEventListener("click",to),document.body.appendChild(e)}function Br(){const e=document.getElementById("flow-click-blocker");e&&(e.removeEventListener("click",to),e.remove())}function to(){let e=document.getElementById("flow-click-notice");e?(e.style.animation="none",e.offsetHeight,e.style.animation="flowNoticeIn 0.2s ease forwards"):(e=document.createElement("div"),e.id="flow-click-notice",e.style.cssText=`
      position: fixed;
      top: 18px;
      left: 0;
      right: 0;
      margin-left: auto;
      margin-right: auto;
      width: fit-content;
      z-index: 999999999;
      background: rgba(15, 23, 42, 0.88);
      backdrop-filter: blur(8px);
      color: #e2e8f0;
      font-family: 'Google Sans', 'Roboto', -apple-system, sans-serif;
      font-size: 12px;
      font-weight: 500;
      padding: 7px 14px;
      border-radius: 20px;
      border: 1px solid rgba(99,102,241,0.35);
      box-shadow: 0 4px 16px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      gap: 7px;
      white-space: nowrap;
      pointer-events: none;
      animation: flowNoticeIn 0.2s ease forwards;
    `,e.innerHTML=`
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
           stroke="#6366f1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      Automation in progress — interaction blocked
    `,document.body.appendChild(e)),clearTimeout(Nt),Nt=setTimeout(()=>{const t=document.getElementById("flow-click-notice");t&&(t.style.animation="flowNoticeOut 0.3s ease forwards",setTimeout(()=>t==null?void 0:t.remove(),300))},1800)}function Tt(e,t="status"){eo();let n=document.getElementById("flow-status-toast");const o=!n;o&&(n=document.createElement("div"),n.id="flow-status-toast",n.style.cssText=`
      position: fixed;
      bottom: 20px;
      left: 0;
      right: 0;
      margin-left: auto;
      margin-right: auto;
      width: fit-content;
      max-width: 480px;
      min-width: 200px;
      z-index: 999999999;
      font-family: 'Google Sans', 'Roboto', -apple-system, sans-serif;
      font-size: 12.5px;
      font-weight: 500;
      padding: 9px 16px;
      border-radius: 22px;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.22), 0 2px 8px rgba(0,0,0,0.12);
      pointer-events: none;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      animation: flowToastIn 0.25s cubic-bezier(0.25,0.8,0.25,1) forwards;
    `,document.body.appendChild(n));const r={status:{bg:"rgba(15, 23, 42, 0.90)",border:"rgba(99,102,241,0.30)",color:"#e2e8f0",dot:"#6366f1"},error:{bg:"rgba(30, 10, 5, 0.92)",border:"rgba(234,88,12,0.35)",color:"#fed7aa",dot:"#f97316"},pausing:{bg:"rgba(30, 20, 5, 0.92)",border:"rgba(245,158,11,0.35)",color:"#fde68a",dot:"#f59e0b"}},i=r[t]||r.status;n.style.background=i.bg,n.style.border=`1px solid ${i.border}`,n.style.color=i.color,n.style.backdropFilter="blur(10px)",o||(n.style.animation="none",n.offsetHeight,n.style.animation="flowToastIn 0.2s cubic-bezier(0.25,0.8,0.25,1) forwards");const a=`<span style="
    width:7px; height:7px; border-radius:50%;
    background:${i.dot}; flex-shrink:0;
    box-shadow: 0 0 6px ${i.dot};
  "></span>`,l=t==="pausing"?`
    <svg class="flow-spin" width="13" height="13" viewBox="0 0 24 24" fill="none"
         stroke="${i.dot}" stroke-width="2.5" stroke-linecap="round">
      <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9
               m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
    </svg>`:a;n.innerHTML=`${l}<span style="overflow:hidden;text-overflow:ellipsis">${e}</span>`,clearTimeout(je),t==="status"&&(je=setTimeout(()=>Zt(),8e3))}function Zt(){clearTimeout(je);const e=document.getElementById("flow-status-toast");e&&(e.style.animation="flowToastOut 0.25s ease forwards",setTimeout(()=>e==null?void 0:e.remove(),260))}function Hr(e){eo(),Yr(),Kr(),e&&Tt(e,"status")}function Wr(){var e;Jn(),Gr(),Br(),Zt(),(e=document.getElementById("flow-click-notice"))==null||e.remove(),clearTimeout(Nt)}function pn(e){e&&document.getElementById("flow-glow-top")&&Tt(e,"status")}function Xr(){jr("pausing"),Tt("Pausing — waiting for current task to finish...","pausing"),clearTimeout(je)}function Qr({lines:e=[],taskIndex:t="?"}={}){if(!document.getElementById("flow-glow-top"))return;no();const n=e.length>0?e[0]:"Some generations failed",o=`⚠ Task ${t}: ${n}${e.length>1?` (+${e.length-1} more)`:""}`;Tt(o,"error"),clearTimeout(je)}function no(){Zt()}console.log("✅ OverlayManager module loaded");let fe=!1,J=new Set,ke=null,bt=null,oo="1K",ro="720p",be=!1,Q=!1,ge=!1,De=[],Ae=null;const Ke="cdm-control-panel",Vt="cdm-styles",Pe="cdm-tile-overlay",he=e=>new Promise(t=>setTimeout(t,e));function Zr(e){const t=!!e.querySelector('video[src*="media.getMediaUrlRedirect"]'),n=!!e.querySelector('img[src*="media.getMediaUrlRedirect"]');return t||n}function io(e){return!!e.querySelector("video")}function we(){const e=[],t=new Set;return document.querySelectorAll("[data-tile-id]").forEach(n=>{const o=n.getAttribute("data-tile-id");!o||t.has(o)||(t.add(o),Zr(n)&&e.push({tileId:o,tileEl:n,isVideo:io(n)}))}),e}function Jr(){if(document.getElementById(Vt))return;const e=document.createElement("style");e.id=Vt,e.textContent=`
    /* ── Tile checkbox overlay ──────────────────── */
    /* isolation: isolate on the tile itself creates a self-contained stacking
       context — all z-index values inside the tile are scoped within it, so
       the selection ring never paints over sibling page elements (e.g. textarea) */
    [data-tile-id].cdm-isolated {
      isolation: isolate;
    }
    .cdm-tile-overlay {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      z-index: 9999;
      pointer-events: none;
    }
    .cdm-tile-overlay.cdm-active {
      pointer-events: all;
      cursor: pointer;
    }
    .cdm-checkbox-wrap {
      position: absolute;
      top: 8px; left: 8px;
      width: 22px; height: 22px;
      z-index: 10001;
      display: flex; align-items: center; justify-content: center;
    }
    .cdm-checkbox {
      width: 18px; height: 18px;
      border-radius: 5px;
      border: 2px solid rgba(255,255,255,0.85);
      background: rgba(15,23,42,0.55);
      backdrop-filter: blur(4px);
      appearance: none; -webkit-appearance: none;
      cursor: pointer;
      transition: background 0.15s, border-color 0.15s, transform 0.1s;
      flex-shrink: 0;
    }
    .cdm-checkbox:checked {
      background: #6366f1;
      border-color: #6366f1;
    }
    .cdm-checkbox:checked::after {
      content: '';
      display: block;
      margin: 2px auto 0 auto;
      width: 5px; height: 9px;
      border-right: 2px solid white;
      border-bottom: 2px solid white;
      transform: rotate(45deg);
    }
    .cdm-checkbox:hover { transform: scale(1.1); border-color: #a5b4fc; }
    .cdm-tile-selected-ring {
      position: absolute;
      inset: 0;
      border: 3px solid #6366f1;
      border-radius: 8px;
      pointer-events: none;
      box-shadow: inset 0 0 0 1px #a5b4fc;
    }
    .cdm-tile-badge {
      position: absolute;
      top: 8px; right: 8px;
      background: rgba(15,23,42,0.70);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 6px;
      padding: 2px 6px;
      font-size: 10px;
      font-weight: 600;
      color: #e2e8f0;
      font-family: 'Google Sans', sans-serif;
      pointer-events: none;
      letter-spacing: 0.3px;
    }

    /* ── Control panel ──────────────────────────── */
    @keyframes cdmPanelIn {
      0%   { opacity:0; transform: translateY(16px) scale(0.97); }
      100% { opacity:1; transform: translateY(0)    scale(1); }
    }
    #cdm-control-panel {
      position: fixed;
      bottom: 28px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 2147483647;
      border-radius: 20px;
      padding: 14px 18px;
      min-width: 360px;
      max-width: 92vw;
      min-height: 120px;
      width: 580px;
      box-sizing: border-box;
      resize: none;
      overflow: hidden;
      font-family: 'Google Sans', 'Roboto', -apple-system, sans-serif;
      animation: cdmPanelIn 0.3s cubic-bezier(0.25,0.8,0.25,1) forwards;
      display: flex;
      flex-direction: column;
      gap: 10px;
      user-select: none;
      transition: background 0.25s, border-color 0.25s, box-shadow 0.25s, color 0.25s;
    }

    /* ── DARK theme (default) ───────────────────── */
    #cdm-control-panel.cdm-dark {
      background: linear-gradient(145deg, rgba(15,23,42,0.97), rgba(30,41,59,0.95));
      backdrop-filter: blur(24px);
      border: 1px solid rgba(99,102,241,0.35);
      color: #e2e8f0;
      box-shadow:
        0 24px 60px rgba(0,0,0,0.55),
        0 8px 20px rgba(99,102,241,0.18),
        inset 0 1px 0 rgba(255,255,255,0.07);
    }
    #cdm-control-panel.cdm-dark .cdm-panel-title { color: #e2e8f0; }
    #cdm-control-panel.cdm-dark .cdm-stats       { color: #94a3b8; }
    #cdm-control-panel.cdm-dark .cdm-stat-chip   {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.09);
      color: #cbd5e1;
    }
    #cdm-control-panel.cdm-dark .cdm-stat-chip.cdm-selected {
      background: rgba(99,102,241,0.18);
      border-color: rgba(99,102,241,0.35);
      color: #a5b4fc;
    }
    #cdm-control-panel.cdm-dark .cdm-btn-secondary {
      background: rgba(255,255,255,0.07);
      border: 1px solid rgba(255,255,255,0.12);
      color: #cbd5e1;
    }
    #cdm-control-panel.cdm-dark .cdm-btn-secondary:hover {
      background: rgba(255,255,255,0.12);
      border-color: rgba(255,255,255,0.22);
      color: #e2e8f0;
    }
    #cdm-control-panel.cdm-dark .cdm-quality-label { color: #64748b; }
    #cdm-control-panel.cdm-dark .cdm-quality-select {
      background-color: rgba(255,255,255,0.07);
      border: 1px solid rgba(255,255,255,0.12);
      color: #e2e8f0;
    }
    #cdm-control-panel.cdm-dark .cdm-quality-select:hover { border-color: rgba(99,102,241,0.5); }
    #cdm-control-panel.cdm-dark #cdm-progress-bar-track { background: rgba(255,255,255,0.08); }
    #cdm-control-panel.cdm-dark #cdm-progress-label     { color: #94a3b8; }

    /* ── LIGHT theme ──────────────────────────────── */
    #cdm-control-panel.cdm-light {
      background: linear-gradient(145deg, rgba(239,246,255,0.97), rgba(219,234,254,0.95));
      backdrop-filter: blur(24px);
      border: 1px solid rgba(99,102,241,0.25);
      color: #1e3a5f;
      box-shadow:
        0 24px 60px rgba(59,130,246,0.12),
        0 8px 20px rgba(99,102,241,0.10),
        inset 0 1px 0 rgba(255,255,255,0.80);
    }
    #cdm-control-panel.cdm-light .cdm-panel-title { color: #1e3a5f; }
    #cdm-control-panel.cdm-light .cdm-panel-title-icon {
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
    }
    #cdm-control-panel.cdm-light .cdm-stats       { color: #475569; }
    #cdm-control-panel.cdm-light .cdm-stat-chip   {
      background: rgba(99,102,241,0.08);
      border: 1px solid rgba(99,102,241,0.18);
      color: #334155;
    }
    #cdm-control-panel.cdm-light .cdm-stat-chip.cdm-selected {
      background: rgba(99,102,241,0.15);
      border-color: rgba(99,102,241,0.35);
      color: #4338ca;
    }
    #cdm-control-panel.cdm-light .cdm-btn-secondary {
      background: rgba(255,255,255,0.70);
      border: 1px solid rgba(99,102,241,0.20);
      color: #334155;
    }
    #cdm-control-panel.cdm-light .cdm-btn-secondary:hover {
      background: rgba(255,255,255,0.90);
      border-color: rgba(99,102,241,0.40);
      color: #1e293b;
    }
    #cdm-control-panel.cdm-light .cdm-quality-label { color: #64748b; }
    #cdm-control-panel.cdm-light .cdm-quality-select {
      background-color: rgba(255,255,255,0.75);
      border: 1px solid rgba(99,102,241,0.20);
      color: #1e293b;
    }
    #cdm-control-panel.cdm-light .cdm-quality-select:hover { border-color: rgba(99,102,241,0.45); }
    #cdm-control-panel.cdm-light #cdm-progress-bar-track { background: rgba(99,102,241,0.12); }
    #cdm-control-panel.cdm-light #cdm-progress-label     { color: #475569; }
    #cdm-control-panel.cdm-light #cdm-close-btn {
      background: rgba(239,68,68,0.10);
      border: 1px solid rgba(239,68,68,0.22);
      color: #dc2626;
    }
    #cdm-control-panel.cdm-light #cdm-close-btn:hover {
      background: rgba(239,68,68,0.20);
      color: #b91c1c;
    }
    /* Drag cursor anywhere on the panel except interactive elements */
    #cdm-control-panel {
      cursor: grab;
    }
    #cdm-control-panel button,
    #cdm-control-panel select,
    #cdm-control-panel input,
    #cdm-control-panel label,
    #cdm-control-panel a,
    #cdm-resize-handle {
      cursor: auto;
    }
    #cdm-control-panel button { cursor: pointer; }
    #cdm-control-panel select { cursor: pointer; }
    #cdm-control-panel input[type="checkbox"] { cursor: pointer; }
    /* Resize handle — bottom-right corner */
    #cdm-resize-handle {
      position: absolute;
      bottom: 0; right: 0;
      width: 32px; height: 32px;
      cursor: nwse-resize;
      z-index: 10;
      display: flex; align-items: flex-end; justify-content: flex-end;
      padding: 6px;
      border-bottom-right-radius: 20px;
      background: linear-gradient(135deg, transparent 40%, rgba(99,102,241,0.18) 100%);
      transition: background 0.2s;
    }
    #cdm-resize-handle::before {
      content: '';
      position: absolute;
      bottom: 0; right: 0;
      width: 0; height: 0;
      border-style: solid;
      border-width: 0 0 12px 12px;
      border-color: transparent transparent rgba(99,102,241,0.5) transparent;
      border-bottom-right-radius: 20px;
      pointer-events: none;
      transition: border-color 0.2s;
    }
    #cdm-resize-handle svg {
      opacity: 0.55;
      transition: opacity 0.15s, transform 0.15s;
      filter: drop-shadow(0 0 3px rgba(99,102,241,0.6));
    }
    #cdm-resize-handle:hover {
      background: linear-gradient(135deg, transparent 30%, rgba(99,102,241,0.32) 100%);
    }
    #cdm-resize-handle:hover::before {
      border-color: transparent transparent rgba(139,92,246,0.85) transparent;
    }
    #cdm-resize-handle:hover svg {
      opacity: 1;
      transform: scale(1.2);
    }
    /* During drag/resize — disable pointer events inside the page */
    body.cdm-dragging * { pointer-events: none !important; }
    body.cdm-dragging #cdm-control-panel { pointer-events: all !important; cursor: grabbing !important; }
    body.cdm-resizing { cursor: nwse-resize !important; }
    body.cdm-resizing * { pointer-events: none !important; }
    body.cdm-resizing #cdm-control-panel { pointer-events: all !important; }

    /* ── Panel top row ─────────────────────────── */
    #cdm-control-panel .cdm-panel-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
    }
    #cdm-control-panel .cdm-panel-title {
      display: flex; align-items: center; gap: 8px;
      font-size: 13px; font-weight: 700;
      color: #e2e8f0; letter-spacing: -0.2px;
    }
    #cdm-control-panel .cdm-panel-title-icon {
      width: 26px; height: 26px; border-radius: 8px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 2px 8px rgba(99,102,241,0.4);
    }
    #cdm-close-btn {
      width: 26px; height: 26px; border-radius: 8px;
      background: rgba(248,113,113,0.15);
      border: 1px solid rgba(248,113,113,0.25);
      color: #fca5a5; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      font-size: 14px; line-height: 1;
      transition: background 0.15s, color 0.15s, border-color 0.15s; flex-shrink: 0;
    }
    #cdm-close-btn:hover { background: rgba(248,113,113,0.30); color: #fecaca; }

    /* ── Stats row ─────────────────────────────── */
    #cdm-control-panel .cdm-stats {
      display: flex; align-items: center; gap: 8px;
      font-size: 11px;
      flex-wrap: wrap;
    }
    #cdm-control-panel .cdm-stat-chip {
      border-radius: 6px; padding: 2px 8px;
      font-size: 11px; font-weight: 600;
    }

    /* ── Controls row ──────────────────────────── */
    #cdm-control-panel .cdm-controls {
      display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
    }
    /* Select / Deselect all button */
    .cdm-btn-secondary {
      border-radius: 10px; padding: 6px 12px;
      font-size: 11px; font-weight: 600;
      cursor: pointer; transition: all 0.15s; white-space: nowrap;
      font-family: inherit;
    }

    /* Quality selects */
    .cdm-quality-group {
      display: flex; align-items: center; gap: 6px;
    }
    .cdm-quality-label {
      font-size: 10px; font-weight: 600;
      letter-spacing: 0.5px; text-transform: uppercase; white-space: nowrap;
    }
    .cdm-quality-select {
      appearance: none; -webkit-appearance: none;
      border-radius: 8px; padding: 5px 26px 5px 10px;
      font-size: 11px; font-weight: 600;
      cursor: pointer; font-family: inherit;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' viewBox='0 0 24 24' stroke='%2364748b' stroke-width='2.5'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 8px center;
      transition: border-color 0.15s;
    }
    .cdm-quality-select option { background: #1e293b; color: #e2e8f0; }

    /* Download button */
    #cdm-download-btn {
      margin-left: auto;
      display: flex; align-items: center; gap: 6px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      border: none; border-radius: 10px;
      padding: 7px 16px;
      font-size: 12px; font-weight: 700; color: white;
      cursor: pointer; font-family: inherit;
      box-shadow: 0 4px 12px rgba(99,102,241,0.35);
      transition: all 0.2s; white-space: nowrap;
    }
    #cdm-download-btn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 6px 18px rgba(99,102,241,0.45);
    }
    #cdm-download-btn:active:not(:disabled) { transform: scale(0.97); }
    #cdm-download-btn:disabled {
      opacity: 0.5; cursor: not-allowed; transform: none;
    }

    /* ── Progress bar ──────────────────────────── */
    #cdm-progress-wrap {
      display: none;
      flex-direction: column; gap: 6px;
    }
    #cdm-progress-wrap.cdm-visible { display: flex; }
    #cdm-progress-label {
      font-size: 11px; color: #94a3b8; font-weight: 500;
    }
    #cdm-progress-bar-track {
      width: 100%; height: 4px;
      background: rgba(255,255,255,0.08);
      border-radius: 2px; overflow: hidden;
    }
    #cdm-progress-bar-fill {
      height: 100%; width: 0%;
      background: linear-gradient(90deg, #6366f1, #8b5cf6);
      border-radius: 2px;
      transition: width 0.3s ease;
    }
    /* Pause / Stop controls row — visible only during download */
    #cdm-download-controls {
      display: none;
      align-items: center; gap: 8px;
    }
    #cdm-download-controls.cdm-visible { display: flex; }
    /* Pause button — amber */
    #cdm-pause-btn {
      display: flex; align-items: center; gap: 5px;
      background: rgba(245,158,11,0.15);
      border: 1px solid rgba(245,158,11,0.35);
      color: #fbbf24;
      border-radius: 10px; padding: 5px 12px;
      font-size: 11px; font-weight: 700;
      cursor: pointer; font-family: inherit;
      transition: all 0.15s; white-space: nowrap;
    }
    #cdm-pause-btn:hover {
      background: rgba(245,158,11,0.28);
      border-color: rgba(245,158,11,0.55);
      color: #fde68a;
    }
    #cdm-pause-btn.cdm-paused {
      background: rgba(99,102,241,0.18);
      border-color: rgba(99,102,241,0.40);
      color: #a5b4fc;
    }
    #cdm-pause-btn.cdm-paused:hover {
      background: rgba(99,102,241,0.30);
      color: #c7d2fe;
    }
    /* Stop button — red */
    #cdm-stop-btn {
      display: flex; align-items: center; gap: 5px;
      background: rgba(239,68,68,0.12);
      border: 1px solid rgba(239,68,68,0.30);
      color: #f87171;
      border-radius: 10px; padding: 5px 12px;
      font-size: 11px; font-weight: 700;
      cursor: pointer; font-family: inherit;
      transition: all 0.15s; white-space: nowrap;
    }
    #cdm-stop-btn:hover {
      background: rgba(239,68,68,0.25);
      border-color: rgba(239,68,68,0.55);
      color: #fca5a5;
    }
    /* Paused status label */
    #cdm-paused-badge {
      display: none;
      font-size: 10px; font-weight: 700;
      color: #fbbf24;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      animation: cdmPausedPulse 1.2s ease-in-out infinite;
    }
    #cdm-paused-badge.cdm-visible { display: inline; }
    @keyframes cdmPausedPulse {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0.4; }
    }

    /* ── Custom scrollbar (shown when panel is resized smaller) ─── */
    #cdm-control-panel::-webkit-scrollbar {
      width: 5px;
      height: 5px;
    }
    #cdm-control-panel::-webkit-scrollbar-track {
      background: rgba(255,255,255,0.04);
      border-radius: 10px;
    }
    #cdm-control-panel::-webkit-scrollbar-thumb {
      background: rgba(99,102,241,0.45);
      border-radius: 10px;
      transition: background 0.2s;
    }
    #cdm-control-panel::-webkit-scrollbar-thumb:hover {
      background: rgba(99,102,241,0.75);
    }
    #cdm-control-panel::-webkit-scrollbar-corner {
      background: transparent;
    }
    /* Firefox */
    #cdm-control-panel {
      scrollbar-width: thin;
      scrollbar-color: rgba(99,102,241,0.45) rgba(255,255,255,0.04);
    }

    /* ── Spinner for download btn ──────────────── */
    @keyframes cdmSpin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    .cdm-spinner {
      width: 12px; height: 12px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: cdmSpin 0.7s linear infinite;
      flex-shrink: 0;
    }
  `,document.head.appendChild(e)}function ei(){if(document.getElementById(Ke))return;const e=document.createElement("div");e.id=Ke,e.innerHTML=`
    <!-- Top row: title + close -->
    <div class="cdm-panel-top">
      <div class="cdm-panel-title">
        <div class="cdm-panel-title-icon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
          </svg>
        </div>
        <span>Content Download Manager</span>
      </div>
      <button id="cdm-close-btn" title="Close">✕</button>
    </div>

    <!-- Stats row -->
    <div class="cdm-stats" id="cdm-stats">
      <span class="cdm-stat-chip" id="cdm-total-chip">0 tiles</span>
      <span class="cdm-stat-chip cdm-selected" id="cdm-selected-chip">0 selected</span>
    </div>

    <!-- Controls row -->
    <div class="cdm-controls">
      <button class="cdm-btn-secondary" id="cdm-select-all-btn">Select All</button>
      <button class="cdm-btn-secondary" id="cdm-deselect-all-btn">Deselect All</button>
      <button class="cdm-btn-secondary" id="cdm-select-images-btn">Images Only</button>
      <button class="cdm-btn-secondary" id="cdm-select-videos-btn">Videos Only</button>

      <div class="cdm-quality-group">
        <span class="cdm-quality-label">🖼</span>
        <select class="cdm-quality-select" id="cdm-image-quality">
          <option value="1K">1K — Original</option>
          <option value="2K">2K — Upscaled</option>
          <option value="4K">4K — Upscaled</option>
        </select>
      </div>

      <div class="cdm-quality-group">
        <span class="cdm-quality-label">🎬</span>
        <select class="cdm-quality-select" id="cdm-video-quality">
          <option value="270p">270p — GIF</option>
          <option value="720p" selected>720p — Original</option>
          <option value="1080p">1080p — Upscaled</option>
          <option value="4K">4K — Upscaled</option>
        </select>
      </div>

      <button id="cdm-download-btn" disabled>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
        </svg>
        <span id="cdm-download-label">Download (0)</span>
      </button>
    </div>

    <!-- Progress bar (hidden until download starts) -->
    <div id="cdm-progress-wrap">
      <div style="display:flex;align-items:center;gap:8px;">
        <span id="cdm-progress-label" style="flex:1;">Downloading 0 / 0…</span>
        <span id="cdm-paused-badge">⏸ Paused</span>
      </div>
      <div id="cdm-progress-bar-track"><div id="cdm-progress-bar-fill"></div></div>
      <!-- Pause / Stop controls — shown during active download -->
      <div id="cdm-download-controls">
        <button id="cdm-pause-btn">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
          <span id="cdm-pause-label">Pause</span>
        </button>
        <button id="cdm-stop-btn">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
          <span>Stop</span>
        </button>
      </div>
    </div>

    <!-- Resize handle — bottom-right corner -->
    <div id="cdm-resize-handle" title="Drag to resize">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round">
        <line x1="13" y1="1" x2="1"  y2="13"/>
        <line x1="13" y1="6" x2="6"  y2="13"/>
        <line x1="13" y1="10" x2="10" y2="13"/>
      </svg>
    </div>
  `,document.body.appendChild(e),ti(),oi(e),ri(e)}function ti(){var e,t,n,o,r,i,a,l,d,c;(e=document.getElementById("cdm-close-btn"))==null||e.addEventListener("click",Jt),(t=document.getElementById("cdm-select-all-btn"))==null||t.addEventListener("click",()=>{we().forEach(({tileId:u,tileEl:m})=>{at(u,m)}),ue()}),(n=document.getElementById("cdm-deselect-all-btn"))==null||n.addEventListener("click",()=>{[...J].forEach(u=>{const m=document.querySelector(`[data-tile-id="${u}"]`);m&&st(u,m)}),J.clear(),ue()}),(o=document.getElementById("cdm-select-images-btn"))==null||o.addEventListener("click",()=>{we().forEach(({tileId:u,tileEl:m,isVideo:s})=>{s?st(u,m):at(u,m)}),ue()}),(r=document.getElementById("cdm-select-videos-btn"))==null||r.addEventListener("click",()=>{we().forEach(({tileId:u,tileEl:m,isVideo:s})=>{s?at(u,m):st(u,m)}),ue()}),(i=document.getElementById("cdm-image-quality"))==null||i.addEventListener("change",u=>{oo=u.target.value}),(a=document.getElementById("cdm-video-quality"))==null||a.addEventListener("change",u=>{ro=u.target.value}),(l=document.getElementById("cdm-download-btn"))==null||l.addEventListener("click",pi),(d=document.getElementById("cdm-pause-btn"))==null||d.addEventListener("click",so),(c=document.getElementById("cdm-stop-btn"))==null||c.addEventListener("click",fi)}const ni=["button","select","input","textarea","label","a","#cdm-resize-handle","[data-no-drag]"].join(", ");function oi(e){let t,n,o,r;function i(l){const d=l.clientX-t,c=l.clientY-n;let u=o+d,m=r+c;u=Math.max(0,Math.min(window.innerWidth-e.offsetWidth,u)),m=Math.max(0,Math.min(window.innerHeight-e.offsetHeight,m)),e.style.left=u+"px",e.style.top=m+"px",e.style.bottom="auto",e.style.transform="none"}function a(){e.style.cursor="grab",document.body.classList.remove("cdm-dragging"),document.removeEventListener("mousemove",i),document.removeEventListener("mouseup",a)}e.addEventListener("mousedown",l=>{if(l.target.closest(ni))return;l.preventDefault();const d=e.getBoundingClientRect();o=d.left,r=d.top,t=l.clientX,n=l.clientY,e.style.left=o+"px",e.style.top=r+"px",e.style.bottom="auto",e.style.transform="none",e.style.cursor="grabbing",document.body.classList.add("cdm-dragging"),document.addEventListener("mousemove",i),document.addEventListener("mouseup",a)})}function ri(e){const t=e.querySelector("#cdm-resize-handle");if(!t)return;const n=360,o=120;let r,i,a,l,d,c;function u(s){const y=s.clientX-r,v=s.clientY-i,E=Math.max(n,Math.min(window.innerWidth-d,a+y)),P=Math.max(o,Math.min(window.innerHeight-c,l+v));e.style.width=E+"px",e.style.height=P+"px"}function m(){document.body.classList.remove("cdm-resizing"),document.removeEventListener("mousemove",u),document.removeEventListener("mouseup",m)}t.addEventListener("mousedown",s=>{s.preventDefault(),s.stopPropagation();const y=e.getBoundingClientRect();r=s.clientX,i=s.clientY,a=y.width,l=y.height,d=y.left,c=y.top,e.style.left=y.left+"px",e.style.top=y.top+"px",e.style.bottom="auto",e.style.transform="none",e.style.width=y.width+"px",e.style.height=y.height+"px",e.style.overflow="auto",document.body.classList.add("cdm-resizing"),document.addEventListener("mousemove",u),document.addEventListener("mouseup",m)})}function ue(){const t=we().length,n=J.size,o=document.getElementById("cdm-total-chip"),r=document.getElementById("cdm-selected-chip"),i=document.getElementById("cdm-download-btn"),a=document.getElementById("cdm-download-label");o&&(o.textContent=`${t} tile${t!==1?"s":""}`),r&&(r.textContent=`${n} selected`),i&&(i.disabled=n===0||be),a&&(a.textContent=be?"Downloading…":`Download (${n})`)}function ao(e,t){const n=t.querySelector("."+Pe);if(n)return n;window.getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.style.isolation="isolate",t.classList.add("cdm-isolated");const r=document.createElement("div");r.className=Pe+" cdm-active",r.setAttribute("data-cdm-tile",e);const i=document.createElement("div");i.className="cdm-checkbox-wrap";const a=document.createElement("input");a.type="checkbox",a.className="cdm-checkbox",a.setAttribute("data-tile-cb",e),a.checked=J.has(e),a.addEventListener("change",c=>{c.stopPropagation(),a.checked?at(e,t):st(e,t),ue()}),r.addEventListener("click",c=>{c.target!==a&&(a.checked=!a.checked,a.dispatchEvent(new Event("change")))}),i.appendChild(a),r.appendChild(i);const l=io(t),d=document.createElement("div");return d.className="cdm-tile-badge",d.textContent=l?"🎬 VIDEO":"🖼 IMAGE",r.appendChild(d),t.appendChild(r),r}function at(e,t){J.add(e);const n=t.querySelector(`[data-tile-cb="${e}"]`);n&&(n.checked=!0);let o=t.querySelector(".cdm-tile-selected-ring");if(!o){o=document.createElement("div"),o.className="cdm-tile-selected-ring";const r=t.querySelector("."+Pe);r&&r.appendChild(o)}}function st(e,t){J.delete(e);const n=t.querySelector(`[data-tile-cb="${e}"]`);n&&(n.checked=!1);const o=t.querySelector(".cdm-tile-selected-ring");o&&o.remove()}function ii(){we().forEach(({tileId:e,tileEl:t})=>{ao(e,t)}),ue()}function ai(){document.querySelectorAll("."+Pe).forEach(e=>e.remove()),document.querySelectorAll("[data-cdm-tile-pos]").forEach(e=>{e.style.position="",e.removeAttribute("data-cdm-tile-pos")})}function si(){return document.querySelector("[data-virtuoso-scroller]")||document.querySelector('[class*="tileGrid"], [class*="tile-grid"], [class*="TileGrid"]')||document.querySelector("main")||document.body}function li(){var t;if(ke)return;ke=new MutationObserver(n=>{!fe||!n.some(r=>[...r.addedNodes].some(i=>{var a;return!(i.nodeType!==Node.ELEMENT_NODE||(a=i.classList)!=null&&a.contains(Pe)||i.id===Ke||i.id===Vt)}))||(clearTimeout(bt),bt=setTimeout(()=>{fe&&(we().forEach(({tileId:r,tileEl:i})=>{i.querySelector("."+Pe)||ao(r,i)}),ue())},200))});const e=si();ke.observe(e,{childList:!0,subtree:!0}),console.log("[CDM] Observer attached to",e.tagName,((t=e.className)==null?void 0:t.slice(0,60))||"")}function ci(){clearTimeout(bt),bt=null,ke&&(ke.disconnect(),ke=null)}function di(e,t){const n=[...e.querySelectorAll('button[role="menuitem"], button')];if(n.length===0)return null;const o=n.map(i=>{var c;const l=((c=i.querySelectorAll("span")[0])==null?void 0:c.textContent.trim())||i.textContent.trim(),d=i.getAttribute("aria-disabled")!=="true";return{btn:i,label:l,enabled:d}}),r=o.filter(i=>i.enabled);if(t){const i=o.find(a=>a.label===t);if(i&&i.enabled)return i.btn}return r.length>0?r[r.length-1].btn:n[0]||null}async function ui(e,t){try{const n=e.querySelector('video[src*="media.getMediaUrlRedirect"]')||e.querySelector('img[src*="media.getMediaUrlRedirect"]');if(!n)return console.warn("[CDM] No media element in tile"),!1;const o=n.getBoundingClientRect(),r=o.left+o.width/2,i=o.top+o.height/2;n.dispatchEvent(new MouseEvent("mouseenter",{bubbles:!0,clientX:r,clientY:i})),n.dispatchEvent(new MouseEvent("mousemove",{bubbles:!0,clientX:r,clientY:i})),await he(400),n.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0,clientX:r,clientY:i,button:2})),await he(600);const a=document.querySelector('[data-radix-menu-content][data-state="open"]');if(!a)return console.warn("[CDM] Context menu did not open"),!1;const l=[...a.querySelectorAll('[role="menuitem"]')].find(m=>{var s;return((s=m.querySelector("i"))==null?void 0:s.textContent.trim())==="download"});if(!l)return console.warn("[CDM] Download menuitem not found"),document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),!1;l.click(),await he(600);const d=[...document.querySelectorAll('[data-radix-menu-content][data-state="open"]')],c=d.find(m=>m!==a)||d[d.length-1];if(!c||c===a)return console.warn("[CDM] Quality sub-menu did not open"),document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),!1;const u=di(c,t);return u?(u.click(),await he(300),!0):(console.warn("[CDM] No quality button in sub-menu"),document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),!1)}catch(n){return console.error("[CDM] downloadTileViaUI error:",n),document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),!1}}function so(){Q=!Q;const e=document.getElementById("cdm-pause-btn"),t=document.getElementById("cdm-pause-label"),n=document.getElementById("cdm-paused-badge");e&&e.classList.toggle("cdm-paused",Q),t&&(t.textContent=Q?"Resume":"Pause");const o=e==null?void 0:e.querySelector("svg");o&&(o.innerHTML=Q?'<polygon points="5,3 19,12 5,21" fill="currentColor"/>':'<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>'),n&&n.classList.toggle("cdm-visible",Q);const r=document.getElementById("cdm-progress-label");r&&Q?r.style.opacity="0.5":r&&(r.style.opacity="")}function fi(){be&&(ge=!0,Q&&so())}async function pi(){if(be||J.size===0)return;be=!0,Q=!1,ge=!1,De=we().filter(s=>J.has(s.tileId)).map(s=>({tileId:s.tileId,tileEl:s.tileEl,isVideo:s.isVideo,quality:s.isVideo?ro:oo}));const t=De.length;let n=0;const o=document.getElementById("cdm-progress-wrap"),r=document.getElementById("cdm-progress-label"),i=document.getElementById("cdm-progress-bar-fill"),a=document.getElementById("cdm-download-btn"),l=document.getElementById("cdm-download-controls"),d=document.getElementById("cdm-pause-btn"),c=document.getElementById("cdm-pause-label");o&&o.classList.add("cdm-visible"),r&&(r.textContent=`Downloading 0 / ${t}…`),i&&(i.style.width="0%"),l&&l.classList.add("cdm-visible"),d&&d.classList.remove("cdm-paused"),c&&(c.textContent="Pause"),a&&(a.disabled=!0,a.innerHTML=`
      <div class="cdm-spinner"></div>
      <span>Downloading…</span>
    `);for(const s of De){if(ge){console.log("[CDM] Download stopped by user");break}for(;Q&&!ge;)await he(150);if(ge){console.log("[CDM] Download stopped while paused");break}console.log(`[CDM] Downloading tile ${s.tileId} (quality: ${s.quality})`),s.tileEl.scrollIntoView({behavior:"smooth",block:"center",inline:"nearest"}),await he(350),await ui(s.tileEl,s.quality),n++,r&&(r.textContent=`Downloading ${n} / ${t}…`),i&&(i.style.width=`${Math.round(n/t*100)}%`),await he(400)}const u=ge;be=!1,Q=!1,ge=!1,De=[],l&&l.classList.remove("cdm-visible"),d&&d.classList.remove("cdm-paused"),c&&(c.textContent="Pause");const m=document.getElementById("cdm-paused-badge");m&&m.classList.remove("cdm-visible"),r&&(r.style.opacity=""),u?(r&&(r.textContent=`⛔ Stopped after ${n} / ${t}`),i&&(i.style.width=`${Math.round(n/t*100)}%`)):(r&&(r.textContent=`✅ Downloaded ${n} / ${t} complete`),i&&(i.style.width="100%")),a&&(a.innerHTML=`
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
      </svg>
      <span id="cdm-download-label">Download (${J.size})</span>
    `,a.disabled=J.size===0),console.log(`[CDM] Download run complete: ${n}/${t} (stopped=${u})`),setTimeout(()=>{o&&o.classList.remove("cdm-visible")},3e3)}function zt(e){const t=document.getElementById(Ke);t&&(t.classList.toggle("cdm-dark",!!e),t.classList.toggle("cdm-light",!e))}function mi(){try{chrome.storage.local.get(["darkMode"],e=>{zt(e.darkMode!==!1)})}catch{zt(!0)}}function gi(){if(!Ae){Ae=(e,t)=>{t!=="local"||!("darkMode"in e)||zt(e.darkMode.newValue!==!1)};try{chrome.storage.onChanged.addListener(Ae)}catch{}}}function hi(){if(Ae){try{chrome.storage.onChanged.removeListener(Ae)}catch{}Ae=null}}function lo(){fe||(fe=!0,console.log("[CDM] Activating Content Download Manager"),Jr(),ei(),mi(),gi(),ii(),li(),ue())}function Jt(){if(!fe)return;fe=!1,console.log("[CDM] Deactivating Content Download Manager"),ci(),hi(),ai();const e=document.getElementById(Ke);e&&e.remove(),J.clear(),be=!1,De=[]}function bi(){fe?Jt():lo()}function wi(){return fe}console.log("✅ ContentDownloadManager module loaded");const yi=Object.freeze(Object.defineProperty({__proto__:null,activate:lo,deactivate:Jt,isActive:wi,toggle:bi},Symbol.toStringTag,{value:"Module"}));let lt=!1,ct=!1,Ft=!0,Pt=null,et,dt=null,Yt=null,ut=null,Ee=null,mn=null;function wt(){const e=[...document.querySelectorAll('video[src*="media.getMediaUrlRedirect"]'),...document.querySelectorAll('img[src*="media.getMediaUrlRedirect"]')],t=e.filter(n=>!n.closest("[data-tile-id]"));return t.length>0?t:e}function Ei(){return wt().filter(e=>e.tagName==="VIDEO")}function gn(e){try{return new URL(e,window.location.origin).searchParams.get("name")||e}catch{return e}}function co(e){return e?String(e).trim().replace(/^fe_id_/i,"").toLowerCase():null}function hn(e){const t=new Set,n=[];for(const o of e||[])!o||t.has(o)||(t.add(o),n.push(o));return n}function Si(){const e=window.location.href.match(/\/edit\/([\w-]+)/i);return e?e[1]:null}function Gt(){if(document.querySelector('[id^="history-step-fe_id_"]'))return;const e=T("//button[.//i[normalize-space()='history']]");e&&j(e)}function xi(){const e=[...document.querySelectorAll('[id^="history-step-fe_id_"]')],t=[];for(const n of e){const o=n.querySelector('[data-tile-id] img[src*="media.getMediaUrlRedirect"]')||n.querySelector('img[src*="media.getMediaUrlRedirect"]');if(!o)continue;const r=o.src||o.getAttribute("src")||"";if(!r)continue;const i=(n.id||"").match(/^history-step-(fe_id_.+)$/i);t.push({src:r,editId:i?i[1]:null,normalizedEditId:co(i?i[1]:null),isActive:n.matches('[aria-current="true"], [aria-selected="true"], [data-state="active"], .active, .selected')})}return t}function Be(){const e=wt(),t=e.some(c=>c.tagName==="IMG"),n=e.some(c=>c.tagName==="VIDEO");if(!!document.querySelector(".konvajs-content")||t&&!n||e.length===0){Gt();const c=xi();if(c.length>0){const u=co(Si()),m=u?c.findIndex(D=>D.normalizedEditId===u):-1,s=m>=0?c[m]:null,y=c.findIndex(D=>D.isActive),v=c.find(D=>D.isActive),E=s||v||c[0];let P=c;(m>=0?m:y)===0&&c.length>1&&(P=[...c].reverse());const z=hn(P.map(D=>D.src));return E.src&&!z.includes(E.src)&&z.push(E.src),{src:E.src,name:gn(E.src),kind:"image",sequence:z}}}if(e.length===0)return null;const r=e[e.length-1],i=r.src||r.getAttribute("src")||"",a=r.tagName==="IMG"?"image":"video",l=gn(i);if(a==="video"){const c=Ei().map(u=>u.src||u.getAttribute("src")||"").filter(Boolean);return{src:i,name:l,kind:a,segments:c}}const d=hn(e.filter(c=>c.tagName==="IMG").map(c=>c.src||c.getAttribute("src")||""));return i&&!d.includes(i)&&d.push(i),{src:i,name:l,kind:a,sequence:d}}function vi(){return Be()}const Ti={Extend:["//button[.//i[normalize-space()='keyboard_double_arrow_right']]","//button[@title='Extend']"],Insert:["//button[.//i[normalize-space()='add_box']]","//button[@title='Insert']"],Remove:["//button[.//i[normalize-space()='ink_eraser']]","//button[@title='Remove']"],Camera:["//button[.//i[normalize-space()='videocam']]","//button[@title='Camera']"]};function en(e){const t=Ti[e];if(!t)return null;for(const n of t){const o=T(n);if(o)return o}return null}function It(){const e=T("(//button[.//i[normalize-space()='arrow_forward'] and not(@disabled) and not(@aria-disabled='true')])[last()]");return e||T("(//button[.//i[normalize-space()='arrow_forward']])[last()]")}async function Ii(e=6e3){const t=Date.now();for(;Date.now()-t<e;){const n=It();if(n&&!n.disabled&&n.getAttribute("aria-disabled")!=="true")return n;await f(100)}return null}function ki(e){const t=T(`//button[contains(@aria-controls,'${e}')]`);if(!t)return null;let n=t;for(let o=0;n&&o<8;o+=1){const r=T("(.//button[.//i[normalize-space()='arrow_forward']])[last()]",n);if(r)return r;n=n.parentElement}return null}async function Ai(e,t=6e3){const n=Date.now();for(;Date.now()-n<t;){const o=ki(e)||It();if(o&&!o.disabled&&o.getAttribute("aria-disabled")!=="true")return o;await f(100)}return null}function _i(e){return T(`//button[.//div[normalize-space()='${e}']]`)}function Pi(e,t){const n=T(`//button[contains(@aria-controls,'${e}')]`),o=n==null?void 0:n.getAttribute("aria-controls");if(o){const r=T(`//*[@id='${o}']//button[.//div[normalize-space()='${t}']]`);if(r)return r}return _i(t)}function tt(e){return!!T(`//button[contains(@aria-controls,'${e}') and @aria-selected='true']`)}async function Mi(e){const t=T(`//button[contains(@aria-controls,'${e}')]`);return t?tt(e)||(j(t),await f(180),tt(e))||(t.focus(),t.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:!0,cancelable:!0})),t.dispatchEvent(new KeyboardEvent("keyup",{key:"Enter",bubbles:!0,cancelable:!0})),await f(220),tt(e))?!0:(j(t),await f(260),tt(e)):!1}function uo(e,t=[]){return new Promise((n,o)=>{chrome.runtime.sendMessage({action:"executeInMainWorld",funcBody:e,args:t},r=>{chrome.runtime.lastError?o(new Error(chrome.runtime.lastError.message)):r!=null&&r.success?n(r.result):o(new Error((r==null?void 0:r.error)||"executeInMainWorld failed"))})})}const Ci=120;function Ri(e){return uo(`
    var text = args[0];
    var el = document.evaluate(
      "//*[@data-scroll-state]//*[@data-slate-editor='true']",
      document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null
    ).singleNodeValue;
    if (!el) throw new Error('Editor element not found');

    var fiberKey = Object.keys(el).find(function(k) {
      return k.startsWith('__reactFiber') || k.startsWith('__reactInternalInstance');
    });
    if (!fiberKey) throw new Error('No React fiber key on editor element');

    var node = el[fiberKey];
    var slate = null;
    while (node) {
      var p = node.memoizedProps;
      if (p && p.editor && typeof p.editor.insertText === 'function') { slate = p.editor; break; }
      node = node.return;
    }
    if (!slate) throw new Error('Slate editor not found in fiber tree');

    var lastIdx = slate.children.length - 1;
    var lastChild = slate.children[lastIdx];
    var lastOffset = (lastChild && lastChild.children && lastChild.children[0])
      ? (lastChild.children[0].text || '').length : 0;
    slate.select({
      anchor: { path: [0, 0], offset: 0 },
      focus:  { path: [lastIdx, 0], offset: lastOffset }
    });
    slate.insertText(text);
    return true;
  `,[e])}function Li(e){return uo(`
    var text = String(args[0] || '');
    var pasteThreshold = Number(args[1] || 120);

    function wait(ms) {
      return new Promise(function(resolve) { setTimeout(resolve, ms); });
    }

    function findEditorEl() {
      var byScrollState = document.evaluate(
        "//*[@data-scroll-state]//*[@data-slate-editor='true']",
        document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null
      ).singleNodeValue;
      if (byScrollState) return byScrollState;

      var byPlaceholder = document.evaluate(
        "//*[@data-slate-editor='true'][.//*[@data-slate-placeholder='true']]",
        document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null
      ).singleNodeValue;
      if (byPlaceholder) return byPlaceholder;

      var all = document.querySelectorAll('[data-slate-editor="true"]');
      return all[1] || all[0] || null;
    }

    function getSlateEditor(el) {
      var fiberKey = Object.keys(el).find(function(k) {
        return k.startsWith('__reactFiber') || k.startsWith('__reactInternalInstance');
      });
      if (!fiberKey) throw new Error('No React fiber key on editor element');

      var node = el[fiberKey];
      while (node) {
        var p = node.memoizedProps;
        if (p && p.editor && typeof p.editor.insertText === 'function') return p.editor;
        node = node.return;
      }
      throw new Error('Slate editor not found in fiber tree');
    }

    function selectAll(slate) {
      var lastIdx = slate.children.length - 1;
      var lastChild = slate.children[lastIdx];
      var lastOffset = (lastChild && lastChild.children && lastChild.children[0])
        ? (lastChild.children[0].text || '').length
        : 0;
      slate.select({
        anchor: { path: [0, 0], offset: 0 },
        focus:  { path: [lastIdx, 0], offset: lastOffset }
      });
    }

    return (async function() {
      var el = findEditorEl();
      if (!el) throw new Error('Editor element not found');
      var slate = getSlateEditor(el);

      if (text.length > pasteThreshold) {
        // Human-like paste path for long prompts.
        await wait(300 + Math.random() * 600);
        el.focus();
        el.click();
        await wait(120 + Math.random() * 140);
        selectAll(slate);
        await wait(80 + Math.random() * 90);

        try {
          var dt = new DataTransfer();
          dt.setData('text/plain', text);
          dt.setData('text/html', '<span>' + text.replace(/\\n/g, '<br>') + '</span>');
          var pasteEvent = new ClipboardEvent('paste', {
            bubbles: true,
            cancelable: true,
            clipboardData: dt
          });
          el.dispatchEvent(pasteEvent);
          await wait(250 + Math.random() * 220);

          var result = (el.textContent || '').trim();
          var expected = text.trim();
          if (!expected || result === expected || result.includes(expected.substring(0, Math.min(30, expected.length)))) {
            return true;
          }
        } catch (_) {
          // Fall through to direct insert fallback.
        }

        selectAll(slate);
        slate.insertText(text);
        return true;
      }

      // Human-like typing path for shorter prompts.
      await wait(120 + Math.random() * 180);
      el.focus();
      el.click();
      await wait(100 + Math.random() * 120);
      selectAll(slate);
      slate.insertText('');

      for (var i = 0; i < text.length; i++) {
        slate.insertText(text[i]);
        await wait(30 + Math.random() * 95);
      }

      return true;
    })();
  `,[e,Ci])}function tn(e){return Ft?Li(e):Ri(e)}const Le={completion:18e4,scan:3e3};function Oi(){const e=document.querySelectorAll("i");for(const t of e){if(t.textContent.trim()!=="videocam")continue;const n=t.parentElement;if(!n)continue;const o=n.querySelectorAll("*");for(const r of o){if(r===t)continue;const a=r.textContent.trim().match(/^(\d{1,3})%$/);if(a)return parseInt(a[1],10)}}return null}function yt(){return[...document.querySelectorAll(".konvajs-content canvas")].filter(e=>!e.closest("[data-tile-id]"))}function jt(){return[...document.querySelectorAll('[style*="--blur-amount"]')].filter(t=>!t.closest("[data-tile-id]")).some(t=>{const o=(t.getAttribute("style")||"").match(/--blur-amount:\s*([\d.]+)px/i);return o?parseFloat(o[1])>0:!1})}function $i(){return yt().length>0&&!jt()}function Di(){return yt().length>0||!!T("//button[.//i[normalize-space()='history']]")}function qi(){var a;const e=document.querySelector('video[src*="media.getMediaUrlRedirect"], img[src*="media.getMediaUrlRedirect"]'),t=(e==null?void 0:e.closest("div"))||((a=document.querySelector("button video[src], button img[src]"))==null?void 0:a.closest("div"))||null;if(!t)return null;const n=[...t.querySelectorAll("i")];return n.some(l=>l.textContent.trim()==="warning")?[...t.querySelectorAll("a[href]")].some(l=>{const d=l.getAttribute("href")||"";return d.includes("/faq")||d.includes("/policies")||d.includes("policy")})?{type:"POLICY_VIOLATION",label:"Prompt flagged by content policy"}:n.some(l=>l.textContent.trim()==="refresh")?{type:"GENERATION_FAILED",label:"Generation failed — Flow encountered an error"}:{type:"UNKNOWN_ERROR",label:"Generation error detected"}:null}function Se(e,t={}){chrome.runtime.sendMessage({action:"contentEditorMonitoring",status:e,...t}).catch(()=>{})}function qe(){dt&&(clearInterval(dt),dt=null),Yt=null,ut=null}function kt(){return new Promise((e,t)=>{const n=wt(),o=n.length;ut=n.length>0?n[n.length-1].src||n[n.length-1].getAttribute("src"):null;const r=yt(),i=new Set(r);let a=jt();Yt=Date.now(),console.log(`🔍 Content Editor monitor started (pre-submit count: ${o}, last src: ${ut?"exists":"none"})`),Se("processing",{progress:0}),dt=setInterval(()=>{try{const l=Oi();if(l!==null){Se("progress",{progress:l});return}jt()&&(a=!0);const d=wt(),c=d.length,u=c>0?d[c-1].src||d[c-1].getAttribute("src"):null;if(c>o||u&&u.includes("media.getMediaUrlRedirect")&&u!==ut){console.log(`✅ Content Editor generation complete — media nodes ${o} → ${c}`),qe(),setTimeout(()=>{Di()&&Gt(),Se("completed",{target:Be()}),e()},140);return}const m=yt(),s=m.length!==r.length||m.some(E=>!i.has(E));if($i()&&(a||s)){console.log("✅ Content Editor generation complete — image canvas rendered"),qe(),setTimeout(()=>{Gt(),Se("completed",{target:Be()}),e()},140);return}const y=qi();if(y){console.error(`❌ Content Editor generation error: [${y.type}] ${y.label}`),Se("error",{error:y.label,errorType:y.type}),qe(),t(new Error(y.label));return}const v=Date.now()-Yt;if(v>Le.completion){console.error(`❌ Content Editor generation timeout (${Le.completion/1e3}s)`),Se("timeout",{error:`Generation timed out after ${Math.round(v/1e3)}s`}),qe(),t(new Error(`Generation timed out after ${Math.round(v/1e3)}s`));return}if(v>0&&Math.floor(v/1e3)%30<Le.scan/1e3){const E=Math.round((Le.completion-v)/1e3);console.log(`⏳ Content Editor: waiting for generation... ${Math.round(v/1e3)}s elapsed, timeout in ${E}s`)}}catch(l){console.error("❌ Content Editor monitor tick error:",l)}},Le.scan)})}const bn={full:[0,0,1,1],left_half:[0,0,.5,1],right_half:[.5,0,1,1],top_half:[0,0,1,.5],bottom_half:[0,.5,1,1],center:[.25,.25,.75,.75],left_third:[0,0,.33,1],center_third:[.33,0,.67,1],right_third:[.67,0,1,1],top_third:[0,0,1,.33],bottom_third:[0,.67,1,1],top_left:[0,0,.5,.5],top_right:[.5,0,1,.5],bottom_left:[0,.5,.5,1],bottom_right:[.5,.5,1,1]},Ui=8e3,fo=2e4,Mt=4,Ni=2500,Vi=600,zi=850,Fi=1100,Ct=10,nn=1e3;function Yi(){const e=T("(//button[.//i[normalize-space()='select'] and not(@disabled) and not(@aria-disabled='true')])[last()]");return e||T("(//button[.//i[normalize-space()='select']])[last()]")}function wn(e){if(!e)return!1;if(e.getAttribute("aria-pressed")==="true"||e.getAttribute("aria-checked")==="true")return!0;const o=(e.getAttribute("data-state")||"").toLowerCase();return o==="on"||o==="checked"||o==="active"}async function po(e){const t=Yi();if(!t)throw new Error(`Select tool button not found in ${e}`);wn(t)||(t.focus(),await f(100),t.dispatchEvent(new KeyboardEvent("keydown",{key:" ",code:"Space",keyCode:32,bubbles:!0,cancelable:!0})),t.dispatchEvent(new KeyboardEvent("keyup",{key:" ",code:"Space",keyCode:32,bubbles:!0,cancelable:!0})),wn(t)||j(t))}function Gi(){return document.querySelector('input[type="file"][accept*="image"]')}function ji(e){if(!e)return!1;const t=getComputedStyle(e),n=e.getBoundingClientRect();return t.display!=="none"&&t.visibility!=="hidden"&&t.opacity!=="0"&&n.width>6&&n.height>6}function Ki(){const t=[...document.querySelectorAll("button")].filter(n=>n.disabled||n.getAttribute("aria-disabled")==="true"||!ji(n)?!1:[...n.querySelectorAll("i")].some(o=>(o.textContent||"").trim()==="add_2"));return t.length>0?t[t.length-1]:null}function mo(){return[...document.querySelectorAll('[role="dialog"][data-state="open"]')].find(t=>t.querySelector('input[type="text"]'))||null}async function Bi(e=Ui){const t=Date.now();for(;Date.now()-t<e;){const n=mo();if(n)return n;await f(150)}return null}function yn(e,t){const n=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,"value").set;e.focus(),n.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0}))}async function Hi(e,t=fo){const n=Date.now(),o=(e||"").trim().toLowerCase();for(;Date.now()-n<t;){const r=[...document.querySelectorAll('[data-testid="virtuoso-item-list"] img')],i=r.find(l=>(l.getAttribute("alt")||"").trim().toLowerCase()===o);if(i)return i;const a=r.find(l=>(l.getAttribute("alt")||"").toLowerCase().includes(o));if(a)return a;if(r.length>0)return r[0];await f(200)}return null}function Wi(e){return(e==null?void 0:e.closest('button, [role="button"]'))||(e==null?void 0:e.parentElement)||e}async function Xi(e){let t=null;for(let n=1;n<=Mt;n++)try{let o=mo();if(!o){const l=Ki();if(!l)throw new Error("Image library add_2 button not found");if(j(l),o=await Bi(),!o)throw new Error("Image library dialog did not open")}const r=o.querySelector('input[type="text"]');if(!r)throw new Error("Image library search input not found");yn(r,""),await f(120),yn(r,e||""),await f(250);const i=await Hi(e||"",fo);if(!i)throw new Error(`Uploaded image not available in library yet: ${e||"unknown file"}`);await f(Vi);const a=Wi(i);j(a),await f(zi);return}catch(o){t=o,n<Mt&&(console.warn(`⏳ Image library result pending for "${e}" — retry ${n+1}/${Mt}`),await f(Ni))}throw t||new Error(`Uploaded image not available in library yet: ${e||"unknown file"}`)}function Qi(e,t,n="image/jpeg"){if(!e||typeof e!="string")return null;const o=e.split(",");if(o.length<2)return null;const r=o[1],i=atob(r),a=new Uint8Array(i.length);for(let l=0;l<i.length;l++)a[l]=i.charCodeAt(l);return new File([a],t||`upload_${Date.now()}.jpg`,{type:n})}async function Zi(e){const t=(e||[]).filter(i=>i&&typeof i.data=="string"&&i.data.startsWith("data:"));t.length>Ct&&console.warn(`⚠️ Image edit upload capped at ${Ct}; received ${t.length}`);const n=t.slice(0,Ct);if(n.length===0)return;const o=Gi();if(!o)throw new Error("Image upload input not found in image edit mode");const r=new DataTransfer;for(let i=0;i<n.length;i++){const a=n[i],l=Qi(a.data,a.name||`upload_${i+1}.jpg`,a.mimeType||"image/jpeg");if(!l)throw new Error(`Failed to prepare upload file: ${a.name||`upload_${i+1}`}`);r.items.add(l)}o.files=r.files,o.dispatchEvent(new Event("input",{bubbles:!0})),o.dispatchEvent(new Event("change",{bubbles:!0}));for(const i of n)await Xi(i.name||"")}function Ji(){const e=[...document.querySelectorAll(".konvajs-content canvas")].filter(o=>!o.closest("[data-tile-id]")),t=[...document.querySelectorAll("canvas")].filter(o=>!o.closest("[data-tile-id]")),n=[e,t];for(const o of n){const r=o.find(i=>{const a=getComputedStyle(i),l=i.getBoundingClientRect();return a.display!=="none"&&a.visibility!=="hidden"&&a.pointerEvents!=="none"&&l.width>4&&l.height>4});if(r)return r}return null}async function ea(e=5e3){const t=Date.now();for(;Date.now()-t<e;){const n=Ji();if(n)return n;await f(100)}throw new Error("Remove selection canvas not found (timed out waiting for it to appear)")}async function go(e){const t=bn[e]||bn.full,[n,o,r,i]=t,a=await ea(),l=a.getBoundingClientRect(),d=l.left+l.width*n,c=l.top+l.height*o,u=l.left+l.width*r,m=l.top+l.height*i;function s(E,P,V){a.dispatchEvent(new PointerEvent(E,{bubbles:!0,cancelable:!0,pointerId:1,pointerType:"mouse",isPrimary:!0,clientX:P,clientY:V,buttons:E==="pointerup"?0:1,button:0}))}function y(E,P,V){a.dispatchEvent(new MouseEvent(E,{bubbles:!0,cancelable:!0,clientX:P,clientY:V,buttons:E==="mouseup"?0:1,button:0}))}s("pointermove",d,c),s("pointerdown",d,c),y("mousemove",d,c),y("mousedown",d,c),await f(50);const v=10;for(let E=1;E<=v;E++){const P=d+(u-d)*(E/v),V=c+(m-c)*(E/v);s("pointermove",P,V),y("mousemove",P,V),await f(20)}s("pointerup",u,m),y("mouseup",u,m),y("click",u,m)}async function ta(e,t){const n=en("Remove");if(!n)throw new Error('"Remove" button not found — is a tile selected?');n.click(),await f(700),await po("Remove panel"),await go(e||"full"),await f(300),await tn(t),await f(nn);const o=It();if(!o)throw new Error("Submit button not found for Remove task");o.click(),await f(800),await kt()}async function En(e,t){const n=en(e);if(!n)throw new Error(`"${e}" button not found — is a tile selected?`);n.click(),await f(600),await tn(t),await f(nn);const o=It();if(!o)throw new Error(`Submit button not found for "${e}" task`);o.click(),await f(800),await kt()}async function na(e,t="",n=[]){Array.isArray(n)&&n.length>0&&(await Zi(n),await f(Fi)),t&&(await po("image edit mode"),await go(t||"full"),await f(250)),await tn(e),await f(nn);const o=await Ii(6e3);if(!o)throw new Error("Submit button not ready for image edit task");j(o),await f(800),await kt()}async function oa(e,t){const n=["Dolly in","Dolly out","Orbit left","Orbit right","Orbit up","Orbit low","Dolly in zoom out","Dolly out zoom in"],r=["Center","Left","Right","High","Low","Closer","Further"].includes(t)?"position":n.includes(t)?"motion":e==="position"?"position":"motion",i=en("Camera");if(!i)throw new Error('"Camera" button not found — is a tile selected?');i.click(),await f(700);const a=r==="motion"?"CAMERA_MOTION":"CAMERA_POSITION";if(!await Mi(a))throw new Error(`Camera tab "${a}" did not become active`);const d=Pi(a,t);if(!d)throw new Error(`Camera option "${t}" not found in DOM`);d.scrollIntoView({block:"center",inline:"center"}),j(d),await f(250);const c=await Ai(a,6e3);if(!c)throw new Error("Submit button not ready for Camera task");j(c),await f(800),await kt()}const ho=/labs\.google\/fx(?:\/[a-z]{2}(?:-[a-z]{2,})?)?\/tools\/flow\/project\/[\w-]+\/edit\/[\w-]+/i;function bo(){return ho.test(window.location.href)}function ra(){const e=window.location.href;return/labs\.google\/fx(?:\/[a-z]{2}(?:-[a-z]{2,})?)?\/tools\/flow\/project\/[\w-]+/i.test(e)&&!ho.test(e)}function Oe(){if(bo()){const e=Be(),t=e?`${e.kind}:${e.src}`:null;(Ee!=="edit"||t!==et)&&(Ee="edit",et=t,chrome.runtime.sendMessage({action:"contentEditorTargetChanged",target:e}).catch(()=>{}))}else if(ra()){const e=yo(),t=e.map(n=>`${n.tileId}:${n.kind}:${n.src}`).join("|");(Ee!=="project"||t!==mn)&&(Ee="project",mn=t,et=null,chrome.runtime.sendMessage({action:"contentEditorProjectTiles",tiles:e}).catch(()=>{}))}else Ee!=="other"&&(Ee="other",et=null,chrome.runtime.sendMessage({action:"contentEditorTargetChanged",target:null}).catch(()=>{}))}function wo(){if(Pt)return;Pt=new MutationObserver(Oe),Pt.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["src"]});const e=history.pushState.bind(history),t=history.replaceState.bind(history);history.pushState=function(...n){e(...n),Oe()},history.replaceState=function(...n){t(...n),Oe()},window.addEventListener("popstate",Oe),Oe()}function yo(){const e=document.querySelectorAll("[data-tile-id]"),t=[],n=new Set;return e.forEach(o=>{var c;if((c=o.parentElement)!=null&&c.closest("[data-tile-id]"))return;const r=o.getAttribute("data-tile-id");if(!r||n.has(r))return;n.add(r);const i=o.querySelector('video[src*="media.getMediaUrlRedirect"], img[src*="media.getMediaUrlRedirect"]');if(!i)return;const a=i.src||i.getAttribute("src")||"",l=i.tagName==="IMG"?"image":"video";let d="";try{d=new URL(a,window.location.origin).searchParams.get("name")||""}catch{d=a}t.push({tileId:r,src:a,name:d,kind:l})}),t}function ia(e){const t=document.querySelector(`[data-tile-id="${e}"]`);if(!t)return!1;const n=t.querySelector('a[href*="/edit/"]');if(n)return j(n),!0;const o=t.querySelector("button");if(o)return j(o),!0;const r=t.querySelector('[role="button"]');return r?(j(r),!0):(j(t),!0)}function aa(e){var o;const t=e.findIndex(r=>(r==null?void 0:r.type)==="extend");if(t===-1)return{valid:!0};const n=e.findIndex((r,i)=>i>t&&(r==null?void 0:r.type)!=="extend");return n===-1?{valid:!0}:{valid:!1,invalidIndex:n,invalidType:((o=e[n])==null?void 0:o.type)||"unknown"}}async function sa(e,t,n={}){if(lt){console.warn("⚠️ Content Editor already running");return}if(!bo())throw new Error("Not on a Flow project edit page. Open a media project in Flow first.");const o=aa(e||[]);if(!o.valid)throw new Error(`Invalid sequence: task ${o.invalidIndex+1} is "${o.invalidType}" after an Extend task. In Flow, once Extend is used, only Extend remains available. Move Insert/Remove/Camera before Extend.`);lt=!0,ct=!1,Ft=!0,console.log(`🎬 Content Editor: starting ${e.length} task(s) [stealth=${Ft}]`);for(let r=0;r<e.length;r++){if(ct){console.log("🛑 Content Editor: stopped by user");break}const i=e[r];t(i.id,"running");try{if(i.type==="extend")await En("Extend",i.prompt||"");else if(i.type==="insert")await En("Insert",i.prompt||"");else if(i.type==="remove")await ta(i.removeZone||"full",i.prompt||"");else if(i.type==="camera")await oa(i.cameraSubType||"motion",i.cameraOption||"");else if(i.type==="image_edit"){const a=i.imageUseSelection?i.removeZone||"full":"";await na(i.prompt||"",a,i.imageUploads||[])}else throw new Error(`Unknown task type: ${i.type}`);t(i.id,"done"),console.log(`✅ Content Editor task ${r+1}/${e.length} done: ${i.type}`),r<e.length-1&&!ct&&await f(1200)}catch(a){console.error(`❌ Content Editor task ${r+1} failed:`,a.message),t(i.id,"error",a.message)}}lt=!1,console.log("✅ Content Editor: sequence complete")}function la(){ct=!0,qe()}function ca(){return lt}const da=Object.freeze(Object.defineProperty({__proto__:null,clickProjectTile:ia,getProjectTiles:yo,getTargetMediaSrc:Be,getTargetVideoSrc:vi,initTargetWatcher:wo,isEditorRunning:ca,runEditorSequence:sa,stopEditorSequence:la},Symbol.toStringTag,{value:"Module"}));No(ye);tr(ye);ar(ye,ie);gr(ye);Fn({getState:ye,setState:ie,getSelectors:()=>Cn,eventBus:He,stateManager:xt});Lr({getState:ye,setState:ie,eventBus:He,monitoring:Wn,stateManager:xt});qr({stateManager:xt,eventBus:He,monitoring:Wn});Fr(xt,He);wo();vn(He,yi,da);console.log("✅ Flow Automation bootstrap complete — all modules wired");console.log("📦 Layers: core | interactions (+ imageUploader + contentEditorAutomation) | workflow | ui (+ contentDownloadManager)");
