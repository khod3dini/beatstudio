import './index.css';
import { initBeatStudio } from './studio/engine.js';

let started = false;
if (!started) {
  started = true;
  initBeatStudio();
}
