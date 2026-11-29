

const A = "smoothstep(0.25, 0.1, length(vec2(l.x, l.y + 0.55)))", B = "(smoothstep(0.25, 0.1, length(vec2(l.x, l.y + 0.55))) * smoothstep(0.0, 0.22, l.z))";
export function napeFix(av) { const seen = new Set(); let n = 0; av.root.traverse((o) => { for (const m of [].concat(o.material || [])) { if (!m || seen.has(m)) continue; seen.add(m);
      if (typeof m.fragmentShader === "string" && m.fragmentShader.includes(A)) { m.fragmentShader = m.fragmentShader.split(A).join(B); m.needsUpdate = true; n++; continue; }
      

      const own = (k) => Object.prototype.hasOwnProperty.call(m, k);
      if (own("onBeforeCompile") && !m.__nape) { m.__nape = true; const f = m.onBeforeCompile, key = own("customProgramCacheKey") ? m.customProgramCacheKey.bind(m) : () => f.toString();    
        m.onBeforeCompile = function (sh, r) { f.call(this, sh, r); if (sh.fragmentShader.includes(A)) sh.fragmentShader = sh.fragmentShader.split(A).join(B); }; m.customProgramCacheKey = () => key() + "|nape"; m.needsUpdate = true; n++; } } }); return n; }
