# 更新英文朗读

项目附带 108 段课文朗读和 14 条每日一句，全部由本地模型根据课程英文原文合成。小程序播放时只读取打包的 MP3，无需语音服务、麦克风权限或 API 密钥。首次下载小程序和对应分包时仍需要网络。

## 来源与许可

使用 [Kokoro-82M](https://github.com/hexgrad/kokoro) v1.0 的美式英语音色 `af_heart` 和 `am_michael`，借助 [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) 离线合成。[上游许可说明](https://github.com/thewh1teagle/kokoro-onnx#license)列出模型权重采用 Apache 2.0，推理库采用 MIT。项目只随附原创课程的合成音频，模型、音色文件、推理库和编码器均未打入小程序。声音为 AI 合成，考试练习为原创，均非官方录音。

## 重新生成

普通开发与打包直接使用现有音频。修改 `src/data/` 下的英文例句或每日一句后，在项目根目录运行以下命令。需要 Node.js 22.7 以上、Python 3.12 和支持 libmp3lame 的 FFmpeg。示例把模型和语音缓存放在项目外。

```sh
AUDIO_DIR="../english-tts"
python3 -m venv "$AUDIO_DIR/env"
"$AUDIO_DIR/env/bin/python" -m pip install kokoro-onnx==0.6.1 misaki==0.9.4
RELEASE=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
curl -fL "$RELEASE/kokoro-v1.0.int8.onnx" -o "$AUDIO_DIR/kokoro-v1.0.int8.onnx"
curl -fL "$RELEASE/voices-v1.0.bin" -o "$AUDIO_DIR/voices-v1.0.bin"
(cd "$AUDIO_DIR" && sha256sum -c -) <<'HASHES'
6e742170d309016e5891a994e1ce1559c702a2ccd0075e67ef7157974f6406cb  kokoro-v1.0.int8.onnx
bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d  voices-v1.0.bin
HASHES
"$AUDIO_DIR/env/bin/python" tools/audio/generate.py "$AUDIO_DIR"
```

首次运行会合成所有英文句子，之后复用本地缓存。只改动一个板块时可在最后一条命令后加 `--track life`、`--track cet`、`--track global` 或 `--track daily`。脚本将每课例句依次合并为一个文件，命名规则为 `板块-周次-课次.mp3`，周次与课次均从 1 开始。每日一句使用 `daily-序号.mp3`。文件保存在 `src/static/voice/`。

新增对话要检查说话者是否交替，数字、缩写、人名和多音词建议复听。需要调整时修改 `generate.py` 的发音规则并重新运行。最后核对生成日志中的体积，重新构建和检查小程序分包。

## 检查音频与文字是否同步

执行 `node tools/audio/check.mjs` 即可离线核对所有 MP3 和对应英文原文，无需安装语音模型。脚本对每组英文和 MP3 文件计算 SHA-256，并与生成时写入 `tools/audio/manifest.json` 的记录比对。遗漏、错配、内容改动和未使用的旧音频都会导致检查失败。更新时一并提交课程文件、对应 MP3 和生成后的清单。校验只能确认文件与合成输入一致，发音和重音仍需试听。

重新生成口语音频时，脚本还会输出 `src/data/dialogue-cues.json` 用于分角色练习。每个时间段是英语台词的开始和结束秒数。请将它与 MP3 一起更新。对话默认按 A、B 交替发言。连续多句为同一说话人时，需同步调整课程的 `speakers` 和生成脚本中的说话人分配。
