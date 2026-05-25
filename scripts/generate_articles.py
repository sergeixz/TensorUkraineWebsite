from __future__ import annotations

import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
ARTICLES_DIR = ROOT / "articles"
ASSETS_DIR = ROOT / "assets" / "articles"

PAGES = [
    {
        "slug": "what-is-tensor-ring",
        "url": "https://telegra.ph/CHto-takoe-tenzornoe-kolco-04-22",
        "title": "Что такое тензорные кольца?",
        "description": "Подробное объяснение тензорных колец, сакральных мер, принципов действия, истории технологии и условий корректной работы.",
        "category": "Основы",
    },
    {
        "slug": "how-to-choose-and-use",
        "url": "https://telegra.ph/Kak-podobrat-i-ispolzovat-tenzornye-kolca-11-26",
        "title": "Как подобрать и использовать тензорные кольца",
        "description": "Практическое руководство по выбору комплектов 8-к, 9-к, нейзильбера, Галактики, Black Cubit, 333 МГц и сценариям применения.",
        "category": "Подбор",
    },
    {
        "slug": "catalog-prices-properties",
        "url": "https://telegra.ph/Asortiment-stoimost-opisanie-01-01",
        "title": "Ассортимент, стоимость и свойства",
        "description": "Каталог изделий Tensor Ukraine: комплекты основных сакральных мер, Галактика, 18-жильная линейка, гармонизаторы, кулоны и браслеты.",
        "category": "Каталог",
    },
    {
        "slug": "order-payment-delivery",
        "url": "https://telegra.ph/Zakaz-oplata-dostavka-yu-08-22",
        "title": "Заказ, оплата и доставка",
        "description": "Условия заказа, оплаты, изготовления, доставки, обработки медных изделий, проверки, чистки и активации перед отправкой.",
        "category": "Заказ",
    },
    {
        "slug": "great-pyramid-18-strand-set",
        "url": "https://telegra.ph/Prodvinutaya-18-i-zhilnaya-linejka-Velikoj-Piramidy-05-02",
        "title": "Усиленный 18-жильный комплект Великой Пирамиды",
        "description": "Black Cubit, набор Целитель Sacred + Royal, свойства 18-жильного комплекта, сценарии использования и стоимость.",
        "category": "18-жильная линейка",
    },
    {
        "slug": "space-tensor-harmonizer",
        "url": "https://telegra.ph/Prostranstvennyj-tenzornyj-garmonizator-04-26",
        "title": "Пространственный тензорный гармонизатор",
        "description": "Гармонизаторы 144 и 177 МГц для пространства, сна, медитаций, эмоционального фона и гармонизации помещения.",
        "category": "Гармонизаторы",
    },
    {
        "slug": "pendant-and-galactic-harmonizer",
        "url": "https://telegra.ph/Kulon-i-Galakticheskij-garmonizator-08-22",
        "title": "Энергетический кулон и Галактический гармонизатор",
        "description": "Описание кулона 764 МГц, Галактического гармонизатора человека, отличий меди и нейзильбера, сценариев применения.",
        "category": "Кулоны и гармонизаторы",
    },
    {
        "slug": "emf-5g-magnetic-storms-protection",
        "url": "https://telegra.ph/EHLEKTROMAGNITNOE-IZLUCHENIE-TEHNOLOGII-5G-KAK-ZASHCHITIT-SEBYA---TENZORNYE-KOLCA-05-21",
        "title": "Электромагнитное излучение, 5G и магнитные бури",
        "description": "Материал о влиянии ЭМИ, 5G, магнитных бурь и заявленном применении тензорных колец как демодуляторов сигнала.",
        "category": "ЭМИ и защита",
    },
]


def fetch(url: str) -> str:
    req = urllib.request.Request(
        url, headers={"User-Agent": "Mozilla/5.0 TensorUkraineBot/1.0"}
    )
    with urllib.request.urlopen(req, timeout=40) as response:
        return response.read().decode("utf-8")


def absolutize(url: str, base: str) -> str:
    if url.startswith("//"):
        return "https:" + url
    return urllib.parse.urljoin(base, url)


def download_asset(url: str, slug: str, index: int) -> str:
    parsed = urllib.parse.urlparse(url)
    ext = Path(parsed.path).suffix.lower()
    if ext not in {".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp4", ".webm"}:
        ext = ".jpg"
    filename = f"{slug}-{index:02d}{ext}"
    target = ASSETS_DIR / filename
    if not target.exists():
        req = urllib.request.Request(
            url, headers={"User-Agent": "Mozilla/5.0 TensorUkraineBot/1.0"}
        )
        with urllib.request.urlopen(req, timeout=60) as response:
            target.write_bytes(response.read())
        time.sleep(0.15)
    return f"../assets/articles/{filename}"


def clean_article(
    article: BeautifulSoup, base_url: str, slug: str
) -> tuple[str, list[str]]:
    # Remove Telegraph author/address from body; we provide source link separately.
    for address in article.find_all("address"):
        address.decompose()

    media = []
    media_index = 1
    for img in article.find_all("img"):
        src = img.get("src")
        if not src:
            continue
        absolute = absolutize(src, base_url)
        try:
            local = download_asset(absolute, slug, media_index)
            img["src"] = local
            img["loading"] = "lazy"
            img["decoding"] = "async"
            img["alt"] = img.get("alt") or "Tensor Ukraine — изображение из материала"
            media.append(local)
            media_index += 1
        except Exception:
            img["src"] = absolute
            media.append(absolute)

    for iframe in article.find_all("iframe"):
        src = iframe.get("src")
        if src:
            iframe["src"] = absolutize(src, base_url)
        iframe["loading"] = "lazy"
        iframe["title"] = iframe.get("title") or "Tensor Ukraine video"
        iframe["allow"] = (
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        )
        iframe["allowfullscreen"] = ""

    for a in article.find_all("a"):
        href = a.get("href")
        if href:
            a["href"] = absolutize(href, base_url)
        a["target"] = "_blank"
        a["rel"] = "noopener nofollow"

    return str(article), media


def first_text(article: BeautifulSoup) -> str:
    text = " ".join(article.get_text(" ", strip=True).split())
    return text[:260]


def article_template(
    page: dict, body: str, media: list[str], source_url: str, index: int
) -> str:
    prev_page = PAGES[index - 1] if index > 0 else PAGES[-1]
    next_page = PAGES[(index + 1) % len(PAGES)]
    og = media[0] if media else "../assets/og-tensor-ukraine.svg"
    schema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": page["title"],
        "description": page["description"],
        "inLanguage": "ru",
        "author": {"@type": "Organization", "name": "Tensor Ukraine"},
        "publisher": {"@type": "Organization", "name": "Tensor Ukraine"},
        "mainEntityOfPage": f"../articles/{page['slug']}.html",
        "image": media[:6] or ["../assets/og-tensor-ukraine.svg"],
    }
    return f"""<!doctype html>
<html lang=\"ru\">
<head>
  <meta charset=\"utf-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />
  <title>{page["title"]} — Tensor Ukraine</title>
  <meta name=\"description\" content=\"{page["description"]}\" />
  <meta name=\"robots\" content=\"index, follow, max-image-preview:large\" />
  <meta name=\"theme-color\" content=\"#0b1220\" />
  <meta property=\"og:type\" content=\"article\" />
  <meta property=\"og:title\" content=\"{page["title"]} — Tensor Ukraine\" />
  <meta property=\"og:description\" content=\"{page["description"]}\" />
  <meta property=\"og:image\" content=\"{og}\" />
  <link rel=\"canonical\" href=\"../articles/{page["slug"]}.html\" />
  <link rel=\"stylesheet\" href=\"../styles.css?v=hero-video-1\" />
  <link rel=\"stylesheet\" href=\"../article.css\" />
  <script type=\"application/ld+json\">{json.dumps(schema, ensure_ascii=False)}</script>
</head>
<body class=\"article-page\">
  <header class=\"site-header\" id=\"top\">
    <nav class=\"nav\" aria-label=\"Навигация\">
      <a class=\"brand\" href=\"../index.html?lang=ru\"><img class=\"brand-logo\" src=\"../assets/tensor-ukraine-logo.png\" alt=\"Tensor Ukraine\" /></a>
      <div class=\"nav-links open-desktop\"><a href=\"../index.html?lang=ru#catalog\">Каталог</a><a href=\"../index.html?lang=ru#how\">Как подобрать</a><a href=\"../index.html?lang=ru#blog\">Блог</a><a href=\"../index.html?lang=ru#order\">Заказать</a><a href=\"order-payment-delivery.html\">Доставка</a></div>
      <div class=\"lang-switcher\"><a class=\"lang-link active\" href=\"{page["slug"]}.html\">RU</a><a class=\"lang-link\" href=\"../index.html?lang=uk#blog\">UA</a><a class=\"lang-link\" href=\"../index.html?lang=en#blog\">EN</a><a class=\"lang-link\" href=\"../index.html?lang=ja#blog\">日本</a></div>
    </nav>
  </header>
  <main>
    <section class=\"article-hero section\">
      <div class=\"container article-hero-grid\">
        <div>
          <p class=\"eyebrow\">{page["category"]} • Tensor Ukraine</p>
          <h1>{page["title"]}</h1>
          <p class=\"lead\">{page["description"]}</p>
          <div class=\"hero-actions\"><a class=\"btn primary\" href=\"https://t.me/Evgeniy_tensorUkraine\" target=\"_blank\" rel=\"noopener\">Получить консультацию</a><a class=\"btn ghost\" href=\"../index.html?lang=ru#blog\">Все материалы</a></div>
        </div>
        <aside class=\"article-toc\">
          <strong>В этой статье</strong>
          <p>Текст перенесён из исходного материала Tensor Ukraine, изображения сохранены и оптимизированы для страницы сайта.</p>
        </aside>
      </div>
    </section>
    <section class=\"section article-section\">
      <div class=\"container article-layout\">
        <article class=\"article-content\">{body}</article>
        <aside class=\"article-sidebar\">
          <div class=\"sidebar-card\"><strong>Нужен подбор?</strong><p>Опишите задачу, состояние и чувствительность — мастер поможет выбрать комплект и сценарий использования.</p><a class=\"btn primary wide\" href=\"https://t.me/Evgeniy_tensorUkraine\" target=\"_blank\" rel=\"noopener\">Написать в Telegram</a></div>
          <div class=\"sidebar-card\"><strong>Соцсети</strong><a href=\"https://t.me/tensorUkraine\" target=\"_blank\" rel=\"noopener\">Telegram канал</a><a href=\"https://www.instagram.com/tensor.ukraine\" target=\"_blank\" rel=\"noopener\">Instagram</a><a href=\"https://t.me/tensorUkraineOtziv\" target=\"_blank\" rel=\"noopener\">Отзывы</a></div>
        </aside>
      </div>
    </section>
    <section class=\"section article-nav-section\">
      <div class=\"container article-nav-cards\"><a class=\"blog-card\" href=\"{prev_page["slug"]}.html\"><span class=\"eyebrow\">Предыдущая</span><h3>{prev_page["title"]}</h3></a><a class=\"blog-card\" href=\"{next_page["slug"]}.html\"><span class=\"eyebrow\">Следующая</span><h3>{next_page["title"]}</h3></a></div>
    </section>
  </main>
  <footer class=\"footer\"><div class=\"container footer-grid\"><div><a class=\"brand\" href=\"../index.html?lang=ru\"><img class=\"brand-logo\" src=\"../assets/tensor-ukraine-logo.png\" alt=\"Tensor Ukraine\" /></a><p>Информационный портал и магазин авторских тензорных изделий.</p></div><div><strong>Контакты</strong><a href=\"https://t.me/tensorUkraine\" target=\"_blank\" rel=\"noopener\">Telegram</a><a href=\"https://www.instagram.com/tensor.ukraine\" target=\"_blank\" rel=\"noopener\">Instagram</a></div><div><strong>Важно</strong><p class=\"small\">Материалы сайта носят информационный характер и не являются медицинской диагностикой или заменой консультации врача.</p></div></div></footer>
</body>
</html>"""


def main() -> None:
    ARTICLES_DIR.mkdir(exist_ok=True)
    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    index_data = []
    for i, page in enumerate(PAGES):
        print(f"Fetching {page['url']}")
        html = fetch(page["url"])
        soup = BeautifulSoup(html, "html.parser")
        article = soup.find("article")
        if not article:
            raise RuntimeError(f"Article not found: {page['url']}")
        if not page.get("description"):
            page["description"] = first_text(article)
        body, media = clean_article(article, page["url"], page["slug"])
        output = article_template(page, body, media, page["url"], i)
        (ARTICLES_DIR / f"{page['slug']}.html").write_text(output, encoding="utf-8")
        index_data.append(
            {
                **page,
                "local": f"articles/{page['slug']}.html",
                "image": media[0] if media else "assets/og-tensor-ukraine.svg",
            }
        )
    (ROOT / "articles.json").write_text(
        json.dumps(index_data, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print("Done")


if __name__ == "__main__":
    main()
