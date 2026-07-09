export function initReader() {

const viewer = document.getElementById("viewer");
const root = document.getElementById('reader-root'); // ルート要素を取得

viewer.addEventListener(
  "wheel",
  (event) => {
    if (event.ctrlKey || event.metaKey) {
      return;
    }

    // ★追加: 現在のモードが「縦書き(vertical)」の時だけ横スクロールに変換する
    if (root.getAttribute('data-direction') === 'vertical') {
      event.preventDefault();
      viewer.scrollLeft -= event.deltaY;
    }
    // 横書き(horizontal)の時は何もしないため、通常の縦スクロールが動きます
  },
  { passive: false }
);


const configMenu = document.getElementById('config-menu');
const viewerElement = document.getElementById('viewer');

viewerElement.addEventListener('click', (event) => {
  if (window.getSelection().toString() !== '') return;

  // メニューの表示・非表示の切り替え
  configMenu.classList.toggle('-translate-y-full');
  configMenu.classList.toggle('opacity-0');
  configMenu.classList.toggle('pointer-events-none');
  configMenu.classList.toggle('top-4'); 

  // ★追加：メニューが出現したときだけ、メイン領域の上部に余白を作る
  // これにより、メニューが開いたときだけ文章が下にスッと下がります
  viewerElement.classList.toggle('pt-28');
  viewerElement.classList.toggle('py-8'); // 通常時の上下余白と入れ替え
});

configMenu.addEventListener('click', (event) => {
  event.stopPropagation();
});



  const article = document.getElementById('viewer-article');
  
  // 初期値
let currentFontSize = 1.125;

  // --- 文字サイズ変更 ---
  const zoomVal = document.getElementById('zoom-val');
document
  .getElementById("btn-zoom-in")
  .addEventListener("click", () => {

    currentFontSize += 0.1;

    updateZoom();
  });

document
  .getElementById("btn-zoom-out")
  .addEventListener("click", () => {

    currentFontSize -= 0.1;

    updateZoom();
  });
function updateZoom() {

  zoomVal.textContent =
    `${Math.round(currentFontSize / 1.125 * 100)}%`;

  article.style.fontSize =
    `${currentFontSize}rem`;
}

  // --- 配色テーマ変更 ---
  document.getElementById('select-theme').addEventListener('change', (e) => {
    root.setAttribute('data-theme', e.target.value);
  });

  // --- フォント変更 ---
  document.getElementById('select-font').addEventListener('change', (e) => {
    root.setAttribute('data-font', e.target.value);
  });

  // --- 縦書き・横書き変更 ---
  document.getElementById('select-direction').addEventListener('change', (e) => {
    root.setAttribute('data-direction', e.target.value);
  });
}