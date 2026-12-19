/*
  가벼운 복사 방지 (콘솔 설정과 무관한 독립 파일)
  - 이미지: 우클릭 메뉴, 끌어다 놓기, 휴대폰 길게 눌러 저장을 막습니다.
  - 글 본문(.article-content): 우클릭 메뉴와 드래그 선택을 막습니다.
    코드 블록(pre, code)은 선택과 우클릭을 그대로 두고, 테마의 복사 버튼도 그대로 동작합니다.
  - 링크(이미지가 없는 링크), 버튼, 입력칸, 검색, 메뉴, 키보드 동작은 건드리지 않습니다.
  CSS 규칙은 이 파일이 html 에 붙이는 jh-guard 클래스 아래에만 걸리므로,
  이 파일이 실패하거나 빠지면 아무것도 막히지 않습니다(콘솔 미리보기도 영향 없음).
  이미 저장 기능이 있는 개발자 도구까지 막지는 않습니다. 목적은 가벼운 무단 저장을 줄이는 것입니다.
*/
(function () {
  "use strict";
  if (!document.documentElement || !document.addEventListener || !Element.prototype.closest) return;
  document.documentElement.classList.add("jh-guard");

  var EDITABLE = 'input, textarea, select, [contenteditable=""], [contenteditable="true"]';

  function elementOf(node) {
    if (!node) return null;
    return node.nodeType === 1 ? node : node.parentElement;
  }

  function isImage(el) {
    return !!el.closest("img, picture, video[poster]");
  }

  // 우클릭(휴대폰에서는 길게 누르기)을 막을 대상인지
  function blocksMenu(el) {
    if (!el || el.closest(EDITABLE)) return false;
    if (isImage(el)) return true;
    if (!el.closest(".article-content")) return false;
    // 본문 안이라도 코드 블록, 이미지 없는 링크, 버튼은 기본 메뉴를 그대로 둡니다.
    if (el.closest("pre, code, a, button, summary, label")) return false;
    return true;
  }

  document.addEventListener("contextmenu", function (e) {
    try {
      if (blocksMenu(elementOf(e.target))) e.preventDefault();
    } catch (_) { /* 막기 실패는 무시하고 기본 동작을 둡니다 */ }
  });

  document.addEventListener("dragstart", function (e) {
    try {
      var el = elementOf(e.target);
      if (el && !el.closest(EDITABLE) && isImage(el)) e.preventDefault();
    } catch (_) { /* 무시 */ }
  });
})();
