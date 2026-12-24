import { Conversation } from "@elevenlabs/client";
import { unlockIosAudioForSession } from "./node_modules/@elevenlabs/client/dist/platform/web/audioUnlock.js";
globalThis.ChurnedVoice = { Conversation, unlock: unlockIosAudioForSession };
