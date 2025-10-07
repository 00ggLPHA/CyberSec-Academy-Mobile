// وظائف تسجيل الدخول للهاتف المحمول
document.addEventListener('DOMContentLoaded', function() {
    console.log("تم تحميل الصفحة، جاري التحقق من نوع الجهاز");
    // التحقق مما إذا كان الجهاز هاتفًا محمولًا
    if (isMobileDevice()) {
        console.log("تم اكتشاف جهاز محمول، جاري عرض الواجهة");
        showMobileInterface();
    } else {
        console.log("لم يتم اكتشاف جهاز محمول");
    }
});

// التحقق من نوع الجهاز
function isMobileDevice() {
    // تعديل مؤقت: إرجاع true دائمًا لعرض الواجهة للاختبار
    return true;
    // الكود الأصلي
    // return (window.innerWidth <= 768 || 
    //        navigator.userAgent.match(/Android/i) || 
    //        navigator.userAgent.match(/iPhone|iPad|iPod/i));
}

// عرض واجهة الهاتف المحمول
function showMobileInterface() {
    // إخفاء المحتوى الرئيسي
    document.body.classList.add('mobile-view');
    
    // إنشاء واجهة تسجيل الدخول للهاتف
    const mobileInterface = document.createElement('div');
    mobileInterface.className = 'mobile-interface';
    
    mobileInterface.innerHTML = `
        <div class="hacker-interface">
            <div class="hacker-header">
                <div class="hacker-logo">
                    <i class="fas fa-shield-alt"></i>
                    <span>CyberSec Academy</span>
                </div>
                <div class="hacker-animation">
                    <div class="terminal-text" id="terminal-text"></div>
                </div>
            </div>
            <div class="login-container">
                <h2>تسجيل الدخول</h2>
                <div class="login-options">
                    <button class="login-btn email-login">
                        <i class="fas fa-envelope"></i>
                        <span>تسجيل الدخول بالبريد الإلكتروني</span>
                    </button>
                    <button class="login-btn facebook-login">
                        <i class="fab fa-facebook-f"></i>
                        <span>تسجيل الدخول بالفيسبوك</span>
                    </button>
                    <div class="login-form">
                        <input type="email" placeholder="البريد الإلكتروني" class="hacker-input">
                        <input type="password" placeholder="كلمة المرور" class="hacker-input">
                        <button class="login-submit">دخول</button>
                    </div>
                </div>
                <div class="skip-login">
                    <button id="skip-login-btn">تخطي تسجيل الدخول</button>
                </div>
            </div>
        </div>
    `;
    
    // إضافة واجهة الهاتف إلى الصفحة
    document.body.prepend(mobileInterface);
    
    // تشغيل تأثير الكتابة
    startTypingEffect();
    
    // إضافة مستمعي الأحداث
    setupMobileEvents();
}

// تأثير الكتابة على الطرفية
function startTypingEffect() {
    const text = "جاري تحميل واجهة الأمن السيبراني... تم الوصول إلى قاعدة البيانات... مرحبًا بك في أكاديمية الأمن السيبراني";
    const terminalText = document.getElementById('terminal-text');
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            terminalText.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, Math.random() * 50 + 30);
        }
    }
    
    typeWriter();
}

// إعداد مستمعي الأحداث للواجهة المحمولة
function setupMobileEvents() {
    // زر تخطي تسجيل الدخول
    document.getElementById('skip-login-btn').addEventListener('click', function() {
        document.querySelector('.mobile-interface').remove();
        document.body.classList.remove('mobile-view');
    });
    
    // زر تسجيل الدخول بالبريد الإلكتروني
    document.querySelector('.email-login').addEventListener('click', function() {
        document.querySelector('.login-form').style.display = 'flex';
    });
    
    // زر تسجيل الدخول بالفيسبوك
    document.querySelector('.facebook-login').addEventListener('click', function() {
        // محاكاة تسجيل الدخول بالفيسبوك
        alert('سيتم تحويلك إلى صفحة تسجيل الدخول بالفيسبوك');
    });
    
    // زر تسجيل الدخول
    document.querySelector('.login-submit').addEventListener('click', function() {
        const email = document.querySelector('input[type="email"]').value;
        const password = document.querySelector('input[type="password"]').value;
        
        if (email && password) {
            // محاكاة تسجيل الدخول
            document.querySelector('.mobile-interface').remove();
            document.body.classList.remove('mobile-view');
        } else {
            alert('الرجاء إدخال البريد الإلكتروني وكلمة المرور');
        }
    });
}