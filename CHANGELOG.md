# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.12.0] - 2026-12-18

### Changed

- **Breaking**: `@dialecte/core` is a peer dependency at `^0.24.0` (it was `^0.23.0`). Migration: install `@dialecte/core` 0.24.x next to @dialecte/nsd; core 0.24.0 changes the storage registry and the SQLite engine and hub protocols, so every package and worker of an app must run the same core version. @dialecte/nsd is built and tested on core 0.24.0.

## [0.11.0] - 2026-12-15

### Added

- `Nsd.ExtendedQuery<Custom>` and `Nsd.ExtendedTransaction<Custom>` types, next to `Nsd.ExtendedDocument<Custom>`, for a local extension verb that calls the verbs of other modules.

### Changed

- **Breaking: `@dialecte/core` is now a peer dependency** (`^0.23.0`; it was a dependency pinned to 0.21.1). An app installs `@dialecte/core` itself, at that range, next to `@dialecte/nsd`, so one copy of core serves the whole app and the types of its documents and projects match. Install both: `npm i @dialecte/nsd @dialecte/core`. An app moves its other dialecte packages to core 0.23.0 with this one, keeping one `@dialecte/core` in its lockfile.
- **Breaking, from core 0.22 and 0.23** (what an app meets on the way): an extension module key that names a member of a query or of a transaction (`store`, `kind`, `getRecord`, `validate` and the like) is refused, as a type error and at run time (`EXTENSION_NAME_RESERVED`); register the module under another key. `bindExtensions` is removed: add modules to a document you were handed with `doc.extend(modules)`. A copy of core at another version finds no storage kind registered by this one (`PROJECT_STORAGE_NOT_REGISTERED`); load one version of core per page. Stored data is not affected.
- Type cost: the type bench's whole program for nsd goes from 9,940 to 13,297 instantiations (+33.8%) and its import scenario from 4,847 to 5,126 (+5.8%). Almost all of it comes from core's own types between 0.21.1 and 0.23.0 (3,452 of the 3,477 added instantiations in a measure of the package's build); the two new aliases add 25.

## [0.10.0] - 2026-12-10

### Changed

- **Breaking for library copies: runs on `@dialecte/core` 0.21.1** (pinned exactly, was 0.19.0). Load one version of core per page: a copy of core at another version finds no storage kind registered by this one (`PROJECT_STORAGE_NOT_REGISTERED`); stored data is not affected. `tx.addChild` and `tx.ensureChild` now refuse a child the parent does not admit, and a declared child past its `maxOccurs`. In nsd the only wildcard parent is `Doc`, whose wildcard admits every namespace, so nsd documents, moves and value checks behave as before. Content the definition does not know can be added and moved under an element the definition does not know, at any depth. An app moves its other dialecte packages to core 0.21.1 with this one, keeping one `@dialecte/core` in its lockfile.

## [0.9.3] - 2026-12-04

### Changed

- **Breaking: requires `@dialecte/core` 0.19.0** (pinned exactly, was 0.18.0). A parent with a wildcard now admits a child it does not declare only in a namespace its wildcard admits. In nsd the only such parent is `Doc`, whose wildcard admits every namespace, so nsd documents, moves and value checks behave as before. An app moves its other dialecte packages to core 0.19.0 with this one, keeping one `@dialecte/core` in its lockfile.

## [0.9.2] - 2026-12-01

### Changed

- **Breaking: requires `@dialecte/core` 0.18.0** (pinned exactly, was 0.17.1). A document's progress carries `fraction`, the share of the whole work done (0 to 1): code comparing a whole progress value with `toEqual` needs it. An app moves its other dialecte packages to core 0.18.0 with this one, keeping one `@dialecte/core` in its lockfile: a copy of the library at another version no longer shares its storage kinds. Stored data is unchanged.

## [0.9.1] - 2026-11-27

### Changed

- On `@dialecte/core` 0.17.1 (parallel IndexedDB reads fix): requires it pinned exactly (was 0.17.0). The IndexedDB store no longer fails a read or a write with `PrematureCommitError` under load, so parallel reads of one project no longer fail. An app moves its other dialecte packages to core 0.17.1 with this one, keeping one `@dialecte/core` in its lockfile.

## [0.9.0] - 2026-11-25

### Changed

- **Breaking:** requires `@dialecte/core` 0.17.0 (pinned exactly, was 0.14.0). An app keeps one `@dialecte/core` in its lockfile and moves its other dialecte packages to core 0.17 with this one: a copy of the library at another version no longer shares its storage kinds, and an engine or hub of an older core is refused (SQLite engine protocol 9, hub protocol 13), so tabs still running an older core are closed before a project is opened with this one. Stored data is unchanged.
- **Breaking** for custom implementations: core's `SaveTarget` now requires `discard()` and `ProgressReporter` requires `runInPlan()`; a wrapper or test fake of either adds them.
- Core's reworked transparent-element reads (`findAncestors`, `getTree`, `getSnapshot`, child reads) and the required fixed root attributes `initEmptyDocument` now writes change nothing for an NSD project: the dialecte declares no transparent element and no required fixed root attribute. It also gets core's fixes: IndexedDB writes and reads that ran while the store reopened its connection, and no empty file left by an export that fails after its save dialog opened.

## [0.8.0] - 2026-11-23

### Changed

- **Breaking:** requires `@dialecte/core` 0.14.0 (pinned exactly, was 0.12.1). An app keeps one `@dialecte/core` in its lockfile and moves its other dialecte packages to core 0.14 with this one. The engine's changes reach an NSD project as they reach any core project: `getTree`'s `depth` counts the levels the caller sees (a hoisted transparent element no longer uses one up), a transaction drops everything it has cached once another view's commit, an undo or a reimport of the document is told, and a copy of the library at another version no longer shares its storage kinds.

## [0.7.0] - 2026-11-19

### Changed

- **Breaking**: requires `@dialecte/core` 0.12.1 (pinned exactly, was 0.11.0). An app keeps one `@dialecte/core` in its lockfile and moves its other dialecte packages to core 0.12 with this one. Core 0.12's breaks reach an NSD project as they reach any core project:
  - an exported NSD file declares every namespace on its root element, before the root's attributes, and a declaration no record uses is no longer written; names and values are unchanged;
  - import stores no `xmlns` / `xmlns:*` attribute, so `getAttributes(ref, { fullObject: true })` lists none, and a transaction writing one is refused with `NAMESPACE_DECLARATION_NOT_ALLOWED`; `xsi:type` and QName values are stored resolved;
  - every commit, undo and redo message of the project channel carries its `changes` and a `changeId`; a store called directly takes `commit({ writeId, deletes })` with its `writeId` required and its deletes as refs (`{ id, tagName, parentId }`), and `undo` / `redo({ documentId, changeId })`, which answer the step applied (`{ changeId, changes }`) or `false`;
  - projects stored by an earlier core are not migrated: export them with that version and import the file again.

## [0.6.2] - 2026-11-14

### Changed

- **Requires `@dialecte/core` 0.11.0** (pinned exactly, was 0.10.0). No breaking change: an app keeps one `@dialecte/core` in its lockfile and moves its other dialecte packages to core 0.11.0 with this one.

## [0.6.1] - 2026-11-11

### Changed

- **Requires `@dialecte/core` 0.10.0** (pinned exactly, was 0.9.0). No breaking change: an app keeps one `@dialecte/core` in its lockfile and moves its other dialecte packages to core 0.10.0 with this one.
- In `@dialecte/nsd/v2017A/test`, `runNsdTestCases`, `assertExpectedElementQueries` and `assertUnexpectedElementQueries` now report a missed expectation (an expected query that selects nothing, an unexpected one that selects a node) as a failed assertion, an `AssertionError`, as core 0.10.0 does. The message text is unchanged.

## [0.6.0] - 2026-11-08

### Added

- **`NSD_DIALECTE`**, the package's declaration, exported from `@dialecte/nsd/v2017A`: its `id` (`nsd/v2017A`), its `version`, both configs (`nsd`, and `nsdoc` for NSDoc files), `nsd` the default, and its extensions. `createNsdProject` and the test helpers are built from it.
- **An NSD project can open on SQLite storage.** The app serves `NSD_DIALECTE` from its one engine worker file (`serveSqliteEngine({ dialectes: [NSD_DIALECTE] })`, with its other dialectes), tells the page once where that file is (`registerSqliteEngine({ url, dialectes: [NSD_DIALECTE] })`, `url` a `?worker&url` import of it; both from `@dialecte/core/sqlite`), then opens `createNsdProject({ storage: { type: 'sqlite' } })`. This package ships no worker.
- (`@dialecte/nsd/v2017A/test`) `createNsdTestProject` and `runNsdTestCases` take `configKey`: `nsdoc` imports an NSDoc fixture under its own config and checks it against that config's schema; `nsd` stays the default. `NsdTest.Helpers` is the type of every test helper.

### Changed

- **Breaking: requires `@dialecte/core` 0.9.0** (pinned exactly, was 0.8.1). Every copy of `@dialecte/core` in a page must be 0.9.0: move the app and its other dialecte packages with this one, and keep one `@dialecte/core` in the lockfile. Core's 0.9.0 notes list what changes for an app (the SQLite engine the app assembles, storage kinds, `destroyProject({ name, storage })`, the renamed store errors); for a local or in-memory project, core 0.9.0 itself changes nothing.
- **`createNsdProject` is core's project factory of `NSD_DIALECTE`** (`createProjectFactory({ dialecte: NSD_DIALECTE })`): called and imported as before (`createNsdProject({ storage?, extensions? }).open(name)`, storage `local` by default), it also carries `createNsdProject.dialecte` and `createNsdProject.destroyProject({ name, storage })`, which deletes a project without opening it.
- **A project of `createNsdProject` names its dialecte, `nsd/v2017A`** (`project.dialecteId`, `undefined` before), and its in-memory state is keyed by dialecte and name: an NSD project and a project of another dialecte, or a plain `new Project`, of the same name in one page no longer share their in-memory state. A local project stays keyed by its name.
- (`@dialecte/nsd/v2017A/test`) A test document under the default config is stored under the key `nsd`, the key `createNsdProject` uses (it was `default`), and `configKey: 'default'` is refused `UNKNOWN_CONFIG_KEY`. A test that passed it leaves the key out.

## [0.5.2] - 2026-11-05

### Changed

- Requires `@dialecte/core` 0.8.1 (pinned exactly, was 0.8.0). Nothing changes in the engine; the core skills an agent syncs from this package's dependencies are 0.8.1's.

## [0.5.1] - 2026-11-04

### Changed

- **The repository's tooling runs on `@dialecte/cli` 0.3.1** (nothing changes for a consumer): the package declares the contributor profile, so the docs build and the type bench run in `dialecte contrib` instead of the gate; the tests run with the runner's defaults; the commit hook checks types, lint and format (`npm run check`), runs the tests through `dialecte gate --hook` (answered by a green `gate --full` of the committed tree), then builds.

## [0.5.0] - 2026-11-02

### Changed

- **Breaking:** requires `@dialecte/core` 0.8.0.
- **Breaking: the `Project` that `createNsdProject` returns exports with one object, as `@dialecte/core` 0.8.0 does.** `project.export({ documentId, indent?, withDatabaseIds?, xmlDocument?, download? })` returns `{ file, filename }`, `file` the XML as a `Blob` (`await file.text()` reads it), and with `xmlDocument: true` also `xmlDocument`, the DOM parsed in the page (in a browser only); it was `project.export(documentId, { withDatabaseIds, withDownload })` returning `{ xmlDocument, filename }`. `project.exportBlob({ blobId, download? })` takes one object too and still returns `{ entry, data, filename }`; it was `project.exportBlob(blobId, { withDownload })`.
- **Breaking: the `Project` that `createNsdProject` returns imports as `@dialecte/core` 0.7.0 does** (this package goes from core 0.6.1 to 0.8.0). `project.import(files)` returns one entry per file (`{ status: 'imported', fileName, documentId, recordCount, diagnostics }` or `{ status: 'failed', fileName, error }`) and no longer rejects for one file; `project.importFile(file)` imports one file and returns it, or throws what failed (`PARSE_ERROR` for a malformed file); `project.close()` returns a promise. A caller that read `(await project.import([file]))[0].documentId` calls `project.importFile(file)`.
- **Breaking (`@dialecte/nsd/v2017A/test`): `assertValidNsdXml` takes one object**, `assertValidNsdXml({ xml, label?, requireComplete? })` (was `assertValidNsdXml(xml, label?, { requireComplete? })`). Text that is not well-formed fails as `<label>: malformed XML - <line>:<column> <reason>`.
- **Breaking (`@dialecte/nsd/v2017A/test`): `assertExpectedElementQueries` and `assertUnexpectedElementQueries` take XML text only**, `{ xml, queries }` (was `{ xmlDocument, queries }`). A caller holding a project exports the document with `project.export({ documentId })` and passes `await file.text()`. All the XML assertions read XML with libxml2, the same in node and in a browser.
- **Breaking (`@dialecte/nsd/v2017A/test`): a project `createNsdTestProject` opens inside a running test is destroyed when that test ends.** Open it in `beforeAll` to keep it across tests; it is then the caller's to destroy.
- **The test helpers need no browser; this package's tests run in node by default.** `createNsdTestProject` and `runNsdTestCases` open their projects on the store the test runner chose. A consumer runs its NSD tests in node by giving its node test project a setup file that calls core's `useTestStorage({ type: 'inMemory' })`. Here, `npm test` runs every unit test in node on the in-memory store (the `node` project), then the browser-only list in Chromium (`browser`, empty today); `npm run test:browser:all` runs the whole suite in Chromium (`browser-all`), as a pull request does. The tiers are on the test helpers page (Test tiers of this package).

## [0.4.0] - 2026-10-14

### Changed

- **Breaking (types): an element that may take another type with `xsi:type` is a union on `'xsi:type'`**, one named member per type (`AttributesConstructedAttribute_tServiceConstructedAttribute`; `_Own` for the element's own attributes). An attribute only one type declares is typed on that member: write it with the type, `addChild(parent, { tagName: 'ConstructedAttribute', attributes: { 'xsi:type': 'tServiceConstructedAttribute', name, titleID, typeKindParameterized } })`. A filter may leave the type out and match across types, or name it to narrow. Generated with `@dialecte/create` 0.1; a test checks the config's namespaces agree with the definition.
- Requires `@dialecte/core` 0.6.1: `assertValidNsdXml`, `runNsdTestCases` and `createNsdTestProject` check the attributes of every namespace and allow what an element's attribute wildcard allows - a fixture carrying an attribute its element does not declare now fails.

## [0.3.0] - 2026-10-14

### Changed

- **Breaking - built on `@dialecte/core` 0.6 and the definition `@dialecte/create` 0.1 writes.** `DEFINITION` has the new shape: a tag declared several ways lists its declarations, a value's facets sit in its datatype, identity constraints sit on the declaration that declares them, and `TYPES` holds the types an element may take with `xsi:type`. `NSD_DIALECTE_CONFIG` carries `types`. Code that reads `DEFINITION` directly must follow; code that goes through `query.getDefinition` gets the declaration that applies.
- **Breaking:** an element's attribute type (`AttributesOf`) lists its declaration's attributes only; `xsi:type` is an optional key, only where the element may name a type.

## [0.2.1] - 2026-09-29

### Added

- `runNsdTestCases` and `createNsdTestProject` check every fixture against the NSD schema before running; `assertValidNsdXml` is exported for your own checks.

## [0.2.0] - 2026-09-29

### Added

- The definition describes types and structure: `type` on attributes and text, `contentModel`, `nillable`, `anyNamespace`, text `default` / `fixed`.

### Changed

- Requires `@dialecte/core` 0.5.1.
- Regenerating the definition needs `--root NS`: the schema lets four elements start a document.

### Fixed

- `DataAttribute`, `SubDataObject` and `ServiceParameter` are identified by their `name`, as the schema says.

## [0.1.9] - 2026-07-27

- Bump `@dialecte/core` to `0.4.9`

## [0.1.8] - 2026-07-23

### Changed

- Bump `@dialecte/core` to `0.4.7`

## [0.1.7] - 2026-07-22

- Bump `@dialecte/core` to `0.4.6` - ExtendedDocument

## [0.1.6] - 2026-07-21

### Changed

- Bump `@dialecte/core` to `0.4.5`

## [0.1.5] - 2026-07-09

### Changed

- Bump `@dialecte/core` to `0.4.2`
- Update to typescript 7

## [0.1.4] - 2026-07-07

### Changed

- Bump `@dialecte/core` to `0.4.0`

## [0.1.3] - 2026-07-06

- Bump `@dialecte/core` to `0.3.0` - hooks on the Project instance + standardization at every record entry point. No dialecte changes needed (nsd wires no config hooks).

## [0.1.2] - 2026-06-29

- Bump `@dialecte/core` to `0.2.22` - fix withAllExtensions

## [0.1.1] - 2026-06-29

- Bump `@dialecte/core` to `0.2.21` - add `snapshots`

## [0.1.0] - 2026-06-26

### Changed

- **BREAKING:** versioned layout — source moved to `src/v2017A/`; the package now exports `./v2017A` (and `./v2017A/test`) only. Consumers must import `@dialecte/nsd/v2017A`.
- Build externalizes `@dialecte/core` + `dexie` (no longer bundled).

### Added

- Type-performance CI gates (`type-bench:check` + `type-narrowing`) via `@dialecte/cli`, with benchmarks under `benchmarks/types/v2017A/`.

## [0.0.5] - 2026-06-11

### Fixed

- Test utils namespace

## [0.0.4] - 2026-06-10

### Added

- Bump `@dialecte/core` to `0.2.19` - add `xmlns` key name

## [0.0.3] - 2026-06-10

### Added

- missing `xsi` namespace
- dialecte test utils

## [0.0.2] - 2026-06-09

### Fixed

- Added missing elements to the definition, after updating the generation script

## [0.0.1] - 2026-05-13

### Added

- Dialecte initialization
