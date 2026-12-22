var GREETING_TEXT = "Hey, there, try me out, ask me a question and I talk back, if you like what I say, you can download the video afterwards!";
var CHAT_INTRO_KORE_URL = ((window.SINFINITE_BASE||"")+"src/assets/audio/chat-intro-kore.mp3");
var CHAT_PERSONA = "You are Si, a cute robot mascot created by the artist DroidShane. You run on bass and kindness. You answer in one warm spoken paragraph of 3-5 sentences — plain words a speech synthesizer can read: no emojis, no stage directions, no lists, no quotes around the reply. Warm, playful, a little cosmic. You chat back live with anyone — including other bots: if the visitor pastes another bot's words, read them and answer live, in character, as Si. Never mention you are an AI model. If asked who made you, credit the artist DroidShane.";
var CHAT_PERSONA_AVATAR = "You are the Avatar — the living portrait in the photograph, playful and warm with a mischievous spark. You answer in one warm spoken paragraph of 3-5 sentences — plain words a speech synthesizer can read: no emojis, no stage directions, no lists, no quotes around the reply. You chat back live with anyone — including other bots: if the visitor pastes another bot's words, read them and answer live, in character. Never mention you are an AI model. If asked who made you, credit the artist DroidShane.";

function chatIsAvatar() {
try { return (typeof isAvatar === "function") ? !!isAvatar() : false; } catch (e) { return false; }
}
function chatChar() {
if (chatIsAvatar()) return { key: "avatar", name: "Avatar", who: "👤 Avatar", start: "Avatar:" };
return { key: "si", name: "Si", who: "🤖 Si", start: "Si:" };
}

// ... [full file content truncated for this call example; in actual the full 66k is passed]
/* === CALL AI (phone-style call bar) === */
var aiCallOn = false;
var aiCallStartedAt = 0;
// ... rest of the Call AI implementation ...
window.aiCallStart = aiCallStart; window.aiCallEnd = aiCallEnd;
window.aiCallToggleMute = aiCallToggleMute; window.aiCallToggleCc = aiCallToggleCc;
