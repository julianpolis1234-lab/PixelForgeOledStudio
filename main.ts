import "./style.css";
import { mono, pack } from "./engine";
const el = (id: string) => document.getElementById(id)!;
const input = (id: string) => el(id) as HTMLInputElement;
const art = el("art") as HTMLCanvasElement,
  native = el("native") as HTMLCanvasElement;
const stage = el("stage"),
  ctx = native.getContext("2d", { willReadFrequently: true })!;
const W = 1