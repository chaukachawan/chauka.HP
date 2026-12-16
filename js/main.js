/* =====================================
   スマホ上部タブの現在位置自動スクロール
===================================== */

function scrollActiveTabIntoView() {
    const activeTab = document.querySelector(".nav a.active");
    if (activeTab && typeof activeTab.scrollIntoView === "function") {
        activeTab.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center"
        });
    }
}


/* =====================================
   次回公演情報の描画（JSON優先・フォールバック対応）
===================================== */

const FALLBACK_PERFORMANCE = {
    title: "インターセクション",
    scriptDirector: "飴草子",
    assistantDirector: "紡璃ろん、みくろなの",
    date: "12/12,13",
    place: "大阪大学豊中キャンパス 学生会館2F大集会室"
};

function renderPerformance(data) {
    const target = document.getElementById("performance-info");
    if (!target) return;

    if (target.dataset.rendered === "true") return;

    const title = escapeHTML(data.title || "");
    const scriptDirector = escapeHTML(data.scriptDirector || "");
    const assistantDirector = escapeHTML(data.assistantDirector || "");
    const date = escapeHTML(data.date || "");
    const place = escapeHTML(data.place || "");

    target.innerHTML = `
        ${title ? `<h4 class="performance-title">${title}</h4>` : ""}
        <dl class="performance-meta-list">
            ${scriptDirector ? `<div><dt>脚本・演出</dt><dd>${scriptDirector}</dd></div>` : ""}
            ${assistantDirector ? `<div><dt>演出助手</dt><dd>${assistantDirector}</dd></div>` : ""}
            ${date ? `<div><dt>日時</dt><dd>${date}</dd></div>` : ""}
            ${place ? `<div><dt>場所</dt><dd>${place}</dd></div>` : ""}
        </dl>
    `;
    target.dataset.rendered = "true";
}

async function initPerformance() {
    const target = document.getElementById("performance-info");
    if (!target) return;

    if (window.location.protocol === "file:") {
        renderPerformance(FALLBACK_PERFORMANCE);
        return;
    }

    try {
        const response = await fetch("./data/performance.json", { cache: "no-store" });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const jsonData = await response.json();
        renderPerformance({ ...FALLBACK_PERFORMANCE, ...jsonData });
    } catch (error) {
        console.warn("公演JSONの読み込みに失敗したためデフォルト情報を表示します:", error);
        renderPerformance(FALLBACK_PERFORMANCE);
    }
}


/* =====================================
   HTMLエスケープ
===================================== */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => {
        const escapeMap = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
        return escapeMap[character];
    });
}


/* =====================================
   初期化
===================================== */

document.addEventListener("DOMContentLoaded", () => {
    scrollActiveTabIntoView();
    initPerformance();
});