document.addEventListener("DOMContentLoaded", () => {
    const target = document.getElementById("performance-info");
    if (!target || target.dataset.rendered === "true") return;

    const performanceData = {
        title: "インターセクション",
        scriptDirector: "飴草子",
        assistantDirector: "紡璃ろん、みくろなの",
        date: "12/12,13",
        place: "大阪大学豊中キャンパス 学生会館2F大集会室"
    };

    const safeText = (v) =>
        String(v ?? "").replace(/[&<>"']/g, (c) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[c]));

    target.innerHTML = `
        <h4 class="performance-title">${safeText(performanceData.title)}</h4>
        <dl class="performance-meta-list">
            <div>
                <dt>脚本・演出</dt>
                <dd>${safeText(performanceData.scriptDirector)}</dd>
            </div>
            <div>
                <dt>演出助手</dt>
                <dd>${safeText(performanceData.assistantDirector)}</dd>
            </div>
            <div>
                <dt>日時</dt>
                <dd>${safeText(performanceData.date)}</dd>
            </div>
            <div>
                <dt>場所</dt>
                <dd>${safeText(performanceData.place)}</dd>
            </div>
        </dl>
    `;
    target.dataset.rendered = "true";
});