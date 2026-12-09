/* =====================================
   スマートフォン用メニュー
===================================== */

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // メニュー内のリンクを押したらメニューを閉じる
    const navLinks = nav.querySelectorAll("a");
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // メニュー外をクリックしたときも閉じる
    document.addEventListener("click", (event) => {
        if (!nav.classList.contains("active")) return;
        const clickedInside = nav.contains(event.target) || menuToggle.contains(event.target);
        if (!clickedInside) {
            nav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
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

    // すでに別のスクリプトで描画済みなら上書きしない
    if (target.dataset.rendered === "true") return;

    const title = escapeHTML(data.title || "");
    const scriptDirector = escapeHTML(data.scriptDirector || "");
    const assistantDirector = escapeHTML(data.assistantDirector || "");
    const date = escapeHTML(data.date || "");
    const place = escapeHTML(data.place || "");

    target.innerHTML = `
        ${title ? `<h4 class="performance-title">${title}</h4>` : ""}
        <dl class="performance-meta-list">
            ${scriptDirector ? `<div><dt>脚本・演出</dt><dd>${scriptDirector}</dd></div>` : ""} ${assistantDirector ? `<div><dt>演出助手</dt><dd>${assistantDirector}</dd></div>` : ""}
            ${date ? `<div><dt>日時</dt><dd>${date}</dd></div>` : ""} ${place ? `<div><dt>場所</dt><dd>${place}</dd></div>` : ""}
        </dl>
    `;
    target.dataset.rendered = "true";
}

async function initPerformance() {
    const target = document.getElementById("performance-info");
    if (!target) return;

    // file:// で開いている場合は fetch がブロックされるため、フォールバックをすぐ使う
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
        // JSON未配置やエラー時も公演情報が消えないようにフォールバック表示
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
    initPerformance();
});