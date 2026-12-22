import {test} from 'node:test';
import assert from 'node:assert/strict';
import {advance, launch, rank, round, duration} from '../public/engine.js';

test('a timed first shot crosses the gold band',()=>{
  const s = round(0);
  assert.equal(launch(s,660),'Perfect +200');
  assert.equal(launch(s,700),undefined);
  assert.equal(s.misses,0);
});
test('the green band wraps around zero and a miss clears the streak',()=>{
  const s = round(0);
  s.target = 340;
  assert.equal(launch(s,0),'Pass +100');
  assert.equal(launch(s,200),'Miss');
  assert.equal(s.streak,0);
  assert.equal(launch(s,300),undefined);
});
test('every fourth hit reverses flight and bonuses cap',()=>{
  const s = round(0);
  for (let i=1;i<=15;i++) {
    advance(s,i*400);
    s.target = s.angle;
    assert.equal(launch(s,i*400),'Perfect +'+(200+Math.min(10,i-1)*10));
    assert.equal(s.direction,(-1)**Math.floor(i/4));
  }
});
test('motion is independent of frame frequency',()=>{
  const a = round(0), b = round(0);
  for(let i=10;i<=23000;i+=10) advance(a,i);
  advance(b,23000);
  assert.ok(Math.abs(a.angle-b.angle)<1e-8);
  assert.ok(Math.abs(a.target-b.target)<1e-8);
});
test('1000 successive rounds start clean and reject late input',()=>{
  for(let i=0;i<1000;i++) {
    const s = round(i);
    assert.equal(s.score,0);
    launch(s,i+665);
    assert.equal(launch(s,i+duration),undefined);
    assert.equal(s.score,200);
    assert.equal(s.left,0);
  }
});
test('board keeps eight scores, breaking ties by precision',()=>{
  let rows = [];
  for(let i=0;i<30;i++) rows=rank(rows,{score:100,perfect:i});
  assert.equal(rows.length,8);
  assert.equal(rows[0].perfect,29);
});
