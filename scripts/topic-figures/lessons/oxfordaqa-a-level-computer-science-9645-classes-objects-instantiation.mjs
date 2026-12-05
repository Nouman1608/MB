// Bicycle class and two objects with their own state (notes: "Tracing object state").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-classes-objects-instantiation';
// recompute the trace
class Bicycle { constructor(c, g) { this.colour = c; this.gears = g; this.current_gear = 1; }
  change_gear(n) { if (n >= 1 && n <= this.gears) { this.current_gear = n; return true; } return false; } }
const red = new Bicycle('red', 18), blue = new Bicycle('blue', 3);
red.change_gear(7); const rej = blue.change_gear(5);
assert.equal(red.current_gear, 7); assert.equal(blue.current_gear, 1); assert.equal(rej, false);
let b = '';
b += cell(250, 100, 400, 140, ['Class Bicycle (the template)', 'Attributes: colour, gears, current_gear', 'Constructor: __init__(self, colour, gears)', 'Method: change_gear(new_gear)'], { size: 17, weight: 400, fill: C.tealLight, edge: C.tealDark, sw: 3 });
b += arr(350, 242, 220, 320, { color: C.tealDark, marker: 'ahT' });
b += arr(550, 242, 680, 320, { color: C.tealDark, marker: 'ahT' });
b += t(255, 284, 'instantiation', { size: 15, weight: 700, fill: C.tealDark, anchor: 'end' });
b += t(645, 284, 'instantiation', { size: 15, weight: 700, fill: C.tealDark });
b += cell(60, 330, 320, 170, ['Object red', 'red = Bicycle("red", 18)', 'colour: "red"', 'gears: 18', 'current_gear: 7'], { size: 17, fill: C.cream, edge: C.olive, sw: 3 });
b += cell(520, 330, 320, 170, ['Object blue', 'blue = Bicycle("blue", 3)', 'colour: "blue"', 'gears: 3', 'current_gear: 1'], { size: 17, fill: C.cream, edge: C.olive, sw: 3 });
b += ctext(220, 524, 'red.change_gear(7) changes only red', { size: 16, fill: C.muted });
b += ctext(680, 524, 'blue.change_gear(5) is rejected (only 3 gears)', { size: 16, fill: C.muted });
b += ctext(450, 566, 'Each object has its own state; a method call changes only the object it is called on.', { size: 17, weight: 700 });
export const figures = [{
  name: '01-bicycle-objects-state',
  after: '## Objects and instantiation',
  svg: svg(W, 606, 'One class, separate objects', b),
  alt: 'The class Bicycle is a template with attributes colour, gears and current_gear, a constructor and a change_gear method. Instantiation creates the object red with colour red, 18 gears and current gear 7, and the object blue with colour blue, 3 gears and current gear 1, because changing blue to gear 5 is rejected.',
  caption: 'The Bicycle class creates separate objects: red.change_gear(7) changes only red, and blue.change_gear(5) is rejected because blue has 3 gears.',
}];
