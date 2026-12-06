
const APPS_SCRIPT_URL =
"https://script.google.com/macros/s/AKfycby6JL7hQRnP9FC3o406EwY_dxCrSJ76Ai_Qd8qQEUFOG8TgXo565V9kaJ_pyJFluVi4ew/exec";
const form = document.getElementById("reportForm");
const messageBox = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");

function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.className = "show " + type;
    messageBox.style.display = "block";
}

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (!APPS_SCRIPT_URL) {
        showMessage("رابط الموقع غير موجود", "err");
        return;
    }

    const payload = new URLSearchParams({
        studentName: document.getElementById("studentName").value.trim(),
        studentClass: document.getElementById("studentClass").value.trim(),
        problemType: document.getElementById("problemType").value,
        problem: document.getElementById("problem").value.trim(),
        submittedAt: new Date().toISOString()
    });

    submitBtn.disabled = true;
    submitBtn.textContent = "جارٍ إرسال البلاغ...";

    try {

        await fetch(APPS_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            body: payload
        });

        showMessage(
            "تم إرسال الطلب. يرجى التأكد من وصوله إلى جدول البلاغات.",
            "ok"
        );

        form.reset();

    } catch (error) {

        console.error(error);

        showMessage(
            "حدث خطأ أثناء الإرسال. حاولي مرة أخرى.",
            "err"
        );

    } finally {

        submitBtn.disabled = false;
        submitBtn.textContent = "إرسال طلب المساعدة";

    }

});
