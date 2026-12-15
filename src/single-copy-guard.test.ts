import { assertSingleCopySafe } from '@dialecte/core/test'
import { describe, expect, it } from 'vitest'

// The sources the package builds: the same exclusions as `tsconfig.build.json`.
const SOURCES = import.meta.glob<string>(
	[
		'/src/**/*.ts',
		'!/src/**/*.test.ts',
		'!/src/**/__tests__/**',
		'!/src/**/*.setup.ts',
		'!/src/**/test/fixtures/**/*',
	],
	{ query: '?raw', import: 'default', eager: true },
)

describe('the single-copy guard on the package', () => {
	const SOURCE_SCAN_TIMEOUT_MS = 30_000

	it(
		"the package's sources -> no Symbol call, instanceof of a core class or prototype write outside the allow list",
		() => {
			expect(() =>
				assertSingleCopySafe({
					sources: Object.entries(SOURCES).map(([path, text]) => ({ path, text })),
					coreImports: { packages: ['@dialecte/core'], relativeRoots: [] },
					allow: [],
				}),
			).not.toThrow()
		},
		SOURCE_SCAN_TIMEOUT_MS,
	)
})
