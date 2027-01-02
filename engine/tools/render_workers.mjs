import {totalmem} from 'node:os';

// Physical memory is stable across invocations, unlike free memory during a render.
export function renderWorkers(samples, requested=4, bytes=totalmem()){
  const gib=bytes/2**30;
  const limit=gib<=8 ? 2 : requested;
  return {workers:Math.min(samples,requested,limit),gib,capped:requested>limit};
}
