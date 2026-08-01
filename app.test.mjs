import assert from "node:assert/strict";
import { contactsToCsv } from "./app.js";
assert.match(contactsToCsv([{name:'A, B',email:'a@example.com',phone:'',company:'"Quoted"',notes:'line 1\nline 2'}]), /"A, B","a@example.com","","""Quoted""","line 1\nline 2"/);
