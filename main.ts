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
    g.fillRect(83 - r, 22 + y, 2 * r +