# Header & Footer Partials

Use these snippets to copy/paste the exact header and footer into other pages to maintain consistency.

## Header

```html
  <!-- A. Top Bar -->
  <div class="bg-soft text-sm border-b border-line py-2 hidden md:block">
    <div class="max-w-container mx-auto px-4 flex justify-between items-center">
      <div class="flex items-center gap-2 text-muted">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        <span id="current-date-time">19 يونيو 2026 4:20 م</span>
      </div>
      <div class="flex items-center gap-2 text-ink font-medium text-xs">
        <span>جمعية أهلية مسجّلة بالمركز الوطني لتنمية القطاع غير الربحي — رقم 2058</span>
        <div class="w-6 h-6 bg-moc/10 rounded-full flex items-center justify-center text-moc text-[10px]">ن</div>
      </div>
    </div>
  </div>

  <!-- B. Main Header -->
  <header class="bg-white sticky top-0 z-40 border-b border-line shadow-sm">
    <div class="max-w-container mx-auto px-4 py-4 flex justify-between items-center">
      
      <!-- Logo -->
      <a href="index.html" class="flex items-center gap-3">
        <div class="w-12 h-12 bg-moc rounded flex items-center justify-center text-white font-bold text-xl">شعار</div>
        <div class="flex flex-col">
          <span class="font-bold text-xl text-ink">جمعية أصدقاء السعودية</span>
          <span class="text-xs text-muted">Saudi Friendship Association</span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden lg:flex items-center gap-2">
        <div class="relative group">
          <a href="#" class="nav-item active">
            عن الجمعية
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
          </a>
          <div class="dropdown-menu">
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">من نحن</a>
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">كلمة رئيس مجلس الإدارة</a>
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">الأهداف الاستراتيجية</a>
          </div>
        </div>

        <div class="relative group">
          <a href="#" class="nav-item">
            المركز الإعلامي
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
          </a>
          <div class="dropdown-menu">
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">الأخبار</a>
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">الفعاليات</a>
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">مكتبة الصور</a>
          </div>
        </div>

        <div class="relative group">
          <a href="#" class="nav-item">
            برامجنا
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
          </a>
          <div class="dropdown-menu">
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">البرامج الثقافية</a>
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">التطوع</a>
          </div>
        </div>

        <div class="relative group">
          <a href="#" class="nav-item">
            الحوكمة
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
          </a>
          <div class="dropdown-menu">
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">اللوائح والسياسات</a>
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">التقارير المالية</a>
          </div>
        </div>

        <div class="relative group">
          <a href="#" class="nav-item">
            التواصل
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
          </a>
          <div class="dropdown-menu">
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">اتصل بنا</a>
            <a href="#" class="block px-4 py-2 text-sm hover:bg-soft">الأسئلة الشائعة</a>
          </div>
        </div>
      </nav>

      <!-- Search & Language -->
      <div class="hidden lg:flex items-center gap-6">
        <button class="flex items-center gap-2 text-ink hover:text-moc transition-colors" aria-label="بحث">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <span class="font-medium">بحث</span>
        </button>
        <div class="w-px h-6 bg-line"></div>
        <button class="flex items-center gap-2 text-ink hover:text-moc transition-colors" aria-label="تغيير اللغة إلى الإنجليزية">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>
          <span class="font-medium">English</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
        </button>
      </div>

      <!-- Mobile Menu Button -->
      <button id="mobile-menu-btn" class="lg:hidden p-2 text-ink hover:bg-soft rounded-md" aria-label="فتح القائمة">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>

    </div>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="lg:hidden bg-white border-t border-line">
      <div class="px-4 py-2 space-y-1">
        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium bg-moc text-white">عن الجمعية</a>
        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-ink hover:bg-soft hover:text-moc">المركز الإعلامي</a>
        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-ink hover:bg-soft hover:text-moc">برامجنا</a>
        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-ink hover:bg-soft hover:text-moc">الحوكمة</a>
        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-ink hover:bg-soft hover:text-moc">التواصل</a>
        <div class="border-t border-line my-2"></div>
        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-ink hover:bg-soft hover:text-moc">بحث</a>
        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-ink hover:bg-soft hover:text-moc">English</a>
      </div>
    </div>
  </header>
```

## Footer

```html
  <!-- D. Footer -->
  <footer class="bg-white border-t border-line mt-auto">
    <div class="max-w-container mx-auto px-4 pt-12 pb-6">
      
      <!-- Feedback Section (Top of footer as in mockups) -->
      <div class="flex flex-col sm:flex-row justify-between items-center pb-8 border-b border-line mb-8 gap-4">
        <div class="text-sm text-muted">
          تاريخ آخر تعديل : 19/06/2026 - 04:20 م بتوقيت السعودية
        </div>
        <div class="flex items-center gap-4">
          <span class="text-sm font-medium">هل كانت هذه الصفحة مفيدة؟</span>
          <div class="flex gap-2">
            <button class="bg-moc text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-moc-dark transition-colors">نعم</button>
            <button class="bg-white border border-line text-ink px-6 py-2 rounded-md text-sm font-medium hover:bg-soft transition-colors">لا</button>
          </div>
          <span class="text-xs text-muted ms-4">17.83% من المستخدمين قالوا نعم من 129 تعليقات</span>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <!-- Col 1 -->
        <div>
          <h3 class="font-bold text-lg mb-6 relative pb-2 inline-block">
            نظرة عامة
            <span class="absolute bottom-0 start-0 w-1/2 h-1 bg-moc rounded-full"></span>
          </h3>
          <ul class="space-y-3">
            <li><a href="#" class="footer-link">من نحن</a></li>
            <li><a href="#" class="footer-link">كلمة رئيس مجلس الإدارة</a></li>
            <li><a href="#" class="footer-link">الهيئات الثقافية</a></li>
            <li><a href="#" class="footer-link">البيانات المفتوحة</a></li>
            <li><a href="#" class="footer-link">الأخبار</a></li>
          </ul>
        </div>

        <!-- Col 2 -->
        <div>
          <h3 class="font-bold text-lg mb-6 relative pb-2 inline-block">
            الدعم والمساعدة
            <span class="absolute bottom-0 start-0 w-1/2 h-1 bg-moc rounded-full"></span>
          </h3>
          <ul class="space-y-3">
            <li><a href="#" class="footer-link">تسجيل الموردين</a></li>
            <li><a href="#" class="footer-link">تواصل معنا</a></li>
            <li><a href="#" class="footer-link">الأسئلة الشائعة</a></li>
            <li><a href="#" class="footer-link">التوظيف</a></li>
          </ul>
        </div>

        <!-- Col 3 -->
        <div>
          <h3 class="font-bold text-lg mb-6 relative pb-2 inline-block">
            روابط مهمة
            <span class="absolute bottom-0 start-0 w-1/2 h-1 bg-moc rounded-full"></span>
          </h3>
          <ul class="space-y-3">
            <li><a href="#" class="footer-link flex items-center gap-2">المنصة الوطنية الموحدة <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a></li>
            <li><a href="#" class="footer-link flex items-center gap-2">منصة البيانات المفتوحة <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a></li>
            <li><a href="#" class="footer-link flex items-center gap-2">الاستراتيجية الوطنية للبيانات <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a></li>
            <li><a href="#" class="footer-link flex items-center gap-2">رؤية السعودية 2030 <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a></li>
          </ul>
        </div>

        <!-- Col 4 -->
        <div>
          <h3 class="font-bold text-lg mb-6 relative pb-2 inline-block">
            وسائل التواصل الاجتماعي
            <span class="absolute bottom-0 start-0 w-1/2 h-1 bg-moc rounded-full"></span>
          </h3>
          <div class="grid grid-cols-3 gap-3 mb-8 w-fit">
            <a href="#" class="social-icon" aria-label="LinkedIn">in</a>
            <a href="#" class="social-icon" aria-label="Instagram">ig</a>
            <a href="#" class="social-icon" aria-label="Facebook">fb</a>
            <a href="#" class="social-icon" aria-label="X">x</a>
            <a href="#" class="social-icon" aria-label="TikTok">tk</a>
            <a href="#" class="social-icon" aria-label="Snapchat">sc</a>
            <a href="#" class="social-icon" aria-label="YouTube">yt</a>
            <a href="#" class="social-icon" aria-label="WhatsApp">wa</a>
          </div>

          <h3 class="font-bold text-lg mb-4">النشرة البريدية</h3>
          <form class="flex gap-2">
            <input type="email" placeholder="البريد الإلكتروني" class="flex-1 bg-soft border border-line rounded-md px-4 py-2 text-sm focus:outline-none focus:border-moc focus:ring-1 focus:ring-moc w-full" required>
            <button type="submit" class="bg-moc text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-moc-dark transition-colors">اشترك</button>
          </form>
        </div>
      </div>

      <!-- Bottom Footer -->
      <div class="border-t border-line pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div class="flex items-center gap-6">
          <div class="w-24 h-12 bg-gray-200 rounded flex items-center justify-center text-xs text-muted">Vision 2030</div>
          <div class="w-24 h-12 bg-moc/10 rounded flex items-center justify-center text-xs text-moc font-bold">شعار الجمعية</div>
        </div>

        <div class="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm">
          <span class="text-muted">© 2026 جميع الحقوق محفوظة لجمعية أصدقاء السعودية</span>
          <div class="flex gap-4">
            <a href="#" class="hover:text-moc transition-colors">خريطة الموقع</a>
            <span class="text-line">|</span>
            <a href="#" class="hover:text-moc transition-colors">شروط الاستخدام</a>
            <span class="text-line">|</span>
            <a href="#" class="hover:text-moc transition-colors">سياسة الخصوصية</a>
          </div>
        </div>
        
      </div>
    </div>
  </footer>

  <!-- E. Floating Buttons -->
  <!-- Left Side: Accessibility Tools -->
  <div class="fixed start-0 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-50">
    <button class="bg-moc text-white w-10 h-10 flex items-center justify-center rounded-e-lg shadow-lg hover:bg-moc-dark transition-colors" aria-label="أدوات الوصول - التباين" title="التباين">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
    </button>
    <button class="bg-moc text-white w-10 h-10 flex items-center justify-center rounded-e-lg shadow-lg hover:bg-moc-dark transition-colors" aria-label="أدوات الوصول - تكبير النص" title="تكبير النص">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
    </button>
  </div>

  <!-- Right Side: Contact / WhatsApp -->
  <div class="fixed end-6 bottom-6 flex flex-col gap-4 z-50">
    <button class="bg-moc text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center hover:scale-105 transition-transform" aria-label="تواصل معنا عبر واتساب">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
    </button>
  </div>

  <!-- F. Cookie Consent Window -->
  <div id="cookie-consent" class="fixed bottom-0 start-0 w-full bg-white border-t border-line shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-[60] transform translate-y-full transition-transform duration-300">
    <div class="max-w-container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
      <p class="text-sm text-ink flex-1 text-center sm:text-start">
        يستخدم هذا الموقع ملفات تعريف الارتباط لتحسين تجربة المستخدم. باستمرارك في تصفح الموقع، فإنك توافق على استخدامنا لملفات تعريف الارتباط.
        <a href="#" class="text-moc font-medium hover:underline">اقرأ المزيد عن سياسة الخصوصية</a>
      </p>
      <button id="accept-cookies" class="bg-moc text-white px-8 py-2 rounded-md font-medium hover:bg-moc-dark transition-colors whitespace-nowrap">
        موافق
      </button>
    </div>
  </div>
```
