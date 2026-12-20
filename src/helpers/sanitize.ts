import DOMPurify from "dompurify";

const ALLOWED_TAGS = [
  "p",
  "br",
  "b",
  "strong",
  "i",
  "em",
  "u",
  "span",
  "ul",
  "ol",
  "li",
  "pre",
  "code",
  "a",
  "blockquote",
  "h1",
  "h2",
  "h3",
  "h4",
  "hr",
  "sub",
  "sup"
];

const ALLOWED_ATTR = ["href", "title"];

export const sanitizeHtml = (html: string | null | undefined): string =>
  DOMPurify.sanitize(html || "", {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false
  });
