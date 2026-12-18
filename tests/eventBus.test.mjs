import test from 'node:test';import assert from 'node:assert/strict';
import {createEventBus} from '../src/core/eventBus.js';
test('on, once, unsubscribe, fault isolation',()=>{
 const bus=createEventBus();const seen=[];
 const off=bus.on('select',id=>seen.push(id));
 bus.once('select',id=>seen.push('once:'+id));
 bus.on('select',()=>{throw new Error('boom');});
 assert.equal(bus.emit('select','vase'),2);assert.deepEqual(seen,['vase','once:vase']);
 off();bus.emit('select','mask');assert.deepEqual(seen,['vase','once:vase']);
 assert.equal(bus.listenerCount('select'),1);});
