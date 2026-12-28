#!/bin/bash
# usage: setup.sh EPISODE_DIR   (run once per session; downloads ~400 MB of voice models)
set -e
H="$(cd "$(dirname "$0")" && pwd)"; mkdir -p "$1" ~/obby-voice; D="$(cd "$1" && pwd)"
B=https://github.com/k2-fsa/sherpa-onnx/releases/download
cd ~/obby-voice
[ -d kokoro-en-v0_19 ] || curl -fsSL $B/tts-models/kokoro-en-v0_19.tar.bz2 | tar xj
[ -d sherpa-onnx-zipformer-gigaspeech-2023-12-12 ] || curl -fsSL $B/asr-models/sherpa-onnx-zipformer-gigaspeech-2023-12-12.tar.bz2 | tar xj
pip install -q --break-system-packages "sherpa-onnx==1.12.26" soundfile scipy numpy 2>/dev/null
python3 -c "import playwright" 2>/dev/null || pip install -q --break-system-packages playwright
cp "$H"/* "$D"/
cd "$D"; [ -d node_modules/esbuild ] || { npm init -y >/dev/null; npm i --silent esbuild@0.28.2; }
echo "ready: $D"
