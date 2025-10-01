(async () => {
  console.log("sanity check");

  console.log("User agent:", navigator.userAgent);
  console.log("WebGPU support:", !!navigator.gpu);
  console.log("Languages:", navigator.languages);

  const canvas = document.getElementById("canvas") as HTMLCanvasElement;

  console.log(navigator.gpu);

  const adapter = await navigator.gpu.requestAdapter();

  const device = await adapter?.requestDevice();
  const context: GPUCanvasContext = canvas.getContext(
    "webgpu",
  ) as GPUCanvasContext;

  const format: GPUTextureFormat = navigator.gpu.getPreferredCanvasFormat();

  context.configure({
    device: device as GPUDevice,
    format,
    alphaMode: "premultiplied",
  });

  const frame = () => {
    const t: number = Date.now() / 1000;

    const r: number = Math.sin(t) / 2 + 0.5;
    const g: number = Math.sin(t + 2) / 2 + 0.5;
    const b: number = Math.sin(t + 4) / 2 + 0.5;

    const textureView: GPUTextureView = context.getCurrentTexture()
      .createView();

    const renderPassDescriptor: GPURenderPassDescriptor = {
      colorAttachments: [
        {
          view: textureView,
          clearValue: { r, g, b, a: 1 },
          loadOp: "clear",
          storeOp: "store",
        },
      ],
    };

    const encoder: GPUCommandEncoder = (device as GPUDevice)
      .createCommandEncoder();
    const pass: GPURenderPassEncoder = encoder.beginRenderPass(
      renderPassDescriptor,
    );
    pass.end();

    (device as GPUDevice).queue.submit([encoder.finish()]);

    requestAnimationFrame(frame);
  };

  frame();
})();
