import {compose} from './index.js';
import {stage} from './staging.js';
import {batch01} from './batch01.js';
import {batch02} from './batch02.js';

const library={...batch01,...batch02};
export function libraryAction(action,options){
  const {id}=action;
  const {kind,draw}=library[id];
  compose({id,kind,draw:clock=>draw(stage(clock))},{...action,...options});
}
