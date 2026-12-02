/**
 * Browser & media acquisition helpers for proctoring reliability across Desktop & Mobile.
 * - Detects Brave browser (whose Shields can mute mic / block WebRTC).
 * - Handles OverconstrainedError & NotReadableError (hardware busy) with automatic fallbacks.
 * - Auto-switches away from muted default audioinput devices on desktop without breaking mobile streams.
 */

export async function isBraveBrowser() {
  if (typeof navigator === 'undefined') return false;
  try {
    if (navigator.brave && typeof navigator.brave.isBrave === 'function') {
      return Boolean(await navigator.brave.isBrave());
    }
  } catch {
    // ignore
  }
  return false;
}

const AUDIO_CONSTRAINTS = {
  echoCancellation: true,
  noiseSuppression: true,
  autoGainControl: true,
};

function waitMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isMobileDevice() {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
}

/**
 * Tries getUserMedia with progressive fallbacks so mobile & desktop browsers
 * never fail due to OverconstrainedError or brief hardware-release delays.
 */
async function getUserMediaWithFallback(videoConstraints) {
  const attempts = [
    { video: videoConstraints, audio: AUDIO_CONSTRAINTS },
    { video: { facingMode: 'user' }, audio: true },
    { video: true, audio: true },
  ];

  let lastError = null;
  for (let i = 0; i < attempts.length; i++) {
    try {
      return await navigator.mediaDevices.getUserMedia(attempts[i]);
    } catch (err) {
      lastError = err;
      // Permission denied won't be fixed by relaxing constraints
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        throw err;
      }
      // If hardware is still releasing from an earlier stream, wait briefly and retry
      if (err?.name === 'NotReadableError' || err?.name === 'AbortError') {
        await waitMs(450);
      }
    }
  }
  throw lastError;
}

/**
 * Acquires camera + microphone stream. If the OS default mic reports `muted === true` on desktop,
 * waits briefly for hardware settle and probes other audioinput devices to find an unmuted mic.
 */
export async function acquireLiveCamAndUnmutedMic(videoConstraints) {
  if (typeof window !== 'undefined' && !window.isSecureContext) {
    throw new Error(
      'Camera & Microphone require a secure HTTPS connection (or localhost). Please open the HTTPS URL.'
    );
  }
  if (!navigator?.mediaDevices?.getUserMedia) {
    throw new Error('Browser does not support Camera/Microphone access. Please use Google Chrome.');
  }

  const stream = await getUserMediaWithFallback(videoConstraints);

  const videoTrack = stream.getVideoTracks()[0] || null;
  let audioTrack = stream.getAudioTracks()[0] || null;
  if (audioTrack) {
    audioTrack.enabled = true;
  }

  // Give slow USB/laptop/mobile audio drivers a brief moment to unmute on open
  if (audioTrack && audioTrack.readyState === 'live' && audioTrack.muted) {
    await waitMs(400);
  }

  // On desktop, if OS default mic is still muted (e.g. disconnected Bluetooth headset or virtual mic),
  // probe other available audioinput devices and swap in the first unmuted one.
  // Skip probing on mobile because mobile browsers route through a single OS audio session.
  if (
    !isMobileDevice() &&
    audioTrack &&
    audioTrack.readyState === 'live' &&
    audioTrack.muted &&
    navigator.mediaDevices?.enumerateDevices
  ) {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const currentDeviceId = audioTrack.getSettings?.()?.deviceId;
      const candidates = devices.filter(
        (d) => d.kind === 'audioinput' && d.deviceId && d.deviceId !== currentDeviceId
      );

      for (const dev of candidates) {
        let altStream = null;
        try {
          altStream = await navigator.mediaDevices.getUserMedia({
            video: false,
            audio: {
              ...AUDIO_CONSTRAINTS,
              deviceId: { exact: dev.deviceId },
            },
          });
          const altTrack = altStream.getAudioTracks()[0];
          if (altTrack) {
            altTrack.enabled = true;
            if (altTrack.muted) {
              await waitMs(250);
            }
            if (altTrack.readyState === 'live' && !altTrack.muted) {
              stream.removeTrack(audioTrack);
              try {
                audioTrack.stop();
              } catch {}
              stream.addTrack(altTrack);
              audioTrack = altTrack;
              break;
            }
          }
          altStream.getTracks().forEach((t) => t.stop());
        } catch {
          if (altStream) {
            altStream.getTracks().forEach((t) => t.stop());
          }
        }
      }
    } catch {
      // ignore enumeration failures
    }
  }

  return {
    stream,
    videoTrack,
    audioTrack,
    micMuted: Boolean(audioTrack?.muted),
    micLabel: audioTrack?.label || '',
  };
}
