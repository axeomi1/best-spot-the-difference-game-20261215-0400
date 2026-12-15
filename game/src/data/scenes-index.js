import { SCENE_01 } from './scene-01.js';
import { SCENE_02 } from './scene-02.js';
import { SCENE_03 } from './scene-03.js';
import { SCENE_04 } from './scene-04.js';
import { SCENE_05 } from './scene-05.js';
import { SCENE_06 } from './scene-06.js';
import { SCENE_07 } from './scene-07.js';
import { SCENE_08 } from './scene-08.js';
import { SCENE_09 } from './scene-09.js';
import { SCENE_10 } from './scene-10.js';
import { SCENE_11 } from './scene-11.js';
import { SCENE_12 } from './scene-12.js';

export const SCENES = [SCENE_01, SCENE_02, SCENE_03, SCENE_04, SCENE_05, SCENE_06, SCENE_07, SCENE_08, SCENE_09, SCENE_10, SCENE_11, SCENE_12];
export const SCENE_COUNT = SCENES.length;
export const TOTAL_ELEMENTS = SCENES.reduce((n,s)=>n+s.elements.length,0);
