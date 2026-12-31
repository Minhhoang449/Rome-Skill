import {compose} from './index.js';
import {stage} from './staging.js';
import {batch01} from './batch01.js';
import {batch02} from './batch02.js';
import {batch03} from './batch03.js';
import {batch04} from './batch04.js';
import {batch05} from './batch05.js';
import {batch06} from './batch06.js';
import {batch07} from './batch07.js';
import {batch08} from './batch08.js';
import {batch09} from './batch09.js';
import {batch10} from './batch10.js';
import {batch11} from './batch11.js';
import {batch12} from './batch12.js';
import {batch13} from './batch13.js';
import {batch14} from './batch14.js';
import {batch15} from './batch15.js';

const library={...batch01,...batch02,...batch03,...batch04,...batch05,...batch06,...batch07,...batch08,...batch09,...batch10,...batch11,...batch12,...batch13,...batch14,...batch15};
export function libraryAction(action,options){
  const {id}=action;
  const {kind,draw}=library[id];
  compose({id,kind,draw:clock=>draw(stage(clock))},{...action,...options});
}
