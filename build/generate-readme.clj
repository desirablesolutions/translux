#!/usr/bin/env bb

(require '[clojure.string :as str]
         '[clojure.java.io :as io])

;; Path configuration
(def root-dir (System/getProperty "user.dir"))
(def docs-dir (io/file root-dir "docs"))
(def output-file (io/file root-dir "README.md"))

;; Section order
(def sections ["HEADER" "MISSION" "FEATURES" "INSTALLATION" "USAGE" "ARCHITECTURE" "SUPPORT" "CONTRIBUTING" "RESOURCES" "LICENSE"])

(defn read-section [name]
  (let [f (io/file docs-dir (str name ".md"))]
    (if (.exists f)
      (str/trim (slurp f))
      (do (println "Warning: Section file not found:" (.getAbsolutePath f)) ""))))

(defn generate-readme []
  (println "Assembling TRANSLUX README from components...")
  (let [section-contents (map read-section sections)
        ;; Join with the standard separator used in the original
        body (str/join "\n\n---\n\n" section-contents)
        
        ;; Generate metadata
        id (str (java.util.UUID/randomUUID))
        hash-val (Integer/toHexString (hash body))
        
        ;; Build final content
        final-content (str "<!-- ID: " id " -->\n"
                           "<!-- HASH: " hash-val " -->\n\n"
                           body
                           "\n")]
    
    (spit output-file final-content)
    (println "✅ README.md generated successfully.")
    (println "📍 ID:   " id)
    (println "📍 HASH: " hash-val)))

(if (.exists docs-dir)
  (generate-readme)
  (do 
    (println "Error: 'docs' directory not found in" root-dir)
    (System/exit 1)))
