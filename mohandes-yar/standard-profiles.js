(function(root,factory){
 if(typeof module==="object"&&module.exports){module.exports=factory()}else{root.StandardProfiles=factory()}
})(typeof globalThis!=="undefined"?globalThis:this,function(){
 "use strict";
 const profiles={
  iec:Object.freeze({
   id:"iec",
   label:"بین‌المللی — IEC",
   description:"پروفایل بین‌المللی برای سازمان‌دهی قواعد بر مبنای استانداردهای IEC؛ نسخه و بند هر قاعده باید پیش از استفاده ثبت و بازبینی شود.",
   dataStatus:"فراداده چند سند از کاتالوگ رسمی IEC ثبت شده است؛ قواعد عددی و جداول هنوز به موتور متصل نشده‌اند.",
   references:Object.freeze(["IEC 60364-5-52:2009+AMD1:2024 CSV","IEC 60364-4-43:2023","IEC 60287-1-1:2023","IEC 60228:2023","IEC 60949:1988"]),
   documents:Object.freeze([
    Object.freeze({id:"IEC 60364-5-52:2009+AMD1:2024 CSV",title:"Low-voltage electrical installations — Wiring systems",edition:"3.1",published:"2024-11-22",publisher:"International Electrotechnical Commission (IEC)",sourceType:"official-catalog",sourceUrl:"https://webstore.iec.ch/en/publication/103734",verification:"فراداده و دامنه از کاتالوگ رسمی IEC بررسی شده است.",scope:"انتخاب و نصب سیستم‌های سیم‌کشی؛ شامل ملاحظات انتخاب کابل و افت ولتاژ.",status:"metadata-verified-rules-not-implemented"}),
    Object.freeze({id:"IEC 60364-4-43:2023",title:"Protection for safety — Protection against overcurrent",edition:"4.0",published:"2023-07-19",publisher:"International Electrotechnical Commission (IEC)",sourceType:"official-catalog",sourceUrl:"https://webstore.iec.ch/en/publication/28432",verification:"فراداده و دامنه از کاتالوگ رسمی IEC بررسی شده است.",scope:"حفاظت هادی‌ها در برابر اضافه‌جریان و هماهنگی اقدامات حفاظتی.",status:"metadata-verified-rules-not-implemented"}),
    Object.freeze({id:"IEC 60287-1-1:2023",title:"Electric cables — Calculation of the current rating — Current rating equations and losses",edition:"3.0",published:"2023-05-22",publisher:"International Electrotechnical Commission (IEC)",sourceType:"official-catalog",sourceUrl:"https://webstore.iec.ch/en/publication/68118",verification:"فراداده و دامنه از کاتالوگ رسمی IEC بررسی شده است.",scope:"ظرفیت جریان حالت پایدار؛ وابسته به ساختار کابل و شرایط محیط نصب.",status:"metadata-verified-rules-not-implemented"}),
    Object.freeze({id:"IEC 60228:2023",title:"Conductors of insulated cables",edition:"4.0",published:"2023-12-11",publisher:"International Electrotechnical Commission (IEC)",sourceType:"official-catalog",sourceUrl:"https://webstore.iec.ch/en/publication/71891",verification:"فراداده و دامنه از کاتالوگ رسمی IEC بررسی شده است.",scope:"سطح مقطع اسمی، ساختار رشته‌ها و مقاومت هادی.",status:"metadata-verified-rules-not-implemented"}),
    Object.freeze({id:"IEC 60949:1988",title:"Calculation of thermally permissible short-circuit currents, taking into account non-adiabatic heating effects",edition:"1.0",published:"1988-11-25",publisher:"International Electrotechnical Commission (IEC)",sourceType:"official-catalog",sourceUrl:"https://webstore.iec.ch/en/publication/4016",verification:"صفحهٔ رسمی کاتالوگ IEC و دامنهٔ سند بررسی شده؛ تناسب آن با همه انواع کابل و نسخه‌های ملی باید در طراحی قاعده بررسی شود.",scope:"محاسبه جریان اتصال کوتاه مجاز حرارتی با درنظرگرفتن اثرات غیرآدیاباتیک.",status:"metadata-verified-rules-not-implemented"})
   ])
  }),
  iran:Object.freeze({
   id:"iran",
   label:"ایران — مقررات ملی و استانداردهای ملی",
   description:"پروفایل ایران برای مقررات ملی ساختمان و استانداردهای ملی مرتبط؛ ویرایش لازم‌الاجرا و اصلاحیه‌ها باید از مرجع رسمی تأیید شوند.",
   dataStatus:"مبحث ۱۳ ویرایش سوم (۱۳۹۵) به‌عنوان منبع نامزد با مشخصات کتاب‌شناختی بررسی شده؛ دسترسی مستقیم رسمی و وضعیت غلط‌نامه/اصلاحیه‌ها هنوز تأیید نشده است.",
   references:Object.freeze(["مبحث ۱۳ مقررات ملی ساختمان — ویرایش سوم (۱۳۹۵)، وضعیت اصلاحیه‌ها نیازمند تأیید","استانداردهای ملی INSO — شماره و ویرایش هر سند تا استعلام رسمی ثبت نمی‌شود"]),
   documents:Object.freeze([
    Object.freeze({id:"IR-MB13-1395-ED3",title:"مبحث سیزدهم مقررات ملی ساختمان — طرح و اجرای تأسیسات برقی ساختمان‌ها",edition:"ویرایش سوم",published:"1395",publisher:"وزارت راه و شهرسازی؛ مرکز تحقیقات راه، مسکن و شهرسازی؛ دفتر تدوین مقررات ملی ساختمان",sourceType:"official-listing-with-third-party-mirror",sourceUrl:"https://inbr.ir/%D8%AF%D8%A7%D9%86%D9%84%D9%88%D8%AF-%D9%85%D8%A8%D8%AD%D8%AB-13",mirrorUrl:"https://dl16.acedco.com/0%3A/BiuldingRules/Mabhas-13-1395-V3.pdf",errataEvidenceUrl:"https://t.me/s/ravabetomoumi_nezam_kj?before=3192",verification:"نمایه جست‌وجوی وبگاه رسمی دفتر مقررات ملی، صفحه دانلود مبحث ۱۳ را با عنوان ویرایش سوم ۱۳۹۵ نشان می‌دهد؛ دریافت مستقیم صفحه در زمان بررسی با خطای 403 روبه‌رو شد. نسخه PDF روی میزبان شخص ثالث است. یک اطلاعیه بازنشرشده از رسانه رسمی سازمان نظام مهندسی خراسان جنوبی می‌گوید غلط‌نامه ابلاغی ۱۴/۱۲/۱۳۹۵ برای چاپ‌های اول و دوم بوده و از چاپ سوم در متن اعمال شده؛ اصل ابلاغیه و وضعیت اصلاحات بعدی هنوز مستقیم از دفتر مقررات ملی تأیید نشده است.",scope:"مقررات طراحی و اجرای تأسیسات برقی ساختمان‌ها؛ دامنه فصل‌ها و جداول باید از نسخه رسمی و اصلاح‌شده استخراج شود.",status:"candidate-source-official-currentness-unverified"}),
    Object.freeze({id:"IR-INSO-ELECTRICAL-CABLE-STANDARDS",title:"استانداردهای ملی ایران مرتبط با سیم و کابل",edition:"شماره و ویرایش تعیین نشده",published:null,publisher:"سازمان ملی استاندارد ایران (INSO)",sourceType:"official-catalog-entry-pending",sourceUrl:"https://www.inso.gov.ir/",verification:"شماره استاندارد، عنوان رسمی، ویرایش معتبر و وضعیت اعتبار هنوز از کاتالوگ رسمی استعلام نشده؛ هیچ قاعده‌ای از این ردیف قابل اجرا نیست.",scope:"مشخصات محصول، هادی، عایق و آزمون‌های سیم و کابل؛ هر استاندارد باید جداگانه شناسایی شود.",status:"unverified-do-not-use"})
   ])
  })
 };
 function get(id){return profiles[id]||profiles.iec}
 function list(){return Object.keys(profiles).map(id=>profiles[id])}
 return Object.freeze({get,list});
});
