#!/usr/bin/env bb

(require '[clojure.java.io :as io]
         '[clojure.string :as str])

(defn get-hash []
  (let [hash (System/getenv "COMMIT_HASH")]
    (if (str/blank? hash)
      (subs (str (java.util.UUID/randomUUID)) 0 8)
      hash)))

(defn get-id []
  (str (java.util.UUID/randomUUID)))

(def header
  "<!-- ID: {{ID}} -->\n<!-- HASH: {{HASH}} -->\n\n<div align=\"center\">\n  <img src=\"https://upload.wikimedia.org/wikipedia/commons/b/b0/Transgender_Pride_flag.svg\" alt=\"Trans Pride Flag\" width=\"640\" style=\"border-radius: 4px; margin-bottom: 20px;\" />\n  <h1>✨ TRANSLUX ✨</h1>\n  <p><strong>A framework and style-system implementing the Apple Glass UI spec.<br/>Prioritizes modern glassmorphic aesthetics, translucent layers, and promoting trans/human rights solidarity across the web.</strong></p>\n\n  [![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](LICENSE)\n  [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)\n  [![Human Made](https://img.shields.io/badge/Made%20By-Humans-ff69b4.svg)](SECURITY.md)\n  <br/>\n  [![Support via Patreon](https://img.shields.io/badge/Support-Patreon-ff424d.svg)](https://patreon.com/whoisarepo)\n  [![Support via Ko-fi](https://img.shields.io/badge/Support-Ko--fi-ff5e5b.svg)](https://ko-fi.com/whoisarepo)\n</div>\n\n---\n")

(def footer
  "\n---\n\n## 📜 License\n\nThis project is under the AGPL-3.0 License. See `LICENSE` for more information.\n\n<div align=\"center\">\n  <sub>Made with ❤️ by [AREPO DESIR](https://github.com/whoisarepo)</sub>\n</div>\n")

(def sections
  ["MISSION.md"
   "FEATURES.md"
   "INSTALLATION.md"
   "USAGE.md"
   "ARCHITECTURE.md"
   "SUPPORT.md"
   "CONTRIBUTING.md"
   "BIBLIOGRAPHY.md"])

(defn read-section [filename]
  (let [file (io/file "docs" filename)]
    (if (.exists file)
      (str "\n" (slurp file) "\n")
      (do
        (println "Warning: Could not find" filename "in docs/")
        ""))))

(defn generate-readme []
  (let [id (get-id)
        hash (get-hash)
        processed-header (-> header
                             (str/replace "{{ID}}" id)
                             (str/replace "{{HASH}}" hash))
        content (map read-section sections)
        full-content (str processed-header 
                          (str/join "\n---\n" content) 
                          footer)]
    (spit "README.md" full-content)
    (println (str "Successfully generated README.md with ID: " id " and HASH: " hash))))

(generate-readme)
