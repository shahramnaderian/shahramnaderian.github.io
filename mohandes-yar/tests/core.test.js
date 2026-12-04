"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const core=require("../core.js");
test("single-phase current calculation",()=>assert.ok(Math.abs(core.currentFromPower({powerW:5000,voltageV:230,powerFactor:.9,phase:1})-24.154589)<.001));
test("three-phase current calculation",()=>assert.ok(Math.abs(core.currentFromPower({powerW:30000,voltageV:400,powerFactor:.9,phase:3})-48.1125)<.01));
test("single-phase power calculation",()=>assert.equal(core.powerFromCurrent({currentA:10,voltageV:230,powerFactor:1,phase:1}),2300));
test("three-phase power calculation",()=>assert.ok(Math.abs(core.powerFromCurrent({currentA:10,voltageV:400,powerFactor:1,phase:3})-6928.203)<.01));
test("demand applies user-provided simultaneity",()=>{const r=core.demand({installedPowerKW:30,simultaneity:.8,powerFactor:.9,voltageV:400,phase:3});assert.equal(r.demandKW,24);assert.ok(r.currentA>0)});
test("zero simultaneity returns zero demand and current",()=>assert.deepEqual(core.demand({installedPowerKW:10,simultaneity:0,voltageV:400,phase:3}),{demandKW:0,currentA:0}));
test("zero simultaneity still validates voltage, power factor and phase",()=>{assert.throws(()=>core.demand({installedPowerKW:10,simultaneity:0,voltageV:0,phase:3}),RangeError);assert.throws(()=>core.demand({installedPowerKW:10,simultaneity:0,voltageV:400,powerFactor:0,phase:3}),RangeError);assert.throws(()=>core.demand({installedPowerKW:10,simultaneity:0,voltageV:400,phase:2}),RangeError)});
test("single-phase resistive voltage drop includes return path",()=>{const r=core.resistiveVoltageDrop({currentA:10,lengthM:20,areaMm2:2.5,resistivity:.0175,phase:1,voltageV:230});assert.ok(Math.abs(r.dropV-2.8)<1e-9)});
test("three-phase resistive voltage drop",()=>{const r=core.resistiveVoltageDrop({currentA:10,lengthM:20,areaMm2:2.5,resistivity:.0175,phase:3,voltageV:400});assert.ok(Math.abs(r.dropV-2.424871)<.00001)});
test("voltage drop rejects invalid electrical inputs",()=>{assert.throws(()=>core.resistiveVoltageDrop({currentA:0,lengthM:20,areaMm2:2.5,phase:1,voltageV:230}),RangeError);assert.throws(()=>core.resistiveVoltageDrop({currentA:10,lengthM:20,areaMm2:2.5,phase:2,voltageV:230}),RangeError)});
test("cable takeoff includes waste",()=>{const r=core.cableTakeoff({runs:12,lengthM:8,cores:3,wastePercent:10});assert.equal(r.baseM,288);assert.equal(r.totalM,316.8)});
test("rejects invalid power factor",()=>assert.throws(()=>core.currentFromPower({powerW:1000,voltageV:230,powerFactor:1.2,phase:1}),RangeError));
test("rejects invalid phase",()=>assert.throws(()=>core.currentFromPower({powerW:1000,voltageV:230,powerFactor:1,phase:2}),RangeError));
test("rejects negative simultaneity",()=>assert.throws(()=>core.demand({installedPowerKW:10,simultaneity:-.1,voltageV:400,phase:3}),RangeError));
test("voltage-drop assessment uses the project-provided limit",()=>{assert.equal(core.assessVoltageDrop({dropPercent:2.5,limitPercent:3}).status,"within-limit");assert.equal(core.assessVoltageDrop({dropPercent:3.5,limitPercent:3}).status,"above-limit");assert.equal(core.assessVoltageDrop({dropPercent:3,limitPercent:3}).marginPercent,0)});
test("voltage-drop assessment rejects invalid limits",()=>{assert.throws(()=>core.assessVoltageDrop({dropPercent:2,limitPercent:0}),RangeError);assert.throws(()=>core.assessVoltageDrop({dropPercent:NaN,limitPercent:3}),RangeError)});

test("power/current conversions are inverse-consistent for both phases",()=>{for(const phase of [1,3]){const args={currentA:17.3,voltageV:phase===1?230:400,powerFactor:.87,phase};const powerW=core.powerFromCurrent(args);const currentA=core.currentFromPower({powerW,voltageV:args.voltageV,powerFactor:args.powerFactor,phase});assert.ok(Math.abs(currentA-args.currentA)<1e-10)}});

test("power factor accepts inclusive documented boundaries",()=>{for(const powerFactor of [.1,1])assert.ok(core.currentFromPower({powerW:1000,voltageV:230,powerFactor,phase:1})>0)});

test("power and demand reject non-finite numeric inputs",()=>{for(const bad of [NaN,Infinity,-Infinity]){assert.throws(()=>core.currentFromPower({powerW:bad,voltageV:230,phase:1}),RangeError);assert.throws(()=>core.powerFromCurrent({currentA:10,voltageV:bad,phase:1}),RangeError);assert.throws(()=>core.demand({installedPowerKW:10,simultaneity:bad,voltageV:400,phase:3}),RangeError)}});

test("voltage drop scales linearly with current and cable length",()=>{const base={currentA:10,lengthM:20,areaMm2:4,resistivity:.0175,phase:1,voltageV:230};const a=core.resistiveVoltageDrop(base);const b=core.resistiveVoltageDrop({...base,currentA:20});const c=core.resistiveVoltageDrop({...base,lengthM:40});assert.ok(Math.abs(b.dropV-2*a.dropV)<1e-12);assert.ok(Math.abs(c.dropV-2*a.dropV)<1e-12)});

test("voltage-drop inputs reject non-finite and non-positive values",()=>{for(const field of ["currentA","lengthM","areaMm2","resistivity","voltageV"]){for(const bad of [0,-1,NaN,Infinity]){const args={currentA:10,lengthM:10,areaMm2:2.5,resistivity:.0175,voltageV:230,phase:1,[field]:bad};assert.throws(()=>core.resistiveVoltageDrop(args),RangeError)}}});

test("cable takeoff accepts zero and maximum waste boundaries",()=>{assert.deepEqual(core.cableTakeoff({runs:1,lengthM:10,cores:2,wastePercent:0}),{baseM:20,totalM:20});assert.deepEqual(core.cableTakeoff({runs:1,lengthM:10,cores:2,wastePercent:100}),{baseM:20,totalM:40})});

test("cable takeoff rejects invalid dimensions and waste",()=>{for(const field of ["runs","lengthM","cores"]){for(const bad of [0,-1,NaN,Infinity])assert.throws(()=>core.cableTakeoff({runs:1,lengthM:10,cores:2,[field]:bad}),RangeError)}for(const bad of [-.01,100.01,NaN,Infinity])assert.throws(()=>core.cableTakeoff({runs:1,lengthM:10,cores:2,wastePercent:bad}),RangeError)});

test("voltage-drop assessment handles its comparison boundary and rejects non-finite values",()=>{assert.deepEqual(core.assessVoltageDrop({dropPercent:0,limitPercent:1}),{status:"within-limit",marginPercent:1});assert.equal(core.assessVoltageDrop({dropPercent:1,limitPercent:1}).status,"within-limit");for(const bad of [NaN,Infinity,-1,1001])assert.throws(()=>core.assessVoltageDrop({dropPercent:bad,limitPercent:3}),RangeError);for(const bad of [NaN,Infinity,0,-1])assert.throws(()=>core.assessVoltageDrop({dropPercent:2,limitPercent:bad}),RangeError)});
