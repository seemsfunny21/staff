const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const html=fs.readFileSync("index.html","utf8");const fn=html.match(/function normalizeMemberSearch\(value\)\{[^\n]+\}/)[0];const ctx=vm.createContext({});vm.runInContext(fn,ctx);for(const q of ["κω","ΚΩ","Κώ","κωστας","κωστασ","Κω\u0301στας"])assert.ok(ctx.normalizeMemberSearch("Κώστας").includes(ctx.normalizeMemberSearch(q)));assert.equal(ctx.normalizeMemberSearch("Μαΐα"),"μαια");assert.ok(!ctx.normalizeMemberSearch("Κώστας").includes(ctx.normalizeMemberSearch("Μάνος")));assert.ok(html.includes("normalizeMemberSearch(p.name).includes(normalizeMemberSearch(search))"));console.log("Greek staff search passed");

// Login privacy regression checks: no member list/photo fetch or cache before PIN.
assert.ok(!html.includes("login_profiles"),"no pre-login member fetch");
assert.ok(!html.includes("loginProfiles"),"no member grid");
assert.ok(!html.includes("loginPhotos"),"no cached login photos");
assert.ok(html.includes('localStorage.removeItem("work-directory:login-avatars-v1")'),"old login-photo cache cleared");
assert.ok(html.includes('localStorage.removeItem("work-directory:pin-length-v1")'),"old nickname-keyed PIN cache cleared");
assert.ok(html.includes('<label for="name">'),"typed nickname field");
assert.ok(html.includes('autocomplete="username"'),"nickname autocomplete");
console.log("Login privacy checks passed");
