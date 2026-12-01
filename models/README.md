# models

`u2netp.onnx` — U²-Net (small), a salient-object segmentation model, used by 智能避让主体 to find the subject of a picture. It runs entirely in the browser; images are never uploaded.

- Model: U²-Net, Xuebin Qin et al., "U²-Net: Going Deeper with Nested U-Structure for Salient Object Detection" (2020) — https://github.com/xuebinqin/U-2-Net — Apache License 2.0
- ONNX export: from rembg (https://github.com/danielgatis/rembg, MIT), release `v0.0.0`
- SHA-256: `309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8`

`isnet-anime-q8.onnx` — ISNet trained for anime character segmentation, used when 精确识别（动漫插画） is turned on. It finds long hair and whole heads in illustrations that U²-Net small misses.

- Model: SkyTNT, anime-segmentation — https://github.com/SkyTNT/anime-segmentation — Apache License 2.0; architecture: ISNet / DIS, Xuebin Qin et al., "Highly Accurate Dichotomous Image Segmentation" (2022) — https://github.com/xuebinqin/DIS — Apache License 2.0
- ONNX export: `isnet-anime.onnx` from rembg (https://github.com/danielgatis/rembg, MIT), release `v0.0.0` (SHA-256 `f15622d853e8260172812b657053460e20806f04b9e05147d49af7bed31a6e99`)
- Modified: weights quantized to 8 bits with `onnxruntime.quantization.quantize_dynamic` (QUInt8) to cut the download from 176 MB to 44 MB
- SHA-256: `365abaa1d64d1bd78f43275961779836a68ae1c7227db473ca6f558bda32cf09`
