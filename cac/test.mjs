import assert from "node:assert/strict";import {test} from "node:test";import {example,parse,validate,policy,compile,Registry} from "./core.mjs";
test("valid example and safe compilation",()=>{assert.deepEqual(validate(example),[]);assert.equal(compile(example).executionEnabled,false);});
test("invalid timeout and unknown fields",()=>{assert.ok(validate({...example,timeout:0,extra:true}).length>=2);});
test("production policy",()=>{assert.throws(()=>compile({...example,environment:"production",approval:false}));assert.ok(policy({...example,environment:"staging",mode:"automated"}).length);});
test("flat YAML",()=>{const yaml=Object.entries(example).map(([k,v])=>k+": "+JSON.stringify(v)).join("\n");assert.deepEqual({...parse(yaml,"yaml")},example);assert.throws(()=>parse("name: a\nname: b","yaml"));assert.throws(()=>parse("nested:\n  key: value","yaml"));});
test("registry immutable versions",()=>{const r=new Registry();r.add(example);assert.throws(()=>r.add(example));r.add({...example,version:"1.1.0"});assert.equal(r.list().length,2);const copy=r.get(example.name,example.version);copy.owner="changed";assert.equal(r.get(example.name,example.version).owner,example.owner);});
