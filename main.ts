import "./style.css";
import { mono, pack } from "./engine";
const el = (id: string) => document.getElementById(id)!;
const input = (id: string) => el(id) as HTMLInputElement;
const art = el("art") as HTMLCanvasElement,
  native = el("native") as HTMLCanvasElement;
const stage = el("stage"),
  ctx = native.getContext("2d", { willReadFrequently: true })!;
const W = 128;
function sample() {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = 64;
  const g = c.getContext("2d")!;
  g.fillStyle = "black";
  g.fillRect(0, 0, W, 64);
  g.fillStyle = "white";
  for (let i = 1; i < 44; i++)
    g.fillRect((i * 47) % 128, (i * i * 7) % 32, 1, 1);
  for (let y = -14; y <= 14; y++) {
    const r = Math.floor(Math.sqrt(196 - y * y));
    g.fillRect(83 - r, 22 + y, 2 * r + 1, 1);
  }
  for (let x = 0; x < W; x++) {
    const y = Math.round(
      Math.min(
        13 + Math.abs(x - 41) * 0.92,
        24 + Math.abs(x - 16),
        22 + Math.abs(x - 107) * 0.8,
        30 + Math.abs(x - 66) * 0.75,
      ) + Math.sin(x * 1.4),
    );
    g.fillStyle = "black";
    g.fillRect(x, y, 1, 64);
    g.fillStyle = "white";
    g.fillRect(
      x,
      y,
      1,
      x < 66 && x > 41 ? 1 : 2 + Math.floor(3 + 3 * Math.cos(x * 0.8)),
    );
    for (let j = 48; j < 64; j++)
      if ((x * 7 + j * j) % 19 < 3 || j === 48) g.fillRect(x, j, 1, 1);
  }
  for (const x of [4, 12, 21, 30, 99, 110, 119, 126]) {
    const top = 18 + (x % 17);
    g.fillStyle = "black";
    g.fillRect(x - 5, top, 11, 38);
    g.fillStyle = "white";
    g.fillRect(x, top, 1, 54 - top);
    for (let y = 0; y < 53 - top; y++) {
      let r = Math.floor(((y % 6) + y * 0.23) / 2);
      g.fillRect(x - r, top + y, 2 * r + 1, 1);
    }
  }
  return c;
}
const example = sample();
function fresh(
  src: HTMLCanvasElement | ImageBitmap | null,
  name: string,
  h = 64,
) {
  return {
    src,
    name,
    h,
    marks: new Int8Array(W * h).fill(-1),
    threshold: 128,
    invert: false,
    bg: "black",
    fit: "Encajar",
    angle: 0,
  };
}
type State = ReturnType<typeof fresh>;
let s = fresh(example, "Sierra lunar"),
  bits: Uint8Array,
  zoom = 0,
  scale = 1,
  ink = 1;
const past: State[] = [],
  future: State[] = [];
function save() {
  past.push(s);
  if (past.length > 30) past.shift();
  future.length = 0;
  s = { ...s, marks: s.marks.slice() };
}
function history(from: State[], to: State[]) {
  if (from.length) {
    to.push(s);
    s = from.pop()!;
    render();
  }
}
function size() {
  scale =
    zoom ||
    Math.max(
      1,
      Math.floor(
        Math.min((stage.clientWidth - 18) / W, (stage.clientHeight - 18) / s.h),
      ),
    );
  art.style.width = W * scale + "px";
  art.style.height = s.h * scale + "px";
  art.style.margin =
    scale * W > stage.clientWidth || scale * s.h > stage.clientHeight
      ? "0"
      : "auto";
  el("zoom").textContent = scale + "×";
}
new ResizeObserver(size).observe(stage);
function render() {
  native.width = W;
  native.height = s.h;
  art.width = W;
  art.height = s.h;
  ctx.fillStyle = s.bg;
  ctx.fillRect(0, 0, W, s.h);
  if (s.src) {
    const { width: w, height: h } = s.src;
    const a = (s.angle % 2 ? s.h : W) / w,
      b = (s.angle % 2 ? W : s.h) / h;
    const k =
      s.fit === "Encajar"
        ? Math.min(a, b)
        : s.fit === "Rellenar"
          ? Math.max(a, b)
          : 1;
    ctx.save();
    ctx.translate(W / 2, s.h / 2);
    ctx.rotate((s.angle * Math.PI) / 2);
    ctx.imageSmoothingEnabled = k < 1;
    ctx.drawImage(s.src, (-w * k) / 2, (-h * k) / 2, w * k, h * k);
    ctx.restore();
  }
  bits = mono(ctx.getImageData(0, 0, W, s.h).data, s.threshold, s.invert);
  s.marks.forEach((v, i) => {
    if (v >= 0) bits[i] = v;
  });
  for (const key of ["threshold", "fit", "bg"] as const)
    input(key).value = String(s[key]);
  input("invert").checked = s.invert;
  input("profile").value = String(s.h);
  el("value").textContent = String(s.threshold);
  el("name").textContent = s.name;
  el("bytes").textContent =
    "128 × " + s.h + " px  ·  " + bits.length / 8 + " bytes";
  size();
  paint();
}
function paint() {
  const img = ctx.createImageData(W, s.h);
  bits.forEach((bit, i) => {
    img.data.fill(bit * 255, i * 4, i * 4 + 3);
    img.data[i * 4 + 3] = 255;
  });
  ctx.putImageData(img, 0, 0);
  art.getContext("2d")!.putImageData(img, 0, 0);
  input("undo").disabled = !past.length;
  input("redo").disabled = !future.length;
  el("info").textContent = bits.reduce((a, b) => a + b, 0) + " px activos";
}
function tool(v: number) {
  ink = v;
  el("pen").classList.toggle("active", !!v);
  el("erase").classList.toggle("active", !v);
}
let x = 0,
  y = 0,
  drag = -1;
function dot(a: number, b: number) {
  const i = b * W + a;
  s.marks[i] = bits[i] = ink;
}
function stroke(e: PointerEvent, start = false) {
  const r = art.getBoundingClientRect();
  const a = Math.max(
      0,
      Math.min(127, Math.floor((e.clientX - r.left) / scale)),
    ),
    b = Math.max(0, Math.min(s.h - 1, Math.floor((e.clientY - r.top) / scale)));
  const n = start ? 1 : Math.max(1, Math.abs(a - x), Math.abs(b - y));
  for (let j = 1; j <= n; j++)
    dot(Math.round(x + ((a - x) * j) / n), Math.round(y + ((b - y) * j) / n));
  x = a;
  y = b;
  paint();
}
art.onpointerdown = (e) => {
  if (!e.isPrimary) return;
  save();
  drag = e.pointerId;
  art.setPointerCapture(drag);
  stroke(e, true);
};
art.onpointermove = (e) => {
  if (e.pointerId === drag) stroke(e);
};
art.onlostpointercapture = () => (drag = -1);
art.onkeydown = (e) => {
  if (e.key.startsWith("Arrow") || e.key === " ") {
    e.preventDefault();
    x = Math.max(
      0,
      Math.min(
        127,
        x + Number(e.key === "ArrowRight") - Number(e.key === "ArrowLeft"),
      ),
    );
    y = Math.max(
      0,
      Math.min(
        s.h - 1,
        y + Number(e.key === "ArrowDown") - Number(e.key === "ArrowUp"),
      ),
    );
    if (e.key === " ") {
      save();
      dot(x, y);
      paint();
    }
    el("info").textContent = "X " + x + " · Y " + y;
  }
};
document.onkeydown = (e) => {
  if (e.ctrlKey && e.key === "z") {
    e.preventDefault();
    el("undo").click();
  } else if (!e.ctrlKey && e.key === "p") tool(1);
  else if (!e.ctrlKey && e.key === "e") tool(0);
};
function click(id: string, fn: () => void) {
  el(id).onclick = fn;
}
click("pen", () => tool(1));
click("erase", () => tool(0));
click("undo", () => history(past, future));
click("redo", () => history(future, past));
click("blank", () => {
  save();
  s = fresh(null, "Sin título", s.h);
  render();
});
click("example", () => {
  save();
  s = fresh(example, "Sierra lunar", s.h);
  render();
});
click("plus", () => {
  zoom = Math.min(32, scale + 1);
  size();
});
click("minus", () => {
  zoom = Math.max(1, scale - 1);
  size();
});
click("zoom", () => {
  zoom = 0;
  size();
});
click("rotate", () => {
  save();
  s.angle = (s.angle + 1) % 4;
  render();
});
for (const id of ["fit", "bg"] as const)
  input(id).onchange = () => {
    save();
    s[id] = input(id).value;
    render();
  };
input("invert").onchange = () => {
  save();
  s.invert = input("invert").checked;
  render();
};
let adjusting = false;
input("threshold").oninput = () => {
  if (!adjusting) save();
  adjusting = true;
  s.threshold = +input("threshold").value;
  render();
};
input("threshold").onchange = () => (adjusting = false);
input("profile").onchange = () => {
  save();
  const h = +input("profile").value;
  const marks = new Int8Array(W * h).fill(-1);
  for (let row = 0; row < h; row++) {
    const i = Math.floor((row * s.h) / h) * W;
    marks.set(s.marks.slice(i, i + W), row * W);
  }
  s.h = h;
  s.marks = marks;
  zoom = 0;
  render();
};
for (const tab of ["previewTab", "settingsTab"])
  click(tab, () =>
    document
      .querySelector("aside")!
      .classList.toggle("settings", tab === "settingsTab"),
  );
const msg = el("message");
msg.textContent =
  "Arrastra o pega una imagen · PNG, JPEG o WebP · P lápiz / E borrador";
async function load(f?: File) {
  if (!f) return;
  try {
    if (
      !["image/png", "image/webp", "image/jpeg"].includes(f.type) ||
      f.size > 12000000
    )
      throw Error();
    const src = await createImageBitmap(f);
    if (
      src.width * src.height > 16000000 ||
      Math.max(src.width, src.height) > 8192
    ) {
      src.close();
      throw Error();
    }
    save();
    s = fresh(src, f.name, s.h);
    render();
    msg.textContent = "Imagen local · " + src.width + " × " + src.height;
  } catch {
    msg.textContent =
      "Imagen no válida. Usa PNG, JPEG o WebP hasta 12 MB, 16 MP y 8192 px por lado.";
  }
}
click("open", () => input("file").click());
input("file").onchange = () => {
  load(input("file").files?.[0]);
  input("file").value = "";
};
document.ondragover = (e) => e.preventDefault();
document.ondrop = (e) => {
  e.preventDefault();
  load(e.dataTransfer?.files[0]);
};
document.onpaste = (e) => load(e.clipboardData?.files[0]);
function download(blob: Blob, ext: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "pixelforge." + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
click("png", () =>
  native.toBlob((b) => {
    if (b) download(b, "png");
  }),
);
click("code", () => {
  const hex = Array.from(
    pack(bits, W),
    (b) => "0x" + b.toString(16).padStart(2, "0"),
  )
    .join(", ")
    .replace(/(.{96})/g, "$1\n");
  download(
    new Blob([
      "#pragma once\n#include <Arduino.h>\nconst uint8_t imagen[] PROGMEM = {\n" +
        hex +
        "\n};\n// display.drawBitmap(0, 0, imagen, 128, " +
        s.h +
        ", 1);\n// display.display();\n",
    ]),
    "h",
  );
});
tool(1);
render();
function localProject(write: boolean) {
  const request = indexedDB.open("pixelforge", 1);
  const fail = () => {
    msg.textContent = "No se pudo acceder al almacenamiento local.";
  };
  request.onerror = fail;
  request.onupgradeneeded = () => request.result.createObjectStore("projects");
  request.onsuccess = () => {
    const db = request.result;
    const tx = db.transaction("projects", write ? "readwrite" : "readonly");
    tx.onabort = fail;
    const store = tx.objectStore("projects");
    if (write) {
      const record = { ...s, src: s.src === example ? "example" : s.src };
      store.put(record, "slot1");
      tx.oncomplete = () => {
        msg.textContent =
          "Guardado en este navegador. Guardar de nuevo reemplaza esta copia.";
      };
    } else {
      const read = store.get("slot1");
      read.onsuccess = () => {
        if (!read.result) {
          msg.textContent = "No hay copia guardada en este navegador.";
          return;
        }
        save();
        s = read.result;
        if (read.result.src === "example") s.src = example;
        render();
        msg.textContent = "Copia local recuperada.";
      };
    }
    db.close();
  };
}
click("store", () => localProject(true));
click("restore", () => localProject(false));
