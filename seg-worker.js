/* Runs the subject-mask models off the main thread, so the page stays responsive while a picture is analysed.
   Messages: {id, type: 'load', kind, bytes} → {id}; {id, type: 'run', kind, x, dims} → {id, d}; failures → {id, error}. */
importScripts('vendor/onnxruntime-web/ort.wasm.min.js');
ort.env.wasm.wasmPaths = new URL('vendor/onnxruntime-web/', self.location.href).href;
ort.env.wasm.numThreads = 1;   // GitHub Pages is not cross-origin isolated, so no extra threads
const sessions = {};
self.onmessage = async ({ data }) => {
  const { id, type, kind } = data;
  try {
    if (type === 'load') {
      sessions[kind] = await ort.InferenceSession.create(data.bytes, { executionProviders: ['wasm'] });
      self.postMessage({ id });
    } else if (type === 'run') {
      const s = sessions[kind];
      const out = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', data.x, data.dims) });
      const d = out[s.outputNames[0]].data;
      self.postMessage({ id, d }, [d.buffer]);
    }
  } catch (e) {
    self.postMessage({ id, error: String((e && e.message) || e) });
  }
};
