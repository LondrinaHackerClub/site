/**
 * Temas Shiki retrô 16-bit customizados para o Londrina Hacker Clube (LHC // 043).
 * - lhcRetroLight: editor EGA/Windows 3.1/95 sobre papel creme (#ECE8DC)
 * - lhcRetroDark:  Borland Turbo Pascal 7.0 / DOS ANSI VGA 16 cores (#080D1F)
 */

/** @type {import('shiki').ThemeRegistrationRaw} */
export const lhcRetroLight = {
  name: 'lhc-retro-light',
  type: 'light',
  colors: {
    'editor.background': '#ECE8DC',
    'editor.foreground': '#14100E',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: '#555555', fontStyle: 'italic' },
    },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.operator.word'],
      settings: { foreground: '#0000AA', fontStyle: 'bold' },
    },
    {
      scope: ['string', 'string.quoted', 'string.template', 'markup.inserted', 'punctuation.definition.string'],
      settings: { foreground: '#006600' },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other', 'variable.other.constant'],
      settings: { foreground: '#880088' },
    },
    {
      scope: ['entity.name.function', 'support.function', 'entity.name.tag', 'entity.name.type', 'entity.name.class', 'support.type', 'support.class'],
      settings: { foreground: '#005F6B', fontStyle: 'bold' },
    },
    {
      scope: ['variable', 'variable.parameter', 'entity.other.attribute-name', 'entity.name.tag.yaml', 'support.type.property-name', 'meta.object-literal.key'],
      settings: { foreground: '#6B3E00' },
    },
    {
      scope: ['invalid', 'markup.deleted', 'markup.error'],
      settings: { foreground: '#AA0000', fontStyle: 'bold' },
    },
    {
      scope: ['punctuation', 'keyword.operator', 'meta.brace', 'meta.delimiter'],
      settings: { foreground: '#3D352E' },
    },
  ],
};

/** @type {import('shiki').ThemeRegistrationRaw} */
export const lhcRetroDark = {
  name: 'lhc-retro-dark',
  type: 'dark',
  colors: {
    'editor.background': '#080D1F',
    'editor.foreground': '#E2E6F0',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: '#55FF55', fontStyle: 'italic' },
    },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.operator.word'],
      settings: { foreground: '#FFFF55', fontStyle: 'bold' },
    },
    {
      scope: ['string', 'string.quoted', 'string.template', 'markup.inserted', 'punctuation.definition.string'],
      settings: { foreground: '#55FFFF' },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other', 'variable.other.constant'],
      settings: { foreground: '#FF77FF' },
    },
    {
      scope: ['entity.name.function', 'support.function', 'entity.name.tag', 'entity.name.type', 'entity.name.class', 'support.type', 'support.class'],
      settings: { foreground: '#FFB84D', fontStyle: 'bold' },
    },
    {
      scope: ['variable', 'variable.parameter', 'entity.other.attribute-name', 'entity.name.tag.yaml', 'support.type.property-name', 'meta.object-literal.key'],
      settings: { foreground: '#80D4FF' },
    },
    {
      scope: ['invalid', 'markup.deleted', 'markup.error'],
      settings: { foreground: '#FF6666', fontStyle: 'bold' },
    },
    {
      scope: ['punctuation', 'keyword.operator', 'meta.brace', 'meta.delimiter'],
      settings: { foreground: '#A8B8D8' },
    },
  ],
};
