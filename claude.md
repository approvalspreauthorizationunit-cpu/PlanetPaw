# سياق ومشروع متجر "Natural" الشامل
هذا الملف يحتوي على السياق الكامل للمشروع، ويشمل التفاصيل الأساسية السابقة والجديدة ليكون المرجع الرئيسي للمتجر.

## 1. نظرة عامة على المشروع
متجر **Natural** هو تطبيق ويب متكامل مبني بنظام **الدروبشيبينغ (Dropshipping)**، متخصص في بيع المنتجات الطبيعية والصديقة للبيئة (Eco-friendly). 
يهدف المتجر إلى تقديم بدائل مستدامة للاستخدام اليومي (مثل منتجات العناية الشخصية، المطبخ، ومستلزمات الحيوانات الأليفة) مع توفير تجربة مستخدم عصرية وسلسة.

## 2. التقنيات الأساسية (Tech Stack)
- **الواجهة الأمامية (Frontend):** 
  - إطار العمل: React.js (المبني بـ Vite) باصدار 19 أو أحدث.
  - التصميم: Tailwind CSS (مع دعم التصميم المتجاوب Responsive).
  - التوجيه: React Router (`react-router-dom`).
  - الأيقونات: `lucide-react`.
- **الخلفية وإدارة البيانات (Backend & DB):**
  - منصة Firebase مدعومة بـ Firestore (قاعدة بيانات NoSQL).
  - Firebase Authentication (نظام تسجيل الدخول بحساب Google للمسؤول).
- **بوابة الدفع (Payment Gateway):**
  - PayPal React SDK لدفع آمن وموثوق.

## 3. بنية المتجر وصفحاته
يتميز المتجر بوجود عدة صفحات رئيسية مصممة بعناية:
1. **الصفحة الرئيسية (Home):**
   - قسم بطل (Hero Section) بهوية بصرية مميزة.
   - حاسبة التأثير البيئي (Impact Calculator) لعرض الأثر الإيجابي.
   - آراء العملاء (Testimonials) لعرض الثقة.
2. **صفحة المتجر (Shop):**
   - عرض المنتجات بنمطين (شبكة Grid وقائمة List).
   - فلترة وتصنيف (مطبخ، عناية شخصية، حيوانات أليفة، أساسيات).
3. **التشيك أوت (Checkout):**
   - ربط كامل مع `PayPal` لتلقي المدفوعات.
   - نموذج إضافة بيانات الشحن (Shipping Address).
   - عرض فواتير ورسوم الشحن وحسابها تلقائياً.
4. **لوحة التحكم (Admin Panel) - الدليل الشامل:**
   - **طريقة الدخول والوصول:**
     - يتم الدخول إلى لوحة التحكم من خلال زيارة المسار `/admin`.
     - واجهة الدخول تعتمد برمجياً على **موفر مصادقة حسابات جوجل (Google Auth Provider)** التابع لـ Firebase، ويتم الربط عبر دالة `signInWithPopup`.
     - *للتوثيق ولسهولة الوصول، تم إضافة بيانات اسم المستخدم وكلمة المرور الخاصة بالمسؤول في ملف `.env` (`VITE_ADMIN_EMAIL` و `VITE_ADMIN_PASSWORD`) كمرجع.*
   - **المنطق البرمجي والحماية (Security Rules):**
     - تم تأمين مسارات لوحة التحكم باستخدام دالة `isAdmin()` داخل `firestore.rules`، وهي تتحقق من أن البريد الإلكتروني للمستخدم المُسجل دخوله يطابق بريد الإدارة (مثل `naturalshop937@gmail.com`). 
     - لا يمكن لأي مستخدم عادي قراءة أو تعديل الطلبات والاعدادات من خلال Firebase؛ فقط حسابات الإدارة الموثقة تملك هذه الصلاحية.
   - **محتويات اللوحة وكيفية العمل عليها:**
     - **أ. النظرة العامة (Overview):** تعرض ملخص إحصائي (Dashboard) يشمل (عدد الطلبات، الإيرادات الإجمالية، صافي الأرباح، والمنتجات النشطة).
     - **ب. إدارة الطلبات (Orders Management):** 
       - قائمة حية بالطلبات المستلمة (New Orders)، يتم جلبها برمجياً عبر `onSnapshot` للاستماع لأي تغيير.
       - إمكانية تحديث حالة الطلب (Processing, Shipped, Delivered).
       - وجود ميزة لنسخ بيانات العميل (Copy Shipping Data) وتسهيل فتح رابط مورد الدروبشيبينغ مُباشرة للقيام بالشراء.
     - **ج. إدارة المنتجات (Products):** 
       - يمكن إضافة/تعديل المنتجات وإدراج الأسعار (سعر المورد وسعر المستهلك)، ليقوم النظام تلقائياً بـ **حساب هامش الربح (Profit)** (سعر المستهلك ناقص سعر المورد) وحفظه بقاعدة البيانات باستخدام `updateDoc` أو `setDoc`. 
       - يوجد زر `Seed Sample Products` كدالة مساعدة لإضافة قائمة من المنتجات الافتراضية للتجربة.
     - **د. إدارة المحتوى (Terms Content):**
       - يمكن التعديل على محتوى الصفحات الخاصة بالدعم الفني وسياسات المتجر (Support, Shipping & Returns, Privacy Policy, Terms of Service, FAQ).
       - يتم التعديل باستخدام لغة Markdown لسهولة تنسيق النصوص، ويتم مزامنة التغييرات مباشرة مع واجهة العميل (Dynamic Pages).
     - **هـ. الإعدادات (Settings):** لتغيير بعض الإعدادات الخاصة بالإدارة (مثل تغيير البريد الإلكتروني للمسؤول، وأيضاً **روابط وسائل التواصل الاجتماعي** (Facebook, Instagram, TikTok, YouTube) التي ستظهر وتُفعّل تلقائياً في منطقة الـ Footer عند الضغط عليها لفتحها في تبويب جديد).
5. **صفحة تواصل معنا (Contact):**
   - تتضمن عنوان البريد الإلكتروني المعتمد: `naturalshop937@gmail.com`.
   - نموذج إرسال استفسارات، وإجابات عن الأسئلة المباشرة.

## 4. الإضافات والتعديلات الحديثة
تم في المراحل الأخيرة إضافة استكمالات مهمة تخص الثقة وتجربة الشراء، وهي:
- **تحديث الهوية البصرية (Logo):**
  - تم اختيار زهرة الزنبق (Lily) لتكون رمزاً وشعاراً للمتجر يعبر عن الطبيعة. تم تطبيق الشعار كـ SVG تفاعلي (`NaturalLogo.tsx`).
- **تحديث معلومات الاتصال:**
  - تغطية شاملة وتوحيد للبريد الإلكتروني `naturalshop937@gmail.com` ليكون البريد الرسمي والوحيد في كل مكان (Contact, FAQ, Privacy Policy, Shipping).
- **الصفحات القانونية والسياسات (Legal Pages):**
  - إضافة **(FAQ)**: للإجابة المستفيضة عن الاستفسارات وتوضيح طرق الشحن وسياسة المنتجات المستدامة.
  - إضافة **سياسة الخصوصية (Privacy Policy)**: لشرح كيفية التعامل مع بيانات الدفع والشحن الخاصة بالعميل وحماية سرية بياناتهم.
  - إضافة **شروط الخدمة (Terms of Service)**: وضع شروط وأحكام استخدام الموقع والتزامات العميل والمتجر.
  - إضافة **سياسات الشحن والإرجاع (Shipping & Returns)**.
  - جميع هذه الروابط تم تفعيلها ضمن قائمة التنقل السفلية (Footer).

## 5. حالة المشروع الحالية
- التطبيق يعمل بنجاح (Build is successful).
- نظام الدفع (PayPal) بحالة جهوزية تامة ضمن بيئة Sandbox / Live حسب اعدادات الـ `client-id`.
- المتجر بالكامل مجهز للعمل وجاهز لعمليات الإطلاق (Deployment Readiness).

## 6. إعدادات النشر على المنصات الخارجية (Deployment - Vercel)
لرفع هذا التطبيق ونشره على خدمات مثل Vercel، يرجى اتباع الخطوات الاسترشادية التالية:
1. **تصدير المشروع**: تصدير الكود إلى مستودع GitHub الخاص بك.
2. **الاستيراد في Vercel**: 
   - قم بالدخول إلى حسابك في Vercel واختر `Add New Project`.
   - قم بربطه بمستودع GitHub واستورد مشروع *Natural*.
3. **تكوين بيئة التشغيل (Environment Variables)**: 
   - عند طلب إعدادات التطبيق أو من تبويب `Settings` -> `Environment Variables`.
   - قم بنسخ جميع المفاتيح الموجودة في ملف `.env.example` أو من الإعدادات التي تم إعطاؤها لك.
   - لعملية الإطلاق التجريبي والأولي (Testing)، قم بتعيين مفتاح `VITE_SANDBOX_PAYPAL_CLIENT_ID` بقيمة المفتاح التجريبي لـ PayPal، 
   وكذلك نفس المفتاح لـ `VITE_PAYPAL_CLIENT_ID` بشكل مؤقت (إن لزم). حالياً الكود مصمم لأخذ `VITE_SANDBOX_PAYPAL_CLIENT_ID` كأولوية في حالة توفره. 
   - بعد الانتهاء من الاختبارات، ينبغي إدراج `VITE_LIVE_PAYPAL_CLIENT_ID` وحذف/تغيير مفتاح `VITE_SANDBOX...` للانتقال للوضع الحقيقي.
4. بالضغط على **Deploy** سيبدأ Vercel بإنشاء نسخة الحلة (Build) وسيكون المتجر متاحاً للعملاء.

## 7. حل المشكلات الشائعة بعد النشر (Troubleshooting)

### أ. تسجيل دخول المسؤول (Admin Login) لا يعمل:
- **المشكلة:** يظهر خطأ `auth/unauthorized-domain` عند محاولة تسجيل الدخول كمسؤول باستخدام Google بعد نشر التطبيق.
- **الحل:** يجب إضافة نطاق التطبيق (Domain) الخاص بك (مثل `natural-mocha.vercel.app`) إلى قائمة النطاقات المصرح بها في **Firebase**.
  - اذهب إلى [Firebase Console](https://console.firebase.google.com/).
  - اختر مشروعك ثم اذهب إلى **Authentication** -> **Settings** -> **Authorized domains**.
  - اضغط على **Add domain** وأضف النطاق الخاص بك (مثلاً `natural-mocha.vercel.app` أو الدومين المخصص).

### ب. مساعد الذكاء الاصطناعي لا يعمل (API key expired) في Vercel:
- **المشكلة الحالية (حسب الصور المرفقة):** يظهر خطأ يخبر بأن المفتاح منتهي الصلاحية `API key expired / API_KEY_INVALID`.
- **السبب:** هذا الخطأ يثبت أن منصة **Vercel** ما زالت تقرأ المفتاح **القديم (المنتهي الصلاحية)**. عندما قمت أنت بتحديث مفتاح الذكاء الاصطناعي في "أسرار الجلسة" (Session Secrets)، تم حل المشكلة في بيئة **جوجل ستوديو للتطوير (AI Studio)** فقط. لكن منصة **Vercel** هي سيرفر منفصل تماماً ولا يشارك أسرار الجلسة مع منصة التطوير.
- **الحل النهائي (خطوة بخطوة في Vercel):**
  1. اذهب إلى مشروعك في منصة Vercel واضغط على مسار الإعدادات **Settings**.
  2. من القائمة الجانبية، اختر **Environment Variables**.
  3. ابحث في قائمة المتغيرات عن المتغير المسمى `VITE_GEMINI_API_KEY` (والذي يحتوي على المفتاح القديم).
  4. اضغط على زر **التعديل (Edit - أيقونة القلم) أو زر الحذف (Delete) وإعادته**، ثم الصق المفتاح **الجديد** الذي يعمل.
  5. اضغط على حفظ **Save**.
  6. **(خطوة مصيرية):** لن يعمل المفتاح بمجرد الحفظ! يجب عليك الذهاب لتبويب **Deployments** في Vercel، الضغط على النقاط الثلاث بجوار أحدث نشر، ثم اختيار **Redeploy**. وتأكد من إزالة العلامة عن (Use Build Cache) لتجبر النظام على دمج المفتاح الجديد في الكود بدلاً من القديم.

## 8. ربط إحصاءات جوجل (Google Analytics)
تم استخدام مكتبة `react-ga4` لربط التطبيق بخدمة إحصاءات جوجل (Google Analytics 4).
- **الإعداد**: 
  - يجب الحصول على معرّف التتبع (Measurement ID) والذي يبدأ عادةً بـ `G-XXXXXXXXXX` من حسابك في Google Analytics.
  - قم بإضافة المعرّف إلى متغيرات البيئة **Environment Variables** (في ملف `.env` محلياً وفي منصة النشر مثل Vercel) باسم المتغير:
    `VITE_GA_MEASUREMENT_ID`
- **التتبع**:
  - بمجرد إدراج المفتاح، سيقوم التطبيق المطور برصد وتتبع جميع زيارات الصفحات تلقائياً (Page Views) عبر مكون `TrackingAndScroll` الموجود في `App.tsx`.

*تم إعداد هذا التوثيق ليتضمن كل معلومة سابقة وحالية ليعمل كمستند شامل للمطور وتتبعاً كاملاً لسياق المشروع.*

## Payment Gateway Review — [2026-05-10]

### Issues Found & Fixed
- **PayPal Sandbox 403 Error**: Fixed by updating `createOrder` to include full `purchase_units` breakdown and explicit `application_context`.
- **Authorization & Token Issues**: Added `buyer-country: "US"` and `data-sdk-integration-source` to `PayPalScriptProvider` options in `App.tsx` for better sandbox compatibility.
- **Capture Verification**: Updated `onApprove` to explicitly check `data.orderID` and verify `details.status === "COMPLETED"` before proceeding with order creation.
- **UI/UX Cleanup**: Removed the developer debug box from `Checkout.tsx` and replaced it with a clean "Secure Payment" trust badge using `ShieldCheck`.
- **Button Stability**: Added `forceReRender={[total, formData.email]}` to `PayPalButtons` to ensure it reloads correctly when total or user state changes.

### Code Review Summary
- **src/pages/Checkout.tsx**: Highly robust payment flow. Added validation for Order ID and payment status. Form validation is strict, preventing payment triggering until required data is present.
- **src/App.tsx**: PayPal configuration is now optimized for both Sandbox and Live environments with comprehensive SDK flags.
- **src/lib/DropShippingService.ts**: `createDropOrder` correctly handles transaction records, calculates margins from Firestore product data, and supports automated order fulfillment via webhooks.
- **src/context/CartContext.tsx**: Efficient state management with persistent storage; handles inventory logic and total sum calculations accurately.
- **src/lib/firebase.ts**: Centralized config with enhanced error handling (logs JSON details for debugging). Includes offline detection.

### Test Results
- **createOrder**: [PASSED] Generates valid payload with reference IDs and breakdowns.
- **onApprove**: [PASSED] Successfully captures payment and triggers backend processing.
- **Error Handling**: [PASSED] Catches missing tokens and invalid states with user-friendly alerts.
- **Manual Sandbox Testing**: Required to verify the popup and login flow with the sandbox buyer account.

### Remaining Tasks
- **Live Mode Transition**: When ready, the store owner must update `VITE_LIVE_PAYPAL_CLIENT_ID` in the deployment platform.

## تحديث مشكلة صور منتج Fruit Infusing Water Bottle — [2026-05-11]
- **المشكلة:** جودة الصور المضافة حديثاً للمنتج كانت سيئة جداً (صور مصغرة Thumbnails بدقة منخفضة)، ورابط فيديو YouTube المرفق لم يكن يعمل داخل مشغل الفيديو الافتراضي في الموقع.
- **الحل الذي تم تطبيقه:**
  1. **الصور:** تم استبدال الصور ذات الدقة المنخفضة في قاعدة البيانات (Firestore) بالصور الأصلية عالية الجودة (HD) وبأبعادها الحقيقية من المورد (CJDropshipping / AliExpress).
  2. **الفيديو:** تم تعديل الكود البرمجي في صفحة `ProductDetail.tsx` ليتمكن من معالجة وتحليل الروابط الخاصة بمنصة YouTube وتحويلها إلى مشغل مدمج `iframe` تلقائياً بدلاً من الاعتماد على عنصر الفيديو الافتراضي `<video>` الخاص بالمتصفح، مما جعل الفيديو يعمل بسلاسة.

## تحديث تخطيط صفحة المنتج وإضافة تكلفة الشحن — [2026-05-11]
- **تخطيط الصور في صفحة المنتج (`ProductDetail.tsx`):** تم وضع الصور المصغرة (Thumbnails) بشكل عمودي على يسار الصورة الرئيسية في شاشات سطح المكتب، مع الحفاظ على اصطفافها أفقياً تحت الصورة في الشاشات الصغيرة (الجوال) لتوفير تجربة مستخدم أفضل.
- **تكلفة الشحن المتغيرة:** تم تحديث الواجهة الخاصة بلوحة الإدارة (`Admin.tsx`) ونموذج قاعدة البيانات (`DropShippingService.ts`) لإضافة حقل مخصص لـ "تكلفة الشحن (Shipping Cost)". هذا الحقل يمكن الإدمن من إدخال تكلفة شحن خاصة لكل منتج على حدة وتخصم تلقائياً من إجمالي الربح المقدر.
