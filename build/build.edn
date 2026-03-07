```clojure
#!/usr/bin/env bb

(require '[babashka.fs :as fs]
         '[babashka.process :refer [shell]])

(def tsc-base-args
  ["npx" "-y" "tsc"
   "--target" "ES2020"
   "--module" "ESNext"
   "--moduleResolution" "node"
   "--declaration"
   "--skipLibCheck"
   "--lib" "ES2020,DOM"])

(defn build! []
  (fs/set-current-dir (fs/parent *file*))
  (println "🔮 Building Transluminescence...")
  
  (fs/create-dirs "dist/adapters")

  ;; Compile main modules
  (println "📦 Compiling TypeScript...")
  (apply shell
    (concat tsc-base-args
      ["--declarationMap" "--outDir" "dist"]
      ["src/index.ts"
       "src/effects/glow.ts"
       "src/effects/displacement.ts"]))

  ;; Compile adapters (silently fail if main modules not yet available)
  (println "📦 Compiling adapters...")
  (apply shell
    (concat tsc-base-args
      ["--outDir" "dist/adapters"]
      ["src/adapters/vanilla.ts"
       "src/adapters/fourthwall.ts"]) {:out :null :err :null})

  (println "✅ Build complete!"))

(build!)
```
