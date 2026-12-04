(function(root,factory){
 if(typeof module==="object"&&module.exports){module.exports=factory()}else{root.StandardProfiles=factory()}
})(typeof globalThis!=="undefined"?globalThis:this,function(){
 "use strict";
 const profiles={
  iec:Object.freeze({
   id:"iec",
   label:"بین‌المللی — IEC",
   description:"پروفایل بین‌المللی برای سازمان‌دهی قواعد بر مبنای استانداردهای IEC؛ نسخه و بند هر قاعده باید پیش از استفاده ثبت و بازبینی شود.",
   dataStatus:"فراداده اولیه ثبت شده؛ جداول و قواعد اجرایی هنوز بارگذاری/تأیید نشده‌اند.",
   references:Object.freeze(["IEC 60364 (تأسیسات الکتریکی ساختمان)","IEC 60287 (محاسبه ظرفیت جریان کابل)","IEC 60228 (هادی‌های کابل)"])
  }),
  iran:Object.freeze({
   id:"iran",
   label:"ایران — مقررات ملی و استانداردهای ملی",
   description:"پروفایل ایران برای مقررات ملی ساختمان و استانداردهای ملی مرتبط؛ ویرایش لازم‌الاجرا و اصلاحیه‌ها باید از مرجع رسمی تأیید شوند.",
   dataStatus:"مبحث ۱۳ و خانواده استانداردهای ملی به‌عنوان منابع نامزد ثبت شده‌اند؛ وضعیت آخرین ویرایش و بندها نیازمند تأیید رسمی است.",
   references:Object.freeze(["مبحث ۱۳ مقررات ملی ساختمان (ویرایش لازم‌الاجرا نیازمند تأیید)","استانداردهای ملی INSO (شماره و ویرایش هر سند نیازمند تأیید)"])
  })
 };
 function get(id){return profiles[id]||profiles.iec}
 function list(){return Object.keys(profiles).map(id=>profiles[id])}
 return Object.freeze({get,list});
});
