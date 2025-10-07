// Global Variables
let currentSection = 'home';
let isDarkMode = false;
let toolData = {};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadToolData();
    setupEventListeners();
    startAnimations();
});

// Initialize the application
function initializeApp() {
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        toggleTheme();
    }

    // Show home section by default
    showSection('home');

    // Initialize counter animations
    animateCounters();

    // Setup random background changes
    setupRandomBackground();
}

// Load tool data
function loadToolData() {
    toolData = {
        nmap: {
            name: 'nMap',
            description: 'أداة مسح الشبكات واكتشاف الخدمات',
            features: ['مسح الشبكات', 'اكتشاف الخدمات', 'تحليل المنافذ'],
            tutorial: `
                <h4>ما هو nMap؟</h4>
                <p>nMap (Network Mapper) هي أداة مفتوحة المصدر لاستكشاف الشبكات ومسح الأمان. تُستخدم لاكتشاف المضيفين والخدمات على شبكة الكمبيوتر.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>مسح الشبكات المحلية والبعيدة</li>
                    <li>اكتشاف الخدمات المفتوحة</li>
                    <li>تحديد أنظمة التشغيل</li>
                    <li>كشف الثغرات الأمنية</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># مسح شبكة محلية<br>
                    nmap -sn 192.168.1.0/24<br><br>
                    # مسح منفذ معين<br>
                    nmap -p 80,443 target.com<br><br>
                    # مسح شامل مع كشف نظام التشغيل<br>
                    nmap -A target.com</code>
                </div>
            `,
            image: 'assets/images/nmap-demo.png'
        },
        wireshark: {
            name: 'Wireshark',
            description: 'تحليل حركة الشبكة وفحص الحزم',
            features: ['تحليل الشبكة', 'فحص الحزم', 'مراقبة الحركة'],
            tutorial: `
                <h4>ما هو Wireshark؟</h4>
                <p>Wireshark هو محلل بروتوكولات الشبكة مفتوح المصدر. يُستخدم لفحص حركة البيانات على الشبكة في الوقت الفعلي.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>تحليل حركة الشبكة</li>
                    <li>كشف الهجمات الأمنية</li>
                    <li>تشخيص مشاكل الشبكة</li>
                    <li>مراقبة الأداء</li>
                </ul>
                
                <h4>نصائح للاستخدام:</h4>
                <div class="code-block">
                    <code># فلاتر مفيدة:<br>
                    http - عرض حركة HTTP فقط<br>
                    tcp.port == 80 - حركة المنفذ 80<br>
                    ip.addr == 192.168.1.1 - عنوان IP محدد</code>
                </div>
            `,
            image: 'assets/images/wireshark-demo.png'
        },
        metasploit: {
            name: 'Metasploit',
            description: 'إطار عمل لاختبار الاختراق',
            features: ['اختبار الاختراق', 'استغلال الثغرات', 'تطوير الثغرات'],
            tutorial: `
                <h4>ما هو Metasploit؟</h4>
                <p>Metasploit هو إطار عمل مفتوح المصدر لاختبار الاختراق وتطوير الثغرات. يحتوي على مجموعة شاملة من الأدوات لاختبار الأمان.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>اختبار الاختراق</li>
                    <li>استغلال الثغرات</li>
                    <li>تطوير الثغرات</li>
                    <li>اختبار الدفاعات</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># تشغيل Metasploit<br>
                    msfconsole<br><br>
                    # البحث عن ثغرة<br>
                    search eternalblue<br><br>
                    # استخدام ثغرة<br>
                    use exploit/windows/smb/ms17_010_eternalblue</code>
                </div>
            `,
            image: 'assets/images/metasploit-demo.png'
        },
        burp: {
            name: 'Burp Suite',
            description: 'اختبار أمان تطبيقات الويب',
            features: ['اختبار الويب', 'تحليل الطلبات', 'كشف الثغرات'],
            tutorial: `
                <h4>ما هو Burp Suite؟</h4>
                <p>Burp Suite هو منصة شاملة لاختبار أمان تطبيقات الويب. يتضمن أدوات متعددة لتحليل واختبار تطبيقات الويب.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>اختبار أمان تطبيقات الويب</li>
                    <li>تحليل طلبات HTTP</li>
                    <li>كشف ثغرات OWASP Top 10</li>
                    <li>اختبار APIs</li>
                </ul>
                
                <h4>المكونات الرئيسية:</h4>
                <div class="code-block">
                    <code>Proxy - اعتراض الطلبات<br>
                    Scanner - مسح الثغرات<br>
                    Intruder - هجمات القوة الغاشمة<br>
                    Repeater - إعادة إرسال الطلبات</code>
                </div>
            `,
            image: 'assets/images/burp-demo.png'
        },
        john: {
            name: 'John the Ripper',
            description: 'كسر كلمات المرور',
            features: ['كسر كلمات المرور', 'هجمات القاموس', 'هجمات القوة الغاشمة'],
            tutorial: `
                <h4>ما هو John the Ripper؟</h4>
                <p>John the Ripper هو أداة مفتوحة المصدر لكسر كلمات المرور. تدعم العديد من خوارزميات التشفير وتقنيات الهجوم.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>كسر كلمات المرور</li>
                    <li>هجمات القاموس</li>
                    <li>هجمات القوة الغاشمة</li>
                    <li>اختبار قوة كلمات المرور</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># كسر كلمة مرور<br>
                    john password.txt<br><br>
                    # استخدام قاموس<br>
                    john --wordlist=dictionary.txt password.txt<br><br>
                    # عرض النتائج<br>
                    john --show password.txt</code>
                </div>
            `,
            image: 'assets/images/john-demo.png'
        },
        aircrack: {
            name: 'Aircrack-ng',
            description: 'اختبار أمان الشبكات اللاسلكية',
            features: ['الشبكات اللاسلكية', 'كسر WEP/WPA', 'تحليل WiFi'],
            tutorial: `
                <h4>ما هو Aircrack-ng؟</h4>
                <p>Aircrack-ng هو مجموعة أدوات لاختبار أمان الشبكات اللاسلكية. يتضمن أدوات لمراقبة الشبكات وكسر التشفير.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>مراقبة الشبكات اللاسلكية</li>
                    <li>كسر تشفير WEP/WPA</li>
                    <li>تحليل حركة WiFi</li>
                    <li>اختبار أمان الشبكات</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># مراقبة الشبكات<br>
                    airodump-ng wlan0<br><br>
                    # كسر WEP<br>
                    aircrack-ng -b BSSID capture.cap<br><br>
                    # كسر WPA<br>
                    aircrack-ng -w wordlist.txt capture.cap</code>
                </div>
            `,
            image: 'assets/images/aircrack-demo.png'
        },
        zap: {
            name: 'OWASP ZAP',
            description: 'أداة مفتوحة المصدر لاختبار أمان الويب',
            features: ['مفتوح المصدر', 'اختبار الويب', 'كشف الثغرات'],
            tutorial: `
                <h4>ما هو OWASP ZAP؟</h4>
                <p>OWASP ZAP (Zed Attack Proxy) هو أداة مفتوحة المصدر لاختبار أمان تطبيقات الويب. مطور من قبل OWASP Foundation.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>اختبار أمان تطبيقات الويب</li>
                    <li>كشف ثغرات OWASP Top 10</li>
                    <li>اختبار APIs</li>
                    <li>تحليل حركة HTTP/HTTPS</li>
                </ul>
                
                <h4>الميزات الرئيسية:</h4>
                <div class="code-block">
                    <code>Automated Scanner - مسح تلقائي<br>
                    Manual Testing - اختبار يدوي<br>
                    API Testing - اختبار APIs<br>
                    CI/CD Integration - تكامل CI/CD</code>
                </div>
            `,
            image: 'assets/images/zap-demo.png'
        },
        sqlmap: {
            name: 'SQLMap',
            description: 'كشف واستغلال ثغرات SQL Injection',
            features: ['SQL Injection', 'قواعد البيانات', 'استغلال الثغرات'],
            tutorial: `
                <h4>ما هو SQLMap؟</h4>
                <p>SQLMap هو أداة مفتوحة المصدر لكشف واستغلال ثغرات SQL Injection. تدعم العديد من قواعد البيانات وأنواع الهجمات.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>كشف ثغرات SQL Injection</li>
                    <li>استغلال الثغرات</li>
                    <li>استخراج البيانات</li>
                    <li>اختبار قواعد البيانات</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># كشف ثغرة<br>
                    sqlmap -u "http://target.com/page?id=1"<br><br>
                    # استخراج البيانات<br>
                    sqlmap -u "http://target.com/page?id=1" --dbs<br><br>
                    # كسر كلمة مرور<br>
                    sqlmap -u "http://target.com/page?id=1" --passwords</code>
                </div>
            `,
            image: 'assets/images/sqlmap-demo.png'
        },
        hydra: {
            name: 'Hydra',
            description: 'هجمات القوة الغاشمة على الخدمات',
            features: ['القوة الغاشمة', 'كسر كلمات المرور', 'هجمات متعددة'],
            tutorial: `
                <h4>ما هو Hydra؟</h4>
                <p>Hydra هو أداة مفتوحة المصدر لهجمات القوة الغاشمة على الخدمات المختلفة. تدعم العديد من البروتوكولات والخدمات.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>هجمات القوة الغاشمة</li>
                    <li>كسر كلمات المرور</li>
                    <li>اختبار قوة المصادقة</li>
                    <li>اختبار الخدمات</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># هجوم على SSH<br>
                    hydra -l admin -P passwords.txt ssh://target.com<br><br>
                    # هجوم على HTTP<br>
                    hydra -l admin -P passwords.txt http://target.com/login<br><br>
                    # هجوم على FTP<br>
                    hydra -l admin -P passwords.txt ftp://target.com</code>
                </div>
            `,
            image: 'assets/images/hydra-demo.png'
        },
        nikto: {
            name: 'Nikto',
            description: 'مسح خوادم الويب للثغرات',
            features: ['مسح الويب', 'كشف الثغرات', 'فحص الخوادم'],
            tutorial: `
                <h4>ما هو Nikto؟</h4>
                <p>Nikto هو أداة مفتوحة المصدر لمسح خوادم الويب للثغرات الأمنية. يحتوي على قاعدة بيانات شاملة من الثغرات المعروفة.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>مسح خوادم الويب</li>
                    <li>كشف الثغرات المعروفة</li>
                    <li>فحص إعدادات الخادم</li>
                    <li>اختبار أمان الويب</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># مسح أساسي<br>
                    nikto -h target.com<br><br>
                    # مسح شامل<br>
                    nikto -h target.com -C all<br><br>
                    # مسح مع SSL<br>
                    nikto -h target.com -ssl</code>
                </div>
            `,
            image: 'assets/images/nikto-demo.png'
        },
        nessus: {
            name: 'Nessus',
            description: 'مسح الثغرات الأمنية',
            features: ['مسح الثغرات', 'تقييم المخاطر', 'تقارير مفصلة'],
            tutorial: `
                <h4>ما هو Nessus؟</h4>
                <p>Nessus هو أداة مسح الثغرات الأمنية من Tenable. يُستخدم لتقييم المخاطر الأمنية وإنشاء تقارير مفصلة.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>مسح الثغرات الأمنية</li>
                    <li>تقييم المخاطر</li>
                    <li>إنشاء التقارير</li>
                    <li>مراقبة الأمان</li>
                </ul>
                
                <h4>الميزات الرئيسية:</h4>
                <div class="code-block">
                    <code>Vulnerability Scanning - مسح الثغرات<br>
                    Compliance Checking - فحص الامتثال<br>
                    Configuration Assessment - تقييم الإعدادات<br>
                    Malware Detection - كشف البرمجيات الخبيثة</code>
                </div>
            `,
            image: 'assets/images/nessus-demo.png'
        },
        maltego: {
            name: 'Maltego',
            description: 'جمع المعلومات والاستخبارات',
            features: ['جمع المعلومات', 'الاستخبارات', 'التحليل البصري'],
            tutorial: `
                <h4>ما هو Maltego؟</h4>
                <p>Maltego هو أداة لجمع المعلومات والاستخبارات. يُستخدم لتحليل العلاقات بين البيانات وإنشاء خرائط بصرية.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>جمع المعلومات</li>
                    <li>تحليل العلاقات</li>
                    <li>إنشاء الخرائط البصرية</li>
                    <li>الاستخبارات</li>
                </ul>
                
                <h4>أنواع البيانات:</h4>
                <div class="code-block">
                    <code>Domain Names - أسماء النطاقات<br>
                    IP Addresses - عناوين IP<br>
                    Email Addresses - عناوين البريد<br>
                    Social Media - وسائل التواصل</code>
                </div>
            `,
            image: 'assets/images/maltego-demo.png'
        },
        cobalt: {
            name: 'Cobalt Strike',
            description: 'محاكاة التهديدات المتقدمة',
            features: ['محاكاة التهديدات', 'الاختراق المتقدم', 'التحكم عن بعد'],
            tutorial: `
                <h4>ما هو Cobalt Strike؟</h4>
                <p>Cobalt Strike هو منصة لمحاكاة التهديدات المتقدمة واختبار الاختراق. يُستخدم من قبل فرق الأمان المحترفة.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>محاكاة التهديدات</li>
                    <li>اختبار الاختراق</li>
                    <li>التحكم عن بعد</li>
                    <li>تطوير الثغرات</li>
                </ul>
                
                <h4>المكونات الرئيسية:</h4>
                <div class="code-block">
                    <code>Team Server - خادم الفريق<br>
                    Beacon - عميل التحكم<br>
                    Malleable C2 - تحكم مرن<br>
                    Aggressor Script - سكريبت العدوان</code>
                </div>
            `,
            image: 'assets/images/cobalt-demo.png'
        },
        ghidra: {
            name: 'Ghidra',
            description: 'عكس هندسة البرمجيات',
            features: ['عكس الهندسة', 'تحليل البرمجيات', 'مفتوح المصدر'],
            tutorial: `
                <h4>ما هو Ghidra؟</h4>
                <p>Ghidra هو أداة مفتوحة المصدر لعكس هندسة البرمجيات من NSA. يُستخدم لتحليل البرمجيات وفهم كيفية عملها.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>عكس هندسة البرمجيات</li>
                    <li>تحليل البرمجيات الخبيثة</li>
                    <li>فهم الكود</li>
                    <li>تطوير الثغرات</li>
                </ul>
                
                <h4>الميزات الرئيسية:</h4>
                <div class="code-block">
                    <code>Disassembler - فك التجميع<br>
                    Decompiler - فك التجميع<br>
                    Scripting - البرمجة<br>
                    Collaboration - التعاون</code>
                </div>
            `,
            image: 'assets/images/ghidra-demo.png'
        },
        volatility: {
            name: 'Volatility',
            description: 'تحليل ذاكرة النظام',
            features: ['تحليل الذاكرة', 'التحقيق الجنائي', 'كشف البرمجيات الخبيثة'],
            tutorial: `
                <h4>ما هو Volatility؟</h4>
                <p>Volatility هو إطار عمل مفتوح المصدر لتحليل ذاكرة النظام. يُستخدم في التحقيق الجنائي الرقمي وكشف البرمجيات الخبيثة.</p>
                
                <h4>الاستخدامات الأساسية:</h4>
                <ul>
                    <li>تحليل ذاكرة النظام</li>
                    <li>التحقيق الجنائي</li>
                    <li>كشف البرمجيات الخبيثة</li>
                    <li>تحليل الهجمات</li>
                </ul>
                
                <h4>أمثلة على الأوامر:</h4>
                <div class="code-block">
                    <code># عرض العمليات<br>
                    volatility -f memory.dump --profile=Win7SP1 pslist<br><br>
                    # عرض الشبكة<br>
                    volatility -f memory.dump --profile=Win7SP1 netscan<br><br>
                    # كشف البرمجيات الخبيثة<br>
                    volatility -f memory.dump --profile=Win7SP1 malfind</code>
                </div>
            `,
            image: 'assets/images/volatility-demo.png'
        }
    };
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });

    // Tool cards
    document.querySelectorAll('.tool-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Practical cards
    document.querySelectorAll('.practical-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotateY(5deg)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateY(0deg)';
        });
    });

    // Developer card
    const developerCard = document.querySelector('.developer-card');
    if (developerCard) {
        developerCard.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        developerCard.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    }

    // Modal close
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeToolModal();
            closeKaliModal();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeToolModal();
            closeKaliModal();
        }
    });
}

// Show section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;

        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });

        const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Scroll to top
        window.scrollTo(0, 0);

        // Trigger animations
        triggerSectionAnimations(sectionId);
    }
}

// Scroll to section
function scrollToSection(sectionId) {
    showSection(sectionId);
}

// Toggle theme
function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');

    // Update theme toggle icon
    const themeIcon = document.querySelector('.theme-toggle i');
    if (themeIcon) {
        themeIcon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Toggle menu (for mobile)
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Open tool modal
function openToolModal(toolId) {
    const modal = document.getElementById('toolModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');

    if (toolData[toolId]) {
        const tool = toolData[toolId];
        modalTitle.textContent = tool.name;
        modalContent.innerHTML = tool.tutorial;
        modal.style.display = 'block';

        // Add fade in animation
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }
}

// Close tool modal
function closeToolModal() {
    const modal = document.getElementById('toolModal');
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

// Open Kali video modal
function openKaliVideo() {
    const modal = document.getElementById('kaliModal');
    const video = document.getElementById('kaliVideo');

    // Random Kali Linux installation video
    const videos = [
        'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder - replace with actual Kali videos
        'https://www.youtube.com/embed/dQw4w9WgXcQ',
        'https://www.youtube.com/embed/dQw4w9WgXcQ'
    ];

    const randomVideo = videos[Math.floor(Math.random() * videos.length)];
    video.src = randomVideo;

    modal.style.display = 'block';

    // Add fade in animation
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

// Close Kali modal
function closeKaliModal() {
    const modal = document.getElementById('kaliModal');
    const video = document.getElementById('kaliVideo');

    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
        video.src = ''; // Stop video
    }, 300);
}

// Terminal functionality
let terminalHistory = [];
let terminalHistoryIndex = -1;

// Execute terminal command
function executeCommand(command) {
    const terminalOutput = document.getElementById('terminalOutput');
    const terminalInput = document.getElementById('terminalInput');

    // Add command to history
    terminalHistory.push(command);
    terminalHistoryIndex = terminalHistory.length;

    // Add command to output
    const commandLine = document.createElement('div');
    commandLine.className = 'terminal-line';
    commandLine.innerHTML = `
        <span class="prompt">root@kali:~#</span>
        <span class="command">${command}</span>
    `;
    terminalOutput.appendChild(commandLine);

    // Execute command and show result
    setTimeout(() => {
        const result = getCommandResult(command);
        const resultLine = document.createElement('div');
        resultLine.className = 'terminal-line';
        resultLine.innerHTML = `
            <span class="command">${result}</span>
        `;
        terminalOutput.appendChild(resultLine);

        // Scroll to bottom
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }, 500);

    // Clear input
    terminalInput.value = '';
}

// Get command result
function getCommandResult(command) {
    const commands = {
        'nmap --help': 'Nmap 7.94 ( https://nmap.org )\nUsage: nmap [Scan Type(s)] [Options] {target specification}\nTARGET SPECIFICATION:\n  Can pass hostnames, IP addresses, networks, etc.\n  Ex: scanme.nmap.org, microsoft.com/24, 192.168.0.1; 10.0.0-255.1-254',
        'whoami': 'root',
        'pwd': '/root',
        'ls -la': 'total 48\ndrwxr-xr-x  3 root root 4096 Jan 15 10:30 .\ndrwxr-xr-x 18 root root 4096 Jan 15 10:30 ..\n-rw-r--r--  1 root root 3106 Jan 15 10:30 .bashrc\n-rw-r--r--  1 root root  148 Jan 15 10:30 .profile',
        'ifconfig': 'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 192.168.1.100  netmask 255.255.255.0  broadcast 192.168.1.255\n        inet6 fe80::a00:27ff:fe4e:66a1  prefixlen 64  scopeid 0x20<link>',
        'netstat -tuln': 'Active Internet connections (only servers)\nProto Recv-Q Send-Q Local Address           Foreign Address         State\ntcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN\ntcp        0      0 127.0.0.1:3306          0.0.0.0:*               LISTEN',
        'ps aux': 'USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\nroot         1  0.0  0.1  77616  8584 ?        Ss   10:30   0:01 /sbin/init\nroot         2  0.0  0.0      0     0 ?        S    10:30   0:00 [kthreadd]',
        'uname -a': 'Linux kali 6.1.0-kali5-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.15-1kali1 (2023-04-03) x86_64 GNU/Linux',
        'help': 'Available commands:\nnmap, whoami, pwd, ls, ifconfig, netstat, ps, uname\nType any command to see simulated output.'
    };

    return commands[command] || `Command '${command}' not found. Type 'help' for available commands.`;
}

// Terminal input handling
document.addEventListener('DOMContentLoaded', function() {
    const terminalInput = document.getElementById('terminalInput');
    if (terminalInput) {
        terminalInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const command = this.value.trim();
                if (command) {
                    executeCommand(command);
                }
            }
        });

        // History navigation
        terminalInput.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (terminalHistoryIndex > 0) {
                    terminalHistoryIndex--;
                    this.value = terminalHistory[terminalHistoryIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (terminalHistoryIndex < terminalHistory.length - 1) {
                    terminalHistoryIndex++;
                    this.value = terminalHistory[terminalHistoryIndex];
                } else {
                    terminalHistoryIndex = terminalHistory.length;
                    this.value = '';
                }
            }
        });
    }
});

// Lab functions
function startVulnerabilityLab() {
    showLabModal('مختبر الثغرات', `
        <div class="lab-step">
            <h4>الخطوة 1: اكتشاف الثغرات</h4>
            <p>سنستخدم nmap لاكتشاف الثغرات في الهدف</p>
            <div class="lab-command">nmap -sV -sC target.com</div>
            <div class="lab-result">Starting Nmap 7.94 ( https://nmap.org )\nNmap scan report for target.com (192.168.1.50)\nHost is up (0.001s latency).\nPORT     STATE SERVICE VERSION\n80/tcp   open  http    Apache httpd 2.4.41\n443/tcp  open  ssl/http Apache httpd 2.4.41</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 2: تحليل الثغرات</h4>
            <p>تحليل النتائج وتحديد الثغرات المحتملة</p>
            <div class="lab-command">nikto -h target.com</div>
            <div class="lab-result">- Nikto v2.1.6\n- Target IP: 192.168.1.50\n- Target Hostname: target.com\n- Target Port: 80\n- Start Time: 2024-01-15 10:30:00</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 3: استغلال الثغرات</h4>
            <p>استخدام Metasploit لاستغلال الثغرات المكتشفة</p>
            <div class="lab-command">msfconsole -q</div>
            <div class="lab-result">msf6 > use exploit/multi/http/apache_struts2_content_type\nmsf6 exploit(multi/http/apache_struts2_content_type) > set RHOSTS target.com\nmsf6 exploit(multi/http/apache_struts2_content_type) > exploit</div>
        </div>
    `);
}

function startNetworkLab() {
    showLabModal('مختبر تحليل الشبكة', `
        <div class="lab-step">
            <h4>الخطوة 1: مراقبة حركة الشبكة</h4>
            <p>استخدام Wireshark لمراقبة حركة الشبكة</p>
            <div class="lab-command">wireshark -i eth0</div>
            <div class="lab-result">Capturing on 'eth0'\nFile: /tmp/wireshark_eth0_20240115_103000.pcap\nPackets captured: 1,234\nPackets displayed: 1,234</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 2: تحليل الحزم</h4>
            <p>تحليل حزم HTTP و HTTPS</p>
            <div class="lab-command">tshark -r capture.pcap -Y "http"</div>
            <div class="lab-result">1   0.000000 192.168.1.100 -> 192.168.1.1 HTTP GET /index.html HTTP/1.1\n2   0.001234 192.168.1.1 -> 192.168.1.100 HTTP HTTP/1.1 200 OK</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 3: كشف التهديدات</h4>
            <p>استخدام Snort لكشف التهديدات</p>
            <div class="lab-command">snort -c /etc/snort/snort.conf -r capture.pcap</div>
            <div class="lab-result">[**] [1:1000001:1] Suspicious traffic detected [**]\n[Classification: Attempted Information Leak] [Priority: 2]</div>
        </div>
    `);
}

function startPentestLab() {
    showLabModal('مختبر اختبار الاختراق', `
        <div class="lab-step">
            <h4>الخطوة 1: جمع المعلومات</h4>
            <p>جمع المعلومات عن الهدف</p>
            <div class="lab-command">theHarvester -d target.com -b google</div>
            <div class="lab-result">[*] Target: target.com\n[*] Searching Google.\n[*] No results found.</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 2: مسح الثغرات</h4>
            <p>مسح شامل للثغرات</p>
            <div class="lab-command">nmap -A -T4 target.com</div>
            <div class="lab-result">Starting Nmap 7.94 ( https://nmap.org )\nNmap scan report for target.com\nHost is up (0.001s latency).\nNot shown: 998 closed ports\nPORT   STATE SERVICE VERSION\n80/tcp open  http    Apache httpd 2.4.41</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 3: استغلال الثغرات</h4>
            <p>استغلال الثغرات المكتشفة</p>
            <div class="lab-command">msfconsole -q -x "use exploit/windows/smb/ms17_010_eternalblue; set RHOSTS target.com; exploit"</div>
            <div class="lab-result">[*] Started reverse TCP handler on 192.168.1.100:4444\n[*] Sending stage (175174 bytes) to 192.168.1.50\n[*] Meterpreter session 1 opened</div>
        </div>
    `);
}

function startDatabaseLab() {
    showLabModal('مختبر أمان قواعد البيانات', `
        <div class="lab-step">
            <h4>الخطوة 1: اكتشاف قواعد البيانات</h4>
            <p>البحث عن قواعد البيانات المكشوفة</p>
            <div class="lab-command">nmap -p 3306,5432,1433 target.com</div>
            <div class="lab-result">Starting Nmap 7.94 ( https://nmap.org )\nNmap scan report for target.com\n3306/tcp open  mysql   MySQL 5.7.30\n5432/tcp open  postgresql PostgreSQL DB 12.4</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 2: اختبار SQL Injection</h4>
            <p>اختبار ثغرات SQL Injection</p>
            <div class="lab-command">sqlmap -u "http://target.com/page?id=1" --dbs</div>
            <div class="lab-result">[*] starting at 10:30:00\n[10:30:01] [INFO] testing connection to the target URL\n[10:30:02] [INFO] testing if the target URL content is stable\n[10:30:03] [INFO] target URL content is stable</div>
        </div>
        <div class="lab-step">
            <h4>الخطوة 3: استخراج البيانات</h4>
            <p>استخراج البيانات من قاعدة البيانات</p>
            <div class="lab-command">sqlmap -u "http://target.com/page?id=1" -D database_name --tables</div>
            <div class="lab-result">Database: database_name\n[4 tables]\n+----------+\n| users    |\n| products |\n| orders   |\n| admin    |\n+----------+</div>
        </div>
    `);
}

// Show lab modal
function showLabModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'lab-modal';
    modal.innerHTML = `
        <div class="lab-modal-content">
            <div class="lab-header">
                <h3>${title}</h3>
                <span class="lab-close" onclick="closeLabModal()">&times;</span>
            </div>
            <div class="lab-body">
                ${content}
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    modal.style.display = 'block';

    // Add fade in animation
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

// Close lab modal
function closeLabModal() {
    const modal = document.querySelector('.lab-modal');
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Courses functionality
function purchaseCourse(courseType) {
    if (courseType === 'premium') {
        showNotification('success', 'تم إضافة دورة أقوى 10 أدوات إلى سلة التسوق - $5');
    } else {
        showNotification('info', 'يرجى اختيار الأدوات المطلوبة أولاً');
    }
}

function purchaseSelectedTools() {
    const selectedTools = document.querySelectorAll('.tool-option input[type="checkbox"]:checked');
    if (selectedTools.length === 0) {
        showNotification('warning', 'يرجى اختيار أداة واحدة على الأقل');
        return;
    }

    const totalPrice = selectedTools.length;
    showNotification('success', `تم إضافة ${selectedTools.length} أداة إلى سلة التسوق - $${totalPrice}`);
}

function requestCustomCourse() {
    const topic = document.getElementById('courseTopic').value;
    const duration = document.getElementById('courseDuration').value;
    const level = document.getElementById('courseLevel').value;
    const description = document.getElementById('courseDescription').value;

    if (!topic || !description) {
        showNotification('warning', 'يرجى ملء جميع الحقول المطلوبة');
        return;
    }

    showNotification('success', 'تم إرسال طلب الدورة المخصصة بنجاح! سنتواصل معك قريباً');

    // Clear form
    document.getElementById('courseTopic').value = '';
    document.getElementById('courseDescription').value = '';
}

// Development functionality
function submitSuggestion() {
    const title = document.getElementById('suggestionTitle').value;
    const category = document.getElementById('suggestionCategory').value;
    const description = document.getElementById('suggestionDescription').value;
    const priority = document.getElementById('suggestionPriority').value;

    if (!title || !description) {
        showNotification('warning', 'يرجى ملء جميع الحقول المطلوبة');
        return;
    }

    showNotification('success', 'تم إرسال اقتراحك بنجاح! شكراً لك على المساهمة في تطوير الموقع');

    // Clear form
    document.getElementById('suggestionTitle').value = '';
    document.getElementById('suggestionDescription').value = '';
}

// Customer Service functionality
let chatMessages = [];

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    addMessage(message, 'user');
    input.value = '';

    // Simulate bot response
    setTimeout(() => {
        const botResponse = getBotResponse(message);
        addMessage(botResponse, 'bot');
    }, 1000);
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-SA', {
        hour: '2-digit',
        minute: '2-digit'
    });

    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-${sender === 'bot' ? 'robot' : 'user'}"></i>
        </div>
        <div class="message-content">
            <p>${text}</p>
            <div class="message-time">${timeString}</div>
        </div>
    `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse(userMessage) {
    const responses = {
        // الأمن السيبراني
        'nmap': 'nMap هي أداة مسح الشبكات الأكثر شهرة. يمكنك استخدامها لاكتشاف المضيفين والخدمات المفتوحة. مثال: `nmap -sn 192.168.1.0/24`',
        'wireshark': 'Wireshark هو محلل بروتوكولات الشبكة. يساعدك في تحليل حركة البيانات واكتشاف التهديدات. تأكد من تشغيله كمدير.',
        'metasploit': 'Metasploit هو إطار عمل لاختبار الاختراق. يحتوي على آلاف الثغرات الجاهزة للاستخدام. ابدأ بـ `msfconsole`',
        'أدوات': 'أفضل أدوات الأمن السيبراني تشمل: nMap, Wireshark, Metasploit, Burp Suite, John the Ripper, Aircrack-ng, OWASP ZAP, SQLMap, Hydra, Nikto',
        'بداية': 'لبدء رحلتك في الأمن السيبراني: 1) تعلم أساسيات الشبكات 2) ابدأ بـ Kali Linux 3) تعلم nMap و Wireshark 4) تدرب على منصات مثل TryHackMe',
        'كالي': 'Kali Linux هو توزيعة لينكس مخصصة للأمن السيبراني. يحتوي على أكثر من 600 أداة مدمجة. يمكنك تثبيته على VirtualBox أو كـ Live USB',

        // البرمجة
        'برمجة': 'البرمجة هي عملية كتابة تعليمات للحاسوب. أشهر اللغات: Python, JavaScript, Java, C++, C#. ابدأ بـ Python للمبتدئين.',
        'python': 'Python لغة برمجة قوية وسهلة التعلم. مثالية للمبتدئين وللذكاء الاصطناعي. ابدأ بـ: print("Hello World")',
        'javascript': 'JavaScript لغة برمجة الويب. تستخدم في المواقع والتطبيقات. ابدأ بـ: console.log("Hello World")',
        'html': 'HTML لغة ترميز النصوص التشعبية. أساس بناء المواقع. ابدأ بـ: <h1>Hello World</h1>',
        'css': 'CSS لغة تنسيق صفحات الويب. تتحكم في الألوان والخطوط والتخطيط.',

        // التكنولوجيا
        'ذكاء اصطناعي': 'الذكاء الاصطناعي هو محاكاة الذكاء البشري في الآلات. يشمل التعلم الآلي، معالجة اللغة الطبيعية، والرؤية الحاسوبية.',
        'تعلم آلي': 'التعلم الآلي هو فرع من الذكاء الاصطناعي يتعلم من البيانات. يستخدم في التوصيات، التنبؤ، والتصنيف.',
        'بيانات': 'البيانات هي المعلومات الخام. تحليل البيانات يساعد في اتخاذ القرارات. استخدم Python و R للتحليل.',
        'شبكات': 'الشبكات تربط الأجهزة معاً. تعلم TCP/IP، DNS، HTTP، و HTTPS لفهم كيفية عمل الإنترنت.',

        // الحياة العامة
        'مرحبا': 'مرحباً! كيف يمكنني مساعدتك اليوم؟',
        'شكرا': 'العفو! سعيد بمساعدتك. هل لديك أسئلة أخرى؟',
        'كيف حالك': 'أنا بخير، شكراً لسؤالك! كيف يمكنني مساعدتك؟',
        'الوقت': `الوقت الحالي: ${new Date().toLocaleString('ar-SA')}`,
        'التاريخ': `التاريخ: ${new Date().toLocaleDateString('ar-SA')}`,

        // التعليم
        'تعلم': 'التعلم عملية مستمرة. ابدأ بالأساسيات، تدرب بانتظام، وابحث عن مشاريع عملية.',
        'دراسة': 'للدراسة الفعالة: حدد أهدافاً واضحة، نظم وقتك، استخدم تقنيات التكرار، واختبر نفسك.',
        'امتحان': 'للتحضير للامتحان: راجع المواد بانتظام، حل تمارين، احصل على قسط كافٍ من النوم، وتناول طعاماً صحياً.',

        // الصحة
        'صحة': 'للحفاظ على الصحة: تناول طعاماً صحياً، مارس الرياضة، احصل على قسط كافٍ من النوم، وتجنب التوتر.',
        'رياضة': 'الرياضة مهمة للصحة البدنية والعقلية. ابدأ بـ 30 دقيقة يومياً من المشي أو التمارين الخفيفة.',
        'نوم': 'النوم الكافي (7-9 ساعات) مهم للصحة والتركيز. تجنب الشاشات قبل النوم واتبع روتيناً منتظماً.',

        // العمل
        'عمل': 'للنجاح في العمل: كن منضبطاً، تعلم باستمرار، تواصل بفعالية، وكن إيجابياً.',
        'مهنة': 'لاختيار المهنة المناسبة: اكتشف مهاراتك، ابحث عن الفرص، تعلم المهارات المطلوبة، وابني شبكة علاقات.',
        'راتب': 'لزيادة الراتب: طور مهاراتك، احصل على شهادات، كن منتجاً، وابحث عن فرص أفضل.',

        // العلاقات
        'صداقة': 'الصداقة الحقيقية مبنية على الثقة والاحترام. كن صادقاً، استمع للآخرين، وادعم أصدقاءك.',
        'حب': 'الحب شعور جميل. امنحه الوقت، تواصل بصراحة، واعمل على بناء الثقة.',
        'عائلة': 'العائلة أهم شيء في الحياة. اقض وقتاً معهم، استمع لهم، وادعمهم في الأوقات الصعبة.',

        // المال
        'مال': 'لإدارة المال: ضع ميزانية، ادخر 20% من دخلك، استثمر بحكمة، وتجنب الديون غير الضرورية.',
        'استثمار': 'الاستثمار مهم لبناء الثروة. ابدأ مبكراً، تنوّع استثماراتك، واستثمر على المدى الطويل.',
        'ادخار': 'الادخار عادة مهمة. ابدأ بـ 10% من دخلك، ضع أهدافاً واضحة، واستخدم حسابات ادخار منفصلة.',

        // السفر
        'سفر': 'السفر يوسع الآفاق. خطط مسبقاً، تعلم عن الثقافات، وكن منفتحاً على التجارب الجديدة.',
        'سياحة': 'السياحة تجربة ممتعة. ابحث عن الوجهات، احجز مبكراً، وتعلم بعض الكلمات المحلية.',

        // الطعام
        'طعام': 'الطعام الصحي مهم للصحة. تناول الخضار والفواكه، قلل من السكر والملح، واشرب الماء بانتظام.',
        'طبخ': 'الطبخ مهارة مفيدة. ابدأ بالوصفات البسيطة، استخدم مكونات طازجة، وتجرب نكهات جديدة.',

        // الطقس
        'طقس': 'الطقس يؤثر على مزاجنا. تحقق من التوقعات، ارتد ملابس مناسبة، واستمتع بالطقس الجميل.',
        'مطر': 'المطر يجلب الحياة. استمتع بصوت المطر، ارتد ملابس دافئة، وكن حذراً على الطرق.',
        'شمس': 'الشمس مصدر الطاقة. استمتع بالطقس المشمس، لكن احم نفسك من الأشعة الضارة.',

        // الموسيقى
        'موسيقى': 'الموسيقى لغة عالمية. استمع لأنواع مختلفة، تعلم آلة موسيقية، وشارك الموسيقى مع الآخرين.',
        'أغنية': 'الأغاني تعبر عن المشاعر. ابحث عن الأغاني التي تحبها، تعلم كلماتها، وغن معها.',

        // الرياضة
        'كرة قدم': 'كرة القدم رياضة شعبية. شاهد المباريات، تعلم القواعد، ومارس اللعب مع الأصدقاء.',
        'سباحة': 'السباحة رياضة ممتازة. تحسن اللياقة البدنية، تقوي العضلات، وترفع المزاج.',

        // الكتب
        'كتاب': 'القراءة توسع العقل. اقرأ أنواعاً مختلفة من الكتب، انضم لنوادي القراءة، وشارك ما تقرأه.',
        'قراءة': 'القراءة عادة مفيدة. اقرأ 30 دقيقة يومياً، اختر كتباً متنوعة، واكتب ملاحظات.',

        // الأفلام
        'فيلم': 'الأفلام ترفيه وتعليم. شاهد أنواعاً مختلفة، ناقش الأفلام مع الأصدقاء، واكتب مراجعات.',
        'سينما': 'السينما تجربة ممتعة. اذهب مع الأصدقاء، جرب أنواعاً مختلفة، واستمتع بالعرض.',

        // الألعاب
        'لعبة': 'الألعاب ترفيه وتطوير مهارات. العب ألعاباً متنوعة، تعلم من الألعاب التعليمية، وشارك مع الأصدقاء.',
        'فيديو جيم': 'ألعاب الفيديو ممتعة ومفيدة. اختر ألعاباً مناسبة، لا تفرط في اللعب، وابحث عن الألعاب التعليمية.'
    };

    const lowerMessage = userMessage.toLowerCase();

    // البحث عن كلمات مفتاحية
    for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key.toLowerCase())) {
            return response;
        }
    }

    // إجابات عامة
    const generalResponses = [
        'هذا سؤال مثير للاهتمام! يمكنني مساعدتك في مواضيع مختلفة مثل الأمن السيبراني، البرمجة، التكنولوجيا، الصحة، التعليم، والعمل. ما الذي تريد معرفته بالضبط؟',
        'أفهم سؤالك. أنا هنا لمساعدتك في أي موضوع. يمكنني التحدث عن الأمن السيبراني، البرمجة، الحياة اليومية، الصحة، التعليم، أو أي شيء آخر. ما الذي يهمك؟',
        'سؤال جيد! أنا متخصص في الأمن السيبراني، لكن يمكنني أيضاً مساعدتك في مواضيع أخرى. أخبرني بما تريد معرفته وسأكون سعيداً لمساعدتك.',
        'أقدر سؤالك. أنا هنا لمساعدتك في أي شيء تحتاجه. سواء كان متعلقاً بالأمن السيبراني، التكنولوجيا، أو الحياة العامة. ما الذي تريد مناقشته؟',
        'هذا موضوع مهم. يمكنني مساعدتك في فهمه بشكل أفضل. أنا متخصص في الأمن السيبراني، لكن لدي معرفة في مواضيع أخرى أيضاً. ما الذي تريد معرفته؟'
    ];

    return generalResponses[Math.floor(Math.random() * generalResponses.length)];
}

function askQuestion(question) {
    document.getElementById('chatInput').value = question;
    sendMessage();
}

function clearChat() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.innerHTML = `
        <div class="message bot-message">
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>مرحباً! أنا مساعدك في الأمن السيبراني. كيف يمكنني مساعدتك اليوم؟</p>
                <div class="message-time">الآن</div>
            </div>
        </div>
    `;
}

function toggleChat() {
    const chatContainer = document.querySelector('.chat-container');
    chatContainer.style.display = chatContainer.style.display === 'none' ? 'flex' : 'none';
}

// Settings functionality
function adjustBrightness(value) {
    document.body.style.filter = `brightness(${value}%)`;
    document.querySelector('#brightness + .value-display').textContent = value + '%';
}

function adjustContrast(value) {
    document.body.style.filter = `contrast(${value}%)`;
    document.querySelector('#contrast + .value-display').textContent = value + '%';
}

function setTheme(theme) {
    if (theme === 'light') {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
    } else if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        // Auto theme based on system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        localStorage.setItem('theme', 'auto');
    }
}

function adjustFontSize(value) {
    document.documentElement.style.fontSize = value + 'px';
    document.querySelector('#fontSize + .value-display').textContent = value + 'px';
}

function changeFontFamily(font) {
    document.body.style.fontFamily = font;
}

function adjustLineHeight(value) {
    document.body.style.lineHeight = value;
    document.querySelector('#lineHeight + .value-display').textContent = value;
}

function setColorScheme(scheme) {
    const root = document.documentElement;

    switch (scheme) {
        case 'blue':
            root.style.setProperty('--primary-color', '#00d4ff');
            root.style.setProperty('--accent-color', '#4ecdc4');
            break;
        case 'green':
            root.style.setProperty('--primary-color', '#00ff88');
            root.style.setProperty('--accent-color', '#00d4aa');
            break;
        case 'purple':
            root.style.setProperty('--primary-color', '#9c27b0');
            root.style.setProperty('--accent-color', '#e91e63');
            break;
        case 'red':
            root.style.setProperty('--primary-color', '#f44336');
            root.style.setProperty('--accent-color', '#ff9800');
            break;
    }

    localStorage.setItem('colorScheme', scheme);
}

function toggleAnimations(enabled) {
    if (enabled) {
        document.body.classList.remove('no-animations');
    } else {
        document.body.classList.add('no-animations');
    }
    localStorage.setItem('animations', enabled);
}

function toggleSounds(enabled) {
    localStorage.setItem('sounds', enabled);
    showNotification('info', enabled ? 'تم تفعيل الأصوات' : 'تم إيقاف الأصوات');
}

function toggleNotifications(enabled) {
    localStorage.setItem('notifications', enabled);
    showNotification('info', enabled ? 'تم تفعيل الإشعارات' : 'تم إيقاف الإشعارات');
}

function resetSettings() {
    // Reset all settings to default
    document.getElementById('brightness').value = 100;
    document.getElementById('contrast').value = 100;
    document.getElementById('fontSize').value = 16;
    document.getElementById('fontFamily').value = 'Cairo';
    document.getElementById('lineHeight').value = 1.6;
    document.getElementById('animations').checked = true;
    document.getElementById('sounds').checked = false;
    document.getElementById('notifications').checked = true;

    // Apply defaults
    adjustBrightness(100);
    adjustContrast(100);
    adjustFontSize(16);
    changeFontFamily('Cairo');
    adjustLineHeight(1.6);
    setTheme('auto');
    setColorScheme('blue');
    toggleAnimations(true);

    showNotification('success', 'تم إعادة تعيين جميع الإعدادات');
}

function saveSettings() {
    const settings = {
        brightness: document.getElementById('brightness').value,
        contrast: document.getElementById('contrast').value,
        fontSize: document.getElementById('fontSize').value,
        fontFamily: document.getElementById('fontFamily').value,
        lineHeight: document.getElementById('lineHeight').value,
        animations: document.getElementById('animations').checked,
        sounds: document.getElementById('sounds').checked,
        notifications: document.getElementById('notifications').checked
    };

    localStorage.setItem('userSettings', JSON.stringify(settings));
    showNotification('success', 'تم حفظ الإعدادات بنجاح');
}

// Load saved settings
function loadSettings() {
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
        const settings = JSON.parse(savedSettings);

        document.getElementById('brightness').value = settings.brightness;
        document.getElementById('contrast').value = settings.contrast;
        document.getElementById('fontSize').value = settings.fontSize;
        document.getElementById('fontFamily').value = settings.fontFamily;
        document.getElementById('lineHeight').value = settings.lineHeight;
        document.getElementById('animations').checked = settings.animations;
        document.getElementById('sounds').checked = settings.sounds;
        document.getElementById('notifications').checked = settings.notifications;

        // Apply settings
        adjustBrightness(settings.brightness);
        adjustContrast(settings.contrast);
        adjustFontSize(settings.fontSize);
        changeFontFamily(settings.fontFamily);
        adjustLineHeight(settings.lineHeight);
        toggleAnimations(settings.animations);
    }

    // Load color scheme
    const colorScheme = localStorage.getItem('colorScheme');
    if (colorScheme) {
        setColorScheme(colorScheme);
    }
}

// Update total price for tools
document.addEventListener('DOMContentLoaded', function() {
    const toolCheckboxes = document.querySelectorAll('.tool-option input[type="checkbox"]');
    const totalPriceElement = document.getElementById('totalPrice');

    toolCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const selectedTools = document.querySelectorAll('.tool-option input[type="checkbox"]:checked');
            const totalPrice = selectedTools.length;
            totalPriceElement.textContent = totalPrice;
        });
    });

    // Load settings
    loadSettings();
});

// Animate counters
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    });
}

// Setup random background with dynamic text colors
function setupRandomBackground() {
    const backgrounds = [{
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            textColor: '#ffffff',
            shadowColor: 'rgba(0, 0, 0, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            textColor: '#ffffff',
            shadowColor: 'rgba(0, 0, 0, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
            textColor: '#ffffff',
            shadowColor: 'rgba(0, 0, 0, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #8e44ad 0%, #9b59b6 100%)',
            textColor: '#ffffff',
            shadowColor: 'rgba(0, 0, 0, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
            textColor: '#ffffff',
            shadowColor: 'rgba(0, 0, 0, 0.9)'
        },
        {
            gradient: 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)',
            textColor: '#000000',
            shadowColor: 'rgba(255, 255, 255, 0.9)'
        }
    ];

    setInterval(() => {
        const randomBg = backgrounds[Math.floor(Math.random() * backgrounds.length)];
        document.body.style.background = randomBg.gradient;

        // Update text colors for better contrast
        updateTextColors(randomBg.textColor, randomBg.shadowColor);

        // Update CSS variables
        document.documentElement.style.setProperty('--dynamic-text-color', randomBg.textColor);
        document.documentElement.style.setProperty('--dynamic-shadow-color', randomBg.shadowColor);

    }, 8000); // Change every 8 seconds
}

// Update text colors for better contrast
function updateTextColors(textColor, shadowColor) {
    // Update all text elements for better visibility
    const textElements = document.querySelectorAll(`
        .section-title, .hero-title, .tool-name, .practical-card h3, .developer-name, 
        .problem-header h3, .hero-subtitle, .section-subtitle, .tool-description,
        .practical-card p, .problem-description p, .problem-solution p, .step p,
        .video-info h4, .video-info p, .course-header h4, .course-content p,
        .development-card h3, .development-card p, .roadmap-content h4, .roadmap-content p,
        .info-card h4, .info-card p, .settings-header h3, .setting-item label,
        .message-content p, .bot-info h4, .contact-method span, .suggestion-form label,
        .custom-course h3, .custom-course-form label, .form-group label,
        .video-stats span, .course-features li, .tool-features .feature-tag,
        .total-price, .video-price, .course-price, .lab-step h4, .lab-step p
    `);

    textElements.forEach(element => {
        element.style.color = textColor;
        element.style.textShadow = `2px 2px 6px ${shadowColor}, 0 0 10px ${shadowColor}`;
        element.style.fontWeight = '600';
        element.classList.add('dynamic-text');
    });

    // Update navigation text
    const navElements = document.querySelectorAll('.nav-link span, .logo span');
    navElements.forEach(element => {
        element.style.color = textColor;
        element.style.textShadow = `2px 2px 4px ${shadowColor}`;
        element.style.fontWeight = '600';
    });

    // Update terminal title
    const terminalTitle = document.querySelector('.terminal-title');
    if (terminalTitle) {
        terminalTitle.style.color = textColor;
        terminalTitle.style.textShadow = `2px 2px 4px ${shadowColor}`;
    }

    // Update all headings
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    headings.forEach(heading => {
        heading.style.color = textColor;
        heading.style.textShadow = `3px 3px 8px ${shadowColor}, 0 0 15px ${shadowColor}`;
        heading.style.fontWeight = '700';
    });

    // Update all paragraphs
    const paragraphs = document.querySelectorAll('p');
    paragraphs.forEach(p => {
        p.style.color = textColor;
        p.style.textShadow = `1px 1px 3px ${shadowColor}`;
        p.style.fontWeight = '500';
    });

    // Update all spans
    const spans = document.querySelectorAll('span');
    spans.forEach(span => {
        span.style.color = textColor;
        span.style.textShadow = `1px 1px 2px ${shadowColor}`;
    });

    // Update all labels
    const labels = document.querySelectorAll('label');
    labels.forEach(label => {
        label.style.color = textColor;
        label.style.textShadow = `1px 1px 3px ${shadowColor}`;
        label.style.fontWeight = '600';
    });
}

// Start animations
function startAnimations() {
    // Floating icons animation
    const floatingIcons = document.querySelectorAll('.floating-icons i');
    floatingIcons.forEach((icon, index) => {
        icon.style.animationDelay = `${index * 0.5}s`;
    });

    // Grid items animation
    const gridItems = document.querySelectorAll('.grid-item');
    gridItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
    });

    // Tool cards animation
    const toolCards = document.querySelectorAll('.tool-card');
    toolCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in-up');
    });

    // Practical cards animation
    const practicalCards = document.querySelectorAll('.practical-card');
    practicalCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in-up');
    });

    // Add image animations
    addImageAnimations();
}

// Add image animations
function addImageAnimations() {
    // Add floating animation to tool images
    const toolImages = document.querySelectorAll('.tool-image');
    toolImages.forEach((img, index) => {
        img.classList.add('floating-image');
        img.style.animationDelay = `${index * 0.3}s`;
    });

    // Add glowing effect to images
    const imageContainers = document.querySelectorAll('.tool-image-container');
    imageContainers.forEach((container, index) => {
        container.classList.add('glowing-image');
        container.style.animationDelay = `${index * 0.2}s`;
    });

    // Add zoom effect on hover
    const allImages = document.querySelectorAll('img');
    allImages.forEach(img => {
        img.classList.add('image-zoom');
    });

    // Add random image rotation
    setInterval(() => {
        const randomImage = toolImages[Math.floor(Math.random() * toolImages.length)];
        if (randomImage) {
            randomImage.style.transform = 'rotate(2deg) scale(1.02)';
            setTimeout(() => {
                randomImage.style.transform = 'rotate(0deg) scale(1)';
            }, 1000);
        }
    }, 5000);
}

// Trigger section animations
function triggerSectionAnimations(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    // Animate elements in the section
    const elements = section.querySelectorAll('.tool-card, .practical-card, .developer-card');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';

        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Show notification
function showNotification(type, message) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Random tool recommendation
function getRandomToolRecommendation() {
    const tools = Object.keys(toolData);
    const randomTool = tools[Math.floor(Math.random() * tools.length)];
    return toolData[randomTool];
}

// Update random content
function updateRandomContent() {
    // Update hero stats randomly
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const currentValue = parseInt(stat.textContent);
        const variation = Math.floor(Math.random() * 10) - 5; // -5 to +5
        const newValue = Math.max(0, currentValue + variation);
        stat.textContent = newValue;
    });

    // Show random tool recommendation
    const randomTool = getRandomToolRecommendation();
    if (randomTool) {
        showNotification('success', `جرب أداة ${randomTool.name} اليوم!`);
    }
}

// Initialize random updates
setInterval(updateRandomContent, 30000); // Every 30 seconds

// Custom cursor removed as requested

// Add hover effects to interactive elements
document.querySelectorAll('button, .tool-card, .practical-card, .nav-link').forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });

    element.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Add loading animation
function showLoading() {
    const loading = document.createElement('div');
    loading.className = 'loading-overlay';
    loading.innerHTML = `
        <div class="loading-spinner">
            <div class="loading"></div>
            <p>جاري التحميل...</p>
        </div>
    `;
    loading.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
    `;

    document.body.appendChild(loading);

    setTimeout(() => {
        loading.remove();
    }, 2000);
}

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.tool-card, .practical-card, .developer-card, .section').forEach(el => {
    observer.observe(el);
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
            case '1':
                e.preventDefault();
                showSection('home');
                break;
            case '2':
                e.preventDefault();
                showSection('tools');
                break;
            case '3':
                e.preventDefault();
                showSection('practical');
                break;
            case '4':
                e.preventDefault();
                showSection('kali');
                break;
            case '5':
                e.preventDefault();
                showSection('developer');
                break;
        }
    }
});

// Add tooltip functionality
function addTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');

    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            tooltip.style.cssText = `
                position: absolute;
                background: var(--card-bg);
                color: var(--text-primary);
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 14px;
                z-index: 1000;
                pointer-events: none;
                border: 1px solid var(--border-color);
                box-shadow: var(--shadow-md);
            `;

            document.body.appendChild(tooltip);

            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
        });

        element.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

// Initialize tooltips
addTooltips();

// Add performance monitoring
function monitorPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }, 0);
        });
    }
}

// Initialize performance monitoring
monitorPerformance();

// Add error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    showNotification('error', 'حدث خطأ في التطبيق. يرجى إعادة تحميل الصفحة.');
});

// Add offline detection
window.addEventListener('online', function() {
    showNotification('success', 'تم استعادة الاتصال بالإنترنت');
});

window.addEventListener('offline', function() {
    showNotification('warning', 'فقدان الاتصال بالإنترنت');
});

// Export functions for global access
window.showSection = showSection;
window.scrollToSection = scrollToSection;
window.toggleTheme = toggleTheme;
window.toggleMenu = toggleMenu;
window.openToolModal = openToolModal;
window.closeToolModal = closeToolModal;
window.openKaliVideo = openKaliVideo;
window.closeKaliModal = closeKaliModal;
window.startLab = startLab;