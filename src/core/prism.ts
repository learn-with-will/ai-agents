// Prism core + the languages the AI Agents lessons use. `python` and
// `typescript` are the primary languages — the runnable agent examples use the
// official Anthropic and OpenAI SDKs, whose idioms read cleanly in both. `json`
// covers API request/response bodies, tool schemas, and config. `bash` covers
// SDK install and environment setup. Plain `text` fences (console output,
// diagrams, transcripts) are left unhighlighted.
//
// PrismJS core already ships the `javascript` grammar that `typescript` extends,
// so importing the TypeScript component alone is enough.
import Prism from 'prismjs';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/themes/prism-tomorrow.css';

export default Prism;
