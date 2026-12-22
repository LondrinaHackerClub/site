<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  exclude-result-prefixes="atom dc"
>
  <xsl:output method="html" version="5.0" encoding="UTF-8" indent="yes" />

  <xsl:template match="/">
    <html lang="pt-BR">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <meta
          http-equiv="Content-Security-Policy"
          content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none';"
        />
        <title><xsl:value-of select="/rss/channel/title" /> — Feed RSS</title>
        <style type="text/css">
          :root {
            color-scheme: light;
            --bg-canvas: #dcebf7;
            --bg-surface: #e6f1fc;
            --bg-card: #f7fbff;
            --bg-code: #ebf3fc;
            --text-primary: #122038;
            --text-muted: #354d70;
            --link: #0b4f9e;
            --link-hover: #07346b;
            --border-hard: #183a6e;
            --border-subtle: #8caad0;
            --shadow-pixel: #102447;
            --bevel-light: #ffffff;
            --bevel-dark: #7c9dc7;
            --accent-rss: #b84500;
            --accent-ipe: #7a4b00;
            --btn-bg: #f5b700;
            --btn-text: #122038;
            --btn-border: #102447;
          }

          @media (prefers-color-scheme: dark) {
            :root {
              color-scheme: dark;
              --bg-canvas: #0b0e1a;
              --bg-surface: #141a2e;
              --bg-card: #1a223b;
              --bg-code: #080d1f;
              --text-primary: #f8f4e6;
              --text-muted: #c2cce3;
              --link: #55ffff;
              --link-hover: #ffff55;
              --border-hard: #8b9bc2;
              --border-subtle: #3a466b;
              --shadow-pixel: #04060d;
              --bevel-light: #4e5e8a;
              --bevel-dark: #060914;
              --accent-rss: #ffaa33;
              --accent-ipe: #ffff55;
              --btn-bg: #f5b700;
              --btn-text: #0b0e1a;
              --btn-border: #04060d;
            }
          }

          *, *::before, *::after { box-sizing: border-box; }

          body {
            margin: 0;
            min-height: 100vh;
            background: var(--bg-canvas);
            color: var(--text-primary);
            font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.55;
          }

          a {
            color: var(--link);
            text-decoration-thickness: 2px;
            text-underline-offset: 3px;
          }

          a:hover { color: var(--link-hover); }

          :focus-visible {
            outline: 3px solid var(--accent-ipe);
            outline-offset: 3px;
          }

          .strip {
            height: 10px;
            width: 100%;
            background: repeating-linear-gradient(
              90deg,
              var(--border-hard) 0 6px,
              transparent 6px 14px
            );
            opacity: 0.16;
          }

          .site-header {
            background: var(--bg-surface);
            border-bottom: 4px solid var(--border-hard);
            box-shadow: inset 0 2px 0 0 var(--bevel-light), inset 0 -2px 0 0 var(--bevel-dark);
          }

          .wrap {
            width: min(100% - 32px, 820px);
            margin-inline: auto;
          }

          .header-inner {
            padding: 18px 0;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px 18px;
          }

          .brand {
            display: flex;
            align-items: center;
            gap: 12px;
            min-width: 0;
          }

          .rss-icon {
            width: 32px;
            height: 32px;
            flex-shrink: 0;
            color: var(--accent-rss);
          }

          h1 {
            margin: 0;
            font-size: clamp(1.2rem, 2.5vw, 1.65rem);
            line-height: 1.2;
          }

          .subtitle {
            margin: 4px 0 0;
            color: var(--text-muted);
            font-size: 0.95rem;
          }

          .btn {
            display: inline-flex;
            align-items: center;
            min-height: 44px;
            padding: 8px 16px;
            background: var(--btn-bg);
            color: var(--btn-text);
            border: 3px solid var(--btn-border);
            box-shadow: 3px 3px 0 0 var(--shadow-pixel);
            font-weight: 700;
            text-decoration: none;
            white-space: nowrap;
          }

          .btn:hover { color: var(--btn-text); filter: brightness(1.06); }

          main { padding: 28px 0 40px; }

          .info-box {
            background: var(--bg-surface);
            border: 3px solid var(--border-hard);
            box-shadow:
              inset 2px 2px 0 0 var(--bevel-light),
              inset -2px -2px 0 0 var(--bevel-dark),
              4px 4px 0 0 var(--shadow-pixel);
            padding: 18px 20px;
            margin-bottom: 24px;
          }

          .info-box h2 {
            margin: 0 0 8px;
            font-size: 1.05rem;
            color: var(--accent-ipe);
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            text-transform: uppercase;
            letter-spacing: 0.04em;
          }

          .info-box p { margin: 0 0 10px; color: var(--text-primary); }
          .info-box p:last-child { margin-bottom: 0; }

          .feed-url {
            display: block;
            width: 100%;
            overflow-x: auto;
            padding: 10px 12px;
            background: var(--bg-code);
            color: var(--text-primary);
            border: 2px solid var(--border-hard);
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 0.9rem;
            user-select: all;
          }

          .section-head {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            justify-content: space-between;
            gap: 8px;
            margin: 28px 0 16px;
            padding-bottom: 8px;
            border-bottom: 3px solid var(--border-subtle);
          }

          .section-head h2 { margin: 0; font-size: 1.15rem; }
          .count { color: var(--text-muted); font-family: ui-monospace, monospace; font-size: 0.9rem; }

          .items {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 18px;
          }

          .card {
            background: var(--bg-card);
            border: 3px solid var(--border-hard);
            box-shadow:
              inset 2px 2px 0 0 var(--bevel-light),
              inset -2px -2px 0 0 var(--bevel-dark),
              4px 4px 0 0 var(--shadow-pixel);
            padding: 18px 20px;
            min-width: 0;
          }

          .meta {
            margin: 0 0 8px;
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 0.85rem;
            color: var(--text-muted);
          }

          .card h3 {
            margin: 0 0 8px;
            font-size: 1.2rem;
            line-height: 1.3;
            overflow-wrap: anywhere;
          }

          .card p {
            margin: 0 0 12px;
            color: var(--text-muted);
            overflow-wrap: break-word;
          }

          .tags {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin: 0;
            padding: 0;
            list-style: none;
          }

          .tag {
            padding: 2px 8px;
            background: var(--bg-surface);
            color: var(--text-muted);
            border: 2px solid var(--border-subtle);
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 0.8rem;
          }

          footer {
            background: var(--bg-surface);
            border-top: 4px solid var(--border-hard);
            padding: 18px 0;
            color: var(--text-muted);
            font-size: 0.9rem;
          }
        </style>
      </head>
      <body>
        <header class="site-header">
          <div class="strip" aria-hidden="true"></div>
          <div class="wrap header-inner">
            <div class="brand">
              <svg class="rss-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" focusable="false">
                <rect x="2" y="11" width="3" height="3" fill="currentColor" />
                <rect x="2" y="7" width="4" height="2" fill="currentColor" />
                <rect x="6" y="8" width="2" height="2" fill="currentColor" />
                <rect x="7" y="10" width="2" height="4" fill="currentColor" />
                <rect x="2" y="2" width="6" height="2" fill="currentColor" />
                <rect x="8" y="3" width="2" height="2" fill="currentColor" />
                <rect x="10" y="5" width="2" height="2" fill="currentColor" />
                <rect x="11" y="7" width="2" height="2" fill="currentColor" />
                <rect x="12" y="9" width="2" height="5" fill="currentColor" />
              </svg>
              <div>
                <h1><xsl:value-of select="/rss/channel/title" /></h1>
                <p class="subtitle"><xsl:value-of select="/rss/channel/description" /></p>
              </div>
            </div>
            <xsl:if test="starts-with(/rss/channel/link, 'https://') or starts-with(/rss/channel/link, '/')">
              <a class="btn">
                <xsl:attribute name="href"><xsl:value-of select="/rss/channel/link" /></xsl:attribute>
                ← Voltar ao site
              </a>
            </xsl:if>
          </div>
        </header>

        <main class="wrap">
          <section class="info-box" aria-labelledby="rss-como-usar">
            <h2 id="rss-como-usar">O que é este arquivo RSS?</h2>
            <p>
              Este é o feed RSS 2.0 oficial do blog do <strong>Londrina Hacker Clube (LHC — Londrina/PR · 043)</strong>.
              Copie o endereço abaixo e cole no seu leitor de feeds favorito (NetNewsWire, Thunderbird, Miniflux, FreshRSS, Feedly, etc.) para acompanhar novos artigos sem algoritmos nem rastreadores.
            </p>
            <xsl:if test="/rss/channel/atom:link/@href">
              <code class="feed-url"><xsl:value-of select="/rss/channel/atom:link/@href" /></code>
            </xsl:if>
          </section>

          <div class="section-head">
            <h2>Artigos publicados</h2>
            <span class="count">
              <xsl:value-of select="count(/rss/channel/item)" /> item(ns)
              <xsl:if test="/rss/channel/lastBuildDate">
                · Atualizado: <xsl:value-of select="/rss/channel/lastBuildDate" />
              </xsl:if>
            </span>
          </div>

          <section class="items" aria-label="Lista de artigos no feed">
            <xsl:for-each select="/rss/channel/item">
              <article class="card">
                <p class="meta">
                  <xsl:value-of select="pubDate" />
                  <xsl:if test="dc:creator">
                    · Por <xsl:value-of select="dc:creator" />
                  </xsl:if>
                </p>
                <h3>
                  <xsl:choose>
                    <xsl:when test="starts-with(link, 'https://') or starts-with(link, '/')">
                      <a>
                        <xsl:attribute name="href"><xsl:value-of select="link" /></xsl:attribute>
                        <xsl:value-of select="title" />
                      </a>
                    </xsl:when>
                    <xsl:otherwise>
                      <xsl:value-of select="title" />
                    </xsl:otherwise>
                  </xsl:choose>
                </h3>
                <p><xsl:value-of select="description" /></p>
                <xsl:if test="category">
                  <ul class="tags">
                    <xsl:for-each select="category">
                      <li class="tag">#<xsl:value-of select="." /></li>
                    </xsl:for-each>
                  </ul>
                </xsl:if>
              </article>
            </xsl:for-each>
          </section>
        </main>

        <footer>
          <div class="wrap">
            Londrina Hacker Clube · Londrina/PR (043) · Sem cookies ou rastreadores · Licença GNU AGPLv3
          </div>
        </footer>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
