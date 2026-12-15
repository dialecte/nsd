### Changed

- **Breaking: `@dialecte/core` is now a peer dependency** (`^0.23.0`; it was a dependency pinned to 0.21.1). An app installs `@dialecte/core` itself, at that range, next to `@dialecte/nsd`, so one copy of core serves the whole app and the types of its documents and projects match. Install both: `npm i @dialecte/nsd @dialecte/core`. An app moves its other dialecte packages to core 0.23.0 with this one, keeping one `@dialecte/core` in its lockfile.

### Added

- `Nsd.ExtendedQuery<Custom>` and `Nsd.ExtendedTransaction<Custom>` types, next to `Nsd.ExtendedDocument<Custom>`, for a local extension verb that calls the verbs of other modules.

### Fixed

- `Nsd.Project<Custom>` and `Nsd.ExtendedDocument<Custom>` accept an extension module added to the package's own modules.
