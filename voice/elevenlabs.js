/* @elevenlabs/client 1.39.2, bundled for Churned with tools/voice/build.mjs. Copyright ElevenLabs, MIT License. See LICENSE.txt.
   No key lives here or anywhere else in Churned. The public assistant only answers from Churned's own web address. */
(()=>{var P=class{queue=[];outgoingQueue=[];disconnectionDetails=null;onDisconnectCallback=null;onMessageCallback=null;onModeChangeCallback=null;onDebug;onOutgoingMessageCallback=null;constructor(e={}){this.onDebug=e.onDebug}debug(e){this.onDebug&&this.onDebug(e)}onMessage(e){this.onMessageCallback=e;let t=this.queue;this.queue=[],t.length>0&&queueMicrotask(()=>{t.forEach(e)})}onDisconnect(e){this.onDisconnectCallback=e;let t=this.disconnectionDetails;t&&queueMicrotask(()=>{e(t)})}onModeChange(e){this.onModeChangeCallback=e}onOutgoingMessage(e){this.onOutgoingMessageCallback=e;let t=this.outgoingQueue;this.outgoingQueue=[],t.length>0&&queueMicrotask(()=>{t.forEach(e)})}updateMode(e){this.onModeChangeCallback?.(e)}disconnect(e){this.disconnectionDetails||(this.disconnectionDetails=e,this.onDisconnectCallback?.(e))}handleMessage(e){this.onMessageCallback?this.onMessageCallback(e):this.queue.push(e)}handleOutgoingMessage(e){this.onOutgoingMessageCallback?this.onOutgoingMessageCallback(e):this.outgoingQueue.push(e)}};function x(o){let[e,t]=o.split("_");if(!["pcm","ulaw"].includes(e))throw new Error(`Invalid format: ${o}`);let n=Number.parseInt(t);if(Number.isNaN(n))throw new Error(`Invalid sample rate: ${t}`);return{format:e,sampleRate:n}}function S(o){return o!=null&&typeof o=="object"&&!Array.isArray(o)}function fe(o,e="Expected a JSON object"){if(!S(o))throw new Error(e)}async function q(o){try{let e=await o.json();if(!S(e))return o.statusText||"Unknown error";let t=e.detail,n=S(t)?t.message:t;if(typeof n=="string")return n}catch(e){console.warn("Failed to parse API error response as JSON:",e)}return o.statusText||"Unknown error"}var D=class extends Error{closeCode;closeReason;constructor(e,t){super(e),this.name="SessionConnectionError",this.closeCode=t?.closeCode,this.closeReason=t?.closeReason}};var ge="1.39.2";var C=Object.freeze({name:"js_sdk",version:ge});function O(o){return!!o.type}var H=class{},f={},v={Kind:{},Source:{}},F={},k={};function _e(){throw new Error("WebRTC is not included in this build")}var ie="conversation_initiation_client_data",et=!1;function j(o){let e={type:ie};if(o.overrides){let n=o.overrides.turn;e.conversation_config_override={agent:{prompt:o.overrides.agent?.prompt,first_message:o.overrides.agent?.firstMessage,language:o.overrides.agent?.language,max_conversation_duration_message:o.overrides.agent?.maxConversationDurationMessage},tts:{voice_id:o.overrides.tts?.voiceId,...o.overrides.tts?.modelId!==void 0?{model_id:o.overrides.tts.modelId}:{},speed:o.overrides.tts?.speed,stability:o.overrides.tts?.stability,similarity_boost:o.overrides.tts?.similarityBoost,clone_strength:o.overrides.tts?.cloneStrength,pronunciation_dictionary_locators:o.overrides.tts?.pronunciationDictionaryLocators,supported_voices:o.overrides.tts?.supportedVoices},...o.overrides.asr?.keywords!==void 0?{asr:{keywords:o.overrides.asr.keywords}}:{},conversation:{text_only:o.overrides.conversation?.textOnly,max_duration_seconds:o.overrides.conversation?.maxDurationSeconds},...n!==void 0?{turn:{...n.softTimeoutConfig!==void 0?{soft_timeout_config:{message:n.softTimeoutConfig.message,additional_soft_timeout_messages:n.softTimeoutConfig.additionalSoftTimeoutMessages}}:{},noisy_environment_message:n.noisyEnvironmentMessage}}:{}}}o.branchId!==void 0&&(e.branch_id=o.branchId),o.environment!==void 0&&(e.environment=o.environment),o.startingWorkflowNodeId!==void 0&&(e.starting_workflow_node_id=o.startingWorkflowNodeId),o.procedureIds!==void 0&&(e.procedure_ids=o.procedureIds),o.startProcedureIds!==void 0&&(e.start_procedure_ids=o.startProcedureIds),o.customLlmExtraBody&&(e.custom_llm_extra_body=o.customLlmExtraBody),o.dynamicVariables&&(e.dynamic_variables=o.dynamicVariables),o.userId&&(e.user_id=o.userId),e.source_info={source:C.name,version:C.version},o.toolMockConfig&&(e.tool_mock_config={mocking_strategy:o.toolMockConfig.mockingStrategy,mocked_tool_names:o.toolMockConfig.mockedToolNames,fallback_strategy:o.toolMockConfig.fallbackStrategy}),et&&(e.avatar_video=!0);let{avatarAspectRatio:t}=o;return t&&(e.avatar_aspect_ratio=t),e}function L(o){let e=new Uint8Array(o);return btoa(String.fromCharCode(...e))}function ve(o){let e=atob(o),t=e.length,n=new Uint8Array(t);for(let r=0;r<t;r++)n[r]=e.charCodeAt(r);return n.buffer}var U={getVolume:()=>0,getByteFrequencyData:()=>{}},tt=100,ot=8e3;function se(o,e,t){let n=o.length,r=t/2/n,i=Math.floor(tt/r),s=Math.min(Math.ceil(ot/r),n),a=s-i,c=e.length;for(let l=0;l<c;l++){let u=l/c*a,d=i+Math.floor(u),h=Math.min(d+1,s-1),p=u-Math.floor(u);e[l]=Math.round(o[d]*(1-p)+o[h]*p)}}var ye;function Se(o){ye=o}function we(){return ye?.()??null}var nt="wss://livekit.rtc.elevenlabs.io",rt="https://api.elevenlabs.io",it=.01;function ae(o,e){try{let t=JSON.parse(o.metadata??"null");return S(t)&&S(t.avatar)&&t.avatar.participant_identity===e.identity}catch{return!1}}var st=new Set([k.CLIENT_INITIATED,k.PARTICIPANT_REMOVED,k.ROOM_DELETED,k.ROOM_CLOSED]);function at(o){return o.replace(/^wss:\/\//,"https://")}var ct=3e4,Ae=({identity:o})=>o.includes("agent");function lt(o,e=ct){return new Promise((t,n)=>{if(o.state===F.Disconnected){n(new Error("Disconnected while waiting for agent to join"));return}if([...o.remoteParticipants.values()].some(Ae)){t();return}let r=()=>{clearTimeout(a),o.off(f.ParticipantConnected,i),o.off(f.Disconnected,s)},i=c=>{Ae(c)&&(r(),t())},s=()=>{r(),n(new Error("Disconnected while waiting for agent to join"))},a=setTimeout(()=>{r(),n(new Error("Timeout waiting for agent to join the room"))},e);o.on(f.ParticipantConnected,i),o.on(f.Disconnected,s)})}var T=class o extends P{conversationId;inputFormat;outputFormat;room;isConnected=!1;audioEventId=1;outputDeviceId=null;audioAdapter;workletPaths;inputAnalyser=void 0;inputVolumeProvider=U;outputAnalyser=void 0;outputVolumeProvider=U;agentAudioTrack=null;avatarAudioTrack=null;capturedTrack=null;voice="agent";avatarVideoTrack=null;avatarVideoTrackListeners=new Set;_isMuted=!1;input={close:async()=>{if(this.isConnected)try{this.room.localParticipant.audioTrackPublications.forEach(e=>{e.track&&e.track.stop()})}catch(e){console.warn("Error stopping local tracks:",e)}},setDevice:async e=>{if(e?.sampleRate!==void 0||e?.format!==void 0||e?.preferHeadphonesForIosDevices!==void 0)throw new Error("WebRTC input device does not support sampleRate, format, or preferHeadphonesForIosDevices options");let t=e?.inputDeviceId;t&&await this.setAudioInputDevice(t)},setMuted:async e=>{if(!this.isConnected||!this.room.localParticipant){console.warn("Cannot set microphone muted: room not connected or no local participant");return}this._isMuted=e;let t=this.room.localParticipant.getTrackPublication(v.Source.Microphone);if(t?.track)try{e?await t.track.mute():await t.track.unmute()}catch{await this.room.localParticipant.setMicrophoneEnabled(!e)}else await this.room.localParticipant.setMicrophoneEnabled(!e);if(!e){let n=this.room.localParticipant.getTrackPublication(v.Source.Microphone)?.track;n&&this.setupInputAnalyser(n.mediaStreamTrack)}},isMuted:()=>this._isMuted,getAnalyser:()=>this.inputAnalyser,getVolume:()=>this._isMuted?0:this.inputVolumeProvider.getVolume(),getByteFrequencyData:e=>{if(this._isMuted){e.fill(0);return}this.inputVolumeProvider.getByteFrequencyData(e)}};output={close:async()=>{},setDevice:async e=>{if(e?.sampleRate!==void 0||e?.format!==void 0)throw new Error("WebRTC output device does not support sampleRate or format options");let t=e?.outputDeviceId;t&&await this.setAudioOutputDevice(t)},setVolume:e=>{this.setAudioVolume(e)},interrupt:e=>{},getAnalyser:()=>this.outputAnalyser,getVolume:()=>this.outputVolumeProvider.getVolume(),getByteFrequencyData:e=>{this.outputVolumeProvider.getByteFrequencyData(e)}};constructor(e,t,n,r,i={}){super(i),this.room=e,this.conversationId=t,this.inputFormat=n,this.outputFormat=r,this.audioAdapter=we(),this.workletPaths=i.workletPaths,this.setupRoomEventListeners()}static async create(e){let t;if("conversationToken"in e&&e.conversationToken)t=e.conversationToken;else if("agentId"in e&&e.agentId)try{let{name:s,version:a}=C,c=e.origin??rt,u=`${at(c)}/v1/convai/conversation/token?agent_id=${e.agentId}&source=${s}&version=${a}`;e.environment&&(u+=`&environment=${encodeURIComponent(e.environment)}`);let d=await fetch(u);if(!d.ok){let p=await q(d);throw new Error(`ElevenLabs API returned ${d.status} ${p}`)}let h=await d.json();if(!S(h)||typeof h.token!="string")throw new Error("No conversation token received from API");if(t=h.token,!t)throw new Error("No conversation token received from API")}catch(s){let a=s instanceof Error?s.message:String(s);throw s instanceof Error&&s.message.includes("401")&&(a="Your agent has authentication enabled, but no signed URL or conversation token was provided."),new Error(`Failed to fetch conversation token for agent ${e.agentId}: ${a}`)}else throw new Error("Either conversationToken or agentId is required for WebRTC connection");let n=e.webRtc?.singlePeerConnection,r=new H(n===void 0?void 0:{singlePeerConnection:n}),i;try{let s=`room_${Date.now()}`,a=x("pcm_48000"),c=x("pcm_48000"),l=new o(r,s,a,c,e);i=l;let u=e.livekitUrl||nt,d=e.textOnly?Promise.resolve():new Promise((g,m)=>{r.once(f.SignalConnected,()=>{l.enableMicrophone(e.inputDeviceId).then(()=>g()).catch(m)})}),h=e.webRtc?.iceTransportPolicy;await r.connect(u,t,{rtcConfig:h?{iceTransportPolicy:h}:void 0}),await new Promise(g=>{if(l.isConnected)g();else{let m=()=>{r.off(f.Connected,m),g()};r.on(f.Connected,m)}}),await d;let p=r.localParticipant.getTrackPublication(v.Source.Microphone)?.track;p&&l.setupInputAnalyser(p.mediaStreamTrack),r.name&&(l.conversationId=r.name.match(/(conv_[a-zA-Z0-9]+)/)?.[0]||r.name),e.webRtc?.waitForAgent!==!1&&await lt(r);let _=j(e);return l.debug({type:ie,message:_}),await l.sendRequiredMessage(_),l}catch(s){throw i?.releaseAudioResources(),await r.disconnect(),s}}setupRoomEventListeners(){this.room.on(f.Connected,()=>{this.isConnected=!0}),this.room.on(f.Disconnected,e=>{this.isConnected=!1;let t={type:"close",reason:e?.toString()};this.disconnect(st.has(e)?{reason:"agent",context:t}:{reason:"error",message:`LiveKit room disconnected: ${k[e??k.UNKNOWN_REASON]}`,context:t})}),this.room.on(f.ConnectionStateChanged,e=>{e===F.Disconnected&&(this.isConnected=!1,this.disconnect({reason:"error",message:`LiveKit connection state changed to ${e}`,context:{type:"connection_state_changed"}}))}),this.room.on(f.DataReceived,(e,t)=>{try{let n=JSON.parse(new TextDecoder().decode(e));if(n.type==="audio"){O(n)&&this.handleMessage(n);return}O(n)?this.handleMessage(n):console.warn("Invalid socket event received:",n)}catch(n){console.warn("Failed to parse incoming data message:",n),console.warn("Raw payload:",new TextDecoder().decode(e))}}),this.room.on(f.TrackSubscribed,async(e,t,n)=>{let r=ae(this.room,n);r&&e.kind===v.Kind.Video?this.setAvatarVideoTrack(e.mediaStreamTrack):r&&e.kind===v.Kind.Audio?(this.avatarAudioTrack=e,await this.playRemoteAudio(this.avatarAudioTrack)):e.kind===v.Kind.Audio&&n.identity.includes("agent")&&(this.agentAudioTrack=e,await this.playRemoteAudio(this.agentAudioTrack))}),this.room.on(f.TrackUnsubscribed,e=>{e.mediaStreamTrack===this.avatarVideoTrack&&this.setAvatarVideoTrack(null),e===this.agentAudioTrack&&(this.agentAudioTrack=null),e===this.avatarAudioTrack&&(this.avatarAudioTrack=null,this.voice="agent"),e===this.capturedTrack&&(this.capturedTrack=null),this.syncCapture()}),this.room.on(f.ActiveSpeakersChanged,async e=>{let t=e[0];if(t&&ae(this.room,t))this.voice="avatar";else if(t?.identity.startsWith("agent"))this.voice="agent";else{this.updateMode("listening");return}this.updateMode("speaking"),await this.syncCapture()}),this.room.on(f.ParticipantDisconnected,e=>{ae(this.room,e)?this.updateMode("listening"):e.identity?.startsWith("agent")&&queueMicrotask(()=>{let t=this.room.state;this.disconnect(t===F.Connected?{reason:"agent",context:{type:"close",reason:"agent disconnected"}}:{reason:"error",message:`LiveKit connection state changed to ${t}`,context:{type:"connection_state_changed"}})})})}async playRemoteAudio(e){this.audioAdapter&&(await this.audioAdapter.attachRemoteTrack(e,this.outputDeviceId),await this.syncCapture(),this.onDebug?.({type:"audio_element_ready"}))}async syncCapture(){let e=this.voice==="avatar"?this.avatarAudioTrack:this.agentAudioTrack;!e||e===this.capturedTrack||(this.capturedTrack=e,await this.setupAudioCapture(e))}setAvatarVideoTrack(e){e!==this.avatarVideoTrack&&(this.avatarVideoTrack=e,this.avatarVideoTrackListeners.forEach(t=>t(e)))}onAvatarVideoTrack(e){return this.avatarVideoTrackListeners.add(e),e(this.avatarVideoTrack),()=>{this.avatarVideoTrackListeners.delete(e)}}close(){if(this.isConnected){this.isConnected=!1;try{this.room.localParticipant.audioTrackPublications.forEach(e=>{e.track&&e.track.stop()})}catch(e){console.warn("Error stopping local tracks:",e)}this.releaseAudioResources(),this.room.disconnect()}}releaseAudioResources(){this.audioAdapter?.cleanup(),this.inputAnalyser=void 0,this.outputAnalyser=void 0,this.inputVolumeProvider=U,this.outputVolumeProvider=U,this.agentAudioTrack=null,this.avatarAudioTrack=null,this.capturedTrack=null,this.setAvatarVideoTrack(null)}async sendMessage(e){if(!this.isConnected||!this.room.localParticipant){console.warn("Cannot send message: room not connected or no local participant");return}if(!("user_audio_chunk"in e)){this.handleOutgoingMessage(e);try{await this.publishMessage(e)}catch(t){this.debug({type:"send_message_error",message:{message:e,error:t}}),console.error("Failed to send message via WebRTC:",t)}}}async sendRequiredMessage(e){if(!this.isConnected||!this.room.localParticipant)throw new Error("Cannot send message: room not connected or no local participant");this.handleOutgoingMessage(e),await this.publishMessage(e)}async publishMessage(e){let n=new TextEncoder().encode(JSON.stringify(e));await this.room.localParticipant.publishData(n,{reliable:!0})}getRoom(){return this.room}setupInputAnalyser(e){if(this.audioAdapter)try{let t=this.audioAdapter.setupInputAnalysis(e);this.inputVolumeProvider=t.volumeProvider,this.inputAnalyser=t.analyser}catch(t){console.warn("[ConversationalAI] Failed to set up input volume analyser:",t)}}setInputVolumeProvider(e){this.inputVolumeProvider=e}setOutputVolumeProvider(e){this.outputVolumeProvider=e}async setupAudioCapture(e){if(this.audioAdapter)try{let t=(r,i)=>{if(i>it){let s=L(r),a=this.audioEventId++;this.handleMessage({type:"audio",audio_event:{audio_base_64:s,event_id:a}})}},n=await this.audioAdapter.setupOutputAnalysis(e,this.outputFormat,t,this.workletPaths);this.outputVolumeProvider=n.volumeProvider,this.outputAnalyser=n.analyser}catch(t){console.warn("Failed to set up audio capture:",t)}}setAudioVolume(e){this.audioAdapter?.setVolume(e)}async setAudioOutputDevice(e){if(!this.audioAdapter)throw new Error("Cannot set output device: no audio adapter available on this platform");await this.audioAdapter.setOutputDevice(e),this.outputDeviceId=e}async setAudioInputDevice(e){if(!this.isConnected||!this.room.localParticipant)throw new Error("Cannot change input device: room not connected or no local participant");let t=await this.createMicrophoneTrack(e);if(!this.isConnected||!this.room.localParticipant)throw t.stop(),new Error("Cannot change input device: room not connected or no local participant");try{let n=this.room.localParticipant.getTrackPublication(v.Source.Microphone);if(n?.track&&await this.room.localParticipant.unpublishTrack(n.track),this._isMuted&&await t.mute(),!this.isConnected||!this.room.localParticipant)throw new Error("Cannot change input device: room not connected or no local participant");if(await this.room.localParticipant.publishTrack(t,{name:"microphone",source:v.Source.Microphone}),!this.isConnected||!this.room.localParticipant)throw t.stop(),new Error("Cannot change input device: room not connected or no local participant")}catch(n){this.isConnected&&console.error("Failed to change input device:",n);let r=this.room.localParticipant.getTrackPublication(v.Source.Microphone);if(r?.track!==t&&t.stop(),!r?.track&&this.isConnected)try{await this.room.localParticipant.setMicrophoneEnabled(!this._isMuted);let i=this.room.localParticipant.getTrackPublication(v.Source.Microphone)?.track;i&&this.setupInputAnalyser(i.mediaStreamTrack)}catch(i){console.error("Failed to recover microphone after device switch error:",i)}throw n}this.setupInputAnalyser(t.mediaStreamTrack)}async enableMicrophone(e){if(!e){await this.room.localParticipant.setMicrophoneEnabled(!0);return}let t=await this.createMicrophoneTrack(e);if(this.room.state===F.Disconnected||!this.room.localParticipant)throw t.stop(),new Error("Cannot change input device: room not connected or no local participant");try{await this.room.localParticipant.publishTrack(t,{name:"microphone",source:v.Source.Microphone})}catch(n){throw t.stop(),n}}createMicrophoneTrack(e){return _e({deviceId:{exact:e},echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:{ideal:1}})}};var ut='Import the platform-specific entry point (e.g. @elevenlabs/client via the "browser" export).',dt=ut;function ce(o){return new Error(`No ${o} registered. ${dt}`)}var le;function Ce(o){le=o}function ke(){if(le)return le;throw ce("voice session setup strategy")}function Te(o){if(!(o instanceof T))throw new Error(`setupWebRTCSession requires a WebRTCConnection. Received: ${o?.constructor?.name??typeof o}`);return{connection:o,input:o.input,output:o.output,playbackEventTarget:null,detach:async()=>{}}}var G=new Map;function pt(o,e){return e?`${o} ${e}`:o}async function ht({worklet:o,name:e,key:t,sourceCode:n,path:r}){let i=G.get(t);if(i)return o.addModule(i);if(r)try{await o.addModule(r),G.set(t,r);return}catch(c){throw new Error(`Failed to load the ${e} worklet module from path: ${r}. Error: ${c}`)}let s=new Blob([n],{type:"application/javascript"}),a=URL.createObjectURL(s);try{await o.addModule(a),G.set(t,a);return}catch{URL.revokeObjectURL(a)}try{let l=`data:application/javascript;base64,${btoa(n)}`;await o.addModule(l),G.set(t,l)}catch{throw new Error(`Failed to load the ${e} worklet module. Make sure the browser supports AudioWorklets. If you are using a strict CSP, you may need to self-host the worklet files.`)}}function N(o,e,t){let n=`${o}@${e}`;return async(r,i,s)=>{await ht({worklet:r.audioWorklet,name:o,key:pt(n,i),sourceCode:t,path:i});try{return new AudioWorkletNode(r,n,s)}catch(a){throw i?new Error(`The ${o} worklet loaded from ${i} does not match this version of @elevenlabs/client: it did not register the "${n}" processor. Serve the copy of @elevenlabs/client/worklets/${o}.js from the installed version of the package.`,{cause:a}):a}}}var be=N("audioConcatProcessor","e5742d9d56cdbf62",`/*
 * ulaw decoding logic taken from the wavefile library
 * https://github.com/rochars/wavefile/blob/master/lib/codecs/mulaw.js
 * USED BY @elevenlabs/client
 */

const decodeTable = [0, 132, 396, 924, 1980, 4092, 8316, 16764];

function decodeSample(muLawSample) {
  let sign;
  let exponent;
  let mantissa;
  let sample;
  muLawSample = ~muLawSample;
  sign = muLawSample & 0x80;
  exponent = (muLawSample >> 4) & 0x07;
  mantissa = muLawSample & 0x0f;
  sample = decodeTable[exponent] + (mantissa << (exponent + 3));
  if (sign !== 0) sample = -sample;

  return sample;
}

class AudioConcatProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buffers = []; // Initialize an empty buffer
    this.cursor = 0;
    this.currentBuffer = null;
    this.wasInterrupted = false;
    this.finished = false;

    this.port.onmessage = ({ data }) => {
      switch (data.type) {
        case "setFormat":
          // A second resampler could finish last and replace the first with the wrong rate
          if (this.format !== undefined) {
            throw new Error("setFormat can only be sent once");
          }
          this.format = data.format;
          if (sampleRate !== data.sampleRate) {
            this.createResampler(data.sampleRate).then(
              () => this.port.postMessage({ type: "resampler_ready" }),
              error =>
                this.port.postMessage({
                  type: "resampler_error",
                  message:
                    error instanceof Error ? error.message : String(error),
                })
            );
          }
          break;
        case "buffer":
          this.wasInterrupted = false;
          this.buffers.push({
            samples:
              this.format === "ulaw"
                ? new Uint8Array(data.buffer)
                : new Int16Array(data.buffer),
            chunkId: data.chunkId,
          });
          break;
        case "interrupt":
          this.wasInterrupted = true;
          break;
        case "clearInterrupted":
          if (this.wasInterrupted) {
            this.wasInterrupted = false;
            this.buffers = [];
            this.currentBuffer = null;
          }
      }
    };
  }
  async createResampler(inputSampleRate) {
    if (!globalThis.LibSampleRate) {
      throw new Error("libsamplerate is not loaded");
    }
    this.resampler = await globalThis.LibSampleRate.create(
      1,
      inputSampleRate,
      sampleRate
    );
  }
  process(_, outputs) {
    let finished = false;
    const output = outputs[0][0];
    for (let i = 0; i < output.length; i++) {
      if (!this.currentBuffer) {
        if (this.buffers.length === 0) {
          finished = true;
          break;
        }
        const { samples, chunkId } = this.buffers.shift();
        this.currentBuffer = samples;
        if (chunkId !== undefined) {
          this.port.postMessage({ type: "chunk_start", chunkId });
        }
        if (this.resampler) {
          this.currentBuffer = this.resampler.full(this.currentBuffer);
        }
        this.cursor = 0;
      }

      let value = this.currentBuffer[this.cursor];
      if (this.format === "ulaw") {
        value = decodeSample(value);
      }
      output[i] = value / 32768;
      this.cursor++;

      if (this.cursor >= this.currentBuffer.length) {
        this.currentBuffer = null;
      }
    }

    if (this.finished !== finished) {
      this.finished = finished;
      this.port.postMessage({ type: "process", finished });
    }

    return true; // Continue processing
  }
}

registerProcessor("audioConcatProcessor@e5742d9d56cdbf62", AudioConcatProcessor);
`);var mt="https://cdn.jsdelivr.net/npm/@alexanderolsen/libsamplerate-js@2.1.2/dist/libsamplerate.worklet.js";async function K(o,e){let t=e||mt;await o.audioWorklet.addModule(t)}function b(o){try{o.disconnect()}catch(e){if(!ft(e))throw e}}function ft(o){return typeof o=="object"&&o!==null&&"name"in o&&o.name==="InvalidAccessError"}function Ee(o){if(o.length===0)return 0;let e=0;for(let t=0;t<o.length;t++)e+=o[t]/255;return e/=o.length,e<0?0:e>1?1:e}function E(o,e){let t=o.frequencyBinCount,n,r;return{getVolume(){return n??=new Uint8Array(t),r??=new Uint8Array(t),o.getByteFrequencyData(n),se(n,r,e),Ee(r)},getByteFrequencyData(i){n??=new Uint8Array(t),o.getByteFrequencyData(n),se(n,i,e)}}}function y(){return["iPad Simulator","iPhone Simulator","iPod Simulator","iPad","iPhone","iPod"].includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in document}function Ie(){return/android/i.test(navigator.userAgent)}function z(o){return new Promise((e,t)=>{let n=({data:r})=>{r.type==="resampler_ready"?(o.port.removeEventListener("message",n),e()):r.type==="resampler_error"&&(o.port.removeEventListener("message",n),t(new Error(`Failed to create audio resampler: ${r.message}`)))};o.port.addEventListener("message",n),o.port.start()})}var gt=150;function _t({sampleRate:o,format:e,worklet:t,audioElement:n}){if(!y())return;let i=Math.floor(o*100/1e3),s=e==="ulaw"?new Uint8Array(i).fill(255):new Int16Array(i);t.port.postMessage({type:"buffer",buffer:s.buffer}),n.play().catch(()=>{})}function Re(o){let{srcObject:e}=o;if(e instanceof MediaStream)for(let t of e.getTracks())t.stop();o.srcObject=null}var J=class o{context;analyser;gain;worklet;audioElement;static async create({sampleRate:e,format:t,outputDeviceId:n,workletPaths:r,libsampleratePath:i,audioContext:s}){let a=s??null,c=null;try{if(!a)try{a=new AudioContext({sampleRate:e})}catch{a=new AudioContext({})}let l=a.createAnalyser(),u=a.createGain();c=new Audio,c.src="",c.load(),c.autoplay=!0,c.style.display="none",document.body.appendChild(c);let d=a.createMediaStreamDestination();c.srcObject=d.stream,u.connect(l),l.connect(d);let h=a.sampleRate!==e;h&&(console.warn(`[ConversationalAI] Sample rate ${e} not available, resampling to ${a.sampleRate}`),await K(a,i));let p=await be(a,r?.audioConcatProcessor),_=h?z(p):Promise.resolve();return p.port.postMessage({type:"setFormat",format:t,sampleRate:e}),p.connect(u),await Promise.all([a.resume(),_]),_t({sampleRate:e,format:t,worklet:p,audioElement:c}),n&&c.setSinkId&&await c.setSinkId(n),new o(a,l,u,p,c)}catch(l){throw c&&(Re(c),c.parentNode&&c.parentNode.removeChild(c),c.pause()),a&&a.state!=="closed"&&await a.close(),l}}volume=1;interrupted=!1;listeners=new Set;chunkMetadata=new Map;nextChunkId=0;interruptTimeout=null;volumeProvider;constructor(e,t,n,r,i){this.context=e,this.analyser=t,this.gain=n,this.worklet=r,this.audioElement=i,this.worklet.port.addEventListener("message",this.handleWorkletMessage),this.worklet.port.start(),this.volumeProvider=E(t,e.sampleRate)}getAnalyser(){return this.analyser}getVolume(){return this.volumeProvider.getVolume()}getByteFrequencyData(e){this.volumeProvider.getByteFrequencyData(e)}addListener(e){this.listeners.add(e)}removeListener(e){this.listeners.delete(e)}handleWorkletMessage=e=>{let t=e;if(e.data.type==="chunk_start"){let{chunkId:n}=e.data,r=this.chunkMetadata.get(n);for(let i of this.chunkMetadata.keys()){if(i>n)break;this.chunkMetadata.delete(i)}if(!r)return;t=new MessageEvent("message",{data:{type:"chunk_start",...r}})}for(let n of this.listeners)n(t)};setVolume(e){this.volume=e,this.gain.gain.value=e}playAudio(e,t){this.gain.gain.cancelScheduledValues(this.context.currentTime),this.gain.gain.value=this.volume,this.interruptTimeout&&(clearTimeout(this.interruptTimeout),this.interruptTimeout=null),this.worklet.port.postMessage({type:"clearInterrupted"});let n;t&&(n=++this.nextChunkId,this.chunkMetadata.set(n,t)),this.worklet.port.postMessage({type:"buffer",buffer:e,chunkId:n})}interrupt(e=gt){this.interrupted=!0,this.interruptTimeout&&(clearTimeout(this.interruptTimeout),this.interruptTimeout=null),this.worklet.port.postMessage({type:"interrupt"});let t=this.context.currentTime,n=this.gain.gain.value;this.gain.gain.cancelScheduledValues(t),this.gain.gain.setValueAtTime(n,t),this.gain.gain.exponentialRampToValueAtTime(1e-4,t+e/1e3),this.interruptTimeout=setTimeout(()=>{this.interrupted=!1,this.worklet.port.postMessage({type:"clearInterrupted"}),this.interruptTimeout=null},e)}async setDevice(e){if(!("setSinkId"in HTMLAudioElement.prototype))throw new Error("setSinkId is not supported in this browser");let t=e?.outputDeviceId;await this.audioElement.setSinkId(t||"")}async close(){this.interruptTimeout&&(clearTimeout(this.interruptTimeout),this.interruptTimeout=null),this.worklet.port.removeEventListener("message",this.handleWorkletMessage),this.worklet.port.close(),b(this.worklet),Re(this.audioElement),b(this.gain),b(this.analyser),this.listeners.clear(),this.chunkMetadata.clear(),this.audioElement.parentNode&&this.audioElement.parentNode.removeChild(this.audioElement),this.audioElement.pause(),await this.context.close()}};var Y=N("rawAudioProcessor","934df7d37ace6c88",`/*
 * ulaw encoding logic taken from the wavefile library
 * https://github.com/rochars/wavefile/blob/master/lib/codecs/mulaw.js
 * USED BY @elevenlabs/client
 */

const BIAS = 0x84;
const CLIP = 32635;
const encodeTable = [
  0,0,1,1,2,2,2,2,3,3,3,3,3,3,3,3,
  4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,
  5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,
  5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,
  6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,
  6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,
  6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,
  6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,
  7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,
  7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,
  7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,
  7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,
  7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,
  7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,
  7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,
  7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7
];

function encodeSample(sample) {
  let sign;
  let exponent;
  let mantissa;
  let muLawSample;
  sign = (sample >> 8) & 0x80;
  if (sign !== 0) sample = -sample;
  sample = sample + BIAS;
  if (sample > CLIP) sample = CLIP;
  exponent = encodeTable[(sample>>7) & 0xFF];
  mantissa = (sample >> (exponent+3)) & 0x0F;
  muLawSample = ~(sign | (exponent << 4) | mantissa);
  
  return muLawSample;
}

class RawAudioProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
              
    this.port.onmessage = ({ data }) => {
      switch (data.type) {
        case "setFormat":
          // A second resampler could finish last and replace the first with the wrong rate
          if (this.format !== undefined) {
            throw new Error("setFormat can only be sent once");
          }
          this.isMuted = false;
          const chunkDurationMs = data.chunkDurationMs ?? 25;
          this.bufferSize = Math.max(
            1,
            Math.round((data.sampleRate * chunkDurationMs) / 1000)
          );
          this.format = data.format;

          if (sampleRate === data.sampleRate) {
            this.buffer = [];
          } else {
            this.createResampler(data.sampleRate).then(
              () => {
                this.buffer = [];
                this.port.postMessage({ type: "resampler_ready" });
              },
              error =>
                this.port.postMessage({
                  type: "resampler_error",
                  message:
                    error instanceof Error ? error.message : String(error),
                })
            );
          }
          break;
        case "setMuted":
          this.isMuted = data.isMuted;
          break;
      }
    };
  }
  async createResampler(outputSampleRate) {
    if (!globalThis.LibSampleRate) {
      throw new Error("libsamplerate is not loaded");
    }
    this.resampler = await globalThis.LibSampleRate.create(
      1,
      sampleRate,
      outputSampleRate
    );
  }
  process(inputs) {
    if (!this.buffer) {
      return true;
    }
    
    const input = inputs[0]; // Get the first input node
    if (input.length > 0) {
      let channelData = input[0]; // Get the first channel's data

      // Resample the audio if necessary
      if (this.resampler) {
        channelData = this.resampler.full(channelData);
      }

      // Add channel data to the buffer
      this.buffer.push(...channelData);
      // Get max volume 
      let sum = 0.0;
      for (let i = 0; i < channelData.length; i++) {
        sum += channelData[i] * channelData[i];
      }
      const maxVolume = Math.sqrt(sum / channelData.length);
      // Check if buffer size has reached or exceeded the threshold
      if (this.buffer.length >= this.bufferSize) {
        const float32Array = this.isMuted 
          ? new Float32Array(this.buffer.length)
          : new Float32Array(this.buffer);

        let encodedArray = this.format === "ulaw"
          ? new Uint8Array(float32Array.length)
          : new Int16Array(float32Array.length);

        // Iterate through the Float32Array and convert each sample to PCM16
        for (let i = 0; i < float32Array.length; i++) {
          // Clamp the value to the range [-1, 1]
          let sample = Math.max(-1, Math.min(1, float32Array[i]));

          // Scale the sample to the range [-32768, 32767]
          let value = sample < 0 ? sample * 32768 : sample * 32767;
          if (this.format === "ulaw") {
            value = encodeSample(Math.round(value));
          }

          encodedArray[i] = value;
        }

        // Send the buffered data to the main script
        this.port.postMessage([encodedArray, maxVolume]);

        // Clear the buffer after sending
        this.buffer = [];
      }
    }
    return true; // Continue processing
  }
}
registerProcessor("rawAudioProcessor@934df7d37ace6c88", RawAudioProcessor);
`);var Me={echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:{ideal:1}},Q=class o{context;analyser;worklet;inputStream;mediaStreamSource;permissions;onError;static async create({sampleRate:e,format:t,preferHeadphonesForIosDevices:n,inputDeviceId:r,workletPaths:i,libsampleratePath:s,onError:a,inputChunkDurationMs:c=25}){let l=null,u=null;try{let d={sampleRate:{ideal:e},...Me};if(y()&&n){let he=(await window.navigator.mediaDevices.enumerateDevices()).find(me=>me.kind==="audioinput"&&["airpod","headphone","earphone"].find(Ze=>me.label.toLowerCase().includes(Ze)));he&&(d.deviceId={ideal:he.deviceId})}r&&(d.deviceId=o.getDeviceIdConstraint(r));let h=navigator.mediaDevices.getSupportedConstraints().sampleRate;l=new window.AudioContext(h?{sampleRate:e}:{});let p=l.createAnalyser();h||await K(l,s);let _=await Y(l,i?.rawAudioProcessor),g={voiceIsolation:!0,...d};u=await navigator.mediaDevices.getUserMedia({audio:g});let m=l.createMediaStreamSource(u),A=l.sampleRate!==e?z(_):Promise.resolve();_.port.postMessage({type:"setFormat",format:t,sampleRate:e,chunkDurationMs:c}),m.connect(p),p.connect(_),await Promise.all([l.resume(),A]);let Xe=await navigator.permissions.query({name:"microphone"});return new o(l,p,_,u,m,Xe,a)}catch(d){throw u?.getTracks().forEach(h=>{h.stop()}),l?.close(),d}}static getDeviceIdConstraint(e){if(e)return y()?{ideal:e}:{exact:e}}muted=!1;volumeProvider;constructor(e,t,n,r,i,s,a=console.error){this.context=e,this.analyser=t,this.worklet=n,this.inputStream=r,this.mediaStreamSource=i,this.permissions=s,this.onError=a,this.permissions.addEventListener("change",this.handlePermissionsChange),this.worklet.port.start(),this.volumeProvider=E(t,e.sampleRate)}getAnalyser(){return this.analyser}getVolume(){return this.muted?0:this.volumeProvider.getVolume()}getByteFrequencyData(e){if(this.muted){e.fill(0);return}this.volumeProvider.getByteFrequencyData(e)}isMuted(){return this.muted}addListener(e){this.worklet.port.addEventListener("message",e)}removeListener(e){this.worklet.port.removeEventListener("message",e)}forgetInputStreamAndSource(){for(let e of this.inputStream.getTracks())e.stop();this.mediaStreamSource.disconnect()}closed=!1;async close(){this.closed=!0,this.forgetInputStreamAndSource(),this.permissions.removeEventListener("change",this.handlePermissionsChange),b(this.worklet),b(this.analyser),this.worklet.port.close(),await this.context.close()}async setMuted(e){this.muted=e,this.worklet.port.postMessage({type:"setMuted",isMuted:e})}settingInput=!1;async setDevice(e){try{if(this.settingInput)throw new Error("Input device is already being set");this.settingInput=!0;let t=e?.inputDeviceId,n={...Me};t&&(n.deviceId=o.getDeviceIdConstraint(t));let r={voiceIsolation:!0,...n},i=await navigator.mediaDevices.getUserMedia({audio:r});if(this.closed){for(let s of i.getTracks())s.stop();return}this.forgetInputStreamAndSource(),this.inputStream=i,this.mediaStreamSource=this.context.createMediaStreamSource(i),this.mediaStreamSource.connect(this.analyser)}catch(t){throw this.onError("Failed to switch input device:",t),t}finally{this.settingInput=!1}}handlePermissionsChange=()=>{if(this.permissions.state==="denied")this.onError("Microphone permission denied");else if(!this.settingInput){let[e]=this.inputStream.getAudioTracks(),{deviceId:t}=e?.getSettings()??{};this.setDevice({inputDeviceId:t}).catch(n=>{this.onError("Failed to reset input device after permission change:",n)})}}};var vt="enclave_setup_config";function xe(o){return{url:o.url,...o.hmacSecret!==void 0?{hmac_secret:o.hmacSecret}:{}}}function De(o){let e={type:vt,agent_config_dict:o.agentConfig??null,override_agent_config_list:o.agentConfigOverrides??null,tools_config_list:o.tools??null,prompt_knowledge_base:o.promptKnowledgeBase??null};return o.bedrockInferenceProfile!==void 0&&(e.bedrock_inference_profile=o.bedrockInferenceProfile),o.postCallTranscriptionWebhook&&(e.post_call_transcription_webhook=xe(o.postCallTranscriptionWebhook)),o.postCallAudioWebhook&&(e.post_call_audio_webhook=xe(o.postCallAudioWebhook)),e}var yt="convai",St="wss://api.elevenlabs.io",wt="/v1/convai/conversation?agent_id=",I=class o extends P{socket;conversationId;inputFormat;outputFormat;outputListeners=new Set;pendingSpeaker;pendingAudioEvents=[];constructor(e,t,n,r){super(),this.socket=e,this.conversationId=t,this.inputFormat=n,this.outputFormat=r,this.socket.addEventListener("error",i=>{setTimeout(()=>this.disconnect({reason:"error",message:"The connection was closed due to a socket error.",context:{type:i.type}}),0)}),this.socket.addEventListener("close",i=>{let s=i.code,a=i.reason||void 0,c={type:i.type,code:s,reason:a};this.disconnect(s===1e3?{reason:"agent",context:c,closeCode:s,closeReason:a}:{reason:"error",message:a||"The connection was closed by the server.",context:c,closeCode:s,closeReason:a})}),this.socket.addEventListener("message",i=>{try{let s=JSON.parse(i.data);if(!O(s)){this.debug({type:"invalid_event",message:"Received invalid socket event",data:i.data});return}this.handleMessage(s)}catch(s){this.debug({type:"parsing_error",message:"Failed to parse socket message",error:s instanceof Error?s.message:String(s),data:i.data})}})}static async create(e){let t=null;try{let n,r,{name:i,version:s}=C;if(e.orchestrator)n=e.orchestrator.url;else{let _=e.origin??St;if(e.signedUrl){let g=e.signedUrl.includes("?")?"&":"?";n=`${e.signedUrl}${g}source=${i}&version=${s}`}else n=`${_}${wt}${e.agentId}&source=${i}&version=${s}`;if(e.environment&&(n+=`&environment=${encodeURIComponent(e.environment)}`),e.persistentSession){n+="&is_persistent=true&replay_history=true";let g=typeof e.persistentSession=="object"?e.persistentSession.token:void 0;g&&(n+=`&persistent_session_token=${encodeURIComponent(g)}`)}r=[yt],e.authorization&&r.push(`bearer.${e.authorization}`)}t=new WebSocket(n,r);let a=await new Promise((_,g)=>{t.addEventListener("open",()=>{e.orchestrator&&t?.send(JSON.stringify(De(e.orchestrator)));let m=j(e);t?.send(JSON.stringify(m))},{once:!0}),t.addEventListener("error",m=>{setTimeout(()=>g(new D("The connection was closed due to a socket error.")),0)}),t.addEventListener("close",m=>{let A=m.reason||(m.code===1e3?"Connection closed normally before session could be established.":"Connection closed unexpectedly before session could be established.");g(new D(A,{closeCode:m.code,closeReason:m.reason||void 0}))}),t.addEventListener("message",m=>{let A=JSON.parse(m.data);O(A)&&(A.type==="conversation_initiation_metadata"?_(A.conversation_initiation_metadata_event):console.warn("First received message is not conversation metadata."))},{once:!0})}),{conversation_id:c,agent_output_audio_format:l,user_input_audio_format:u}=a,d=x(u??"pcm_16000"),h=x(l),p=new o(t,c,d,h);return p.handleMessage({type:"conversation_initiation_metadata",conversation_initiation_metadata_event:a}),p}catch(n){throw t?.close(),n}}close(){this.pendingAudioEvents=[],this.socket.close(1e3,"User ended conversation")}sendMessage(e){this.handleOutgoingMessage(e),this.socket.send(JSON.stringify(e))}addListener(e){let t=this.outputListeners.size>0;if(this.outputListeners.add(e),t||this.pendingAudioEvents.length===0)return;let n=this.pendingAudioEvents;this.pendingAudioEvents=[];for(let r of n)e(r)}removeListener(e){this.outputListeners.delete(e)}handleMessage(e){if(super.handleMessage(e),e.type==="agent_speaker"){this.pendingSpeaker=e.agent_speaker_event;return}if(e.type==="interruption"&&this.pendingSpeaker&&this.pendingSpeaker.event_id<e.interruption_event.event_id){this.pendingSpeaker=void 0;return}if(e.type==="audio"&&e.audio_event.audio_base_64){let{audio_base_64:t,event_id:n,alignment:r}=e.audio_event,i;this.pendingSpeaker&&n>=this.pendingSpeaker.event_id&&(i=this.pendingSpeaker.voice_id,this.pendingSpeaker=void 0);let s=r||i?{audio_base_64:t,metadata:{event_id:n,alignment:r,voice_id:i}}:{audio_base_64:t};if(this.outputListeners.size===0){this.pendingAudioEvents.push(s);return}this.outputListeners.forEach(a=>a(s))}}};function Oe(o,e){let t=n=>{let r=n.data[0];e.sendMessage({user_audio_chunk:L(r.buffer)})};return o.addListener(t),()=>{o.removeListener(t)}}function Le(o,e){let t=n=>{e.playAudio(ve(n.audio_base_64),n.metadata)};return o.addListener(t),()=>{o.removeListener(t)}}function At(o){let e="signedUrl"in o&&o.signedUrl,t="orchestrator"in o&&o.orchestrator;if(e&&o.connectionType==="webrtc")throw new Error("signedUrl only supports websocket connections. Remove connectionType or set it to 'websocket'.");if(t&&o.connectionType==="webrtc")throw new Error("Orchestrator sessions only support websocket connections. Remove connectionType or set it to 'websocket'.");if(t&&(e||"conversationToken"in o&&o.conversationToken||o.authorization))throw new Error("The orchestrator option cannot be combined with signedUrl, conversationToken or authorization.");return o.connectionType?o.connectionType:"conversationToken"in o&&o.conversationToken?"webrtc":e||t||o.textOnly?"websocket":"webrtc"}async function V(o){let e=At(o);switch(e){case"websocket":return I.create(o);case"webrtc":return T.create(o);default:throw new Error(`Unknown connection type: ${e}`)}}var Ct={default:0,android:3e3};function X(o,e="default"){let t=o??Ct;return e==="android"?t.android??t.default:e==="ios"?t.ios??t.default:t.default}async function Z(o){o>0&&await new Promise(e=>setTimeout(e,o))}var kt=3e4,Tt=["touchstart","touchend","click"],M=null,R=null,Ne=!1;function bt(o){let e=o.createBuffer(1,1,22050),t=o.createBufferSource();t.buffer=e,t.connect(o.destination),t.start(0),o.resume().catch(()=>{})}function Et(){R&&clearTimeout(R),R=setTimeout(()=>{R=null,ee()},kt)}function Fe(){R&&(clearTimeout(R),R=null)}function ue(){if(!y()||M)return;let o=new AudioContext;bt(o),M=o,Et()}function Ue(){if(!y()||Ne||typeof document>"u")return;Ne=!0;let o=()=>{ue()};for(let e of Tt)document.addEventListener(e,o,!0)}function Ve(){let o=M;return M=null,Fe(),o}function ee(){M&&(M.close().catch(()=>{}),M=null,Fe())}function It(){return Ie()?"android":y()?"ios":"default"}async function We(){if("wakeLock"in navigator)try{return await navigator.wakeLock.request("screen")}catch{}return null}async function Rt(o,e,t){let n=Q.create({...e.inputFormat,preferHeadphonesForIosDevices:o.preferHeadphonesForIosDevices,inputDeviceId:o.inputDeviceId,inputChunkDurationMs:o.inputChunkDurationMs,workletPaths:o.workletPaths,libsampleratePath:o.libsampleratePath}),r=J.create({...e.outputFormat,outputDeviceId:o.outputDeviceId,workletPaths:o.workletPaths,libsampleratePath:o.libsampleratePath,audioContext:t??void 0}),i,s;try{[i,s]=await Promise.all([n,r])}catch(l){throw await Promise.allSettled([n,r].map(u=>u.then(d=>d.close()))),l}let a=Oe(i,e),c=Le(e,s);return{input:i,output:s,playbackEventTarget:s,detach:async()=>{a(),c()}}}async function Mt(o){let e=o.useWakeLock??!0,t=null,n=null,r=null;try{e&&(t=await We()),n=await navigator.mediaDevices.getUserMedia({audio:!0});let i=It();await Z(X(o.connectionDelay,i));let s=await V(o),a;try{s instanceof I?(r=Ve(),a={connection:s,...await Rt(o,s,r)},r=null):(ee(),a=Te(s))}catch(u){throw await r?.close().catch(()=>{}),r=null,s.close(),u}if(n){for(let u of n.getTracks())u.stop();n=null}let c=null;t&&(c=()=>{document.visibilityState==="visible"&&t?.released&&We().then(u=>{t=u})},document.addEventListener("visibilitychange",c));let l=a.detach;return{...a,detach:async()=>{await l(),c&&document.removeEventListener("visibilitychange",c);try{await t?.release(),t=null}catch{}}}}catch(i){if(n)for(let s of n.getTracks())s.stop();try{await t?.release(),t=null}catch{}throw ee(),i}}Ce(Mt);var te=class{audioElements=[];volume=1;inputAudioContext=null;audioCaptureContext=null;async attachRemoteTrack(e,t){let n=e.attach();if(n.autoplay=!0,n.controls=!1,n.volume=this.volume,t&&n.setSinkId)try{await n.setSinkId(t)}catch(r){console.warn("Failed to set output device for new audio element:",r)}n.style.display="none",document.body.appendChild(n),this.audioElements.push(n)}setupInputAnalysis(e){this.inputAudioContext&&(this.inputAudioContext.close().catch(()=>{}),this.inputAudioContext=null);let t=new AudioContext,n=t.createAnalyser();return t.createMediaStreamSource(new MediaStream([e])).connect(n),this.inputAudioContext=t,{volumeProvider:E(n,t.sampleRate),analyser:n}}async setupOutputAnalysis(e,t,n,r){this.audioCaptureContext&&(this.audioCaptureContext.close().catch(()=>{}),this.audioCaptureContext=null);let i=new AudioContext;this.audioCaptureContext=i;let s=i.createAnalyser();s.fftSize=2048,s.smoothingTimeConstant=.8;let a=new MediaStream([e.mediaStreamTrack]),c=i.createMediaStreamSource(a),l=E(s,i.sampleRate),u=await Y(i,r?.rawAudioProcessor);return u.port.postMessage({type:"setFormat",format:t.format,sampleRate:t.sampleRate}),u.port.onmessage=d=>{let[h,p]=d.data;n(h.buffer,p)},c.connect(s),s.connect(u),{volumeProvider:l,analyser:s}}setVolume(e){this.volume=e;for(let t of this.audioElements)t.volume=e}async setOutputDevice(e){if(!("setSinkId"in HTMLAudioElement.prototype))throw new Error("setSinkId is not supported in this browser");await Promise.all(this.audioElements.map(async t=>{try{await t.setSinkId(e)}catch(n){throw console.error("Failed to set sink ID for audio element:",n),n}}))}cleanup(){this.inputAudioContext&&(this.inputAudioContext.close().catch(e=>{console.warn("Error closing input audio context:",e)}),this.inputAudioContext=null),this.audioCaptureContext&&(this.audioCaptureContext.close().catch(e=>{console.warn("Error closing audio capture context:",e)}),this.audioCaptureContext=null);for(let e of this.audioElements)e.remove();this.audioElements=[]}};var Pt=null;function $e(o){Pt=o}var Be=N("scribeAudioProcessor","bd293b92cef79b80",`/*
 * Scribe Audio Processor for converting microphone audio to PCM16 format
 * Supports resampling for browsers like Firefox that don't support
 * AudioContext sample rate constraints.
 * USED BY @elevenlabs/client
 */

class ScribeAudioProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buffer = [];
    this.bufferSize = 4096; // Buffer size for optimal chunk transmission

    // Resampling state
    this.inputSampleRate = null;
    this.outputSampleRate = null;
    this.resampleRatio = 1;
    this.lastSample = 0;
    this.resampleAccumulator = 0;

    this.port.onmessage = ({ data }) => {
      if (data.type === "configure") {
        this.inputSampleRate = data.inputSampleRate;
        this.outputSampleRate = data.outputSampleRate;
        if (this.inputSampleRate && this.outputSampleRate) {
          this.resampleRatio = this.inputSampleRate / this.outputSampleRate;
        }
      }
    };
  }

  // Linear interpolation resampling
  resample(inputData) {
    if (this.resampleRatio === 1 || !this.inputSampleRate) {
      return inputData;
    }

    const outputSamples = [];

    for (let i = 0; i < inputData.length; i++) {
      const currentSample = inputData[i];

      // Generate output samples using linear interpolation
      while (this.resampleAccumulator < 1) {
        const interpolated =
          this.lastSample +
          (currentSample - this.lastSample) * this.resampleAccumulator;
        outputSamples.push(interpolated);
        this.resampleAccumulator += this.resampleRatio;
      }

      this.resampleAccumulator -= 1;
      this.lastSample = currentSample;
    }

    return new Float32Array(outputSamples);
  }

  process(inputs) {
    const input = inputs[0];
    if (input.length > 0) {
      let channelData = input[0]; // Get first channel (mono)

      // Resample if needed (for Firefox and other browsers that don't
      // support AudioContext sample rate constraints)
      if (this.resampleRatio !== 1) {
        channelData = this.resample(channelData);
      }

      // Add incoming audio to buffer
      for (let i = 0; i < channelData.length; i++) {
        this.buffer.push(channelData[i]);
      }

      // When buffer reaches threshold, convert and send
      if (this.buffer.length >= this.bufferSize) {
        const float32Array = new Float32Array(this.buffer);
        const int16Array = new Int16Array(float32Array.length);

        // Convert Float32 [-1, 1] to Int16 [-32768, 32767]
        for (let i = 0; i < float32Array.length; i++) {
          // Clamp the value to prevent overflow
          const sample = Math.max(-1, Math.min(1, float32Array[i]));
          // Scale to PCM16 range
          int16Array[i] = sample < 0 ? sample * 32768 : sample * 32767;
        }

        // Send to main thread as transferable ArrayBuffer
        this.port.postMessage(
          {
            audioData: int16Array.buffer
          },
          [int16Array.buffer]
        );

        // Clear buffer
        this.buffer = [];
      }
    }

    return true; // Continue processing
  }
}

registerProcessor("scribeAudioProcessor@bd293b92cef79b80", ScribeAudioProcessor);

`);var de=16e3,qe=async(o,e)=>{let t,n,r,i,s=()=>{for(let a of t?.getTracks()??[])a.stop();r?.disconnect(),i?.disconnect(),n?.close()};try{t=await navigator.mediaDevices.getUserMedia({audio:{deviceId:o.deviceId,echoCancellation:o.echoCancellation??!0,noiseSuppression:o.noiseSuppression??!0,autoGainControl:o.autoGainControl??!0,channelCount:o.channelCount??1,sampleRate:{ideal:de}}});let[a]=t.getAudioTracks(),c=a?.getSettings().sampleRate;return n=new AudioContext(c?{sampleRate:c}:{}),i=await Be(n,o.workletPaths?.scribeAudioProcessor),r=n.createMediaStreamSource(t),n.sampleRate!==de&&i.port.postMessage({type:"configure",inputSampleRate:n.sampleRate,outputSampleRate:de}),i.port.onmessage=l=>{e(L(l.data.audioData))},r.connect(i),n.state==="suspended"&&await n.resume(),{mediaStreamTrack:a,cleanup:s}}catch(a){throw s(),a}};var xt="https://api.elevenlabs.io";async function He({conversationId:o,origin:e,file:t,filename:n}){let r=(e??xt).replace(/^wss:\/\//,"https://").replace(/^ws:\/\//,"http://"),i=n??("name"in t&&typeof t.name=="string"?t.name:`upload.${(t.type||"image/png").split("/").pop()?.split("+")[0]}`),s=new FormData;s.append("file",t,i);let a=await fetch(`${r}/v1/convai/conversations/${o}/files`,{method:"POST",body:s});if(!a.ok){let u=await q(a);throw new Error(`Upload failed: ${a.status} ${u}`)}let c=await a.json();fe(c,"Upload response is not a JSON object");let{file_id:l}=c;if(typeof l!="string"||!l)throw new Error("Upload response is missing a valid file_id");return{fileId:l}}function je(o,e,t={}){let n=t.leading??!0,r=t.trailing??!1,i,s,a=()=>{i!==void 0&&(clearTimeout(i),i=void 0)},c=()=>{i=setTimeout(()=>{if(i=void 0,s===void 0)return;let u=s;s=void 0,c(),o(...u)},e)},l=(...u)=>{if(i!==void 0){r&&(s=u);return}c(),n?o(...u):r&&(s=u)};return l.cancel=()=>{a(),s=void 0},l}var Ge=String.raw`\[[\p{L}\p{M}\p{N}_\s]+\](?!\()`,Dt=new RegExp(Ge,"gu"),Ot=new RegExp(String.raw`([\p{Zs}\t]*(?:${Ge}[\p{Zs}\t]*)+)`,"u"),Lt=/(?:^|\s)$/u,Nt=/^(?:\s|$)/u,Ft=/[\p{Ps}\p{Pi}]$/u,Ut=/^[\p{Terminal_Punctuation}\p{Pe}\p{Pf}]/u;function Vt(o,e,t){return Lt.test(o)||Nt.test(t)||e.replace(Dt,"")===""||e.startsWith("[")&&Ft.test(o)||e.endsWith("]")&&Ut.test(t)?"":" "}function W(o){let e=o.split(Ot),t=e[0];for(let n=1;n<e.length;n+=2)t+=Vt(e[n-1],e[n],e[n+1])+e[n+1];return t.trim()}var Ke={reason:"agent",context:{type:"end_call",reason:"Agent ended the call"}},Wt=1e3;function pe(o){let{textOnly:e}=o.overrides?.conversation??{},{textOnly:t}=o;return typeof t=="boolean"?(typeof e=="boolean"&&t!==e&&console.warn(`Conflicting textOnly options provided: ${t} via options.textOnly (will be used) and ${e} via options.overrides.conversation.textOnly (will be ignored)`),t):typeof e=="boolean"?e:void 0}var w=class{options;connection;lastInterruptTimestamp=0;mode="listening";status="connecting";volume=1;currentEventId=1;canSendFeedback=!1;lastVoiceId;mcpApprovals=new Map;throttledUserActivity=je(()=>{this.connection.sendMessage({type:"user_activity"})},Wt);static getFullOptions(e){let t=pe(e);return{clientTools:{},onConnect:()=>{},onDebug:()=>{},onDisconnect:()=>{},onError:()=>{},onMessage:()=>{},onAudio:()=>{},onModeChange:()=>{},onStatusChange:()=>{},onCanSendFeedbackChange:()=>{},onInterruption:()=>{},onAgentResponseCorrection:()=>{},onAgentTyping:()=>{},onExternalAgentConnected:()=>{},onExternalAgentDisconnected:()=>{},onPing:()=>{},...e,textOnly:t,overrides:{...e.overrides,conversation:{...e.overrides?.conversation,textOnly:t}}}}constructor(e,t){this.options=e,this.connection=t,this.connection.onMessage(this.onMessage),this.connection.onDisconnect(this.endSessionWithDetails),this.connection.onModeChange(n=>this.updateMode(n)),this.connection.onOutgoingMessage(this.onOutgoingMessage)}markConnected(){this.updateStatus("connected")}endSession(){return this.endSessionWithDetails({reason:"user"})}endSessionWithDetails=async e=>{if(!(this.status!=="connected"&&this.status!=="connecting")){this.updateStatus("disconnecting");for(let t of this.mcpApprovals.keys())this.markMCPApprovalStale(t);try{await this.handleEndSession()}finally{this.updateStatus("disconnected"),this.options.onDisconnect&&this.options.onDisconnect(e)}}};async handleEndSession(){this.throttledUserActivity.cancel(),this.connection.close()}updateMode(e){e!==this.mode&&(this.mode=e,this.options.onModeChange&&this.options.onModeChange({mode:e}))}updateStatus(e){e!==this.status&&(this.status=e,this.options.onStatusChange&&this.options.onStatusChange({status:e}),this.updateCanSendFeedback())}updateCanSendFeedback(){let e=this.status==="connected";this.canSendFeedback!==e&&(this.canSendFeedback=e,this.options.onCanSendFeedbackChange&&this.options.onCanSendFeedbackChange({canSendFeedback:e}))}handleInterruption(e){e.interruption_event&&(this.lastInterruptTimestamp=e.interruption_event.event_id,this.options.onInterruption&&this.options.onInterruption({event_id:e.interruption_event.event_id}))}handleAgentResponse(e){this.currentEventId=e.agent_response_event.event_id,this.options.onMessage&&this.options.onMessage({source:"ai",role:"agent",message:this.options.stripAudioTags?W(e.agent_response_event.agent_response):e.agent_response_event.agent_response,event_id:e.agent_response_event.event_id,...e.agent_response_event.response_id?{response_id:e.agent_response_event.response_id}:{},attachments:e.agent_response_event.attachments})}handleAgentResponseCorrection(e){if(this.options.onAgentResponseCorrection){let t=e.agent_response_correction_event;this.options.onAgentResponseCorrection(this.options.stripAudioTags?{...t,original_agent_response:W(t.original_agent_response),corrected_agent_response:W(t.corrected_agent_response)}:t)}}handleUserTranscript(e){this.options.onMessage&&this.options.onMessage({source:"user",role:"user",message:e.user_transcription_event.user_transcript,event_id:e.user_transcription_event.event_id})}handleTentativeAgentResponse(e){this.options.onDebug&&this.options.onDebug({type:"tentative_agent_response",response:e.tentative_agent_response_internal_event.tentative_agent_response})}handleVadScore(e){this.options.onVadScore&&this.options.onVadScore({vadScore:e.vad_score_event.vad_score})}handlePing(e){this.options.onPing&&this.options.onPing(e.ping_event)}handleAgentSpeaker(e){this.emitAgentSpeaker(e.agent_speaker_event.voice_id)}emitAgentSpeaker(e){e!==this.lastVoiceId&&(this.lastVoiceId=e,this.options.onAgentSpeakerChange?.(e))}handleContextUsage(e){this.options.onContextUsage&&this.options.onContextUsage(e.context_usage_event)}async handleClientToolCall(e){if(Object.prototype.hasOwnProperty.call(this.options.clientTools,e.client_tool_call.tool_name))try{let t=await this.options.clientTools[e.client_tool_call.tool_name](e.client_tool_call.parameters)??"Client tool execution successful.",n=typeof t=="object"?JSON.stringify(t):String(t);this.connection.sendMessage({type:"client_tool_result",tool_call_id:e.client_tool_call.tool_call_id,result:n,is_error:!1})}catch(t){this.onError(`Client tool execution failed with following error: ${t?.message}`,{clientToolName:e.client_tool_call.tool_name}),this.connection.sendMessage({type:"client_tool_result",tool_call_id:e.client_tool_call.tool_call_id,result:`Client tool execution failed: ${t?.message}`,is_error:!0})}else{let t=`Client tool with name ${e.client_tool_call.tool_name} is not defined on client`;if(this.connection.sendMessage({type:"client_tool_result",tool_call_id:e.client_tool_call.tool_call_id,result:t,is_error:!0}),this.options.onUnhandledClientToolCall){this.options.onUnhandledClientToolCall(e.client_tool_call);return}this.onError(t,{clientToolName:e.client_tool_call.tool_name})}}handleAudio(e){}async handleMCPToolCall(e){let t=e.mcp_tool_call;if(this.options.onMCPToolCall&&this.options.onMCPToolCall(t),t.state!=="awaiting_approval"){this.markMCPApprovalStale(t.tool_call_id);return}let n=this.options.onMCPToolApprovalRequest;if(!n)return;if(this.status==="disconnecting"||this.status==="disconnected"){this.onError(`Ignored an approval request for MCP tool call ${t.tool_call_id}, which arrived after the session ended`,this.mcpApprovalErrorContext(t));return}if(this.mcpApprovals.has(t.tool_call_id)){this.onError(`Ignored a repeated approval request for MCP tool call ${t.tool_call_id}, which has already been handled`,this.mcpApprovalErrorContext(t));return}let r={state:"pending",controller:new AbortController};this.mcpApprovals.set(t.tool_call_id,r);let i;try{i=await n(t,{signal:r.controller.signal})}catch(s){this.onError(`MCP tool approval handler failed: ${s?.message}`,this.mcpApprovalErrorContext(t)),this.settleMCPApproval(t,!1);return}if(typeof i!="boolean"){this.onError(`MCP tool approval handler must resolve to a boolean, received ${typeof i}`,this.mcpApprovalErrorContext(t)),this.settleMCPApproval(t,!1);return}this.settleMCPApproval(t,i)}settleMCPApproval(e,t){let n=this.mcpApprovals.get(e.tool_call_id);if(!n||n.state!=="pending"){this.onError(`Discarded an approval decision for MCP tool call ${e.tool_call_id}, which is no longer awaiting approval`,this.mcpApprovalErrorContext(e));return}n.state="settled",this.sendMCPToolApprovalResult(e.tool_call_id,t)}markMCPApprovalStale(e){let t=this.mcpApprovals.get(e);!t||t.state!=="pending"||(t.state="stale",t.controller.abort())}mcpApprovalErrorContext(e){return{toolCallId:e.tool_call_id,toolName:e.tool_name,serviceId:e.service_id}}handleMCPConnectionStatus(e){this.options.onMCPConnectionStatus&&this.options.onMCPConnectionStatus(e.mcp_connection_status)}handleAgentToolRequest(e){this.options.onAgentToolRequest&&this.options.onAgentToolRequest(e.agent_tool_request)}handleAgentToolResponse(e){e.agent_tool_response.tool_name==="end_call"&&this.endSessionWithDetails(Ke).catch(t=>{this.onError("Failed to end session after agent end_call",t)}),this.options.onAgentToolResponse?.(e.agent_tool_response)}handleAgentToolResponseFullPayload(e){e.agent_tool_response_full_payload.tool_name==="end_call"&&this.endSessionWithDetails(Ke).catch(t=>{this.onError("Failed to end session after agent end_call",t)}),this.options.onAgentToolResponse?.(e.agent_tool_response_full_payload)}handleConversationMetadata(e){this.options.onConversationMetadata&&this.options.onConversationMetadata(e.conversation_initiation_metadata_event)}handleConversationHistory(e){this.options.onConversationHistory&&this.options.onConversationHistory(e.conversation_history_event)}handleAsrInitiationMetadata(e){this.options.onAsrInitiationMetadata&&this.options.onAsrInitiationMetadata(e.asr_initiation_metadata_event)}handleAgentChatResponsePart(e){this.options.onAgentChatResponsePart&&this.options.onAgentChatResponsePart(e.text_response_part)}handleAgentReasoningResponsePart(e){this.options.onAgentReasoningResponsePart&&this.options.onAgentReasoningResponsePart(e.reasoning_response_part)}handleRichContent(e){this.options.onRichContent&&this.options.onRichContent(e.rich_content)}handleGuardrailTriggered(e){this.options.onGuardrailTriggered&&this.options.onGuardrailTriggered()}handleAgentTyping(e){this.options.onAgentTyping&&this.options.onAgentTyping(e.agent_typing_event)}handleExternalAgentConnected(e){this.options.onExternalAgentConnected&&this.options.onExternalAgentConnected()}handleExternalAgentDisconnected(e){this.options.onExternalAgentDisconnected&&this.options.onExternalAgentDisconnected()}handleErrorEvent(e){let t=e.error_event,n=t?.error_type,r=t?.message||t?.reason||"Unknown error";if(n==="max_duration_exceeded"){this.endSessionWithDetails({reason:"error",message:r,context:{type:"max_duration_exceeded"}}).catch(i=>{this.onError("Failed to end session after max_duration_exceeded",i)});return}this.onError(`Server error: ${r}`,{errorType:n,code:t?.code,debugMessage:t?.debug_message,details:t?.details})}onMessage=async e=>{switch(this.options.onIncomingEvent?.(e),e.type){case"interruption":{this.handleInterruption(e);return}case"agent_response":{this.handleAgentResponse(e);return}case"agent_response_correction":{this.handleAgentResponseCorrection(e);return}case"user_transcript":{this.handleUserTranscript(e);return}case"internal_tentative_agent_response":{this.handleTentativeAgentResponse(e);return}case"client_tool_call":{try{await this.handleClientToolCall(e)}catch(t){this.onError(`Unexpected error in client tool call handling: ${t instanceof Error?t.message:String(t)}`,{clientToolName:e.client_tool_call.tool_name,toolCallId:e.client_tool_call.tool_call_id})}return}case"audio":{this.handleAudio(e);return}case"vad_score":{this.handleVadScore(e);return}case"ping":{this.connection.sendMessage({type:"pong",event_id:e.ping_event.event_id}),this.handlePing(e);return}case"context_usage":{this.handleContextUsage(e);return}case"agent_speaker":{this.handleAgentSpeaker(e);return}case"mcp_tool_call":{try{await this.handleMCPToolCall(e)}catch(t){this.onError(`Unexpected error in MCP tool call handling: ${t instanceof Error?t.message:String(t)}`,{toolCallId:e.mcp_tool_call.tool_call_id,toolName:e.mcp_tool_call.tool_name})}return}case"mcp_connection_status":{this.handleMCPConnectionStatus(e);return}case"agent_tool_request":{this.handleAgentToolRequest(e);return}case"agent_tool_response":{this.handleAgentToolResponse(e);return}case"agent_tool_response_full_payload":{this.handleAgentToolResponseFullPayload(e);return}case"conversation_initiation_metadata":{this.handleConversationMetadata(e);return}case"conversation_history":{this.handleConversationHistory(e);return}case"asr_initiation_metadata":{this.handleAsrInitiationMetadata(e);return}case"agent_chat_response_part":{this.handleAgentChatResponsePart(e);return}case"agent_reasoning_response_part":{this.handleAgentReasoningResponsePart(e);return}case"rich_content":{this.handleRichContent(e);return}case"guardrail_triggered":{this.handleGuardrailTriggered(e);return}case"error":{this.handleErrorEvent(e);return}case"agent_typing":{this.handleAgentTyping(e);return}case"external_agent_connected":{this.handleExternalAgentConnected(e);return}case"external_agent_disconnected":{this.handleExternalAgentDisconnected(e);return}default:{this.options.onDebug&&this.options.onDebug(e);return}}};onError(e,t){console.error(e,t),this.options.onError&&this.options.onError(e,t)}onOutgoingMessage=e=>{this.options.onOutgoingEvent?.(e)};getId(){return this.connection.conversationId}isOpen(){return this.status==="connected"}sendFeedback(e,t){if(!this.canSendFeedback){console.warn("Cannot send feedback: the conversation is not connected.");return}this.connection.sendMessage({type:"feedback",score:e!==null?e?"like":"dislike":null,event_id:t??this.currentEventId})}sendContextualUpdate(e,t){this.connection.sendMessage({type:"contextual_update",text:e,...t?.contextId?{context_id:t.contextId}:{}})}sendUserMessage(e,t){this.connection.sendMessage({type:"user_message",text:e,rich_content_id:t?.richContentId??void 0})}sendUserActivity(){this.throttledUserActivity()}sendMCPToolApprovalResult(e,t){this.connection.sendMessage({type:"mcp_tool_approval_result",tool_call_id:e,is_approved:t})}sendMultimodalMessage(e){let n=(e.fileIds?.length?e.fileIds:e.fileId?[e.fileId]:[]).map(r=>({type:"file_input",file_id:r}));this.connection.sendMessage({type:"multimodal_message",text:e.text?{type:"user_message",text:e.text}:void 0,file:n[0],files:n.length?n:void 0})}async uploadFile(e){if(this.options.orchestrator)throw new Error("uploadFile is not supported for self-hosted orchestrator sessions.");return He({conversationId:this.connection.conversationId,origin:this.options.origin,file:e})}};function ze(){let o=["fetch","WebSocket","TextEncoder","TextDecoder","URL","btoa","atob"];for(let e of o)if(typeof globalThis[e]>"u")throw new Error(`${e} is not available in this environment.`)}var Je=new Uint8Array(0),$=class o extends w{type="text";setVolume(){throw new Error("setVolume is not supported in text conversations")}setMicMuted(){throw new Error("setMicMuted is not supported in text conversations")}getInputByteFrequencyData(){return Je}getOutputByteFrequencyData(){return Je}getInputVolume(){return 0}getOutputVolume(){return 0}static async startSession(e){let t=w.getFullOptions(e);t.onStatusChange&&t.onStatusChange({status:"connecting"}),t.onCanSendFeedbackChange&&t.onCanSendFeedbackChange({canSendFeedback:!1}),t.onModeChange&&t.onModeChange({mode:"listening"}),t.onCanSendFeedbackChange&&t.onCanSendFeedbackChange({canSendFeedback:!1});let n=null,r=null;try{return await Z(X(t.connectionDelay)),n=await V(t),r=new o(t,n),t.onConversationCreated?.(r),r.markConnected(),t.onConnect?.({conversationId:n.conversationId}),r}catch(i){throw r?await r.endSession().catch(()=>{}):(t.onStatusChange?.({status:"disconnected"}),n?.close()),i}}};var B=class o extends w{input;output;playbackEventTarget;cleanUp;type="voice";static async startSession(e){let t=w.getFullOptions(e);t.onStatusChange&&t.onStatusChange({status:"connecting"}),t.onCanSendFeedbackChange&&t.onCanSendFeedbackChange({canSendFeedback:!1});let n=null,r=null;try{return r=await ke()(t),n=new o(t,r.connection,r.input,r.output,r.playbackEventTarget,r.detach),t.onConversationCreated?.(n),n.markConnected(),t.onConnect?.({conversationId:r.connection.conversationId}),n}catch(i){throw n?await n.endSession().catch(()=>{}):(r&&await r.detach().catch(()=>{}),t.onStatusChange?.({status:"disconnected"})),i}}inputFrequencyData;outputFrequencyData;speakerFollowsPlayback;handlePlaybackEvent=e=>{switch(e.data.type){case"process":this.updateMode(e.data.finished?"listening":"speaking");break;case"chunk_start":this.handleChunkStart(e.data);break}};handleChunkStart({event_id:e,alignment:t,voice_id:n}){e<this.lastInterruptTimestamp||(n&&this.emitAgentSpeaker(n),t&&this.options.onAudioAlignmentPlayback?.({event_id:e,alignment:t}))}handleAgentSpeaker(e){this.speakerFollowsPlayback||super.handleAgentSpeaker(e)}constructor(e,t,n,r,i,s){super(e,t),this.input=n,this.output=r,this.playbackEventTarget=i,this.cleanUp=s,this.speakerFollowsPlayback=i!==null,i?.addListener(this.handlePlaybackEvent)}async handleEndSession(){this.playbackEventTarget?.removeListener(this.handlePlaybackEvent),this.playbackEventTarget=null,await this.cleanUp(),await super.handleEndSession(),await this.input.close(),await this.output.close()}handleInterruption(e){super.handleInterruption(e),this.updateMode("listening"),this.output.interrupt()}handleAudio(e){super.handleAudio(e),e.audio_event.alignment&&this.options.onAudioAlignment&&this.options.onAudioAlignment(e.audio_event.alignment),this.lastInterruptTimestamp<=e.audio_event.event_id&&(e.audio_event.audio_base_64&&this.options.onAudio?.(e.audio_event.audio_base_64),this.currentEventId=e.audio_event.event_id,this.updateCanSendFeedback(),this.updateMode("speaking"))}static FREQUENCY_BIN_COUNT=1024;setMicMuted(e){this.input.setMuted(e).catch(t=>{this.options.onError?.("Failed to set input muted state",t)})}getInputByteFrequencyData(){return this.inputFrequencyData??=new Uint8Array(o.FREQUENCY_BIN_COUNT),this.input.getByteFrequencyData(this.inputFrequencyData),this.inputFrequencyData}getOutputByteFrequencyData(){return this.outputFrequencyData??=new Uint8Array(o.FREQUENCY_BIN_COUNT),this.output.getByteFrequencyData(this.outputFrequencyData),this.outputFrequencyData}getInputVolume(){return this.input.getVolume()}getOutputVolume(){return this.output.getVolume()}async changeInputDevice({sampleRate:e,format:t,preferHeadphonesForIosDevices:n,inputDeviceId:r}){try{await this.input.setDevice({inputDeviceId:r,sampleRate:e,format:t,preferHeadphonesForIosDevices:n})}catch(i){throw console.error("Error changing input device",i),i}}async changeOutputDevice({sampleRate:e,format:t,outputDeviceId:n}){try{await this.output.setDevice({outputDeviceId:n,sampleRate:e,format:t})}catch(r){throw console.error("Error changing output device",r),r}}setVolume=({volume:e})=>{let t=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1;this.volume=t,this.output.setVolume(t)}};var oe;(function(o){o.SESSION_STARTED="session_started",o.AUDIO_STARTED="audio_started",o.PARTIAL_TRANSCRIPT="partial_transcript",o.FINAL_TRANSCRIPT="final_transcript",o.FINAL_TRANSCRIPT_WITH_TIMESTAMPS="final_transcript_with_timestamps",o.COMMITTED_TRANSCRIPT="committed_transcript",o.COMMITTED_TRANSCRIPT_WITH_TIMESTAMPS="committed_transcript_with_timestamps",o.COMMITTED_TRANSCRIPT_ENTITIES="committed_transcript_entities",o.EDITED_TRANSCRIPT="edited_transcript",o.REDACTED_TRANSCRIPT="redacted_transcript",o.DIARIZED_TRANSCRIPT="diarized_transcript",o.SPEAKERS_MERGED="speakers_merged",o.SPEAKER_NAMES="speaker_names",o.AUTH_ERROR="auth_error",o.ERROR="error",o.OPEN="open",o.CLOSE="close",o.QUOTA_EXCEEDED="quota_exceeded",o.COMMIT_THROTTLED="commit_throttled",o.TRANSCRIBER_ERROR="transcriber_error",o.UNACCEPTED_TERMS="unaccepted_terms",o.RATE_LIMITED="rate_limited",o.INPUT_ERROR="input_error",o.INVALID_REQUEST="invalid_request",o.QUEUE_OVERFLOW="queue_overflow",o.RESOURCE_EXHAUSTED="resource_exhausted",o.SESSION_TIME_LIMIT_EXCEEDED="session_time_limit_exceeded",o.CHUNK_SIZE_EXCEEDED="chunk_size_exceeded",o.INSUFFICIENT_AUDIO_ACTIVITY="insufficient_audio_activity"})(oe||(oe={}));var ne;(function(o){o.PCM_8000="pcm_8000",o.PCM_16000="pcm_16000",o.PCM_22050="pcm_22050",o.PCM_24000="pcm_24000",o.PCM_44100="pcm_44100",o.PCM_48000="pcm_48000",o.ULAW_8000="ulaw_8000"})(ne||(ne={}));var re;(function(o){o.MANUAL="manual",o.VAD="vad"})(re||(re={}));var Qe={async startSession(o){return ze(),pe(o)?$.startSession(o):B.startSession(o)}};Ue();Se(()=>new te);$e(qe);globalThis.ChurnedVoice={Conversation:Qe,unlock:ue};})();
