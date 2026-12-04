const INITIAL_COUNT = 8;
const MAX_COUNT     = 12;
const MORE_COUNT    = 4;

const productList     = document.querySelector("#product-list");
const productTemplate = document.querySelector("#product-template");
const more            = document.querySelector("#more");
const loading         = document.querySelector("#loading");
const pager           = document.querySelector("#pager");
const pageTitle       = document.querySelector("main > h2");

const a = document.querySelector("#a");
const b = document.querySelector("#b");

const params = new URLSearchParams(window.location.search);

// ?p= が付いているか
const hasPageParam = params.has("p");

// 現在のページ
let currentPage = Number(params.get("p")) || 1;

const productData = Array.isArray(products) ? products : [];

const totalPages = Math.ceil(productData.length / MAX_COUNT);


if (currentPage < 1) {
  currentPage = 1;
}

if (totalPages > 0 && currentPage > totalPages) {
  currentPage = totalPages;
}


/* =========================
  Template
========================= */

function evaluateTemplate(expression, data) {
  const keys = Object.keys(data);
  const values = Object.values(data);

  return Function(
    ...keys,
    `"use strict"; return (${expression});`
  )(...values);
}


function renderTemplateNode(node, data) {
  // テキスト
  if (node.nodeType === Node.TEXT_NODE) {
    node.nodeValue = node.nodeValue.replace(
      /\$\{([^}]+)\}/g,
      (_, expression) => {
        return evaluateTemplate(expression.trim(), data);
      }
    );

    return;
  }

  // HTML要素以外は無視
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return;
  }

  // 属性
  for (const attribute of [...node.attributes]) {
    attribute.value = attribute.value.replace(
      /\$\{([^}]+)\}/g,
      (_, expression) => {
        return evaluateTemplate(expression.trim(), data);
      }
    );
  }

  // 子要素
  for (const child of [...node.childNodes]) {
    renderTemplateNode(child, data);
  }
}


function createProduct(product) {
  const fragment = productTemplate.content.cloneNode(true);

  for (const child of [...fragment.childNodes]) {
    renderTemplateNode(child, { product });
  }

  return fragment;
}


/* =========================
  Page
========================= */

function getPageProducts() {
  const start = (currentPage - 1) * MAX_COUNT;
  const end = start + MAX_COUNT;

  return productData.slice(start, end);
}


/* =========================
  Product Render
========================= */

// index.html       → 8件
// index.html?p=1 → 12件
// 以降            → 12件
let displayedCount = hasPageParam ? MAX_COUNT : INITIAL_COUNT;


function renderProducts() {
  // 商品だけを削除
  productList.replaceChildren();

  const pageProducts = getPageProducts();

  if (pageProducts.length === 0) {
    updateViewMore();
    renderPager();
    updateSpacer();
    return;
  }

  const currentProducts = pageProducts.slice(
    0,
    Math.min(displayedCount, MAX_COUNT)
  );

  for (const product of currentProducts) {
    productList.appendChild(
      createProduct(product)
    );
  }

  updateViewMore();
  renderPager();
  updateSpacer();
}


/* =========================
  VIEW MORE
========================= */

function updateViewMore() {
  if (!more) {
    return;
  }

  const pageProducts = getPageProducts();

  if (pageProducts.length === 0) {
    more.style.display = "none";
    return;
  }

  if (displayedCount < pageProducts.length) {
    more.style.display = "block";
    return;
  }

  more.style.display = "none";

  // Products の文字
  if (pageTitle) {
    pageTitle.style.display = "";
  }
}


if (more) {
  more.addEventListener("click", () => {
    more.style.pointerEvents = "none";

    showLoading();

    requestAnimationFrame(() => {
      setTimeout(() => {
        displayedCount += MORE_COUNT;

        if (displayedCount > MAX_COUNT) {
          displayedCount = MAX_COUNT;
        }

        renderProducts();

        hideLoading();

        more.style.pointerEvents = "auto";
      }, 800);
    });
  });
}


/* =========================
  Loading
========================= */

function showLoading() {
  if (!loading) {
    return;
  }

  loading.style.display = "flex";
}


function hideLoading() {
  if (!loading) {
    return;
  }

  loading.style.display = "none";
}


/* =========================
  Spacer
========================= */

/*
  状態

  ページ切り替え時
  a = 0px
  b = 150px

  View More 表示中
  a = 150px
  b = 150px

  両方非表示
  a = 0px
  b = 0px
*/

function updateSpacer() {
  if (!a || !b) {
    return;
  }

  const isMoreVisible =
    more &&
    more.style.display !== "none";

  const isPagerVisible =
    pager &&
    pager.style.display !== "none" &&
    pager.children.length > 0;

  // View More 表示中
  if (isMoreVisible) {
    a.style.height = "130px";
    b.style.height = "0px";
    return;
  }

  // ページャー表示中
  if (isPagerVisible) {
    a.style.height = "0px";
    b.style.height = "130px";
    return;
  }

  // View More もページャーも非表示
  a.style.height = "0px";
  b.style.height = "0px";
}


/* =========================
 Pager
========================= */

function renderPager() {
  if (!pager) {
    return;
  }

  pager.replaceChildren();

  if (productData.length === 0) {
    pager.style.display = "none";
    return;
  }

  const pageProducts = getPageProducts();

  // View More が残っている間はページャーを出さない
  if (displayedCount < pageProducts.length) {
    pager.style.display = "none";
    return;
  }

  if (totalPages <= 1) {
    pager.style.display = "none";
    return;
  }

  const ul = document.createElement("ul");

  for (let p = 1; p <= totalPages; p++) {
    const li = document.createElement("li");

    // 現在のページ
    if (p === currentPage) {
      const current = document.createElement("span");

      current.textContent = p;
      current.classList.add("is-current");

      li.appendChild(current);
    } else {
      // 現在ページ以外
      const link = document.createElement("a");

      link.href = `./index.html?p=${p}`;
      link.textContent = p;

      li.appendChild(link);
    }

    ul.appendChild(li);
  }

  pager.appendChild(ul);
  pager.style.display = "";
}


/* =========================
  Init
========================= */

function init() {
  renderProducts();
}

init();
