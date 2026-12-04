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
test("every registered source has traceability metadata",()=>{
 for(const profile of profiles.list()){
  assert.ok(profile.references.length>0);
  assert.ok(profile.documents.length>0);
  for(const document of profile.documents){
   assert.ok(document.id);
   assert.ok(document.title);
   assert.ok(document.publisher);
   assert.ok(document.sourceType);
   assert.ok(document.sourceUrl.startsWith("https://"));
   assert.ok(document.verification);
   assert.ok(document.status);
  }
 }
});
test("Iran source uncertainty is explicit and not marked implementation-ready",()=>{
 const iran=profiles.get("iran");
 assert.match(iran.dataStatus,/تأیید نشده/);
 assert.equal(iran.documents.find(x=>x.id==="IR-INSO-ELECTRICAL-CABLE-STANDARDS").status,"unverified-do-not-use");
 assert.ok(iran.documents.every(x=>x.status!=="approved-for-calculation"));
});
test("IEC records are catalog metadata only, not executable rules",()=>{
 const iec=profiles.get("iec");
 assert.equal(iec.documents.length,5);
 assert.ok(iec.documents.every(x=>x.status==="metadata-verified-rules-not-implemented"));
});
