"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const profiles=require("../standard-profiles.js");
test("both IEC and Iran profiles are available",()=>{
 assert.deepEqual(profiles.list().map(p=>p.id),["iec","iran"]);
 assert.equal(profiles.get("iec").label,"بین‌المللی — IEC");
 assert.equal(profiles.get("iran").label,"ایران — مقررات ملی و استانداردهای ملی");
});
test("unknown profile safely falls back to IEC",()=>{
 assert.equal(profiles.get("unknown").id,"iec");
});
test("profiles clearly state that normative tables are not yet approved",()=>{
 for(const profile of profiles.list()){
  assert.match(profile.dataStatus,/هنوز|نیازمند|تأیید/);
  assert.ok(profile.references.length>0);
 }
});
