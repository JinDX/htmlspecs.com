const siteMetadata = {
    titles: [
        "htmlspecs.com",
        "ko.htmlspecs.com",
        "jp.htmlspecs.com"
    ],
    descriptions: [
        "HTML 及相关 API，CSS 标准系列，HTTP 标准系列 🌐📡",
        "HTML 및 관련 API, CSS 표준 시리즈, HTTP 표준 시리즈 🌐📡",
        "HTML および関連 API、CSS 仕様シリーズ、HTTP 仕様シリーズ 🌐📡"
    ]
};

const stateMap = {
    LS: ['Living Standard', 'https://img.shields.io/badge/LS-3c790a'],
    DRY: ['Registry Draft', 'https://img.shields.io/badge/DRY-ffcc00'],
    Draft: ['Draft', 'https://img.shields.io/badge/Draft-ffcc00'],
    WD: ['Working Draft', 'https://img.shields.io/badge/WD-e66e33'],
    REC: ['Recommendation', 'https://img.shields.io/badge/REC-309c40'],
    SPSD: ['Superseded Recommendation', 'https://img.shields.io/badge/SPSD-6c757d'],
    CRD: ['Candidate Recommendation Draft', 'https://img.shields.io/badge/CRD-e2a669'],
    CR: ['Candidate Recommendation', 'https://img.shields.io/badge/CR-cfd510'],
    'CG-FINAL': ['Community Group Final Report', 'https://img.shields.io/badge/CG--FINAL-ffcc00'],
    DISC: ['Discontinued Draft', 'https://img.shields.io/badge/DISC-ffcc00'],
    NOTE: ['Note', 'https://img.shields.io/badge/NOTE-309c40'],
    DNOTE: ['Note Draft', 'https://img.shields.io/badge/DNOTE-ffcc00'],
    RFC: ['RFC', 'https://img.shields.io/badge/RFC-0057B8'],
    STMT: ['Statement', 'https://img.shields.io/badge/STMT-6c757d'],
    Guide: ['Guide', 'https://img.shields.io/badge/Guide-6c757d']
};

const linkGroups = [
    {
        names: ["平台核心、语言与基础设施", "플랫폼 핵심, 언어 및 기반", "プラットフォーム中核・言語・基盤"], items: [
            {
                text: "HTML",
                href: "https://htmlspecs.com/",
                src: "https://html.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 19:23:21 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "HTML Ruby Markup Extensions",
                href: "https://htmlspecs.com/html-ruby-extensions/",
                src: "https://www.w3.org/TR/2026/CR-html-ruby-extensions-20260604/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "ECMAScript® 2027 Language Specification",
                href: "https://ecma262.com/",
                src: "https://tc39.es/ecma262/",
                "last-modified": "Wed, 30 Dec 2026 01:24:39 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "How to Read the ECMAScript Specification",
                href: "https://htmlspecs.com/es-howto/",
                src: "https://timothygu.me/es-howto/",
                "last-modified": "Sun, 05 Mar 2023 02:34:27 GMT",
                lang: "cjk",
                state: "Guide"
            },
            {
                text: "Source map format specification",
                href: "https://htmlspecs.com/ecma426/",
                src: "https://tc39.es/ecma426/",
                "last-modified": "Tue, 29 Dec 2026 13:08:12 GMT",
                lang: "cjk",
                state: "Draft"
            },
            // {
            //     text: "WebAssembly Core Specification",
            //     href: "https://htmlspecs.com/wasm-core",
            //     src: "https://webassembly.github.io/spec/core/bikeshed/",
            //     "last-modified": "-",
            //     lang: "cjk",
            //     state: "Draft"
            // },
            {
                text: "WebAssembly Core Specification",
                href: "https://htmlspecs.com/wasm-core-2",
                src: "https://www.w3.org/TR/2026/CRD-wasm-core-2-20261211/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "WebAssembly JavaScript Interface",
                href: "https://htmlspecs.com/wasm-js-api-2/",
                src: "https://www.w3.org/TR/2026/CRD-wasm-js-api-2-20261211/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "WebAssembly Web API",
                href: "https://htmlspecs.com/wasm-web-api-2/",
                src: "https://www.w3.org/TR/2026/CRD-wasm-web-api-2-20261211/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "DOM",
                href: "https://htmlspecs.com/dom/",
                src: "https://dom.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:36:47 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "DOM Parsing and Serialization",
                href: "https://htmlspecs.com/dom-parsing/",
                src: "https://www.w3.org/TR/2016/WD-DOM-Parsing-20160517/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "URL",
                href: "https://htmlspecs.com/url/",
                src: "https://url.spec.whatwg.org/",
                "last-modified": "Tue, 08 Dec 2026 12:35:41 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "URL Pattern",
                href: "https://htmlspecs.com/urlpattern/",
                src: "https://urlpattern.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:34:31 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Web IDL",
                href: "https://htmlspecs.com/webidl/",
                src: "https://webidl.spec.whatwg.org/",
                "last-modified": "Tue, 29 Dec 2026 21:31:52 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Encoding",
                href: "https://htmlspecs.com/encoding/",
                src: "https://encoding.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:36:34 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "MIME Sniffing",
                href: "https://htmlspecs.com/mimesniff/",
                src: "https://mimesniff.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:35:40 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Infra",
                href: "https://htmlspecs.com/infra/",
                src: "https://infra.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:45:19 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "User Agents",
                href: "https://htmlspecs.com/user-agents/",
                src: "https://www.w3.org/TR/2026/NOTE-user-agents-20261022/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "Compatibility",
                href: "https://htmlspecs.com/compat/",
                src: "https://compat.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:37:28 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Web Platform Design Principles",
                href: "https://htmlspecs.com/design-principles/",
                src: "https://www.w3.org/TR/2026/NOTE-design-principles-20261221/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "Web Sustainability Guidelines (WSG)",
                href: "https://htmlspecs.com/web-sustainability-guidelines/",
                src: "https://www.w3.org/TR/2026/NOTE-web-sustainability-guidelines-20261214/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "Compression",
                href: "https://htmlspecs.com/compression/",
                src: "https://compression.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:37:19 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Quirks Mode",
                href: "https://htmlspecs.com/quirks/",
                src: "https://quirks.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:48:41 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Minimum common web API",
                href: "https://htmlspecs.com/min-common-api/",
                src: "https://min-common-api.proposal.wintertc.org/",
                "last-modified": "Tue, 28 Apr 2026 19:54:02 GMT",
                lang: "cjk",
                state: "Draft"
            },

        ]
    },


    {
        names: ["统一资源标识符与媒体类型", "통합 자원 식별자 및 미디어 타입", "統一資源識別子・メディアタイプ"], items: [
            {
                text: "Uniform Resource Identifier (URI): Generic Syntax",
                href: "https://htmlspecs.com/uri/",
                src: "https://www.rfc-editor.org/rfc/rfc3986.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Internationalized Resource Identifiers (IRIs)",
                href: "https://htmlspecs.com/iri/",
                src: "https://www.rfc-editor.org/rfc/rfc3987.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Media Type Specifications and Registration Procedures",
                href: "https://htmlspecs.com/media-types/",
                src: "https://www.rfc-editor.org/rfc/rfc6838.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },

        ]
    },


    {
        names: ["国际化与本地化", "국제화 및 지역화", "国際化とローカライゼーション"], items: [
            {
                text: "ECMAScript® 2027 Internationalization API Specification",
                href: "https://htmlspecs.com/ecma402/",
                src: "https://tc39.es/ecma402/",
                "last-modified": "Tue, 29 Dec 2026 17:38:13 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Language Tags and Locale Identifiers for the World Wide Web",
                href: "https://htmlspecs.com/ltli/",
                src: "https://www.w3.org/TR/2026/DNOTE-ltli-20261120/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "Strings on the Web: Language and Direction Metadata",
                href: "https://htmlspecs.com/string-meta/",
                src: "https://www.w3.org/TR/2026/WD-string-meta-20260716/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Internationalization Best Practices for Spec Developers",
                href: "https://htmlspecs.com/international-specs/",
                src: "https://www.w3.org/TR/2026/NOTE-international-specs-20260807/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "Character Model for the World Wide Web: String Matching",
                href: "https://htmlspecs.com/charmod-norm/",
                src: "https://www.w3.org/TR/2026/WD-charmod-norm-20260716/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "String Searching",
                href: "https://htmlspecs.com/string-search/",
                src: "https://www.w3.org/TR/2026/DNOTE-string-search-20261120/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "Language enablement index",
                href: "https://htmlspecs.com/typography/",
                src: "https://www.w3.org/TR/2026/DNOTE-typography-20261125/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "Tags for Identifying Languages (BCP 47)",
                href: "https://htmlspecs.com/bcp47/",
                src: "https://www.rfc-editor.org/rfc/rfc5646.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },

        ]
    },


    {
        names: ["数据格式、语义 Web 与 API 描述", "데이터 형식, 시맨틱 웹 및 API 설명", "データ形式・セマンティック Web・API 記述"], items: [
            {
                text: "The JavaScript Object Notation (JSON) Data Interchange Format",
                href: "https://htmlspecs.com/json/",
                src: "https://www.rfc-editor.org/rfc/rfc8259.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "YAML Ain’t Markup Language (YAML™) revision 1.2.2",
                href: "https://htmlspecs.com/yaml/",
                src: "https://yaml.org/spec/1.2.2/",
                "last-modified": "-",
                lang: "cjk",
                state: ""
            },
            {
                text: "YAML Media Type",
                href: "https://htmlspecs.com/yaml-media-type/",
                src: "https://www.rfc-editor.org/rfc/rfc9512.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JSON-LD 1.1",
                href: "https://htmlspecs.com/json-ld11/",
                src: "https://www.w3.org/TR/2020/REC-json-ld11-20200716/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "JSON-LD 1.1 Processing Algorithms and API",
                href: "https://htmlspecs.com/json-ld11-api/",
                src: "https://www.w3.org/TR/2020/REC-json-ld11-api-20200716/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "JSON-LD 1.1 Framing",
                href: "https://htmlspecs.com/json-ld11-framing/",
                src: "https://www.w3.org/TR/2020/REC-json-ld11-framing-20200716/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "YAML-LD 1.0",
                href: "https://htmlspecs.com/yaml-ld-10/",
                src: "https://www.w3.org/TR/2026/WD-yaml-ld-10-20261226/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CBOR-LD 1.0",
                href: "https://htmlspecs.com/cbor-ld-10/",
                src: "https://www.w3.org/TR/2026/WD-cbor-ld-10-20261216/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "JavaScript Object Notation (JSON) Pointer",
                href: "https://htmlspecs.com/json-pointer/",
                src: "https://www.rfc-editor.org/rfc/rfc6901.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JSONPath: Query Expressions for JSON",
                href: "https://htmlspecs.com/jsonpath/",
                src: "https://www.rfc-editor.org/rfc/rfc9535.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JavaScript Object Notation (JSON) Patch",
                href: "https://htmlspecs.com/json-patch/",
                src: "https://www.rfc-editor.org/rfc/rfc6902.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JSON Merge Patch",
                href: "https://htmlspecs.com/json-merge-patch/",
                src: "https://www.rfc-editor.org/rfc/rfc7396.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JavaScript Object Notation (JSON) Text Sequences",
                href: "https://htmlspecs.com/json-seq/",
                src: "https://www.rfc-editor.org/rfc/rfc7464.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The I-JSON Message Format",
                href: "https://htmlspecs.com/i-json/",
                src: "https://www.rfc-editor.org/rfc/rfc7493.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JSON Canonicalization Scheme (JCS)",
                href: "https://htmlspecs.com/json-canonicalization/",
                src: "https://www.rfc-editor.org/rfc/rfc8785.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JSON Type Definition",
                href: "https://htmlspecs.com/json-type-definition/",
                src: "https://www.rfc-editor.org/rfc/rfc8927.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Concise Binary Object Representation (CBOR)",
                href: "https://htmlspecs.com/cbor/",
                src: "https://www.rfc-editor.org/rfc/rfc8949.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "WebFinger",
                href: "https://htmlspecs.com/webfinger/",
                src: "https://www.rfc-editor.org/rfc/rfc7033.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "ActivityPub",
                href: "https://htmlspecs.com/activitypub/",
                src: "https://www.w3.org/TR/2018/REC-activitypub-20180123/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Activity Streams 2.0",
                href: "https://htmlspecs.com/activitystreams-core/",
                src: "https://www.w3.org/TR/2017/REC-activitystreams-core-20170523/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Linked Data Notifications",
                href: "https://htmlspecs.com/ldn/",
                src: "https://www.w3.org/TR/2017/REC-ldn-20170502/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Webmention",
                href: "https://htmlspecs.com/webmention/",
                src: "https://www.w3.org/TR/2017/REC-webmention-20170112/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Micropub",
                href: "https://htmlspecs.com/micropub/",
                src: "https://www.w3.org/TR/2017/REC-micropub-20170523/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Web Annotation Data Model",
                href: "https://htmlspecs.com/annotation-model/",
                src: "https://www.w3.org/TR/2017/REC-annotation-model-20170223/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Data on the Web Best Practices",
                href: "https://htmlspecs.com/dwbp/",
                src: "https://www.w3.org/TR/2017/REC-dwbp-20170131/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Linked Web Storage Protocol 1.0",
                href: "https://htmlspecs.com/lws10-core/",
                src: "https://www.w3.org/TR/2026/WD-lws10-core-20261218/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "LWS 1.0 Authentication Suite: OpenID Connect",
                href: "https://htmlspecs.com/lws10-authn-openid/",
                src: "https://www.w3.org/TR/2026/WD-lws10-authn-openid-20261203/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "LWS 1.0 Authentication Suite: SAML 2.0",
                href: "https://htmlspecs.com/lws10-authn-saml/",
                src: "https://www.w3.org/TR/2026/WD-lws10-authn-saml-20261116/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "LWS 1.0 Authentication Suite: Self-signed Identity using Controlled Identifiers",
                href: "https://htmlspecs.com/lws10-authn-ssi-cid/",
                src: "https://www.w3.org/TR/2026/WD-lws10-authn-ssi-cid-20261116/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            // {
            //     text: "LWS 1.0 Authentication Suite: Self-signed Identity using did:key",
            //     href: "https://htmlspecs.com/lws10-authn-ssi-did-key/",
            //     src: "https://www.w3.org/TR/2026/WD-lws10-authn-ssi-did-key-20260803/",
            //     "last-modified": "-",
            //     lang: "cjk",
            //     state: "WD"
            // },
            {
                text: "Linked Web Storage Use Cases",
                href: "https://htmlspecs.com/lws-ucs/",
                src: "https://www.w3.org/TR/2026/DNOTE-lws-ucs-20261214/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "RDF 1.2 Concepts and Abstract Data Model",
                href: "https://htmlspecs.com/rdf12-concepts/",
                src: "https://www.w3.org/TR/2026/CRD-rdf12-concepts-20261116/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "RDF 1.2 Primer",
                href: "https://htmlspecs.com/rdf12-primer/",
                src: "https://www.w3.org/TR/2026/DNOTE-rdf12-primer-20261204/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "RDF 1.2 Schema",
                href: "https://htmlspecs.com/rdf12-schema/",
                src: "https://www.w3.org/TR/2026/WD-rdf12-schema-20261123/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "RDF 1.2 Turtle",
                href: "https://htmlspecs.com/rdf12-turtle/",
                src: "https://www.w3.org/TR/2026/WD-rdf12-turtle-20261218/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "RDF 1.2 N-Triples",
                href: "https://htmlspecs.com/rdf12-n-triples/",
                src: "https://www.w3.org/TR/2026/CR-rdf12-n-triples-20261222/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "RDF 1.2 TriG",
                href: "https://htmlspecs.com/rdf12-trig/",
                src: "https://www.w3.org/TR/2026/WD-rdf12-trig-20261126/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "RDF 1.2 N-Quads",
                href: "https://htmlspecs.com/rdf12-n-quads/",
                src: "https://www.w3.org/TR/2026/WD-rdf12-n-quads-20261218/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "RDF 1.2 XML Syntax",
                href: "https://htmlspecs.com/rdf12-xml/",
                src: "https://www.w3.org/TR/2026/WD-rdf12-xml-20261210/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "RDF Dataset Canonicalization",
                href: "https://htmlspecs.com/rdf-canon/",
                src: "https://www.w3.org/TR/2024/REC-rdf-canon-20240521/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "SPARQL 1.2 Query Language",
                href: "https://htmlspecs.com/sparql12-query/",
                src: "https://www.w3.org/TR/2026/WD-sparql12-query-20261222/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "SPARQL 1.2 Protocol",
                href: "https://htmlspecs.com/sparql12-protocol/",
                src: "https://www.w3.org/TR/2026/WD-sparql12-protocol-20261225/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "SHACL 1.2 Core",
                href: "https://htmlspecs.com/shacl12-core/",
                src: "https://www.w3.org/TR/2026/WD-shacl12-core-20261217/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "SHACL 1.2 Profiling",
                href: "https://htmlspecs.com/shacl12-profiling/",
                src: "https://www.w3.org/TR/2026/WD-shacl12-profiling-20261215/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "SHACL 1.2 SPARQL-Related Features",
                href: "https://htmlspecs.com/shacl12-sparql/",
                src: "https://www.w3.org/TR/2026/WD-shacl12-sparql-20261119/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "SPARQL 1.2 RL",
                href: "https://htmlspecs.com/sparql12-rl/",
                src: "https://www.w3.org/TR/2026/WD-sparql12-rl-20261222/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Data Catalog Vocabulary (DCAT) - Version 3",
                href: "https://htmlspecs.com/vocab-dcat-3/",
                src: "https://www.w3.org/TR/2024/REC-vocab-dcat-3-20240822/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Content Negotiation by Profile",
                href: "https://htmlspecs.com/dx-prof-conneg/",
                src: "https://www.w3.org/TR/2026/WD-dx-prof-conneg-20261214/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "ODRL Information Model 2.2",
                href: "https://htmlspecs.com/odrl-model/",
                src: "https://www.w3.org/TR/2018/REC-odrl-model-20180215/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "ODRL Vocabulary & Expression 2.2",
                href: "https://htmlspecs.com/odrl-vocab/",
                src: "https://www.w3.org/TR/2018/REC-odrl-vocab-20180215/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "GraphQL",
                href: "https://htmlspecs.com/graphql/",
                src: "https://spec.graphql.org/draft/",
                "last-modified": "Fri, 13 Nov 2026 15:31:09 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "OpenAPI Specification v3.2.1",
                href: "https://htmlspecs.com/openapi/",
                src: "https://spec.openapis.org/oas/latest.html",
                "last-modified": "Tue, 29 Dec 2026 11:35:33 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "URI Template",
                href: "https://htmlspecs.com/uri-template/",
                src: "https://www.rfc-editor.org/rfc/rfc6570.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JSON Schema Core",
                href: "https://htmlspecs.com/json-schema-core/",
                src: "https://json-schema.org/draft/2020-12/json-schema-core",
                "last-modified": "-",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "JSON Schema Validation",
                href: "https://htmlspecs.com/json-schema-validation/",
                src: "https://json-schema.org/draft/2020-12/json-schema-validation",
                "last-modified": "-",
                lang: "cjk",
                state: "Draft"
            },

        ]
    },


    {
        names: ["语法记法与时间格式", "구문 표기법 및 시간 형식", "構文記法・時刻フォーマット"], items: [
            {
                text: "Augmented BNF for Syntax Specifications: ABNF",
                href: "https://htmlspecs.com/abnf/",
                src: "https://www.rfc-editor.org/rfc/rfc5234.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Case-Sensitive String Support in ABNF",
                href: "https://htmlspecs.com/abnf-case-sensitive/",
                src: "https://www.rfc-editor.org/rfc/rfc7405.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Date and Time on the Internet: Timestamps",
                href: "https://htmlspecs.com/rfc3339/",
                src: "https://www.rfc-editor.org/rfc/rfc3339.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },

        ]
    },


    {
        names: ["数学", "수학", "数学"], items: [
            {
                text: "MathML Core",
                href: "https://htmlspecs.com/mathml-core/",
                src: "https://www.w3.org/TR/2025/CR-mathml-core-20250624/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "MathML4",
                href: "https://htmlspecs.com/mathml4/",
                src: "https://www.w3.org/TR/2026/WD-mathml4-20261226/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["Web 应用、安装与生命周期", "웹 앱, 설치 및 수명주기", "Web アプリ・インストール・ライフサイクル"], items: [
            {
                text: "Web Application Manifest",
                href: "https://htmlspecs.com/appmanifest/",
                src: "https://www.w3.org/TR/2026/WD-appmanifest-20261204/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Web App Launch Handler API",
                href: "https://htmlspecs.com/web-app-launch/",
                src: "https://wicg.github.io/web-app-launch/",
                "last-modified": "Thu, 12 Nov 2026 21:22:55 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Manifest Incubations",
                href: "https://htmlspecs.com/manifest-incubations/",
                src: "https://wicg.github.io/manifest-incubations/",
                "last-modified": "Sun, 25 Oct 2026 22:57:57 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Developing Localizable Manifests",
                href: "https://htmlspecs.com/localizable-manifests/",
                src: "https://www.w3.org/TR/2026/NOTE-localizable-manifests-20261120/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "Web App Manifest - Application Information",
                href: "https://htmlspecs.com/manifest-app-info/",
                src: "https://www.w3.org/TR/2023/NOTE-manifest-app-info-20230821/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "Get Installed Related Apps API",
                href: "https://htmlspecs.com/get-installed-related-apps/",
                src: "https://wicg.github.io/get-installed-related-apps/spec/",
                "last-modified": "Thu, 16 Sep 2021 12:20:48 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Sub Apps API",
                href: "https://htmlspecs.com/sub-apps/",
                src: "https://wicg.github.io/sub-apps/",
                "last-modified": "Thu, 23 Jul 2026 14:26:52 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Service Workers Nightly",
                href: "https://htmlspecs.com/service-workers/",
                src: "https://www.w3.org/TR/2026/CRD-service-workers-20261211/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },

        ]
    },


    // {
    //     names: ["MiniApp、小程序与跨端应用", "MiniApp, 소형 앱 및 크로스 플랫폼 앱", "MiniApp・ミニアプリ・クロスプラットフォームアプリ"], items: [
    //         {
    //             text: "MiniApp Manifest",
    //             href: "https://htmlspecs.com/miniapp-manifest/",
    //             src: "https://www.w3.org/TR/2025/WD-miniapp-manifest-20250128/",
    //             "last-modified": "-",
    //             lang: "cjk",
    //             state: "WD"
    //         },
    //         {
    //             text: "MiniApp Packaging",
    //             href: "https://htmlspecs.com/miniapp-packaging/",
    //             src: "https://www.w3.org/TR/2025/WD-miniapp-packaging-20250128/",
    //             "last-modified": "-",
    //             lang: "cjk",
    //             state: "WD"
    //         },
    //         {
    //             text: "MiniApp Lifecycle",
    //             href: "https://htmlspecs.com/miniapp-lifecycle/",
    //             src: "https://www.w3.org/TR/2023/WD-miniapp-lifecycle-20230529/",
    //             "last-modified": "-",
    //             lang: "cjk",
    //             state: "WD"
    //         },
    //         {
    //             text: "MiniApp Standardization White Paper version 2",
    //             href: "https://htmlspecs.com/mini-app-white-paper/",
    //             src: "https://www.w3.org/TR/2022/DNOTE-mini-app-white-paper-20220701/",
    //             "last-modified": "-",
    //             lang: "cjk",
    //             state: "DNOTE"
    //         },

    //     ]
    // },


    {
        names: ["网络、传输与实时通信", "네트워크, 전송 및 실시간 통신", "ネットワーク・転送・リアルタイム通信"], items: [
            {
                text: "Fetch",
                href: "https://htmlspecs.com/fetch/",
                src: "https://fetch.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:36:29 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Streams",
                href: "https://htmlspecs.com/streams/",
                src: "https://streams.spec.whatwg.org/",
                "last-modified": "Mon, 28 Dec 2026 15:18:53 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "XMLHttpRequest",
                href: "https://htmlspecs.com/xhr/",
                src: "https://xhr.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:33:41 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "WebSockets",
                href: "https://htmlspecs.com/websockets/",
                src: "https://websockets.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:41:45 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "WebSub",
                href: "https://htmlspecs.com/websub/",
                src: "https://www.w3.org/TR/2026/REC-websub-20260602/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Private Network Access",
                href: "https://htmlspecs.com/private-network-access/",
                src: "https://wicg.github.io/private-network-access/",
                "last-modified": "Thu, 26 Sep 2024 08:21:57 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Local Network Access",
                href: "https://htmlspecs.com/local-network-access/",
                src: "https://wicg.github.io/local-network-access/",
                "last-modified": "Wed, 30 Dec 2026 23:30:31 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "WebTransport",
                href: "https://htmlspecs.com/webtransport/",
                src: "https://www.w3.org/TR/2026/CR-webtransport-20260730/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "User-Agent Client Hints",
                href: "https://htmlspecs.com/ua-client-hints/",
                src: "https://wicg.github.io/ua-client-hints/",
                "last-modified": "Wed, 30 Dec 2026 06:10:39 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Trace Context Level 2",
                href: "https://htmlspecs.com/trace-context-2/",
                src: "https://www.w3.org/TR/2024/CRD-trace-context-2-20240328/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Baggage",
                href: "https://htmlspecs.com/baggage/",
                src: "https://www.w3.org/TR/2024/CR-baggage-20240530/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "Beacon",
                href: "https://htmlspecs.com/beacon/",
                src: "https://www.w3.org/TR/2022/CRD-beacon-20220803/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Network Error Logging",
                href: "https://htmlspecs.com/network-error-logging/",
                src: "https://www.w3.org/TR/2025/WD-network-error-logging-20250505/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Network Information API",
                href: "https://htmlspecs.com/netinfo/",
                src: "https://wicg.github.io/netinfo/",
                "last-modified": "Mon, 11 May 2020 04:50:34 GMT",
                lang: "cjk",
                state: "Draft"
            },

        ]
    },


    {
        names: ["离线、后台与通知", "오프라인, 백그라운드 및 알림", "オフライン・バックグラウンド・通知"], items: [
            {
                text: "Web Background Synchronization",
                href: "https://htmlspecs.com/background-sync/",
                src: "https://wicg.github.io/background-sync/spec/",
                "last-modified": "Fri, 12 Nov 2021 21:06:58 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Push API",
                href: "https://htmlspecs.com/push-api/",
                src: "https://www.w3.org/TR/2026/WD-push-api-20261121/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Generic Event Delivery Using HTTP Push",
                href: "https://htmlspecs.com/rfc8030/",
                src: "https://www.rfc-editor.org/rfc/rfc8030.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Message Encryption for Web Push",
                href: "https://htmlspecs.com/rfc8291/",
                src: "https://www.rfc-editor.org/rfc/rfc8291.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Voluntary Application Server Identification (VAPID) for Web Push",
                href: "https://htmlspecs.com/rfc8292/",
                src: "https://www.rfc-editor.org/rfc/rfc8292.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Background Fetch",
                href: "https://htmlspecs.com/background-fetch/",
                src: "https://wicg.github.io/background-fetch/",
                "last-modified": "Wed, 21 Apr 2021 08:58:39 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Periodic Background Sync",
                href: "https://htmlspecs.com/periodic-background-sync/",
                src: "https://wicg.github.io/periodic-background-sync/",
                "last-modified": "Mon, 12 Apr 2021 10:20:07 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Content Index",
                href: "https://htmlspecs.com/content-index/",
                src: "https://wicg.github.io/content-index/spec/",
                "last-modified": "Tue, 13 Apr 2021 08:37:29 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Notifications API",
                href: "https://htmlspecs.com/notifications/",
                src: "https://notifications.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:35:22 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Badging API",
                href: "https://htmlspecs.com/badging/",
                src: "https://www.w3.org/TR/2026/WD-badging-20260427/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["存储、文件与数据访问", "저장소, 파일 및 데이터 접근", "ストレージ・ファイル・データアクセス"], items: [
            {
                text: "Indexed Database API 3.0",
                href: "https://htmlspecs.com/IndexedDB/",
                src: "https://www.w3.org/TR/2026/WD-IndexedDB-3-20261030/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Storage",
                href: "https://htmlspecs.com/storage/",
                src: "https://storage.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:35:11 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Storage Buckets",
                href: "https://htmlspecs.com/storage-buckets/",
                src: "https://wicg.github.io/storage-buckets/",
                "last-modified": "Tue, 19 Dec 2023 00:08:15 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "File API",
                href: "https://htmlspecs.com/FileAPI/",
                src: "https://www.w3.org/TR/2026/WD-FileAPI-20261204/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "File System",
                href: "https://htmlspecs.com/fs/",
                src: "https://fs.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:36:20 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "File System Access API",
                href: "https://htmlspecs.com/file-system-access/",
                src: "https://wicg.github.io/file-system-access/",
                "last-modified": "Fri, 18 Dec 2026 20:47:56 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Cookie Store API",
                href: "https://htmlspecs.com/cookiestore/",
                src: "https://cookiestore.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:36:58 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "File and Directory Entries API",
                href: "https://htmlspecs.com/entries-api/",
                src: "https://wicg.github.io/entries-api/",
                "last-modified": "Tue, 04 Feb 2025 17:11:37 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Web Locks API",
                href: "https://htmlspecs.com/web-locks/",
                src: "https://www.w3.org/TR/2026/WD-web-locks-20261112/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Storage Access API",
                href: "https://htmlspecs.com/storage-access/",
                src: "https://privacycg.github.io/storage-access/",
                "last-modified": "Mon, 26 Oct 2026 11:39:12 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "requestStorageAccessFor API",
                href: "https://htmlspecs.com/request-storage-access-for/",
                src: "https://privacycg.github.io/requestStorageAccessFor/",
                "last-modified": "Fri, 17 Oct 2025 14:41:20 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Shared Storage API",
                href: "https://htmlspecs.com/shared-storage/",
                src: "https://wicg.github.io/shared-storage/",
                "last-modified": "Fri, 21 Mar 2025 20:49:40 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Cross-Origin Storage",
                href: "https://htmlspecs.com/cross-origin-storage/",
                src: "https://wicg.github.io/cross-origin-storage/",
                "last-modified": "Mon, 28 Dec 2026 11:20:54 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Subresource Loading with Web Bundles",
                href: "https://htmlspecs.com/webpackage-subresource-loading/",
                src: "https://wicg.github.io/webpackage/subresource-loading.html",
                "last-modified": "Mon, 29 Jul 2024 17:25:28 GMT",
                lang: "cjk",
                state: "Draft"
            },

        ]
    },


    {
        names: ["输入、编辑与剪贴板", "입력, 편집 및 클립보드", "入力・編集・クリップボード"], items: [
            {
                text: "EditContext API",
                href: "https://htmlspecs.com/edit-context/",
                src: "https://www.w3.org/TR/2026/WD-edit-context-20260910/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Scroll To Text Fragment",
                href: "https://htmlspecs.com/scroll-to-text-fragment/",
                src: "https://wicg.github.io/scroll-to-text-fragment/",
                "last-modified": "Mon, 24 Mar 2025 14:42:36 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Pointer Events Level 2",
                href: "https://htmlspecs.com/pointerevents2/",
                src: "https://www.w3.org/TR/2026/SPSD-pointerevents2-20260630/",
                "last-modified": "-",
                lang: "cjk",
                state: "SPSD"
            },
            {
                text: "Pointer Events Level 3",
                href: "https://htmlspecs.com/pointerevents3/",
                src: "https://www.w3.org/TR/2026/REC-pointerevents3-20260630/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Pointer Events Level 4",
                href: "https://htmlspecs.com/pointerevents4/",
                src: "https://www.w3.org/TR/2026/WD-pointerevents4-20261217/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Touch Events - Level 2",
                href: "https://htmlspecs.com/touch-events/",
                src: "https://www.w3.org/community/reports/touchevents/CG-FINAL-touch-events-20240704/",
                "last-modified": "-",
                lang: "cjk",
                state: "CG-FINAL"
            },
            {
                text: "Ink API",
                href: "https://htmlspecs.com/ink-api/",
                src: "https://wicg.github.io/ink-enhancement/",
                "last-modified": "Mon, 16 Sep 2024 07:54:59 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Handwriting Recognition API",
                href: "https://htmlspecs.com/handwriting-recognition/",
                src: "https://wicg.github.io/handwriting-recognition/",
                "last-modified": "Sun, 15 Nov 2026 05:02:42 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "UI Events",
                href: "https://htmlspecs.com/uievents/",
                src: "https://www.w3.org/TR/2026/WD-uievents-20260221/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "UI Events KeyboardEvent key Values",
                href: "https://htmlspecs.com/uievents-key/",
                src: "https://www.w3.org/TR/2025/REC-uievents-key-20250422/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "UI Events KeyboardEvent code Values",
                href: "https://htmlspecs.com/uievents-code/",
                src: "https://www.w3.org/TR/2025/REC-uievents-code-20250422/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Keyboard Map",
                href: "https://htmlspecs.com/keyboard-map/",
                src: "https://wicg.github.io/keyboard-map/",
                "last-modified": "Fri, 17 Jun 2022 14:59:55 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Keyboard Lock",
                href: "https://htmlspecs.com/keyboard-lock/",
                src: "https://wicg.github.io/keyboard-lock/",
                "last-modified": "Wed, 06 Oct 2021 21:04:35 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Virtual Keyboard",
                href: "https://htmlspecs.com/virtual-keyboard/",
                src: "https://www.w3.org/TR/2022/WD-virtual-keyboard-20220505/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Pointer Lock 2.0",
                href: "https://htmlspecs.com/pointerlock/",
                src: "https://www.w3.org/TR/2026/WD-pointerlock-2-20260225/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Clipboard API and events",
                href: "https://htmlspecs.com/clipboard-apis/",
                src: "https://www.w3.org/TR/2026/WD-clipboard-apis-20260624/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Selection API",
                href: "https://htmlspecs.com/selection-api/",
                src: "https://www.w3.org/TR/2026/WD-selection-api-20260611/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Input Events Level 1",
                href: "https://htmlspecs.com/input-events-1/",
                src: "https://www.w3.org/TR/2023/DISC-input-events-1-20230928/",
                "last-modified": "-",
                lang: "cjk",
                state: "DISC"
            },
            {
                text: "Input Events Level 2",
                href: "https://htmlspecs.com/input-events-2/",
                src: "https://www.w3.org/TR/2026/WD-input-events-2-20261120/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Autofill Event",
                href: "https://htmlspecs.com/autofill-event/",
                src: "https://wicg.github.io/autofill-event/",
                "last-modified": "Fri, 06 Nov 2026 19:57:36 GMT",
                lang: "cjk",
                state: "Draft"
            },
        ]
    },


    {
        names: ["设备、传感器与硬件接口", "기기, 센서 및 하드웨어 인터페이스", "デバイス・センサー・ハードウェアインターフェイス"], items: [
            {
                text: "WebSerial",
                href: "https://htmlspecs.com/serial/",
                src: "https://serial.spec.whatwg.org/",
                "last-modified": "Thu, 31 Dec 2026 01:04:45 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "WebHID Standard",
                href: "https://htmlspecs.com/hid/",
                src: "https://hid.spec.whatwg.org/",
                "last-modified": "Sat, 14 Nov 2026 01:01:01 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "WebUSB Standard",
                href: "https://htmlspecs.com/usb/",
                src: "https://usb.spec.whatwg.org/",
                "last-modified": "Thu, 31 Dec 2026 01:06:01 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Web Smart Card API",
                href: "https://htmlspecs.com/web-smart-card/",
                src: "https://wicg.github.io/web-smart-card/",
                "last-modified": "Tue, 22 Dec 2026 01:36:35 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Web MIDI API",
                href: "https://htmlspecs.com/webmidi/",
                src: "https://www.w3.org/TR/2026/WD-webmidi-20261222/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Web Bluetooth API",
                href: "https://htmlspecs.com/bluetooth/",
                src: "https://bluetooth.spec.whatwg.org/",
                "last-modified": "Tue, 15 Sep 2026 19:04:41 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Web NFC API",
                href: "https://htmlspecs.com/web-nfc/",
                src: "https://w3c-cg.github.io/web-nfc/",
                "last-modified": "Wed, 16 Dec 2026 11:05:28 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Geolocation API",
                href: "https://htmlspecs.com/geolocation/",
                src: "https://www.w3.org/TR/2026/CRD-geolocation-20261223/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Device Orientation and Motion",
                href: "https://htmlspecs.com/orientation-event/",
                src: "https://www.w3.org/TR/2026/CRD-orientation-event-20261221/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Motion Sensors Explainer",
                href: "https://htmlspecs.com/motion-sensors/",
                src: "https://www.w3.org/TR/2017/NOTE-motion-sensors-20170830/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "Orientation Sensor",
                href: "https://htmlspecs.com/orientation-sensor/",
                src: "https://www.w3.org/TR/2026/WD-orientation-sensor-20260514/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Device Posture API",
                href: "https://htmlspecs.com/device-posture/",
                src: "https://www.w3.org/TR/2026/CRD-device-posture-20261117/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Ambient Light Sensor",
                href: "https://htmlspecs.com/ambient-light/",
                src: "https://www.w3.org/TR/2026/WD-ambient-light-20261026/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Proximity Sensor",
                href: "https://htmlspecs.com/proximity/",
                src: "https://www.w3.org/TR/2026/WD-proximity-20260514/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Generic Sensor API",
                href: "https://htmlspecs.com/generic-sensor/",
                src: "https://www.w3.org/TR/2026/CRD-generic-sensor-20260514/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Battery Status API",
                href: "https://htmlspecs.com/battery-status/",
                src: "https://www.w3.org/TR/2024/WD-battery-status-20241024/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Vibration API",
                href: "https://htmlspecs.com/vibration/",
                src: "https://www.w3.org/TR/2026/CRD-vibration-20260521/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Accelerometer",
                href: "https://htmlspecs.com/accelerometer/",
                src: "https://www.w3.org/TR/2026/CRD-accelerometer-20260514/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Magnetometer",
                href: "https://htmlspecs.com/magnetometer/",
                src: "https://www.w3.org/TR/2026/WD-magnetometer-20260514/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Gyroscope",
                href: "https://htmlspecs.com/gyroscope/",
                src: "https://www.w3.org/TR/2026/CRD-gyroscope-20260514/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Gamepad",
                href: "https://htmlspecs.com/gamepad/",
                src: "https://www.w3.org/TR/2026/WD-gamepad-20261119/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["Web of Things 与物联网", "Web of Things 및 사물인터넷", "Web of Things・IoT"], items: [
            {
                text: "Web of Things (WoT) Thing Description 2.0",
                href: "https://htmlspecs.com/wot-thing-description-2.0/",
                src: "https://www.w3.org/TR/2025/WD-wot-thing-description-2.0-20251104/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Web of Things (WoT) Use Cases and Requirements",
                href: "https://htmlspecs.com/wot-usecases/",
                src: "https://www.w3.org/TR/2026/NOTE-wot-usecases-20260205/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "Web of Things (WoT) Scripting API",
                href: "https://htmlspecs.com/wot-scripting-api/",
                src: "https://www.w3.org/TR/2023/NOTE-wot-scripting-api-20231003/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "Web of Things (WoT) Architecture 1.1",
                href: "https://htmlspecs.com/wot-architecture11/",
                src: "https://www.w3.org/TR/2023/REC-wot-architecture11-20231205/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Web of Things (WoT) Discovery",
                href: "https://htmlspecs.com/wot-discovery/",
                src: "https://www.w3.org/TR/2023/REC-wot-discovery-20231205/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Web of Things (WoT) Profile",
                href: "https://htmlspecs.com/wot-profile/",
                src: "https://www.w3.org/TR/2025/WD-wot-profile-20251104/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["窗口、屏幕与系统集成", "창, 화면 및 시스템 통합", "ウィンドウ・画面・システム統合"], items: [
            {
                text: "Screen Orientation",
                href: "https://htmlspecs.com/screen-orientation/",
                src: "https://www.w3.org/TR/2026/WD-screen-orientation-20261130/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Screen Wake Lock",
                href: "https://htmlspecs.com/screen-wake-lock/",
                src: "https://www.w3.org/TR/2026/WD-screen-wake-lock-20261224/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Local Font Access",
                href: "https://htmlspecs.com/local-font-access/",
                src: "https://wicg.github.io/local-font-access/",
                "last-modified": "Fri, 07 Jun 2024 22:11:00 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Idle Detection API",
                href: "https://htmlspecs.com/idle-detection/",
                src: "https://wicg.github.io/idle-detection/",
                "last-modified": "Wed, 08 Jan 2025 02:06:24 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "EyeDropper API",
                href: "https://htmlspecs.com/eyedropper-api/",
                src: "https://wicg.github.io/eyedropper-api/",
                "last-modified": "Wed, 30 Mar 2022 19:00:41 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Fullscreen",
                href: "https://htmlspecs.com/fullscreen/",
                src: "https://fullscreen.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:45:37 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Contact Picker API",
                href: "https://htmlspecs.com/contact-picker/",
                src: "https://www.w3.org/TR/2026/WD-contact-picker-20261026/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Window Controls Overlay",
                href: "https://htmlspecs.com/window-controls-overlay/",
                src: "https://wicg.github.io/window-controls-overlay/",
                "last-modified": "Wed, 31 May 2023 16:44:53 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Window Management",
                href: "https://htmlspecs.com/window-management/",
                src: "https://www.w3.org/TR/2026/WD-window-management-20261211/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Web Printing API",
                href: "https://htmlspecs.com/web-printing/",
                src: "https://wicg.github.io/web-printing/",
                "last-modified": "Wed, 30 Dec 2026 18:01:25 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Web Share API",
                href: "https://htmlspecs.com/web-share/",
                src: "https://www.w3.org/TR/2023/REC-web-share-20230530/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Web Share Target API",
                href: "https://htmlspecs.com/web-share-target/",
                src: "https://wicg.github.io/web-share-target/",
                "last-modified": "Thu, 19 Nov 2026 02:55:19 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Device Attributes API",
                href: "https://htmlspecs.com/device_attributes/",
                src: "https://wicg.github.io/WebApiDevice/device_attributes/",
                "last-modified": "Wed, 13 Aug 2025 20:05:16 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Save Data API",
                href: "https://htmlspecs.com/savedata/",
                src: "https://wicg.github.io/savedata/",
                "last-modified": "Thu, 02 Feb 2023 10:34:46 GMT",
                lang: "cjk",
                state: "Draft"
            },


        ]
    },



    {
        names: ["音频、语音与媒体控制", "오디오, 음성 및 미디어 제어", "音声・スピーチ・メディア制御"], items: [
            {
                text: "Web Speech API",
                href: "https://htmlspecs.com/web-speech-api/",
                src: "https://webaudio.github.io/web-speech-api/",
                "last-modified": "Tue, 27 Oct 2026 13:36:24 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Web Audio API",
                href: "https://htmlspecs.com/webaudio/",
                src: "https://www.w3.org/TR/2026/WD-webaudio-1.1-20260922/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Audio Output Devices API",
                href: "https://htmlspecs.com/audio-output/",
                src: "https://www.w3.org/TR/2025/CRD-audio-output-20251009/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Audio Session",
                href: "https://htmlspecs.com/audio-session/",
                src: "https://www.w3.org/TR/2024/WD-audio-session-20241113/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Media Session",
                href: "https://htmlspecs.com/mediasession/",
                src: "https://www.w3.org/TR/2026/WD-mediasession-20261208/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["音视频采集、WebRTC 与播放", "오디오/비디오 캡처, WebRTC 및 재생", "音声映像キャプチャ・WebRTC・再生"], items: [
            {
                text: "WebRTC",
                href: "https://htmlspecs.com/webrtc/",
                src: "https://www.w3.org/TR/2025/REC-webrtc-20250313/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "WebRTC Diagnostic Logging API",
                href: "https://htmlspecs.com/webrtc-diagnostic-logging/",
                src: "https://wicg.github.io/webrtc-diagnostic-logging/",
                "last-modified": "Mon, 28 Sep 2026 13:37:38 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "WebRTC Priority Control API",
                href: "https://htmlspecs.com/webrtc-priority/",
                src: "https://www.w3.org/TR/2021/CR-webrtc-priority-20210318/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "Identifiers for WebRTC&#39;s Statistics API",
                href: "https://htmlspecs.com/webrtc-stats/",
                src: "https://www.w3.org/TR/2026/CRD-webrtc-stats-20261210/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "WebRTC Encoded Transform",
                href: "https://htmlspecs.com/webrtc-encoded-transform/",
                src: "https://www.w3.org/TR/2026/WD-webrtc-encoded-transform-20260625/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Scalable Video Coding (SVC) Extension for WebRTC",
                href: "https://htmlspecs.com/webrtc-svc/",
                src: "https://www.w3.org/TR/2026/WD-webrtc-svc-20260914/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Screen Capture",
                href: "https://htmlspecs.com/screen-capture/",
                src: "https://www.w3.org/TR/2026/WD-screen-capture-20260827/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Viewport Capture",
                href: "https://htmlspecs.com/mediacapture-viewport/",
                src: "https://www.w3.org/TR/2024/WD-mediacapture-viewport-20241009/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Region Capture",
                href: "https://htmlspecs.com/mediacapture-region/",
                src: "https://www.w3.org/TR/2023/WD-mediacapture-region-20230712/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Capture Handle - Bootstrapping Collaboration when Screensharing",
                href: "https://htmlspecs.com/capture-handle-identity/",
                src: "https://www.w3.org/TR/2025/WD-capture-handle-identity-20250306/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Element Capture",
                href: "https://htmlspecs.com/element-capture/",
                src: "https://screen-share.github.io/element-capture/",
                "last-modified": "Tue, 12 Nov 2024 10:04:42 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Picture-in-Picture",
                href: "https://htmlspecs.com/picture-in-picture/",
                src: "https://www.w3.org/TR/2026/WD-picture-in-picture-20261109/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Document Picture-in-Picture",
                href: "https://htmlspecs.com/document-picture-in-picture/",
                src: "https://wicg.github.io/document-picture-in-picture/",
                "last-modified": "Wed, 04 Feb 2026 18:29:06 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Presentation API",
                href: "https://htmlspecs.com/presentation-api/",
                src: "https://www.w3.org/TR/2025/CRD-presentation-api-20250212/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "HTML Media Capture",
                href: "https://htmlspecs.com/html-media-capture/",
                src: "https://www.w3.org/TR/2018/REC-html-media-capture-20180201/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Media Capture and Streams",
                href: "https://htmlspecs.com/mediacapture-streams/",
                src: "https://www.w3.org/TR/2026/CRD-mediacapture-streams-20261210/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Media Capture from DOM Elements",
                href: "https://htmlspecs.com/mediacapture-fromelement/",
                src: "https://www.w3.org/TR/2025/WD-mediacapture-fromelement-20250212/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "MediaStreamTrack Content Hints",
                href: "https://htmlspecs.com/mst-content-hint/",
                src: "https://www.w3.org/TR/2025/WD-mst-content-hint-20250919/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "MediaStreamTrack Insertable Media Processing using Streams",
                href: "https://htmlspecs.com/mediacapture-transform/",
                src: "https://www.w3.org/TR/2026/WD-mediacapture-transform-20260416/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Autoplay Detection",
                href: "https://htmlspecs.com/autoplay-detection/",
                src: "https://www.w3.org/TR/2026/WD-autoplay-detection-20261116/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "MediaStream Recording",
                href: "https://htmlspecs.com/mediastream-recording/",
                src: "https://www.w3.org/TR/2026/WD-mediastream-recording-20260316/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Media Capabilities",
                href: "https://htmlspecs.com/media-capabilities/",
                src: "https://www.w3.org/TR/2026/WD-media-capabilities-20261109/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "MediaStream Image Capture",
                href: "https://htmlspecs.com/image-capture/",
                src: "https://www.w3.org/TR/2025/WD-image-capture-20250423/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Encrypted Media Extensions",
                href: "https://htmlspecs.com/encrypted-media-2/",
                src: "https://www.w3.org/TR/2026/WD-encrypted-media-2-20261126/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "HTMLVideoElement.requestVideoFrameCallback()",
                href: "https://htmlspecs.com/video-rvfc/",
                src: "https://wicg.github.io/video-rvfc/",
                "last-modified": "Tue, 29 Dec 2026 01:37:44 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Remote Playback",
                href: "https://htmlspecs.com/remote-playback/",
                src: "https://www.w3.org/TR/2024/CRD-remote-playback-20240430/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Open Screen Application Protocol",
                href: "https://htmlspecs.com/openscreen-application/",
                src: "https://www.w3.org/TR/2026/WD-openscreen-application-20261209/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Open Screen Network Protocol",
                href: "https://htmlspecs.com/openscreen-network/",
                src: "https://www.w3.org/TR/2026/DISC-openscreen-network-20261217/",
                "last-modified": "-",
                lang: "cjk",
                state: "DISC"
            },

        ]
    },


    {
        names: ["媒体格式、字幕与编解码", "미디어 형식, 자막 및 코덱", "メディア形式・字幕・コーデック"], items: [
            {
                text: "WebVTT: The Web Video Text Tracks Format",
                href: "https://htmlspecs.com/webvtt1/",
                src: "https://www.w3.org/TR/2026/CRD-webvtt1-20260520/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Timed Text Markup Language 2 (TTML2)",
                href: "https://htmlspecs.com/ttml2/",
                src: "https://www.w3.org/TR/2021/CR-ttml2-20210309/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "IMSC Text Profile 1.3",
                href: "https://htmlspecs.com/ttml-imsc1.3/",
                src: "https://www.w3.org/TR/2026/REC-ttml-imsc1.3-20260521/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Dubbing and Audio description Profiles of TTML2",
                href: "https://htmlspecs.com/dapt/",
                src: "https://www.w3.org/TR/2026/CRD-dapt-20261217/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Media Source Extensions",
                href: "https://htmlspecs.com/media-source-2/",
                src: "https://www.w3.org/TR/2026/WD-media-source-2-20261109/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Media Source Extensions Byte Stream Format Registry",
                href: "https://htmlspecs.com/mse-byte-stream-format-registry/",
                src: "https://www.w3.org/TR/2026/DRY-mse-byte-stream-format-registry-20261109/",
                "last-modified": "-",
                lang: "cjk",
                state: "DRY"
            },
            {
                text: "WebCodecs",
                href: "https://htmlspecs.com/webcodecs/",
                src: "https://www.w3.org/TR/2026/WD-webcodecs-20261119/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "WebCodecs Codec Registry",
                href: "https://htmlspecs.com/webcodecs-codec-registry/",
                src: "https://www.w3.org/TR/2026/DRY-webcodecs-codec-registry-20260924/",
                "last-modified": "-",
                lang: "cjk",
                state: "DRY"
            },
            {
                text: "AAC WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-aac-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-aac-codec-registration-20260924/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "A-law PCM WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-alaw-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-alaw-codec-registration-20260608/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "AV1 WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-av1-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-av1-codec-registration-20261013/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "AVC (H.264) WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-avc-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-avc-codec-registration-20260608/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "FLAC WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-flac-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-flac-codec-registration-20261016/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "HEVC (H.265) WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-hevc-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-hevc-codec-registration-20260608/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "MP3 WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-mp3-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-mp3-codec-registration-20260924/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "Opus WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-opus-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-opus-codec-registration-20260924/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "Linear PCM WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-pcm-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-pcm-codec-registration-20260608/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "u-law PCM WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-ulaw-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-ulaw-codec-registration-20261016/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "Vorbis WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-vorbis-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-vorbis-codec-registration-20260608/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "VP8 WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-vp8-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-vp8-codec-registration-20261016/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "VP9 WebCodecs Registration",
                href: "https://htmlspecs.com/webcodecs-vp9-codec-registration/",
                src: "https://www.w3.org/TR/2026/DNOTE-webcodecs-vp9-codec-registration-20261016/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },

        ]
    },


    {
        names: ["图形、图像、GPU 与 WebXR", "그래픽, 이미지, GPU 및 WebXR", "グラフィックス・画像・GPU・WebXR"], items: [
            {
                text: "Accelerated Shape Detection in Images",
                href: "https://htmlspecs.com/shape-detection-api/",
                src: "https://wicg.github.io/shape-detection-api/",
                "last-modified": "Thu, 31 Dec 2026 00:30:38 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "WebGPU",
                href: "https://htmlspecs.com/webgpu/",
                src: "https://www.w3.org/TR/2026/CRD-webgpu-20261116/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "WebGPU Shading Language",
                href: "https://htmlspecs.com/WGSL/",
                src: "https://www.w3.org/TR/2026/CRD-WGSL-20261128/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "WebGL Specification",
                href: "https://htmlspecs.com/webgl/",
                src: "https://registry.khronos.org/webgl/specs/latest/1.0/",
                "last-modified": "Fri, 17 Jul 2026 19:05:37 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "WebGL 2.0 Specification",
                href: "https://htmlspecs.com/webgl2/",
                src: "https://registry.khronos.org/webgl/specs/latest/2.0/",
                "last-modified": "Wed, 23 Dec 2026 17:48:22 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Scalable Vector Graphics (SVG) 2",
                href: "https://htmlspecs.com/SVG2/",
                src: "https://www.w3.org/TR/2026/CR-SVG2-20261006/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "Scroll-driven Animations",
                href: "https://htmlspecs.com/scroll-animations-1/",
                src: "https://www.w3.org/TR/2023/WD-scroll-animations-1-20230606/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "WebXR Device API",
                href: "https://htmlspecs.com/webxr/",
                src: "https://www.w3.org/TR/2026/CRD-webxr-20261204/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "WebXR Augmented Reality Module - Level 1",
                href: "https://htmlspecs.com/webxr-ar-module-1/",
                src: "https://www.w3.org/TR/2025/CRD-webxr-ar-module-1-20250425/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "WebXR Hand Input Module - Level 1",
                href: "https://htmlspecs.com/webxr-hand-input-1/",
                src: "https://www.w3.org/TR/2026/WD-webxr-hand-input-1-20261029/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "WebXR Gamepads Module - Level 1",
                href: "https://htmlspecs.com/webxr-gamepads-module-1/",
                src: "https://www.w3.org/TR/2025/WD-webxr-gamepads-module-1-20250707/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "WebXR Hit Test Module",
                href: "https://htmlspecs.com/webxr-hit-test-1/",
                src: "https://www.w3.org/TR/2025/WD-webxr-hit-test-1-20251211/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "WebXR Plane Detection Module",
                href: "https://htmlspecs.com/webxr-plane-detection/",
                src: "https://immersive-web.github.io/plane-detection/",
                "last-modified": "Sat, 26 Dec 2026 19:41:12 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "WebXR Mesh Detection Module",
                href: "https://htmlspecs.com/webxr-mesh-detection/",
                src: "https://immersive-web.github.io/real-world-meshing/",
                "last-modified": "Mon, 02 Feb 2026 16:49:38 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "WebXR DOM Overlays Module",
                href: "https://htmlspecs.com/webxr-dom-overlays-1/",
                src: "https://www.w3.org/TR/2024/WD-webxr-dom-overlays-1-20240924/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "WebXR Layers API Level 1",
                href: "https://htmlspecs.com/webxrlayers-1/",
                src: "https://www.w3.org/TR/2026/WD-webxrlayers-1-20261218/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "WebXR Depth Sensing Module",
                href: "https://htmlspecs.com/webxr-depth-sensing-1/",
                src: "https://www.w3.org/TR/2026/WD-webxr-depth-sensing-1-20260825/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "WebXR Anchors Module",
                href: "https://htmlspecs.com/webxr-anchors/",
                src: "https://immersive-web.github.io/anchors/",
                "last-modified": "Mon, 27 Apr 2026 16:42:54 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "WebXR Lighting Estimation API Level 1",
                href: "https://htmlspecs.com/webxr-lighting-estimation/",
                src: "https://www.w3.org/TR/2025/WD-webxr-lighting-estimation-1-20251211/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "WebXR Raw Camera Access Module",
                href: "https://htmlspecs.com/webxr-raw-camera-access/",
                src: "https://immersive-web.github.io/raw-camera-access/",
                "last-modified": "Thu, 11 Dec 2025 23:07:05 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Portable Network Graphics (PNG) 3",
                href: "https://htmlspecs.com/png-3/",
                src: "https://www.w3.org/TR/2025/REC-png-3-20250624/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Image Resource",
                href: "https://htmlspecs.com/image-resource/",
                src: "https://www.w3.org/TR/2021/WD-image-resource-20210604/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["AI 和机器学习", "AI 및 머신러닝", "AI と機械学習"], items: [
            {
                text: "Web Neural Network API",
                href: "https://htmlspecs.com/webnn/",
                src: "https://www.w3.org/TR/2026/CRD-webnn-20261120/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "WebMCP",
                href: "https://htmlspecs.com/webmcp/",
                src: "https://webmachinelearning.github.io/webmcp/",
                "last-modified": "Tue, 29 Dec 2026 22:56:43 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Model Loader API",
                href: "https://htmlspecs.com/model-loader/",
                src: "https://webmachinelearning.github.io/model-loader/",
                "last-modified": "Mon, 26 Feb 2024 14:26:59 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Translator and Language Detector APIs",
                href: "https://htmlspecs.com/translation-api/",
                src: "https://webmachinelearning.github.io/translation-api/",
                "last-modified": "Mon, 09 Nov 2026 21:02:12 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Prompt API",
                href: "https://htmlspecs.com/prompt-api/",
                src: "https://webmachinelearning.github.io/prompt-api/",
                "last-modified": "Thu, 31 Dec 2026 00:13:22 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Writing Assistance APIs",
                href: "https://htmlspecs.com/writing-assistance-apis/",
                src: "https://webmachinelearning.github.io/writing-assistance-apis/",
                "last-modified": "Mon, 09 Nov 2026 07:23:09 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Proofreader API",
                href: "https://htmlspecs.com/proofreader-api/",
                src: "https://webmachinelearning.github.io/proofreader-api/",
                "last-modified": "Mon, 09 Nov 2026 17:31:10 GMT",
                lang: "cjk",
                state: "Draft"
            },

        ]
    },


    {
        names: ["性能时间线、指标与观测", "성능 타임라인, 지표 및 관측", "パフォーマンスタイムライン・指標・観測"], items: [
            {
                text: "Performance Timeline",
                href: "https://htmlspecs.com/performance-timeline/",
                src: "https://www.w3.org/TR/2025/CRD-performance-timeline-20250521/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CPU Performance API",
                href: "https://htmlspecs.com/cpu-performance/",
                src: "https://wicg.github.io/cpu-performance/",
                "last-modified": "Sat, 15 Aug 2026 18:44:02 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "JS Self-Profiling API",
                href: "https://htmlspecs.com/js-self-profiling/",
                src: "https://wicg.github.io/js-self-profiling/",
                "last-modified": "Tue, 03 Nov 2026 00:25:44 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Timing Entry Names Registry",
                href: "https://htmlspecs.com/timing-entrytypes-registry/",
                src: "https://www.w3.org/TR/2019/WD-timing-entrytypes-registry-20190723/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Compute Pressure API",
                href: "https://htmlspecs.com/compute-pressure/",
                src: "https://www.w3.org/TR/2026/CRD-compute-pressure-20261121/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "High Resolution Time",
                href: "https://htmlspecs.com/hr-time-3/",
                src: "https://www.w3.org/TR/2026/WD-hr-time-3-20261106/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Intersection Observer",
                href: "https://htmlspecs.com/intersection-observer/",
                src: "https://www.w3.org/TR/2023/WD-intersection-observer-20231018/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Resize Observer",
                href: "https://htmlspecs.com/resize-observer/",
                src: "https://www.w3.org/TR/2020/WD-resize-observer-1-20200211/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Navigation Timing Level 2",
                href: "https://htmlspecs.com/navigation-timing-2/",
                src: "https://www.w3.org/TR/2026/WD-navigation-timing-2-20261202/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Soft Navigations and Interaction Contentful Paint",
                href: "https://htmlspecs.com/soft-navigations/",
                src: "https://wicg.github.io/soft-navigations/",
                "last-modified": "Fri, 25 Dec 2026 17:45:25 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Resource Timing",
                href: "https://htmlspecs.com/resource-timing/",
                src: "https://www.w3.org/TR/2026/CRD-resource-timing-20261211/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Element Timing API",
                href: "https://htmlspecs.com/element-timing/",
                src: "https://w3c.github.io/element-timing/",
                "last-modified": "Fri, 18 Dec 2026 03:55:29 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "User Timing Level 2",
                href: "https://htmlspecs.com/user-timing-2/",
                src: "https://www.w3.org/TR/2019/REC-user-timing-2-20190226/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "User Timing",
                href: "https://htmlspecs.com/user-timing/",
                src: "https://www.w3.org/TR/2026/CRD-user-timing-20260311/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Long Animation Frames API",
                href: "https://htmlspecs.com/long-animation-frames/",
                src: "https://www.w3.org/TR/2026/WD-long-animation-frames-20260428/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Server Timing",
                href: "https://htmlspecs.com/server-timing/",
                src: "https://www.w3.org/TR/2026/WD-server-timing-20261102/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Paint Timing",
                href: "https://htmlspecs.com/paint-timing/",
                src: "https://www.w3.org/TR/2026/WD-paint-timing-20261225/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Largest Contentful Paint",
                href: "https://htmlspecs.com/largest-contentful-paint/",
                src: "https://www.w3.org/TR/2026/WD-largest-contentful-paint-20261225/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Event Timing API",
                href: "https://htmlspecs.com/event-timing/",
                src: "https://www.w3.org/TR/2026/WD-event-timing-20261225/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Container Timing API",
                href: "https://htmlspecs.com/container-timing/",
                src: "https://w3c.github.io/container-timing/",
                "last-modified": "Tue, 22 Dec 2026 16:29:46 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Performance measure memory",
                href: "https://htmlspecs.com/performance-measure-memory/",
                src: "https://wicg.github.io/performance-measure-memory/",
                "last-modified": "Fri, 28 May 2021 11:50:10 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Layout Instability API",
                href: "https://htmlspecs.com/layout-instability/",
                src: "https://wicg.github.io/layout-instability/",
                "last-modified": "Sun, 08 Nov 2026 14:47:54 GMT",
                lang: "cjk",
                state: "Draft"
            },

        ]
    },


    {
        names: ["调度、生命周期、预加载与报告", "스케줄링, 수명주기, 사전 로드 및 보고", "スケジューリング・ライフサイクル・プリロード・レポート"], items: [
            {
                text: "Observable",
                href: "https://htmlspecs.com/observable/",
                src: "https://wicg.github.io/observable/",
                "last-modified": "Mon, 14 Dec 2026 21:39:36 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Prioritized Task Scheduling",
                href: "https://htmlspecs.com/scheduling-apis/",
                src: "https://wicg.github.io/scheduling-apis/",
                "last-modified": "Fri, 30 May 2025 20:42:26 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "requestIdleCallback()",
                href: "https://htmlspecs.com/requestidlecallback/",
                src: "https://www.w3.org/TR/2026/WD-requestidlecallback-20261211/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Reporting API",
                href: "https://htmlspecs.com/reporting-1/",
                src: "https://www.w3.org/TR/2025/WD-reporting-1-20250611/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Deprecation Reporting",
                href: "https://htmlspecs.com/deprecation-reporting/",
                src: "https://wicg.github.io/deprecation-reporting/",
                "last-modified": "Mon, 28 Sep 2020 12:06:39 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Crash Reporting",
                href: "https://htmlspecs.com/crash-reporting/",
                src: "https://wicg.github.io/crash-reporting/",
                "last-modified": "Mon, 02 Feb 2026 15:29:35 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Page Lifecycle",
                href: "https://htmlspecs.com/page-lifecycle/",
                src: "https://wicg.github.io/page-lifecycle/",
                "last-modified": "Thu, 09 Jun 2022 17:26:10 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Prefetch",
                href: "https://htmlspecs.com/prefetch/",
                src: "https://wicg.github.io/nav-speculation/prefetch.html",
                "last-modified": "Fri, 06 Nov 2026 09:20:14 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Prerendering Revamped",
                href: "https://htmlspecs.com/prerendering/",
                src: "https://wicg.github.io/nav-speculation/prerendering.html",
                "last-modified": "Fri, 06 Nov 2026 09:20:14 GMT",
                lang: "cjk",
                state: "Draft"
            },

        ]
    },


    {
        names: ["安全、内容防护与策略", "보안, 콘텐츠 보호 및 정책", "セキュリティ・コンテンツ防護・ポリシー"], items: [
            {
                text: "Web Cryptography Level 2",
                href: "https://htmlspecs.com/webcrypto-2/",
                src: "https://www.w3.org/TR/2026/WD-webcrypto-2-20261221/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Modern Algorithms in the Web Cryptography API",
                href: "https://htmlspecs.com/webcrypto-modern-algos/",
                src: "https://wicg.github.io/webcrypto-modern-algos/",
                "last-modified": "Mon, 21 Dec 2026 13:46:26 GMT",
                lang: "cjk",
                state: "Draft"
            },
            // {
            //     text: "HTML Sanitizer API",
            //     href: "https://htmlspecs.com/sanitizer-api/",
            //     src: "https://wicg.github.io/sanitizer-api/",
            //     "last-modified": "Fri, 12 Jun 2026 10:15:57 GMT",
            //     lang: "cjk",
            //     state: "Draft"
            // },
            // {
            //     text: "Subresource Integrity (SRI)",
            //     href: "https://htmlspecs.com/sri/",
            //     src: "https://www.w3.org/TR/2016/REC-SRI-20160623/",
            //     "last-modified": "-",
            //     lang: "cjk",
            //     state: "REC"
            // },
            {
                text: "Subresource Integrity (SRI) 2",
                href: "https://htmlspecs.com/sri-2/",
                src: "https://www.w3.org/TR/2026/WD-sri-2-20260320/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Content Security Policy Level 3",
                href: "https://htmlspecs.com/CSP3/",
                src: "https://www.w3.org/TR/2026/WD-CSP3-20261208/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Content Security Policy: Embedded Enforcement",
                href: "https://htmlspecs.com/csp-embedded-enforcement/",
                src: "https://www.w3.org/TR/2026/WD-csp-embedded-enforcement-20261119/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Connection Allowlists",
                href: "https://htmlspecs.com/connection-allowlists/",
                src: "https://w3c.github.io/connection-allowlists/",
                "last-modified": "Tue, 06 Oct 2026 11:25:11 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Secure Contexts",
                href: "https://htmlspecs.com/secure-contexts/",
                src: "https://www.w3.org/TR/2023/CRD-secure-contexts-20231110/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "The Web Origin Concept",
                href: "https://htmlspecs.com/web-origin/",
                src: "https://www.rfc-editor.org/rfc/rfc6454.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Threat Model for the Web",
                href: "https://htmlspecs.com/threat-model-web/",
                src: "https://www.w3.org/TR/2026/DNOTE-threat-model-web-20260922/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "W3C Standards Vulnerability Disclosure & Handling Process and Policy",
                href: "https://htmlspecs.com/security-disclosure/",
                src: "https://www.w3.org/TR/2026/DNOTE-security-disclosure-20261126/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "Referrer Policy",
                href: "https://htmlspecs.com/referrer-policy/",
                src: "https://www.w3.org/TR/2017/CR-referrer-policy-20170126/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "Fetch Metadata Request Headers",
                href: "https://htmlspecs.com/fetch-metadata/",
                src: "https://www.w3.org/TR/2026/WD-fetch-metadata-20260921/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Mixed Content",
                href: "https://htmlspecs.com/mixed-content/",
                src: "https://www.w3.org/TR/2023/CRD-mixed-content-20230223/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Trusted Types",
                href: "https://htmlspecs.com/trusted-types/",
                src: "https://www.w3.org/TR/2026/WD-trusted-types-20261007/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Clear Site Data",
                href: "https://htmlspecs.com/clear-site-data/",
                src: "https://www.w3.org/TR/2017/WD-clear-site-data-20171130/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "A File Format to Aid in Security Vulnerability Disclosure",
                href: "https://htmlspecs.com/rfc9116/",
                src: "https://www.rfc-editor.org/rfc/rfc9116.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Device Bound Session Credentials",
                href: "https://htmlspecs.com/dbsc/",
                src: "https://www.w3.org/TR/2025/WD-dbsc-1-20250821/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "JSON Web Token (JWT)",
                href: "https://htmlspecs.com/jwt/",
                src: "https://www.rfc-editor.org/rfc/rfc7519.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JSON Web Signature (JWS)",
                href: "https://htmlspecs.com/jws/",
                src: "https://www.rfc-editor.org/rfc/rfc7515.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JSON Web Encryption (JWE)",
                href: "https://htmlspecs.com/jwe/",
                src: "https://www.rfc-editor.org/rfc/rfc7516.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JSON Web Key (JWK)",
                href: "https://htmlspecs.com/jwk/",
                src: "https://www.rfc-editor.org/rfc/rfc7517.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JSON Web Algorithms (JWA)",
                href: "https://htmlspecs.com/jwa/",
                src: "https://www.rfc-editor.org/rfc/rfc7518.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "JWT Best Current Practices",
                href: "https://htmlspecs.com/jwt-bcp/",
                src: "https://www.rfc-editor.org/rfc/rfc8725.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "CBOR Object Signing and Encryption (COSE): Structures and Process",
                href: "https://htmlspecs.com/cose/",
                src: "https://www.rfc-editor.org/rfc/rfc9052.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },

        ]
    },


    {
        names: ["身份、认证与凭证", "신원, 인증 및 자격 증명", "ID・認証・資格情報"], items: [
            {
                text: "WebOTP API",
                href: "https://htmlspecs.com/web-otp/",
                src: "https://wicg.github.io/web-otp/",
                "last-modified": "Tue, 04 Feb 2025 17:18:17 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Web Authentication: An API for accessing Public Key Credentials Level 2",
                href: "https://htmlspecs.com/webauthn-2/",
                src: "https://www.w3.org/TR/2021/REC-webauthn-2-20210408/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Web Authentication: An API for accessing Public Key Credentials Level 3",
                href: "https://htmlspecs.com/webauthn-3/",
                src: "https://www.w3.org/TR/2026/REC-webauthn-3-20260825/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Web Authentication: An API for accessing Public Key Credentials Level 4",
                href: "https://htmlspecs.com/webauthn-4/",
                src: "https://www.w3.org/TR/2026/WD-webauthn-4-20260915/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "A Well-Known URL for Relying Party Passkey Endpoints",
                href: "https://htmlspecs.com/passkey-endpoints/",
                src: "https://www.w3.org/TR/2026/WD-passkey-endpoints-1-20261211/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "A Well-Known URL for Changing Passwords",
                href: "https://htmlspecs.com/change-password-url/",
                src: "https://www.w3.org/TR/2024/WD-change-password-url-20240603/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Credential Management Level 1",
                href: "https://htmlspecs.com/credential-management-1/",
                src: "https://www.w3.org/TR/2026/WD-credential-management-1-20261122/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Federated Credential Management API (FedCM)",
                href: "https://htmlspecs.com/fedcm/",
                src: "https://www.w3.org/TR/2024/WD-fedcm-1-20240820/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Email Verification API",
                href: "https://htmlspecs.com/email-verification/",
                src: "https://wicg.github.io/email-verification/",
                "last-modified": "Thu, 10 Dec 2026 01:36:13 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Digital Credentials",
                href: "https://htmlspecs.com/digital-credentials/",
                src: "https://www.w3.org/TR/2026/WD-digital-credentials-20261204/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Decentralized Identifiers (DIDs) v1.1",
                href: "https://htmlspecs.com/did-1.1/",
                src: "https://www.w3.org/TR/2026/CRD-did-1.1-20261216/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Decentralized Identifier Resolution (DID Resolution) v1",
                href: "https://htmlspecs.com/did-resolution/",
                src: "https://www.w3.org/TR/2026/CRD-did-resolution-1.0-20261130/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Verifiable Credentials Data Model v2.0",
                href: "https://htmlspecs.com/vc-data-model-2.0/",
                src: "https://www.w3.org/TR/2025/REC-vc-data-model-2.0-20250515/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Verifiable Credentials Data Model v2.1",
                href: "https://htmlspecs.com/vc-data-model-2.1/",
                src: "https://www.w3.org/TR/2026/WD-vc-data-model-2.1-20261213/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Securing Verifiable Credentials using JOSE and COSE",
                href: "https://htmlspecs.com/vc-jose-cose/",
                src: "https://www.w3.org/TR/2026/REC-vc-jose-cose-20261013/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Verifiable Credential Data Integrity 1.1",
                href: "https://htmlspecs.com/vc-data-integrity-1.1/",
                src: "https://www.w3.org/TR/2026/WD-vc-data-integrity-1.1-20261216/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Data Integrity BBS Cryptosuites v1.0",
                href: "https://htmlspecs.com/vc-di-bbs/",
                src: "https://www.w3.org/TR/2026/CRD-vc-di-bbs-20261216/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Verifiable Credential Confidence Methods v1.0",
                href: "https://htmlspecs.com/vc-confidence-method/",
                src: "https://www.w3.org/TR/2026/WD-vc-confidence-method-20261204/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Bitstring Status List v1.0",
                href: "https://htmlspecs.com/vc-bitstring-status-list/",
                src: "https://www.w3.org/TR/2025/REC-vc-bitstring-status-list-20250515/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "VCALM v1.0",
                href: "https://htmlspecs.com/vcalm-1.0/",
                src: "https://www.w3.org/TR/2026/WD-vcalm-1.0-20261215/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Verifiable Credential Forgery Defense v1.0",
                href: "https://htmlspecs.com/vc-forgery-defense-1.0/",
                src: "https://www.w3.org/TR/2026/WD-vc-forgery-defense-1.0-20261217/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Verifiable Credential Rendering Methods v1.0",
                href: "https://htmlspecs.com/vc-render-method/",
                src: "https://www.w3.org/TR/2026/WD-vc-render-method-20261215/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Verifiable Credential Barcodes v1.0",
                href: "https://htmlspecs.com/vc-barcodes-1.0/",
                src: "https://www.w3.org/TR/2026/WD-vc-barcodes-1.0-20261130/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Recognized Entities v1.0",
                href: "https://htmlspecs.com/vc-recognized-entities-1.0/",
                src: "https://www.w3.org/TR/2026/CR-vc-recognized-entities-1.0-20261217/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },

        ]
    },


    {
        names: ["OAuth 与授权协议", "OAuth 및 인가 프로토콜", "OAuth・認可プロトコル"], items: [
            {
                text: "The OAuth 2.0 Authorization Framework",
                href: "https://htmlspecs.com/oauth2/",
                src: "https://www.rfc-editor.org/rfc/rfc6749.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The OAuth 2.1 Authorization Framework",
                href: "https://htmlspecs.com/oauth2-1/",
                src: "https://www.ietf.org/archive/id/draft-ietf-oauth-v2-1-18.html",
                "last-modified": "Fri, 11 Dec 2026 21:49:26 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "OAuth 2.0 Pushed Authorization Requests",
                href: "https://htmlspecs.com/rfc9126/",
                src: "https://www.rfc-editor.org/rfc/rfc9126.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "OAuth 2.0 JWT-Secured Authorization Request (JAR)",
                href: "https://htmlspecs.com/rfc9101/",
                src: "https://www.rfc-editor.org/rfc/rfc9101.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "OAuth 2.0 Rich Authorization Requests",
                href: "https://htmlspecs.com/rfc9396/",
                src: "https://www.rfc-editor.org/rfc/rfc9396.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "OAuth 2.0 Token Exchange",
                href: "https://htmlspecs.com/rfc8693/",
                src: "https://www.rfc-editor.org/rfc/rfc8693.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The OAuth 2.0 Authorization Framework: Bearer Token Usage",
                href: "https://htmlspecs.com/oauth2-bearer/",
                src: "https://www.rfc-editor.org/rfc/rfc6750.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Proof Key for Code Exchange by OAuth Public Clients",
                href: "https://htmlspecs.com/pkce/",
                src: "https://www.rfc-editor.org/rfc/rfc7636.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "OAuth 2.0 for Browser-Based Applications",
                href: "https://htmlspecs.com/oauth-browser-based-apps/",
                src: "https://www.rfc-editor.org/rfc/rfc10017.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Best Current Practice for OAuth 2.0 Security",
                href: "https://htmlspecs.com/oauth2-security-bcp/",
                src: "https://www.rfc-editor.org/rfc/rfc9700.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "OAuth 2.0 Demonstrating Proof of Possession (DPoP)",
                href: "https://htmlspecs.com/dpop/",
                src: "https://www.rfc-editor.org/rfc/rfc9449.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "OAuth 2.0 Authorization Server Metadata",
                href: "https://htmlspecs.com/oauth2-as-metadata/",
                src: "https://www.rfc-editor.org/rfc/rfc8414.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "OAuth 2.0 Dynamic Client Registration Protocol",
                href: "https://htmlspecs.com/oauth2-dyn-reg/",
                src: "https://www.rfc-editor.org/rfc/rfc7591.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },

        ]
    },


    {
        names: ["隐私、权限与反跟踪", "프라이버시, 권한 및 추적 방지", "プライバシー・権限・トラッキング対策"], items: [
            {
                text: "Permissions",
                href: "https://htmlspecs.com/permissions/",
                src: "https://www.w3.org/TR/2026/WD-permissions-20261026/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Requesting Permissions",
                href: "https://htmlspecs.com/permissions-request/",
                src: "https://wicg.github.io/permissions-request/",
                "last-modified": "Mon, 09 May 2022 16:47:47 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "The HTML Permission Elements",
                href: "https://htmlspecs.com/permission-elements/",
                src: "https://wicg.github.io/PEPC/permission-elements.html",
                "last-modified": "Wed, 29 Jul 2026 12:12:23 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Self-Review Questionnaire: Security and Privacy",
                href: "https://htmlspecs.com/security-privacy-questionnaire/",
                src: "https://www.w3.org/TR/2025/NOTE-security-privacy-questionnaire-20250418/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "Permissions Policy",
                href: "https://htmlspecs.com/permissions-policy/",
                src: "https://www.w3.org/TR/2026/WD-permissions-policy-1-20261222/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Document Policy",
                href: "https://htmlspecs.com/document-policy/",
                src: "https://wicg.github.io/document-policy/",
                "last-modified": "Tue, 22 Sep 2026 16:43:28 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Capability Delegation",
                href: "https://htmlspecs.com/capability-delegation/",
                src: "https://wicg.github.io/capability-delegation/spec.html",
                "last-modified": "Tue, 27 Oct 2026 16:42:50 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Global Privacy Control (GPC)",
                href: "https://htmlspecs.com/gpc/",
                src: "https://www.w3.org/TR/2026/WD-gpc-20260924/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Privacy Principles",
                href: "https://htmlspecs.com/privacy-principles/",
                src: "https://www.w3.org/TR/2025/STMT-privacy-principles-20250515/",
                "last-modified": "-",
                lang: "cjk",
                state: "STMT"
            },
            {
                text: "Isolated Contexts",
                href: "https://htmlspecs.com/isolated-contexts/",
                src: "https://wicg.github.io/isolated-web-apps/isolated-contexts.html",
                "last-modified": "Wed, 19 Feb 2025 04:20:21 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Controlled Frame API",
                href: "https://htmlspecs.com/controlled-frame/",
                src: "https://wicg.github.io/controlled-frame/",
                "last-modified": "Wed, 30 Dec 2026 23:34:32 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Fenced Frame",
                href: "https://htmlspecs.com/fenced-frame/",
                src: "https://wicg.github.io/fenced-frame/",
                "last-modified": "Mon, 16 Jun 2025 12:09:52 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Iframe credentialless",
                href: "https://htmlspecs.com/anonymous-iframe/",
                src: "https://wicg.github.io/anonymous-iframe/",
                "last-modified": "Sun, 03 Dec 2023 08:42:59 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Private State Token API",
                href: "https://htmlspecs.com/trust-token-api/",
                src: "https://wicg.github.io/trust-token-api/",
                "last-modified": "Thu, 18 Jul 2024 14:19:08 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Attribution Level 1",
                href: "https://htmlspecs.com/attribution/",
                src: "https://www.w3.org/TR/2026/WD-attribution-20261109/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Related Website Sets",
                href: "https://htmlspecs.com/first-party-sets/",
                src: "https://wicg.github.io/first-party-sets/",
                "last-modified": "-",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Private Aggregation API",
                href: "https://htmlspecs.com/private-aggregation-api/",
                src: "https://patcg-individual-drafts.github.io/private-aggregation-api/",
                "last-modified": "Tue, 13 May 2025 15:21:23 GMT",
                lang: "cjk",
                state: "Draft"
            },

        ]
    },


    {
        names: ["支付与数字商品", "결제 및 디지털 상품", "決済・デジタル商品"], items: [
            {
                text: "Payment Request API",
                href: "https://htmlspecs.com/payment-request/",
                src: "https://www.w3.org/TR/2026/CRD-payment-request-20261117/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Web-based Payment Handler API",
                href: "https://htmlspecs.com/web-based-payment-handler/",
                src: "https://www.w3.org/TR/2026/WD-web-based-payment-handler-20261222/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Payment Method Manifest",
                href: "https://htmlspecs.com/payment-method-manifest/",
                src: "https://www.w3.org/TR/2017/WD-payment-method-manifest-20171212/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Payment Method Identifiers",
                href: "https://htmlspecs.com/payment-method-id/",
                src: "https://www.w3.org/TR/2026/REC-payment-method-id-20261118/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Digital Goods API",
                href: "https://htmlspecs.com/digital-goods/",
                src: "https://wicg.github.io/digital-goods/",
                "last-modified": "Fri, 18 Mar 2022 14:07:13 GMT",
                lang: "cjk",
                state: "Draft"
            },
            {
                text: "Secure Payment Confirmation",
                href: "https://htmlspecs.com/secure-payment-confirmation/",
                src: "https://www.w3.org/TR/2026/CRD-secure-payment-confirmation-20261130/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },

        ]
    },


    {
        names: ["可访问性", "접근성", "アクセシビリティ"], items: [
            {
                text: "Web Content Accessibility Guidelines (WCAG) 2.2",
                href: "https://htmlspecs.com/WCAG22/",
                src: "https://www.w3.org/TR/2024/REC-WCAG22-20241212/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "WCAG Evaluation Methodology (WCAG-EM) 2.0",
                href: "https://htmlspecs.com/wcag-em-2/",
                src: "https://www.w3.org/TR/2026/NOTE-wcag-em-2-20260723/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "W3C Accessibility Guidelines (WCAG) 3.0",
                href: "https://htmlspecs.com/wcag-3.0/",
                src: "https://www.w3.org/TR/2026/WD-wcag-3.0-20260910/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Making Content Usable for People with Cognitive and Learning Disabilities",
                href: "https://htmlspecs.com/coga-usable/",
                src: "https://www.w3.org/TR/2021/NOTE-coga-usable-20210429/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "WAI-Adapt Explainer",
                href: "https://htmlspecs.com/adapt/",
                src: "https://www.w3.org/TR/2023/DNOTE-adapt-20230103/",
                "last-modified": "-",
                lang: "cjk",
                state: "DNOTE"
            },
            {
                text: "WAI-Adapt: Symbols Module",
                href: "https://htmlspecs.com/adapt-symbols/",
                src: "https://www.w3.org/TR/2023/CR-adapt-symbols-20230105/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "WAI-Adapt: Tools Module",
                href: "https://htmlspecs.com/adapt-tools/",
                src: "https://www.w3.org/TR/2022/WD-adapt-tools-20220609/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Specification for Spoken Presentation in HTML",
                href: "https://htmlspecs.com/spoken-html/",
                src: "https://www.w3.org/TR/2021/WD-spoken-html-20210923/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Accessible Rich Internet Applications (WAI-ARIA) 1.2",
                href: "https://htmlspecs.com/wai-aria-1.2/",
                src: "https://www.w3.org/TR/2023/REC-wai-aria-1.2-20230606/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Accessible Rich Internet Applications (WAI-ARIA) 1.3",
                href: "https://htmlspecs.com/wai-aria-1.3/",
                src: "https://www.w3.org/TR/2026/WD-wai-aria-1.3-20260604/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Digital Publishing WAI-ARIA Module 1.1",
                href: "https://htmlspecs.com/dpub-aria-1.1/",
                src: "https://www.w3.org/TR/2025/REC-dpub-aria-1.1-20250612/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Core Accessibility API Mappings 1.2",
                href: "https://htmlspecs.com/core-aam-1.2/",
                src: "https://www.w3.org/TR/2026/CRD-core-aam-1.2-20261216/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "HTML Accessibility API Mappings 1.0",
                href: "https://htmlspecs.com/html-aam-1.0/",
                src: "https://www.w3.org/TR/2026/WD-html-aam-1.0-20261216/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "SVG Accessibility API Mappings",
                href: "https://htmlspecs.com/svg-aam-1.0/",
                src: "https://www.w3.org/TR/2026/WD-svg-aam-1.0-20261216/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Digital Publishing Accessibility API Mappings 1.1",
                href: "https://htmlspecs.com/dpub-aam-1.1/",
                src: "https://www.w3.org/TR/2025/REC-dpub-aam-1.1-20250612/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Graphics Accessibility API Mappings",
                href: "https://htmlspecs.com/graphics-aam-1.0/",
                src: "https://www.w3.org/TR/2018/REC-graphics-aam-1.0-20181002/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "WAI-ARIA Graphics Module",
                href: "https://htmlspecs.com/graphics-aria-1.0/",
                src: "https://www.w3.org/TR/2018/REC-graphics-aria-1.0-20181002/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "ARIA in HTML",
                href: "https://htmlspecs.com/html-aria/",
                src: "https://www.w3.org/TR/2026/REC-html-aria-20260811/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Accessible Name and Description Computation 1.1",
                href: "https://htmlspecs.com/accname-1.1/",
                src: "https://www.w3.org/TR/2018/REC-accname-1.1-20181218/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Accessible Name and Description Computation 1.2",
                href: "https://htmlspecs.com/accname-1.2/",
                src: "https://www.w3.org/TR/2026/WD-accname-1.2-20261216/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Accessibility Conformance Testing (ACT) Rules Format 1.1",
                href: "https://htmlspecs.com/act-rules-format/",
                src: "https://www.w3.org/TR/2026/REC-act-rules-format-1.1-20260205/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Using ARIA",
                href: "https://htmlspecs.com/using-aria/",
                src: "https://www.w3.org/TR/2026/DISC-using-aria-20260224/",
                "last-modified": "-",
                lang: "cjk",
                state: "DISC"
            },

        ]
    },


    {
        names: ["数字出版与电子书", "디지털 출판 및 전자책", "デジタル出版・電子書籍"], items: [
            {
                text: "EPUB 3.3",
                href: "https://htmlspecs.com/epub-33/",
                src: "https://www.w3.org/TR/2026/REC-epub-33-20260113/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "EPUB Reading Systems 3.3",
                href: "https://htmlspecs.com/epub-rs-33/",
                src: "https://www.w3.org/TR/2024/REC-epub-rs-33-20241017/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "EPUB 3.4",
                href: "https://htmlspecs.com/epub-34/",
                src: "https://www.w3.org/TR/2026/CRD-epub-34-20261218/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "EPUB Reading Systems 3.4",
                href: "https://htmlspecs.com/epub-rs-34/",
                src: "https://www.w3.org/TR/2026/CRD-epub-rs-34-20260721/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "EPUB Accessibility 1.2",
                href: "https://htmlspecs.com/epub-a11y-12/",
                src: "https://www.w3.org/TR/2026/CRD-epub-a11y-12-20261111/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Publication Manifest",
                href: "https://htmlspecs.com/pub-manifest/",
                src: "https://www.w3.org/TR/2020/REC-pub-manifest-20201110/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Audiobooks",
                href: "https://htmlspecs.com/audiobooks/",
                src: "https://www.w3.org/TR/2020/REC-audiobooks-20201110/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },

        ]
    },


    {
        names: ["开发者工具、测试与自动化", "개발자 도구, 테스트 및 자동화", "開発者ツール・テスト・自動化"], items: [
            {
                text: "Test Utils",
                href: "https://htmlspecs.com/testutils/",
                src: "https://testutils.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:34:47 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "Console",
                href: "https://htmlspecs.com/console/",
                src: "https://console.spec.whatwg.org/",
                "last-modified": "Mon, 21 Dec 2026 07:50:12 GMT",
                lang: "cjk",
                state: "LS"
            },
            {
                text: "WebDriver",
                href: "https://htmlspecs.com/webdriver2/",
                src: "https://www.w3.org/TR/2026/WD-webdriver2-20261223/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "WebDriver BiDi",
                href: "https://htmlspecs.com/webdriver-bidi/",
                src: "https://www.w3.org/TR/2026/WD-webdriver-bidi-20261223/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            }
        ]
    },
];

const links = linkGroups.flatMap(group => group.items);

const cssLinkGroups = [

    {
        names: ["CSS", "CSS", "CSS"], items: [
            {
                text: "CSS current work",
                href: "https://htmlspecs.com/css/",
                src: "https://www.w3.org/Style/CSS/current-work",
                "last-modified": "Mon, 16 Nov 2026 23:38:19 GMT",
                lang: "cjk",
                state: ""
            },
            {
                text: "CSS 2.2 Specification",
                href: "https://htmlspecs.com/css/css22/",
                src: "https://www.w3.org/TR/2016/WD-CSS22-20160412/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Understanding the CSS Specifications",
                href: "https://htmlspecs.com/css/read/",
                src: "https://www.w3.org/Style/CSS/read",
                "last-modified": "Wed, 01 Oct 2025 10:17:52 GMT",
                lang: "cjk",
                state: "Guide"
            },
            {
                text: "CSS Snapshot 2023",
                href: "https://htmlspecs.com/css/css-2023/",
                src: "https://www.w3.org/TR/2023/NOTE-css-2023-20231207/",
                "last-modified": "-",
                lang: "c",
                state: "NOTE"
            },
            {
                text: "CSS Snapshot 2024",
                href: "https://htmlspecs.com/css/css-2024/",
                src: "https://www.w3.org/TR/2025/NOTE-css-2024-20250225/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "CSS Snapshot 2025",
                href: "https://htmlspecs.com/css/css-2025/",
                src: "https://www.w3.org/TR/2025/NOTE-css-2025-20250918/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "CSS Snapshot 2026",
                href: "https://htmlspecs.com/css/css-2026/",
                src: "https://www.w3.org/TR/2026/NOTE-css-2026-20260622/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },

        ]
    },


    {
        names: ["语法、级联、选择器与值", "구문, 캐스케이드, 선택자 및 값", "構文・カスケード・セレクター・値"], items: [
            {
                text: "CSS Namespaces Module Level 3",
                href: "https://htmlspecs.com/css/css-namespaces-3/",
                src: "https://www.w3.org/TR/2014/REC-css-namespaces-3-20140320/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Selectors Level 3",
                href: "https://htmlspecs.com/css/selectors-3/",
                src: "https://www.w3.org/TR/2018/REC-selectors-3-20181106/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Selectors Level 4",
                href: "https://htmlspecs.com/css/selectors-4/",
                src: "https://www.w3.org/TR/2026/WD-selectors-4-20260122/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Selectors Level 5",
                href: "https://htmlspecs.com/css/selectors-5/",
                src: "https://www.w3.org/TR/2026/WD-selectors-5-20260217/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Style Attributes",
                href: "https://htmlspecs.com/css/css-style-attr/",
                src: "https://www.w3.org/TR/2013/REC-css-style-attr-20131107/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "CSS Nesting Module Level 1",
                href: "https://htmlspecs.com/css/css-nesting-1/",
                src: "https://www.w3.org/TR/2026/WD-css-nesting-1-20260122/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Custom Properties for Cascading Variables Module Level 1",
                href: "https://htmlspecs.com/css/css-variables-1/",
                src: "https://www.w3.org/TR/2022/CR-css-variables-1-20220616/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "CSS Cascading and Inheritance Level 3",
                href: "https://htmlspecs.com/css/css-cascade-3/",
                src: "https://www.w3.org/TR/2021/REC-css-cascade-3-20210211/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "CSS Cascading and Inheritance Level 4",
                href: "https://htmlspecs.com/css/css-cascade-4/",
                src: "https://www.w3.org/TR/2022/CR-css-cascade-4-20220113/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "CSS Cascading and Inheritance Level 5",
                href: "https://htmlspecs.com/css/css-cascade-5/",
                src: "https://www.w3.org/TR/2022/CR-css-cascade-5-20220113/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "CSS Cascading and Inheritance Level 6",
                href: "https://htmlspecs.com/css/css-cascade-6/",
                src: "https://www.w3.org/TR/2024/WD-css-cascade-6-20240906/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Syntax Module Level 3",
                href: "https://htmlspecs.com/css/css-syntax-3/",
                src: "https://www.w3.org/TR/2026/CRD-css-syntax-3-20261001/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Values and Units Module Level 3",
                href: "https://htmlspecs.com/css/css-values-3/",
                src: "https://www.w3.org/TR/2024/CRD-css-values-3-20240322/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Values and Units Module Level 4",
                href: "https://htmlspecs.com/css/css-values-4/",
                src: "https://www.w3.org/TR/2024/WD-css-values-4-20240312/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Values and Units Module Level 5",
                href: "https://htmlspecs.com/css/css-values-5/",
                src: "https://www.w3.org/TR/2024/WD-css-values-5-20241111/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Environment Variables Module Level 1",
                href: "https://htmlspecs.com/css/css-env-1/",
                src: "https://www.w3.org/TR/2025/WD-css-env-1-20250923/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Linked Parameters Module Level 1",
                href: "https://htmlspecs.com/css/css-link-params-1/",
                src: "https://www.w3.org/TR/2026/WD-css-link-params-1-20260714/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Logical Properties and Values Level 1",
                href: "https://htmlspecs.com/css/css-logical-1/",
                src: "https://www.w3.org/TR/2025/WD-css-logical-1-20251204/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["颜色、背景、边框与视觉效果", "색상, 배경, 테두리 및 시각 효과", "色・背景・境界・視覚効果"], items: [
            {
                text: "CSS Color Module Level 3",
                href: "https://htmlspecs.com/css/css-color-3/",
                src: "https://www.w3.org/TR/2022/REC-css-color-3-20220118/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "CSS Color Module Level 4",
                href: "https://htmlspecs.com/css/css-color-4/",
                src: "https://www.w3.org/TR/2026/CRD-css-color-4-20261217/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Color Module Level 5",
                href: "https://htmlspecs.com/css/css-color-5/",
                src: "https://www.w3.org/TR/2026/WD-css-color-5-20261218/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Color Adjustment Module Level 1",
                href: "https://htmlspecs.com/css/css-color-adjust-1/",
                src: "https://www.w3.org/TR/2025/CR-css-color-adjust-1-20251216/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "CSS Color HDR Module Level 1",
                href: "https://htmlspecs.com/css/css-color-hdr-1/",
                src: "https://www.w3.org/TR/2026/WD-css-color-hdr-1-20261117/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Filter Effects Module Level 1",
                href: "https://htmlspecs.com/css/filter-effects-1/",
                src: "https://www.w3.org/TR/2018/WD-filter-effects-1-20181218/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Filter Effects Module Level 2",
                href: "https://htmlspecs.com/css/filter-effects-2/",
                src: "https://www.w3.org/TR/2026/WD-filter-effects-2-20261124/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Compositing and Blending Level 1",
                href: "https://htmlspecs.com/css/compositing-1/",
                src: "https://www.w3.org/TR/2024/CRD-compositing-1-20240321/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Fill and Stroke Module Level 3",
                href: "https://htmlspecs.com/css/fill-stroke-3/",
                src: "https://www.w3.org/TR/2017/WD-fill-stroke-3-20170413/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Backgrounds and Borders Level 3",
                href: "https://htmlspecs.com/css/css-backgrounds-3/",
                src: "https://www.w3.org/TR/2024/CRD-css-backgrounds-3-20240311/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Backgrounds Module Level 4",
                href: "https://htmlspecs.com/css/css-backgrounds-4/",
                src: "https://www.w3.org/TR/2025/WD-css-backgrounds-4-20251125/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Borders and Box Decorations Module Level 4",
                href: "https://htmlspecs.com/css/css-borders-4/",
                src: "https://www.w3.org/TR/2025/WD-css-borders-4-20251216/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["字体、文本、列表与书写模式", "글꼴, 텍스트, 목록 및 쓰기 모드", "フォント・テキスト・リスト・書字方向"], items: [
            {
                text: "CSS Fonts Module Level 3",
                href: "https://htmlspecs.com/css/css-fonts-3/",
                src: "https://www.w3.org/TR/2018/REC-css-fonts-3-20180920/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "CSS Fonts Module Level 4",
                href: "https://htmlspecs.com/css/css-fonts-4/",
                src: "https://www.w3.org/TR/2026/WD-css-fonts-4-20261203/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Fonts Module Level 5",
                href: "https://htmlspecs.com/css/css-fonts-5/",
                src: "https://www.w3.org/TR/2026/WD-css-fonts-5-20261217/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "WOFF File Format 2.0",
                href: "https://htmlspecs.com/css/woff2/",
                src: "https://www.w3.org/TR/2024/REC-WOFF2-20240808/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Incremental Font Transfer",
                href: "https://htmlspecs.com/IFT/",
                src: "https://www.w3.org/TR/2026/CRD-IFT-20261013/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Font Loading Module Level 3",
                href: "https://htmlspecs.com/css/css-font-loading/",
                src: "https://www.w3.org/TR/2023/WD-css-font-loading-3-20230406/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Text Module Level 3",
                href: "https://htmlspecs.com/css/css-text-3/",
                src: "https://www.w3.org/TR/2026/CRD-css-text-3-20260814/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Text Module Level 4",
                href: "https://htmlspecs.com/css/css-text-4/",
                src: "https://www.w3.org/TR/2026/WD-css-text-4-20260814/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Counter Styles Level 3",
                href: "https://htmlspecs.com/css/css-counter-styles-3/",
                src: "https://www.w3.org/TR/2021/CR-css-counter-styles-3-20210727/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "Ready-made Counter Styles",
                href: "https://htmlspecs.com/css/predefined-counter-styles/",
                src: "https://www.w3.org/TR/2025/NOTE-predefined-counter-styles-20250307/",
                "last-modified": "-",
                lang: "cjk",
                state: "NOTE"
            },
            {
                text: "CSS Lists and Counters Module Level 3",
                href: "https://htmlspecs.com/css/css-lists-3/",
                src: "https://www.w3.org/TR/2020/WD-css-lists-3-20201117/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Text Decoration Level 3",
                href: "https://htmlspecs.com/css/css-text-decor-3/",
                src: "https://www.w3.org/TR/2022/CRD-css-text-decor-3-20220505/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Text Decoration Level 4",
                href: "https://htmlspecs.com/css/css-text-decor-4/",
                src: "https://www.w3.org/TR/2022/WD-css-text-decor-4-20220504/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Ruby Annotation Layout Module Level 1",
                href: "https://htmlspecs.com/css/css-ruby-1/",
                src: "https://www.w3.org/TR/2022/WD-css-ruby-1-20221231/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Rhythm Module Level 1",
                href: "https://htmlspecs.com/css/css-rhythm-1/",
                src: "https://www.w3.org/TR/2026/WD-css-rhythm-1-20260217/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Writing Modes Level 3",
                href: "https://htmlspecs.com/css/css-writing-modes-3/",
                src: "https://www.w3.org/TR/2019/REC-css-writing-modes-3-20191210/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "CSS Writing Modes Level 4",
                href: "https://htmlspecs.com/css/css-writing-modes-4/",
                src: "https://www.w3.org/TR/2019/CR-css-writing-modes-4-20190730/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "CSS Speech Module Level 1",
                href: "https://htmlspecs.com/css/css-speech-1/",
                src: "https://www.w3.org/TR/2023/CRD-css-speech-1-20230214/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },

        ]
    },


    {
        names: ["布局、盒模型与定位", "레이아웃, 박스 모델 및 위치 지정", "レイアウト・ボックスモデル・配置"], items: [
            {
                text: "CSS Box Model Level 3",
                href: "https://htmlspecs.com/css/css-box-3/",
                src: "https://www.w3.org/TR/2024/REC-css-box-3-20240411/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "CSS Box Model Level 4",
                href: "https://htmlspecs.com/css/css-box-4/",
                src: "https://www.w3.org/TR/2024/WD-css-box-4-20240804/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Geometry Interfaces Module Level 1",
                href: "https://htmlspecs.com/css/geometry-1/",
                src: "https://www.w3.org/TR/2025/CRD-geometry-1-20251204/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Display Module Level 3",
                href: "https://htmlspecs.com/css/css-display-3/",
                src: "https://www.w3.org/TR/2026/CRD-css-display-3-20260605/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Display Module Level 4",
                href: "https://htmlspecs.com/css/css-display-4/",
                src: "https://www.w3.org/TR/2026/WD-css-display-4-20261203/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Flexible Box Layout Module Level 1",
                href: "https://htmlspecs.com/css/css-flexbox-1/",
                src: "https://www.w3.org/TR/2025/CRD-css-flexbox-1-20251014/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Grid Layout Module Level 1",
                href: "https://htmlspecs.com/css/css-grid-1/",
                src: "https://www.w3.org/TR/2025/CRD-css-grid-1-20250326/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Grid Layout Module Level 2",
                href: "https://htmlspecs.com/css/css-grid-2/",
                src: "https://www.w3.org/TR/2025/CRD-css-grid-2-20250326/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Grid Layout Module Level 3",
                href: "https://htmlspecs.com/css/css-grid-3/",
                src: "https://www.w3.org/TR/2026/WD-css-grid-3-20260121/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Table Module Level 3",
                href: "https://htmlspecs.com/css/css-tables-3/",
                src: "https://www.w3.org/TR/2025/WD-css-tables-3-20251216/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Inline Layout Module Level 3",
                href: "https://htmlspecs.com/css/css-inline-3/",
                src: "https://www.w3.org/TR/2024/WD-css-inline-3-20241218/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Shapes Module Level 1",
                href: "https://htmlspecs.com/css/css-shapes-1/",
                src: "https://www.w3.org/TR/2025/CRD-css-shapes-1-20250612/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Positioned Layout Module Level 3",
                href: "https://htmlspecs.com/css/css-position-3/",
                src: "https://www.w3.org/TR/2025/WD-css-position-3-20251007/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Positioned Layout Module Level 4",
                href: "https://htmlspecs.com/css/css-position-4/",
                src: "https://www.w3.org/TR/2025/WD-css-position-4-20251007/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Spatial Layout Module Level 1",
                href: "https://htmlspecs.com/css/css-spatial-1/",
                src: "https://www.w3.org/TR/2026/WD-css-spatial-1-20261218/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Box Sizing Module Level 3",
                href: "https://htmlspecs.com/css/css-sizing-3/",
                src: "https://www.w3.org/TR/2026/WD-css-sizing-3-20260904/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Box Sizing Module Level 4",
                href: "https://htmlspecs.com/css/css-sizing-4/",
                src: "https://www.w3.org/TR/2026/WD-css-sizing-4-20260904/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Box Alignment Module Level 3",
                href: "https://htmlspecs.com/css/css-align-3/",
                src: "https://www.w3.org/TR/2026/WD-css-align-3-20261008/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Gaps Module Level 1",
                href: "https://htmlspecs.com/css/css-gaps-1/",
                src: "https://www.w3.org/TR/2026/WD-css-gaps-1-20260624/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Anchor Positioning Module Level 1",
                href: "https://htmlspecs.com/css/css-anchor-position-1/",
                src: "https://www.w3.org/TR/2026/WD-css-anchor-position-1-20260327/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Anchor Positioning Module Level 2",
                href: "https://htmlspecs.com/css/css-anchor-position-2/",
                src: "https://www.w3.org/TR/2025/WD-css-anchor-position-2-20251021/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["分页、分栏、分片与生成内容", "페이지, 다단, 단편화 및 생성 콘텐츠", "ページ・段組み・断片化・生成コンテンツ"], items: [
            {
                text: "CSS Multi-column Layout Module Level 1",
                href: "https://htmlspecs.com/css/css-multicol-1/",
                src: "https://www.w3.org/TR/2024/CR-css-multicol-1-20240516/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "CSS Multi-column Layout Module Level 2",
                href: "https://htmlspecs.com/css/css-multicol-2/",
                src: "https://www.w3.org/TR/2024/WD-css-multicol-2-20241219/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Paged Media Module Level 3",
                href: "https://htmlspecs.com/css/css-page-3/",
                src: "https://www.w3.org/TR/2023/WD-css-page-3-20230914/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Generated Content for Paged Media Module",
                href: "https://htmlspecs.com/css/css-gcpm-3/",
                src: "https://www.w3.org/TR/2024/WD-css-gcpm-3-20240125/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Generated Content Module Level 3",
                href: "https://htmlspecs.com/css/css-content-3/",
                src: "https://www.w3.org/TR/2025/WD-css-content-3-20251204/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Fragmentation Module Level 3",
                href: "https://htmlspecs.com/css/css-break-3/",
                src: "https://www.w3.org/TR/2018/CR-css-break-3-20181204/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },

        ]
    },


    {
        names: ["滚动、溢出、视口与空间导航", "스크롤, 오버플로, 뷰포트 및 공간 내비게이션", "スクロール・オーバーフロー・ビューポート・空間ナビゲーション"], items: [
            {
                text: "CSS Overflow Module Level 3",
                href: "https://htmlspecs.com/css/css-overflow-3/",
                src: "https://www.w3.org/TR/2025/WD-css-overflow-3-20251007/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Overflow Module Level 4",
                href: "https://htmlspecs.com/css/css-overflow-4/",
                src: "https://www.w3.org/TR/2023/WD-css-overflow-4-20230321/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Overflow Module Level 5",
                href: "https://htmlspecs.com/css/css-overflow-5/",
                src: "https://www.w3.org/TR/2024/WD-css-overflow-5-20241217/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Spatial Navigation Level 1",
                href: "https://htmlspecs.com/css/css-nav-1/",
                src: "https://www.w3.org/TR/2019/WD-css-nav-1-20191126/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Overscroll Behavior Module Level 1",
                href: "https://htmlspecs.com/css/css-overscroll-1/",
                src: "https://www.w3.org/TR/2019/WD-css-overscroll-1-20190606/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Scroll Snap Module Level 1",
                href: "https://htmlspecs.com/css/css-scroll-snap-1/",
                src: "https://www.w3.org/TR/2021/CR-css-scroll-snap-1-20210311/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "CSS Scroll Snap Module Level 2",
                href: "https://htmlspecs.com/css/css-scroll-snap-2/",
                src: "https://www.w3.org/TR/2024/WD-css-scroll-snap-2-20240723/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Scrollbars Styling Module Level 1",
                href: "https://htmlspecs.com/css/css-scrollbars-1/",
                src: "https://www.w3.org/TR/2021/CR-css-scrollbars-1-20211209/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "CSS Scroll Anchoring Module Level 1",
                href: "https://htmlspecs.com/css/css-scroll-anchoring-1/",
                src: "https://www.w3.org/TR/2020/WD-css-scroll-anchoring-1-20201111/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSSOM View Module",
                href: "https://htmlspecs.com/css/cssom-view/",
                src: "https://www.w3.org/TR/2025/WD-cssom-view-1-20250916/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Viewport Module Level 1",
                href: "https://htmlspecs.com/css/css-viewport-1/",
                src: "https://www.w3.org/TR/2024/WD-css-viewport-1-20240125/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["图像、遮罩与图形装饰", "이미지, 마스킹 및 그래픽 장식", "画像・マスク・グラフィック装飾"], items: [
            {
                text: "CSS Images Module Level 3",
                href: "https://htmlspecs.com/css/css-images-3/",
                src: "https://www.w3.org/TR/2023/CRD-css-images-3-20231218/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Images Module Level 4",
                href: "https://htmlspecs.com/css/css-images-4/",
                src: "https://www.w3.org/TR/2025/WD-css-images-4-20250930/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Image Animation Module Level 1",
                href: "https://htmlspecs.com/css/css-image-animation-1/",
                src: "https://www.w3.org/TR/2026/WD-css-image-animation-1-20261225/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Masking Module Level 1",
                href: "https://htmlspecs.com/css/css-masking-1/",
                src: "https://www.w3.org/TR/2021/CRD-css-masking-1-20210805/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },

        ]
    },


    {
        names: ["动画、变换、过渡与视图切换", "애니메이션, 변환, 전환 및 뷰 전환", "アニメーション・変形・遷移・ビュー遷移"], items: [
            {
                text: "CSS Easing Functions Level 1",
                href: "https://htmlspecs.com/css/css-easing-1/",
                src: "https://www.w3.org/TR/2023/CRD-css-easing-1-20230213/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Easing Functions Level 2",
                href: "https://htmlspecs.com/css/css-easing-2/",
                src: "https://www.w3.org/TR/2024/WD-css-easing-2-20240829/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Transforms Module Level 1",
                href: "https://htmlspecs.com/css/css-transforms-1/",
                src: "https://www.w3.org/TR/2019/CR-css-transforms-1-20190214/",
                "last-modified": "-",
                lang: "cjk",
                state: "CR"
            },
            {
                text: "CSS Transforms Module Level 2",
                href: "https://htmlspecs.com/css/css-transforms-2/",
                src: "https://www.w3.org/TR/2021/WD-css-transforms-2-20211109/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Transitions",
                href: "https://htmlspecs.com/css/css-transitions-1/",
                src: "https://www.w3.org/TR/2026/WD-css-transitions-1-20260108/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Transitions Level 2",
                href: "https://htmlspecs.com/css/css-transitions-2/",
                src: "https://www.w3.org/TR/2026/WD-css-transitions-2-20260204/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Animations Level 1",
                href: "https://htmlspecs.com/css/css-animations-1/",
                src: "https://www.w3.org/TR/2023/WD-css-animations-1-20230302/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Animations Level 2",
                href: "https://htmlspecs.com/css/css-animations-2/",
                src: "https://www.w3.org/TR/2023/WD-css-animations-2-20230602/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Animation Triggers",
                href: "https://htmlspecs.com/css/animation-triggers-1/",
                src: "https://www.w3.org/TR/2026/WD-animation-triggers-1-20261020/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Web Animations",
                href: "https://htmlspecs.com/css/web-animations-1/",
                src: "https://www.w3.org/TR/2023/WD-web-animations-1-20230605/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Web Animations Module Level 2",
                href: "https://htmlspecs.com/css/web-animations-2/",
                src: "https://www.w3.org/TR/2025/WD-web-animations-2-20251120/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Motion Path Module Level 1",
                href: "https://htmlspecs.com/css/motion-1/",
                src: "https://www.w3.org/TR/2024/WD-motion-1-20241105/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS View Transitions Module Level 1",
                href: "https://htmlspecs.com/css/css-view-transitions-1/",
                src: "https://www.w3.org/TR/2024/CRD-css-view-transitions-1-20240328/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS View Transitions Module Level 2",
                href: "https://htmlspecs.com/css/css-view-transitions-2/",
                src: "https://www.w3.org/TR/2024/WD-css-view-transitions-2-20241113/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Animation Worklet API",
                href: "https://htmlspecs.com/css/css-animation-worklet-1/",
                src: "https://www.w3.org/TR/2019/WD-css-animation-worklet-1-20190625/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Will Change Module Level 1",
                href: "https://htmlspecs.com/css/css-will-change-1/",
                src: "https://www.w3.org/TR/2022/CRD-css-will-change-1-20220505/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Pointer-driven Animations Module Level 1",
                href: "https://htmlspecs.com/css/pointer-animations-1/",
                src: "https://www.w3.org/TR/2026/WD-pointer-animations-1-20261124/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["条件、容器、作用域与响应式", "조건, 컨테이너, 스코프 및 반응형", "条件・コンテナー・スコープ・レスポンシブ"], items: [
            {
                text: "CSS Conditional Rules Module Level 3",
                href: "https://htmlspecs.com/css/css-conditional-3/",
                src: "https://www.w3.org/TR/2024/CRD-css-conditional-3-20240815/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Conditional Rules Module Level 4",
                href: "https://htmlspecs.com/css/css-conditional-4/",
                src: "https://www.w3.org/TR/2025/CRD-css-conditional-4-20250904/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Conditional Rules Module Level 5",
                href: "https://htmlspecs.com/css/css-conditional-5/",
                src: "https://www.w3.org/TR/2025/WD-css-conditional-5-20251030/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "Media Queries Level 3",
                href: "https://htmlspecs.com/css/mediaqueries-3/",
                src: "https://www.w3.org/TR/2024/REC-mediaqueries-3-20240521/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "Media Queries Level 4",
                href: "https://htmlspecs.com/css/mediaqueries-4/",
                src: "https://www.w3.org/TR/2026/CRD-mediaqueries-4-20260219/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "Media Queries Level 5",
                href: "https://htmlspecs.com/css/mediaqueries-5/",
                src: "https://www.w3.org/TR/2026/WD-mediaqueries-5-20260219/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Containment Module Level 1",
                href: "https://htmlspecs.com/css/css-contain-1/",
                src: "https://www.w3.org/TR/2024/REC-css-contain-1-20240625/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "CSS Containment Module Level 2",
                href: "https://htmlspecs.com/css/css-contain-2/",
                src: "https://www.w3.org/TR/2022/WD-css-contain-2-20220917/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Containment Module Level 3",
                href: "https://htmlspecs.com/css/css-contain-3/",
                src: "https://www.w3.org/TR/2022/WD-css-contain-3-20220818/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Mixins Module Level 1",
                href: "https://htmlspecs.com/css/css-mixins-1/",
                src: "https://www.w3.org/TR/2025/WD-css-mixins-1-20250515/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Scoping Module Level 1",
                href: "https://htmlspecs.com/css/css-scoping-1/",
                src: "https://www.w3.org/TR/2014/WD-css-scoping-1-20140403/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Shadow Parts Module Level 1",
                href: "https://htmlspecs.com/css/css-shadow-parts-1/",
                src: "https://www.w3.org/TR/2025/WD-css-shadow-parts-1-20251216/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["UI、表单、高亮与用户交互", "UI, 폼, 하이라이트 및 사용자 상호작용", "UI・フォーム・ハイライト・ユーザー操作"], items: [
            {
                text: "CSS Custom Highlight API Module Level 1",
                href: "https://htmlspecs.com/css/css-highlight-api-1/",
                src: "https://www.w3.org/TR/2021/WD-css-highlight-api-1-20211215/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Pseudo-Elements Module Level 4",
                href: "https://htmlspecs.com/css/css-pseudo-4/",
                src: "https://www.w3.org/TR/2025/WD-css-pseudo-4-20250627/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Basic User Interface Module Level 3",
                href: "https://htmlspecs.com/css/css-ui-3/",
                src: "https://www.w3.org/TR/2026/REC-css-ui-3-20260407/",
                "last-modified": "-",
                lang: "cjk",
                state: "REC"
            },
            {
                text: "CSS Basic User Interface Module Level 4",
                href: "https://htmlspecs.com/css/css-ui-4/",
                src: "https://www.w3.org/TR/2026/WD-css-ui-4-20260120/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Form Control Styling Level 1",
                href: "https://htmlspecs.com/css/css-forms-1/",
                src: "https://www.w3.org/TR/2025/WD-css-forms-1-20250325/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["CSSOM、Houdini 与自定义扩展", "CSSOM, Houdini 및 사용자 정의 확장", "CSSOM・Houdini・カスタム拡張"], items: [
            {
                text: "CSS Object Model (CSSOM)",
                href: "https://htmlspecs.com/css/cssom-1/",
                src: "https://www.w3.org/TR/2021/WD-cssom-1-20210826/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Typed OM Level 1",
                href: "https://htmlspecs.com/css/css-typed-om-1/",
                src: "https://www.w3.org/TR/2024/WD-css-typed-om-1-20240321/",

                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Painting API Level 1",
                href: "https://htmlspecs.com/css/css-paint-api-1/",
                src: "https://www.w3.org/TR/2021/CRD-css-paint-api-1-20211216/",
                "last-modified": "-",
                lang: "cjk",
                state: "CRD"
            },
            {
                text: "CSS Layout API Level 1",
                href: "https://htmlspecs.com/css/css-layout-api-1/",
                src: "https://www.w3.org/TR/2018/WD-css-layout-api-1-20180412/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },
            {
                text: "CSS Properties and Values API Level 1",
                href: "https://htmlspecs.com/css/css-properties-values-api-1/",
                src: "https://www.w3.org/TR/2024/WD-css-properties-values-api-1-20240326/",
                "last-modified": "-",
                lang: "cjk",
                state: "WD"
            },

        ]
    },


    {
        names: ["设计令牌", "디자인 토큰", "デザイントークン"], items: [
            {
                text: "Design Tokens Technical Reports 2025.10",
                href: "https://htmlspecs.com/css/design-tokens/",
                src: "https://www.designtokens.org/tr/2025.10/",
                "last-modified": "-",
                lang: "cjk",
                state: "CG-FINAL"
            },
            {
                text: "Design Tokens Format Module 2025.10",
                href: "https://htmlspecs.com/css/design-tokens-format/",
                src: "https://www.designtokens.org/tr/2025.10/format/",
                "last-modified": "-",
                lang: "cjk",
                state: "CG-FINAL"
            },
            {
                text: "Design Tokens Color Module 2025.10",
                href: "https://htmlspecs.com/css/design-tokens-color/",
                src: "https://www.designtokens.org/tr/2025.10/color/",
                "last-modified": "-",
                lang: "cjk",
                state: "CG-FINAL"
            },
            {
                text: "Design Tokens Resolver Module 2025.10",
                href: "https://htmlspecs.com/css/design-tokens-resolver/",
                src: "https://www.designtokens.org/tr/2025.10/resolver/",
                "last-modified": "-",
                lang: "cjk",
                state: "CG-FINAL"
            }
        ]
    },
];

const cssLinks = cssLinkGroups.flatMap(group => group.items);

const httpLinkGroups = [

    {
        names: ["HTTP", "HTTP", "HTTP"], items: [
            {
                text: "index",
                href: "https://htmlspecs.com/http/",
                src: "https://httpwg.org/specs/",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "6ad56ed2-2fc0",
                lang: "cjk",
                state: ""
            },

        ]
    },


    {
        names: ["HTTP 核心、版本与压缩", "HTTP 핵심, 버전 및 압축", "HTTP 中核・バージョン・圧縮"], items: [
            {
                text: "HTTP Semantics",
                href: "https://htmlspecs.com/http/rfc9110.html",
                src: "https://httpwg.org/specs/rfc9110.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-df679",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "HTTP Caching",
                href: "https://htmlspecs.com/http/rfc9111.html",
                src: "https://httpwg.org/specs/rfc9111.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-2b98d",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "HTTP/1.1",
                href: "https://htmlspecs.com/http/rfc9112.html",
                src: "https://httpwg.org/specs/rfc9112.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-36986",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "HTTP/2",
                href: "https://htmlspecs.com/http/rfc9113.html",
                src: "https://httpwg.org/specs/rfc9113.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-4fb9e",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "HTTP/3",
                href: "https://htmlspecs.com/http/rfc9114.html",
                src: "https://httpwg.org/specs/rfc9114.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-44fa1",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "HPACK: Header Compression for HTTP/2",
                href: "https://htmlspecs.com/http/rfc7541.html",
                src: "https://httpwg.org/specs/rfc7541.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-2921e",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "QPACK: Field Compression for HTTP/3",
                href: "https://htmlspecs.com/http/rfc9204.html",
                src: "https://httpwg.org/specs/rfc9204.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-27785",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Structured Field Values for HTTP",
                href: "https://htmlspecs.com/http/rfc9651.html",
                src: "https://httpwg.org/specs/rfc9651.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-2132a",
                lang: "cjk",
                state: "RFC"
            },

        ]
    },


    {
        names: ["方法、状态码与协议构建", "메서드, 상태 코드 및 프로토콜 구축", "メソッド・ステータスコード・プロトコル構築"], items: [
            {
                text: "Building Protocols with HTTP",
                href: "https://htmlspecs.com/http/rfc9205.html",
                src: "https://httpwg.org/specs/rfc9205.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-1dd77",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "PATCH Method for HTTP",
                href: "https://htmlspecs.com/http/rfc5789.html",
                src: "https://httpwg.org/specs/rfc5789.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-9b07",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The HTTP QUERY Method",
                href: "https://htmlspecs.com/http/rfc10008.html",
                src: "https://httpwg.org/specs/rfc10008.html",
                etag: "6ad56ed2-16699",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Additional HTTP Status Codes",
                href: "https://htmlspecs.com/http/rfc6585.html",
                src: "https://httpwg.org/specs/rfc6585.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-90ef",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "An HTTP Status Code to Report Legal Obstacles",
                href: "https://htmlspecs.com/http/rfc7725.html",
                src: "https://httpwg.org/specs/rfc7725.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-68db",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "An HTTP Status Code for Indicating Hints",
                href: "https://htmlspecs.com/http/rfc8297.html",
                src: "https://httpwg.org/specs/rfc8297.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-73c4",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Problem Details for HTTP APIs",
                href: "https://htmlspecs.com/http/rfc9457.html",
                src: "https://www.rfc-editor.org/rfc/rfc9457.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "RateLimit header fields for HTTP",
                href: "https://htmlspecs.com/http/ratelimit-headers.html",
                src: "https://www.ietf.org/archive/id/draft-ietf-httpapi-ratelimit-headers-12.html",
                "last-modified": "Fri, 20 Nov 2026 20:12:57 GMT",
                lang: "cjk",
                state: "Draft"
            },

        ]
    },


    {
        names: ["缓存与重用", "캐시 및 재사용", "キャッシュと再利用"], items: [
            {
                text: "HTTP Cache-Control Extensions for Stale Content",
                href: "https://htmlspecs.com/http/rfc5861.html",
                src: "https://httpwg.org/specs/rfc5861.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-6a77",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "HTTP Immutable Responses",
                href: "https://htmlspecs.com/http/rfc8246.html",
                src: "https://httpwg.org/specs/rfc8246.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-6f44",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The Cache-Status HTTP Response Header Field",
                href: "https://htmlspecs.com/http/rfc9211.html",
                src: "https://httpwg.org/specs/rfc9211.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-abd1",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Targeted HTTP Cache Control",
                href: "https://htmlspecs.com/http/rfc9213.html",
                src: "https://httpwg.org/specs/rfc9213.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-a034",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "HTTP Cache Groups",
                href: "https://htmlspecs.com/http/rfc9875.html",
                src: "https://httpwg.org/specs/rfc9875.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-7de6",
                lang: "cjk",
                state: "RFC"
            },
            // {
            //     text: "The No-Vary-Search HTTP Caching Extension",
            //     href: "https://htmlspecs.com/http/no-vary-search.html",
            //     src: "https://httpwg.org/http-extensions/draft-ietf-httpbis-no-vary-search.html",
            //     "last-modified": "-",
            //     etag: "6a701870-1cfa6",
            //     lang: "cjk",
            //     state: "Draft"
            // },

        ]
    },


    {
        names: ["表示元数据、链接与内容编码", "표현 메타데이터, 링크 및 콘텐츠 인코딩", "表現メタデータ・リンク・内容エンコーディング"], items: [
            {
                text: "HTTP State Management Mechanism",
                href: "https://htmlspecs.com/http/rfc6265.html",
                src: "https://httpwg.org/specs/rfc6265.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-1d2cd",
                lang: "cjk",
                state: "RFC"
            },
            // {
            //     text: "Cookies: HTTP State Management Mechanism",
            //     href: "https://htmlspecs.com/http/draft-ietf-httpbis-rfc6265bis.html",
            //     src: "https://httpwg.org/http-extensions/draft-ietf-httpbis-rfc6265bis.html",
            //     "last-modified": "-",
            //     etag: "6a701870-44987",
            //     lang: "cjk",
            //     state: "Draft"
            // },
            {
                text: "Use of the Content-Disposition Header Field in the Hypertext Transfer Protocol (HTTP)",
                href: "https://htmlspecs.com/http/rfc6266.html",
                src: "https://httpwg.org/specs/rfc6266.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-de1b",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Indicating Character Encoding and Language for HTTP Header Field Parameters",
                href: "https://htmlspecs.com/http/rfc8187.html",
                src: "https://www.rfc-editor.org/rfc/rfc8187.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Hypertext Transfer Protocol (HTTP) Client-Initiated Content-Encoding",
                href: "https://htmlspecs.com/http/rfc7694.html",
                src: "https://httpwg.org/specs/rfc7694.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-8a24",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Web Linking",
                href: "https://htmlspecs.com/http/rfc8288.html",
                src: "https://httpwg.org/specs/rfc8288.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-14cc2",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Well-Known Uniform Resource Identifiers (URIs)",
                href: "https://htmlspecs.com/http/rfc8615.html",
                src: "https://www.rfc-editor.org/rfc/rfc8615.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Compression Dictionary Transport",
                href: "https://htmlspecs.com/http/rfc9842.html",
                src: "https://httpwg.org/specs/rfc9842.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-144e8",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Digest Fields",
                href: "https://htmlspecs.com/http/rfc9530.html",
                src: "https://httpwg.org/specs/rfc9530.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-2016f",
                lang: "cjk",
                state: "RFC"
            },

        ]
    },


    {
        names: ["客户端提示、偏好与优先级", "클라이언트 힌트, 선호 및 우선순위", "クライアントヒント・優先・優先度"], items: [
            {
                text: "Prefer Header for HTTP",
                href: "https://htmlspecs.com/http/rfc7240.html",
                src: "https://httpwg.org/specs/rfc7240.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-d5cb",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "HTTP Client Hints",
                href: "https://htmlspecs.com/http/rfc8942.html",
                src: "https://httpwg.org/specs/rfc8942.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-c560",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Extensible Prioritization Scheme for HTTP",
                href: "https://htmlspecs.com/http/rfc9218.html",
                src: "https://httpwg.org/specs/rfc9218.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-1843f",
                lang: "cjk",
                state: "RFC"
            },

        ]
    },


    {
        names: ["连接、中介、代理与隧道", "연결, 중개자, 프록시 및 터널", "接続・仲介・プロキシ・トンネル"], items: [
            {
                text: "The ALPN HTTP Header Field",
                href: "https://htmlspecs.com/http/rfc7639.html",
                src: "https://httpwg.org/specs/rfc7639.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-86f9",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "HTTP Alternative Services",
                href: "https://htmlspecs.com/http/rfc7838.html",
                src: "https://httpwg.org/specs/rfc7838.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-139cc",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The ORIGIN HTTP/2 Frame",
                href: "https://htmlspecs.com/http/rfc8336.html",
                src: "https://httpwg.org/specs/rfc8336.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-aabc",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Bootstrapping WebSockets with HTTP/2",
                href: "https://htmlspecs.com/http/rfc8441.html",
                src: "https://httpwg.org/specs/rfc8441.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-9881",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The Proxy-Status HTTP Response Header Field",
                href: "https://htmlspecs.com/http/rfc9209.html",
                src: "https://httpwg.org/specs/rfc9209.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-14f69",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Incremental Forwarding of HTTP Messages",
                href: "https://htmlspecs.com/http/rfc10036.html",
                src: "https://www.rfc-editor.org/rfc/rfc10036.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Bootstrapping WebSockets with HTTP/3",
                href: "https://htmlspecs.com/http/rfc9220.html",
                src: "https://httpwg.org/specs/rfc9220.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-6676",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Proxying UDP in HTTP",
                href: "https://htmlspecs.com/http/rfc9298.html",
                src: "https://www.rfc-editor.org/rfc/rfc9298",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Security Considerations for Optimistic Protocol Transitions in HTTP/1.1",
                href: "https://htmlspecs.com/http/rfc9931.html",
                src: "https://www.rfc-editor.org/rfc/rfc9931.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The ORIGIN Extension in HTTP/3",
                href: "https://htmlspecs.com/http/rfc9412.html",
                src: "https://httpwg.org/specs/rfc9412.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-64f2",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Client-Cert HTTP Header Field",
                href: "https://htmlspecs.com/http/rfc9440.html",
                src: "https://httpwg.org/specs/rfc9440.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-105df",
                lang: "cjk",
                state: "RFC"
            },

        ]
    },


    {
        names: ["认证、签名与安全", "인증, 서명 및 보안", "認証・署名・セキュリティ"], items: [
            {
                text: "HTTP Digest Access Authentication",
                href: "https://htmlspecs.com/http/rfc7616.html",
                src: "https://httpwg.org/specs/rfc7616.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-1b777",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The 'Basic' HTTP Authentication Scheme",
                href: "https://htmlspecs.com/http/rfc7617.html",
                src: "https://httpwg.org/specs/rfc7617.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-e5a0",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Encrypted Content-Encoding for HTTP",
                href: "https://htmlspecs.com/http/rfc8188.html",
                src: "https://httpwg.org/specs/rfc8188.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-eab6",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Using Early Data in HTTP",
                href: "https://htmlspecs.com/http/rfc8470.html",
                src: "https://httpwg.org/specs/rfc8470.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-caa3",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "HTTP Message Signatures",
                href: "https://htmlspecs.com/http/rfc9421.html",
                src: "https://httpwg.org/specs/rfc9421.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-5a94f",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The Concealed HTTP Authentication Scheme",
                href: "https://htmlspecs.com/http/rfc9729.html",
                src: "https://httpwg.org/specs/rfc9729.html",
                "last-modified": "Mon, 20 Oct 2025 04:56:46 GMT",
                etag: "695b0d14-11b87",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "HTTP Strict Transport Security (HSTS)",
                href: "https://htmlspecs.com/http/rfc6797.html",
                src: "https://www.rfc-editor.org/rfc/rfc6797.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },

        ]
    },


    {
        names: ["传输层与连接安全", "전송 계층 및 연결 보안", "トランスポート層・接続セキュリティ"], items: [
            {
                text: "QUIC: A UDP-Based Multiplexed and Secure Transport",
                href: "https://htmlspecs.com/http/rfc9000.html",
                src: "https://www.rfc-editor.org/rfc/rfc9000.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Using TLS to Secure QUIC",
                href: "https://htmlspecs.com/http/rfc9001.html",
                src: "https://www.rfc-editor.org/rfc/rfc9001.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "QUIC Loss Detection and Congestion Control",
                href: "https://htmlspecs.com/http/rfc9002.html",
                src: "https://www.rfc-editor.org/rfc/rfc9002.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Version-Independent Properties of QUIC",
                href: "https://htmlspecs.com/http/rfc8999.html",
                src: "https://www.rfc-editor.org/rfc/rfc8999.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The Transport Layer Security (TLS) Protocol Version 1.3",
                href: "https://htmlspecs.com/http/rfc9846.html",
                src: "https://www.rfc-editor.org/rfc/rfc9846.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "New Protocols Using TLS Must Require TLS 1.3",
                href: "https://htmlspecs.com/http/rfc9852.html",
                src: "https://www.rfc-editor.org/rfc/rfc9852.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "Deprecating Obsolete Key Exchange Methods in TLS 1.2 and DTLS 1.2",
                href: "https://htmlspecs.com/http/rfc10015.html",
                src: "https://www.rfc-editor.org/rfc/rfc10015.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
            {
                text: "The WebSocket Protocol",
                href: "https://htmlspecs.com/http/rfc6455.html",
                src: "https://www.rfc-editor.org/rfc/rfc6455.html",
                "last-modified": "-",
                lang: "cjk",
                state: "RFC"
            },
        ]
    },
];

const httpLinks = httpLinkGroups.flatMap(group => group.items);

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        siteMetadata,
        stateMap,
        linkGroups,
        cssLinkGroups,
        httpLinkGroups,
        links,
        cssLinks,
        httpLinks
    };
}
