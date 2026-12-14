// 1. Multi-Language Translations
const translations = {
    en: {
        nav_checker: "Scam Checker",
        nav_alerts: "Trending Scams",
        nav_report: "Report Fraud",
        hero_title: "Check Before You <span>Click or Pay!</span>",
        hero_sub: "Paste any suspicious SMS, WhatsApp message, or link below to check its risk score instantly.",
        btn_analyze: "Analyze Message / Link",
        alerts_title: "🚨 Latest Scams in India (Stay Alert)",
        scam1_title: '"Digital Arrest" Scam',
        scam1_desc: "Scammers pose as CBI or Police officers on video calls to intimidate victims. Remember: Police never arrest anyone over a video call.",
        scam2_title: "Fake .APK File Frauds",
        scam2_desc: "Malicious .apk files disguised as 'Wedding Cards' or 'RTO Challans' are sent on WhatsApp. Installing them can compromise your phone.",
        scam3_title: "AI Voice Clone Scam",
        scam3_desc: "Fraudsters clone a relative's voice using AI to ask for urgent money. Always call their original number to verify before sending money.",
        report_title: "📢 Report a Fraud Number or UPI ID",
        btn_submit: "Submit to Alert List",
        recent_reports: "⚠️ Recently Reported by Community",
        help_title: "Been Scammed? Take Immediate Action!",
        help_sub: "Reporting within the first 1 hour (Golden Hour) gives you the highest chance of recovering your lost money."
    },
    hi: {
        nav_checker: "स्कैम चेकर",
        nav_alerts: "नए स्कैम्स",
        nav_report: "रिपोर्ट करें",
        hero_title: "क्लिक या पेमेंट करने से पहले <span>जांच करें!</span>",
        hero_sub: "कोई भी संदिग्ध SMS, WhatsApp मैसेज या लिंक नीचे पेस्ट करें और तुरंत रिस्क स्कोर देखें।",
        btn_analyze: "मैसेज / लिंक जांचें",
        alerts_title: "🚨 भारत में चल रहे नए स्कैम्स (सावधान रहें)",
        scam1_title: '"डिजिटल अरेस्ट" स्कैम',
        scam1_desc: "ठग वीडियो कॉल पर पुलिस या CBI बनकर डराते हैं। याद रखें: पुलिस कभी वीडियो कॉल पर अरेस्ट नहीं करती।",
        scam2_title: "नकली .APK फाइल फ्रॉड",
        scam2_desc: "WhatsApp पर शादी के कार्ड या चालान के नाम से आने वाली .apk फाइल इंस्टॉल न करें, इससे फोन हैक हो सकता है।",
        scam3_title: "AI आवाज़ नकल (Voice Clone)",
        scam3_desc: "AI से रिश्तेदार की आवाज़ निकालकर इमरजेंसी में पैसे मांगे जाते हैं। पैसे भेजने से पहले असली नंबर पर कॉल करें।",
        report_title: "📢 फ्रॉड नंबर या UPI ID रिपोर्ट करें",
        btn_submit: "अलर्ट लिस्ट में जोड़ें",
        recent_reports: "⚠️ लोगों द्वारा रिपोर्ट किए गए स्कैम्स",
        help_title: "फ्रॉड हो गया है? तुरंत एक्शन लें!",
        help_sub: "पहले 1 घंटे (Golden Hour) में रिपोर्ट करने से पैसे वापस मिलने के चांस सबसे ज्यादा होते हैं।"
    },
    mr: {
        nav_checker: "स्कॅम चेकर",
        nav_alerts: "नवीन स्कॅम्स",
        nav_report: "तक्रार करा",
        hero_title: "क्लिक किंवा पेमेंट करण्यापूर्वी <span>तपासणी करा!</span>",
        hero_sub: "कोणताही संशयास्पद SMS, WhatsApp मेसेज किंवा लिंक खाली पेस्ट करा आणि लगेच धोका तपासा.",
        btn_analyze: "मेसेज / लिंक तपासा",
        alerts_title: "🚨 भारतातील नवीन सायबर फसवणूक (सावधान रहा)",
        scam1_title: '"डिजिटल अरेस्ट" स्कॅम',
        scam1_desc: "फसवणूक करणारे व्हिडिओ कॉलवर पोलीस असल्याचे भासवतात. लक्षात ठेवा: पोलीस कधीही व्हिडिओ कॉलवर अटक करत नाहीत.",
        scam2_title: "बनावट .APK फाईल फसवणूक",
        scam2_desc: "WhatsApp वर लग्नपत्रिका किंवा चलन नावाने येणारी .apk फाईल इन्स्टॉल करू नका, फोन हॅक होऊ शकतो.",
        scam3_title: "AI आवाज क्लोन स्कॅम",
        scam3_desc: "AI वापरून नातेवाईकांचा आवाज काढून पैशांची मागणी केली जाते. पैसे पाठवण्यापूर्वी मूळ नंबरवर कॉल करा.",
        report_title: "📢 फसवणूक नंबर / UPI ID रिपोर्ट करा",
        btn_submit: "यादीत समाविष्ट करा",
        recent_reports: "⚠️ नागरिकांनी रिपोर्ट केलेले स्कॅम्स",
        help_title: "फसवणूक झाली आहे? लगेच कृती करा!",
        help_sub: "पहिल्या १ तासात (Golden Hour) तक्रार केल्यास पैसे परत मिळण्याची शक्यता सर्वाधिक असते."
    }
};

function changeLanguage() {
    const lang = document.getElementById("langSelect").value;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });
}

// 2. Scam Risk Analyzer with Progress Bar
function checkScam() {
    const input = document.getElementById("userInput").value.trim().toLowerCase();
    const resultBox = document.getElementById("resultBox");

    if (input === "") {
        alert("Please paste a message or link first!");
        return;
    }

    const redFlags = [
        "kyc", "lottery", "winner", "prize", "account blocked", "suspend",
        "bit.ly", "tinyurl", ".apk", "urgent", "electricity bill", "customs",
        "cbi", "digital arrest", "loan approved", "otp", "pin", "upi", "free gift"
    ];

    let detectedFlags = [];
    redFlags.forEach(word => {
        if (input.includes(word)) detectedFlags.push(word);
    });

    let riskScore = Math.min(detectedFlags.length * 35, 98);
    if (input.includes("http://") || input.includes(".apk")) {
        riskScore = Math.max(riskScore, 85);
    }

    resultBox.classList.remove("hidden", "danger-alert", "safe-alert");

    if (riskScore > 0) {
        resultBox.classList.add("danger-alert");
        resultBox.innerHTML = `
            <strong>⚠️ Risk Score: ${riskScore}% (High Risk Detected!)</strong>
            <div class="meter-bar"><div class="meter-fill" style="width: ${riskScore}%; background: #ef4444;"></div></div>
            <p>Suspicious keywords found: <b>${detectedFlags.join(", ").toUpperCase()}</b></p>
            <p style="margin-top:8px;">👉 Do not click on unknown links and never share your OTP or UPI PIN.</p>
        `;
    } else {
        resultBox.classList.add("safe-alert");
        resultBox.innerHTML = `
            <strong>✅ Risk Score: 5% (Looks Safe)</strong>
            <div class="meter-bar"><div class="meter-fill" style="width: 10%; background: #22c55e;"></div></div>
            <p>No common scam patterns were found, but always verify the sender before transferring money.</p>
        `;
    }
}

// 3. Community Scam Reporter
const defaultReports = [
    { target: "+91 98XXX-XX210", category: "Digital Arrest / Fake Police" },
    { target: "kyc-update-bank.apk", category: "Fake Link / APK" },
    { target: "reward-claim@upi", category: "UPI / Banking Fraud" }
];

function loadReports() {
    const saved = JSON.parse(localStorage.getItem("cyberKavachReports")) || defaultReports;
    const listContainer = document.getElementById("reportedList");
    listContainer.innerHTML = "";

    saved.forEach(item => {
        const div = document.createElement("div");
        div.className = "report-item";
        div.innerHTML = `
            <div><strong>${item.target}</strong></div>
            <span>${item.category}</span>
        `;
        listContainer.appendChild(div);
    });
}

function submitReport(e) {
    e.preventDefault();
    const target = document.getElementById("scamTarget").value.trim();
    const category = document.getElementById("scamCategory").value;

    const saved = JSON.parse(localStorage.getItem("cyberKavachReports")) || defaultReports;
    saved.unshift({ target, category });
    localStorage.setItem("cyberKavachReports", JSON.stringify(saved));

    document.getElementById("reportForm").reset();
    loadReports();
    alert("Thank you! Scam report added to the community alert list.");
}

window.onload = loadReports;